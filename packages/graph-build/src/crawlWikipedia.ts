import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { FieldSchema } from "@e/schema";
import { loadCatalog } from "./buildGraphJson";
import { chunks, normalizedTitle, resolveTitle, sameSnapshot } from "./wikipedia";
import {
  wikipediaApiCacheRoot,
  wikipediaCandidateReviewsPath,
  wikipediaCandidatesPath,
  wikipediaCrawlCachePath,
} from "./paths";

const WIKIPEDIA_API = "https://en.wikipedia.org/w/api.php";
const WIKIDATA_API = "https://www.wikidata.org/w/api.php";
const USER_AGENT =
  "ScienceHistoryAtlas/1.0 (local educational research; MediaWiki API client)";
const accessed = new Date().toISOString().slice(0, 10);

const seeds = {
  mathematics: {
    pages: ["Timeline of mathematics", "History of mathematics"],
    categories: ["History of mathematics", "Mathematical discoveries"],
  },
  computer_information: {
    pages: ["Timeline of computing", "History of computing", "History of computer science"],
    categories: ["History of computing", "History of computer science", "History of the Internet"],
  },
  astronomy: {
    pages: ["Timeline of astronomy", "History of astronomy"],
    categories: ["History of astronomy", "Astronomical discoveries"],
  },
  physics: {
    pages: ["Timeline of fundamental physics discoveries", "History of physics"],
    categories: ["History of physics", "Physics experiments", "Physics discoveries"],
  },
  chemistry: {
    pages: ["Timeline of chemistry", "History of chemistry"],
    categories: ["History of chemistry", "Chemical discoveries"],
  },
  materials_science: {
    pages: ["Timeline of materials technology", "History of metallurgy", "Materials science"],
    categories: ["History of metallurgy"],
  },
  earth_environment: {
    pages: ["Timeline of geology", "History of geology", "History of Earth science"],
    categories: [
      "History of Earth science",
      "History of geology",
      "History of meteorology",
      "History of oceanography",
    ],
  },
  biology: {
    pages: ["Timeline of biology and organic chemistry", "History of biology"],
    categories: ["History of biology", "Biological discoveries"],
  },
  medicine_health: {
    pages: ["Timeline of medicine and medical technology", "History of medicine"],
    categories: ["History of medicine", "Medical discoveries"],
  },
  agriculture_food: {
    pages: [
      "Timeline of agriculture and food technology",
      "History of agriculture",
      "History of food science",
    ],
    categories: ["History of agriculture", "History of food and drink"],
  },
  engineering_technology: {
    pages: ["Timeline of historic inventions", "History of engineering", "History of technology"],
    categories: ["History of engineering", "History of technology"],
  },
} as const;

type Field = keyof typeof seeds;
type Discovery = { fields: Set<Field>; sources: Set<string> };
type Page = {
  pageid: number;
  ns: number;
  title: string;
  missing?: boolean;
  pageprops?: { disambiguation?: string; wikibase_item?: string };
  revisions?: Array<{ revid: number; timestamp: string }>;
  langlinks?: Array<{ lang: string; title: string }>;
};
type Claim = {
  rank?: string;
  mainsnak?: {
    datavalue?: {
      value?: unknown;
    };
  };
};
type Entity = {
  id: string;
  missing?: string;
  labels?: Record<string, { value: string }>;
  descriptions?: Record<string, { value: string }>;
  claims?: Record<string, Claim[]>;
};
type ManualReview = {
  decision: "exclude" | "defer";
  reason: string;
};

let lastRequestAt = 0;

async function api<T>(endpoint: string, parameters: Record<string, string>): Promise<T> {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const body = new URLSearchParams({
      format: "json",
      formatversion: "2",
      maxlag: "5",
      ...parameters,
    });
    const cachePath = join(
      wikipediaApiCacheRoot,
      `${createHash("sha256").update(`${accessed}:${endpoint}?${body}`).digest("hex")}.json`,
    );
    try {
      return JSON.parse(await readFile(cachePath, "utf8")) as T;
    } catch {
      // Missing or interrupted cache entries are fetched again.
    }
    await wait(Math.max(0, 1_000 - (Date.now() - lastRequestAt)));
    lastRequestAt = Date.now();
    let response: Response;
    try {
      response = await fetch(`${endpoint}?${body}`, {
        headers: {
          "user-agent": USER_AGENT,
        },
        signal: AbortSignal.timeout(30_000),
      });
    } catch (error) {
      if (attempt === 5) throw error;
      await wait(2 ** attempt * 1_000);
      continue;
    }
    if (response.ok) {
      const data = (await response.json()) as T & {
        error?: { code?: string; info?: string };
      };
      if (!data.error) {
        await mkdir(wikipediaApiCacheRoot, { recursive: true });
        await writeFile(cachePath, JSON.stringify(data), "utf8");
        return data;
      }
      if (data.error.code !== "maxlag" && data.error.code !== "ratelimited") {
        throw new Error(`${data.error.code}: ${data.error.info}`);
      }
    } else if (response.status !== 429 && response.status !== 503) {
      throw new Error(`${endpoint}: ${response.status} ${response.statusText}`);
    }
    const retryAfter = Number(response.headers.get("retry-after") ?? NaN);
    await wait(Number.isFinite(retryAfter) ? retryAfter * 1_000 : 2 ** attempt * 1_000);
  }
  throw new Error(`${endpoint}: retry limit reached`);
}

