---
id: math.contemporary.four-color-theorem
title:
  zh: "四色定理的计算机辅助证明"
  en: "A computer-assisted proof of the four color theorem"
summary:
  zh: "阿佩尔与哈肯把无限多张平面地图的着色问题化成有限的局部构型检验，科赫参与了可约性的计算。"
  en: "Appel and Haken reduced the coloring of all planar maps to checks of finitely many local configurations. Koch contributed to the reducibility checks."
people:
  - zh: 肯尼斯·阿佩尔
    en: Kenneth Appel
  - zh: 沃尔夫冈·哈肯
    en: Wolfgang Haken
  - zh: 约翰·科赫
    en: John Koch
aliases:
  zh: ["四色问题","四色定理"]
  en: ["Four colour theorem"]
field: [mathematics, computer_information]
subfield: [graph_theory]
period:
  label: "1976–1977 CE"
  start_year: 1976
  end_year: 1977
region: [north_america]
type: [theorem]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.appel-haken.four-color
    locator: "Bulletin of the AMS 82, pp. 711–712, announcement"
    url: https://doi.org/10.1090/S0002-9904-1976-14122-5
  - id: source.inoue.linear-four-color
    locator: "arXiv:2610.39753v1, abstract and §1, theorem 1"
    url: https://arxiv.org/abs/2610.39753
tags: [graph-theory]
---

# 四色定理的计算机辅助证明 / A computer-assisted proof of the four color theorem

## 历史问题 / Problem

一张地图上，共用一段边界的两个区域要用不同颜色。无论把地图画得多复杂，四种颜色都够用吗？

Regions sharing a boundary segment must receive different colors. Are four colors enough however complicated a planar map becomes?

## 原有瓶颈 / Bottleneck

逐张试色永远列不完所有地图。即使从图中删掉一个区域，给剩余部分着好色，也可能发现四种颜色已被邻居占满。

Testing maps individually could never exhaust them. After deleting one region and coloring the rest, all four colors might already occur among its neighbors.

## 关键变化 / Core move

设想一张区域数最少的反例。放电法把平面图的整体约束转成局部条件，保证某个列出的构型必然出现。可约性检验再逐类排除这些构型出现在最小反例中的可能。

Suppose a smallest counterexample exists. Discharging translates global constraints of planarity into local conditions that force a listed configuration. Reducibility checks then rule out each configuration in a smallest counterexample.

## 解决了什么 / Result

最小反例既得包含这些构型中的一个，又一个都不能包含。1976 年公布的证明据此排除了反例，次年分别发表了放电和可约性部分。

A smallest counterexample would both contain and exclude a listed configuration. The proof announced in 1976 ruled it out. The two parts appeared in detail the next year.

## 留下的问题 / Limits

大量分支要靠程序检验。要复核结论，还得弄清程序检查的对象是否覆盖了证明要求的每一种情形。

Programs handled many branches. Reviewing the result also required checking whether the programs covered every case required by the argument.

## 后续路径 / Paths

给定一张具体地图，怎样尽快求出一种着色？如果一次能消去许多构型，递归中就有机会减少重复工作。

How quickly can a coloring be found for a given map? Removing many configurations in one step offers a way to reduce repeated work in recursion.

## 跨学科联系 / Transfer

图论给出要排除的局部情形，计算机程序负责枚举和检验。判断程序做了什么由此成为审读这份证明的一部分。

Graph theory specified the local cases to exclude. Programs enumerated and tested them. Understanding what those programs did became part of reading the proof.
