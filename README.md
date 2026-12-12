# e · 人类科技史图谱

两地间的距离和一道日影能告诉人们地球有多大。换成山高和地平线的俯角，还能求出同一个量吗？沿着「测量地球」这条线，可以比较两套几何方法，查看各自依赖的观测和假设。

**e** 是一个面向可计算自然科学的长期研究项目。全景图把问题、发明、实验和数学方法放在同一条时间轴上。每条连线都是可以单独阅读、质疑和查证的历史判断。

![从早期文明到 2026 年的十一学科全景图](docs/preview/atlas.png)

## 从哪里开始读

打开 `/` 或 `/graph/`，向右读年代，向下看学科。点上方时代可横向放大，点左侧学科可筛选。年代按事件密度展开，图上等距不代表等长时间。浅色细线指示学科，只有连接两个事件的曲线代表研究判断。

- 用滚轮或双指缩放，拖动平移，点缩略图重新定位。键盘用方向键、`+`、`-` 和 `Home` 操作。
- 按 `/` 搜索事件或人物。选中事件看相邻联系，点连线查看解释、置信度与原文位置。虚线标识比较、推测或仍待定位的直接影响。
- 选「两点寻路」，在图上点选或搜索两个事件。打开「仅沿箭头方向」可以排除双向关系、比较、推测和待查证的联系。每一步的证据单独成立，整条路线仅供阅读。
- 点「全图」清除选择和筛选。点右下角四角展开图标进入专注模式，按 `Esc` 退出。
- 在「专题探索」中点左上角的专题编号切换问题。桌面端可以在连线图与时间顺序间切换，手机默认按时间阅读。

| 专题 | 入口 | 动手看 |
| --- | --- | --- |
| 几何如何走进力学？ | `/graph/?story=mechanics` | 逐步作等边三角形，沿朱红色连线读到《原理》，切换椭圆的力心 |
| 从刻痕到天文计算 | `/graph/?story=numbers` | 比较六十进位的不同读法 |
| 燃烧时，什么发生了转移？ | `/graph/?story=combustion` | 对照燃素说与氧化解释 |
| 怎样探知原子的内部？ | `/graph/?story=atom` | 比较远离和靠近原子核的散射轨迹 |

在「年表」中点色柱可同时限定时期和领域，点「筛选」可输入起止年份。公元前用负数，跨年的事件与查询范围相交即列出。选「有研究笔记」可集中阅读长文，选「关系 → 证据待定位」可找到尚待核查的直接影响。在「人物」里可以从肖像进入人物相关的事件，在「文献」里可以按资料类型查找原文。

选择「打开完整条目」可从目录跳到某个问题或引文，勾选「中英对照」可逐段核对同一节的中英文内容。

[年表](docs/preview/timeline.png) · [路径示例](docs/preview/route.png) · [专题作图](docs/preview/story.png) · [手机视图](docs/preview/phone.png) · [人物索引](docs/preview/people.png) · [阅读页](docs/preview/article.png)

## 本地运行

使用 Node.js 24 和 pnpm 11.7.0。安装依赖后，常规开发、测试和构建都使用本地资料。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端给出的地址。修改 `content/` 后运行 `pnpm build:graph` 并刷新页面。

| 命令 | 用途 |
| --- | --- |
| `pnpm validate` | 校验全部原稿、引用和连接，不写入图谱 |
| `pnpm build:graph` | 生成公开数据和本地构建报告 |
| `pnpm test` | 构建数据，测试证据规则、全图布局、寻路、检索和专题 |
| `pnpm check` | 运行测试、TypeScript 检查和整站静态构建 |
| `pnpm build` / `pnpm preview` | 生成 `apps/web/dist/` 并在本地预览 |

## 内容与数据

[节点](content/nodes/mathematics/ancient/euclid-elements.md)记录一次知识变化。[关系](content/edges/cross-disciplinary/euclid-elements__newton-principia.md)解释具体机制。[资料笔记](content/sources/reading-notes/euclid-heath-elements.md)指明可核查的版本和原文位置。三者使用稳定的 ID 相连。图谱覆盖五个领域、十一个学科，允许一个节点归属多个领域。

从「年表」可下载 `/graph.json`，包含公开条目的正文、时间范围、关系类型、置信度和来源引用。`apps/web/src/data/build-report.json` 另列出隐藏数量和本次下调的关系 ID。可见性与研究成熟度独立，公开草稿会标出审阅状态。

## 资料边界

截至 2026 年 12 月 12 日，全图收录 728 个事件、432 条公开关系和 214 份资料笔记。97 条连线跨越主学科。11 个学科均有延伸至 2026 年的记录，区间与该年相交的事件共 17 个。

93 个事件具备完整的双语七问，283 个事件尚无公开连线。41 条直接影响缺少原文定位，按低置信草稿展示并排除在定向寻路之外。另有 669 条未公开的关系保留在原稿中。覆盖范围与待补史料见各领域说明。

[数学](docs/coverage/mathematics.md) · [计算与信息](docs/coverage/computer-information.md) · [天文](docs/coverage/astronomy.md) · [物理](docs/coverage/physics.md) · [化学与材料](docs/coverage/chemistry-materials.md) · [地球与环境](docs/coverage/earth-environment.md) · [生物与医学](docs/coverage/life-health.md) · [农业与食品](docs/coverage/agriculture-food.md) · [工程与技术](docs/coverage/engineering-technology.md)

[项目构想](PROJECT_PLAN.md) · [研究方法](docs/methodology.md) · [资料与引用](docs/source-policy.md) · [参与写作](CONTRIBUTING.md) · [程序结构](docs/graph-design.md)

项目[许可](LICENSE)尚未确定。人物图像的作者、出处和许可见[图像记录](apps/web/src/data/portraits.json)及人物页。
