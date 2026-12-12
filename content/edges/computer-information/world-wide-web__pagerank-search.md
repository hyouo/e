---
id: edge.comp.contemporary.world-wide-web__comp.contemporary.pagerank-search
from: comp.contemporary.world-wide-web
to: comp.contemporary.pagerank-search
direction: forward
period_relation: near
relation_family: [representation_shift, mathematical_formalization]
relation_mode: direct_influence
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.brin-page.web-search
    locator: "§2.1 and §2.1.1, Description of PageRank calculation"
    url: https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/
---

# 把超链接读成引文 / Reading hyperlinks as citations

## 1. Relationship Summary / 关系概括

读者沿链接跳转，搜索引擎还能利用同一链接给目标页排序。

Readers follow links. A search engine can use those same links to rank destination pages.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

大量网页含有相同关键词，只看字面匹配很难安排先后。

Many pages contain the same keywords, making text matches alone a poor guide to ordering.

## 3. Historical Mechanism / 历史机制

1998 年布林和佩奇说明了怎样从网页之间的引用关系计算 PageRank。

In 1998 Brin and Page explained how to compute PageRank from links between pages.

## 4. Conceptual Transfer / 概念迁移

每个网页对应一个顶点，每条超链接对应一条有方向的边。

Each page becomes a vertex and each hyperlink a directed edge.

## 5. Methodological Transfer / 方法论迁移

一个页面沿出链分配权重。反复计算后，来自高分页面的链接往往贡献更多。

A page divides its weight among outgoing links. Iteration gives more influence to links from highly ranked pages, other things being equal.

## 6. Limits of This Relation / 这条关系的限制

链接权重反映网页在图中的位置，无法证明页面陈述属实。

Link weight reflects a page’s position in a graph. It cannot establish the truth of its claims.
