import { useMemo, useState } from "react";
import { domainForField, domainMeta } from "../lib/disciplines";
import type { Entry } from "../lib/atlas";
import { eraForYear, eras, nodeYear } from "../lib/timeline";
import type { Lang } from "../lib/text";

type Props = { nodes: Entry[]; lang: Lang; choose: (field: string, era: string) => void };

export function Overview({ nodes, lang, choose }: Props) {
  const zh = lang === "zh";
  const [highlight, setHighlight] = useState("");
  const series = useMemo(
    () =>
      eras.map((era) => {
        const entries = nodes.filter((n) => eraForYear(nodeYear(n)) === era.id);
        const counts = domainMeta.map(
          (domain) => entries.filter((n) => n.field.some((f) => domainForField(f)?.id === domain.id)).length,
        );
        return { era, counts, total: entries.length };
      }),
    [nodes],
  );
  const max = Math.max(1, ...series.flatMap((s) => s.counts));
  return (
    <figure className="overview" aria-label={zh ? "各时期的学科分布" : "Domains by period"}>
      <div className="dir-legend" onMouseLeave={() => setHighlight("")}>
        {domainMeta.map((domain) => (
          <button
            key={domain.id}
            onMouseEnter={() => setHighlight(domain.id)}
            onFocus={() => setHighlight(domain.id)}
            onBlur={() => setHighlight("")}
            onClick={() => choose("domain-" + domain.id, "")}
          >
            <i style={{ backgroundColor: domain.color }} />
            {domain[lang]}
          </button>
        ))}
      </div>
      <div className="dir-chart">
        {series.map(({ era, counts, total }) => (
          <div className="dir-period" key={era.id}>
            <div className="dir-bars">
              {domainMeta.map((domain, i) => {
                const label = [era[lang], domain[lang], counts[i]].join(" · ");
                return (
                  <button
                    key={domain.id}
                    disabled={!counts[i]}
                    aria-label={label}
                    title={label}
                    style={{ color: domain.color }}
                    data-dim={!!highlight && highlight !== domain.id}
                    onClick={() => choose("domain-" + domain.id, era.id)}
                  >
                    <span style={{ height: (counts[i] / max) * 100 + "%" }}>
                      <b>{counts[i]}</b>
                    </span>
                  </button>
                );
              })}
            </div>
            <button className="dir-era" onClick={() => choose("", era.id)} disabled={!total}>
              <span>{era[lang]}</span>
              <small>{era.range[lang]}</small>
            </button>
          </div>
        ))}
      </div>
      <figcaption>
        {zh
          ? "选择时期、领域或色柱查看条目。跨领域条目在各相关领域分别计数。"
          : "Select an era, domain or bar to explore. Entries spanning domains count once in each."}
      </figcaption>
    </figure>
  );
}
