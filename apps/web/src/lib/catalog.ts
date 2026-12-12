import type { GraphData } from "@e/schema";
import graph from "../data/graph.json";

export const catalog = graph as GraphData;
export const nodes = new Map(catalog.nodes.map(n => [n.id, n]));
export const sources = new Map(catalog.sources.map(s => [s.id, s]));
