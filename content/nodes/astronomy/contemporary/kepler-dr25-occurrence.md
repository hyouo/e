---
id: astronomy.contemporary.kepler-dr25-occurrence
title:
  zh: "开普勒凌星普查与行星出现率"
  en: "Kepler’s transit census and planet occurrence"
summary:
  zh: "开普勒团队让模拟凌星和噪声通过同一套筛选程序，测出行星目录漏掉或误收信号的概率。"
  en: "Simulated transits and noise passed through Kepler’s automated vetting system, exposing how its planet catalog could miss or misclassify signals."
people:
  - zh: "苏珊·汤普森"
    en: "Susan E. Thompson"
  - zh: "开普勒任务团队"
    en: "Kepler mission team"
aliases:
  zh: []
  en: ["Kepler DR25","Robovetter"]
field: [astronomy, computer_information]
subfield: [exoplanets]
period:
  label: "2017–2018 CE"
  start_year: 2017
  end_year: 2018
region: [international]
type: [survey, measurement]
status: {content: draft, graph: visible}
phase: 1
certainty: {chronology: high, interpretation: medium}
language_status: {zh: draft, en: draft}
source_refs:
  - id: source.thompson.kepler-dr25
    locator: "Abstract, Q1–Q17 candidate counts and Robovetter tests"
    url: https://arxiv.org/abs/1710.06758
tags: [exoplanets, transit_photometry, selection_effects]
---

# 开普勒凌星普查与行星出现率 / Kepler’s transit census and planet occurrence

## 历史问题 / Problem

在与太阳相似的恒星周围，哪些大小和周期的行星常见？要从凌星次数推算出现率，得先知道望远镜看漏了多少。

How common are planets of a given size and period around Sun-like stars? Turning a count of transits into an occurrence rate requires an estimate of missed planets.

## 原有瓶颈 / Bottleneck

小行星遮住的恒星光很少。长周期行星在四年观测中只绕行几次，仪器噪声也可能留下相似的凹口。

Small planets block little starlight. A long-period planet might cross its star only a few times in four years, and instrumental noise can leave similar dips.

## 关键变化 / Core move

团队用自动程序 Robovetter 筛选第 25 版数据中的信号，再让它判断含已知模拟凌星和经打乱的光变曲线，分别估计漏判和误判。

The team ran Robovetter on Data Release 25 and tested its decisions on artificial transits and scrambled light curves to estimate losses and false alarms separately.

## 解决了什么 / Result

目录列出 4,034 个行星候选。对绕 F、G、K 型矮星运行、周期在 200 至 500 天的低信噪比候选，研究给出的可靠性仅约一半。

The catalog contained 4,034 candidates. For weak signals with periods of 200 to 500 days around F, G and K dwarfs, the authors estimated catalog reliability at only about one half.

## 留下的问题 / Limits

可靠性描述入选信号受噪声污染的程度。要推算真实行星数，还需处理未发生凌星的轨道方向、探测效率和天体物理假阳性。

Reliability measures noise contamination among accepted signals. Population estimates also need transit geometry, detection efficiency and astrophysical false positives.

## 后续路径 / Paths

不同研究者可以在同一目录上改动恒星样本、半径范围和周期范围，比较这些选择对行星出现率的影响。

Researchers could vary stellar samples and radius and period ranges within the same catalog and compare their effects on inferred occurrence rates.

## 跨学科联系 / Transfer

这里用已知输入检验整个测量过程。统计学中的抽样偏差因而能具体追到观测和分类的不同环节。

Testing the measurement chain with known inputs made statistical selection bias traceable to separate stages of observation and classification.
