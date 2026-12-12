---
id: math.contemporary.linear-four-coloring
title:
  zh: "平面图的线性时间四色算法（预印本）"
  en: "Linear-time four-coloring of planar graphs (preprint)"
summary:
  zh: "2026 年 10 月，六位作者在预印本中提出用线性时间构造平面图的四色着色，关键在于加快成片顶点的颜色交换。"
  en: "An October 2026 preprint reports a linear-time algorithm for four-coloring planar graphs by accelerating exchanges of colors across connected regions."
people:
  - zh: 井上裕太
    en: Yuta Inoue
  - zh: 河原林健一
    en: Ken-ichi Kawarabayashi
  - zh: 宫下敦行
    en: Atsuyuki Miyashita
  - zh: 博扬·莫哈尔
    en: Bojan Mohar
  - zh: 卡斯滕·托马森
    en: Carsten Thomassen
  - zh: 米克尔·索鲁普
    en: Mikkel Thorup
aliases:
  zh: ["四色算法","四色着色"]
  en: ["four-coloring planar graphs in linear time"]
field: [mathematics, computer_information]
subfield: [graph_algorithms]
period:
  label: "2026 CE"
  start_year: 2026
  end_year: 2026
region: [global]
type: [algorithm, preprint]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: medium
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.inoue.linear-four-color
    locator: "arXiv:2610.39753v1, abstract and §1, theorem 1"
    url: https://arxiv.org/abs/2610.39753
  - id: source.appel-haken.four-color
    locator: "Bulletin of the AMS 82, pp. 711–712, announcement"
    url: https://doi.org/10.1090/S0002-9904-1976-14122-5
tags: [graph-algorithms]
---

# 平面图的线性时间四色算法（预印本） / Linear-time four-coloring of planar graphs (preprint)

## 历史问题 / Problem

四色定理保证平面图有合法着色。给一张含 n 个顶点的简单平面图，能否只用与 n 成正比的时间，逐点写出颜色？

The four color theorem guarantees a coloring. Given a simple planar graph on n vertices, can one output the colors in time proportional to n?

## 原有瓶颈 / Bottleneck

递归着色还原局部构型时，常要沿一个双色连通分支交换颜色。一次交换就可能波及大半张图，逐次扫描会反复经过同一批顶点。

Restoring a local configuration after recursion can require exchanging two colors across a connected component. A single exchange can affect much of the graph, so repeated scans may revisit the same vertices many times.

## 关键变化 / Core move

作者提出先在线性时间内整理图的表示，再用这个数据结构寻找并模拟所需的双色交换。这样可以把一批操作的成本放在一起分析。

The authors propose preprocessing the graph in linear time, then using the resulting data structure to find and simulate the required exchanges. This lets them analyze the cost of a batch of operations.

## 解决了什么 / Result

10 月 29 日公开的预印本定理 1 给出的时间界为 O(n)。即使只把 n 个顶点的颜色逐个写出，所用时间也至少与 n 成正比。

Theorem 1 of the 29 October preprint reports an O(n) bound. Writing one color for each of n vertices already takes time proportional to n.

## 留下的问题 / Limits

该界针对论文规定的计算模型。它给出随图规模增长的渐近成本，无法据此判断某个实现处理一张具体地图要用几秒。

The bound concerns asymptotic cost in the paper’s model. It does not predict elapsed seconds for a particular map and implementation.

## 后续路径 / Paths

同一组作者 3 月公开的工作给出近线性算法。对照两篇文章，可以把可约构型的组合论证和降低交换开销的数据结构分开考察。

An earlier manuscript from March gives a near-linear algorithm. Reading the two together separates the combinatorics of reducible configurations from the data structure that lowers the cost of exchanges.

## 跨学科联系 / Transfer

图论决定哪些局部构型可以消去和还原。算法分析接着追问，在反复改变着色时，哪些信息可以保留到下一次操作。

Graph theory determines which configurations can be removed and restored. Algorithm design asks which information survives a recoloring and can be used for the next operation.
