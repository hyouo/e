import assert from "node:assert/strict";
import test from "node:test";
import { FieldSchema } from "@e/schema";
import { catalog } from "./catalog";
import { indexAtlas, makeAtlas, matchesNode, edgeNotes } from "./atlas";
import { disciplineMeta } from "./disciplines";
import { neighborhood, route } from "./scene";
import { stories, storyScene, cardWidth, cardHeight, width } from "./stories";
import { nodeYear, eraForYear } from "./timeline";
import { symbol } from "./text";
import { searchAtlas, changeFilters } from "./search";
import { frame, fullView, makeWorld, routes, trace, zoomAt } from "./world";
import { project, spreadFocus } from "./atlasPaint";
import { cleared, mapScene, readView, viewAddress } from "./worldState";
import { readingSections } from "./reading";

const lib = indexAtlas(makeAtlas(catalog));
const euclid = lib.byId.get("math.ancient.euclid-elements")!;

test("the atlas places every published event once, in time order, with both ends of every connection", () => {
  const world = makeWorld(lib);
  assert.equal(world.sites.length, lib.nodes.length);
  assert.equal(world.byId.size, lib.nodes.length);
  const sites = [...world.sites].sort((a, b) => a.x - b.x);
  const positions = new Set<string>();
  for (const [i, site] of sites.entries()) {
    assert.ok(site.x > 0 && site.x < 1 && site.y > 0 && site.y < 1, site.node.id);
    const pos = [site.x, site.y].join(",");
    assert.ok(!positions.has(pos), site.node.id);
    positions.add(pos);
    if (i) assert.ok(nodeYear(sites[i - 1].node) <= nodeYear(site.node), site.node.id);
  }
  for (const link of lib.edges) {
    const line = world.byEdge.get(link.id)!;
    assert.equal(line.a.node.id, link.from);
    assert.equal(line.b.node.id, link.to);
  }
});

test("directed routes follow only supported arrows, while comparisons stay available for reading", () => {
  for (const route of routes) {
    const path = trace(lib, route.from, route.to, true)!;
    assert.ok(path.edges.length >= 2, route.zh);
    assert.equal(path.nodes[0], route.from);
    assert.equal(path.nodes.at(-1), route.to);
    for (const [i, edge] of path.edges.entries()) {
      assert.ok(!edge.pending);
      assert.equal(symbol(edge), edge.from === path.nodes[i] ? "→" : "←");
      assert.ok([edge.from, edge.to].includes(path.nodes[i + 1]));
    }
  }
  for (const edge of [
    lib.edges.find((e) => e.pending)!,
    lib.edges.find((e) => symbol(e) === "⋯")!,
    lib.edges.find((e) => symbol(e) === "↔")!,
  ]) {
    const single = indexAtlas({ ...lib, edges: [edge] });
    assert.equal(trace(single, edge.from, edge.to, true), undefined);
    assert.equal(trace(single, edge.to, edge.from, true), undefined);
    assert.deepEqual(trace(single, edge.to, edge.from, false)?.edges, [edge]);
  }
});

test("zoom stays under the cursor and fitting an event keeps distant neighbours in the viewport", () => {
  const world = makeWorld(lib);
  const cursor = { x: 0.3, y: 0.6 };
  const zoom = project(zoomAt(fullView, 4, cursor), 1000, 600);
  assert.ok(Math.abs(zoom.x(cursor.x) - 300) < 1e-6);
  assert.ok(Math.abs(zoom.y(cursor.y) - 360) < 1e-6);
  for (const site of world.sites) {
    const points = [
      site,
      ...lib.links.get(site.node.id)!.map((e) => world.byId.get(e.from === site.node.id ? e.to : e.from)!),
    ];
    const view = project(frame(points, 5), 330, 275);
    for (const p of points)
      assert.ok(view.x(p.x) >= 0 && view.x(p.x) <= 330 && view.y(p.y) >= 0 && view.y(p.y) <= 275, p.node.id);
  }
});