async function pageLinks(title: string) {
  const result = new Set<string>();
  let continuation: Record<string, string> = {};
  do {
    const data = await api<{
      continue?: Record<string, string>;
      query?: { pages?: Array<{ missing?: boolean; links?: Array<{ title: string }> }> };
    }>(WIKIPEDIA_API, {
      action: "query",
      redirects: "1",
      prop: "links",
      plnamespace: "0",
      pllimit: "max",
      titles: title,
      ...continuation,
    });
    for (const link of data.query?.pages?.[0]?.links ?? []) result.add(link.title);
    continuation = data.continue ?? {};
  } while (Object.keys(continuation).length && result.size < 2_500);
  return result;
}

async function categoryPages(category: string) {
  const result = new Set<string>();
  let continuation: Record<string, string> = {};
  do {
    const data = await api<{
      continue?: Record<string, string>;
      query?: { categorymembers?: Array<{ ns: number; title: string }> };
    }>(WIKIPEDIA_API, {
      action: "query",
      list: "categorymembers",
      cmtitle: `Category:${category}`,
      cmnamespace: "0",
      cmtype: "page",
      cmlimit: "max",
      ...continuation,
    });
    for (const page of data.query?.categorymembers ?? []) result.add(page.title);
    continuation = data.continue ?? {};
  } while (Object.keys(continuation).length && result.size < 2_500);
  return result;
}

function addDiscovery(
  discoveries: Map<string, Discovery>,
  title: string,
  field: Field,
  source: string,
) {
  const key = normalizedTitle(title);
  if (!key) return;
  const item = discoveries.get(key) ?? { fields: new Set<Field>(), sources: new Set<string>() };
  item.fields.add(field);
  item.sources.add(source);
  discoveries.set(key, item);
}

async function discoverTitles() {
  const signature = JSON.stringify([accessed, seeds]);
  const cached = JSON.parse(
    await readFile(wikipediaCrawlCachePath, "utf8").catch(() => "{}"),
  ) as {
    signature?: string;
    completed_fields?: Field[];
    discoveries?: Array<[string, { fields: Field[]; sources: string[] }]>;
  };
  const discoveries = new Map<string, Discovery>(
    cached.signature === signature
      ? (cached.discoveries ?? []).map(([title, item]) => [
          title,
          { fields: new Set(item.fields), sources: new Set(item.sources) },
        ])
      : [],
  );
  const completed = new Set<Field>(
    cached.signature === signature ? (cached.completed_fields ?? []) : [],
  );
  for (const [field, fieldSeeds] of Object.entries(seeds) as Array<
    [Field, (typeof seeds)[Field]]
  >) {
    if (completed.has(field)) {
      console.log(`${field}: resumed from discovery cache`);
      continue;
    }
    for (const page of fieldSeeds.pages) {
      console.log(`${field}: page ${page}`);
      for (const title of await pageLinks(page)) {
        addDiscovery(discoveries, title, field, `page:${page}`);
      }
    }
    for (const category of fieldSeeds.categories) {
      console.log(`${field}: category ${category}`);
      for (const title of await categoryPages(category)) {
        addDiscovery(discoveries, title, field, `category:${category}`);
      }
    }
    completed.add(field);
    await mkdir(dirname(wikipediaCrawlCachePath), { recursive: true });
    await writeFile(
      wikipediaCrawlCachePath,
      `${JSON.stringify({
        signature,
        completed_fields: [...completed],
        discoveries: [...discoveries].map(([title, item]) => [
          title,
          { fields: [...item.fields], sources: [...item.sources] },
        ]),
      })}\n`,
      "utf8",
    );
    console.log(`${field}: ${[...discoveries.values()].filter((d) => d.fields.has(field)).length} discovered`);
  }
  return discoveries;
}

