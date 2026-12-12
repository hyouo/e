---
id: edge.math.modern.information-theory__comp.contemporary.hamming-code
from: math.modern.information-theory
to: comp.contemporary.hamming-code
direction: forward
period_relation: near
relation_family: [problem_continuation, mathematical_formalization]
relation_mode: shared_problem
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.shannon.mathematical-theory-communication-1948
    locator: "Bell System Technical Journal 27, Part II, Theorem 11 and the seven-symbol example credited to R. Hamming"
    url: https://doi.org/10.1002/j.1538-7305.1948.tb01338.x
  - id: source.hamming.error-correcting-codes
    locator: "Bell System Technical Journal 29(2), pp. 147–160, Tables I–II and the seven-position example"
    url: https://doi.org/10.1002/j.1538-7305.1950.tb00463.x
---

# 有噪声时怎样可靠传输 / Reliable transmission in noise

## 1. Relationship Summary / 关系概括

香农研究有噪信道的传输极限，汉明给出让接收者定位单错的具体编码。

Shannon studied limits on noisy channels. Hamming gave a concrete code for locating a single error.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

两者都要衡量每组传输中究竟有多少位置可以留给有效信息。

Both ask how much of a transmitted block can carry useful information.

## 3. Historical Mechanism / 历史机制

香农在 1948 年的论文里已把一个七位编码例子归功于汉明的方法。汉明的系统论述发表于 1950 年。

Shannon credited Hamming’s method for a seven-position example in 1948. Hamming’s systematic treatment appeared in 1950.

## 4. Conceptual Transfer / 概念迁移

增加校验位会降低每个位置承载的有效信息量，同时增加可辨别的错误模式。

Extra checks lower the information rate while distinguishing more error patterns.

## 5. Methodological Transfer / 方法论迁移

七位码的三项校验给出八种结果，正好容纳无错和七种单错。

Three checks yield eight outcomes, enough for no error and seven single errors.

## 6. Limits of This Relation / 这条关系的限制

论文发表顺序不能当成发明顺序。七位码的保证也取决于错误模型。

Publication order does not establish invention order. The guarantee for seven positions also depends on the error model.
