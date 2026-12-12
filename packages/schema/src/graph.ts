import type { NodeFrontmatter } from "./node.schema";
import type { EdgeFrontmatter } from "./edge.schema";
import type { SourceNoteFrontmatter } from "./source.schema";

export const inquiryHeadings = {
  problem: "历史问题 / Problem",
  bottleneck: "原有瓶颈 / Bottleneck",
  move: "关键变化 / Core move",
  result: "解决了什么 / Result",
  limits: "留下的问题 / Limits",
  paths: "后续路径 / Paths",
  transfer: "跨学科联系 / Transfer",
} as const;

export type InquiryKey = keyof typeof inquiryHeadings;
export type Inquiry = Partial<Record<InquiryKey, { zh: string; en?: string }>>;

type Document = { body: string; path: string; url: string };

export type GraphNode = NodeFrontmatter & Document & { inquiry: Inquiry };
export type GraphEdge = EdgeFrontmatter & Document;
export type GraphSource = SourceNoteFrontmatter & Document;

export type GraphData = {
  nodes: GraphNode[];
  edges: GraphEdge[];
  sources: GraphSource[];
  warnings: string[];
};