async function fetchPages(discoveries: Map<string, Discovery>) {
  const resolved = new Map<number, { page: Page; discovery: Discovery }>();
  for (const batch of chunks([...discoveries.keys()].sort(), 50)) {
    const data = await api<{
      query?: {
        normalized?: Array<{ from: string; to: string }>;
        redirects?: Array<{ from: string; to: string }>;
        pages?: Page[];
      };
    }>(WIKIPEDIA_API, {
      action: "query",
      redirects: "1",
      prop: "revisions|pageprops|langlinks",
      rvprop: "ids|timestamp",
      lllang: "zh",
      lllimit: "max",
      titles: batch.join("|"),
    });
    const aliases = new Map<string, string>();
    for (const item of [...(data.query?.normalized ?? []), ...(data.query?.redirects ?? [])]) {
      aliases.set(normalizedTitle(item.from), normalizedTitle(item.to));
    }
    const pages = new Map(
      (data.query?.pages ?? []).map((page) => [normalizedTitle(page.title), page]),
    );
    for (const requested of batch) {
      const page = pages.get(resolveTitle(requested, aliases));
      const discovery = discoveries.get(requested);
      if (!page || page.missing || page.ns !== 0 || !discovery) continue;
      const current = resolved.get(page.pageid) ?? {
        page,
        discovery: { fields: new Set<Field>(), sources: new Set<string>() },
      };
      for (const field of discovery.fields) current.discovery.fields.add(field);
      for (const source of discovery.sources) current.discovery.sources.add(source);
      resolved.set(page.pageid, current);
    }
  }
  return resolved;
}

async function fetchEntities(ids: string[]) {
  const entities = new Map<string, Entity>();
  for (const batch of chunks([...new Set(ids)].sort(), 50)) {
    const data = await api<{ entities?: Record<string, Entity> }>(WIKIDATA_API, {
      action: "wbgetentities",
      ids: batch.join("|"),
      props: "labels|descriptions|claims",
      languages: "en|zh",
      languagefallback: "1",
    });
    for (const entity of Object.values(data.entities ?? {})) {
      if (entity.missing === undefined) entities.set(entity.id, entity);
    }
  }
  return entities;
}

function itemIds(entity: Entity | undefined, property: string) {
  return (entity?.claims?.[property] ?? []).flatMap((claim) => {
    const value = claim.mainsnak?.datavalue?.value as { id?: unknown } | undefined;
    return claim.rank !== "deprecated" && typeof value?.id === "string" ? [value.id] : [];
  });
}

function datedClaims(entity: Entity | undefined) {
  return ["P585", "P575", "P571", "P577", "P580"].flatMap((property) =>
    (entity?.claims?.[property] ?? []).flatMap((claim) => {
      const value = claim.mainsnak?.datavalue?.value as
        | { time?: unknown; precision?: unknown }
        | undefined;
      const match = typeof value?.time === "string" ? /^([+-])(\d+)-/.exec(value.time) : null;
      if (!match || claim.rank === "deprecated") return [];
      const year = Number(match[2]) * (match[1] === "-" ? -1 : 1);
      if (!Number.isSafeInteger(year) || year < -3_000_000 || year > 2100) return [];
      return [{ property, year, precision: Number(value?.precision ?? 0) }];
    }),
  );
}

function excludedTitle(title: string) {
  return (
    /^(history|timeline|list|outline|index|glossary|bibliography) of /i.test(title) ||
    /^\d{1,4}( (BC|AD))?$/.test(title) ||
    /\b(century|decade) in (science|technology|medicine)\b/i.test(title)
  );
}

async function loadManualReviews() {
  const ledger = JSON.parse(await readFile(wikipediaCandidateReviewsPath, "utf8")) as {
    source_ready_count: number;
    groups: Array<ManualReview & { page_ids: number[] }>;
  };
  const reviews = new Map<number, ManualReview>();
  for (const group of ledger.groups) {
    if (!["exclude", "defer"].includes(group.decision) || !group.reason.trim()) {
      throw new Error("invalid Wikipedia candidate review group");
    }
    for (const pageId of group.page_ids) {
      if (!Number.isInteger(pageId) || reviews.has(pageId)) {
        throw new Error(`invalid or duplicate Wikipedia candidate review: ${pageId}`);
      }
      reviews.set(pageId, { decision: group.decision, reason: group.reason });
    }
  }
  if (ledger.source_ready_count !== reviews.size) {
    throw new Error("Wikipedia candidate review count is stale");
  }
  return reviews;
}

