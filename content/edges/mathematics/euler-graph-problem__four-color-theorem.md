---
id: edge.math.early-modern.euler-graph-problem__math.contemporary.four-color-theorem
from: math.early-modern.euler-graph-problem
to: math.contemporary.four-color-theorem
direction: forward
period_relation: long_range
relation_family: [representation_shift]
relation_mode: shared_representation
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.appel-haken.four-color
    locator: "Bulletin of the AMS 82, pp. 711–712, announcement"
    url: https://doi.org/10.1090/S0002-9904-1976-14122-5
  - id: source.inoue.linear-four-color
    locator: "arXiv:2610.39753v1, abstract and §1, theorem 1"
    url: https://arxiv.org/abs/2610.39753
---

# 从河岸到地图的邻接关系 / Adjacency on a river and on a map

## 1. Relationship Summary / 关系概括

七桥问题把陆地画成点、桥画成边。地图着色也能把区域画成点，把共用边界的关系画成边。

In the bridges problem, vertices represent land and edges represent bridges. For coloring, vertices can represent regions and edges can represent shared borders.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

这两种表示都舍去了实际距离和轮廓。

Both representations discard distances and outlines.

## 3. Historical Mechanism / 历史机制

图论把邻接关系单独保留下来，供不同问题使用。

Graph theory preserves adjacency in a form that different problems can use.

## 4. Conceptual Transfer / 概念迁移

桥对应可以走过的边，边界对应颜色必须不同的约束。

A bridge gives an edge to traverse. A boundary imposes a constraint on colors.

## 5. Methodological Transfer / 方法论迁移

着色证明在平面图上寻找局部构型，因而不用按地图的实际形状逐张分类。

The coloring proof looks for configurations in planar graphs without classifying the shapes of individual maps.

## 6. Limits of This Relation / 这条关系的限制

两道题共用一种表示。七桥问题中的顶点度数判据不能直接解决着色问题。

The representation is shared. The degree criterion for a bridge walk does not decide four-colorability.
