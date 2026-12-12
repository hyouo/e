import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import type { GraphData, GraphEdge } from "@e/schema";
import {
  edgeMatchesGroup,
  edgeRoleForNode,
  familyToGroup,
  groupForEdge,
  relationEdgeIdsWithinHops,
  relationGroups,
  type RelationGroupId,
} from "./relations";

const graph = JSON.parse(
  await readFile(new URL("../data/graph.json", import.meta.url), "utf8"),
) as GraphData;

for (const edge of graph.edges) {
  for (const family of edge.relation_family) {
    assert.ok(family in familyToGroup, `${edge.id}: unmapped family ${family}`);
  }
  assert.equal(groupForEdge(edge), familyToGroup[edge.relation_family[0] as keyof typeof familyToGroup]);
}

for (const [id, group] of Object.entries(relationGroups)) {
  assert.ok(group.label.zh && group.label.en && group.color, `${id}: incomplete metadata`);
}

const multiFamily: Parameters<typeof groupForEdge>[0] = {
  relation_family: ["problem_continuation", "experimental_correction"],
};
assert.equal(groupForEdge(multiFamily), "continuity");
assert.equal(edgeMatchesGroup(multiFamily, "continuity"), true);
assert.equal(edgeMatchesGroup(multiFamily, "practice"), true);
assert.equal(edgeMatchesGroup(multiFamily, "revision"), false);

const roleEdge = (
  direction: GraphEdge["direction"],
): Parameters<typeof edgeRoleForNode>[0] => ({
  direction,
  from: "node.a",
  relation_family: ["problem_continuation"],
  relation_mode: "direct_influence",
  to: "node.b",
});

assert.equal(edgeRoleForNode(roleEdge("forward"), "node.a"), "downstream");
assert.equal(edgeRoleForNode(roleEdge("forward"), "node.b"), "upstream");
assert.equal(edgeRoleForNode(roleEdge("backward"), "node.a"), "upstream");
assert.equal(edgeRoleForNode(roleEdge("backward"), "node.b"), "downstream");
assert.equal(edgeRoleForNode(roleEdge("bidirectional"), "node.a"), "bidirectional");
assert.equal(edgeRoleForNode(roleEdge("bidirectional"), "node.b"), "bidirectional");
assert.equal(edgeRoleForNode(roleEdge("retrospective"), "node.a"), "retrospective");
assert.equal(edgeRoleForNode(roleEdge("retrospective"), "node.b"), "retrospective");
assert.equal(
  edgeRoleForNode({ ...roleEdge("forward"), relation_mode: "speculative" }, "node.a"),
  "downstream",
);
assert.equal(
  edgeRoleForNode(
    {
      ...roleEdge("forward"),
      relation_family: ["problem_continuation", "retrospective_analytical_connection"],
    },
    "node.b",
  ),
  "upstream",
);
assert.equal(
  edgeRoleForNode({ ...roleEdge("bidirectional"), relation_mode: "speculative" }, "node.a"),
  "bidirectional",
);
assert.equal(
  edgeRoleForNode({ ...roleEdge("forward"), relation_mode: "retrospective_connection" }, "node.a"),
  "downstream",
);
assert.equal(edgeRoleForNode(roleEdge("forward"), "node.c"), null);

const hopEdges = [
  { id: "ab", direction: "forward" as const, from: "a", to: "b" },
  { id: "bc", direction: "forward" as const, from: "b", to: "c" },
  { id: "cd", direction: "forward" as const, from: "c", to: "d" },
  { id: "xy", direction: "forward" as const, from: "x", to: "y" },
];
assert.deepEqual([...relationEdgeIdsWithinHops(hopEdges, ["a"], 1, "both")], ["ab"]);
assert.deepEqual([...relationEdgeIdsWithinHops(hopEdges, ["a"], 2, "both")], ["ab", "bc"]);
assert.deepEqual(
  [...relationEdgeIdsWithinHops(hopEdges, ["b", "c"], 1, "both")],
  ["ab", "bc", "cd"],
);
assert.equal(relationEdgeIdsWithinHops(hopEdges, [], "all", "both").size, hopEdges.length);

const directedEdges = [
  { id: "ab", direction: "forward" as const, from: "a", to: "b" },
  { id: "bc", direction: "backward" as const, from: "c", to: "b" },
  { id: "cd", direction: "bidirectional" as const, from: "c", to: "d" },
  { id: "ar", direction: "retrospective" as const, from: "a", to: "r" },
  { id: "xy", direction: "forward" as const, from: "x", to: "y" },
];
assert.deepEqual(
  [...relationEdgeIdsWithinHops(directedEdges, ["b"], 1, "upstream")],
  ["ab"],
);
assert.deepEqual(
  [...relationEdgeIdsWithinHops(directedEdges, ["b"], 2, "downstream")],
  ["bc", "cd"],
);
assert.deepEqual(
  [...relationEdgeIdsWithinHops(directedEdges, ["a"], "all", "downstream")],
  ["ab", "bc", "cd"],
);
assert.deepEqual(
  [...relationEdgeIdsWithinHops(directedEdges, ["a"], 1, "both")],
  ["ab", "ar"],
);

const representedGroups = new Set(
  graph.edges.flatMap((edge) =>
    edge.relation_family.map((family) => familyToGroup[family as keyof typeof familyToGroup]),
  ),
);
assert.deepEqual(
  representedGroups,
  new Set(Object.keys(relationGroups) as RelationGroupId[]),
  "current graph should exercise every relation group",
);

console.log(`relations self-check passed: ${graph.edges.length} edges, ${representedGroups.size} groups`);
