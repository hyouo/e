---
id: edge.math.computational.computer-assisted-proof__math.contemporary.flyspeck
from: math.computational.computer-assisted-proof
to: math.contemporary.flyspeck
direction: forward
period_relation: near
relation_family: [mathematical_formalization]
relation_mode: shared_problem
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.hales.flyspeck
    locator: "Forum of Mathematics, Pi 5, e2, abstract and §§2–5"
    url: https://doi.org/10.1017/fmp.2017.1
---

# 把几何证明交给证明助手检查 / Checking a geometric proof in proof assistants

## 1. Relationship Summary / 关系概括

Flyspeck 把几何推理、图的枚举和数值估计分别写成可以核查的证明任务。

Flyspeck turned geometry, graph enumeration and numerical estimates into separate proof obligations.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

程序报告检验通过时，仍需要知道它检查了定理中的哪一个条件。

When a program reports success, a reader needs to know which condition of the theorem was checked.

## 3. Historical Mechanism / 历史机制

黑尔斯等人把三维球堆积的证明重新组织成 HOL Light 和 Isabelle 可以处理的部分。

Hales and collaborators organized the packing proof into parts handled by HOL Light and Isabelle.

## 4. Conceptual Transfer / 概念迁移

一个计算结果同时需要说明输入范围和可推出的结论。

A computational result must specify the scope of its inputs and the conclusion they support.

## 5. Methodological Transfer / 方法论迁移

形式化工作让读者能分别查验图分类和非线性不等式，再考察它们怎样进入密度上界。

Readers can inspect the graph classification and the nonlinear inequalities separately, then examine their roles in the density bound.

## 6. Limits of This Relation / 这条关系的限制

两个系统承担不同任务。完整论证需要交代这些部分怎样组合。

The systems handle different tasks. The assembled argument must explain how the pieces fit together.
