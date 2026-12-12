---
id: earth.contemporary.satellite-ocean-energy-imbalance
title:
  zh: "用海洋储热与卫星辐射观测核对地球吸热速率"
  en: "Checking Earth’s Heating Rate against Ocean and Satellite Data"
summary:
  zh: "勒布等人比较了卫星测得的辐射收支和以海洋为主的储热变化，两者都显示 2005 年中至 2019 年中地球净吸热速率上升。"
  en: "Loeb and colleagues found rising rates of heat uptake from mid-2005 to mid-2019 in both satellite radiation data and a heat inventory dominated by the ocean."
people:
  - zh: 诺曼·勒布
    en: Norman G. Loeb
aliases:
  zh: ["地球能量失衡","海洋热含量"]
  en: ["CERES","Earth’s energy imbalance","ocean heat content"]
field: [earth_environment, physics]
subfield: [oceanography, radiation-budget]
period:
  label: "2021 CE"
  start_year: 2021
  end_year: 2021
region: [global]
type: [measurement_method, data_synthesis]
status: { content: draft, graph: visible }
phase: 1
certainty: { chronology: high, interpretation: medium }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.earth.loeb-satellite-ocean-heat
    locator: "Geophysical Research Letters 48, e2021GL093047, abstract and §§2.1–2.2"
    url: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2021GL093047
  - id: source.earth.wmo-ocean-heat-imbalance
    locator: "WMO Bulletin, 6 November 2026, section on measuring ocean heat"
    url: https://wmo.int/resources/wmo-bulletin/vol-75-2/ocean-heat-reveals-earths-energy-imbalance
  - id: source.earth.wmo-global-climate-2025
    locator: "Publication of 23 March 2026, introduction"
    url: https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025
related_nodes:
  - earth.contemporary.argo-ocean-floats
  - earth.contemporary.wmo-energy-imbalance-indicator
tags: [oceanography, radiation-budget]
---

# 用海洋储热与卫星辐射观测核对地球吸热速率 / Checking Earth’s Heating Rate against Ocean and Satellite Data

## 历史问题 / Problem

地球每秒留下多少来自太阳的能量？这个速率的变化能否在海水升温中找到独立证据？

How much incoming energy does Earth retain each second? Can a change in that rate also be detected in ocean warming?

## 原有瓶颈 / Bottleneck

地球吸收的太阳辐射与向外发出的热辐射都很大，差值却很小。卫星能稳定跟踪变化，绝对定标的误差却足以淹没这个差值。

Absorbed sunlight and emitted thermal radiation are both large compared with their difference. Satellites track changes precisely, yet absolute calibration errors can obscure the imbalance.

## 关键变化 / Core move

研究组用 Argo 剖面求出海面到两千米深处的储热变化，再计入深海、陆地、冰和大气。把储热变化率换算为每平方米的瓦数后，就能与 CERES 卫星辐射序列比较。

The team combined Argo estimates for the upper 2,000 metres with contributions from the deeper ocean, land, ice and atmosphere. Expressing the rate in watts per square metre allowed comparison with CERES radiation measurements.

## 解决了什么 / Result

2021 年的论文报告，从 2005 年中到 2019 年中，两种方法估计的上升趋势在统计上无法区分，约为每十年每平方米增加 0.50 ± 0.47 瓦，区间为第 5 至第 95 百分位。

The 2021 paper reported statistically indistinguishable upward trends from mid-2005 to mid-2019, about 0.50 ± 0.47 watts per square metre per decade, with a 5th-to-95th-percentile interval.

## 留下的问题 / Limits

研究组给卫星序列加上常数，使长期均值与原位估计一致。两条序列的趋势能独立比较，均值却已经对齐。

A constant offset brought the satellite mean into line with the in situ estimate. The trends can be compared independently, while the means were aligned by construction.

## 后续路径 / Paths

延长两条记录，可以检验这段时期的加速是否持续。世界气象组织后来把地球能量失衡纳入年度气候指标。

Longer records can test whether the increase persists. The World Meteorological Organization later adopted energy imbalance as an annual climate indicator.

## 跨学科联系 / Transfer

辐射物理描述穿过大气顶的能量通量，海洋学估算留在水体中的热量。能量守恒把这两个观测问题联系起来。

Radiation physics measures energy crossing the top of the atmosphere. Oceanography estimates heat retained by the water. Conservation of energy connects the two measurements.
