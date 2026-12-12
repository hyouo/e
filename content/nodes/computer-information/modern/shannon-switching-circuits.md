---
id: comp.modern.shannon-switching-circuits
title:
  zh: "香农的继电器电路代数"
  en: "Shannon’s algebra of relay circuits"
summary:
  zh: "香农用布尔代数描述触点的通断，把满足同一条件的不同接线方案写成可化简的表达式。"
  en: "Shannon represented relay contacts algebraically, allowing engineers to simplify and compare circuits with the same switching behavior."
people:
  - zh: 克劳德·香农
    en: Claude Shannon
aliases:
  zh: ["开关代数"]
  en: ["switching algebra"]
field: [computer_information, mathematics, engineering_technology]
subfield: [switching_theory]
period:
  label: "1938 CE"
  start_year: 1938
  end_year: 1938
region: [north_america]
type: [method]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.shannon.relay-switching
    locator: "Electrical Engineering 57(12), pp. 713–715, definitions of hindrance and series and parallel connections"
    url: https://doi.org/10.1109/EE.1938.6431064
tags: [switching-theory]
---

# 香农的继电器电路代数 / Shannon’s algebra of relay circuits

## 历史问题 / Problem

要让两个开关至少有一个闭合时灯才亮，怎样把这句话变成接线图？条件再多些，还能看出哪些触点可以省掉吗？

How should a lamp be wired to light up when at least one of two switches is closed? With more conditions, which contacts can be removed?

## 原有瓶颈 / Bottleneck

两张接线图即使外形不同，也可能对每一种开关状态给出同样的结果。逐项追踪电流路径很难发现这种等价性。

Different diagrams may give the same result for every switch setting. Tracing current paths one at a time can obscure that equivalence.

## 关键变化 / Core move

香农以 1 表示断路、0 表示通路。串联时任一处断开便不通，并联时所有支路都断开才不通。两种接法都能写成逻辑式。

Shannon used 1 for an open circuit and 0 for a closed one. A series path fails if any contact opens. Parallel paths fail only if all are open. Both conditions have logical expressions.

## 解决了什么 / Result

工程师可以先化简表达式，再把它译回电路。若两条并联支路完全受同一开关信号控制，保留一条就能维持同样的通断关系。

Engineers could simplify an expression and translate it back into a circuit. Two parallel branches controlled identically can be reduced to one for the same switching behavior.

## 留下的问题 / Limits

通断条件相同，实际电路的动作时间、载流能力和故障表现仍可能不同。

Circuits with identical switching conditions can differ in timing, current capacity and behavior under faults.

## 后续路径 / Paths

给定一张电路图可以求它实现的函数。反过来给定函数，也能构造电路并比较触点数。

One can derive a function from a circuit or work backwards from a function to compare designs by contact count.

## 跨学科联系 / Transfer

布尔逻辑中的等价变换给电气工程提供了判断依据。改动接线之前就可以先证明输出条件保持不变。

Boolean equivalences let electrical engineers prove that an output condition survives a change in wiring before rebuilding the circuit.
