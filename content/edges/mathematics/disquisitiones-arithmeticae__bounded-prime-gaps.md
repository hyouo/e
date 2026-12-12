---
id: edge.math.modern.disquisitiones-arithmeticae__math.contemporary.bounded-prime-gaps
from: math.modern.disquisitiones-arithmeticae
to: math.contemporary.bounded-prime-gaps
direction: forward
period_relation: long_range
relation_family: [methodological_transfer]
relation_mode: shared_representation
certainty: high
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.zhang.prime-gaps
    locator: "Annals of Mathematics 179, pp. 1121–1123, theorem 1"
    url: https://annals.math.princeton.edu/2014/179-3/p07
---

# 同余类与素数筛法 / Residue classes and prime sieves

## 1. Relationship Summary / 关系概括

高斯整理的同余记号能把无穷多个整数分成有限类。张益唐的筛法也用这些类来组织候选位置。

Congruence notation groups infinitely many integers into finitely many classes. Zhang’s sieve organizes potential prime positions by these classes.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

若一组平移量模某个素数占满所有剩余类，任意平移后总有一个位置被它整除。

If offsets occupy every residue class modulo a prime, some translated position is always divisible by it.

## 3. Historical Mechanism / 历史机制

筛法先排除这种局部障碍，再考虑其余候选组中素数出现的次数。

The sieve excludes such local obstructions before estimating how often primes occur among the candidates.

## 4. Conceptual Transfer / 概念迁移

同余条件在这里同时约束许多整数。

A congruence condition here constrains many integers at once.

## 5. Methodological Transfer / 方法论迁移

张益唐对不含大素因子的模数改进分布估计，使误差控制达到筛法所需的程度。

Zhang improved distribution estimates for moduli with no large prime factor, giving the error control needed by the sieve.

## 6. Limits of This Relation / 这条关系的限制

同余类给出筛选语言，定理还依赖现代解析数论的估计。

Residue classes supply the language of the sieve. The theorem also requires estimates from modern analytic number theory.
