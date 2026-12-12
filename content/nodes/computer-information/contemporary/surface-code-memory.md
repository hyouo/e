---
id: comp.contemporary.surface-code-memory
title:
  zh: "表面码量子存储器低于纠错阈值运行"
  en: "A surface-code memory below threshold"
summary:
  zh: "在超导处理器上把表面码的码距从 3 增至 5、再到 7，每轮发生逻辑错误的概率随之下降。"
  en: "On a superconducting processor the probability of a logical memory error per round fell as the surface code distance increased from 3 to 5 to 7."
people:
  - zh: 谷歌量子人工智能团队及合作者
    en: Google Quantum AI and Collaborators
aliases:
  zh: ["柳树芯片表面码实验"]
  en: ["Willow surface code"]
field: [computer_information, physics]
subfield: [quantum_error_correction]
period:
  label: "2024 CE"
  start_year: 2024
  end_year: 2024
region: [north_america]
type: [experiment]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.google.surface-code-threshold
    locator: "Nature 638, pp. 920–926, abstract and distance-3, 5, 7 memory comparison, published online 9 December 2024"
    url: https://www.nature.com/articles/s41586-024-08449-y
tags: [quantum-error-correction]
---

# 表面码量子存储器低于纠错阈值运行 / A surface-code memory below threshold

## 历史问题 / Problem

多用一些容易出错的量子比特，真能把同一个逻辑量子比特保存得更好吗？

Can adding more fallible qubits really make one logical qubit last longer?

## 原有瓶颈 / Bottleneck

扩大编码会增加保护信息的冗余，也会增加容易出错的门和测量。只有物理错误率低到一定程度，前一种效应才占上风。

A larger code adds redundancy but also more gates and measurements that can fail. Redundancy wins only when physical errors are sufficiently rare.

## 关键变化 / Core move

研究者在同一块超导芯片上比较码距为 3、5 和 7 的表面码。码距刻画了一个未被察觉的逻辑错误至少要牵涉多少个物理量子比特。

Researchers compared surface codes of distance 3, 5 and 7 on the same superconducting chip. Distance measures how many physical qubits a logical error must affect at minimum to escape detection.

## 解决了什么 / Result

在所测范围内，码距每增加 2，每轮逻辑错误率约降至原来的 1/2.14。使用 101 个物理量子比特的码距 7 存储器每轮约有 0.143% 的概率出错。

Across the tested sizes, adding two to the distance reduced the logical error per cycle by a factor of about 2.14. The distance-seven memory used 101 physical qubits and had a logical error probability of about 0.143% per cycle.

## 留下的问题 / Limits

实验考查的是存储期间的纠错。要在逻辑比特之间连续执行门操作，还要单独测量这些操作引入的错误。

The experiment tests memory during correction cycles. A sequence of gates between logical qubits introduces errors that require separate measurement.

## 后续路径 / Paths

同篇论文还在另一块芯片上对码距 5 的存储器实时解码，检验经典计算机处理校验数据能否跟上纠错周期。

On a second chip the team tested a real-time decoder with a distance-five memory to see whether classical processing could keep up with successive checks.

## 跨学科联系 / Transfer

量子器件产生一连串含噪的测量记录。经典解码算法从中推断出错误，因而也影响最终测得的存储性能。

Quantum devices produce streams of noisy measurements. The classical algorithm inferring errors from those streams also affects the measured memory performance.
