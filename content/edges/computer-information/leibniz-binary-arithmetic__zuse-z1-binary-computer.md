---
id: edge.comp.early-modern.leibniz-binary-arithmetic__comp.modern.zuse-z1-binary-computer
from: comp.early-modern.leibniz-binary-arithmetic
to: comp.modern.zuse-z1-binary-computer
direction: forward
period_relation: long_range
relation_family: [conceptual_transfer, representation_shift]
relation_mode: shared_representation
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.leibniz.arithmetique-binaire
    locator: "Mémoires de l’Académie royale des sciences, année 1703, pp. 85–87, especially p. 86"
    url: https://gheinz.de/news/leibniz/Leibniz_1703_Dualsystem.pdf#page=2
  - id: source.zib.zuse-z1
    locator: "Z1, opening description of construction dates, control unit and floating-point arithmetic"
    url: https://zuse.zib.de/z1
---

# 从纸面上的两种数字到机械存储 / From two written digits to mechanical storage

## 1. Relationship Summary / 关系概括

莱布尼茨的数表和楚泽的 Z1 都让相邻数位的权值相差一倍。

In both Leibniz’s table and Zuse’s Z1, successive binary places have weights differing by a factor of two.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

查表和设计运算器都需要规定一位向左移动后代表多大的数。

Both a table and an arithmetic unit need a rule for how a digit changes value when shifted left.

## 3. Historical Mechanism / 历史机制

楚泽在 1936 至 1938 年建造 Z1，把二进制浮点运算与机械存储器装在同一台机器里。

Zuse built the Z1 between 1936 and 1938, combining binary floating-point arithmetic with mechanical memory.

## 4. Conceptual Transfer / 概念迁移

一串数字的位权规则可以保留，承载这些数字的介质可以改变。

The rule for weighting digits survives a change of medium.

## 5. Methodological Transfer / 方法论迁移

档案还把控制器和运算器分开列出，表明写明数制之后还要安排操作顺序。

The archive lists control separately from arithmetic. A number system leaves the order of operations to be specified.

## 6. Limits of This Relation / 这条关系的限制

两处材料支持比较数的表示，未交代楚泽是否读过该篇论文。

The sources document a common representation. They do not establish that Zuse read this memoir.
