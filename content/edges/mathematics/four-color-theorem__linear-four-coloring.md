---
id: edge.math.contemporary.four-color-theorem__math.contemporary.linear-four-coloring
from: math.contemporary.four-color-theorem
to: math.contemporary.linear-four-coloring
direction: forward
period_relation: medium_range
relation_family: [problem_continuation, methodological_transfer]
relation_mode: shared_problem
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

# 从存在性到着色时间 / From existence to running time

## 1. Relationship Summary / 关系概括

证明四色足够之后，还可以问为整张图找到着色要花多少时间。

Once four colors suffice, how much work is needed to find a coloring of the whole graph?

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

两项工作都要保证从较小的图回到原图时，颜色仍能合法安排。

Both arguments need a way to restore a valid coloring when returning from a smaller graph.

## 3. Historical Mechanism / 历史机制

早期证明用可约构型排除最小反例。2026 年预印本把许多构型一起消去，再递归恢复。

The earlier proof excluded a smallest counterexample through reducibility. The 2026 preprint removes many configurations together and restores them after recursion.

## 4. Conceptual Transfer / 概念迁移

一个局部构型能够还原，给出了递归算法所需的延拓条件。

Restoring a local configuration provides an extension step for a recursive algorithm.

## 5. Methodological Transfer / 方法论迁移

快速模拟双色交换，能减少重复扫描已着色顶点的成本。

Simulating color exchanges efficiently cuts the cost of revisiting vertices.

## 6. Limits of This Relation / 这条关系的限制

四色定理已经成立。线性时间界来自 2026 年 10 月公开的预印本。

The four color theorem is established. The linear running time is the claim of the October 2026 preprint.
