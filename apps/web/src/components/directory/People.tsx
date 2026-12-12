import { useEffect, useRef, useState } from "react";
import portraits from "../../data/portraits.json";
import type { Profile } from "../../lib/search";
import { dateLabel, type Lang } from "../../lib/text";

const photos: Record<string, (typeof portraits)["Euclid"]> = portraits;
const featured = [
  "Galileo Galilei",
  "Isaac Newton",
  "Leonhard Euler",
  "Marie Curie",
  "Alan Turing",
  "Marie Tharp",
];

export function Portraits({
  people,
  lang,
  open,
}: {
  people: Profile[];
  lang: Lang;
  open: (name: string) => void;
}) {
  const zh = lang === "zh";
  const row = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);
  const local = people.filter((p) => photos[p.person.en]?.src.startsWith("/"));
  const profiles = [
    ...featured.flatMap((name) => local.filter((p) => p.person.en === name)),
    ...local.filter((p) => !featured.includes(p.person.en)),
  ];
  useEffect(() => {
    const strip = row.current!;
    const measure = () => {
      setStart(strip.scrollLeft < 2);
      setEnd(strip.scrollWidth - strip.clientWidth - strip.scrollLeft < 2);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    strip.addEventListener("scroll", measure);
    return () => {
      strip.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, []);
  return (
    <section className="dir-gallery">
      <div className="dir-caption">
        <h2>
          {zh ? "人物图廊" : "Portraits"} <span>{profiles.length}</span>
        </h2>
        <button
          aria-label={zh ? "上一组肖像" : "Previous portraits"}
          disabled={start}
          onClick={() => row.current!.scrollBy({ left: -row.current!.clientWidth })}
        >
          ←
        </button>
        <button
          aria-label={zh ? "下一组肖像" : "Next portraits"}
          disabled={end}
          onClick={() => row.current!.scrollBy({ left: row.current!.clientWidth })}
        >
          →
        </button>
      </div>
      <div className="portrait-row" ref={row}>
        {profiles.map(({ person, entries }) => {
          const photo = photos[person.en];
          return (
            <button key={person.en} onClick={() => open(person.en)} title={photo.credit + " · " + photo.license}>
              <img loading="lazy" src={photo.src} alt="" />
              <strong>{person[lang]}</strong>
              <span>{entries[0].title[lang]}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function PeopleList({ people, lang }: { people: Profile[]; lang: Lang }) {
  const zh = lang === "zh";
  return (
    <div className="hits dir-people">
      {people.map(({ person, entries }) => {
        const photo = photos[person.en];
        const label = person[lang];
        return (
          <article className="person" key={person.en}>
            <div className="dir-identity">
              {photo?.src.startsWith("/") && (
                <a href={photo.source} title={photo.credit + " · " + photo.license}>
                  <img loading="lazy" src={photo.src} width="66" height="82" alt={label} />
                </a>
              )}
              <div>
                <h2>{label}</h2>
                <p lang={zh ? "en" : "zh"}>{person[zh ? "en" : "zh"]}</p>
                {(person.wikidata_id || photo) && (
                  <div className="dir-credits">
                    {person.wikidata_id && (
                      <a href={"https://www.wikidata.org/wiki/" + person.wikidata_id}>Wikidata ↗</a>
                    )}
                    {photo && (
                      <a href={photo.source}>
                        {[zh ? "图像" : "Image", photo.credit, photo.license].filter(Boolean).join(" · ")} ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="dir-works">
              {entries.map((n) => (
                <a key={n.id} href={"/graph/?node=" + n.id}>
                  <span>{dateLabel(n.period, lang)}</span>
                  {n.title[lang]} <i aria-hidden="true">↗</i>
                </a>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
