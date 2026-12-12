import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  EdgeSchema,
  NodeSchema,
  SourceNoteSchema,
  SourceRefSchema,
  WikipediaProvenanceSchema,
  wikipediaSourceId,
  type GraphEdge,
  type GraphNode,
  type GraphSource,
} from "@e/schema";
import { checkCandidates } from "./crawlWikipedia";
import { attachProvenance, integrityErrors, publicGraph } from "./graphPolicy";
import { wikipediaCandidatesPath } from "./paths";
import { hasExplanation, parseInquiry } from "./readMarkdown";
import { sameSnapshot } from "./wikipedia";

const draft = {
  phase: 1,
  status: { content: "draft" },
  language_status: { zh: "draft", en: "stub" },
  source_refs: ["source.test"],
};
const document = { path: "test.md", body: "# 示例", url: "/test" };

function node(id: string): GraphNode {
  return {
    ...NodeSchema.parse({
      ...draft,
      id,
      title: { zh: "示例", en: "Example" },
      field: ["mathematics"],
      period: { label: "1 BCE", start_year: -1, end_year: -1 },
      region: ["example_region"],
      type: ["text"],
      certainty: { chronology: "medium", interpretation: "medium" },
    }),
    ...document,
    inquiry: {},
  };
}

function edge(): GraphEdge {
  return {
    ...EdgeSchema.parse({
      ...draft,
      id: "edge.math.a__math.b",
      from: "math.a",
      to: "math.b",
      direction: "forward",
      period_relation: "near",
      relation_family: ["conceptual_transfer"],
      relation_mode: "direct_influence",
      certainty: "high",
    }),
    ...document,
    body: "对前一项命题的引用。",
  };
}

function source(type: GraphSource["type"]): GraphSource {
  return {
    ...SourceNoteSchema.parse({
      id: "source.test",
      title: { zh: "示例", en: "Example" },
      field: ["mathematics"],
      period: ["ancient"],
      status: "source_checked",
      type,
    }),
    ...document,
  };
}

test("a draft accepts one H1 and only the available inquiry sections", () => {
  assert.deepEqual(parseInquiry("# 题目"), {});
  const body = [
    "# 题目", "## 历史问题 / Problem", "如何**证明**？", "How to *prove*?",
    "## 关键变化 / Core move", "逐步推演。", "## 史料笔记", "```md\n# 文献摘录\n```",
  ].join("\n\n");
  assert.deepEqual(parseInquiry(body), {
    problem: { zh: "如何证明？", en: "How to prove?" },
    move: { zh: "逐步推演。" },
  });
  assert.throws(() => parseInquiry("# 标题\n\n# 重复标题"), /H1/);
  assert.throws(() => parseInquiry(body + "\n\n## 关键变化 / Core move"), /duplicate section/);
  assert.equal(hasExplanation("# 标题\n\n## 关系概括"), false);
  assert.equal(hasExplanation("给出证据与限制。"), true);
});

test("all Markdown records are validated, only visible records are exported", () => {
  const a = node("math.a");
  const b = node("math.b");
  const link = edge();
  a.related_nodes = [b.id];
  const catalog = { nodes: [a, b], edges: [link], sources: [source("article")] };
  assert.deepEqual(integrityErrors(catalog), []);
  b.status.graph = "hidden";
  const { graph } = publicGraph(catalog);
  assert.deepEqual(graph.nodes.map((item) => item.id), [a.id]);
  assert.deepEqual(graph.nodes[0].related_nodes, []);
  assert.deepEqual(graph.edges, []);
  b.status.graph = "visible";
  link.status.graph = "hidden";
  assert.deepEqual(publicGraph(catalog).graph.edges, []);

  link.source_refs = [{ id: "source.missing" }];
  const errors = integrityErrors({ ...catalog, nodes: [a, a] }).join("\n");
  assert.match(errors, /duplicate node ID math.a/);
  assert.match(errors, /missing related node math.b/);
  assert.match(errors, /missing to node math.b/);
  assert.match(errors, /missing source note source.missing/);
});

test("only located scholarly or primary evidence supports strong direct influence", () => {
  const link = edge();
  const catalog = { nodes: [node("math.a"), node("math.b")], edges: [link] };
  const publish = (type: GraphSource["type"]) => publicGraph({ ...catalog, sources: [source(type)] });
  assert.deepEqual(publish("article").downgraded, [link.id]);
  link.source_refs[0].locator = "Book I, prop. 1";
  for (const type of ["web_lead", "dataset", "encyclopedia"] as const) {
    const { graph, downgraded } = publish(type);
    assert.deepEqual(downgraded, [link.id]);
    assert.equal(graph.edges[0].certainty, "low");
    assert.equal(graph.edges[0].status.content, "draft");
  }
  assert.equal(publish("translation").graph.edges[0].certainty, "high");
  link.certainty = "disputed";
  assert.equal(publish("web_lead").graph.edges[0].certainty, "disputed");
});

test("stubs cannot be published as stable explanations", () => {
  const stub = node("math.a");
  stub.status.content = "stable";
  const errors = integrityErrors({ nodes: [stub], edges: [], sources: [source("textbook")] });
  assert.match(errors.join("\n"), /bilingual review/);
  assert.match(errors.join("\n"), /历史问题/);
});

test("Wikipedia links point to the pinned revision and retain explicit citations", () => {
  const item = node("math.a");
  const ref = {
    id: wikipediaSourceId,
    page_id: 1,
    revision_id: 2,
    accessed: "2026-07-29",
    url: "https://en.wikipedia.org/w/index.php?oldid=2",
  };
  const snapshot = { nodes: { [item.id]: ref }, people: {} };
  item.source_refs.push({ id: wikipediaSourceId, locator: "§ 1" });
  attachProvenance([item], WikipediaProvenanceSchema.parse(snapshot));
  assert.deepEqual(item.source_refs[1], { ...ref, locator: "§ 1" });
  ref.revision_id = 3;
  assert.equal(WikipediaProvenanceSchema.safeParse(snapshot).success, false);
  assert.equal(SourceRefSchema.safeParse(ref).success, false);
});

test("the candidate catalog has valid revisions, classifications and review decisions", async () => {
  checkCandidates(JSON.parse(await readFile(wikipediaCandidatesPath, "utf8")));
});

test("a later access date alone does not invalidate a pinned snapshot", () => {
  const snapshot = (date: string, revision: number) =>
    JSON.stringify({ generated_at: date, nodes: { a: { accessed: date, revision_id: revision } } });
  const original = snapshot("2026-07-01", 1);
  assert.equal(sameSnapshot(original, snapshot("2026-07-02", 1)), true);
  assert.equal(sameSnapshot(original, snapshot("2026-07-02", 2)), false);
});
