import type { GraphData, GraphEdge, GraphNode, GraphSource } from "@e/schema";
import type { Text } from "./text";
import { nodeYear } from "./timeline";

export type Entry = Pick<GraphNode, "id" | "title" | "summary" | "field" | "type" | "period" |
  "people" | "aliases" | "certainty" | "status" | "inquiry" | "source_refs" | "tags">;
export type Link = Pick<GraphEdge, "id" | "from" | "to" | "direction" | "relation_family" |
  "relation_mode" | "certainty" | "status" | "source_refs"> & { pending: boolean; notes: Text[] };
export type Source = Pick<GraphSource, "id" | "title" | "type" | "citation" | "status" | "field" | "body">;
export type Atlas = { nodes: Entry[]; edges: Link[]; sources: Source[] };

function paragraph(text: string) {
  return text.replace(/^(中文：|English: *)/, "").replace(/[\x60*]/g, "")
    .replace(/(\p{Script=Han})\r?\n(?=\p{Script=Han})/gu, "$1").replace(/\s+/g, " ").trim();
}

// Earlier notes use a single bilingual paragraph. Full records retain the original Markdown.
export function edgeNotes(body: string): Text[] {
  const parts = body.replace(/^# [^\n]*\n/, "").trim().split(/^## .+$/m);
  const sections = parts.length > 1 ? parts.slice(1, 7) : parts;
  return sections.map(section => {
    const [first, second] = section.trim().split(/\r?\n\s*\r?\n/);
    if (second) return { zh: paragraph(first), en: paragraph(second) };
    const [zh, en] = first.split(/(?<=。)\s*(?:\/\s*)?(?=[a-zA-Z])/);
    return { zh: paragraph(zh), en: paragraph(en ?? zh) };
  });
}

export function makeAtlas(graph: GraphData): Atlas {
  const nodes = graph.nodes.map(({ id, title, summary, field, type, people, aliases,
    period, certainty, status, source_refs, inquiry, tags }) => ({
    id, title, summary, field, type, people, aliases, period, certainty, status, source_refs, inquiry, tags,
  })).sort((a, b) => nodeYear(a) - nodeYear(b));
  const edges = graph.edges.map(({ id, from, to, direction, relation_mode, relation_family,
    certainty, status, source_refs, tags, body }) => ({
    id, from, to, direction, relation_mode, relation_family, certainty, status, source_refs,
    pending: tags.includes("evidence-locator-pending"), notes: edgeNotes(body),
  }));
  const sources = graph.sources.map(({ id, title, type, citation, status, field, body }) =>
    ({ id, title, type, citation, status, field, body: paragraph(body) }));
  return { nodes, edges, sources };
}

export function indexAtlas(atlas: Atlas) {
  const byId = new Map(atlas.nodes.map(n => [n.id, n]));
  const bySource = new Map(atlas.sources.map(s => [s.id, s]));
  const byEdge = new Map(atlas.edges.map(e => [e.id, e]));
  const links = new Map(atlas.nodes.map(n => [n.id, [] as Link[]]));
  for (const edge of atlas.edges) {
    links.get(edge.from)!.push(edge);
    links.get(edge.to)!.push(edge);
  }
  return { ...atlas, byId, byEdge, bySource, links };
}
export type Library = ReturnType<typeof indexAtlas>;

export function matchesNode(n: Entry, query: string) {
  return [n.title.zh, n.title.en, n.id, n.summary?.zh, n.summary?.en, ...n.aliases.zh,
    ...n.aliases.en, ...n.people.flatMap(p => [p.zh, p.en]), ...n.tags, ...n.type,
    ...Object.values(n.inquiry).flatMap(answer => [answer.zh, answer.en])]
    .some(value => value?.toLowerCase().includes(query));
}
