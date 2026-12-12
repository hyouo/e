import type { ReactNode } from "react";
import type { Entry, Library, Link, Source } from "../../lib/atlas";
import { disciplineFor } from "../../lib/disciplines";
import type { Filters, SearchResults } from "../../lib/search";
import {
  certaintyLabels,
  dateLabel,
  modeLabels,
  sourceLabels,
  statusLabels,
  symbol,
  type Lang,
} from "../../lib/text";

type Props = {
  lib: Library;
  results: SearchResults;
  lang: Lang;
  limit: number;
  apply: (changes: Filters) => void;
};

function NodeRow({ entry, lang }: { entry: Entry; lang: Lang }) {
  const title = entry.title[lang];
  const field = disciplineFor(entry.field[0])!;
  const summary = entry.summary?.[lang];
  return (
    <a className="dir-record dir-node" href={"/graph/?node=" + entry.id}>
      <span className="dir-date">{dateLabel(entry.period, lang)}</span>
      <div>
        <h2>{title}</h2>
        {summary && <p>{summary.startsWith(title + "：") ? summary.slice(title.length + 1) : summary}</p>}
      </div>
      <div className="dir-type">
        <span style={{ color: field.color }}>{field[lang]}</span>
        <small>{statusLabels[entry.status.content][lang]}</small>
      </div>
      <i aria-hidden="true">↗</i>
    </a>
  );
}

function LinkRow({ edge, lang, lib }: { edge: Link; lang: Lang; lib: Library }) {
  const from = lib.byId.get(edge.from)!;
  const to = lib.byId.get(edge.to)!;
  return (
    <a className="dir-record dir-link" href={"/graph/?edge=" + edge.id}>
      <span className="dir-mode">{modeLabels[edge.relation_mode][lang]}</span>
      <div>
        <h2>
          {from.title[lang]} <span>{symbol(edge)}</span> {to.title[lang]}
        </h2>
        <p>{edge.notes[0][lang]}</p>
      </div>
      <div className="dir-type">
        <span>
          {lang === "zh" ? "置信度 · " : "Confidence · "}
          {certaintyLabels[edge.certainty][lang]}
        </span>
        {edge.pending && <small>{lang === "zh" ? "证据待定位" : "Locator needed"}</small>}
      </div>
      <i aria-hidden="true">↗</i>
    </a>
  );
}

function SourceRow({ source, lang }: { source: Source; lang: Lang }) {
  const { author, title, year } = source.citation;
  const label = source.title[lang];
  return (
    <a className="dir-record dir-source" href={"/sources/" + source.id}>
      <span className="dir-date">{year || "—"}</span>
      <div>
        <h2>{label}</h2>
        {title && title !== label && <p className="dir-original">{title}</p>}
        {author && <p>{author}</p>}
      </div>
      <div className="dir-type">
        <span>{sourceLabels[source.type][lang]}</span>
        <small>{statusLabels[source.status][lang]}</small>
      </div>
      <i aria-hidden="true">↗</i>
    </a>
  );
}

export function SourcesIndex({
  results,
  lang,
  limit,
  apply,
  children,
}: Omit<Props, "lib"> & { children: ReactNode }) {
  const { allSources, sources, kind } = results;
  const zh = lang === "zh";
  const counts = new Map<string, number>();
  for (const source of allSources) counts.set(source.type, (counts.get(source.type) ?? 0) + 1);
  return (
    <div className="dir-library">
      <aside aria-label={zh ? "文献分类" : "Source categories"}>
        <h2>{zh ? "资料类型" : "Source type"}</h2>
        <button aria-pressed={!kind} onClick={() => apply({ type: "" })}>
          {zh ? "全部资料" : "All sources"}
          <span>{allSources.length}</span>
        </button>
        {Object.entries(sourceLabels).map(([type, text]) => (
          <button
            key={type}
            aria-pressed={type === kind}
            disabled={!counts.has(type) && type !== kind}
            onClick={() => apply({ type })}
          >
            {text[lang]}
            <span>{counts.get(type) ?? 0}</span>
          </button>
        ))}
      </aside>
      <div className="hits">
        {sources.slice(0, limit).map((s) => (
          <SourceRow key={s.id} source={s} lang={lang} />
        ))}
        {children}
      </div>
    </div>
  );
}

// Give each collection space on the first page, then share unused rows with the others.
function pageSizes(counts: number[], limit: number) {
  const sizes = counts.map(() => 0);
  let remaining = Math.min(
    limit,
    counts.reduce((sum, n) => sum + n, 0),
  );
  while (remaining) {
    for (let i = 0; i < counts.length && remaining; i++) {
      if (sizes[i] < counts[i]) {
        sizes[i]++;
        remaining--;
      }
    }
  }
  return sizes;
}

export function SearchList({ lib, results, lang, limit, apply }: Props) {
  const { nodes, edges, sources, part } = results;
  const zh = lang === "zh";
  const sizes =
    part === "all" ? pageSizes([nodes.length, edges.length, sources.length], limit) : [limit, limit, limit];
  const groups = [
    {
      id: "nodes",
      label: zh ? "节点" : "Nodes",
      count: nodes.length,
      rows: () => nodes.slice(0, sizes[0]).map((n) => <NodeRow key={n.id} entry={n} lang={lang} />),
    },
    {
      id: "edges",
      label: zh ? "关系" : "Links",
      count: edges.length,
      rows: () => edges.slice(0, sizes[1]).map((e) => <LinkRow key={e.id} edge={e} lib={lib} lang={lang} />),
    },
    {
      id: "sources",
      label: zh ? "文献" : "Sources",
      count: sources.length,
      rows: () => sources.slice(0, sizes[2]).map((s) => <SourceRow key={s.id} source={s} lang={lang} />),
    },
  ];
  return (
    <div className="hits">
      {groups
        .filter((group) => group.count && (part === "all" || part === group.id))
        .map((group) => (
          <section key={group.id} aria-label={group.label}>
            {part === "all" && (
              <div className="dir-caption">
                <h2>
                  {group.label} <span>{group.count}</span>
                </h2>
                <button onClick={() => apply({ part: group.id })}>{zh ? "查看全部" : "View all"} →</button>
              </div>
            )}
            {group.rows()}
          </section>
        ))}
    </div>
  );
}
