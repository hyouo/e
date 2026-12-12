---
id: edge.comp.modern.boolean-algebra-logic__comp.modern.shannon-switching-circuits
from: comp.modern.boolean-algebra-logic
to: comp.modern.shannon-switching-circuits
direction: forward
period_relation: long_range
relation_family: [mathematical_formalization, methodological_transfer]
relation_mode: shared_representation
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.shannon.relay-switching
    locator: "Electrical Engineering 57(12), pp. 713–715, definitions of hindrance and series and parallel connections"
    url: https://doi.org/10.1109/EE.1938.6431064
---

# 用逻辑等价比较接线 / Comparing circuits by logical equivalence

## 1. Relationship Summary / 关系概括

香农用二值逻辑描述继电器触点的通断。

Shannon described relay contacts in two-valued logic.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

命题有真假，触点有通断，两者都可以用两个值和明确的组合规则表示。

Truth values and contact states both admit two values with rules for combining them.

## 3. Historical Mechanism / 历史机制

1938 年的论文定义了断路量，串联写作和，并联写作积。

The 1938 paper defines hindrance, denoting series by a sum and parallel by a product.

## 4. Conceptual Transfer / 概念迁移

断路记为 1 时，串联中的任一处断开就符合逻辑上的“或”。

With an open contact denoted by 1, an interruption anywhere in series implements logical OR.

## 5. Methodological Transfer / 方法论迁移

工程师可以先按布尔规则合并重复项，再把较短的式子画回接线图。

Engineers can combine repeated terms with Boolean rules and draw the shorter expression as a circuit.

## 6. Limits of This Relation / 这条关系的限制

代数等价只比较通断条件，无法推断两个继电器的动作速度。

Algebraic equivalence compares switching conditions and says nothing about relay speed.
