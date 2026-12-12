---
id: math.contemporary.viterbo-counterexample
title:
  zh: "维泰博体积与辛容量猜想的反例"
  en: "A counterexample to Viterbo’s volume-capacity conjecture"
summary:
  zh: "海姆-基斯列夫与奥斯特罗弗用两个正五边形构造四维凸体，推翻了关于体积和辛容量的普遍上界。"
  en: "Haim-Kislev and Ostrover used two regular pentagons to build a four-dimensional convex body that violates a proposed universal bound on symplectic capacity."
people:
  - zh: 帕齐特·海姆-基斯列夫
    en: Pazit Haim-Kislev
  - zh: 亚龙·奥斯特罗弗
    en: Yaron Ostrover
aliases:
  zh: ["维特伯猜想","辛容量"]
  en: ["Viterbo conjecture","symplectic capacity"]
field: [mathematics, physics]
subfield: [symplectic_geometry]
period:
  label: "2024–2026 CE"
  start_year: 2024
  end_year: 2026
region: [israel]
type: [counterexample]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.haim-kislev-ostrover.viterbo
    locator: "Annals of Mathematics 203, pp. 603–622, introduction, theorem 1.3 and proposition 1.4"
    url: https://annals.math.princeton.edu/2026/203-2/p05
tags: [symplectic-geometry]
---

# 维泰博体积与辛容量猜想的反例 / A counterexample to Viterbo’s volume-capacity conjecture

## 历史问题 / Problem

在经典力学的相空间里，固定一个凸体的体积，球是否总能达到最大的归一化辛容量？

Among convex bodies of a given volume in classical phase space, does the ball always maximize a normalized symplectic capacity?

## 原有瓶颈 / Bottleneck

辛容量衡量保持辛结构时能否把一个区域嵌入另一个区域。对一般的凸体，体积可以直接算，容量却可能取决于复杂的周期轨道。

Symplectic capacities constrain embeddings that preserve symplectic structure. The volume of a convex body may be easy to compute even when a capacity depends on complicated periodic trajectories.

## 关键变化 / Core move

作者在位置平面取一个正五边形，在动量平面取它旋转九十度后的副本。二者的乘积形成四维凸体，可以用台球轨道计算一种辛容量。

The authors placed a regular pentagon in the position plane and a copy rotated by ninety degrees in the momentum plane. Their product is a four-dimensional body whose capacity can be computed using billiard trajectories.

## 解决了什么 / Result

这个凸体的埃克兰–霍费尔–岑德容量超过了同体积球的相应值。反例于 2024 年公开，2026 年 3 月正式发表。

Its Ekeland–Hofer–Zehnder capacity exceeds that of a ball of equal volume. The example was posted in 2024 and published in March 2026.

## 留下的问题 / Limits

原猜想要求不等式对所有归一化辛容量成立。一个反例就足以推翻这个全称命题，其他容量仍需分别研究。

The conjecture quantified over all normalized capacities. One counterexample defeats that universal statement and leaves each other capacity to be studied separately.

## 后续路径 / Paths

这项结果也排除了不同辛容量在所有凸域上一致的猜想。哪些区域能让不同容量取相同值，成为更具体的问题。

The result also rules out agreement of different capacities on every convex domain. One can ask more specifically on which domains they coincide.

## 跨学科联系 / Transfer

经典力学把位置与动量配对。反例沿用这个结构，将四维几何的不等式转化为平面中轨道长度的比较。

Classical mechanics pairs position with momentum. The counterexample uses that structure to turn a four-dimensional inequality into a comparison of planar trajectories.