async function crawlWikipedia() {
  const [built, manualReviews] = await Promise.all([
    loadCatalog(),
    loadManualReviews(),
  ]);
  if (built.errors.length) throw new Error(built.errors.join("\n"));
  const discoveries = await discoverTitles();
  const pages = await fetchPages(discoveries);
  const qids = [...pages.values()].flatMap(({ page }) => {
    const qid = page.pageprops?.wikibase_item;
    return qid && /^Q\d+$/.test(qid) ? [qid] : [];
  });
  const entities = await fetchEntities(qids);
  const personProperties = ["P61", "P112", "P170", "P50", "P287", "P178"];
  const personIds = [...entities.values()]
    .filter((entity) => !itemIds(entity, "P31").includes("Q5") && datedClaims(entity).length > 0)
    .flatMap((entity) =>
      personProperties.flatMap((property) => itemIds(entity, property)),
    );
  const instanceIds = [...entities.values()].flatMap((entity) => itemIds(entity, "P31"));
  const relatedEntities = await fetchEntities([...personIds, ...instanceIds]);
  const existingByPage = new Map<number, string[]>();
  for (const node of built.catalog.nodes) {
    for (const ref of node.source_refs) {
      if (!ref.page_id) continue;
      const ids = existingByPage.get(ref.page_id) ?? [];
      ids.push(node.id);
      existingByPage.set(ref.page_id, ids);
    }
  }

  const excluded = { disambiguation: 0, human: 0, index_page: 0, missing_revision: 0 };
  const candidates = [...pages.values()].flatMap(({ page, discovery }) => {
    const revision = page.revisions?.[0];
    if (!revision) {
      excluded.missing_revision += 1;
      return [];
    }
    if (page.pageprops?.disambiguation !== undefined) {
      excluded.disambiguation += 1;
      return [];
    }
    if (excludedTitle(page.title)) {
      excluded.index_page += 1;
      return [];
    }
    const qid = page.pageprops?.wikibase_item;
    const entity = qid ? entities.get(qid) : undefined;
    if (itemIds(entity, "P31").includes("Q5")) {
      excluded.human += 1;
      return [];
    }
    const dates = datedClaims(entity);
    const people = personProperties
      .flatMap((property) =>
        itemIds(entity, property).map((id) => ({ id, property, entity: relatedEntities.get(id) })),
      )
      .filter(({ entity: person }) => itemIds(person, "P31").includes("Q5"))
      .map(({ id, property, entity: person }) => ({
        wikidata_id: id,
        relation: property,
        en: person?.labels?.en?.value ?? person?.labels?.zh?.value ?? id,
        zh: person?.labels?.zh?.value,
      }))
      .filter(
        (person, index, all) =>
          all.findIndex((candidate) => candidate.wikidata_id === person.wikidata_id) === index,
      );
    const existingNodeIds = [...new Set(existingByPage.get(page.pageid) ?? [])].sort();
    const preferredYear = dates[0]?.year;
    const instanceOf = itemIds(entity, "P31").map((id) => ({
      wikidata_id: id,
      en: relatedEntities.get(id)?.labels?.en?.value ?? id,
      zh: relatedEntities.get(id)?.labels?.zh?.value,
    }));
    const hasDevelopmentPerson = people.some((person) => person.relation !== "P112");
    const needsContext = instanceOf.some((item) =>
      /\b(organization|business|company|publisher|university|institution|academy|museum|library|archive|newspaper|journal|website|online service|country|state|empire|kingdom|dynasty|city|religion|culture|ethnic group|language|writing system|historical period|government agency|foundation)\b/i.test(
        item.en,
      ),
    );
    const manualReview = manualReviews.get(page.pageid);
    const reviewState = existingNodeIds.length
      ? "existing"
      : manualReview
        ? manualReview.decision === "exclude"
          ? "reviewed_excluded"
          : "reviewed_deferred"
        : preferredYear === undefined
          ? "needs_year"
          : hasDevelopmentPerson && !needsContext
            ? "ready"
            : people.length || needsContext
              ? "needs_context"
              : "needs_people";
    return [
      {
        page_id: page.pageid,
        revision_id: revision.revid,
        revision_timestamp: revision.timestamp,
        wikidata_id: qid,
        title: {
          en: page.title,
          zh: page.langlinks?.[0]?.title ?? entity?.labels?.zh?.value,
        },
        description: {
          en: entity?.descriptions?.en?.value,
          zh: entity?.descriptions?.zh?.value,
        },
        instance_of: instanceOf,
        fields: [...discovery.fields].sort(),
        discovered_from: [...discovery.sources].sort(),
        dates,
        preferred_year: preferredYear,
        people,
        existing_node_ids: existingNodeIds,
        review_state: reviewState,
        manual_review: existingNodeIds.length ? undefined : manualReview,
        wikipedia_url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(
          page.title.replaceAll(" ", "_"),
        )}&oldid=${revision.revid}`,
        wikidata_url: qid ? `https://www.wikidata.org/wiki/${qid}` : undefined,
      },
    ];
  });
  candidates.sort(
    (a, b) =>
      a.fields[0].localeCompare(b.fields[0]) ||
      (a.preferred_year ?? Number.POSITIVE_INFINITY) -
        (b.preferred_year ?? Number.POSITIVE_INFINITY) ||
      a.title.en.localeCompare(b.title.en),
  );

  const fieldStats = Object.fromEntries(
    (Object.keys(seeds) as Field[]).map((field) => {
      const items = candidates.filter((candidate) => candidate.fields.includes(field));
      return [
        field,
        {
          discovered: [...discoveries.values()].filter((item) => item.fields.has(field)).length,
          retained: items.length,
          new: items.filter((item) => item.review_state !== "existing").length,
          structured_year: items.filter((item) => item.preferred_year !== undefined).length,
          linked_people: items.filter((item) => item.people.length > 0).length,
          ready: items.filter((item) => item.review_state === "ready").length,
        },
      ];
    }),
  );

  return {
    generated_at: accessed,
    traversal: {
      depth: 1,
      page_link_cap: 2_500,
      category_member_cap: 2_500,
      seeds,
    },
    licenses: {
      wikipedia: "CC BY-SA 4.0; fixed revision URLs retained",
      wikidata: "CC0 1.0",
    },
    stats: {
      discovered_titles: discoveries.size,
      resolved_pages: pages.size,
      retained_candidates: candidates.length,
      new_candidates: candidates.filter((candidate) => candidate.review_state !== "existing").length,
      ready_candidates: candidates.filter((candidate) => candidate.review_state === "ready").length,
      excluded,
      fields: fieldStats,
    },
    candidates,
  };
}

