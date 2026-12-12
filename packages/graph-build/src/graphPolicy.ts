import {
  inquiryHeadings,
  type GraphData,
  type GraphEdge,
  type GraphNode,
  type GraphSource,
  type InquiryKey,
  type WikipediaProvenance,
} from "@e/schema";

export type Catalog = Pick<GraphData, "nodes" | "edges" | "sources">;

export function attachProvenance(nodes: GraphNode[], provenance: WikipediaProvenance) {
  for (const node of nodes) {
    for (const person of node.people) {
      const match = provenance.people[person.en];
      if (match) person.wikidata_id ??= match.wikidata_id;
    }
    const revision = provenance.nodes[node.id];
    if (!revision) continue;
    const index = node.source_refs.findIndex((ref) => ref.id === revision.id);
    if (index < 0) node.source_refs.push(revision);
    else if (!node.source_refs[index].revision_id) {
      node.source_refs[index] = { ...revision, ...node.source_refs[index] };
    }
  }
}

function recordIds(kind: string, records: { id: string }[], errors: string[]) {
  const ids = new Set<string>();
  for (const { id } of records) {
    if (ids.has(id)) errors.push(`duplicate ${kind} ID ${id}`);
    ids.add(id);
  }
  return ids;
}

export function integrityErrors({ nodes, edges, sources }: Catalog): string[] {
  const errors: string[] = [];
  const nodeIds = recordIds("node", nodes, errors);
  const sourceIds = recordIds("source", sources, errors);
  recordIds("edge", edges, errors);

  for (const record of [...nodes, ...edges]) {
    for (const ref of record.source_refs) {
      if (!sourceIds.has(ref.id)) errors.push(`${record.id}: missing source note ${ref.id}`);
    }
    if (record.status.content === "stable" &&
        Object.values(record.language_status).some((status) => status === "stub" || status === "draft")) {
      errors.push(`${record.id}: stable content requires bilingual review`);
    }
  }
  for (const node of nodes) {
    for (const related of node.related_nodes) {
      if (!nodeIds.has(related)) errors.push(`${node.id}: missing related node ${related}`);
    }
    if (node.status.content === "stable") {
      if (!node.summary) errors.push(`${node.id}: stable nodes require a summary`);
      for (const key of Object.keys(inquiryHeadings) as InquiryKey[]) {
        if (!node.inquiry[key]?.en) errors.push(`${node.id}: incomplete ${inquiryHeadings[key]}`);
      }
    }
  }
  for (const edge of edges) {
    const expectedId = `edge.${edge.from}__${edge.to}`;
    if (edge.id !== expectedId) errors.push(`${edge.id}: ID does not match endpoints (${expectedId})`);
    if (!nodeIds.has(edge.from)) errors.push(`${edge.id}: missing from node ${edge.from}`);
    if (!nodeIds.has(edge.to)) errors.push(`${edge.id}: missing to node ${edge.to}`);
  }
  return errors;
}

function applyEvidencePolicy(edges: GraphEdge[], sources: GraphSource[]) {
  const evidence = new Set(sources
    .filter((source) => !["encyclopedia", "dataset", "web_lead"].includes(source.type))
    .map((source) => source.id));
  const downgraded: string[] = [];
  const items = edges.map((edge): GraphEdge => {
    if (edge.relation_mode !== "direct_influence" ||
        edge.source_refs.some((ref) => evidence.has(ref.id) && ref.locator)) return edge;

    const lowerCertainty = edge.certainty === "high" || edge.certainty === "medium";
    const content = edge.status.content === "deprecated" ? "deprecated" : "draft";
    if (lowerCertainty || content !== edge.status.content) downgraded.push(edge.id);
    return {
      ...edge,
      certainty: lowerCertainty ? "low" : edge.certainty,
      status: { ...edge.status, content },
      tags: [...new Set([...edge.tags, "evidence-locator-pending"])],
    };
  });
  return { items, downgraded };
}

export function publicGraph(catalog: Catalog) {
  const visible = catalog.nodes.filter((node) => node.status.graph === "visible");
  const ids = new Set(visible.map((node) => node.id));
  const nodes = visible.map((node) => ({
    ...node,
    related_nodes: node.related_nodes.filter((id) => ids.has(id)),
  }));
  const visibleEdges = catalog.edges.filter((edge) =>
    edge.status.graph === "visible" && ids.has(edge.from) && ids.has(edge.to),
  );
  const { items: edges, downgraded } = applyEvidencePolicy(visibleEdges, catalog.sources);
  const warnings = downgraded.length
    ? [`${downgraded.length} direct-influence edges downgraded pending a scholarly or primary source locator`]
    : [];
  const graph: GraphData = { nodes, edges, sources: catalog.sources, warnings };
  return { graph, downgraded };
}
