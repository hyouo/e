import { useState } from "react";
import { disciplineMeta, domainMeta } from "../../lib/disciplines";
import { eras } from "../../lib/timeline";
import type { DirectoryPage, Filters, SearchResults } from "../../lib/search";
import { certaintyLabels, modeLabels, sourceLabels, statusLabels, type Lang, type Text } from "../../lib/text";

const nodeTypes = {
  inquiry: { zh: "有研究笔记", en: "With research notes" },
  method: { zh: "方法与实验", en: "Methods & experiments" },
  instrument: { zh: "仪器与工具", en: "Instruments & tools" },
  theory: { zh: "理论与模型", en: "Theories & models" },
  superseded: { zh: "被替代的理论", en: "Superseded theories" },
  text: { zh: "著作与文本", en: "Texts" },
};
const evidenceTypes = {
  primary: { zh: "原始文献与译本", en: "Primary texts" },
  scholarly: { zh: "学术研究", en: "Studies" },
  reference: { zh: "百科与线索", en: "Background" },
};

type Props = {
  page: DirectoryPage;
  params: URLSearchParams;
  results: SearchResults;
  lang: Lang;
  latest: number;
  apply: (changes: Filters) => void;
  clear: () => void;
};

function Years({ params, results, lang, latest, apply }: Props) {
  const zh = lang === "zh";
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";
  const [start, setStart] = useState(from);
  return (
    <form
      className="years"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        apply({ part: results.part, from: String(data.get("from")), to: String(data.get("to")) });
      }}
    >
      <span>{zh ? "自选年代" : "Year range"}</span>
      <input
        type="number"
        name="from"
        aria-label={zh ? "起始年" : "From year"}
        placeholder={zh ? "起始年" : "From"}
        defaultValue={from}
        onInput={(e) => setStart(e.currentTarget.value)}
      />
      <span>–</span>
      <input
        type="number"
        name="to"
        aria-label={zh ? "结束年" : "To year"}
        placeholder={zh ? "结束年" : "To"}
        min={start}
        defaultValue={to}
      />
      <button type="submit">{zh ? "查看" : "Apply"}</button>
      <div className="dir-presets">
        <button type="button" onClick={() => apply({ part: results.part, from: "2001", to: String(latest) })}>
          {zh ? "21 世纪" : "21st century"}
        </button>
        <button
          type="button"
          onClick={() => apply({ part: results.part, from: String(latest), to: String(latest) })}
        >
          {latest}
        </button>
        {(from || to) && (
          <button type="button" onClick={() => apply({ from: "", to: "" })}>
            {zh ? "不限年份" : "Any year"}
          </button>
        )}
      </div>
      <small>
        {zh
          ? "公元前用负数，列出与所选年代有交集的条目。"
          : "Use negative years for BCE. Entries overlapping the range are included."}
        {results.part === "edges" && (zh ? "关系按任一端的年代筛选。" : " Either endpoint can fall in the range.")}
      </small>
    </form>
  );
}

