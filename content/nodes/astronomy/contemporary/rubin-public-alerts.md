---
id: astronomy.contemporary.rubin-public-alerts
title:
  zh: "鲁宾天文台开放实时天象警报流"
  en: "Rubin opens its public sky alert stream"
summary:
  zh: "2026 年 2 月，鲁宾天文台开始向全球科学界实时分发天空变化的观测记录，使其他望远镜可以及时选择跟踪目标。"
  en: "In February 2026 Rubin began distributing detections of changes in the sky in real time, allowing other observatories to select targets for follow-up."
people:
  - zh: "薇拉·鲁宾天文台团队"
    en: "Vera C. Rubin Observatory team"
aliases:
  zh: []
  en: ["LSST","Rubin alert stream","Vera C. Rubin Observatory"]
field: [astronomy, computer_information, engineering_technology]
subfield: [time_domain_astronomy]
period:
  label: "2026 CE"
  start_year: 2026
  end_year: 2026
region: [international]
type: [instrument, survey, method]
status: {content: draft, graph: visible}
phase: 1
certainty: {chronology: high, interpretation: medium}
language_status: {zh: draft, en: draft}
source_refs:
  - id: source.rubin.public-alerts
    locator: "Early Science alerts, public stream on 24 February 2026"
    url: https://rubinobservatory.org/for-scientists/data-products/recent-data-releases
tags: [time_domain_astronomy, difference_imaging, data_streams]
---

# 鲁宾天文台开放实时天象警报流 / Rubin opens its public sky alert stream

## 历史问题 / Problem

一场爆发可能在下一次整理星表之前已经消退。大范围巡天怎样把刚刚发生的变化及时交给其他望远镜？

An outburst may fade before a new catalog is ready. How can a wide-field survey tell other telescopes about changes while they are still observable?

## 原有瓶颈 / Bottleneck

新图像中绝大多数光源早已存在。研究者还要分辨亮度变化、移动天体和图像处理造成的假信号，逐张目检难以跟上观测速度。

Most sources in a new image were already present. Brightness changes, moving objects and image artefacts must be distinguished at a pace that outstrips visual inspection.

## 关键变化 / Core move

系统把新曝光与同一天区的模板配准后相减，把变化位置附近的模板、新图和差分图一起送到下游服务，供研究者筛选。

The system aligns each exposure with a reference image and subtracts it. Brokers distribute cutouts of the template, new image and difference around each detection for filtering.

## 解决了什么 / Result

据天文台记录，至 2026 年 2 月 24 日，实时警报已通过分发服务面向全球科学界开放。跟踪观测者可以在完整星表发布之前行动。

By 24 February 2026 the observatory reported that the alert stream was reaching the global scientific community through brokers. Observers could act before a full catalog release.

## 留下的问题 / Limits

同一天体可多次触发警报。一次亮度变化还不足以判定天体类别，模板覆盖范围也限制了可用天区。

One object can produce many alerts. A change in brightness rarely establishes a physical classification on its own, and template coverage limits which fields can be compared.

## 后续路径 / Paths

筛选出快速增亮的目标后，其他望远镜可以补测颜色和光谱，记录爆发初期随时间消失的特征。

After selecting rapidly rising sources, other telescopes can obtain colours and spectra while early features of an outburst are still visible.

## 跨学科联系 / Transfer

图像配准、差分和数据流处理共同决定一条观测能多快变成可供其他设备采取行动的消息。

Image registration, subtraction and stream processing together determine how soon an observation becomes an actionable notice to another instrument.
