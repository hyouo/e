---
id: edge.math.modern.linear-algebra-matrix-theory__comp.contemporary.alphatensor
from: math.modern.linear-algebra-matrix-theory
to: comp.contemporary.alphatensor
direction: forward
period_relation: long_range
relation_family: [representation_shift, mathematical_formalization]
relation_mode: shared_representation
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.fawzi.alphatensor
    locator: "Nature 610, pp. 47–53, TensorGame formulation and Extended Data Fig. 1"
    url: https://www.nature.com/articles/s41586-022-05172-4
---

# 把矩阵乘法写成分解问题 / Expressing matrix multiplication as decomposition

## 1. Relationship Summary / 关系概括

矩阵乘法规定每个输出项的系数。AlphaTensor 利用这些系数寻找计算同一结果的不同办法。

Matrix multiplication specifies the coefficients of every output. AlphaTensor uses them to search for alternative ways of computing that output.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

多个输出可以共享一个中间乘积，逐个按行列相乘时很难看出这些机会。

Several outputs can share an intermediate product, a possibility that row-by-column calculation can obscure.

## 3. Historical Mechanism / 历史机制

2022 年的论文把所有输入和输出之间的系数整理成一个张量，作为游戏的起点。

The 2022 paper organizes input and output coefficients in a tensor that starts the game.

## 4. Conceptual Transfer / 概念迁移

一个秩一项指定两个待乘的线性组合，以及所得乘积对各输出的贡献。

A rank-one term specifies two linear combinations to multiply and the product’s contribution to each output.

## 5. Methodological Transfer / 方法论迁移

把这些项加回去，逐项比对原张量，就能验证候选算法。

Adding the terms and comparing each coefficient with the original tensor verifies a candidate algorithm.

## 6. Limits of This Relation / 这条关系的限制

二元域上的等式只保证在该域内成立。

An identity over the field of two elements is guaranteed only in that field.
