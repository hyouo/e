import type { Entry } from "../lib/atlas";
import { disciplineFor } from "../lib/disciplines";
import { dateLabel, type Lang } from "../lib/text";
import { Glyph } from "./Illustration";

type Props = { entries: Entry[]; current: Entry; lang: Lang; select: (id: string) => void };

export function FieldTimeline({ entries, current, lang, select }: Props) {
  const field = current.field[0];
  const peers = entries.filter(n => n.field.includes(field));
  const start = Math.max(0, Math.min(peers.indexOf(current) - 2, peers.length - 5));
  const zh = lang === "zh";
  return <div className="field-timeline">
    <section>
      <div className="field-caption">
        <h2>{disciplineFor(field)![lang]}　{zh ? "年表" : "timeline"}</h2>
        <a href={"/search/?part=nodes&field=" + field}>{zh ? "全部" : "All"} {peers.length} ↗</a>
      </div>
      <p>{zh ? "该节点暂无公开连线。同学科条目按年代排列，先后顺序不表示历史影响。" :
        "No published connections yet. Entries in this field appear in date order. Proximity does not imply influence."}</p>
      {peers.slice(start, start + 5).map(n =>
        <button key={n.id} aria-pressed={n.id === current.id} onClick={() => select(n.id)}>
          <small>{dateLabel(n.period, lang)}</small>
          <Glyph id={n.id}/>
          <span><b>{n.title[lang]}</b>{n.summary && <span>{n.summary[lang]}</span>}</span>
        </button>)}
    </section>
  </div>;
}