export function IndexTools(props: Props) {
  const { page, params, results, lang, apply, clear } = props;
  const { part, nodes, edges, sources, total, field } = results;
  const zh = lang === "zh";
  const [expanded, setExpanded] = useState(false);
  const general = page === "search";
  const dated = part === "nodes" || part === "edges";
  const tabs = [
    ["all", zh ? "全部" : "All", total],
    ["nodes", zh ? "节点" : "Nodes", nodes.length],
    ["edges", zh ? "关系" : "Links", edges.length],
    ["sources", zh ? "文献" : "Sources", sources.length],
  ] as const;
  const fields = (
    <select
      name="field"
      value={field}
      onChange={(e) => apply({ field: e.target.value })}
      aria-label={zh ? "学科" : "Field"}
    >
      <option value="">{zh ? "全部学科" : "All disciplines"}</option>
      {domainMeta.map((d) => (
        <optgroup label={d[lang]} key={d.id}>
          <option value={"domain-" + d.id}>
            {d[lang]} · {zh ? "全部" : "All"}
          </option>
          {disciplineMeta
            .filter((f) => f.domain === d.id)
            .map((f) => (
              <option key={f.id} value={f.id}>
                {f[lang]}
              </option>
            ))}
        </optgroup>
      ))}
    </select>
  );
  const options: [string, string, Record<string, Text>][] = [];
  if (dated || page === "people") {
    options.push(["era", zh ? "全部时期" : "All eras", Object.fromEntries(eras.map((e) => [e.id, e]))]);
  }
  if (part === "people")
    options.push([
      "type",
      zh ? "全部人物" : "All people",
      {
        cross: { zh: "跨学科", en: "Cross-disciplinary" },
      },
    ]);
  if (part === "nodes") options.push(["type", zh ? "全部类型" : "Any type", nodeTypes]);
  if (part === "sources") options.push(["type", zh ? "资料类型" : "Source type", sourceLabels]);
  if (part === "edges")
    options.push([
      "mode",
      zh ? "全部模式" : "Any mode",
      {
        ...modeLabels,
        pending: { zh: "证据待定位", en: "Locator needed" },
      },
    ]);
  if (dated) {
    options.push(["certainty", zh ? "全部置信度" : "Any confidence", certaintyLabels]);
    options.push(["evidence", zh ? "全部引文" : "Any evidence", evidenceTypes]);
  }
  if (page !== "people") options.push(["status", zh ? "全部状态" : "Any status", statusLabels]);

  const active: [string, string, Filters][] = [];
  if (field) {
    const name = domainMeta.find((d) => "domain-" + d.id === field) ?? disciplineMeta.find((d) => d.id === field);
    active.push(["field", name?.[lang] ?? field, { field: "" }]);
  }
  for (const [key, , values] of options) {
    const value = params.get(key);
    if (value) active.push([key, values[value]?.[lang] ?? value, { [key]: "" }]);
  }
  const from = params.get("from");
  const to = params.get("to");
  if (dated && (from || to)) {
    const year = (n: string | null) => (!n ? "…" : Number(n) >= 0 ? n : zh ? "公元前 " + -n : -n + " BCE");
    active.push(["years", from === to ? year(from) : year(from) + " – " + year(to), { from: "", to: "" }]);
  }

  const controls = (
    <div className="dir-selects">
      {fields}
      {options.map(([key, label, values]) => (
        <select
          key={key}
          aria-label={label}
          name={key}
          value={params.get(key) ?? ""}
          onChange={(e) => apply({ [key]: e.target.value })}
        >
          <option value="">{label}</option>
          {Object.entries(values).map(([value, t]) => (
            <option key={value} value={value}>
              {t[lang]}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
  return (
    <>
      <div className="dir-tools">
        {general ? (
          <>
            <div className="dir-tabs">
              {tabs.map(([value, label, num]) => (
                <button key={value} aria-pressed={part === value} onClick={() => apply({ part: value })}>
                  {label}
                  <span>{num}</span>
                </button>
              ))}
            </div>
            <button
              className="dir-filter-toggle"
              aria-expanded={expanded}
              aria-controls="directory-filters"
              onClick={() => setExpanded(!expanded)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                aria-hidden="true"
              >
                <path d="M2 6h4m4 0h8M2 14h9m4 0h3" />
                <circle cx="8" cy="6" r="2" />
                <circle cx="13" cy="14" r="2" />
              </svg>
              {zh ? "筛选" : "Filters"}
              {active.length > 0 && " · " + active.length}
            </button>
          </>
        ) : (
          controls
        )}
        {!general && (active.length > 0 || results.query) && (
          <button className="dir-clear" onClick={clear}>
            {zh ? "清除筛选" : "Clear all"}
          </button>
        )}
      </div>
      {general && (
        <div className="dir-drawer" id="directory-filters" hidden={!expanded}>
          {controls}
          {dated && <Years key={[from, to, results.era, part].join("/")} {...props} />}
        </div>
      )}
      {general && active.length > 0 && (
        <div className="dir-applied">
          {active.map(([key, label, changes]) => (
            <button key={key} onClick={() => apply(changes)} aria-label={(zh ? "移除 " : "Remove ") + label}>
              {label} <span aria-hidden="true">×</span>
            </button>
          ))}
          <button className="dir-clear" onClick={clear}>
            {zh ? "清除筛选" : "Clear all"}
          </button>
        </div>
      )}
    </>
  );
}
