import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { disciplineFor } from "../lib/disciplines";
import { cardHeight, cardWidth, laneX, width, type Scene } from "../lib/stories";
import { route } from "../lib/scene";
import { dateLabel, familyLabels, modeLabels, symbol, type Lang } from "../lib/text";
import { CelestialSphere, Glyph } from "./Illustration";

type Props = {
  scene: Scene; lang: Lang; selected: string;
  select: (id: string) => void; center?: string;
};

export function Diagram({ scene, lang, selected, select, center }: Props) {
  const viewport = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [base, setBase] = useState(1);
  const [hover, setHover] = useState("");
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 700px)").matches);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const scale = base * zoom;
  const zh = lang === "zh";
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const resize = new ResizeObserver(([{contentRect}]) => {
      const fit = Math.min(contentRect.width / width, contentRect.height / scene.height, 1.45);
      setBase(Math.max(el.clientWidth < 700 ? 0.70 : 0.75, fit));
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, [scene, compact]);
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const point = center && scene.positions.get(center);
    el.scrollLeft = (point ? point.x : width / 2) * scale - el.clientWidth / 2;
    el.scrollTop = point ? point.y * scale - el.clientHeight / 2 : 0;
  }, [scale, scene, center, compact]);

  const active = hover || selected;
  const proof = scene.columns.length > 0 && scene.edges.find(e =>
    e.from === "math.ancient.euclid-elements" && e.to === "physics.early-modern.newton-principia");
  const name = (id: string) => scene.nodes.find(n => n.id === id)!.title[lang];
  return <>
    {compact ? <div className="chronology">
      {scene.nodes.map(node => <section key={node.id}>
        <button className="step" aria-pressed={node.id === selected} onClick={() => select(node.id)}>
          <Glyph id={node.id}/>
          <span><small>{dateLabel(node.period, lang)} · {disciplineFor(node.field[0])![lang]}</small>
          <b>{node.title[lang]}</b></span>
        </button>
        {scene.edges.filter(e => e.from === node.id).map(e => <button key={e.id}
          className="next-step" onClick={() => select(e.id)} aria-pressed={e.id === selected}>
          {familyLabels[e.relation_family[0]][lang]} {symbol(e)} {name(e.to)}
        </button>)}
      </section>)}
    </div> : <div className="viewport" ref={viewport}
      onPointerDown={e => {
        if (e.pointerType !== "mouse" || e.button !== 0 || (e.target as Element).closest("button,[role=button]")) return;
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
      }}
      onPointerMove={e => {
        const start = drag.current;
        if (!start) return;
        e.currentTarget.scrollTo(start.left + start.x - e.clientX, start.top + start.y - e.clientY);
      }}
      onLostPointerCapture={() => drag.current = null}>
      <div className="surface" style={{ width: width * scale, height: scene.height * scale }}>
        <div className="drawing" style={{ width, height: scene.height, transform: "scale(" + scale + ")" }}>
          {scene.columns.map((col, i) => <div key={col.en} className="lane" style={{left:laneX(i)}}><span>{col[lang]}</span></div>)}
          {proof && <CelestialSphere/>}
          <svg className="threads" width={width} height={scene.height} aria-label={zh ? "历史关系" : "Connections"}>
            <defs>{["plain","active"].map(key => <marker key={key} id={key} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path fill={key === "plain" ? "#788b84" : "#bd4a30"} d="M0 0L8 4L0 8L2 4Z"/>
            </marker>)}</defs>
            {scene.edges.map(edge => {
              const from = scene.positions.get(edge.from)!;
              const to = scene.positions.get(edge.to)!;
              const emphasized = [edge.from, edge.to, edge.id].includes(active);
              const sign = symbol(edge);
              const label = name(edge.from) + " " + sign + " " + name(edge.to) + " · " + modeLabels[edge.relation_mode][lang];
              const marker = emphasized ? "url(#active)" : "url(#plain)";
              const path = route(from, to, scene.columns.length > 0);
              return <g key={edge.id} role="button" tabIndex={0} aria-label={label}
                className={"thread" + (emphasized ? " hot" : "")}
                onMouseEnter={() => setHover(edge.id)} onMouseLeave={() => setHover("")}
                onKeyDown={e => {if (e.key === "Enter" || e.key === " ") {e.preventDefault(); select(edge.id);}}}
                onClick={() => select(edge.id)}>
                <title>{label}</title>
                <path className="target" d={path}/>
                <path d={path} className="line" strokeDasharray={sign === "⋯" || edge.pending ? "5 5" : undefined}
                  markerStart={sign === "←" ? marker : undefined} markerEnd={sign === "→" ? marker : undefined}/>
                {scene.columns.length > 0 && Math.abs(from.x - to.x) > 500 &&
                  <text className="edge-label" x={260} y={to.y + 5}>{modeLabels[edge.relation_mode][lang]} · {familyLabels[edge.relation_family[0]][lang]}</text>}
                {from.x === to.x && Math.abs(to.y - from.y) < 320 && scene.columns.length > 0 &&
                  <text className="edge-label" x={from.x + 12} y={(from.y + to.y) / 2 + 4}>{familyLabels[edge.relation_family[0]][lang]}</text>}
              </g>;
            })}
          </svg>
          {proof && <button className="bridge" onClick={() => select(proof.id)}
            onMouseEnter={() => setHover(proof.id)} onMouseLeave={() => setHover("")}>
            <span>{zh ? "跨学科联系" : "Across disciplines"}　↗</span>
            <b>{zh ? "从《原本》到《原理》" : "Elements to Principia"}</b>
            <p>{zh ? "一条几何证明的次序，怎样成为力学论证的范本？" : "How did the order of a proof become a model for mechanics?"}</p>
          </button>}
          {scene.nodes.map(node => {
            const p = scene.positions.get(node.id)!;
            const field = disciplineFor(node.field[0])!;
            const activeEdge = scene.edges.find(edge => edge.id === active);
            return <button className="event" key={node.id} aria-pressed={node.id === selected}
              data-connected={activeEdge && [activeEdge.from, activeEdge.to].includes(node.id)}
              style={{ left: p.x - cardWidth/2, top: p.y - cardHeight/2, width: cardWidth, height: cardHeight,
                "--field": field.color } as CSSProperties}
              title={node.title[lang] + " · " + field[lang]}
              onClick={() => select(node.id)}
              onMouseEnter={() => setHover(node.id)} onMouseLeave={() => setHover("")}>
              <Glyph id={node.id}/>
              <span><small>{dateLabel(node.period, lang)}</small>
                <b>{zh && node.id === "physics.early-modern.newton-principia" ? "牛顿《原理》" : node.title[lang]}</b>
              </span>
            </button>;
          })}
        </div>
      </div>
    </div>}
    <div className="map-foot">
      <div className="key">
        <span>{zh ? "时间 ↓" : "Time ↓"}</span>
        <span>{scene.nodes.length} {zh ? "节点" : "nodes"}　{scene.edges.length} {zh ? "关系" : "links"}</span>
        {!compact && <span className="tip">{zh ? "点击连线，阅读关系" : "Select a line to read it"}</span>}
      </div>
      <button className="change-view" onClick={() => setCompact(!compact)}>
        {compact ? (zh ? "看连线图" : "Diagram") : (zh ? "按时间读" : "Timeline")}
      </button>
      {!compact && <div className="zoom">
        <button disabled={zoom <= .5} onClick={() => setZoom(v => v - .25)} aria-label={zh ? "缩小" : "Zoom out"}>−</button>
        <button onClick={() => setZoom(1)} title={zh ? "重置缩放" : "Reset zoom"}>{Math.round(zoom*100)}%</button>
        <button disabled={zoom >= 2} onClick={() => setZoom(v => v + .25)} aria-label={zh ? "放大" : "Zoom in"}>+</button>
      </div>}
    </div>
  </>;
}
