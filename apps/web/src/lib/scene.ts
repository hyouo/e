import type { Entry, Library, Link } from "./atlas";
import { relationEdgeIdsWithinHops, type RelationOrientation, type RelationScope } from "./relations";
import { cardHeight, cardWidth, laneX, type Position, type Scene } from "./stories";
import { symbol } from "./text";

export function neighborhood(lib: Library, root: Entry, edges: Link[], hops: RelationScope, direction: RelationOrientation): Scene {
  const traversable = direction === "both" ? edges : edges.filter(edge => ["←", "→"].includes(symbol(edge)));
  const connected = relationEdgeIdsWithinHops(traversable, [root.id], hops, direction);
  const links = edges.filter(e => connected.has(e.id));
  const ids = new Set([root.id, ...links.flatMap(e => [e.from, e.to])]);
  const nodes = lib.nodes.filter(n => ids.has(n.id));
  const index = nodes.indexOf(root);
  const positions = new Map<string, Position>();
  const middle = Math.ceil(index / 3);
  const rowHeight = 164;
  nodes.forEach((node, i) => {
    const distance = Math.abs(i - index);
    const row = middle + Math.sign(i - index) * Math.ceil(distance / 3);
    const count = Math.min(3, (i < index ? index : nodes.length - index - 1) - (Math.ceil(distance / 3) - 1) * 3);
    const offset = i === index || count === 1 ? 0 : Math.sign(i - index) *
      (count === 2 ? (distance - 1) % 3 * 2 - 1 : (distance - 1) % 3 - 1);
    positions.set(node.id, { x: laneX(1 + offset), y: 90 + row * rowHeight });
  });
  const rows = middle + Math.ceil((nodes.length - index - 1) / 3);
  return { nodes, positions, edges: links, height: 180 + rows * rowHeight, columns: [] };
}

export function route(a: Position, b: Position, story: boolean) {
  const dy = Math.sign(b.y - a.y);
  const dx = Math.sign(b.x - a.x);
  const h = cardHeight / 2;
  const w = cardWidth / 2;
  const mid = (a.y + b.y) / 2;
  if (!dy) {
    const y = a.y - h - 24;
    return "M " + a.x + " " + (a.y - h) + " Q " + a.x + " " + y + " " + (a.x + dx * 24) + " " + y +
      " H " + (b.x - dx * 24) + " Q " + b.x + " " + y + " " + b.x + " " + (b.y - h);
  }
  if (story && Math.abs(a.x - b.x) > 500) {
    return ["M", a.x - dx * w, a.y, "Q", 12, a.y, 12, a.y + 24,
      "V", b.y - 120, "Q", 12, b.y, 132, b.y, "H", b.x - dx * w].join(" ");
  }
  if (Math.abs(a.x - b.x) > 400 || (!story && !dx && Math.abs(a.y - b.y) > 164)) {
    const side = dx || (a.x > 440 ? -1 : 1);
    const x = a.x + side * (w + 24);
    const y = b.y - dy * (h + 25);
    return ["M", a.x + side * w, a.y, "Q", x, a.y, x, a.y + 24 * dy, "V", y - 18 * dy,
      "Q", x, y, x + 18 * (dx || -side), y, "H", b.x - 18 * (dx || -side),
      "Q", b.x, y, b.x, y + 18 * dy, "V", b.y - h * dy].join(" ");
  }
  if (dx && Math.abs(b.y - a.y) > 185) {
    const x = (a.x + b.x) / 2;
    return ["M", a.x + dx * w, a.y, "Q", x, a.y, x, a.y + dy * 28,
      "V", b.y - dy * 28, "Q", x, b.y, b.x - dx * w, b.y].join(" ");
  }
  return ["M", a.x, a.y + h * dy, "C", a.x, mid, b.x, mid, b.x, b.y - h * dy].join(" ");
}
