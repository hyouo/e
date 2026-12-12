---
id: edge.comp.contemporary.surface-code-memory__comp.contemporary.silicon-logical-gates
from: comp.contemporary.surface-code-memory
to: comp.contemporary.silicon-logical-gates
direction: forward
period_relation: near
relation_family: [problem_continuation, measurement_practice]
relation_mode: shared_problem
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.google.surface-code-threshold
    locator: "Nature 638, pp. 920–926, abstract and distance-3, 5, 7 memory comparison, published online 9 December 2024"
    url: https://www.nature.com/articles/s41586-024-08449-y
  - id: source.zhang.silicon-logical-gates
    locator: "Nature Nanotechnology 21, pp. 635–641, abstract and Main, paragraphs on the [[4, 2, 2]] code"
    url: https://www.nature.com/articles/s41565-026-02140-1
---

# 保存一个逻辑态与操作两个逻辑比特 / Storing one logical state and operating on two

## 1. Relationship Summary / 关系概括

两组实验分别检验量子信息在编码后能保存多久、能执行哪些运算。

The experiments test how long encoded information lasts and what operations can be performed on it.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

一台运行长程序的处理器既要保存逻辑态，也要有办法按程序改变它。

A processor running a long program must preserve logical states and change them on demand.

## 3. Historical Mechanism / 历史机制

超导芯片实验比较不同码距下的存储错误。硅芯片实验用四个核自旋编码两个逻辑比特并测试逻辑门。

The superconducting experiment compared memory errors across code distances. The silicon experiment encoded two logical qubits in four nuclear spins and tested gates.

## 4. Conceptual Transfer / 概念迁移

码距说明错误何时可能逃过检查，通用性说明门组合可以表达的运算范围。

Distance concerns when errors can escape detection. Universality concerns the operations that gate sequences can express.

## 5. Methodological Transfer / 方法论迁移

读前一项实验要看每轮逻辑错误率，读后一项要看具体门操作和检错条件。

The first experiment reports errors per cycle. The second requires examining particular gates and error-detection conditions.

## 6. Limits of This Relation / 这条关系的限制

硅实验的码距为 2，可检出任意单比特错误。它没有复现超导存储实验的纠错阈值结果。

The distance-two silicon code detects arbitrary single-qubit errors. The experiment did not reproduce the superconducting memory threshold result.
