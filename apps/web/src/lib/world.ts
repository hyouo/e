import type { Entry, Library, Link } from "./atlas";
import { disciplineMeta } from "./disciplines";
import { nodeYear } from "./timeline";
import { symbol } from "./text";

export const periods = [
  { start: -Infinity, left: 0, zh: "早期文明", en: "Origins", date: ["远古", "Prehistory"] },
  { start: -600, left: 0.115, zh: "古典时代", en: "Classical", date: ["前 600", "600 BCE"] },
  { start: 500, left: 0.222, zh: "中古时代", en: "Medieval", date: ["500", "500"] },
  { start: 1450, left: 0.325, zh: "近代科学", en: "Early modern", date: ["1450", "1450"] },
  { start: 1800, left: 0.48, zh: "工业时代", en: "Industrial age", date: ["1800", "1800"] },
  { start: 1945, left: 0.69, zh: "信息时代", en: "Information age", date: ["1945", "1945"] },
  { start: 2001, left: 0.878, zh: "21 世纪", en: "21st century", date: ["2001", "2001"] },
];

export const lanes = disciplineMeta.map((field, i) => ({
  ...field,
  name: ["数学", "计算", "天文", "物理", "化学", "材料", "地学", "生物", "医学", "农业", "工程"][i],
  short: [
    "Math",
    "Computing",
    "Astronomy",
    "Physics",
    "Chemistry",
    "Materials",
    "Earth",
    "Biology",
    "Medicine",
    "Agriculture",
    "Engineering",
  ][i],
  color: [
    "#397f77",
    "#4486ae",
    "#4f62a6",
    "#8358a5",
    "#ae577e",
    "#b96b39",
    "#258e9b",
    "#498c54",
    "#a45050",
    "#ad822b",
    "#496987",
  ][i],
}));

export type Point = { x: number; y: number };
export type Site = Point & { node: Entry; lane: number; weight: number };
export type Strand = { link: Link; a: Site; b: Site };
export type World = ReturnType<typeof makeWorld>;
export const laneHeight = 1 / lanes.length;
export const periodEnd = (i: number) => periods[i + 1]?.left ?? 1;

export function laneLine(i: number, x: number) {
  const envelope = Math.sin(Math.PI * x);
  return (
    (i + 0.5 + envelope * (0.17 * Math.sin(9 * x + i * 0.69) + 0.13 * Math.cos(16 * x - i * 0.52))) * laneHeight
  );
}

// Each date reserves space for the busiest discipline that year. All lanes
// use the same clock, including events with a multi-year period.
export function makeWorld(lib: Library) {
  const sites: Site[] = [];
  const ticks: (Point & { year: number })[] = [];
  const dates = new Map<number, Entry[][]>();
  for (const node of lib.nodes) {
    const year = nodeYear(node);
    if (!dates.has(year))
      dates.set(
        year,
        lanes.map(() => []),
      );
    dates.get(year)![lanes.findIndex((f) => f.id === node.field[0])].push(node);
  }
  const years = Array.from(dates, ([year, rows]) => ({
    year,
    rows,
    slots: Math.max(...rows.map((row) => row.length)),
  })).sort((a, b) => a.year - b.year);
  const counts = lanes.map(() => 0);
  for (const [p, period] of periods.entries()) {
    const until = periods[p + 1]?.start ?? Infinity;
    const epoch = years.filter(({ year }) => year >= period.start && year < until);
    const span = periodEnd(p) - period.left;
    const inset = !p || p === periods.length - 1 ? 0.058 : 0.024;
    const unit = (span * (1 - 2 * inset)) / epoch.reduce((sum, y) => sum + y.slots, 0);
    let left = period.left + span * inset;
    for (const { year, rows, slots } of epoch) {
      const centre = left + (unit * slots) / 2;
      ticks.push({ x: centre, y: 0, year });
      left += slots * unit;
      rows.forEach((row, lane) =>
        row.forEach((node, i) => {
          const x = centre + unit * (i - (row.length - 1) / 2);
          const offsets = [-0.115, 0.105, -0.035, 0.155, -0.16, 0.045, 0.005];
          const y = laneLine(lane, x) + offsets[counts[lane]++ % offsets.length] * laneHeight;
          const degree = lib.links.get(node.id)!.length;
          const weight = Math.min(9, degree) + (node.inquiry.problem ? 3 : 0);
          sites.push({ node, x, y, lane, weight });
        }),
      );
    }
  }
  const byId = new Map(sites.map((s) => [s.node.id, s]));
  const strands = lib.edges.map((link) => ({ link, a: byId.get(link.from)!, b: byId.get(link.to)! }));
  const byEdge = new Map(strands.map((s) => [s.link.id, s]));
  return { sites, byId, strands, byEdge, ticks, latest: Math.max(...lib.nodes.map((n) => n.period.end_year)) };
}

