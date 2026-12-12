import { useEffect, useMemo, useRef, useState } from "react";
import { matchesNode, type Library } from "../lib/atlas";
import { dateLabel, type Lang } from "../lib/text";

export function MapSearch({ lib, lang, select }: { lib: Library; lang: Lang; select: (id: string) => void }) {
  const zh = lang === "zh";
  const [query, setQuery] = useState("");
  const [open, show] = useState(false);
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const hits = useMemo(
    () =>
      term
        ? lib.nodes
            .filter((n) => matchesNode(n, term))
            .sort(
              (a, b) =>
                Number(b.title[lang].toLowerCase().includes(term)) -
                Number(a.title[lang].toLowerCase().includes(term)),
            )
            .slice(0, 7)
        : [],
    [lib, lang, term],
  );
  function pick(id: string) {
    show(false);
    setQuery("");
    input.current?.blur();
    select(id);
  }
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        show(true);
        input.current?.focus();
      }
      if (e.key === "Escape") {
        show(false);
        input.current?.blur();
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <div
      className={"locate" + (open ? " expanded" : "")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
    >
      <button
        type="button"
        aria-label={zh ? "搜索定位" : "Find an event"}
        onClick={() => {
          show(true);
          input.current?.focus();
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l6 6" />
        </svg>
      </button>
      <input
        type="search"
        ref={input}
        aria-label={zh ? "在图上定位" : "Locate on map"}
        value={query}
        placeholder={zh ? "搜索事件、人物…" : "Find events or people…"}
        onFocus={() => show(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setIndex(0);
          show(true);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Enter" && term && !hits.length)
            location.assign("/search/?q=" + encodeURIComponent(query));
          if (e.key === "Enter" && hits[index]) {
            e.preventDefault();
            pick(hits[index].id);
          }
          if (hits.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            const next = (index + (e.key === "ArrowUp" ? -1 : 1) + hits.length) % hits.length;
            setIndex(next);
            e.currentTarget.parentElement
              ?.querySelectorAll(".locate-hits button")
              [next]?.scrollIntoView({ block: "nearest" });
          }
        }}
      />
      <kbd>/</kbd>
      {open && (
        <div className="locate-hits">
          {!term && (
            <small>{zh ? "输入名称或关键词，回车定位。" : "Enter a name or keyword and press Return."}</small>
          )}
          {hits.map((n, i) => (
            <button key={n.id} className={i === index ? "current" : ""} onClick={() => pick(n.id)}>
              <span>{n.title[lang]}</span>
              <small>{dateLabel(n.period, lang)}</small>
            </button>
          ))}
          {term && !hits.length && <small>{zh ? "没有匹配的事件" : "No matching event"}</small>}
          <a href={"/search/?q=" + encodeURIComponent(query)}>
            {zh ? "搜索全部条目、关系与文献" : "Search entries, links and sources"} ↗
          </a>
        </div>
      )}
    </div>
  );
}
