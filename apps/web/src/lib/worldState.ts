import type { Library } from "./atlas";
import type { Lang } from "./text";
import { edgeMatchesGroup, type RelationGroupId } from "./relations";
import { frame, fullView, trace, type World } from "./world";

export type RouteQuery = { from: string; to: string; directed: boolean };
export type WorldState = { selected: string; route?: RouteQuery; field: string; group: string };
export function readView(lib: Library, search: string): WorldState {
  const p = new URLSearchParams(search);
  const valid = (id: string) => (lib.byId.has(id) ? id : "");
  const id = p.get("edge") || p.get("node") || "";
  const route = p.has("path")
    ? { from: valid(p.get("from") ?? ""), to: valid(p.get("to") ?? ""), directed: p.get("path") === "direct" }
    : undefined;
  return {
    selected: lib.byEdge.has(id) ? id : valid(id),
    route,
    field: p.get("field") ?? "",
    group: p.get("group") ?? "",
  };
}
export function viewAddress(s: WorldState, lang: Lang) {
  const p = new URLSearchParams();
  if (s.selected) p.set(s.selected.startsWith("edge.") ? "edge" : "node", s.selected);
  if (s.route) {
    p.set("path", s.route.directed ? "direct" : "both");
    if (s.route.from) p.set("from", s.route.from);
    if (s.route.to) p.set("to", s.route.to);
  }
  if (s.field) p.set("field", s.field);
  if (s.group) p.set("group", s.group);
  if (lang === "en") p.set("lang", "en");
  return "/graph/" + (p.size ? "?" + p : "");
}
export const cleared: WorldState = { selected: "", group: "", field: "" };

// Build the camera and highlighted links from the same selection. A field or
// relationship filter must not pull hidden neighbours into the visible frame.
export function mapScene(lib: Library, world: World, state: WorldState) {
  const { route, field, group, selected } = state;
  const path = route?.from && route.to ? trace(lib, route.from, route.to, route.directed) : undefined;
  const visible =
    !group && !field
      ? null
      : new Set(
          world.strands
            .filter(
              ({ link, a, b }) =>
                (!field || a.node.field.some((f) => f === field) || b.node.field.some((f) => f === field)) &&
                (!group ||
                  (group === "cross" ? a.lane !== b.lane : edgeMatchesGroup(link, group as RelationGroupId))),
            )
            .map(({ link }) => link.id),
        );
  function highlight(id: string) {
    const nodes = new Set<string>();
    const edges = new Set<string>();
    if (!id && route) {
      for (const endpoint of path?.nodes ?? [route.from, route.to]) if (endpoint) nodes.add(endpoint);
      for (const link of path?.edges ?? []) edges.add(link.id);
    } else {
      if (world.byId.has(id)) nodes.add(id);
      const line = world.byEdge.get(id);
      for (const link of line ? [line.link] : (lib.links.get(id) ?? [])) {
        if (visible && !visible.has(link.id)) continue;
        nodes.add(link.from);
        nodes.add(link.to);
        edges.add(link.id);
      }
    }
    return { nodes, edges };
  }
  function fit(narrow: boolean) {
    if (!selected && (!route?.from || !route.to)) return fullView;
    const limit = !selected ? 3 : world.byEdge.has(selected) ? 4 : narrow ? 5 : 3.2;
    return frame(
      Array.from(highlight(selected).nodes, (id) => world.byId.get(id)!),
      limit,
    );
  }
  return { path, visible, highlight, fit };
}
