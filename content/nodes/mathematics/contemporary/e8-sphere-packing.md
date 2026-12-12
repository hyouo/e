---
id: math.contemporary.e8-sphere-packing
title:
  zh: "八维球堆积的最优密度"
  en: "Optimal sphere packing in eight dimensions"
summary:
  zh: "维亚佐夫斯卡构造出一个特殊函数，使八维堆积密度的理论上界恰好等于 E₈ 晶格达到的密度。"
  en: "Viazovska constructed a function that made an upper bound on eight-dimensional packing density equal the density achieved by the E₈ lattice."
people:
  - zh: 玛丽娜·维亚佐夫斯卡
    en: Maryna Viazovska
aliases:
  zh: ["八维球堆积","E8 晶格"]
  en: ["E8 sphere packing"]
field: [mathematics]
subfield: [discrete_geometry]
period:
  label: "2016 CE"
  start_year: 2016
  end_year: 2016
region: [europe]
type: [theorem]
status: { content: draft, graph: visible }
phase: 1
certainty:
  chronology: high
  interpretation: high
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.viazovska.e8
    locator: "Annals of Mathematics 185, pp. 991–1015, theorem 1 and §§4–5"
    url: https://annals.math.princeton.edu/2017/185-3/p07
  - id: source.imu.viazovska
    locator: "2022 Fields Medal citation, sphere packing and Fourier interpolation"
    url: https://www.mathunion.org/fileadmin/IMU/Prizes/Fields/2022/IMU_Fields22_Viazovska_citation.pdf
tags: [discrete-geometry]
---

# 八维球堆积的最优密度 / Optimal sphere packing in eight dimensions

## 历史问题 / Problem

把一样大的球放进八维欧氏空间，以 E₈ 晶格点为球心可以得到很高的密度。若允许球心任意排列，密度还会提高吗？

Equal balls centered on the E₈ lattice pack densely in eight-dimensional Euclidean space. Could an unrestricted arrangement do better?

## 原有瓶颈 / Bottleneck

科恩和埃尔基斯已经能用一个辅助函数给出上界。但只要上界比实际堆积密度高一点点，就还有可能存在更好的排列。

Cohn and Elkies could bound density using an auxiliary function. Even a tiny gap above the known packing would leave room for a better arrangement.

## 关键变化 / Core move

维亚佐夫斯卡借助模形式构造径向函数，同时控制函数本身和傅里叶变换的符号，并让所需的零点落在晶格距离上。

Viazovska used modular forms to construct a radial function, controlling the signs of both the function and its Fourier transform and placing the required zeros at lattice distances.

## 解决了什么 / Result

上界和已有构造的密度相等，任何八维等球堆积都不能超过 E₈。作者于 2016 年公开证明，次年正式发表。

The upper bound met the density of the construction. No packing of equal balls in eight dimensions can beat E₈. The proof was posted in 2016 and published the following year.

## 留下的问题 / Limits

构造依赖八维空间和这个晶格的特殊性质。改换维数时，原来的辅助函数通常不再适用。

The construction depends on the dimension and the lattice. Changing dimension generally changes the requirements on the function.

## 后续路径 / Paths

维亚佐夫斯卡与合作者随后在二十四维证明了利奇晶格的最优性。新的维数需要另外构造函数。

Viazovska and collaborators next established optimality of the Leech lattice in dimension 24, using a different function.

## 跨学科联系 / Transfer

球心之间不能太近是几何约束。泊松求和把空间中的距离信息同频率空间联系起来，使傅里叶分析可以限制全局密度。

A minimum separation between centers is a geometric constraint. Poisson summation relates spatial data to frequency space, allowing Fourier analysis to bound global density.
