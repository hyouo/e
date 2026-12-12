---
id: edge.astronomy.contemporary.ccd-astronomy__astronomy.contemporary.rubin-public-alerts
from: astronomy.contemporary.ccd-astronomy
to: astronomy.contemporary.rubin-public-alerts
direction: forward
period_relation: near
relation_family: [instrument_enabled_transition, measurement_practice]
relation_mode: direct_influence
certainty: high
phase: 1
status: {content: draft, graph: visible}
language_status: {zh: draft, en: draft}
source_refs:
  - id: source.rubin.public-alerts
    locator: "Early Science alerts, public stream on 24 February 2026"
    url: https://rubinobservatory.org/for-scientists/data-products/recent-data-releases
---

# 从电子成像到实时警报 / From electronic imaging to live alerts

## 1. Relationship Summary / 关系概括

鲁宾天文台把大面积 CCD 成像所得的数字图像送入实时差分处理。

Rubin feeds digital images from a large CCD focal plane into near-real-time image subtraction.

## 2. Why These Nodes Are Connected / 为什么这两个节点相连？

要在重复观测中辨认变化，必须逐个比较天空中相同位置的亮度。

Finding changes across exposures requires brightness comparisons at matched sky positions.

## 3. Historical Mechanism / 历史机制

鲁宾相机焦平面上有 189 块科学成像 CCD。

Rubin’s focal plane holds 189 science CCDs.

## 4. Conceptual Transfer / 概念迁移

一次曝光产生的像素阵列可以成为后续计算的输入。

The pixel array recorded in an exposure becomes an input to computation.

## 5. Methodological Transfer / 方法论迁移

处理系统先对准天区，再比较模板与新曝光，并分发差分图。

The pipeline registers the field, compares the template and new exposure, and distributes a difference image.

## 6. Limits of This Relation / 这条关系的限制

警报时效还取决于图像处理和分发服务，单靠传感器无法保证。

Alert latency depends on image processing and distribution as well as the sensor.

## 7. Claims and Evidence / 论断与证据

天文台的设备参数列出 CCD 数量，警报示例展示模板、新曝光和差分图，发布记录标明开放时间。

The observatory’s specifications give the sensor count, its example packets show all three images, and the release log dates public access.

## 8. Sources / 参考来源

- `source.rubin.public-alerts`
