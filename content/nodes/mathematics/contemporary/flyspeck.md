---
id: math.contemporary.flyspeck
title:
  zh: "开普勒猜想的形式化证明"
  en: "Flyspeck and the formal proof of the Kepler conjecture"
summary:
  zh: "Flyspeck 团队用两个证明助手复核三维等球堆积的密度上界，2014 年完成形式化工作。"
  en: "The Flyspeck team completed a formal verification of the density bound for equal sphere packings in three dimensions in 2014."
people:
  - zh: 托马斯·黑尔斯
    en: Thomas Hales
  - zh: 约翰·哈里森
    en: John Harrison
  - zh: 托比亚斯·尼普科夫
    en: Tobias Nipkow
aliases:
  zh: ["开普勒猜想","球堆积"]
  en: ["Flyspeck","Kepler conjecture"]
field: [mathematics, computer_information]
subfield: [formal_verification]
period:
  label: "2014 CE"
  start_year: 2014
  end_year: 2014
region: [global]
type: [formal_verification]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.hales.flyspeck
    locator: "Forum of Mathematics, Pi 5, e2, abstract and §§2–5"
    url: https://doi.org/10.1017/fmp.2017.1
  - id: source.imu.viazovska
    locator: "2022 Fields Medal citation, sphere packing and Fourier interpolation"
    url: https://www.mathunion.org/fileadmin/IMU/Prizes/Fields/2022/IMU_Fields22_Viazovska_citation.pdf
tags: [formal-verification]
---

# 开普勒猜想的形式化证明 / Flyspeck and the formal proof of the Kepler conjecture

## 历史问题 / Problem

把一样大小的球放满三维空间，能否比水果摊上逐层错开放置的紧密排列占据更多空间？

Can equal balls fill a larger fraction of three-dimensional space than a close packing built by stacking offset layers?

## 原有瓶颈 / Bottleneck

黑尔斯的证明要排除大量局部排列，还要检查近千个非线性不等式。仅凭程序输出，很难逐项核对计算时采用的假设与数学论证所需的条件是否一致。

Hales’s proof excluded many local arrangements and relied on nearly a thousand nonlinear inequalities. Numerical output alone made it hard to check how each decision met the needs of the argument.

## 关键变化 / Core move

Flyspeck 团队把几何陈述写进 HOL Light，用 Isabelle 核查一类平面图的枚举，并把不等式的界和线性规划论证纳入形式化检验。

The team expressed the geometry in HOL Light, used Isabelle to verify an enumeration of planar graphs, and formalized the inequality bounds and linear programming arguments.

## 解决了什么 / Result

团队于 2014 年 8 月完成检验。三维等球的堆积密度至多约为 74.05%，面心立方堆积达到这个上界。

The verification was completed in August 2014. The density of equal balls in three dimensions cannot exceed roughly 74.05 percent, attained by the face-centered cubic packing.

## 留下的问题 / Limits

形式化检验针对写下来的数学命题。读者仍需检查这些定义如何表达无限空间中的堆积和密度，以及两个系统各自证明了什么。

Verification applies to the formal statements. Readers must still relate the definitions of packing and density to infinite space and understand the division of work between the two systems.

## 后续路径 / Paths

公开的证明文件让读者可以分别研究图枚举、实数不等式和几何推理，还能检查这些部分在什么假设下接合。

The public files let readers study graph enumeration, real inequalities and geometry separately and inspect the assumptions that connect the parts.

## 跨学科联系 / Transfer

离散几何给出局部限制，数值分析给出严格的误差界，计算机科学提供检查每步推理的逻辑系统。

Discrete geometry provides local constraints, numerical analysis supplies rigorous error bounds, and computer science contributes logical systems for checking the deductions.
