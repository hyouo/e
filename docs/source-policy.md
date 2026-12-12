# 资料与引用

原始文献、校勘本与译本适合核对术语、命题、实验和原文次序。专著、研究论文与科学史综述可用于考察传播、影响与争论。教材提供背景，百科条目用于初步定位，结构化数据用于人物标识和图像出处。一般网页只作线索。

资料笔记集中放在 [reading-notes](../content/sources/reading-notes/)。用 `citation` 区分版本，在正文标出具体章节、页码或命题号，并记下该资料无法独立支持的判断。可继续查阅的通史包括 Lindberg 的 *The Beginnings of Western Science*、Boyer 与 Merzbach 的 *A History of Mathematics* 和 *The Cambridge History of Science* 系列。

## 论断与证据

把资料 ID 写进节点或关系的 `source_refs`，在使用该资料的地方注明 `locator`。例如引证《原理》的两条命题时可以写成

```yaml
source_refs:
  - id: source.newton.principia-1687
    locator: "Book I, propositions 10–11"
    url: https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00077
```

一条关系声称 `direct_influence` 时，至少一项引用要能定位到原文、版本、译本、专著、论文、教材或专业参考资料的具体位置。缺少定位时，构建器将中、高置信度降至低，保留有争议或推测的标记，公开为带 `evidence-locator-pending` 标签的草稿。已弃用的记录保持弃用。只有本次发生降级的 ID 才列入构建报告。正文是否支持具体主张，仍需逐条读原文判断。

来源有冲突时分别记录各自主张和出处。辅助工具可以提供检索候选、翻译、起草和一致性检查，生成的文字不能充当证据或决定审阅状态。

## 审阅与语言

`draft` 表示尚在写作，`source_checked` 表示已核对引文，`reviewed` 表示已复核解释及关系，`stable` 适用于证据充分、边界清楚且两种语言均经过复核的记录。`deprecated` 标识弃用记录。是否展示由节点和关系的 `status.graph` 控制。

中英文标题要能分别检索。两种语言表达同一判断，保留原语术语和不确定性。`stable` 节点必须有双语摘要与七节双语正文。稳定节点和关系的 `language_status.zh` 和 `language_status.en` 都需为 `reviewed` 或 `stable`。

## 百科与候选资料

Wikipedia 快照固定到具体页面与修订号，Wikidata 提供人物标识。节点的百科引用只说明该条目的背景，不自动成为两端之间的影响证据。

- `pnpm sync:wikipedia` 对照已有节点检查版本和人物。精确名称和重定向可自动解析，歧义或未命中的名称留待核实。
- `pnpm crawl:wikipedia` 从学科历史、时间表及分类页出发，发现一跳内的候选项，去重后与候选目录比较。候选项不会自动加入公开图谱。

两条命令需要联网，默认只检查。明确更新版本记录或候选目录时分别使用 `pnpm sync:wikipedia -- --write` 或 `pnpm crawl:wikipedia -- --write`。复核 `content/sources/` 中的差异后再构建图谱。
