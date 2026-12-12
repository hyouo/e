import "../styles/inspector.css";
import { useState } from "react";
import { inquiryHeadings, type InquiryKey } from "@e/schema/graph";
import type { Entry, Library, Link } from "../lib/atlas";
import { disciplineFor } from "../lib/disciplines";
import {
  certaintyLabels,
  dateLabel,
  familyLabels,
  modeLabels,
  sourceLabels,
  statusLabels,
  symbol,
  type Lang,
} from "../lib/text";
import { EuclidFigure, OrbitFigure } from "./Illustration";
import { Comparison } from "./Comparison";
import { Plate } from "./Instruments";

const illustrations: Record<string, number> = {
  "knapped-stone-tools": 0,
  "rice-domestication": 1,
  "bronze-alloying": 2,
  "mesopotamian-sexagesimal-system": 3,
  "greek-deductive-proof": 4,
  "ptolemaic-mathematical-astronomy": 5,
  "movable-type-printing-press": 7,
  "microscopy-cellular-microbial-world": 9,
  distillation: 10,
  "lavoisier-chemical-revolution": 10,
  "watt-separate-condenser": 11,
  "eratosthenes-earth-circumference": 12,
  "dna-double-helix": 13,
  "apollo-11": 14,
  microprocessor: 15,
};

const explanations = [
  ["关系概括", "Summary"],
  ["为什么相连", "Connection"],
  ["历史机制", "Historical mechanism"],
  ["概念迁移", "Conceptual transfer"],
  ["方法迁移", "Method transfer"],
  ["解释边界", "Limits"],
];

