import { fileURLToPath } from "node:url";
import { join } from "node:path";

export const repoRoot = fileURLToPath(new URL("../../..", import.meta.url));
export const contentRoot = join(repoRoot, "content");
export const nodeRoot = join(contentRoot, "nodes");
export const edgeRoot = join(contentRoot, "edges");
export const sourceRoot = join(contentRoot, "sources", "reading-notes");
export const wikipediaProvenancePath = join(
  contentRoot,
  "sources",
  "wikipedia-provenance.json",
);
export const wikipediaTitleOverridesPath = join(
  contentRoot,
  "sources",
  "wikipedia-title-overrides.json",
);
export const wikipediaCandidatesPath = join(
  contentRoot,
  "sources",
  "wikipedia-candidates.json",
);
export const wikipediaCandidateReviewsPath = join(
  contentRoot,
  "sources",
  "wikipedia-candidate-reviews.json",
);
export const wikipediaCrawlCachePath = join(
  repoRoot,
  "output",
  "wikipedia-crawl-discovery.json",
);
export const wikipediaApiCacheRoot = join(
  repoRoot,
  "output",
  "wikipedia-api-cache",
);
export const graphOutputPath = join(repoRoot, "apps", "web", "src", "data", "graph.json");
export const reportOutputPath = join(repoRoot, "apps", "web", "src", "data", "build-report.json");
