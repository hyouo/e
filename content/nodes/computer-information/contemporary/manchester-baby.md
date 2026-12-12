---
id: comp.contemporary.manchester-baby
title:
  zh: "曼彻斯特小型实验机"
  en: "The Manchester Baby"
summary:
  zh: "1948 年 6 月 21 日，曼彻斯特的实验机从阴极射线管存储器中读出指令，成功运行求因数程序。"
  en: "On 21 June 1948 the Manchester Baby successfully ran a factor-finding program held in cathode-ray tube memory."
people:
  - zh: 弗雷德里克·威廉斯
    en: Frederic Williams
  - zh: 汤姆·基尔本
    en: Tom Kilburn
  - zh: 杰夫·图蒂尔
    en: Geoff Toothill
aliases:
  zh: ["曼彻斯特婴儿机"]
  en: ["Small-Scale Experimental Machine","SSEM"]
field: [computer_information, engineering_technology]
subfield: [computer_architecture]
period:
  label: "1948 CE"
  start_year: 1948
  end_year: 1948
region: [europe]
type: [instrument]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.chm.manchester-baby
    locator: "1948, Manchester Small-Scale Experimental Machine (SSEM), entry on Williams tube memory and the first program"
    url: https://www.computerhistory.org/timeline/computers/
tags: [computer-architecture]
---

# 曼彻斯特小型实验机 / The Manchester Baby

## 历史问题 / Problem

一台计算机能否在运行中从自己的电子存储器里一条接一条地取出指令？

Could a computer fetch successive instructions from its own electronic memory while it ran?

## 原有瓶颈 / Bottleneck

让阴极射线管短暂保存一排数字是一回事。机器还要反复找到指定位置，读出内容，更新中间结果，并让程序继续运行。

A cathode-ray tube could hold a pattern of digits briefly. A running machine had to revisit particular locations, read their contents and update intermediate results without losing its program.

## 关键变化 / Core move

威廉斯、基尔本和图蒂尔围绕这种存储器搭了一台小机器。程序和计算用的数都写进管内，控制器按地址取指。

Williams, Kilburn and Toothill built a small computer around the tube. It held both instructions and numbers, and the control unit fetched instructions by address.

## 解决了什么 / Result

基尔本编写的 17 条指令找出了一个整数的最大真因数。循环执行让存储器经历了比静态读写更严格的测试。

Kilburn’s seventeen instructions found the largest proper factor of an integer. Executing a loop tested the store under conditions more demanding than a static readout.

## 留下的问题 / Limits

这次成功检验了取指与读写能否配合。要供研究者日常使用，机器还需要更大的容量和更方便的程序输入方式。

The run tested whether instruction fetches and data access could coexist. Routine scientific use called for more capacity and easier ways to enter programs.

## 后续路径 / Paths

从这台实验机到后来的曼彻斯特计算机，设计者可以继续追问程序有多长、数据放在哪里，以及怎样装入下一项任务。

The later Manchester computers faced practical questions about program length, data layout and loading the next job.

## 跨学科联系 / Transfer

电子学要解释管面电荷能保持多久，算术程序则提供了一个有确定答案的实验来检验整台机器。

Electronics determined how long a charge pattern could survive. An arithmetic problem with a known answer tested the whole machine.
