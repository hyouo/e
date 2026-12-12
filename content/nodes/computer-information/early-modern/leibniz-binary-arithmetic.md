---
id: comp.early-modern.leibniz-binary-arithmetic
title:
  zh: "莱布尼茨的二进制算术"
  en: "Leibniz’s binary arithmetic"
summary:
  zh: "莱布尼茨用零和一列出整数，展示换用二进制后怎样进位、相乘和相除。"
  en: "Leibniz tabulated integers with two digits and showed how to carry, multiply and divide in base two."
people:
  - zh: 戈特弗里德·莱布尼茨
    en: Gottfried Wilhelm Leibniz
aliases:
  zh: ["二进位制"]
  en: ["binary notation"]
field: [computer_information, mathematics]
subfield: [number_systems]
period:
  label: "1703 CE"
  start_year: 1703
  end_year: 1703
region: [europe]
type: [representation]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.leibniz.arithmetique-binaire
    locator: "Mémoires de l’Académie royale des sciences, année 1703, pp. 85–87, especially p. 86"
    url: https://gheinz.de/news/leibniz/Leibniz_1703_Dualsystem.pdf#page=2
  - id: source.hannover.leibniz-calculators
    locator: "Permanent exhibition, opening inventory and description of the four-function calculating machine"
    url: https://www.uni-hannover.de/en/universitaet/profil/leibniz/leibnizausstellung/
tags: [number-systems]
---

# 莱布尼茨的二进制算术 / Leibniz’s binary arithmetic

## 历史问题 / Problem

只许写零和一，还能写出十三这样的数，并照样算出它的两倍吗？

Can two digits, zero and one, express a number like thirteen and let us calculate its double?

## 原有瓶颈 / Bottleneck

按十进制读，1101 是一千一百零一。少用几个数字并不会自动改变每一位的意义。

In decimal notation 1101 means one thousand one hundred and one. Restricting the digits alone leaves the place values unchanged.

## 关键变化 / Core move

莱布尼茨在法国科学院 1703 年卷的对照表中，让各位从右到左依次代表一、二、四、八。于是 1101 就是八加四加一。

In the Academy’s volume for 1703, Leibniz assigned the places from right to left the values one, two, four and eight. His 1101 therefore means eight plus four plus one.

## 解决了什么 / Result

两个一相加就要进位，写成 10。在 1101 右边添一个零，各位权值加倍，得到的 11010 就是二十六。

Adding one to one gives 10 after a carry. Appending a zero to 1101 doubles each place value, so 11010 stands for twenty-six.

## 留下的问题 / Limits

十三在十进制只占两位，在二进制要占四位。每位的选择少了，同一个数往往要写得更长。

Thirteen takes two decimal digits but four binary digits. Fewer possible values per place generally require a longer numeral.

## 后续路径 / Paths

若让机械部件各自表示两种状态，就能把这套算术交给机器。怎样保存各位和传递进位，还要另行设计。

Mechanical parts with two distinguishable states can represent these digits. Storing them and propagating carries require separate mechanisms.

## 跨学科联系 / Transfer

在算术里，两个符号靠位权表示大小。在开关电路里，同一对符号也能标记断与通，运算的含义随之改变。

Arithmetic uses place values to give the symbols magnitude. Switching theory can use the same symbols for open and closed contacts, with different rules for combining them.
