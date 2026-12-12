# 写入一段科学史

沿着一个可以查证的问题工作。例如，牛顿在《原理》中怎样安排几何证明？可以从两个文本中分别找出证明次序，再查史学研究是否支持二者之间的传承。

## 先记资料

复制[资料模板](docs/templates/source-note.template.md)到 `content/sources/reading-notes/`。写明版本、译者、章节或命题号，交代哪些论断可以从原文直接得到。资料笔记会公开，书目线索先留在本地研究记录中。参照[希思译本笔记](content/sources/reading-notes/euclid-heath-elements.md)。

## 再写节点

把[节点模板](docs/templates/node.template.md)放到 `content/nodes/<学科>/<时期>/`。用稳定的英文短名构成 ID，例如 `math.ancient.euclid-elements`。公元前用负整数，年代区间和年代置信度分开填。保留中英文标题，并在摘要中说出变化。

正文只设一个一级标题。沿用模板的七个二级标题，每节写一段中文，空一行再写一段英文。草稿可以只写有把握的部分。补充引文或长段引述可单列在七问之后。参照[《几何原本》](content/nodes/mathematics/ancient/euclid-elements.md)。

## 解释连接

在 `content/edges/` 对应目录复制[关系模板](docs/templates/edge.template.md)。`id` 须为 `edge.<from>__<to>`，两端都应存在。把主要机制放在 `relation_family` 首位。`relation_mode` 说明有何根据把两端联系起来。若只知道两者相似，使用结构相似或回顾性比较，保留其历史边界。

前六节用于图谱的关系解读，每节先中文再英文，中间空一行。第七节把主张逐一对应到证据，第八节列出来源。在 `source_refs` 中写资料 ID 与原文位置。参照[《几何原本》到《原理》](content/edges/cross-disciplinary/euclid-elements__newton-principia.md)。

## 校对与公开

- 先替换模板中的示例值。节点和关系默认隐藏，写好后将 `status.graph` 改成 `visible`。两端同时可见，关系才会公开。
- 运行 `pnpm validate` 查找缺失的引用、重复 ID 和正文结构错误。运行 `pnpm dev`，从图谱打开条目，核对双语正文、连线方向与出处。
- 涉及专题的节点和关系还要同步修改 [stories.ts](apps/web/src/lib/stories.ts)。运行 `pnpm check` 检查专题引用、检索、类型和静态页面。

字段取值以 [节点](packages/schema/src/node.schema.ts)、[关系](packages/schema/src/edge.schema.ts)、[资料](packages/schema/src/source.schema.ts)和[公共字段](packages/schema/src/common.ts)为准。审阅与证据要求见[资料与引用](docs/source-policy.md)。
