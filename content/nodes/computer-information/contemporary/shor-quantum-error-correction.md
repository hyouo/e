---
id: comp.contemporary.shor-quantum-error-correction
title:
  zh: "肖尔九比特量子纠错码"
  en: "Shor’s nine-qubit code"
summary:
  zh: "肖尔把一个逻辑量子比特编码进九个物理量子比特，说明即使未知原态，也有办法纠正单比特错误。"
  en: "Shor encoded a logical qubit across nine physical qubits and showed how a single-qubit error could be corrected without knowing the original state."
people:
  - zh: 彼得·肖尔
    en: Peter Shor
aliases:
  zh: ["肖尔码"]
  en: ["Shor code"]
field: [computer_information, physics, mathematics]
subfield: [quantum_error_correction]
period:
  label: "1995 CE"
  start_year: 1995
  end_year: 1995
region: [north_america]
type: [method]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.shor.decoherence-memory
    locator: "Physical Review A 52, pp. R2493–R2496, encoding and recovery scheme"
    url: https://journals.aps.org/pra/abstract/10.1103/PhysRevA.52.R2493
tags: [quantum-error-correction]
---

# 肖尔九比特量子纠错码 / Shor’s nine-qubit code

## 历史问题 / Problem

量子存储器受到干扰后，怎样在不知道它原来存了什么的情况下恢复信息？

How could a quantum memory recover from a disturbance without knowing which state it had stored?

## 原有瓶颈 / Bottleneck

直接测量可能破坏待保护的叠加态。即使测量零和一的概率没有变化，相对相位也可能已经出错。

A direct measurement can disrupt the superposition being protected. The relative phase can change even when the probabilities of observing zero and one stay the same.

## 关键变化 / Core move

肖尔把九个物理量子比特分成三组。组内的校验暴露比特翻转，跨组的校验暴露相位翻转，整个编码共同保存原态。

Shor arranged nine physical qubits in three blocks. Checks within blocks reveal bit flips and checks across blocks reveal phase flips. The encoded state resides in the whole system.

## 解决了什么 / Result

在理想的校验和恢复操作下，作用于任意一个物理量子比特上的错误都能得到纠正，校验结果不会透露逻辑比特的取值。

With ideal checks and recovery, an error on any one physical qubit can be corrected. The checks do not disclose the logical value.

## 留下的问题 / Limits

如果执行校验的门本身也会出错，一次故障就可能影响多个位置。九比特码的单错保证无法单独解决这个问题。

A fault in a checking gate can spread to several positions. A single-error guarantee alone does not handle this case.

## 后续路径 / Paths

下一步要检验的是，在反复执行可能出错的校验时，扩大编码规模能否降低每轮的逻辑错误率。

The next question is whether larger codes can reduce the logical error per round when repeated checks are themselves noisy.

## 跨学科联系 / Transfer

经典编码论用校验结果来区分错误。量子力学又要求校验过程中保留不同逻辑态之间的相干性。

Classical coding distinguishes errors through check outcomes. Quantum mechanics also requires the checks to preserve coherence between logical states.
