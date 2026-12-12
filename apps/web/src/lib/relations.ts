import type { EdgeFrontmatter, GraphEdge } from "@e/schema";

export const relationGroups = {
  continuity: {
    label: { zh: "问题与概念承继", en: "Lineage" },
    color: "#3559b7",
  },
  formalization: {
    label: { zh: "形式化与表征", en: "Formalization" },
    color: "#6d4ccb",
  },
  practice: {
    label: { zh: "实验与测量", en: "Evidence & practice" },
    color: "#007f73",
  },
  revision: {
    label: { zh: "修正与替代", en: "Revision" },
    color: "#c2472d",
  },
  transfer: {
    label: { zh: "方法与跨域迁移", en: "Transfer" },
    color: "#a86100",
  },
  retrospective: {
    label: { zh: "后见分析", en: "Retrospective" },
    color: "#667085",
  },
} as const;

export type RelationGroupId = keyof typeof relationGroups;
export type RelationScope = 1 | 2 | "all";
export type RelationOrientation = "both" | "upstream" | "downstream";

export type RelationFamily = EdgeFrontmatter["relation_family"][number];

export const familyToGroup = {
  problem_continuation: "continuity",
  problem_dissolution: "revision",
  conceptual_inheritance: "continuity",
  conceptual_transfer: "transfer",
  methodological_transfer: "transfer",
  mathematical_formalization: "formalization",
  measurement_practice: "practice",
  instrument_enabled_transition: "practice",
  experimental_correction: "practice",
  representation_shift: "formalization",
  failed_path_reaction: "revision",
  theory_displacement: "revision",
  cross_disciplinary_bridge: "transfer",
  retrospective_analytical_connection: "retrospective",
} as const satisfies Record<RelationFamily, RelationGroupId>;

export type EdgeRole = "upstream" | "downstream" | "bidirectional" | "retrospective";
type RelationEdge = Pick<
  GraphEdge,
  "direction" | "from" | "relation_family" | "relation_mode" | "to"
>;

function groupForFamily(family: string | undefined): RelationGroupId {
  const group = familyToGroup[family as RelationFamily];
  if (!group) throw new Error(`Unmapped relation family: ${family ?? "(missing)"}`);
  return group;
}

/** The first family is the primary visual encoding; filters match every family. */
export function groupForEdge(edge: Pick<RelationEdge, "relation_family">): RelationGroupId {
  return groupForFamily(edge.relation_family[0]);
}

export function edgeMatchesGroup(
  edge: Pick<RelationEdge, "relation_family">,
  group: RelationGroupId,
) {
  return edge.relation_family.some((family) => groupForFamily(family) === group);
}

export function relationEdgeIdsWithinHops(
  edges: ReadonlyArray<Pick<GraphEdge, "direction" | "from" | "id" | "to">>,
  seedIds: Iterable<string>,
  scope: RelationScope,
  orientation: RelationOrientation,
) {
  if (scope === "all" && orientation === "both") {
    return new Set(edges.map((edge) => edge.id));
  }

  let frontier = new Set(seedIds);
  const visitedNodes = new Set(frontier);
  const edgeIds = new Set<string>();
  for (let hop = 0; (scope === "all" || hop < scope) && frontier.size > 0; hop += 1) {
    const next = new Set<string>();
    for (const edge of edges) {
      let nextId: string | undefined;
      if (orientation === "both" || edge.direction === "bidirectional") {
        if (frontier.has(edge.from)) nextId = edge.to;
        else if (frontier.has(edge.to)) nextId = edge.from;
      } else if (edge.direction !== "retrospective") {
        const arrowSource = edge.direction === "forward" ? edge.from : edge.to;
        const arrowTarget = edge.direction === "forward" ? edge.to : edge.from;
        const current = orientation === "downstream" ? arrowSource : arrowTarget;
        if (frontier.has(current)) {
          nextId = orientation === "downstream" ? arrowTarget : arrowSource;
        }
      }
      if (!nextId) continue;
      edgeIds.add(edge.id);
      if (!visitedNodes.has(nextId)) next.add(nextId);
    }
    for (const id of next) visitedNodes.add(id);
    frontier = next;
  }
  return edgeIds;
}

export function edgeRoleForNode(edge: RelationEdge, nodeId: string): EdgeRole | null {
  if (nodeId !== edge.from && nodeId !== edge.to) return null;
  if (edge.direction === "bidirectional") return "bidirectional";
  if (edge.direction === "retrospective") return "retrospective";
  if (edge.direction !== "forward" && edge.direction !== "backward") {
    throw new Error(`Unknown edge direction: ${edge.direction}`);
  }

  const arrowSource = edge.direction === "forward" ? edge.from : edge.to;
  return nodeId === arrowSource ? "downstream" : "upstream";
}
