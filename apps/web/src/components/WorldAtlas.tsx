import { createPortal } from "react-dom";
import type { Library } from "../lib/atlas";
import type { Lang } from "../lib/text";
import { lanes } from "../lib/world";
import { Inspector } from "./Inspector";
import { WorldCanvas } from "./WorldCanvas";
import { MapSearch } from "./MapSearch";
import { MapToolbar } from "./MapToolbar";
import { RouteReader } from "./RouteReader";
import { useAtlasView } from "./useAtlasView";
import "../styles/world.css";

export default function WorldAtlas({ lib, lang }: { lib: Library; lang: Lang }) {
  const zh = lang === "zh";
  const view = useAtlasView(lib, lang);
  const {
    world,
    camera,
    move,
    invalid,
    selected,
    route,
    field,
    path,
    visible,
    highlight,
    record,
    preview,
    previewStep,
    picking,
    pickEndpoint,
    hidden,
    hide,
    immersive,
    reset,
    select,
    close,
    updateRoute,
    filter,
    inspect,
  } = view;
  const panel = !!record || !!route;
  const search = document.getElementById("map-search");
  const discipline = lanes.find((lane) => lane.id === field);
  const count = field ? lib.nodes.filter((n) => n.field.some((f) => f === field)).length : lib.nodes.length;
  return (
    <main className={"atlas world" + (panel && !hidden ? " showing" : "") + (immersive ? " immersive" : "")}>
      {search && createPortal(<MapSearch lib={lib} lang={lang} select={select} />, search)}
      <section className="world-map">
        <header className="frontispiece">
          <div>
            <div className="folio-kicker">
              {zh ? "History of Science & Technology" : "From antiquity to " + world.latest}
            </div>
            <h1>{zh ? "人类科技史" : "Science & Technology"}</h1>
            <div className="world-count">
              {discipline ? (
                <button onClick={() => filter({ field: "" })}>{discipline[lang]} ×</button>
              ) : (
                <span>
                  <b>{lanes.length}</b>
                  {zh ? "个学科" : "fields"}
                </span>
              )}
              <span>
                <b>{count}</b>
                {zh ? "个事件" : "events"}
              </span>
              <span>
                <b>{visible?.size ?? lib.edges.length}</b>
                {zh ? "条联系" : "links"}
              </span>
            </div>
          </div>
          <img src="/panorama.webp" width="1720" height="586" alt="" draggable={false} />
        </header>
        {invalid && (
          <button className="notice" onClick={reset}>
            {zh ? "该记录未公开或不存在。关闭 ×" : "Record unavailable. Dismiss ×"}
          </button>
        )}
        <WorldCanvas
          world={world}
          lang={lang}
          camera={camera}
          move={move}
          selected={selected || (!hidden ? preview : "")}
          select={select}
          highlight={highlight}
          field={field}
          choose={(id) => filter({ field: field === id ? "" : id })}
          visible={visible}
        />
        {panel && (
          <button
            className="panel-toggle"
            onClick={() => {
              previewStep("");
              hide(!hidden);
            }}
            aria-label={hidden ? (zh ? "查看详情" : "Show details") : zh ? "收起详情" : "Hide details"}
            title={hidden ? (zh ? "查看详情" : "Show details") : zh ? "收起详情" : "Hide details"}
          >
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d={hidden ? "m12 5-5 5 5 5" : "m8 5 5 5-5 5"} />
            </svg>
          </button>
        )}
        <MapToolbar view={view} lang={lang} />
      </section>
      {!hidden && record && (
        <Inspector
          key={selected}
          record={record}
          lib={lib}
          lang={lang}
          select={select}
          inRoute={!!route}
          close={close}
          explore={(id) => location.assign("/graph/?focus=" + id)}
        />
      )}
      {!hidden && !record && route && (
        <RouteReader
          lib={lib}
          lang={lang}
          query={route}
          path={path}
          picking={picking}
          pick={(side) => {
            view.immerse(false);
            pickEndpoint(side);
            search?.querySelector("input")?.focus();
          }}
          update={updateRoute}
          close={close}
          preview={previewStep}
          select={inspect}
        />
      )}
    </main>
  );
}
