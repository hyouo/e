import type { GraphEdge, GraphNode, GraphSource } from "@e/schema";

export type Lang = "zh" | "en";
export type Text = { zh: string; en: string };

export const familyLabels: Record<string, { zh: string; en: string }> = {
  problem_continuation: { zh: "问题延续", en: "Problem continuation" },
  problem_dissolution: { zh: "问题消解", en: "Problem dissolution" },
  conceptual_inheritance: { zh: "概念承继", en: "Conceptual inheritance" },
  conceptual_transfer: { zh: "概念迁移", en: "Conceptual transfer" },
  methodological_transfer: { zh: "方法迁移", en: "Method transfer" },
  mathematical_formalization: { zh: "数学形式化", en: "Mathematical formalization" },
  measurement_practice: { zh: "测量实践", en: "Measurement practice" },
  instrument_enabled_transition: { zh: "仪器促成", en: "Instrument enabled" },
  experimental_correction: { zh: "实验修正", en: "Experimental correction" },
  representation_shift: { zh: "表征转换", en: "Representation shift" },
  failed_path_reaction: { zh: "对失败路径的回应", en: "Failed-path reaction" },
  theory_displacement: { zh: "理论替代", en: "Theory displacement" },
  cross_disciplinary_bridge: { zh: "跨学科桥梁", en: "Cross-disciplinary bridge" },
  retrospective_analytical_connection: { zh: "后见分析", en: "Retrospective analysis" },
};

export const modeLabels: Record<string, { zh: string; en: string }> = {
  direct_influence: { zh: "直接影响", en: "Direct influence" },
  indirect_tradition: { zh: "间接传统", en: "Indirect tradition" },
  shared_problem: { zh: "共同问题", en: "Shared problem" },
  shared_representation: { zh: "共同表征", en: "Shared representation" },
  structural_similarity: { zh: "结构相似", en: "Structural similarity" },
  retrospective_connection: { zh: "回顾性连接", en: "Retrospective connection" },
  speculative: { zh: "推测连接", en: "Speculative" },
};

export const statusLabels: Record<string, { zh: string; en: string }> = {
  draft: { zh: "草稿", en: "Draft" },
  source_checked: { zh: "来源已核", en: "Source checked" },
  reviewed: { zh: "已复核", en: "Reviewed" },
  stable: { zh: "稳定", en: "Stable" },
  deprecated: { zh: "已弃用", en: "Deprecated" },
};


export const certaintyLabels = {
  high: { zh: "高", en: "High" },
  medium: { zh: "中", en: "Medium" },
  low: { zh: "低", en: "Low" },
  speculative: { zh: "推测", en: "Speculative" },
  disputed: { zh: "有争议", en: "Disputed" },
};

export const sourceLabels = {
  primary_source: { zh: "原始文献", en: "Primary source" },
  edition: { zh: "校勘本", en: "Edition" },
  translation: { zh: "译本", en: "Translation" },
  monograph: { zh: "专著", en: "Monograph" },
  textbook: { zh: "教材与通史", en: "Survey" },
  reference: { zh: "参考书", en: "Reference" },
  article: { zh: "论文", en: "Article" },
  encyclopedia: { zh: "百科条目", en: "Encyclopedia" },
  dataset: { zh: "数据集", en: "Dataset" },
  web_lead: { zh: "网络线索", en: "Web lead" },
} satisfies Record<GraphSource["type"], Text>;

const periodNames: Record<string,string> = {
  "late 12th century CE": "12 世纪末",
  "late 13th–early 14th century CE": "13 世纪末至 14 世纪初",
  "1880s CE": "19 世纪 80 年代",
  "before c. 100,000 BCE": "约公元前 10 万年以前",
  "attested by c. 200 BCE": "约公元前 200 年已有记载",
};

export function dateLabel(period: GraphNode["period"], lang: Lang) {
  const label = period.label.split(" (")[0].replace(/(\d)-(\d)/g, "$1–$2");
  if (lang === "en") return label;
  if (periodNames[label]) return periodNames[label];
  return label.replace(/^c\. /, "约 ").replace(/(\d[\d,]*(?:–[\d,]+)?) BCE/g, "公元前 $1")
    .replace(/ CE/g, "");
}

export function symbol(edge: Pick<GraphEdge, "direction" | "relation_mode">) {
  if (edge.direction === "retrospective" || edge.relation_mode === "retrospective_connection" ||
      edge.relation_mode === "structural_similarity" || edge.relation_mode === "speculative") return "⋯";
  if (edge.direction === "bidirectional" || edge.relation_mode.startsWith("shared_")) return "↔";
  return edge.direction === "backward" ? "←" : "→";
}
