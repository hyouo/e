import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { EdgeSchema, NodeSchema, SourceNoteSchema, WikipediaProvenanceSchema } from "@e/schema";
import {
  edgeRoot,
  graphOutputPath,
  nodeRoot,
  reportOutputPath,
  sourceRoot,
  wikipediaProvenancePath,
} from "./paths";
import { hasExplanation, parseInquiry, readRecords } from "./readMarkdown";
import { attachProvenance, integrityErrors, publicGraph, type Catalog } from "./graphPolicy";

export function readNodes() {
  return readRecords(nodeRoot, "/nodes", (data, body) => ({
    ...NodeSchema.parse(data),
    inquiry: parseInquiry(body),
  }));
}

export async function loadCatalog() {
  const [nodes, edges, sources] = await Promise.all([
    readNodes(),
    readRecords(edgeRoot, "/edges", (data, body) => {
      if (!hasExplanation(body)) throw new Error("edge requires an explanation");
      return EdgeSchema.parse(data);
    }),
    readRecords(sourceRoot, "/sources", (data) => SourceNoteSchema.parse(data)),
  ]);
  const catalog: Catalog = { nodes: nodes.items, edges: edges.items, sources: sources.items };
  const errors = [...nodes.errors, ...edges.errors, ...sources.errors];
  try {
    const snapshot = JSON.parse(await readFile(wikipediaProvenancePath, "utf8"));
    attachProvenance(catalog.nodes, WikipediaProvenanceSchema.parse(snapshot));
  } catch (error) {
    errors.push(`wikipedia-provenance.json: ${String(error)}`);
  }
  errors.push(...integrityErrors(catalog));
  return { catalog, errors };
}

export async function buildGraph(options: { write?: boolean } = {}) {
  const { catalog, errors } = await loadCatalog();
  const { graph, downgraded } = publicGraph(catalog);
  const report = {
    nodes_total: graph.nodes.length,
    nodes_hidden: catalog.nodes.length - graph.nodes.length,
    edges_total: graph.edges.length,
    edges_hidden: catalog.edges.length - graph.edges.length,
    sources_total: graph.sources.length,
    downgraded_edges: downgraded,
    errors,
    warnings: graph.warnings,
  };

  if (options.write) {
    await mkdir(dirname(graphOutputPath), { recursive: true });
    if (!errors.length) {
      await writeFile(graphOutputPath, `${JSON.stringify(graph, null, 2)}\n`, "utf8");
    }
    await writeFile(reportOutputPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  }
  return { graph, errors, report };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const write = !process.argv.includes("--validate");
  const { report } = await buildGraph({ write });
  for (const warning of report.warnings) console.warn(`warning: ${warning}`);
  if (report.errors.length) {
    for (const error of report.errors) console.error(error);
    process.exitCode = 1;
  } else {
    console.log(
      `${write ? "graph built" : "valid"}: ${report.nodes_total} nodes, ${report.edges_total} edges, ` +
      `${report.sources_total} sources (${report.nodes_hidden} nodes and ${report.edges_hidden} edges hidden)`,
    );
  }
}
