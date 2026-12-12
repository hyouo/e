import type { Library, Link, Entry } from "./atlas";
import type { Text } from "./text";

export type Story = {
  id: string;
  title: Text;
  plate: number;
  columns: Text[];
  // Each entry specifies the record, its lane and its position in the reading order.
  slots: [string, number, number][];
  focus: number;
  connections: [number, number][];
};

export const stories: Story[] = [
  {
    id: "mechanics",
    plate: 4,
    title: { zh: "几何如何走进力学？", en: "How did geometry enter mechanics?" },
    columns: [
      { zh: "数学", en: "Mathematics" },
      { zh: "天文学", en: "Astronomy" },
      { zh: "物理学", en: "Physics" },
    ],
    focus: 2,
    slots: [
      ["math.ancient.greek-deductive-proof", 0, 0],
      ["physics.ancient.aristotelian-natural-philosophy", 2, 0.22],
      ["math.ancient.euclid-elements", 0, 1.12],
      ["math.ancient.apollonius-conic-sections", 0, 2.24],
      ["astronomy.ancient.ptolemaic-mathematical-astronomy", 1, 2.34],
      ["physics.medieval.impetus-theory", 2, 2.7],
      ["astronomy.early-modern.copernican-heliocentrism", 1, 3.45],
      ["astronomy.early-modern.kepler-planetary-laws", 1, 4.55],
      ["physics.early-modern.galilean-kinematics", 2, 4.6],
      ["physics.early-modern.newton-principia", 2, 5.72],
    ],
    connections: [
      [0, 2],
      [2, 3],
      [4, 6],
      [6, 7],
      [1, 5],
      [5, 8],
      [8, 9],
      [3, 7],
      [7, 9],
      [2, 9],
    ],
  },
  {
    id: "numbers",
    plate: 3,
    title: { zh: "从刻痕到天文计算", en: "From tallies to astronomical tables" },
    columns: [
      { zh: "测量", en: "Measurement" },
      { zh: "记数", en: "Notation" },
      { zh: "计算", en: "Computation" },
    ],
    focus: 2,
    slots: [
      ["math.ancient.counting-tallying", 1, 0],
      ["math.ancient.measurement-surveying", 0, 1.3],
      ["math.ancient.mesopotamian-sexagesimal-system", 1, 2.5],
      ["math.ancient.babylonian-equation-procedures", 2, 3.8],
      ["math.ancient.egyptian-practical-geometry", 0, 3.85],
      ["astronomy.ancient.mesopotamian-mathematical-astronomy", 1, 5],
      ["math.ancient.euclid-elements", 0, 5.65],
    ],
    connections: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 4],
      [2, 3],
      [2, 5],
      [4, 6],
    ],
  },
  {
    id: "combustion",
    plate: 10,
    title: { zh: "燃烧时，什么发生了转移？", en: "What moves during combustion?" },
    columns: [
      { zh: "实验", en: "Experiment" },
      { zh: "燃烧理论", en: "Combustion" },
      { zh: "化学语言", en: "Chemical language" },
    ],
    focus: 1,
    slots: [
      ["physics.early-modern.boyle-pneumatic-physics", 0, 0],
      ["chemistry.early-modern.phlogiston-theory", 1, 0.9],
      ["chemistry.early-modern.pneumatic-chemistry-gases", 0, 2.2],
      ["chemistry.early-modern.lavoisier-chemical-revolution", 1, 3.25],
      ["chemistry.early-modern.chemical-nomenclature", 2, 4.45],
      ["chemistry.modern.dalton-atomic-theory", 1, 5.65],
    ],
    connections: [
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 5],
    ],
  },
  {
    id: "atom",
    plate: 5,
    title: { zh: "怎样探知原子的内部？", en: "How did we probe the atom?" },
    columns: [
      { zh: "元素", en: "Elements" },
      { zh: "散射", en: "Scattering" },
      { zh: "模型", en: "Models" },
    ],
    focus: 3,
    slots: [
      ["chemistry.modern.periodic-system", 0, 0],
      ["physics.modern.radioactivity", 1, 1.2],
      ["physics.modern.plum-pudding-atom", 2, 2.1],
      ["physics.modern.rutherford-nuclear-atom", 1, 3.45],
      ["physics.modern.moseley-atomic-number", 0, 5.35],
      ["physics.modern.bohr-quantized-atom", 2, 5.35],
    ],
    connections: [
      [0, 4],
      [1, 3],
      [2, 3],
      [3, 4],
      [3, 5],
    ],
  },
];

export type Position = { x: number; y: number };
export type Scene = {
  nodes: Entry[];
  edges: Link[];
  positions: Map<string, Position>;
  height: number;
  columns: Text[];
};

export const width = 880;
export const laneX = (lane: number) => 152 + lane * 288;
export const cardWidth = 232;
export const cardHeight = 76;

export function storyScene(story: Story, lib: Library): Scene {
  const positions = new Map<string, Position>();
  const nodes = story.slots.map(([id, lane, step]) => {
    positions.set(id, { x: laneX(lane), y: 82 + step * 101 });
    return lib.byId.get(id)!;
  });
  const edges = story.connections.map(([a, b]) => {
    const id = "edge." + nodes[a].id + "__" + nodes[b].id;
    return lib.byEdge.get(id)!;
  });
  return { nodes, edges, positions, height: 716, columns: story.columns };
}
