---
id: edge.comp.contemporary.hamming-code__comp.contemporary.shor-quantum-error-correction
from: comp.contemporary.hamming-code
to: comp.contemporary.shor-quantum-error-correction
direction: forward
period_relation: medium_range
relation_family: [problem_continuation, conceptual_transfer]
relation_mode: shared_problem
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.hamming.error-correcting-codes
    locator: "Bell System Technical Journal 29(2), pp. 147–160, Tables I–II and the seven-position example"
    url: https://doi.org/10.1002/j.1538-7305.1950.tb00463.x
  - id: source.shor.decoherence-memory
    locator: "Physical Review A 52, pp. R2493–R2496, encoding and recovery scheme"
    url: https://journals.aps.org/pra/abstract/10.1103/PhysRevA.52.R2493
---

# 从比特翻转到相位错误 / From bit flips to phase errors

## 1. Relationship Summary / 关系概括

汉明码和肖尔码都把额外的存储位置用于诊断错误。

Hamming and Shor codes both commit extra storage to diagnosing errors.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

接收者往往不知道原来的信息，仍须根据校验结果决定怎样恢复它。

A receiver must decide how to recover the message without knowing its original value.

## 3. Historical Mechanism / 历史机制

汉明用多个奇偶校验定位翻转。肖尔在量子存储中还要处理相位的改变。

Hamming used overlapping parity checks to locate a flip. Shor had to address phase changes in quantum memory as well.

## 4. Conceptual Transfer / 概念迁移

校验得到的是错误的线索。量子校验还要避免泄露被保护的逻辑态。

Checks reveal clues about errors. Quantum checks must also avoid disclosing the protected logical state.

## 5. Methodological Transfer / 方法论迁移

比较不同错误会触发哪些校验，可以判断同一套恢复操作能处理哪些情形。

Comparing check outcomes for different errors reveals which cases a recovery procedure can handle.

## 6. Limits of This Relation / 这条关系的限制

肖尔码没有直接使用汉明的七位编码，九个物理比特保存的是一个逻辑量子比特。

Shor’s nine physical qubits store one logical qubit using a different construction from Hamming’s seven-bit code.
