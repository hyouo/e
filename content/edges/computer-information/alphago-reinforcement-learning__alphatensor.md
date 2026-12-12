---
id: edge.comp.contemporary.alphago-reinforcement-learning__comp.contemporary.alphatensor
from: comp.contemporary.alphago-reinforcement-learning
to: comp.contemporary.alphatensor
direction: forward
period_relation: near
relation_family: [methodological_transfer]
relation_mode: indirect_tradition
certainty: medium
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.fawzi.alphatensor
    locator: "Nature 610, pp. 47–53, TensorGame formulation and Extended Data Fig. 1"
    url: https://www.nature.com/articles/s41586-022-05172-4
---

# 从围棋落子到选择乘积 / From choosing moves to choosing products

## 1. Relationship Summary / 关系概括

用神经网络引导搜索的思路从棋类程序延伸到矩阵算法的发现。

Neural guidance of search moved from board games into the discovery of matrix algorithms.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

每一步都有许多选择，当前选择是否有用常常要在许多步之后才知道。

Each step offers many choices whose value may emerge only several moves later.

## 3. Historical Mechanism / 历史机制

AlphaTensor 论文明确把 AlphaZero 列为方法基础。它是这段棋类研究和张量分解之间的中间环节。

The AlphaTensor paper explicitly identifies AlphaZero as the basis of the method, an intermediate link between board games and tensor decomposition.

## 4. Conceptual Transfer / 概念迁移

棋盘局面换成还未分解的张量，落子换成减去一个秩一项。

The residual tensor takes the role of a board position. Subtracting a rank-one term constitutes a move.

## 5. Methodological Transfer / 方法论迁移

网络引导搜索尝试不同走法，游戏以尽量少的步骤把余量降到零为目标。

The network guides search towards moves that can bring the residual to zero in few steps.

## 6. Limits of This Relation / 这条关系的限制

张量分解是单人游戏。结果的正确性可以直接用代数验证，无须和对手比赛。

Tensor decomposition is a single-player game. Algebra verifies a solution directly without a match against an opponent.
