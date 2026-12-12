import "../styles/story.css";
import { StoryPicker } from "./StoryPicker";
import { useEffect, useMemo, useState } from "react";
import type { Library } from "../lib/atlas";
import type { Lang } from "../lib/text";
import {
  edgeMatchesGroup,
  relationGroups,
  type RelationGroupId,
  type RelationOrientation,
} from "../lib/relations";
import { stories, storyScene, type Story } from "../lib/stories";
import { neighborhood } from "../lib/scene";
import { Inspector } from "./Inspector";
import { Diagram } from "./Diagram";
import { FieldTimeline } from "./FieldTimeline";

function locationState(lib: Library) {
  const params = new URLSearchParams(location.search);
  const edge = lib.byEdge.get(params.get("edge") ?? "");
  const node = lib.byId.get(params.get("node") ?? "");
  const selected = edge ?? node;
  const root = lib.byId.get(params.get("focus") ?? "");
  const chosen = stories.find((s) => s.id === params.get("story"));
  const story = chosen ?? (!selected && !root ? stories[0] : undefined);
  const origin = root ?? node ?? lib.byId.get(edge?.from ?? "");
  return {
    story,
    origin,
    selected: selected?.id ?? (story ? story.slots[story.focus][0] : origin!.id),
    invalid: !selected && (params.has("edge") || params.has("node")),
    direction: (params.get("direction") || "both") as RelationOrientation,
    hops: params.get("hops") === "2" ? (2 as const) : (1 as const),
    group: params.get("group") as RelationGroupId | null,
  };
}

export default function GraphCanvas({ lib, lang }: { lib: Library; lang: Lang }) {
  const zh = lang === "zh";
  const [view, setView] = useState(() => locationState(lib));
  const { story, origin, selected, direction, hops, group } = view;
  const [open, setOpen] = useState(
    () => !matchMedia("(max-width: 860px)").matches || /[?&](node|edge)=/.test(location.search),
  );
  const scene = useMemo(() => {
    if (story) return storyScene(story, lib);
    const edges = group ? lib.edges.filter((e) => edgeMatchesGroup(e, group)) : lib.edges;
    return neighborhood(lib, origin!, edges, hops, direction);
  }, [lib, story, origin, hops, direction, group]);
  const record = lib.byId.get(selected) ?? lib.byEdge.get(selected);

  useEffect(() => {
    const activePage = story ? "stories" : "graph";
    document.querySelectorAll<HTMLElement>(".site-head [data-page]").forEach((link) => {
      if (link.dataset.page === activePage) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, [story]);
  useEffect(() => {
    const back = () => {
      setView(locationState(lib));
      setOpen(!matchMedia("(max-width: 860px)").matches || /[?&](node|edge)=/.test(location.search));
    };
    const key = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        !document.querySelector(":popover-open") &&
        !(e.target instanceof HTMLInputElement)
      )
        setOpen(false);
    };
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("popstate", back);
      window.removeEventListener("keydown", key);
    };
  }, [lib]);

  function navigate(params: Record<string, string>, show = true) {
    const query = new URLSearchParams(params);
    if (lang === "en") query.set("lang", lang);
    history.pushState(null, "", "/graph/?" + query);
    setView(locationState(lib));
    setOpen(show);
  }
  const context = () => {
    const state: Record<string, string> = {};
    if (story) state.story = story.id;
    else {
      state.focus = origin!.id;
      if (hops === 2) state.hops = "2";
      if (direction !== "both") state.direction = direction;
      if (group) state.group = group;
    }
    return state;
  };
  const select = (id: string) => {
    const keep = scene.positions.has(id) || scene.edges.some((e) => e.id === id);
    const nextFocus = lib.byId.has(id) ? id : lib.byEdge.get(id)!.from;
    navigate({ ...(keep ? context() : { focus: nextFocus }), [lib.byId.has(id) ? "node" : "edge"]: id });
  };
  const changeStory = (s: Story) => navigate({ story: s.id }, !matchMedia("(max-width: 860px)").matches);
  const changeScope = (key: string, value: string) => navigate({ ...context(), [key]: value }, open);
  const index = story ? stories.indexOf(story) : -1;
  const isolated = !story && origin && !lib.links.get(origin.id)?.length;

  return (
    <main className={"atlas story" + (open ? " showing" : "")}>
      <section className="map">
        <div className="map-title">
          <div>
            <StoryPicker lang={lang} story={story} isolated={!!isolated} change={changeStory} />
            <h1>{story ? story.title[lang] : origin!.title[lang]}</h1>
          </div>
          {story ? (
            <div className="switcher">
              <a href="/graph/">{zh ? "返回全图" : "Full map"} ↗</a>
              <button
                aria-label={zh ? "上一专题" : "Previous story"}
                onClick={() => changeStory(stories[(index + stories.length - 1) % stories.length])}
              >
                ←
              </button>
              <button
                aria-label={zh ? "下一专题" : "Next story"}
                onClick={() => changeStory(stories[(index + 1) % stories.length])}
              >
                →
              </button>
            </div>
          ) : isolated ? (
            <a className="muted" href={"/graph/?node=" + origin!.id}>
              {zh ? "返回全图" : "Full map"} ↗
            </a>
          ) : (
            <div className="scope">
              <select
                aria-label={zh ? "方向" : "Direction"}
                value={direction}
                onChange={(e) => changeScope("direction", e.target.value)}
              >
                <option value="both">{zh ? "全部方向" : "Both ways"}</option>
                <option value="upstream">{zh ? "上游" : "Upstream"}</option>
                <option value="downstream">{zh ? "下游" : "Downstream"}</option>
              </select>
              <select
                aria-label={zh ? "层数" : "Depth"}
                value={hops}
                onChange={(e) => changeScope("hops", e.target.value)}
              >
                <option value="1">{zh ? "一层" : "1 hop"}</option>
                <option value="2">{zh ? "两层" : "2 hops"}</option>
              </select>
              <select
                aria-label={zh ? "关系类型" : "Link type"}
                value={group ?? ""}
                onChange={(e) => changeScope("group", e.target.value)}
              >
                <option value="">{zh ? "全部关系" : "Any link"}</option>
                {Object.entries(relationGroups).map(([key, g]) => (
                  <option key={key} value={key}>
                    {g.label[lang]}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        {view.invalid && (
          <div role="alert" className="notice">
            {zh ? "该记录未公开或不存在，已打开首个专题。" : "Record unavailable. Showing the first story."}
          </div>
        )}
        {isolated ? (
          <FieldTimeline entries={lib.nodes} current={origin} lang={lang} select={select} />
        ) : !story && !scene.edges.length ? (
          <div className="empty-selection">
            <p>{zh ? "当前筛选条件下没有关系。" : "No connections match these filters."}</p>
            <button className="text-action" onClick={() => navigate({ focus: origin!.id }, open)}>
              {zh ? "查看该节点的全部关系" : "Show all connections"} →
            </button>
          </div>
        ) : (
          <Diagram
            key={story?.id ?? origin!.id}
            scene={scene}
            selected={selected}
            select={select}
            lang={lang}
            center={story ? undefined : origin!.id}
          />
        )}
      </section>
      {record && open && (
        <Inspector
          key={record.id}
          lib={lib}
          lang={lang}
          record={record}
          close={() => setOpen(false)}
          select={select}
          explore={(id) => navigate({ focus: id }, !matchMedia("(max-width: 860px)").matches)}
        />
      )}
    </main>
  );
}
