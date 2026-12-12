import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { hitTest, paint, project, type Highlight, type HitMap } from "../lib/atlasPaint";
import { dateLabel, modeLabels, symbol, type Lang } from "../lib/text";
import {
  fullView,
  lanes,
  periods,
  periodEnd,
  safeView,
  zoomAt,
  type Camera,
  type Point,
  type World,
} from "../lib/world";
import { Compass, Instrument } from "./Instruments";

type Props = {
  world: World;
  lang: Lang;
  camera: Camera;
  move: (c: Camera) => void;
  selected: string;
  select: (id: string) => void;
  highlight: (id: string) => Highlight;
  field: string;
  choose: (field: string) => void;
  visible: Set<string> | null;
};

function midpoint(points: Map<number, Point>) {
  const [a, b = a] = [...points.values()];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)) };
}

export function WorldCanvas({
  world,
  lang,
  camera,
  move,
  selected,
  select,
  highlight,
  field,
  choose,
  visible,
}: Props) {
  const zh = lang === "zh";
  const canvas = useRef<HTMLCanvasElement>(null);
  const map = useRef<HitMap>({ dots: [], names: [], strokes: [] });
  const [{ w, h }, size] = useState({ w: 0, h: 0 });
  const [over, hover] = useState<{ id: string; x: number; y: number }>();
  const pointers = useRef(new Map<number, Point>());
  const dragged = useRef(false);
  const initial = useRef({ x: 0, y: 0, id: "" });
  const hoveredName = useRef<HitMap["names"][number] | undefined>(undefined);
  const cameraRef = useRef(camera);
  const [moving, setMoving] = useState(false);
  const settle = useRef<number>(0);
  const gesture = useCallback(
    (next: Camera) => {
      const current = cameraRef.current;
      if (current.x === next.x && current.y === next.y && current.z === next.z && current.rows === next.rows)
        return;
      cameraRef.current = next;
      setMoving(true);
      window.clearTimeout(settle.current);
      settle.current = window.setTimeout(() => setMoving(false), 115);
      move(next);
    },
    [move],
  );
  const { sy, x, y } = project(camera, w, h);
  const active = useMemo(() => highlight(selected), [selected, highlight]);
  const focusId = active.nodes.size ? selected : over?.id || "";
  const focus = useMemo(
    () => (focusId === selected ? active : highlight(focusId)),
    [focusId, selected, active, highlight],
  );

  useLayoutEffect(() => {
    const el = canvas.current!;
    const resize = new ResizeObserver(() => size({ w: el.clientWidth, h: el.clientHeight }));
    resize.observe(el);
    function onWheel(e: WheelEvent) {
      e.preventDefault();
      hover(undefined);
      const c = cameraRef.current;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      const next = zoomAt(c, c.z * Math.exp(-dy * (e.ctrlKey ? 0.012 : 0.0023)), {
        x: e.offsetX / el.clientWidth,
        y: e.offsetY / el.clientHeight,
      });
      gesture(next);
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      resize.disconnect();
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settle.current);
    };
  }, [gesture]);

  useLayoutEffect(() => {
    cameraRef.current = camera;
    if (w && h)
      map.current = paint(canvas.current!, world, camera, w, h, lang, focus, focusId, field, visible, moving);
  }, [world, camera, w, h, lang, focus, focusId, field, visible, moving]);
  useLayoutEffect(() => {
    hover(undefined);
    hoveredName.current = undefined;
  }, [camera, selected, field, visible, w, h]);

  const hit = (point: Point, touch = false) =>
    hitTest(canvas.current!.getContext("2d")!, map.current, point, touch);
  const node = over && world.byId.get(over.id)?.node;
  const strand = over && world.byEdge.get(over.id);
  const tipWidth = Math.min(272, w - 10);
  const ticks = world.ticks.filter(
    (t) => Number.isInteger(t.year) && t.year !== 0 && x(t.x) > 26 && x(t.x) < w - 36,
  );
  const shown: typeof ticks = [];
  if (camera.z > 2.3)
    for (const tick of ticks) {
      const prev = shown[shown.length - 1];
      if (!prev || x(tick.x) - x(prev.x) > 85) shown.push(tick);
    }

  return (
    <div className="world-plot">
      <button className="corner" onClick={() => move(fullView)} title={zh ? "显示全图" : "Fit map"}>
        <Compass />
        <span>{zh ? "学科" : "Fields"}</span>
      </button>
      <div className="epochs">
        {periods.map((period, i) => {
          const left = x(period.left),
            right = x(periodEnd(i));
          if (right < 0 || left > w) return null;
          const extent = Math.min(right, w) - Math.max(left, 0);
          if (camera.z > 1 && extent < Math.min(w * 0.09, 64)) return null;
          return (
            <button
              key={period.zh}
              style={{ left: Math.max(0, left), width: Math.max(0, extent) }}
              title={period[lang]}
              aria-label={period[lang]}
              onClick={() =>
                move(
                  safeView({
                    ...fullView,
                    x: (period.left + periodEnd(i)) / 2,
                    z: 0.95 / (periodEnd(i) - period.left),
                  }),
                )
              }
            >
              {extent > 20 && (
                <b>
                  {!zh && extent < 49
                    ? ["Early", "Ant.", "Med.", "Mod.", "Ind.", "Info.", "21st"][i]
                    : extent < (zh ? 75 : 105)
                      ? (zh
                          ? ["远古", "古典", "中古", "近代", "工业", "信息", "当代"]
                          : ["Early", "Ancient", "Middle", "Modern", "Industry", "Digital", "21st"])[i]
                      : period[lang]}
                </b>
              )}
              {camera.z <= 2.3 && extent > 23 && left > -5 && (
                <small>
                  {extent < 72 ? ["", "−600", "500", "1450", "1800", "1945", "2001"][i] : period.date[zh ? 0 : 1]}
                </small>
              )}
            </button>
          );
        })}
        {shown.map((t) => (
          <small className="year-tick" key={t.year} style={{ left: x(t.x) }}>
            {t.year < 0 ? (zh ? "前 " + Math.abs(t.year) : Math.abs(t.year) + " BCE") : t.year}
          </small>
        ))}
        {x(1) <= w + 2 && camera.z <= 2.3 && w > 650 && <small className="latest">{world.latest}</small>}
      </div>
      <div className="world-fields">
        {lanes.map((f, i) => (
          <button
            key={f.id}
            title={f[lang]}
            aria-label={f[lang]}
            aria-pressed={field === f.id}
            style={{ top: y((i + 0.5) / lanes.length), color: f.color, maxHeight: sy / lanes.length }}
            onClick={() => choose(f.id)}
          >
            <Instrument index={i} />
            <span>{zh ? f.name : f.short}</span>
          </button>
        ))}
      </div>
      <div className="net">
        <canvas
          ref={canvas}
          tabIndex={0}
          aria-label={
            zh
              ? "科技史全图。方向键平移，加减键缩放，Home 回到全图。可通过搜索定位事件。"
              : "Technology atlas. Arrow keys pan, plus and minus zoom, Home fits all. Search to locate an event."
          }
          style={{ cursor: over ? "pointer" : "grab" }}
          onKeyDown={(e) => {
            const c = cameraRef.current;
            const offset: Record<string, number[]> = {
              ArrowLeft: [-1, 0],
              ArrowRight: [1, 0],
              ArrowDown: [0, 1],
              ArrowUp: [0, -1],
            };
            if (offset[e.key]) {
              e.preventDefault();
              move(
                safeView({
                  ...c,
                  x: c.x + (offset[e.key][0] * 0.15) / c.z,
                  y: c.y + (offset[e.key][1] * 0.15) / c.rows,
                }),
              );
            }
            if (["+", "=", "-"].includes(e.key))
              move(zoomAt(c, c.z * (e.key === "-" ? 1 / 1.45 : 1.45), { x: 0.5, y: 0.5 }));
            if (e.key === "Home") move(fullView);
          }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            const point = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
            e.currentTarget.setPointerCapture(e.pointerId);
            pointers.current.set(e.pointerId, point);
            initial.current = { ...point, id: over?.id ?? hit(point, e.pointerType === "touch") };
            dragged.current = pointers.current.size > 1;
            hover(undefined);
          }}
          onPointerMove={(e) => {
            const point = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
            const down = pointers.current;
            if (!down.has(e.pointerId)) {
              if (e.pointerType === "touch") return;
              const box = hoveredName.current;
              const inBox =
                box &&
                point.x >= box.x &&
                point.x <= box.x + box.w &&
                point.y >= box.y &&
                point.y <= box.y + box.h;
              const id = inBox ? box.id : hit(point);
              if (!inBox) hoveredName.current = map.current.names.find((b) => b.id === id);
              hover(id ? { id, ...point } : undefined);
              return;
            }
            const before = midpoint(down);
            if (!dragged.current && Math.hypot(point.x - initial.current.x, point.y - initial.current.y) < 4)
              return;
            dragged.current = true;
            down.set(e.pointerId, point);
            const after = midpoint(down);
            const v = cameraRef.current;
            const zoomed = zoomAt(v, (v.z * after.distance) / before.distance, {
              x: before.x / w,
              y: before.y / h,
            });
            const next = safeView({
              ...zoomed,
              x: zoomed.x + (before.x - after.x) / (w * zoomed.z),
              y: zoomed.y + (before.y - after.y) / (h * zoomed.rows),
            });
            gesture(next);
          }}
          onLostPointerCapture={(e) => pointers.current.delete(e.pointerId)}
          onPointerLeave={() => {
            hover(undefined);
            hoveredName.current = undefined;
          }}
          onPointerUp={(e) => {
            if (!pointers.current.delete(e.pointerId) || dragged.current) return;
            const id = initial.current.id;
            if (id) select(id);
          }}
          onDoubleClick={(e) => {
            const p = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
            if (!hit(p)) move(zoomAt(camera, camera.z * 2, { x: p.x / w, y: p.y / h }));
          }}
        />
        {over && (node || strand) && (
          <div
            className="map-pop"
            style={{
              width: tipWidth,
              top: Math.max(4, Math.min(h - 140, over.y > h * 0.55 ? over.y - 145 : over.y + 18)),
              left: Math.max(4, Math.min(w - tipWidth - 4, over.x + 18)),
            }}
          >
            {node && (
              <>
                <small>
                  {dateLabel(node.period, lang)}　·　{lanes[world.byId.get(node.id)!.lane][lang]}
                </small>
                <b>{node.title[lang]}</b>
                <p>{node.summary?.[lang]}</p>
              </>
            )}
            {strand && (
              <>
                <small>
                  {modeLabels[strand.link.relation_mode][lang]}
                  {strand.link.pending && (zh ? " · 待查证" : " · Unlocated")}
                </small>
                <b>
                  {strand.a.node.title[lang]} {symbol(strand.link)} {strand.b.node.title[lang]}
                </b>
                <p>{strand.link.notes[0][lang]}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
