import type { GraphNode } from "@e/schema";

export const eras = [
  {
    id: "origins",
    zh: "起源与早期文明",
    en: "Origins & early civilizations",
    range: { zh: "远古—公元前 600", en: "Deep time–600 BCE" },
    start: Number.NEGATIVE_INFINITY,
    end: -600,
  },
  {
    id: "classical",
    zh: "古典世界",
    en: "Classical world",
    range: { zh: "公元前 600—公元 500", en: "600 BCE–500 CE" },
    start: -600,
    end: 500,
  },
  {
    id: "medieval",
    zh: "中古知识网络",
    en: "Medieval knowledge networks",
    range: { zh: "500—1450", en: "500–1450" },
    start: 500,
    end: 1450,
  },
  {
    id: "early-modern",
    zh: "近代科学形成",
    en: "Early modern science",
    range: { zh: "1450—1800", en: "1450–1800" },
    start: 1450,
    end: 1800,
  },
  {
    id: "modern",
    zh: "现代学科建立",
    en: "Modern disciplines",
    range: { zh: "1800—1945", en: "1800–1945" },
    start: 1800,
    end: 1945,
  },
  {
    id: "contemporary",
    zh: "当代科学",
    en: "Contemporary science",
    range: { zh: "1945—今天", en: "1945–today" },
    start: 1945,
    end: Number.POSITIVE_INFINITY,
  },
] as const;

export type EraId = (typeof eras)[number]["id"];


export function nodeYear(node: Pick<GraphNode, "period">) {
  return (node.period.start_year + node.period.end_year) / 2;
}

export function eraForYear(year: number): EraId {
  return eras.find(era => year >= era.start && year < era.end)!.id;
}
