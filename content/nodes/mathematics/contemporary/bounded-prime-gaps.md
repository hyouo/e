---
id: math.contemporary.bounded-prime-gaps
title:
  zh: "相邻素数的有界间隔"
  en: "Bounded gaps between consecutive primes"
summary:
  zh: "张益唐证明存在一个固定上界，使无穷多对相邻素数之间的距离小于这个界。"
  en: "Zhang proved that infinitely many pairs of consecutive primes are separated by less than a fixed constant."
people:
  - zh: 张益唐
    en: Yitang Zhang
aliases:
  zh: ["素数间隔","有界素数间距"]
  en: ["prime gaps"]
field: [mathematics]
subfield: [analytic_number_theory]
period:
  label: "2013–2014 CE"
  start_year: 2013
  end_year: 2014
region: [north_america]
type: [theorem]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.zhang.prime-gaps
    locator: "Annals of Mathematics 179, pp. 1121–1123, theorem 1"
    url: https://annals.math.princeton.edu/2014/179-3/p07
  - id: source.maynard.small-gaps
    locator: "Annals of Mathematics 181, pp. 383–413, abstract"
    url: https://annals.math.princeton.edu/2015/181-1/p07
tags: [analytic-number-theory]
---

# 相邻素数的有界间隔 / Bounded gaps between consecutive primes

## 历史问题 / Problem

素数越来越稀疏。把一把固定长度的尺子沿数轴一直往右移，还能无穷多次在尺子下同时看到至少两个素数吗？

Primes become sparse. Can a ruler of fixed length, moved arbitrarily far along the number line, cover at least two primes infinitely often?

## 原有瓶颈 / Bottleneck

即使某些间隔相对平均间隔越来越小，它们的实际长度也可能继续增长。还需要一个与素数大小无关的界。

A gap can shrink relative to the average gap while growing in absolute length. The required bound must be independent of the size of the primes.

## 关键变化 / Core move

张益唐沿用戈德斯顿、平茨和耶尔德勒姆的筛法，把注意力集中在没有大素因子的模数上。对这类模数，他得到更强的素数分布估计。

Building on the sieve of Goldston, Pintz and Yıldırım, Zhang focused on moduli without large prime factors. He obtained a stronger estimate for the distribution of primes over those moduli.

## 解决了什么 / Result

2013 年获接收的论文证明，相邻素数间隔小于七千万的情形会出现无穷多次。期刊于 2014 年刊出全文。

The paper accepted in 2013 proves that consecutive gaps below 70 million occur infinitely often. It appeared in print in 2014.

## 留下的问题 / Limits

这一结果没有指定反复出现的间隔值。要证明孪生素数猜想，必须把间隔锁定为 2。

The result does not specify which gap recurs. The twin prime conjecture would require the particular gap two.

## 后续路径 / Paths

梅纳德改造筛法后给出 600 的无条件上界，还能在有界长度内找到任意预先指定个数的素数。区间长度可以随这个数目改变。

Maynard’s refinement gave an unconditional bound of 600 and handled any prescribed number of primes in a bounded interval. Its length may depend on that number.

## 跨学科联系 / Transfer

同余条件决定哪些候选位置会被小素数排除，分析估计控制其余位置的总误差，两者一起使筛法得到严格的存在性结论。

Congruences identify positions excluded by small primes. Analytic estimates control accumulated errors elsewhere. Together they turn a sieve into an existence proof.
