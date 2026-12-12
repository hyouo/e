---
id: edge.comp.contemporary.world-wide-web__comp.contemporary.foundation-models
from: comp.contemporary.world-wide-web
to: comp.contemporary.foundation-models
direction: forward
period_relation: medium_range
relation_family: [representation_shift, methodological_transfer]
relation_mode: indirect_tradition
certainty: medium
phase: 1
status: { content: draft, graph: visible }
language_status: { zh: draft, en: draft }
source_refs:
  - id: source.brown.gpt3-datasets
    locator: "§2.2 Training Dataset and Table 2.2, pp. 8–9"
    url: https://arxiv.org/pdf/2005.14165#page=8
---

# 网页怎样成为预训练语料 / How web pages became pretraining data

## 1. Relationship Summary / 关系概括

GPT-3 的训练数据包括从大量网页中筛选出的文本。

GPT-3 trained on a mixture that included text selected from web pages.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

网页来源广泛，同一段文字又常被转载，直接汇集会重复计入许多内容。

Web pages cover many sources but frequently reproduce the same passages, giving duplicated material extra weight.

## 3. Historical Mechanism / 历史机制

2020 年的论文列出经筛选的 Common Crawl 语料、WebText2、书籍和百科文本。

The 2020 paper lists filtered Common Crawl, WebText2, books and encyclopedia text.

## 4. Conceptual Transfer / 概念迁移

原本供人逐页阅读的文字成为训练时按一定比例抽取的样本。

Text originally read page by page became material sampled in specified proportions.

## 5. Methodological Transfer / 方法论迁移

研究者筛选文档并去除近似重复，再分别报告各语料库大小和抽样权重。

The researchers filtered documents and removed near duplicates, reporting corpus size separately from sampling weight.

## 6. Limits of This Relation / 这条关系的限制

这些比例描述 GPT-3 的训练选择，不能代表所有基础模型或整个网络。

The proportions describe GPT-3 training choices. They do not characterize all foundation models or the Web as a whole.
