import type { Lang } from "./text";
import { familyLabels, modeLabels, symbol } from "./text";
import { laneHeight, laneLine, lanes, periods, type Camera, type Point, type Site, type World } from "./world";

import { captions } from "./landmarks";

type Box = { x: number; y: number; w: number; h: number };
type ScreenSite = Point & {
  site: Site;
  radius: number;
  caption?: string;
  priority: number;
  lit: boolean;
  faint: boolean;
};
type Stroke = { id: string; path: Path2D; bounds: Box };
export type HitMap = { dots: ScreenSite[]; names: (Box & { id: string })[]; strokes: Stroke[] };
export type Highlight = { nodes: Set<string>; edges: Set<string> };

export function project(camera: Camera, w: number, h: number) {
  const sx = w * camera.z,
    sy = h * camera.rows;
  const x = (n: number) => (n - camera.x) * sx + w / 2;
  const y = (n: number) => (n - camera.y) * sy + h / 2;
  return { sx, sy, x, y };
}

function contains(b: Box, x: number, y: number, pad = 0) {
  return x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad;
}

export function hitTest(ctx: CanvasRenderingContext2D, map: HitMap, p: Point, touch: boolean) {
  const label = map.names.find((b) => contains(b, p.x, p.y));
  if (label) return label.id;
  let best = touch ? 15 : 7,
    id = "";
  for (const d of map.dots) {
    const dist = Math.hypot(d.x - p.x, d.y - p.y) - d.radius;
    if (dist < best) {
      best = dist;
      id = d.site.node.id;
    }
  }
  if (id && best <= 2) return id;
  if (id && !touch) return id;
  ctx.save();
  ctx.resetTransform();
  ctx.lineWidth = touch ? 19 : 9;
  for (let i = map.strokes.length - 1; i >= 0; i--) {
    const line = map.strokes[i];
    if (contains(line.bounds, p.x, p.y, 10) && ctx.isPointInStroke(line.path, p.x, p.y)) {
      id = line.id;
      break;
    }
  }
  ctx.restore();
  return id;
}

function arc(a: Point, b: Point, bend: number) {
  const dx = b.x - a.x;
  const length = Math.hypot(dx, b.y - a.y);
  const shift = Math.abs(dx) > 20 ? 0 : Math.min(length / 3, 65);
  const c = { x: a.x + dx * 0.46 + shift, y: a.y + bend };
  const d = { x: b.x - dx * 0.46 + shift, y: b.y + bend };
  const path = new Path2D();
  path.moveTo(a.x, a.y);
  path.bezierCurveTo(c.x, c.y, d.x, d.y, b.x, b.y);
  const x = Math.min(a.x, b.x),
    y = Math.min(a.y, b.y, c.y, d.y);
  return {
    path,
    bounds: { x, y, w: Math.abs(dx) + shift, h: Math.max(a.y, b.y, c.y, d.y) - y },
    mid: { x: (a.x + 3 * c.x + 3 * d.x + b.x) / 8, y: (a.y + 3 * c.y + 3 * d.y + b.y) / 8 },
    angle: Math.atan2(b.y + d.y - c.y - a.y, b.x + d.x - c.x - a.x),
  };
}

export function prepareCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const ratio = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
  if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}

// Preserve dates on the horizontal axis. Separate nearby highlighted markers
// vertically, using the same projection for strokes, labels and pointer hits.
export function spreadFocus(sites: Point[], height: number, spacing: number) {
  const placed: Point[] = [];
  for (const site of sites) {
    let y = site.y;
    if (y >= 0 && y <= height) {
      const nearby = placed.filter((p) => Math.abs(p.x - site.x) < spacing && Math.abs(p.y - y) < spacing * 2.5);
      const clear = (v: number) => nearby.every((p) => Math.hypot(p.x - site.x, p.y - v) >= spacing);
      if (!clear(y)) {
        for (let dy = 1; dy <= spacing * 1.5; dy++) {
          if (y + dy < height - spacing / 2 && clear(y + dy)) {
            y += dy;
            break;
          }
          if (y - dy > spacing / 2 && clear(y - dy)) {
            y -= dy;
            break;
          }
        }
      }
    }
    placed.push({ x: site.x, y });
  }
  return placed;
}

