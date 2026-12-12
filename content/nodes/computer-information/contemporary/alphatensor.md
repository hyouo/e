---
id: comp.contemporary.alphatensor
title:
  zh: "AlphaTensor 搜索矩阵乘法算法"
  en: "AlphaTensor searches for matrix multiplication algorithms"
summary:
  zh: "AlphaTensor 在二元域上找到一种算法，只用 47 次标量乘法就能将两个四阶方阵相乘。"
  en: "AlphaTensor found a way to multiply two 4 × 4 matrices over the field of two elements using 47 scalar multiplications."
people:
  - zh: 阿尔侯赛因·法乌齐
    en: Alhussein Fawzi
aliases:
  zh: ["张量分解游戏"]
  en: ["TensorGame"]
field: [computer_information, mathematics]
subfield: [artificial_intelligence]
period:
  label: "2022 CE"
  start_year: 2022
  end_year: 2022
region: [europe]
type: [algorithm]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.fawzi.alphatensor
    locator: "Nature 610, pp. 47–53, TensorGame formulation and Extended Data Fig. 1"
    url: https://www.nature.com/articles/s41586-022-05172-4
tags: [artificial-intelligence]
---

# AlphaTensor 搜索矩阵乘法算法 / AlphaTensor searches for matrix multiplication algorithms

## 历史问题 / Problem

两个矩阵相乘时，不同的输出项能否共用一批精心挑选的中间乘积？

Can entries of a matrix product share a carefully chosen set of intermediate products?

## 原有瓶颈 / Bottleneck

即使只有两个四阶方阵，可以先相加再相乘的组合也极多。试算几组数字又无法保证一个候选公式对所有输入都成立。

Even for two 4 × 4 matrices there are many ways to combine entries before multiplying. A few numerical trials cannot certify a formula for every input.

## 关键变化 / Core move

团队用一个张量记录矩阵乘法的全部系数。在名为 TensorGame 的游戏中，每走一步就减去一个秩一张量，相当于选取一次乘法及其结果的分配方式。

The team recorded the coefficients of matrix multiplication in a tensor. Each move in TensorGame subtracts one rank-one tensor, choosing a product and determining where its result contributes.

## 解决了什么 / Result

余量归零就得到可逐项核对的恒等式。对模二运算的四阶方阵，AlphaTensor 找到 47 步的分解，比套用两层施特拉森算法少两次乘法。

A zero residual gives an identity that can be checked coefficient by coefficient. For 4 × 4 matrices modulo two, AlphaTensor used 47 products, two fewer than two levels of Strassen’s algorithm.

## 留下的问题 / Limits

模二时一加一等于零。依赖这条规则的公式不能直接照搬到实数上，乘法次数也不能单独决定运行时间。

One plus one is zero modulo two. Formulas relying on that rule need not work over the reals, and multiplication count alone does not determine running time.

## 后续路径 / Paths

论文还把指定硬件上的运行时间作为搜索目标，让不同算法在同一台设备上接受计时。

The researchers also optimized for running time on specific hardware by timing candidate algorithms on the same device.

## 跨学科联系 / Transfer

强化学习从大量可能的步骤中挑选值得尝试的组合，线性代数则提供了独立验证答案的办法。

Reinforcement learning selects promising moves from many possibilities. Linear algebra supplies an independent way to verify the result.
