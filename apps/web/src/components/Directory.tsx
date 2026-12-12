import { useEffect, useMemo, useState } from "react";
import type { Library } from "../lib/atlas";
import { changeFilters, peopleIndex, searchAtlas, type DirectoryPage, type Filters } from "../lib/search";
import type { Lang } from "../lib/text";
import { IndexTools } from "./directory/Filters";
import { PeopleList, Portraits } from "./directory/People";
import { SearchList, SourcesIndex } from "./directory/Results";
import { Overview } from "./Overview";
import "../styles/directory.css";

const batch = 30;
const titles = {
  search: { zh: "科技史年表", en: "Timeline" },
  people: { zh: "人物与群体", en: "People and groups" },
  sources: { zh: "文献与资料", en: "Sources" },
};
const hints = {
  search: { zh: "检索条目、人物、关系或文献", en: "Search names, topics, links or IDs" },
  people: { zh: "检索中英文姓名、群体或相关条目", en: "Find names, groups or related entries" },
  sources: { zh: "检索书名、作者、出版年或正文", en: "Find titles, authors, years or text" },
};

type Props = { lib: Library; lang: Lang; page: DirectoryPage };

export default function Directory({ lib, lang, page }: Props) {
  const zh = lang === "zh";
  const [params, setParams] = useState(() => new URLSearchParams(location.search));
  const [limit, setLimit] = useState(batch);
  const latest = useMemo(() => Math.max(...lib.nodes.map((n) => n.period.end_year)), [lib]);
  const results = useMemo(() => searchAtlas(lib, params, page), [lib, params, page]);
  const people = useMemo(() => (page === "people" ? peopleIndex(lib.nodes) : []), [lib, page]);
  const profiles = useMemo(() => people.filter(results.matchesProfile), [people, results]);
  const { nodes, edges, sources, total, part, overview, query, field, era, kind } = results;
  const count =
    part === "people"
      ? profiles.length
      : part === "nodes"
        ? nodes.length
        : part === "edges"
          ? edges.length
          : part === "sources"
            ? sources.length
            : total;
  const recent = params.get("order") === "recent";
  const featured = page === "people" && !query && !field && !era && !kind;

  useEffect(() => {
    const restore = () => {
      setParams(new URLSearchParams(location.search));
      setLimit(batch);
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function update(next: URLSearchParams, push = false) {
    const url = location.pathname + (next.size ? "?" + next : "") + location.hash;
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
    setParams(next);
    setLimit(batch);
  }
  const apply = (changes: Filters) => update(changeFilters(params, part, changes));
  const explore = (changes: Filters) => update(changeFilters(params, part, changes), true);
  const clear = () => {
    const next = new URLSearchParams();
    if (params.has("lang")) next.set("lang", lang);
    update(next);
  };
  const empty = !count && (
    <section className="dir-empty">
      <h2>{zh ? "没有找到匹配的记录" : "No matching records"}</h2>
      <p>{zh ? "可尝试中英文别名，或放宽筛选条件。" : "Try another name or a broader set of filters."}</p>
      <button onClick={clear}>{zh ? "重置并查看全部" : "Reset and browse all"} →</button>
    </section>
  );
  return (
    <main className={"directory directory-" + page}>
      <div className="dir-title">
        <div className="dir-heading">
          <h1>{titles[page][lang]}</h1>
          <output aria-live="polite" aria-atomic="true">
            {count.toLocaleString(lang)} {zh ? "条记录" : count === 1 ? "record" : "records"}
          </output>
        </div>
        <div className="dir-search" role="search">
          <svg
            viewBox="0 0 24 24"
            width="21"
            height="21"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            id="directory-search"
            type="search"
            name="q"
            aria-label={titles[page][lang]}
            placeholder={hints[page][lang]}
            value={params.get("q") ?? ""}
            onChange={(e) => apply({ q: e.target.value })}
          />
          {params.get("q") ? (
            <button
              aria-label={zh ? "清空关键词" : "Clear query"}
              onClick={() => {
                apply({ q: "" });
                document.getElementById("directory-search")?.focus();
              }}
            >
              ×
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </div>
      </div>
      <IndexTools {...{ page, params, lang, latest, results, apply, clear }} />
      {overview && (
        <Overview nodes={nodes} lang={lang} choose={(field, era) => explore({ part: "nodes", field, era })} />
      )}
      {featured && <Portraits people={people} lang={lang} open={(name) => explore({ q: name })} />}
      {page === "search" && (
        <div className="dir-actions">
          {part === "nodes" && count > 0 && (
            <button className="chronological-order" onClick={() => apply({ order: recent ? "" : "recent" })}>
              {recent ? (zh ? "由近及远 ↓" : "Newest first ↓") : zh ? "由古至今 ↑" : "Oldest first ↑"}
            </button>
          )}
          <a href="/graph.json" download="graph.json">
            {zh ? "下载图谱" : "Download"} · JSON ↓
          </a>
        </div>
      )}
      {page === "people" && <PeopleList people={profiles.slice(0, limit)} lang={lang} />}
      {page === "sources" && <SourcesIndex {...{ results, lang, limit, apply }}>{empty}</SourcesIndex>}
      {page === "search" && <SearchList {...{ lib, results, lang, limit, apply }} />}
      {page !== "sources" && empty}
      {count > limit && (
        <button className="more" onClick={() => setLimit(limit + batch)}>
          {zh ? "显示更多" : "Show more"}{" "}
          <span>
            {limit} / {count}
          </span>{" "}
          ↓
        </button>
      )}
    </main>
  );
}