export function checkCandidates(result: Awaited<ReturnType<typeof crawlWikipedia>>) {
  if (result.stats.retained_candidates !== result.candidates.length ||
      result.stats.ready_candidates !== result.candidates.filter((item) => item.review_state === "ready").length) {
    throw new Error("Wikipedia candidate counts are stale");
  }
  const pageIds = result.candidates.map((candidate) => candidate.page_id);
  if (new Set(pageIds).size !== pageIds.length) throw new Error("duplicate candidate page_id");
  for (const candidate of result.candidates) {
    if (!candidate.fields.length || !candidate.fields.every((field) => FieldSchema.options.includes(field))) {
      throw new Error(`${candidate.page_id}: missing or invalid discipline`);
    }
    if (new URL(candidate.wikipedia_url).searchParams.get("oldid") !== String(candidate.revision_id)) {
      throw new Error(`${candidate.page_id}: revision URL mismatch`);
    }
    if (candidate.review_state === "ready" && (!Number.isInteger(candidate.preferred_year) || !candidate.people.length)) {
      throw new Error(`${candidate.page_id}: ready candidate needs a year and people`);
    }
    if (candidate.review_state.startsWith("reviewed_") && !candidate.manual_review?.reason.trim()) {
      throw new Error(`${candidate.page_id}: review lacks a reason`);
    }
  }
}

async function main() {
  const write = process.argv.includes("--write");
  const result = await crawlWikipedia();
  checkCandidates(result);
  const next = `${JSON.stringify(result, null, 2)}\n`;
  if (write) {
    await writeFile(wikipediaCandidatesPath, next, "utf8");
    console.log(
      `Wikipedia candidates written: ${result.stats.retained_candidates} retained, ${result.stats.ready_candidates} ready`,
    );
    return;
  }
  const current = await readFile(wikipediaCandidatesPath, "utf8").catch(() => "");
  if (!sameSnapshot(current, next)) {
    console.error("Wikipedia candidate catalog is stale; run pnpm crawl:wikipedia -- --write");
    process.exitCode = 1;
  } else {
    console.log("Wikipedia candidate catalog is current");
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await main();
}
