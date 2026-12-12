---
id: math.contemporary.fermats-last-theorem
title:
  zh: "费马大定理与模性提升"
  en: "Fermat’s Last Theorem and modularity lifting"
summary:
  zh: "怀尔斯证明了有理数域上半稳定椭圆曲线的模性，由此排除了指数大于 2 时费马方程的正整数解。"
  en: "Wiles proved modularity for semistable elliptic curves over the rationals, ruling out positive integer solutions of Fermat’s equation for exponents greater than two."
people:
  - zh: 安德鲁·怀尔斯
    en: Andrew Wiles
  - zh: 理查德·泰勒
    en: Richard Taylor
  - zh: 格哈德·弗雷
    en: Gerhard Frey
  - zh: 肯尼思·里贝特
    en: Kenneth Ribet
aliases:
  zh: ["费马最后定理","费马大定理"]
  en: ["Fermat's Last Theorem"]
field: [mathematics]
subfield: [number_theory]
period:
  label: "1995 CE"
  start_year: 1995
  end_year: 1995
region: [north_america, europe]
type: [theorem]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.wiles.modularity
    locator: "Annals of Mathematics 141, introduction, Theorems 0.4–0.5"
    url: https://annals.math.princeton.edu/1995/141-3/p01
  - id: source.abel.wiles
    locator: "2016 Abel Prize citation, pp. 1–2"
    url: https://abelprize.no/sites/default/files/2021-04/citation_en_2016_A.Wiles_.pdf
tags: [number-theory]
---

# 费马大定理与模性提升 / Fermat’s Last Theorem and modularity lifting

## 历史问题 / Problem

3² + 4² = 5²。若把三个指数都换成同一个大于 2 的整数，还有没有一组正整数满足等式？

We have 3² + 4² = 5². Can any positive integers satisfy the same equation with a common integer exponent greater than two?

## 原有瓶颈 / Bottleneck

逐个处理指数只能消去部分情形。要一次排除所有剩余指数，得找出假想解共同具备的性质。

Arguments for individual exponents covered only some cases. A general proof needed a property shared by hypothetical solutions across the remaining exponents.

## 关键变化 / Core move

弗雷把可能的反例转成一条半稳定椭圆曲线。经塞尔提出精确猜想和里贝特证明，若这种曲线存在，它就不可能具有模性。

Frey associated a semistable elliptic curve with a putative counterexample. Serre formulated a precise conjecture and Ribet’s theorem implied that such a curve could not be modular.

## 解决了什么 / Result

怀尔斯借助模性提升和与泰勒共同完成的环论工作，证明有理数域上的半稳定椭圆曲线都有模性。由反例构造的曲线因此不可能存在。

Using modularity lifting and ring theory developed with Taylor, Wiles proved that every semistable elliptic curve over the rationals is modular. This excludes the curve a counterexample would produce.

## 留下的问题 / Limits

1995 年论证所需的是半稳定情形。带有其他类型坏约化的曲线还需要新的论证。

The 1995 argument needed the semistable case. Curves with other types of bad reduction still required further work.

## 后续路径 / Paths

后续工作将模性推广到有理数域上所有椭圆曲线。原先用来排除一种特殊曲线的工具因而有了更广的适用范围。

Subsequent work extended modularity to all elliptic curves over the rationals, enlarging the scope of a method used to exclude a very particular curve.

## 跨学科联系 / Transfer

整数方程、代数几何中的曲线和分析中的模形式通过伽罗瓦表示联系起来。研究者可以比较原本用不同语言描述的算术信息。

Galois representations linked integer equations, curves in algebraic geometry and modular forms in analysis. They made it possible to compare arithmetic information expressed in different languages.
