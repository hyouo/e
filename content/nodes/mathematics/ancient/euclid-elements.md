---
id: math.ancient.euclid-elements
title:
  zh: 欧几里得《几何原本》
  en: Euclid's Elements
summary:
  zh: 《几何原本》把几何、比例和数论组织成可连续引用的演绎体系。
  en: The Elements organized geometry, proportion, and number theory into a reusable deductive system.
people:
  - zh: 欧几里得
    en: Euclid
aliases:
  zh:
    - 几何原本
  en:
    - Elements
field:
  - mathematics
subfield:
  - geometry
period:
  label: c. 300 BCE
  start_year: -330
  end_year: -270
region:
  - ancient_greece
type:
  - text
  - deductive_system
  - formalization
status:
  content: draft
  graph: visible
phase: 1
certainty:
  chronology: medium
  interpretation: medium
language_status:
  zh: draft
  en: draft
source_refs:
  - id: source.euclid.heath-elements
    locator: "Book I, postulates and propositions 1–3, 46–47, Book V, definition 5, Book XII, proposition 2"
    url: https://mathcs.clarku.edu/~djoyce/elements/bookI/propI1.html
  - id: source.lindberg.beginnings-western-science
    locator: "Ch. 5, Greek Mathematics, pp. 83–86"
  - id: source.boyer.history-mathematics
    locator: "Ch. 5, Euclid of Alexandria, pp. 90–108"
  - id: source.guicciardini.analysis-synthesis-newton
    locator: "Ch. 9, pp. 308–328, opening discussion of synthesis"
    url: https://doi.org/10.1017/CCOL0521651778.010
  - id: source.archimedes.quadrature
    locator: "Preface, discussion of the ratio of circles"
    url: https://mathshistory.st-andrews.ac.uk/Extras/Archimedes_parabola/
related_nodes:
  - math.ancient.greek-deductive-proof
  - math.ancient.pythagorean-mathematical-worldview
  - math.ancient.archimedean-mathematics-mechanics
  - math.ancient.apollonius-conic-sections
  - physics.early-modern.newton-principia
tags:
  - proof
  - geometry
  - mathematical-formalization
---

# 欧几里得《几何原本》 / Euclid's Elements

## 历史问题 / Problem

要从指定的一点画出一条与已知线段等长的线段，可以直接把长度搬过去吗？《几何原本》第一卷把这件看似平常的事单独列成命题 2。

Can a given length simply be carried over to a new point? Book I of the Elements makes this apparently routine operation a problem in its own right, proposition 2.

## 原有瓶颈 / Bottleneck

画图者手上做得到的动作，读者未必同意把它当作论证的起点。若每道题都另加一种操作，后面的证明就很难追溯。

An operation easy to perform by hand might lack an agreed justification. If each problem introduced a fresh operation, later proofs would be hard to trace.

## 关键变化 / Core move

第一卷列出公设与共同概念。命题 1 用两个圆作等边三角形，命题 2 借助这个三角形和两个圆，把已知长度安放到给定的点上。

Book I states postulates and common notions. Proposition 1 uses two circles to construct an equilateral triangle. Proposition 2 uses that triangle and two more circles to place a given length at a specified point.

## 解决了什么 / Result

到了命题 3，要从长线段上截取与短线段相等的一段，便可以调用命题 2。前一道题的答案成了下一道题有根据可用的操作。

Proposition 3 invokes proposition 2 to cut a length equal to the shorter of two segments from the longer. One problem’s solution has become a justified operation for the next.

## 留下的问题 / Limits

命题 1 直接取了两圆的交点。图上看得见这个点，列出的公设却没有明确保证它存在。沿着证明回查，也会发现这样的隐含前提。

Proposition 1 takes an intersection of two circles. The point is visible in the diagram, but the stated postulates do not explicitly guarantee its existence. Tracing a proof can also uncover tacit premises.

## 后续路径 / Paths

第十二卷命题 2 通过内接多边形比较圆面积。阿基米德后来在《抛物线求积》序中举出这一结果，说明自己采用的论证依据已有先例。

Book XII, proposition 2 compares circle areas through inscribed polygons. In the preface to Quadrature of the Parabola, Archimedes cites that result as a precedent for the reasoning he uses.

## 跨学科联系 / Transfer

牛顿在《原理》中也让后面的命题依赖先前建立的结果。几何论证的次序可以沿用，力学还要给出运动定律，并把推论同观测相比较。

Newton also made later propositions depend on earlier results in the Principia. Mechanics drew on this order of demonstration while adding laws of motion and comparisons with observations.