export type Camera = Point & { z: number; rows: number };
export const fullView: Camera = { x: 0.5, y: 0.5, z: 1, rows: 1 };
export function safeView(view: Camera) {
  const z = Math.max(1, Math.min(40, view.z));
  const rows = Math.max(1, Math.min(16, view.rows));
  const axis = (v: number, k: number) => Math.min(1 - 0.5 / k, Math.max(0.5 / k, v));
  return { x: axis(view.x, z), y: axis(view.y, rows), z, rows };
}
export function zoomAt(view: Camera, z: number, point: Point) {
  const next = Math.min(40, Math.max(1, z));
  const rows = next === 1 ? 1 : Math.max(1, Math.min(16, view.rows * (next / view.z) ** 0.74));
  return safeView({
    z: next,
    rows,
    x: view.x + (point.x - 0.5) * (1 / view.z - 1 / next),
    y: view.y + (point.y - 0.5) * (1 / view.rows - 1 / rows),
  });
}

export function frame(sites: Point[], limit: number) {
  if (!sites.length) return fullView;
  const xs = sites.map((s) => s.x),
    ys = sites.map((s) => s.y);
  const l = Math.min(...xs),
    r = Math.max(...xs),
    t = Math.min(...ys),
    b = Math.max(...ys);
  const z = Math.max(1, Math.min(limit, 0.8 / (r - l)));
  return safeView({ x: (l + r) / 2, y: (t + b) / 2, z, rows: Math.min(z ** 0.74, 0.8 / (b - t)) });
}

export type Trail = { nodes: string[]; edges: Link[] };
export const routes = [
  {
    from: "math.ancient.greek-deductive-proof",
    to: "physics.early-modern.newton-principia",
    zh: "从几何证明到牛顿力学",
    en: "From Greek proof to Newton",
    plate: 4,
  },
  {
    from: "physics.classical.ptolemy-optics-experiment",
    to: "astronomy.modern.cosmic-expansion",
    zh: "从折射测量到宇宙膨胀",
    en: "From refraction to cosmic expansion",
    plate: 8,
  },
  {
    from: "chemistry.early-modern.phlogiston-theory",
    to: "biology.modern.systems-biology",
    zh: "从燃素之争到系统生物学",
    en: "From phlogiston to systems biology",
    plate: 10,
  },
  {
    from: "math.ancient.measurement-surveying",
    to: "physics.contemporary.muon-g-minus-two-final",
    zh: "从丈量土地到精测 μ 子",
    en: "From land surveys to muons",
    plate: 12,
  },
];

// An undirected reading route is useful even when a chain of influence cannot
// be established. Each step keeps its original direction and evidence.
export function trace(lib: Library, from: string, to: string, directed: boolean): Trail | undefined {
  const via = new Map<string, { prev: string; link: Link }>();
  const queue = [from];
  for (const current of queue) {
    if (current === to) {
      const nodes = [current],
        edges: Link[] = [];
      let at = current;
      while (at !== from) {
        const { prev, link } = via.get(at)!;
        edges.push(link);
        nodes.push(prev);
        at = prev;
      }
      return { nodes: nodes.reverse(), edges: edges.reverse() };
    }
    for (const link of lib.links.get(current) ?? []) {
      if (directed && (link.pending || symbol(link) !== (link.from === current ? "→" : "←"))) continue;
      const next = link.from === current ? link.to : link.from;
      if (next === from || via.has(next)) continue;
      via.set(next, { prev: current, link });
      queue.push(next);
    }
  }
}
