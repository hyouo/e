import type { Library } from "../lib/atlas";
import { dateLabel, familyLabels, modeLabels, symbol, type Lang } from "../lib/text";
import { routes, type Trail } from "../lib/world";
import type { RouteQuery } from "../lib/worldState";
import { Plate } from "./Instruments";
export function RouteReader({
  lib,
  lang,
  path,
  query,
  update,
  select,
  close,
  preview,
  picking,
  pick,
}: {
  lib: Library;
  lang: Lang;
  path: Trail | undefined;
  query: RouteQuery;
  update: (q: RouteQuery) => void;
  select: (id: string) => void;
  close: () => void;
  preview: (id: string) => void;
  picking?: "from" | "to";
  pick: (side: "from" | "to") => void;
}) {
  const zh = lang === "zh";
  const { from, to, directed } = query;
  const title = (id: string) => lib.byId.get(id)!.title[lang];
  return (
    <aside className="inspector route-reader">
      <div className="inspector-head">
        <span className="eyebrow">{zh ? "在图上选择起点与终点" : "Pick two points on the map"}</span>
        <button className="close-panel" onClick={close} aria-label={zh ? "关闭寻路" : "Close route"}>
          ×
        </button>
      </div>
      <h2>{zh ? "追踪两点之间的联系" : "Trace a route"}</h2>
      <div className="inspector-content" key={from + to + directed}>
        <div className="route-pair">
          <button aria-pressed={picking === "from"} onClick={() => pick("from")}>
            A　{from ? title(from) : zh ? "选择起点" : "Choose start"}
          </button>
          <button aria-pressed={picking === "to"} onClick={() => pick("to")}>
            B　{to ? title(to) : zh ? "选择终点" : "Choose end"}
          </button>
        </div>
        <label>
          <input
            type="checkbox"
            checked={directed}
            onChange={(e) => update({ ...query, directed: e.target.checked })}
          />
          {zh ? "仅沿箭头方向，排除待查证的关系" : "Follow arrows only, excluding unlocated links"}
        </label>
        {from && from === to ? (
          <p className="notice">{zh ? "起点和终点相同。请选择另一个事件。" : "Choose two different events."}</p>
        ) : from && to ? (
          path ? (
            <>
              <p className="muted">
                {path.edges.length}{" "}
                {zh
                  ? "步。每条关系独立判断，整条路径不代表直接因果。"
                  : "steps. A reading route does not establish causation."}
              </p>
              {path.nodes.map((id, i) => {
                const item = lib.byId.get(id)!;
                const edge = path.edges[i];
                const sign = edge && symbol(edge);
                const arrow = edge?.to === id && sign === "→" ? "←" : edge?.to === id && sign === "←" ? "→" : sign;
                return (
                  <section key={id}>
                    <small>{dateLabel(item.period, lang)}</small>
                    <button className="route-title" onClick={() => select(id)}>
                      {title(id)} ↗
                    </button>
                    {edge && (
                      <button
                        className="route-step"
                        onClick={() => select(edge.id)}
                        onPointerMove={(e) => {
                          if (e.pointerType === "mouse") preview(edge.id);
                        }}
                        onPointerLeave={() => preview("")}
                        onFocus={() => preview(edge.id)}
                        onBlur={() => preview("")}
                      >
                        <b>
                          {arrow}　{familyLabels[edge.relation_family[0]][lang]} ·{" "}
                          {modeLabels[edge.relation_mode][lang]}{" "}
                          {edge.pending && (zh ? " · 待查证" : " · Unlocated")}
                        </b>
                        {edge.notes[0][lang]}
                      </button>
                    )}
                  </section>
                );
              })}
            </>
          ) : (
            <p className="notice">
              {zh
                ? "已公开的关系中未找到符合条件的路径。可重选端点或改变方向限制。"
                : "No published route matches. Try different endpoints or a different direction setting."}
            </p>
          )
        ) : (
          <p className="muted">
            {zh
              ? "点图中的事件，或在顶部搜索框里按名称定位。"
              : "Pick an event on the map or find one by name in the search bar."}
          </p>
        )}
        {(!from || !to || !path) && (
          <div className="route-examples">
            <h3>{zh ? "探索已有路径" : "Explore a route"}</h3>
            {routes.map((r) => (
              <button key={r.from} onClick={() => update({ from: r.from, to: r.to, directed: true })}>
                <Plate index={r.plate} />
                {r[lang]}
                <span>→</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <footer>
        <button onClick={() => update({ from: "", to: "", directed })}>{zh ? "重新选择" : "Clear"}</button>
        <button onClick={() => update({ from: to, to: from, directed })}>
          ⇅　{zh ? "交换起终点" : "Reverse"}
        </button>
      </footer>
    </aside>
  );
}
