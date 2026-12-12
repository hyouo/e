import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { wikipediaSourceId, type SourceRef } from "@e/schema";
import { readNodes } from "./buildGraphJson";
import { wikipediaProvenancePath, wikipediaTitleOverridesPath } from "./paths";
import { chunks, normalizedTitle, resolveTitle, sameSnapshot } from "./wikipedia";

const API = "https://en.wikipedia.org/w/api.php";
const accessed = new Date().toISOString().slice(0, 10);

type WikiPage = {
  pageid: number;
  title: string;
  pageprops?: { disambiguation?: string; wikibase_item?: string };
  revisions?: Array<{ revid: number; timestamp: string }>;
  missing?: boolean;
};

type WikiQuery = {
  error?: { code: string; info: string };
  query?: {
    normalized?: Array<{ from: string; to: string }>;
    redirects?: Array<{ from: string; to: string }>;
    pages?: WikiPage[];
  };
};

type Unresolved = {
  kind: "node" | "person";
  id: string;
  query: string;
  candidate_url: string;
};

type Provenance = {
  generated_at: string;
  nodes: Record<string, SourceRef>;
  people: Record<string, { wikidata_id: string; url: string }>;
  unresolved: Unresolved[];
};

async function fetchPages(titles: string[]) {
  const requested = [...new Set(titles.map(normalizedTitle).filter(Boolean))].sort();
  const result = new Map<string, WikiPage>();

  for (const batch of chunks(requested, 50)) {
    const params = new URLSearchParams({
      action: "query",
      format: "json",
      formatversion: "2",
      redirects: "1",
      prop: "revisions|pageprops",
      rvprop: "ids|timestamp",
      titles: batch.join("|"),
    });
    let response: Response | undefined;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        response = await fetch(`${API}?${params}`, {
          headers: {
            "user-agent": "ScienceHistoryAtlas/1.0 (local research provenance sync)",
          },
          signal: AbortSignal.timeout(30_000),
        });
      } catch (error) {
        if (attempt === 4) throw error;
        await wait(2 ** attempt * 1_000);
        continue;
      }
      if (response.ok) break;
      if (response.status !== 429 && response.status !== 503) {
        throw new Error(`Wikipedia API ${response.status}: ${response.statusText}`);
      }
      const retryAfter = Number(response.headers.get("retry-after") ?? NaN);
      await wait(Number.isFinite(retryAfter) ? retryAfter * 1_000 : 2 ** attempt * 1_000);
    }
    if (!response?.ok) {
      throw new Error(`Wikipedia API ${response?.status}: ${response?.statusText}`);
    }
    const data = (await response.json()) as WikiQuery;
    if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);
    if (!data.query?.pages) throw new Error("Wikipedia query returned no pages");
    const aliases = new Map<string, string>();
    for (const item of [...(data.query.normalized ?? []), ...(data.query.redirects ?? [])]) {
      aliases.set(normalizedTitle(item.from), normalizedTitle(item.to));
    }
    const pages = new Map(
      data.query.pages
        .filter((page) => !page.missing)
        .map((page) => [normalizedTitle(page.title), page]),
    );
    for (const title of batch) {
      const page = pages.get(resolveTitle(title, aliases));
      if (page && page.pageprops?.disambiguation === undefined) result.set(title, page);
    }
    await wait(250);
  }

  return result;
}

function pageRef(page: WikiPage): SourceRef {
  const revision = page.revisions?.[0];
  if (!revision) throw new Error(`${page.title}: missing latest revision`);
  return {
    id: wikipediaSourceId,
    locator: page.title,
    url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(page.title.replaceAll(" ", "_"))}&oldid=${revision.revid}`,
    language: "en",
    page_id: page.pageid,
    revision_id: revision.revid,
    accessed,
  };
}

function candidateUrl(query: string) {
  return `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`;
}

export async function syncWikipedia(): Promise<Provenance> {
  const { items: nodes, errors } = await readNodes();
  if (errors.length) throw new Error(errors.join("\n"));
  const titleOverrides = JSON.parse(
    await readFile(wikipediaTitleOverridesPath, "utf8"),
  ) as Record<string, string>;
  const nodeIds = new Set(nodes.map((node) => node.id));
  for (const [id, title] of Object.entries(titleOverrides)) {
    if (!nodeIds.has(id)) throw new Error(`Wikipedia title override has unknown node ${id}`);
    if (!title.trim()) throw new Error(`Wikipedia title override is empty for ${id}`);
  }
  const nodeTitles = nodes.flatMap((node) => [
    titleOverrides[node.id] ?? "",
    node.title.en,
    ...node.aliases.en,
  ]);
  const personNames = nodes.flatMap((node) => node.people.map((person) => person.en));
  const pages = await fetchPages([...nodeTitles, ...personNames]);
  const nodeRefs: Record<string, SourceRef> = {};
  const people: Provenance["people"] = {};
  const unresolved: Unresolved[] = [];

  for (const node of [...nodes].sort((a, b) => a.id.localeCompare(b.id))) {
    const candidates = [
      titleOverrides[node.id] ?? "",
      node.title.en,
      ...node.aliases.en,
    ]
      .map(normalizedTitle)
      .filter(Boolean);
    const exact = candidates.map((candidate) => pages.get(candidate)).find(Boolean);
    if (exact) {
      nodeRefs[node.id] = pageRef(exact);
    } else {
      unresolved.push({
        kind: "node",
        id: node.id,
        query: node.title.en,
        candidate_url: candidateUrl(node.title.en),
      });
    }
  }

  for (const name of [...new Set(personNames)].sort()) {
    const page = pages.get(normalizedTitle(name));
    const wikidataId = page?.pageprops?.wikibase_item;
    if (page && wikidataId && /^Q\d+$/.test(wikidataId)) {
      people[name] = {
        wikidata_id: wikidataId,
        url: `https://www.wikidata.org/wiki/${wikidataId}`,
      };
    } else {
      unresolved.push({
        kind: "person",
        id: name,
        query: name,
        candidate_url: candidateUrl(name),
      });
    }
  }

  return {
    generated_at: accessed,
    nodes: nodeRefs,
    people,
    unresolved: unresolved.sort(
      (a, b) => a.kind.localeCompare(b.kind) || a.id.localeCompare(b.id),
    ),
  };
}

async function main() {
  const write = process.argv.includes("--write");
  const next = `${JSON.stringify(await syncWikipedia(), null, 2)}\n`;
  if (write) {
    await writeFile(wikipediaProvenancePath, next, "utf8");
    console.log(`Wikipedia provenance written: ${wikipediaProvenancePath}`);
    return;
  }

  const current = await readFile(wikipediaProvenancePath, "utf8").catch(() => "");
  if (!sameSnapshot(current, next)) {
    console.error("Wikipedia provenance is stale; run pnpm sync:wikipedia -- --write");
    process.exitCode = 1;
  } else {
    console.log("Wikipedia provenance is current");
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await main();
}
