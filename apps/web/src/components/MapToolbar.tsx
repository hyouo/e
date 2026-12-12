import { useEffect, useRef } from "react";
import type { Lang } from "../lib/text";
import { lanes, safeView, fullView, zoomAt, type Camera, type World } from "../lib/world";
import { relationGroups } from "../lib/relations";
import { prepareCanvas } from "../lib/atlasPaint";
import type { AtlasView } from "./useAtlasView";

function Navigator({
  world,
  camera,
  move,
  lang,
}: {
  world: World;
  camera: Camera;
  move: (c: Camera) => void;
  lang: Lang;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const resize = new ResizeObserver(() => {
      const w = el.clientWidth,
        h = el.clientHeight;
      const ctx = prepareCanvas(el, w, h);
      for (const site of world.sites) {
        ctx.fillStyle = lanes[site.lane].color;
        ctx.fillRect(site.x * w, site.y * h, 1.4, 1.25);
      }
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, [world]);
  function seek(e: React.PointerEvent<HTMLCanvasElement>) {
    const { clientWidth: w, clientHeight: h } = e.currentTarget;
    move(safeView({ ...camera, x: e.nativeEvent.offsetX / w, y: e.nativeEvent.offsetY / h }));
  }
  const yZoom = camera.rows;
  return (
    <div className="map-mini" title={lang === "zh" ? "点击或拖动定位" : "Click or drag to navigate"}>
      <canvas
        ref={ref}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          seek(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e);
        }}
      />
      <div
        style={{
          left: (camera.x - 0.5 / camera.z) * 100 + "%",
          top: (camera.y - 0.5 / yZoom) * 100 + "%",
          width: 100 / camera.z + "%",
          height: 100 / yZoom + "%",
        }}
      />
    </div>
  );
}

export function MapToolbar({ view, lang }: { view: AtlasView; lang: Lang }) {
  const zh = lang === "zh";
  const {
    world,
    camera,
    move,
    group,
    filter,
    route,
    updateRoute,
    reset,
    selected,
    guide,
    showGuide,
    immersive,
    immerse,
  } = view;
  const expandLabel = immersive ? (zh ? "退出专注模式" : "Exit focus mode") : zh ? "专注模式" : "Focus mode";
  const routeLabel = route ? (zh ? "退出寻路" : "Exit route") : zh ? "两点寻路" : "Trace route";
  const zoom = (by: number) => move(zoomAt(camera, camera.z * by, { x: 0.5, y: 0.5 }));
  return (
    <footer className="world-foot">
      <div className="world-controls">
        <label className="link-filter">
          <svg viewBox="0 0 24 24">
            <path d="M3 7h5m5 0h8M3 17h9m5 0h4" />
            <circle cx="10" cy="7" r="2.6" />
            <circle cx="15" cy="17" r="2.6" />
          </svg>
          <select
            aria-label={zh ? "筛选关系" : "Filter connections"}
            value={group}
            onChange={(e) => filter({ group: e.target.value })}
          >
            <option value="">{zh ? "全部联系" : "All links"}</option>
            <option value="cross">{zh ? "跨学科联系" : "Across fields"}</option>
            {Object.entries(relationGroups).map(([k, g]) => (
              <option key={k} value={k}>
                {g.label[lang]}
              </option>
            ))}
          </select>
          <svg viewBox="0 0 16 16">
            <path d="m4 6 4 4 4-4" />
          </svg>
        </label>
        <button
          className="trace"
          title={routeLabel}
          aria-label={routeLabel}
          aria-pressed={!!route}
          onClick={() =>
            route
              ? reset()
              : updateRoute({ from: world.byId.has(selected) ? selected : "", to: "", directed: false })
          }
        >
          <svg viewBox="0 0 24 24">
            <circle cx="5" cy="18" r="2.6" />
            <circle cx="19" cy="6" r="2.6" />
            <path d="M8 18h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8" />
          </svg>
          {routeLabel}
        </button>
      </div>
      {camera.z > 1 ? (
        <Navigator world={world} camera={camera} move={move} lang={lang} />
      ) : (
        <div className="legend">
          <span>{zh ? "重点事件" : "Landmark"}</span>
          <span>{zh ? "事件" : "Event"}</span>
          <span>{zh ? "联系" : "Link"}</span>
          <span>{zh ? "比较或待证" : "Comparison or tentative"}</span>
        </div>
      )}
      <div className="world-zoom">
        <div className="scale-tools">
          <button aria-label={zh ? "缩小" : "Zoom out"} disabled={camera.z <= 1} onClick={() => zoom(1 / 1.5)}>
            −
          </button>
          <button onClick={() => move(fullView)} title={zh ? "重置缩放" : "Reset zoom"}>
            {Math.round(camera.z * 100)}%
          </button>
          <button aria-label={zh ? "放大" : "Zoom in"} disabled={camera.z >= 40} onClick={() => zoom(1.5)}>
            +
          </button>
        </div>
        <button className="fit-world" title={zh ? "回到全图" : "Fit all"} onClick={reset}>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="7.3" />
            <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
            <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          </svg>
          <span>{zh ? "全图" : "Fit"}</span>
        </button>
        <button
          className="focus-mode"
          title={expandLabel}
          aria-label={expandLabel}
          aria-pressed={immersive}
          onClick={() => immerse(!immersive)}
        >
          <svg viewBox="0 0 24 24">
            <path
              d={immersive ? "M9 3v6H3M15 3v6h6M15 21v-6h6M9 21v-6H3" : "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"}
            />
          </svg>
        </button>
        <button
          className="map-help"
          aria-label={zh ? "如何读图" : "How to read"}
          aria-expanded={guide}
          title={zh ? "如何读图" : "How to read"}
          onClick={() => showGuide(!guide)}
        >
          ?
        </button>
      </div>
      {guide && (
        <div className="how-to">
          <button className="close-panel" aria-label={zh ? "关闭" : "Close"} onClick={() => showGuide(false)}>
            ×
          </button>
          <b>{zh ? "怎样读这张图" : "Reading this map"}</b>
          <p>
            {zh
              ? "向右读时间，向下看学科。圆点代表事件，带外圈的点是重点事件。年代按事件密度展开，间距不代表时长。"
              : "Time runs to the right. Spacing follows event density, not elapsed years. Dots mark events. Rings mark landmarks."}
          </p>
          <p>
            {zh
              ? "指向事件可看相邻联系。点曲线读证据，虚线表示回顾比较、推测或待查证。箭头标记关系方向。"
              : "Hover to highlight neighbours. Choose a curve for its evidence. Dashes mark retrospective, speculative or unlocated links. Arrows give direction."}
          </p>
          <p>
            {zh
              ? "点学科名可筛选，点时代可放大。滚轮或双指缩放，拖动平移，缩放后可用小图快速定位。"
              : "Choose a field to filter or an era to zoom. Wheel or pinch to zoom, drag to pan, and use the miniature to navigate."}
          </p>
        </div>
      )}
    </footer>
  );
}
