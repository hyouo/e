---
id: comp.contemporary.hamming-code
title:
  zh: "汉明码与单错纠正"
  en: "Hamming codes and single-error correction"
summary:
  zh: "汉明让每个位置参加不同组合的奇偶校验，机器据此可以找到并改正一个翻转的比特。"
  en: "Hamming assigned a distinct combination of parity checks to each position so a machine could locate and correct a single flipped bit."
people:
  - zh: 理查德·汉明
    en: Richard Hamming
aliases:
  zh: ["海明码"]
  en: ["Hamming (7,4) code"]
field: [computer_information, mathematics]
subfield: [coding_theory]
period:
  label: "1950 CE"
  start_year: 1950
  end_year: 1950
region: [north_america]
type: [method]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.hamming.error-correcting-codes
    locator: "Bell System Technical Journal 29(2), pp. 147–160, Tables I–II and the seven-position example"
    url: https://doi.org/10.1002/j.1538-7305.1950.tb00463.x
  - id: source.shannon.mathematical-theory-communication-1948
    locator: "Bell System Technical Journal 27, Part II, Theorem 11 and the seven-symbol example credited to R. Hamming"
    url: https://doi.org/10.1002/j.1538-7305.1948.tb01338.x
tags: [coding-theory]
---

# 汉明码与单错纠正 / Hamming codes and single-error correction

## 历史问题 / Problem

机器在长时间计算中抄错了一位，能不能自己找到这一位，把它改回来再继续？

Could a machine find and reverse a bit copied incorrectly during a long calculation and then continue?

## 原有瓶颈 / Bottleneck

给一组数据加一位奇偶校验，能发现单个比特翻转。可是不管翻转的是哪一位，报警信号都一样。

One parity check detects a single flip. The alarm looks the same whichever bit flipped.

## 关键变化 / Core move

汉明把四位数据和三位校验排成七位。三组校验分别覆盖位置 1、3、5、7，位置 2、3、6、7，以及位置 4、5、6、7。

Hamming arranged four data bits and three check bits in seven positions. The checks cover positions 1, 3, 5, 7 and 2, 3, 6, 7 and 4, 5, 6, 7 respectively.

## 解决了什么 / Result

假设至多出错一位。如果第一组和第三组报警，第二组正常，只有第 5 位符合这个模式。把它翻转就恢复了原来的码字。

Assume at most one error. If the first and third checks fail and the second passes, only position 5 fits. Flipping that bit restores the original codeword.

## 留下的问题 / Limits

如果第 1 位和第 4 位同时翻转，也会得到这个模式。此时改动第 5 位反而多错一位。

Flipping bits 1 and 4 together produces the same pattern. Changing bit 5 in that case adds a third error.

## 后续路径 / Paths

再加一位总奇偶校验，就能在至多两位出错时区分单错和双错。机器可以改正前者，对后者发出警报。

An extra overall parity check distinguishes single from double errors when at most two bits flip. The machine can correct the former and flag the latter.

## 跨学科联系 / Transfer

通信理论和计算机设计在这里共享同一个问题。用七个位置传四位有效数据，换来一次定位错误的机会。

Communication theory and computer design share a trade-off. Seven positions carry four data bits in exchange for the ability to locate a single error.