test("search finds people, aliases and arguments inside an entry", () => {
  assert.ok(matchesNode(euclid, "euclid"));
  assert.ok(matchesNode(euclid, "等边三角形"));
  assert.ok(matchesNode(euclid, "elements"));
  assert.equal(matchesNode(euclid, "phlogiston"), false);
  assert.deepEqual(new Set(disciplineMeta.map((d) => d.id)), new Set(FieldSchema.options));
  assert.equal(eraForYear(-600), "classical");
  assert.equal(eraForYear(1945), "contemporary");
});

test("search keeps period and evidence filters and counts the results of switching to All", () => {
  const search = (query: string) => searchAtlas(lib, new URLSearchParams(query), "search");
  const filtered = search("q=euclid&era=classical&evidence=primary");
  assert.equal(filtered.part, "nodes");
  assert.ok(filtered.nodes.includes(euclid));
  assert.equal(search("q=euclid&evidence=primary").part, "nodes");
  assert.equal(search("q=euclid&era=modern").nodes.includes(euclid), false);
  assert.equal(search("evidence=primary").overview, false);
  const all = search("q=euclid");
  assert.equal(filtered.total, all.nodes.length + all.edges.length + all.sources.length);
  assert.ok(search("q=不可公度量").sources.some((source) => source.id === "source.euclid.heath-elements"));
});

test("year ranges include overlaps, support BCE dates and keep a link's date and field on the same endpoint", () => {
  const byDate = (params: string) => searchAtlas(lib, new URLSearchParams(params), "search");
  assert.ok(byDate("from=-300&to=-300").nodes.includes(euclid));
  const station = lib.byId.get("engineering.contemporary.iss-permanent-presence")!;
  assert.ok(byDate("from=2000&to=2000").nodes.includes(station));
  assert.ok(!byDate("from=2001").nodes.includes(station));
  const query = "part=edges&field=engineering_technology&from=2026&to=2026";
  const lunar =
    "edge.engineering.contemporary.change-6-farside-samples__astronomy.contemporary.farside-crater-chronology";
  assert.ok(!byDate(query).edges.some((e) => e.id === lunar));
  assert.ok(byDate("part=edges&from=2026&to=2026").edges.some((e) => e.id === lunar));
  const recent = byDate("part=nodes&from=2001&order=recent").nodes;
  assert.ok(recent.every((n, i) => !i || nodeYear(n) <= nodeYear(recent[i - 1])));
});

test("relation prose preserves both languages in short and sectioned entries", () => {
  assert.deepEqual(edgeNotes("量的记录。 / Recording quantities."), [
    { zh: "量的记录。", en: "Recording quantities." },
  ]);
  const e = lib.byEdge.get("edge.math.ancient.euclid-elements__physics.early-modern.newton-principia")!;
  assert.equal(e.notes.length, 6);
  assert.match(e.notes[2].en, /synthesis/i);
  assert.ok(e.notes[5].zh);
  assert.equal(e.relation_mode, "indirect_tradition");
});

test("story routes connect published records, preserve time and leave cards readable", () => {
  for (const story of stories) {
    const scene = storyScene(story, lib);
    assert.ok(scene.nodes[story.focus]);
    for (const [i, node] of scene.nodes.entries()) {
      assert.ok(node, story.id + " has an unpublished node");
      if (i > 0) assert.ok(nodeYear(node) >= nodeYear(scene.nodes[i - 1]), node.id + " is out of order");
      const p = scene.positions.get(node.id)!;
      assert.ok(p.x >= cardWidth / 2 && p.x <= width - cardWidth / 2);
      assert.ok(p.y >= cardHeight / 2 && p.y <= scene.height - cardHeight / 2);
      for (const other of scene.nodes.slice(0, i)) {
        const q = scene.positions.get(other.id)!;
        assert.ok(
          Math.abs(p.y - q.y) > cardHeight || Math.abs(p.x - q.x) > cardWidth,
          node.id + " overlaps " + other.id,
        );
      }
    }
    for (const link of scene.edges) {
      assert.ok(link, story.id + " has an unpublished link");
      assert.doesNotMatch(
        route(scene.positions.get(link.from)!, scene.positions.get(link.to)!, true),
        /NaN|undefined/,
      );
    }
  }
});