export function paint(
  canvas: HTMLCanvasElement,
  world: World,
  view: Camera,
  w: number,
  h: number,
  lang: Lang,
  focus: Highlight,
  selected: string,
  field: string,
  visibleLinks: Set<string> | null,
  moving: boolean,
): HitMap {
  const ctx = prepareCanvas(canvas, w, h);
  const { x, y, sx, sy } = project(view, w, h);
  const hits: HitMap = { dots: [], names: [], strokes: [] };
  const active = focus.nodes.size > 0;
  const row = sy * laneHeight;
  const level = Math.sqrt(((sx / 1300) * sy) / 670);
  const labels: ScreenSite[] = [];
  const base = (s: Site) => ({ x: x(s.x), y: y(s.y) });
  const ordered = Array.from(focus.nodes);
  const spacing = w < 520 || row < 32 ? 14 : 20;
  const points = spreadFocus(
    ordered.map((id) => base(world.byId.get(id)!)),
    h,
    spacing,
  );
  const positions = new Map(ordered.map((id, i) => [id, points[i]]));
  const pixel = (s: Site) => positions.get(s.node.id) ?? base(s);
  ctx.lineWidth = 1;
  for (const p of periods) {
    const px = Math.round(x(p.left)) + 0.5;
    if (px < 0 || px > w) continue;
    ctx.strokeStyle = "#4543393a";
    ctx.setLineDash([1, 5]);
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, h);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  // Pale bands are unselectable guides. Only evidence links enter the hit map.
  for (const [i, f] of lanes.entries()) {
    const top = y(i * laneHeight);
    if ((field && field !== f.id) || top + row < 0 || top > h) continue;
    ctx.strokeStyle = f.color;
    for (let strand = -3; strand <= 3; strand += moving ? 3 : 1) {
      ctx.globalAlpha = (active ? 0.038 : 0.12) * (1 - Math.abs(strand) * 0.15);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      const step = moving ? 28 : 12;
      for (let px = -4; px <= w + step; px += step) {
        const t = view.x + (px - w / 2) / sx;
        const ripple = 0.113 * Math.sin(t * 21 - i + strand * 0.82) + 0.055 * Math.cos(t * 37 + i + strand * 0.63);
        const py = y(laneLine(i, t)) + Math.min(row, 115) * (ripple + 0.028 * strand);
        if (px === -4) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  const hotLines: typeof world.strands = [];
  for (const s of world.strands) {
    if (visibleLinks && !visibleLinks.has(s.link.id)) continue;
    if (focus.edges.has(s.link.id)) {
      hotLines.push(s);
      continue;
    }
    drawLink(s, false);
  }
  for (const s of hotLines) drawLink(s, true);
  function drawLink({ a, b, link }: World["strands"][number], lit: boolean) {
    const start = pixel(a),
      end = pixel(b);
    if (
      Math.max(start.x, end.x) < -75 ||
      Math.min(start.x, end.x) > w + 75 ||
      Math.max(start.y, end.y) < -90 ||
      Math.min(start.y, end.y) > h + 90
    )
      return;
    const cross = a.lane !== b.lane;
    const side = a.lane === 0 ? 1 : a.lane === lanes.length - 1 ? -1 : start.y > end.y ? 1 : -1;
    const bend = cross ? 0 : Math.min(80, Math.abs(end.x - start.x) * 0.2, row * 0.48) * side;
    const { path, bounds, mid, angle } = arc(start, end, bend);
    const faint = active && !lit;
    const sign = symbol(link);
    const tentative = link.pending || sign === "⋯";
    ctx.lineWidth = lit ? (selected === link.id ? 2.8 : 1.85) : Math.min(1.6, 0.85 + level * 0.17);
    ctx.globalAlpha = lit ? 1 : faint ? 0.085 : cross ? (visibleLinks ? 0.58 : 0.26) : 0.53;
    if (!lit && cross && !faint && !moving) {
      const grad = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
      grad.addColorStop(0, lanes[a.lane].color);
      grad.addColorStop(1, lanes[b.lane].color);
      ctx.strokeStyle = grad;
    } else ctx.strokeStyle = lit ? "#b94428" : lanes[a.lane].color;
    if (tentative) ctx.setLineDash(lit ? [5, 4] : [3, 3]);
    ctx.stroke(path);
    ctx.setLineDash([]);
    if (
      lit &&
      (selected === link.id || hotLines.length === 1) &&
      Math.hypot(start.x - end.x, start.y - end.y) > 180 &&
      mid.y > 30 &&
      mid.y < h - 30
    ) {
      ctx.save();
      ctx.font = '500 12px "Noto Sans SC", sans-serif';
      ctx.textAlign = "center";
      ctx.strokeStyle = "#faf9f5";
      ctx.lineWidth = 5;
      ctx.lineJoin = "round";
      ctx.fillStyle = "#9d3620";
      const text =
        link.pending || tentative || sign === "↔"
          ? modeLabels[link.relation_mode][lang]
          : familyLabels[link.relation_family[0]][lang];
      const half = ctx.measureText(text).width / 2 + 4;
      if (mid.x > half && mid.x < w - half) {
        ctx.strokeText(text, mid.x, mid.y - 10);
        ctx.fillText(text, mid.x, mid.y - 10);
        hits.names.push({ id: link.id, x: mid.x - half, y: mid.y - 24, w: half * 2, h: 17 });
      }
      ctx.restore();
    }
    if (
      (lit || (level > 2.7 && !faint)) &&
      (sign === "→" || sign === "←") &&
      Math.hypot(start.x - end.x, start.y - end.y) > 42
    ) {
      ctx.save();
      ctx.translate(mid.x, mid.y);
      ctx.rotate(angle + (sign === "←" ? Math.PI : 0));
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(5, 0);
      ctx.lineTo(-5, -4);
      ctx.lineTo(-3, 0);
      ctx.lineTo(-5, 4);
      ctx.fill();
      ctx.restore();
    }
    hits.strokes.push({ id: link.id, path, bounds });
  }
  ctx.globalAlpha = 1;
  for (const site of world.sites) {
    const pos = pixel(site);
    if (pos.x < -10 || pos.y < -10 || pos.x > w + 10 || pos.y > h + 10) continue;
    const n = site.node;
    const lit = focus.nodes.has(n.id);
    const faint = !lit && (active || (!!field && !n.field.some((f) => f === field)));
    const caption = captions[n.id.split(".").at(-1)!]?.[lang === "zh" ? 0 : 1];
    const priority = (n.id === selected ? 2000 : lit ? 1000 : 0) + (caption ? 40 : 0) + site.weight;
    const radius = lit
      ? ((n.id === selected ? 6.2 : 4.5) * spacing) / 20
      : Math.min(5.8, (0.72 + 0.3 * Math.min(level, 4)) * (caption ? 4.05 : site.weight > 3 ? 3.2 : 2.55));
    const d = { ...pos, site, lit, faint, priority, caption, radius };
    hits.dots.push(d);
    if (
      (caption && (!faint || !field)) ||
      (!faint && (lit || (!moving && (level >= 1.35 || field || view.z > 3))))
    )
      labels.push(d);
  }
  hits.dots.sort((a, b) => a.priority - b.priority);
  for (const d of hits.dots) {
    const color = d.lit ? "#bd4327" : lanes[d.site.lane].color;
    const mark = d.caption || d.lit;
    ctx.globalAlpha = d.faint ? 0.19 : mark ? 1 : 0.87;
    if (mark) {
      const outer = d.radius + (d.lit ? spacing * 0.18 : 2.6);
      ctx.beginPath();
      ctx.arc(d.x, d.y, outer, 0, Math.PI * 2);
      ctx.fillStyle = "#fffef9";
      ctx.fill();
      ctx.lineWidth = d.lit ? 2 : 1.3;
      ctx.strokeStyle = color;
      ctx.stroke();
      if (d.lit && d.site.node.id === selected) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, outer + 4.5, 0, Math.PI * 2);
        ctx.strokeStyle = "#bd43274a";
        ctx.lineWidth = 5;
        ctx.stroke();
      }
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
    ctx.fill();
    if (!mark && !moving) {
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = "#fffefa";
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  const size = w < 520 ? 12 : level > 2.8 ? 15 : w > 1250 ? 14 : 13;
  const compact = level < 0.55;
  const gap = compact ? (h < 380 ? 14 : 9) : 2;
  ctx.font = "550 " + size + 'px "Segoe UI", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  const occupied = hits.names;
  labels.sort((a, b) => b.priority - a.priority);
  for (const d of labels) {
    if (d.faint && (h < 380 || active)) continue;
    const full = d.site.node.title[lang];
    const title = level < 2.6 && d.caption ? d.caption : full;
    const max = level > 3 || d.lit ? Math.min(w * 0.56, 230) : level > 1.25 ? 130 : 110;
    const tw = ctx.measureText(title).width;
    if (tw > max && !d.lit && level < 3) continue;
    const name = tw > max ? title.slice(0, Math.floor((title.length * max) / tw) - 1) + "…" : title;
    const width = ctx.measureText(name).width;
    const pad = d.radius + (d.caption || d.lit ? 7 : 5);
    const positions = [
      [d.x - width / 2, d.y - pad - size / 2],
      [d.x - width / 2, d.y + pad + size / 2],
      [d.x + pad, d.y],
      [d.x - pad - width, d.y],
      [d.x + pad, d.y - pad - size / 2],
      [d.x - pad - width, d.y - pad - size / 2],
      [d.x + pad, d.y + pad + size / 2],
      [d.x - pad - width, d.y + pad + size / 2],
    ];
    if (d.y > y(laneLine(d.site.lane, d.site.x))) positions.unshift(positions.splice(1, 1)[0]);
    if (d.lit) {
      const left = Math.min(Math.max(4, d.x - width / 2), w - width - 4);
      for (const dir of [-1, 1])
        for (const step of [1, 2, 3]) positions.push([left, d.y + dir * (pad + step * (size + 4))]);
    }
    for (const [left, cy] of positions) {
      const box = { x: left - 3, y: cy - size / 2 - 2, w: width + 6, h: size + 4, id: d.site.node.id };
      if (box.x < 0 || box.x + box.w > w || box.y < 0 || box.y + box.h > h) continue;
      const margin = d.lit ? 0 : d.caption || level > 3 ? gap : 14;
      if (
        occupied.some(
          (b) =>
            box.x < b.x + b.w + 5 + margin &&
            box.x + box.w + 5 + margin > b.x &&
            box.y < b.y + b.h + margin &&
            box.y + box.h + margin > b.y,
        )
      )
        continue;
      if (compact && !d.lit && !field && hits.dots.some((o) => o !== d && contains(box, o.x, o.y, 0))) continue;
      if (
        hits.dots.some(
          (o) =>
            o !== d && (o.lit || (!d.lit && (o.caption || !d.caption))) && contains(box, o.x, o.y, o.radius * 0.7),
        )
      )
        continue;
      ctx.globalAlpha = d.faint ? 0.32 : 1;
      if (d.lit && Math.abs(cy - d.y) > pad + size) {
        ctx.strokeStyle = "#ba412b99";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, cy);
        ctx.stroke();
      }
      ctx.strokeStyle = "#fbfaf5";
      ctx.lineWidth = 5;
      ctx.strokeText(name, left, cy);
      ctx.fillStyle = d.lit ? "#912c19" : d.caption ? "#232722" : "#42524e";
      ctx.fillText(name, left, cy);
      occupied.push(box);
      break;
    }
  }
  ctx.globalAlpha = 1;
  return hits;
}
