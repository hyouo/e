# 图谱的生成与阅读

## 数据边界

[packages/schema](../packages/schema/src/) 定义三类 Markdown 的字段和图数据结构。[graph-build](../packages/graph-build/src/buildGraphJson.ts) 读取 YAML 与正文，解析七问，对照本地百科快照补全节点引用和人物标识。

所有原稿都检查 ID、关系端点、交叉引用和正文。随后按可见性生成[公开图谱](../packages/graph-build/src/graphPolicy.ts)，去掉指向隐藏节点的引用与连线，再应用直接影响的证据规则。隐藏记录仍可在仓库中编辑。构建过程不改写原稿。

| 数据 | 用途 |
| --- | --- |
| `apps/web/src/data/graph.json` | Astro 构建输入。包含可见节点、关系、资料、原始正文和结构化七问 |
| `apps/web/src/data/build-report.json` | 本地校验错误、公开与隐藏数量及证据降级清单 |
| `/graph.json` | 完整公开图谱下载 |
| `/atlas.json` | 交互阅读与检索所用的[字段和文本](../apps/web/src/lib/atlas.ts) |

## 阅读界面

[站点外壳](../apps/web/src/components/Layout.astro)统一设置语言、导航和页面信息。[交互入口](../apps/web/src/components/AtlasApp.tsx)按当前地址加载全景图、专题与关联探索或索引。全景图的搜索可在图上定位事件，三个索引页中的搜索则保留当前筛选条件。按 `/` 可聚焦当前页面的搜索框。

[Astro 页面](../apps/web/src/pages/)为每个公开节点、关系和资料生成独立 URL。`/nodes/<id>`、`/edges/<id>` 和 `/sources/<id>` 保留 Markdown 正文和可追溯的引用。[阅读页](../apps/web/src/components/Article.astro)在构建时按[正文结构](../apps/web/src/lib/reading.ts)生成章节目录、引用与回链，成对的中英文段落可切换为对照阅读，含有书目、表格或混合笔记的内容保留 Markdown 排版。

`/` 与 `/graph/` 共用[全景图](../apps/web/src/components/WorldAtlas.tsx)。[布局](../apps/web/src/lib/world.ts)将事件按区间中点排序，用主学科决定纵向位置。七段横轴内按记录密度分配空间，同年同学科的事件在年内错开。年表的「当代」在图上分成信息时代与 21 世纪。跨学科事件只画一次，任一所属学科都能筛出它。跨学科连线按两个端点的主学科是否相异计算。

[视图状态](../apps/web/src/lib/worldState.ts)从地址读取事件、连线、路径与筛选，并计算可见连线、聚焦节点和取景范围。[交互逻辑](../apps/web/src/components/useAtlasView.ts)管理浏览历史和视图位置。分享地址时保留选中项与筛选，浏览器返回时同时恢复上一视图的缩放和平移。悬停预览、帮助浮层和专注模式只在当前页面生效。

[绘图与点击定位](../apps/web/src/lib/atlasPaint.ts)共用一份投影。连线终点、选中范围和缩略图均引用原始事件。聚焦事件距离过近时，标记纵向错开，日期位置保持不变。选择一个时代时只展开时间轴，保留全部学科。滚轮和双指操作以光标或双指中点为缩放中心。图上浅色背景曲线指示学科，选择关系只会命中有公开条目的线。

[两点寻路](../apps/web/src/components/RouteReader.tsx)按公开边数找最短路径。普通模式可以反向阅读，面板保留箭头的原始含义。定向模式只沿前向或后向箭头，不穿过共用问题、结构相似、回顾比较、推测和证据待定位的关系。找不到路径时保留两个端点。

- `/graph/?path=direct&from=math.ancient.greek-deductive-proof&to=physics.early-modern.newton-principia` 定向追踪证明传统。
- `/graph/?group=cross` 查看跨学科联系。
- `/search/?part=nodes&from=2026&to=2026` 查看与 2026 年相交的事件。
- `/graph/?story=mechanics` 打开几何与力学专题。
- `/graph/?node=math.ancient.euclid-elements` 以《几何原本》为中心浏览。
- `/graph/?focus=math.ancient.euclid-elements&direction=upstream&hops=2` 追溯两层上游关系。
- `/search/?part=edges&mode=pending` 显示仍待定位的直接影响。链接可加 `&lang=en` 切换语言。

[关联探索](../apps/web/src/lib/scene.ts)以选中节点为中心，按方向、层数和关系族取子图。[专题](../apps/web/src/lib/stories.ts)使用预先编排的阅读次序，每条线都指向一项公开关系。

[年表、人物与文献](../apps/web/src/components/Directory.tsx)共用[查询与筛选逻辑](../apps/web/src/lib/search.ts)。年表按年代区间中点分配到六个时期，起始年份计入后一时期。每根柱子对应一个时期与领域的交集。一个跨领域节点可在多个领域计数，搜索结果按记录展示一次。人物索引按条目中所列的人物与群体汇总，文献索引可以按类型筛选。

## 目录

- `content/` 保存研究原稿、资料笔记、百科快照和候选目录。
- `packages/` 保存数据结构、编译、校验与资料同步代码。
- `apps/web/` 保存站点、交互组件、样式、人物图像与检索逻辑。全景页直接加载[WebP 题图](../apps/web/public/panorama.webp)。
- `assets/images/` 保留[全景题图原稿](../assets/images/panorama.png)与地图原画。站点从公开图数据和 SVG 直接绘制专题。
- `output/` 用于本地缓存与工作产物。发布目录为 `apps/web/dist/`。
