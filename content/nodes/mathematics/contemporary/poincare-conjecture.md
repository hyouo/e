---
id: math.contemporary.poincare-conjecture
title:
  zh: "里奇流与庞加莱猜想"
  en: "Ricci flow and the Poincaré conjecture"
summary:
  zh: "佩雷尔曼控制了里奇流出现奇点时的局部几何，使汉密尔顿用曲率演化研究三维流形的方案得以完成。"
  en: "Perelman controlled local geometry near singularities in Ricci flow, completing Hamilton’s program for studying three-manifolds through curvature evolution."
people:
  - zh: 格里戈里·佩雷尔曼
    en: Grigori Perelman
  - zh: 理查德·汉密尔顿
    en: Richard Hamilton
  - zh: 亨利·庞加莱
    en: Henri Poincaré
aliases:
  zh: ["庞加莱猜想","里奇流"]
  en: ["Poincare conjecture"]
field: [mathematics]
subfield: [geometric_topology]
period:
  label: "2002–2003 CE"
  start_year: 2002
  end_year: 2003
region: [europe, north_america]
type: [theorem]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.perelman.ricci-surgery
    locator: "arXiv:math/0303109, introduction, §§4.4 and 5–6.1"
    url: https://arxiv.org/abs/math/0303109
  - id: source.clay.poincare
    locator: "Solution overview, articles by Perelman and 18 March 2010 announcement"
    url: https://www.claymath.org/millennium/poincare-conjecture/
tags: [geometric-topology]
---

# 里奇流与庞加莱猜想 / Ricci flow and the Poincaré conjecture

## 历史问题 / Problem

在一个闭的、连通的三维流形中，若每条闭合曲线都能连续收缩到一点，这个空间是否一定和三维球面同胚？

If every loop in a closed, connected three-manifold can contract to a point, must the space be homeomorphic to the three-sphere?

## 原有瓶颈 / Bottleneck

汉密尔顿的里奇流让度量按曲率演化。某些区域会越变越细，曲率在有限时间内变得无界，光滑演化便无法直接继续。

Hamilton’s Ricci flow evolves a metric according to its curvature. A region can narrow until curvature becomes unbounded in finite time, halting the smooth evolution.

## 关键变化 / Core move

佩雷尔曼控制高曲率区域的形状，在适当尺度识别细颈，沿颈部切开、封口，再让其余部分继续演化。这一操作称为手术。

Perelman controlled the shapes of high-curvature regions. Identifying necks at suitable scales allowed them to be cut and capped so the remaining pieces could continue evolving. This operation is called surgery.

## 解决了什么 / Result

在庞加莱猜想要求的情形中，带手术的流会在有限时间内消亡。追踪切开和消亡时各部分的拓扑，可以判定原流形同胚于三维球面。

In the case covered by the Poincaré conjecture, the flow with surgery becomes extinct in finite time. Tracking the topology of the pieces through surgery and extinction identifies the original manifold as a three-sphere.

## 留下的问题 / Limits

一般三维流形上的流未必在有限时间内消亡。要说明这些流形的几何分解，还需要研究长时间演化。

Flow on a general three-manifold need not become extinct in finite time. Understanding its geometric decomposition also requires long-time analysis.

## 后续路径 / Paths

这组工作还解决了瑟斯顿的几何化猜想。庞加莱问题对应其中一种特殊的拓扑情形。

The work also resolved Thurston’s geometrization conjecture. The Poincaré problem corresponds to a special topological case.

## 跨学科联系 / Transfer

最初的问题只涉及连续变形。引入黎曼度量后，可以先用偏微分方程研究曲率，再把结论译回拓扑语言。

The question began with continuous deformation. A Riemannian metric allowed partial differential equations to track curvature before the conclusion was translated back into topology.