test("comparisons remain readable without becoming routes of historical transmission", () => {
  const both = neighborhood(lib, euclid, lib.edges, 1, "both");
  const comparison = both.edges.find((e) => e.from.includes("egyptian-practical-geometry"))!;
  assert.equal(symbol(comparison), "⋯");
  const upstream = neighborhood(lib, euclid, lib.edges, 1, "upstream");
  assert.ok(!upstream.edges.includes(comparison));
  assert.ok(upstream.nodes.some((n) => n.id.includes("greek-deductive-proof")));
  const isolated = neighborhood(lib, euclid, [], 2, "both");
  assert.deepEqual(isolated.nodes, [euclid]);
  assert.deepEqual(isolated.edges, []);
});

test("links opened within a route keep both endpoints, direction and language on reload", () => {
  const world = makeWorld(lib);
  const { from, to } = routes[0];
  const route = { from, to, directed: true };
  const scene = mapScene(lib, world, { ...cleared, route });
  const selected = scene.path!.edges[0].id;
  const state = { ...cleared, route, selected };
  const address = new URL(viewAddress(state, "en"), "https://example.org");
  assert.equal(address.searchParams.get("lang"), "en");
  assert.deepEqual(readView(lib, address.search), state);
  assert.deepEqual([...scene.highlight("").nodes], scene.path!.nodes);
  assert.deepEqual([...scene.highlight(selected).edges], [selected]);
});

test("filtered maps frame only the highlighted cross-field neighbors", () => {
  const world = makeWorld(lib);
  const scene = mapScene(lib, world, { ...cleared, selected: euclid.id, group: "cross" });
  const { nodes, edges } = scene.highlight(euclid.id);
  assert.ok(nodes.has("physics.early-modern.newton-principia"));
  assert.ok(!nodes.has("math.ancient.greek-deductive-proof"));
  assert.ok(edges.size > 0 && edges.size < lib.links.get(euclid.id)!.length);
  assert.deepEqual(
    scene.fit(false),
    frame(
      Array.from(nodes, (id) => world.byId.get(id)!),
      3.2,
    ),
  );
});

test("reading view separates parallel text and retains mixed source notes and evidence lists", () => {
  const original = catalog.nodes.find((n) => n.id === euclid.id)!;
  const chapters = readingSections(original.body);
  assert.equal(chapters[0].heading?.en, "Problem");
  assert.match(chapters[0].pair!.en, /Elements/);
  assert.match(chapters[0].pair!.zh, /几何原本/);
  assert.deepEqual(readingSections("计数。 / Counting.")[0].pair, { zh: "计数。", en: "Counting." });
  const raw = "[Text](https://example.org)\n\n原文。\n\nTranslation.";
  const section = readingSections("## 8. Sources / 参考来源\n\n" + raw)[0];
  assert.deepEqual(section.heading, { zh: "参考来源", en: "Sources" });
  assert.equal(section.raw, raw);
  assert.equal(section.pair, undefined);
  assert.deepEqual(readingSections("# Title"), []);
});

test("active markers close in time separate vertically without shifting their date or the selected event", () => {
  const sites = [
    { x: 72, y: 15 },
    { x: 75, y: 12 },
    { x: 76, y: 27 },
    { x: 220, y: 15 },
  ];
  const points = spreadFocus(sites, 600, 20);
  assert.deepEqual(points[0], sites[0]);
  assert.deepEqual(
    points.map((p) => p.x),
    sites.map((p) => p.x),
  );
  assert.ok(points.every((p, i) => points.slice(0, i).every((q) => Math.hypot(q.x - p.x, q.y - p.y) >= 20)));
  assert.deepEqual(points.at(-1), sites.at(-1));
});

test("timeline range and era replace each other and record-specific filters clear on tab change", () => {
  const era = new URLSearchParams("part=nodes&field=mathematics&era=classical&type=inquiry&q=Euclid");
  const range = changeFilters(era, "nodes", { from: "-300", to: "-300" });
  assert.equal(range.has("era"), false);
  const edges = changeFilters(range, "nodes", { part: "edges" });
  assert.equal(edges.has("type"), false);
  assert.equal(edges.get("from"), "-300");
  const sources = changeFilters(edges, "edges", { part: "sources" });
  assert.equal(sources.has("to"), false);
  assert.equal(sources.get("q"), "Euclid");
  assert.equal(sources.get("field"), "mathematics");
});
