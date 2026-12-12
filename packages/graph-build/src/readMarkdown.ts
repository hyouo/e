import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { inquiryHeadings, type Inquiry, type InquiryKey } from "@e/schema";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { repoRoot } from "./paths";

const markdown = unified().use(remarkParse);
type Block = ReturnType<typeof markdown.parse>["children"][number];

function plainText(block: Block): string {
  if ("value" in block) return block.value;
  if ("children" in block) return block.children.map(plainText).join("");
  return "";
}

const questions = new Map<string, InquiryKey>(
  (Object.keys(inquiryHeadings) as InquiryKey[]).map((key) => [inquiryHeadings[key], key]),
);

export function parseInquiry(body: string): Inquiry {
  const blocks = markdown.parse(body).children;
  const titles = blocks.filter((block) => block.type === "heading" && block.depth === 1);
  if (titles.length !== 1 || !plainText(titles[0]).trim()) {
    throw new Error("node body must contain exactly one nonempty H1");
  }

  const inquiry: Inquiry = {};
  const seen = new Set<InquiryKey>();
  let section: InquiryKey | undefined;
  for (const block of blocks) {
    if (block.type === "heading") {
      section = block.depth === 2 ? questions.get(plainText(block).trim()) : undefined;
      if (!section) continue;
      if (seen.has(section)) throw new Error(`duplicate section: ${inquiryHeadings[section]}`);
      seen.add(section);
    } else if (section && block.type === "paragraph") {
      const text = plainText(block).trim();
      if (!text) continue;
      const answer = inquiry[section];
      if (!answer) inquiry[section] = { zh: text };
      else if (!answer.en) answer.en = text;
      else throw new Error(`${inquiryHeadings[section]}: expected one Chinese and optionally one English paragraph`);
    }
  }
  return inquiry;
}

export function hasExplanation(body: string): boolean {
  return markdown.parse(body).children.some((block) =>
    (block.type === "paragraph" || block.type === "list") && plainText(block).trim(),
  );
}

export async function readRecords<T extends { id: string }>(
  root: string,
  urlPrefix: string,
  parse: (frontmatter: unknown, body: string) => T,
) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();

  const results = await Promise.all(files.map(async (file) => {
    const path = relative(repoRoot, file).replaceAll("\\", "/");
    try {
      const raw = await readFile(file, "utf8");
      const { data, content } = matter(raw);
      const body = content.replaceAll("\r\n", "\n").trim();
      const record = parse(data, body);
      return { ...record, body, path, url: `${urlPrefix}/${record.id}` };
    } catch (error) {
      return `${path}: ${String(error)}`;
    }
  }));

  return {
    items: results.flatMap((result) => typeof result === "string" ? [] : [result]),
    errors: results.filter((result) => typeof result === "string"),
  };
}
