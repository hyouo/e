import { matchesNode, type Entry, type Library } from "./atlas";
import { disciplineFor } from "./disciplines";
import { eraForYear, nodeYear } from "./timeline";
import { modeLabels } from "./text";

export type DirectoryPage = "search" | "sources" | "people";
export type Profile = { person: Entry["people"][number]; entries: Entry[] };
export type Filters = Record<string, string>;

export function changeFilters(current: URLSearchParams, part: string, changes: Filters) {
  const params = new URLSearchParams(current);
  if (changes.part && changes.part !== part) {
    for (const key of ["type", "mode", "certainty", "evidence"]) params.delete(key);
    if (changes.part === "all" || changes.part === "sources") {
      for (const key of ["era", "from", "to"]) params.delete(key);
    }
  }
  if ("era" in changes) {
    params.delete("from");
    params.delete("to");
  }
  if ("from" in changes || "to" in changes) params.delete("era");
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  return params;
}

export function peopleIndex(nodes: Entry[]) {
  const profiles = new Map<string, Profile>();
  for (const node of nodes) {
    for (const person of node.people) {
      const profile = profiles.get(person.en) ?? { person, entries: [] };
      profile.entries.push(node);
      profiles.set(person.en, profile);
    }
  }
  return Array.from(profiles.values());
}

const typePatterns: Record<string, RegExp> = {
  method: /method|practice|procedure|experiment|observation|measurement|proof|algorithm/,
  instrument: /instrument|telescope|device|microscop|spectrograph|apparatus|calculator|machine/,
  theory: /theory|model|theoretical/,
  superseded: /failed|superseded|competing_model|theory_crisis|phlogiston/,
  text: /text|treatise|compendium|book/,
};

export function searchAtlas(lib: Library, params: URLSearchParams, page: DirectoryPage) {
  const get = (key: string) => params.get(key) ?? "";
  const query = get("q").trim().toLowerCase();
  const field = get("field");
  const era = get("era");
  const kind = get("type");
  const status = get("status");
  const confidence = get("certainty");
  const mode = get("mode");
  const evidence = get("evidence");
  const start = get("from");
  const end = get("to");
  const scoped = era || start || end || kind || confidence || evidence;
  const tab = get("part");
  const part =
    page !== "search"
      ? page
      : ["all", "nodes", "edges", "sources"].includes(tab)
        ? tab
        : mode
          ? "edges"
          : query && !scoped
            ? "all"
            : "nodes";
  const overview = part === "nodes" && !query && !field && !status && !scoped;
  const hasField = (fields: string[]) =>
    !field || fields.includes(field) || fields.some((f) => "domain-" + disciplineFor(f)?.domain === field);
  const dated = part === "nodes" || part === "edges";
  const inEra = (n: Entry) =>
    (!era || eraForYear(nodeYear(n)) === era) &&
    (!dated || ((!start || n.period.end_year >= Number(start)) && (!end || n.period.start_year <= Number(end))));
  const eligible = (n: Entry) => hasField(n.field) && inEra(n);
  const contains = (...str: string[]) => !query || str.some((s) => s.toLowerCase().includes(query));
  const matchesProfile = ({ person, entries }: Profile) => {
    if (kind === "cross" && new Set(entries.flatMap((n) => n.field)).size < 2) return false;
    const byName = contains(person.en, person.zh, person.wikidata_id ?? "");
    return entries.some((n) => eligible(n) && (byName || contains(n.title.zh, n.title.en, n.id)));
  };
  const hasEvidence = (item: Pick<Entry, "source_refs">) =>
    !evidence ||
    item.source_refs.some((ref) => {
      const type = lib.bySource.get(ref.id)!.type;
      if (evidence === "primary") return ["translation", "edition", "primary_source"].includes(type);
      if (evidence === "scholarly") return ["monograph", "textbook", "article", "reference"].includes(type);
      return ["encyclopedia", "dataset", "web_lead"].includes(type);
    });

  // The All tab keeps only the filters shared by all three record types.
  const allNodes =
    page !== "search"
      ? []
      : lib.nodes.filter(
          (n) =>
            hasField(n.field) && (!status || n.status.content === status) && (!query || matchesNode(n, query)),
        );
  const allEdges =
    page !== "search"
      ? []
      : lib.edges.filter((e) => {
          const from = lib.byId.get(e.from)!;
          const to = lib.byId.get(e.to)!;
          const label = modeLabels[e.relation_mode];
          return (
            (hasField(from.field) || hasField(to.field)) &&
            (!status || e.status.content === status) &&
            contains(
              e.id,
              from.title.zh,
              from.title.en,
              to.title.zh,
              to.title.en,
              label.zh,
              label.en,
              ...e.notes.flatMap((n) => [n.zh, n.en]),
            )
          );
        });
  const allSources =
    page === "people"
      ? []
      : lib.sources.filter(
          (s) =>
            hasField(s.field) &&
            (!status || status === s.status) &&
            contains(
              s.title.en,
              s.title.zh,
              s.citation.author,
              s.citation.title,
              String(s.citation.year),
              s.id,
              s.body,
            ),
        );
  const nodes = allNodes.filter((n) => {
    if (!inEra(n)) return false;
    if (part !== "nodes") return true;
    if (!hasEvidence(n) || (confidence && n.certainty.interpretation !== confidence)) return false;
    if (kind === "inquiry") return Object.keys(n.inquiry).length > 0;
    return !kind || [...n.type, ...n.tags].some((t) => typePatterns[kind]?.test(t));
  });
  const edges = allEdges.filter((e) => {
    if ((era || start || end) && !eligible(lib.byId.get(e.from)!) && !eligible(lib.byId.get(e.to)!)) return false;
    if (part !== "edges") return true;
    if (!hasEvidence(e) || (confidence && e.certainty !== confidence)) return false;
    return !mode || (mode === "pending" ? e.pending : e.relation_mode === mode);
  });
  if (part === "nodes" && get("order") === "recent") nodes.reverse();
  const sources = allSources.filter((s) => part !== "sources" || !kind || kind === s.type);
  const total = allNodes.length + allEdges.length + allSources.length;
  return { nodes, edges, sources, allSources, total, part, overview, matchesProfile, field, query, kind, era };
}

export type SearchResults = ReturnType<typeof searchAtlas>;