export function Inspector({
  lib,
  lang,
  record,
  select,
  explore,
  close,
  inRoute,
}: {
  lib: Library;
  lang: Lang;
  record: Entry | Link;
  inRoute?: boolean;
  select: (id: string) => void;
  explore: (id: string) => void;
  close: () => void;
}) {
  const [tab, setTab] = useState("read");
  const zh = lang === "zh";
  const node = "period" in record ? record : undefined;
  const edge = "from" in record ? record : undefined;
  const neighbors = lib.links.get(record.id) ?? [];
  const illustration = node && illustrations[node.id.split(".").at(-1)!];
  const refs = record.source_refs;
  const url = (node ? "/nodes/" : "/edges/") + record.id;
  const certainty = node ? node.certainty.interpretation : edge!.certainty;
  const newton = "physics.early-modern.newton-principia";
  const showOrbit =
    node?.id === newton ||
    (edge?.to === newton &&
      ["math.ancient.euclid-elements", "astronomy.early-modern.kepler-planetary-laws"].includes(edge.from));
  const tabs = [
    ["read", node ? (zh ? "研究笔记" : "Notes") : zh ? "关系解读" : "Explanation"],
    ...(node ? [["links", (zh ? "关联 " : "Links ") + neighbors.length]] : []),
    ["refs", (zh ? "来源 " : "Sources ") + refs.length],
  ];
  const title = (id: string) => lib.byId.get(id)!.title[lang];
  return (
    <aside className="inspector" aria-label={zh ? "阅读详情" : "Details"}>
      <div className="inspector-head">
        <div className="eyebrow">
          {node
            ? node.field.map((field) => disciplineFor(field)![lang]).join(" · ")
            : modeLabels[edge!.relation_mode][lang]}
          <span> / </span>
          {node ? dateLabel(node.period, lang) : familyLabels[edge!.relation_family[0]][lang]}
        </div>
        <button className="close-panel" onClick={close} aria-label={zh ? "关闭详情" : "Close details"}>
          ×
        </button>
      </div>
      {node && (
        <>
          <h2>{node.title[lang]}</h2>
          <p className="subtitle">{node.title[zh ? "en" : "zh"]}</p>
        </>
      )}
      {edge && (
        <h2 className="endpoints">
          <button onClick={() => select(edge.from)}>{title(edge.from)}</button>
          <span>{symbol(edge)}</span>
          <button onClick={() => select(edge.to)}>{title(edge.to)}</button>
        </h2>
      )}
      <div className="tabs">
        {tabs.map(([id, label]) => (
          <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="inspector-content" key={tab}>
        {tab === "read" && (
          <>
            {node?.id === "math.ancient.euclid-elements" && <EuclidFigure zh={zh} />}
            <p className="intro">
              {illustration !== undefined && <Plate index={illustration} />}
              {node ? node.summary?.[lang] : edge!.notes[0][lang]}
            </p>
            <div className="meta">
              <span>{statusLabels[record.status.content][lang]}</span>
              <span>
                {zh ? "解释置信度" : "Interpretation"} · {certaintyLabels[certainty][lang]}
              </span>
              {node && (
                <span>
                  {zh ? "年代置信度" : "Dating"} · {certaintyLabels[node.certainty.chronology][lang]}
                </span>
              )}
            </div>
            {showOrbit && <OrbitFigure zh={zh} />}
            {node && <Comparison id={node.id} lang={lang} />}
            {node && !neighbors.length && (
              <p className="muted">
                {zh
                  ? "该事件尚无公开连线，可从同学科年表继续阅读。"
                  : "No published links yet. Continue in the field timeline."}
              </p>
            )}
            {node && (
              <>
                {(Object.keys(inquiryHeadings) as InquiryKey[]).map((key) => {
                  const answer = node.inquiry[key];
                  if (!answer) return null;
                  return (
                    <section key={key}>
                      <h3>{inquiryHeadings[key].split(" / ")[zh ? 0 : 1]}</h3>
                      <p>{answer[lang] ?? answer.zh}</p>
                    </section>
                  );
                })}
                {!Object.keys(node.inquiry).length && (
                  <p className="muted">
                    {zh ? "此条目目前只有摘要。" : "This entry currently has a summary only."}
                  </p>
                )}
                {!!node.people.length && (
                  <section>
                    <h3>{zh ? "相关人物与群体" : "People and groups"}</h3>
                    <div className="people-list">
                      {node.people.map((p) => (
                        <a key={p.en} href={"/people/?q=" + encodeURIComponent(p.en)}>
                          {p[lang]} ↗
                        </a>
                      ))}
                    </div>
                  </section>
                )}
                {neighbors.length > 0 && (
                  <button className="text-action" onClick={() => setTab("links")}>
                    {zh ? "追踪这个问题的前后联系" : "Trace related developments"} →
                  </button>
                )}
              </>
            )}
            {edge?.pending && (
              <p className="notice">
                {zh
                  ? "直接影响仍待查证。现有引文没有指明支持这一判断的原文位置。"
                  : "The claim of direct influence lacks a passage in a scholarly or primary source."}
              </p>
            )}
            {edge?.notes.slice(1).map((note, i) => (
              <section key={i}>
                <h3>{explanations[i + 1][zh ? 0 : 1]}</h3>
                <p>{note[lang]}</p>
              </section>
            ))}
          </>
        )}
        {tab === "links" && node && (
          <>
            {neighbors.length > 0 ? (
              <button className="text-action" onClick={() => explore(node.id)}>
                {zh ? "以此节点展开图谱" : "Explore this neighborhood"} →
              </button>
            ) : (
              <p className="muted">{zh ? "当前没有公开的关联。" : "No published connections."}</p>
            )}
            {neighbors.map((e) => {
              const other = e.from === node.id ? e.to : e.from;
              const sign = symbol(e);
              const arrow = e.to === node.id && sign === "→" ? "←" : e.to === node.id && sign === "←" ? "→" : sign;
              return (
                <button className="related" key={e.id} onClick={() => select(e.id)}>
                  <small>
                    {modeLabels[e.relation_mode][lang]} · {certaintyLabels[e.certainty][lang]}
                  </small>
                  <b>
                    {arrow}　{title(other)}
                  </b>
                  <span>{e.notes[0][lang]}</span>
                </button>
              );
            })}
          </>
        )}
        {tab === "refs" && (
          <ol className="refs">
            {refs.map((ref, i) => {
              const s = lib.bySource.get(ref.id)!;
              return (
                <li key={i}>
                  <small>
                    {sourceLabels[s.type][lang]} · {statusLabels[s.status][lang]}
                  </small>
                  <a href={"/sources/" + s.id}>{s.title[lang]}</a>
                  {ref.locator && <span>{ref.locator}</span>}
                  {ref.url && (
                    <a href={ref.url} className="external">
                      {ref.revision_id ? "Wikipedia · " + ref.revision_id : zh ? "查看原文" : "Open text"} ↗
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
      <footer>
        <a href={url}>
          {zh ? "打开完整条目" : "Read full record"} <span>↗</span>
        </a>
        {inRoute ? (
          <button onClick={close}>← {zh ? "返回路径" : "Back to route"}</button>
        ) : (
          node &&
          (neighbors.length ? (
            <button onClick={() => explore(node.id)}>
              {zh ? "展开关联" : "Explore links"} <span>⤢</span>
            </button>
          ) : (
            <a href={"/search/?part=nodes&field=" + node.field[0]}>{zh ? "同学科条目" : "Browse field"} ↗</a>
          ))
        )}
      </footer>
    </aside>
  );
}
