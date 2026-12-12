import { useState } from "react";
import type { Lang } from "../lib/text";

const cases = {
  "math.ancient.mesopotamian-sexagesimal-system": {
    title: ["同样的两位数，怎样定量级？", "Where does the point go?"],
    options: [["个位在右", "Units on the right"], ["个位在左", "Units on the left"]],
    notes: [["左边的 1 代表 60，右边的 20 代表 20。", "One sixty and twenty units."],
      ["左边的 1 代表 1，右边的 20 代表六十分之二十。", "One unit and twenty sixtieths."]],
  },
  "chemistry.early-modern.phlogiston-theory": {
    title: ["金属煅烧时的两种解释", "Two accounts of calcination"],
    options: [["燃素说", "Phlogiston"], ["氧化说", "Oxidation"]],
    notes: [["燃素离开金属，金属灰为何反而增重？", "If phlogiston escapes, why is the calx heavier?"],
      ["空气中的氧进入金属灰，称量范围包括了气体。", "Oxygen from the air contributes to the mass of the calx."]],
  },
  "physics.modern.rutherford-nuclear-atom": {
    title: ["散射路径示意", "Scattering paths · schematic"],
    options: [["远离中心", "Distant pass"], ["接近中心", "Close pass"]],
    notes: [["离中心较远，行进方向只发生小幅改变。", "A distant pass leads to a small change in direction."],
      ["从很近处经过，方向可能发生大幅改变。", "A close pass can produce a large deflection."]],
  },
};

type CaseId = keyof typeof cases;
export function Comparison({ id, lang }: { id: string; lang: Lang }) {
  const [option, setOption] = useState(0);
  const example = cases[id as CaseId];
  if (!example) return null;
  const i = lang === "zh" ? 0 : 1;
  return <figure className="construction comparison">
    <div className="plate-title">{example.title[i]}</div>
    {id.startsWith("math.") && <div className="place-value">
      <div><b>1</b><b>20</b></div>
      {option ? "1 × 1 + 20 × 1/60 = 1⅓" : "1 × 60 + 20 × 1 = 80"}
    </div>}
    {id.startsWith("chemistry.") && <div className="place-value">
      <div>{i ? "Metal" : "金属"}　{option ? "+" : "−"}　<b>{option ? (i ? "Oxygen" : "氧") : (i ? "Phlogiston" : "燃素")}</b></div>
      ↓　{i ? "Calx" : "金属灰"}
    </div>}
    {id.startsWith("physics.") && <svg viewBox="0 0 340 135" className="plate" role="img" aria-label={example.notes[option][i]}>
      <g stroke="currentColor" fill="none">
        <circle cx="185" cy="80" r="44" strokeDasharray="3 4" opacity=".45"/>
        <circle cx="185" cy="80" r="7" fill="currentColor"/>
        <path stroke="#ac542b" strokeWidth="1.8" d={option ?
          "M30 76L131 76C187 76 175 45 123 14M130 25L123 14L136 15" :
          "M30 40H109Q184 40 310 17M298 14L310 17L300 25"}/>
        <path d="M30 80H310M185 15V128" strokeDasharray="2 5" opacity=".35"/>
      </g>
      <text x="24" y={option ? 66 : 30} fontFamily="Georgia" fontSize="16" fill="#ac542b">α</text>
    </svg>}
    <figcaption aria-live="polite">{example.notes[option][i]}</figcaption>
    <div className="steps">{example.options.map((pair,k) =>
      <button key={k} onClick={() => setOption(k)} aria-pressed={option === k}>{pair[i]}</button>)}</div>
  </figure>;
}
