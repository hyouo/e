---
id: edge.comp.contemporary.shor-quantum-error-correction__comp.contemporary.surface-code-memory
from: comp.contemporary.shor-quantum-error-correction
to: comp.contemporary.surface-code-memory
direction: forward
period_relation: medium_range
relation_family: [experimental_correction, problem_continuation]
relation_mode: shared_problem
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.shor.decoherence-memory
    locator: "Physical Review A 52, pp. R2493–R2496, encoding and recovery scheme"
    url: https://journals.aps.org/pra/abstract/10.1103/PhysRevA.52.R2493
  - id: source.google.surface-code-threshold
    locator: "Nature 638, pp. 920–926, abstract and distance-3, 5, 7 memory comparison, published online 9 December 2024"
    url: https://www.nature.com/articles/s41586-024-08449-y
---

# 校验本身也会出错 / When checks themselves can fail

## 1. Relationship Summary / 关系概括

肖尔码给出单错可纠的构造，表面码实验追问实际反复校验时保护能力怎样变化。

Shor gave a construction for correcting one error. Surface-code experiments ask how protection changes under repeated physical checks.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

量子存储器要把一个状态保留许多轮，每轮都有新的故障机会。

A quantum memory must preserve a state through many cycles, each offering new opportunities for faults.

## 3. Historical Mechanism / 历史机制

2024 年公开的实验在同一芯片上测试多种码距，比较每轮的逻辑错误率。

The experiment reported in 2024 compared logical errors per cycle across several code distances on one chip.

## 4. Conceptual Transfer / 概念迁移

编码能纠正几处错误与真实设备平均多久失败一次是两个不同的量。

The number of errors a code can correct and the observed time between memory failures are different quantities.

## 5. Methodological Transfer / 方法论迁移

对码距 3、5、7 分别统计失败概率，就能检验增加冗余是否值得。

Comparing failure probabilities at distances 3, 5 and 7 tests whether extra redundancy pays off.

## 6. Limits of This Relation / 这条关系的限制

实验用的是表面码，不能把测得的错误率移用到肖尔九比特码上。

The measured rates belong to surface codes and cannot be assigned to Shor’s nine-qubit code.
