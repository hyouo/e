---
id: edge.astronomy.contemporary.kepler-dr25-occurrence__astronomy.contemporary.webb-wasp-39b-carbon-dioxide
from: astronomy.contemporary.kepler-dr25-occurrence
to: astronomy.contemporary.webb-wasp-39b-carbon-dioxide
direction: bidirectional
period_relation: near
relation_family: [measurement_practice]
relation_mode: shared_representation
certainty: medium
phase: 1
status: {content: draft, graph: visible}
language_status: {zh: draft, en: draft}
source_refs:
  - id: source.thompson.kepler-dr25
    locator: "Abstract, Q1–Q17 candidate counts and Robovetter tests"
    url: https://arxiv.org/abs/1710.06758
  - id: source.jwst-ers.wasp-39b-co2
    locator: "Abstract and transmission spectrum, 3.0–5.5 μm"
    url: https://www.nature.com/articles/s41586-022-05269-w
---

# 同一条凌星曲线，两种问题 / Two questions for a transit light curve

## 1. Relationship Summary / 关系概括

开普勒和韦布都测量恒星被行星遮挡时的亮度变化，一方统计候选行星，另一方研究大气成分。

Kepler used stellar dimming to count candidate planets. Webb measured how that dimming varied across the spectrum to identify atmospheric molecules.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

行星挡住的光占恒星总光的比例是两项测量的共同量。

Both measurements concern the fraction of starlight blocked by the planet.

## 3. Historical Mechanism / 历史机制

开普勒用多年测光寻找周期信号，韦布对凌星时间已知的行星进行分光观测。

Kepler searched years of photometry for periodic signals. Webb obtained spectra during a transit with known timing.

## 4. Conceptual Transfer / 概念迁移

凌星深度既能帮助判断天体相对大小，也能随大气吸收而改变。

Transit depth carries information about relative size and can vary with atmospheric absorption.

## 5. Methodological Transfer / 方法论迁移

把总亮度曲线按波长拆开，便能比较各波段的遮光比例。

Splitting a light curve into wavelength bins reveals changes in the occulted fraction across the spectrum.

## 6. Limits of This Relation / 这条关系的限制

这里只比较观测量。WASP-39b 的发现不归于开普勒巡天。

This comparison concerns the observable. It does not attribute the discovery of WASP-39b to Kepler.

## 7. Claims and Evidence / 论断与证据

汤普森等人列出候选信号的筛选检验，韦布团队给出逐波长的遮光测量。

Thompson et al. document candidate vetting. The Webb team reports wavelength-dependent transit depths.

## 8. Sources / 参考来源

- `source.thompson.kepler-dr25`
- `source.jwst-ers.wasp-39b-co2`
