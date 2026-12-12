---
id: math.contemporary.kakeya-three-dimensions
title:
  zh: "三维挂谷集合的维数"
  en: "The dimension of Kakeya sets in three dimensions"
summary:
  zh: "王虹与扎尔证明，三维空间中包含每个方向一条单位线段的集合，豪斯多夫维数和闵可夫斯基维数均为 3。"
  en: "Wang and Zahl showed that a set containing a unit segment in every direction in three-dimensional space has both Hausdorff and Minkowski dimension three."
people:
  - zh: 王虹
    en: Hong Wang
  - zh: 约书亚·扎尔
    en: Joshua Zahl
aliases:
  zh: ["三维挂谷猜想","挂谷集合"]
  en: ["Kakeya conjecture","Kakeya set"]
field: [mathematics]
subfield: [geometric_measure_theory]
period:
  label: "2025 CE"
  start_year: 2025
  end_year: 2025
region: [north_america]
type: [theorem]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.wang-zahl.kakeya
    locator: "arXiv:2502.17655v1, §1, theorems 1.1–1.2"
    url: https://arxiv.org/abs/2502.17655
  - id: source.guth.kakeya
    locator: "Bourbaki survey, arXiv:2604.03416v1, pp. 1–3"
    url: https://arxiv.org/abs/2604.03416
tags: [geometric-measure-theory]
---

# 三维挂谷集合的维数 / The dimension of Kakeya sets in three dimensions

## 历史问题 / Problem

每个方向都要放下一条长度为 1 的线段，但线段可以自由平移和交叠。把它们挤在一起，整个集合的维数能低于 3 吗？

Place a unit line segment in every direction in three-dimensional space, allowing translations and overlaps. Can their union have dimension below three?

## 原有瓶颈 / Bottleneck

许多线段在某个尺度上看起来挤成一团，放大后又分成许多组。只估计两条线段的交叠，很难控制所有尺度上的聚集。

Segments can cluster at one scale and separate into many bundles on closer inspection. Pairwise overlaps alone give little control over clustering across scales.

## 关键变化 / Core move

研究者把线段加粗成细管，研究哪些管子能同时装进一个小凸集，再比较不同粗细下管束的分布。

The authors thickened segments into tubes, controlled how many could fit into a common convex set and compared the distribution of bundles at different scales.

## 解决了什么 / Result

论文定理 1.2 给出了管子并集的体积下界，由此推出定理 1.1 的两个满维结论。2025 年公开的原稿在 2026 年已有布尔巴基讨论班综述。

The volume estimate for unions of tubes in theorem 1.2 yields both dimension statements in theorem 1.1. A 2026 Bourbaki survey explains the proof posted in 2025.

## 留下的问题 / Limits

维数等于 3 仍允许三维勒贝格测度为零。维数结论也只涉及文中讨论的三维情形。

Dimension three is compatible with zero three-dimensional Lebesgue measure. The dimension theorem here concerns the three-dimensional setting.

## 后续路径 / Paths

细管在中间尺度如何聚集，成为可以单独分析的问题。古思的综述把不同尺度的分解步骤画成图，便于追踪估计如何传递。

Clustering at intermediate scales becomes a question in its own right. Guth’s survey illustrates how the decomposition carries estimates between scales.

## 跨学科联系 / Transfer

傅里叶限制问题中的波包也会集中在细长管状区域。挂谷集合提供了研究不同方向的管子最多能重叠多少的几何问题。

Wave packets in Fourier restriction problems also concentrate in thin tubes. Kakeya sets isolate the geometric question of how much tubes in different directions can overlap.
