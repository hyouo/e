import { stories, type Story } from "../lib/stories";
import type { Lang } from "../lib/text";
import { Plate } from "./Instruments";

type Props = { lang: Lang; story?: Story; isolated: boolean; change: (s: Story) => void };

export function StoryPicker({ lang, story, isolated, change }: Props) {
  const zh = lang === "zh";
  const index = story ? stories.indexOf(story) : -1;
  return (
    <>
      <button className="story-select" popoverTarget="story-index" aria-label={zh ? "切换专题" : "Switch story"}>
        {story
          ? (zh ? "专题" : "Story") + " 0" + (index + 1) + " / 0" + stories.length
          : isolated
            ? zh
              ? "同学科阅读"
              : "In this field"
            : zh
              ? "关联探索"
              : "Neighborhood"}
        <svg width="12" height="8" viewBox="0 0 12 8">
          <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div id="story-index" popover="auto">
        {stories.map((item, i) => (
          <button
            key={item.id}
            aria-pressed={item === story}
            popoverTarget="story-index"
            popoverTargetAction="hide"
            onClick={() => change(item)}
          >
            <span>0{i + 1}</span>
            <Plate index={item.plate} />
            <b>{item.title[lang]}</b>
            <span>→</span>
          </button>
        ))}
      </div>
    </>
  );
}
