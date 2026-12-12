---
id: math.ancient.egyptian-practical-geometry
title:
  zh: 古埃及实用几何
  en: Egyptian Practical Geometry
summary:
  zh: 中王国及其后传本中的程序文本，用逐步计算处理田地面积、建筑坡度和容积等测量问题。
  en: Middle Kingdom and later copies of procedure texts used step-by-step calculations for field areas, architectural slopes, and volumes.
people: []
aliases:
  zh:
    - 埃及程序几何
    - 埃及测量计算
  en:
    - Egyptian geometrical procedures
    - Egyptian mensuration
field:
  - mathematics
subfield:
  - geometry
  - mensuration
period:
  label: c. 2000–1550 BCE (extant procedure-text corpus)
  start_year: -2000
  end_year: -1550
region:
  - ancient_egypt
type:
  - procedure_text
  - measurement_practice
  - scribal_training
status:
  content: source_checked
  graph: visible
phase: 1
certainty:
  chronology: medium
  interpretation: medium
language_status:
  zh: draft
  en: draft
source_refs:
  - id: source.imhausen.mathematics-ancient-egypt
    locator: "Ch. 9, pp. 63–83, Ch. 11, pp. 112–124"
    url: https://academic.oup.com/princeton-scholarship-online/book/30686
  - id: source.ahmes.rhind-50
    locator: "Problems 41–42 and 50, cylindrical granaries and circular field, §23.2.1"
    url: https://maa.org/wp-content/uploads/2024/10/NTE77.pdf#page=199
related_nodes:
  - math.ancient.counting-tallying
  - math.ancient.measurement-surveying
  - math.ancient.euclid-elements
tags:
  - egypt
  - geometry
  - mensuration
  - procedure-text
---

# 古埃及实用几何 / Egyptian Practical Geometry

## 历史问题 / Problem

《莱因德数学纸草书》第 50 题给出一块圆田，直径为 9。知道横跨田地的距离，怎样求出田地的面积？

Problem 50 of the Rhind Mathematical Papyrus gives a circular field of diameter nine. How can a distance across the field yield its area?

## 原有瓶颈 / Bottleneck

矩形可以用长乘宽。圆田的宽度随测量位置改变，找不到一个能原样套用这条规则的固定宽度。

Length times width works for a rectangle. The width of a circle varies with the position of the cut, so there is no fixed width to use directly.

## 关键变化 / Core move

书吏先从直径 9 中减去它的九分之一，余下 8，再把 8 乘以自身。求圆面积就转成了一次熟悉的正方形面积计算。

The scribe subtracted one ninth of nine, leaving eight, then multiplied eight by itself. Finding the area of the circle became a familiar calculation for a square.

## 解决了什么 / Result

算例给出面积 64。每个中间数都有来处，读者能照着做，也能查出哪一步算错了。

The procedure gives an area of 64. Each intermediate number can be reconstructed, allowing a reader to locate a computational error.

## 留下的问题 / Limits

按今天的记法，直径为 9 的圆面积约为 63.62。纸草书留下了近似算法，选取九分之一的理由仍不清楚。

In modern notation the area is about 63.62. The papyrus preserves an approximation but leaves open why the scribe chose one ninth.

## 后续路径 / Paths

第 41、42 题把同一算法用在圆柱形粮仓上。先算底面积，再结合高度求容积。

Problems 41 and 42 apply the same procedure to cylindrical granaries. The base area and height together give an estimate of volume.

## 跨学科联系 / Transfer

测地与仓储计算共享这项面积算法。若要进一步讨论埃及与希腊的联系，圆面积这个共同题目只提供了比较的起点。

Surveying and storage calculations share this area procedure. The common problem of circle area also offers a starting point for comparing Egyptian and Greek texts.
