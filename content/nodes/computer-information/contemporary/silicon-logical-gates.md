---
id: comp.contemporary.silicon-logical-gates
title:
  zh: "硅量子处理器上的通用逻辑门"
  en: "Universal logical gates in silicon"
summary:
  zh: "研究者在硅中用四个核自旋编码两个逻辑量子比特，另用一个辅助比特，演示了通用逻辑门和小规模变分计算。"
  en: "Researchers encoded two logical qubits in four nuclear spins in silicon. With a fifth spin as an ancilla, they demonstrated a universal gate set and a small variational calculation."
people:
  - zh: 张春辉
    en: Chunhui Zhang
  - zh: 徐峰
    en: Feng Xu
  - zh: 张世航
    en: Shihang Zhang
  - zh: 段明超
    en: Mingchao Duan
  - zh: 贺煜
    en: Yu He
  - zh: 俞大鹏
    en: Dapeng Yu
aliases:
  zh: ["硅基逻辑量子门"]
  en: ["silicon logical qubits"]
field: [computer_information, physics]
subfield: [quantum_computing]
period:
  label: "2026 CE"
  start_year: 2026
  end_year: 2026
region: [east_asia]
type: [experiment]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.zhang.silicon-logical-gates
    locator: "Nature Nanotechnology 21, pp. 635–641, abstract and Main, paragraphs on the [[4, 2, 2]] code"
    url: https://www.nature.com/articles/s41565-026-02140-1
tags: [quantum-computing]
---

# 硅量子处理器上的通用逻辑门 / Universal logical gates in silicon

## 历史问题 / Problem

在硅中把信息分散到几个核自旋之后，怎样直接对编码后的量子比特做运算？

Once information is distributed over several nuclear spins in silicon, how can a processor operate on the encoded qubits?

## 原有瓶颈 / Bottleneck

操纵单个自旋未必能把一个合法的编码态变成另一个。还要在多个自旋之间建立关联，并读出辅助测量的结果。

Controlling one spin need not take a valid encoded state to another. Operations must coordinate several spins and incorporate auxiliary measurements.

## 关键变化 / Core move

张春辉等人用硅中磷施主团簇的五个核自旋，四个参与编码，一个辅助操作。团队借助测量实现逻辑 T 门，补齐了通用门集。

Zhang and colleagues used five nuclear spins of a phosphorus donor cluster in silicon, four for encoding and one for assistance. A measurement-based logical T gate completed the universal set.

## 解决了什么 / Result

团队在两个逻辑量子比特上执行了变分量子本征求解算法，估算水分子电子基态的能量。

The team ran a variational quantum eigensolver on two logical qubits to estimate the electronic ground-state energy of a water molecule.

## 留下的问题 / Limits

所用编码的码距为 2，可以检测任意单比特错误，却无法把它们全部纠正。通用门集说明可组合的操作范围，无法保证长计算的可靠性。

The distance-two code detects arbitrary single-qubit errors but cannot correct them all. Universality describes which operations can be composed. It gives no guarantee of reliability for a long computation.

## 后续路径 / Paths

若将小码嵌入更大的纠错码，就需要同时衡量增加的控制开销和逻辑错误率的变化。

Using this small code inside a larger error-correcting code would require comparing additional control costs with changes in logical error rates.

## 跨学科联系 / Transfer

半导体物理提供可控制的核自旋，量子化学则提供能用参考能量检验的小规模计算问题。

Semiconductor physics supplies controllable nuclear spins. Quantum chemistry supplies a small computational problem whose result can be compared with a reference energy.
