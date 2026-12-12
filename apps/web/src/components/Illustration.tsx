import { useId, useState } from "react";

export function Glyph({ id }: { id: string }) {
  const shape = id.split(".").at(-1);
  let drawing;
  switch (shape) {
    case "counting-tallying":
      drawing = <g transform="rotate(-18 25 25)"><rect x="6" y="15" width="38" height="20" rx="4"/><path d="M13 18v14M18 18v14M23 18v14M28 18v14M10 31l21-12M35 18v14"/></g>;
      break;
    case "measurement-surveying":
      drawing = <><path d="M5 39H45M10 39L22 8L41 39M22 8V32M19 29L22 34L25 29ZM14 25H32"/><circle cx="22" cy="8" r="2"/></>;
      break;
    case "mesopotamian-sexagesimal-system":
      drawing = <><rect x="5" y="8" width="40" height="34" rx="5"/><path fill="currentColor" d="M10 15h6l-3 16ZM20 15h6l-3 16ZM39 14l-8 8 8 8-5-8Z"/></>;
      break;
    case "babylonian-equation-procedures":
      drawing = <><path d="M6 6H44V44H6ZM6 29H44M29 6V44M29 29L44 44M29 44L44 29"/><path d="M9 25L25 9M11 28L28 11M16 28L28 16" opacity=".55"/></>;
      break;
    case "egyptian-practical-geometry":
      drawing = <><circle cx="25" cy="25" r="19"/><path d="M8 8H42V42H8ZM6 25H44" strokeDasharray="3 2"/></>;
      break;
    case "mesopotamian-mathematical-astronomy":
      drawing = <><path d="M5 38Q25 -12 45 38ZM12 35V41M20 35V41M28 35V41M36 35V41M22 10H32M27 5V15"/><circle cx="14" cy="21" r="3"/><circle cx="39" cy="25" r="2"/></>;
      break;
    case "boyle-pneumatic-physics":
      drawing = <><path d="M9 9V34A9 9 0 0 0 27 34V7H34V34A16 16 0 0 1 2 34V9ZM2 22H9M27 14H34M40 6V43M40 12h5M40 18h3M40 24h5M40 30h3M40 36h5" transform="translate(2 -2) scale(.95)"/></>;
      break;
    case "phlogiston-theory":
      drawing = <><path d="M24 5C32 19 10 21 15 34Q6 26 11 19C-2 46 38 54 42 33Q44 23 35 15Q36 23 32 26Q34 12 24 5Z"/><path d="M24 44Q12 38 26 26Q24 31 30 34Q34 43 24 44Z"/></>;
      break;
    case "lavoisier-chemical-revolution":
      drawing = <><path d="M25 6V43M6 14H44M16 43H34M11 14L4 30H18ZM39 14L32 30H46ZM4 30Q11 41 18 30M32 30Q39 41 46 30"/><circle cx="25" cy="14" r="3"/></>;
      break;
    case "chemical-nomenclature":
      drawing = <path d="M25 13Q13 7 5 11V39Q14 35 25 41Q36 35 45 39V11Q35 8 25 13V41M9 18L20 20M9 24L20 26M9 30L20 32M30 20L40 18M30 26L40 24"/>;
      break;
    case "dalton-atomic-theory":
      drawing = <>{[[15,15],[35,35],[35,15],[15,35]].map(([cx,cy])=><circle key={cx+"-"+cy} cx={cx} cy={cy} r="8"/>)}<circle cx="15" cy="15" r="2" fill="currentColor"/><path d="M7 35H23M35 7V23M30 30L40 40M30 40L40 30"/></>;
      break;
    case "periodic-system":
      drawing = <path d="M4 9H12V17H35V9H44V41H4ZM4 25H44M4 33H44M12 17V41M20 17V41M28 17V41M35 17V41"/>;
      break;
    case "radioactivity":
      drawing = <><circle cx="25" cy="25" r="5"/>{Array.from({length:14},(_,i)=><path key={i} transform={"rotate("+i*360/14+" 25 25)"} d={i%2 ? "M25 17V6" : "M25 17V11"}/>)}</>;
      break;
    case "plum-pudding-atom":
      drawing = <><circle cx="25" cy="25" r="19"/>{[[18,15],[33,17],[25,25],[14,30],[32,35]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.3" fill="currentColor"/>)}</>;
      break;
    case "rutherford-nuclear-atom":
      drawing = <><circle cx="29" cy="27" r="3" fill="currentColor"/><path d="M5 12Q26 12 45 6M5 18Q29 18 36 4M5 25C28 25 29 17 19 6M5 35Q25 35 44 44"/></>;
      break;
    case "moseley-atomic-number":
      drawing = <path d="M4 7V42H46M8 38L43 9M10 30V35M15 27V31M23 20V24M30 14V18M36 10V14"/>;
      break;
    case "bohr-quantized-atom":
      drawing = <><circle cx="25" cy="25" r="19"/><circle cx="25" cy="25" r="11"/><circle cx="25" cy="25" r="2.5" fill="currentColor"/><circle cx="25" cy="6" r="2" fill="currentColor"/><circle cx="14" cy="25" r="2" fill="currentColor"/></>;
      break;
    case "euclid-elements":
      drawing = <><circle cx="19" cy="25" r="13"/><circle cx="32" cy="25" r="13"/><path d="M19 25L25.5 13.74L32 25Z" strokeWidth="2"/></>;
      break;
    case "greek-deductive-proof":
      drawing = <><path d="M6 40L19 6L44 40ZM19 6V40M6 40L29 19.6M19 36h4v4"/><circle cx="19" cy="6" r="1.8" fill="currentColor"/></>;
      break;
    case "apollonius-conic-sections":
      drawing = <><path d="M7 38L24 5L42 38"/><ellipse cx="24.5" cy="38" rx="17.5" ry="5"/><ellipse cx="26" cy="23" rx="12" ry="4" transform="rotate(23 26 23)" strokeWidth="2"/><path d="M24 6V43" strokeDasharray="3 3"/></>;
      break;
    case "galilean-kinematics":
    case "impetus-theory":
      drawing = <><path d="M4 40Q24-20 45 40M4 40H46"/>{[0.15,0.35,0.55,0.75,0.95].map(t=><circle key={t} fill="currentColor" cx={4 + 41 * t} cy={40 - 120 * t * (1 - t)} r="1.5"/>)}</>;
      break;
    case "newton-principia":
      drawing = <><circle cx="14" cy="30" r="8"/><ellipse cx="24" cy="24" rx="23" ry="11" transform="rotate(-38 24 24)"/><path d="M14 30L32 8L40 19Z"/><circle cx="32" cy="8" r="2" fill="currentColor"/></>;
      break;
    case "aristotelian-natural-philosophy":
      drawing = <>{[5,10,15,20].map(r=><circle key={r} cx="25" cy="25" r={r}/>)}<path d="M10 10l30 30M40 10L10 40"/></>;
      break;
    case "kepler-planetary-laws":
      drawing = <g transform="rotate(-32 25 25)"><ellipse cx="25" cy="25" rx="22" ry="12"/><path d="M28 13L7 25L42 32"/><circle cx="7" cy="25" r="2" fill="currentColor"/><circle cx="28" cy="13" r="2" fill="currentColor"/></g>;
      break;
    case "copernican-heliocentrism":
    case "ptolemaic-mathematical-astronomy":
      drawing = <><circle cx="25" cy="25" r="18"/><circle cx="25" cy="25" r="11"/><circle cx="25" cy="25" r="4" fill="currentColor"/><circle cx="37.7" cy="12.3" r={shape.startsWith("ptole") ? 7 : 2.5}/><path d="M25 25L37.7 12.3M6 25h38" strokeDasharray="2 2"/></>;
      break;
    default:
      if (id.startsWith("chemistry.")) drawing = <><path d="M18 6h14M20 6v13L8 39q-2 4 4 4h26q6 0 4-4L30 19V6M16 28h18"/><circle cx="23" cy="33" r="2"/><circle cx="30" cy="38" r="1"/></>;
      else drawing = <><circle cx="24" cy="24" r="17"/><path d="M6 32L21 12L37 35ZM21 12L42 20L6 32M37 35L42 20"/><circle cx="21" cy="12" r="2" fill="currentColor"/></>;
  }
  return <svg className="glyph" aria-hidden="true" viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round">{drawing}</svg>;
}


export function EuclidFigure({ zh }: { zh: boolean }) {
  const hatch = useId();
  const [step, setStep] = useState(2);
  const stages = zh ? ["给定线段", "作两个圆", "连接交点"] : ["Segment", "Two circles", "Join C"];
  const captions = zh ? ["任取一条线段 AB。", "分别以 A、B 为圆心，AB 为半径画圆。", "AC 和 BC 都是半径，三条边等长。"]
    : ["Start with a segment AB.", "Draw circles of radius AB about A and B.", "AC and BC are radii, so all three sides are equal."];
  return <figure className="construction">
    <div className="plate-title"><a href="https://mathcs.clarku.edu/~djoyce/elements/bookI/propI1.html">
      {zh ? "卷一 · 命题 1　作等边三角形" : "I.1　An equilateral triangle"} ↗</a></div>
    <svg className="plate" viewBox="0 0 380 164" aria-label={captions[step]} role="img">
      <defs>
        <pattern id={hatch} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1M0 4L4 0M3 5L5 3" stroke="#a66331" strokeWidth=".58"/>
        </pattern>
      </defs>
      <g transform="translate(0 5)">
        <g fill="none" stroke="currentColor">
          <path opacity=".4" d="M37 80H343M190 6V154" strokeDasharray="4 3"/>
          {step > 0 && <><circle cx="158" cy="80" r="64"/><circle cx="222" cy="80" r="64"/></>}
          <path d="M158 80H222" stroke="#a0522c" strokeWidth="2"/>
          {step === 2 && <path strokeWidth="1.7" stroke="#a0522c" d="M158 80L190 24.574L222 80Z" fill={"url(#"+hatch+")"}/>}
        </g>
        <g fill="currentColor" fontFamily="Georgia,serif" fontStyle="italic" fontSize="14">
          <text x="143" y="75">A</text><text x="228" y="75">B</text>
          {step > 0 && <>
            <text x="186" y="17">C</text><text x="79" y="75">D</text><text x="291" y="75">E</text>
            <circle cx="190" cy="24.574" r="2.3"/><circle cx="94" cy="80" r="2"/><circle cx="286" cy="80" r="2"/>
          </>}
          <circle cx="158" cy="80" r="2.3"/><circle cx="222" cy="80" r="2.3"/>
        </g>
      </g>
    </svg>
    <figcaption aria-live="polite">{captions[step]}</figcaption>
    <div className="steps">{stages.map((label,i) =>
      <button key={i} aria-pressed={step === i} onClick={() => setStep(i)}>{i+1} · {label}</button>)}</div>
  </figure>;
}

export function OrbitFigure({ zh }: { zh: boolean }) {
  const [focus, setFocus] = useState(true);
  const [angle, setAngle] = useState(48);
  const a = 123, b = 77;
  const theta = angle * Math.PI / 180;
  const center = focus ? -Math.sqrt(a*a - b*b) : 0;
  const x = a * Math.cos(theta), y = -b * Math.sin(theta);
  const r = Math.hypot(x - center, y);
  return <figure className="construction">
    <div className="plate-title"><a href="https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00077">
      {zh ? "《原理》卷一 · 命题 10 与 11" : "Principia I.10–11"} ↗</a></div>
    <svg viewBox="-190 -89 380 178" className="plate" role="img" aria-label={zh ? "椭圆轨道上的受力方向" : "Force direction on an ellipse"}>
      <path d="M-153 0H153M0 -87V87" stroke="currentColor" opacity=".4" strokeDasharray="3 4"/>
      <ellipse cx="0" cy="0" rx={a} ry={b} stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <line x1={x} x2={center} y1={y} y2="0" stroke="#a0522c" strokeDasharray="4 3"/>
      <g transform={"translate("+x+" "+y+") rotate("+Math.atan2(-y,center-x)*180/Math.PI+")"}>
        <path d="M0 0H20M12 -4L20 0L12 4" stroke="#a0522c" strokeWidth="2" fill="none"/>
        <circle r="4" fill="#a0522c"/>
      </g>
      <circle cx={center} r="4" fill="currentColor"/>
      <text x={center-5} y="17" fontFamily="Georgia" fontStyle="italic" fill="currentColor">{focus ? "F" : "O"}</text>
      <text x="138" y="5" fontFamily="Georgia" fill="#a0522c" fontSize="13">r / a</text>
      <text x="136" y="23" fontFamily="Georgia" fill="#a0522c" fontSize="13">{(r / a).toFixed(2)}</text>
    </svg>
    <input type="range" min="0" max="360" value={angle} aria-label={zh ? "沿轨道移动" : "Position on orbit"} onChange={e=>setAngle(Number(e.target.value))}/>
    <figcaption aria-live="polite">{focus ? (zh ? "指向焦点" : "Toward a focus") + " F　∣F∣ ∝ 1/r²" : (zh ? "指向中心" : "Toward the center") + " O　∣F∣ ∝ r"}
      <small>{zh ? "r 是到力心的距离，a 是半长轴。箭头只表示方向。" : "r is the distance to the force center. a is the semimajor axis. The arrow shows direction only."}</small>
    </figcaption>
    <div className="steps">
      <button aria-pressed={!focus} onClick={() => setFocus(false)}>{zh ? "10 · 以中心为力心" : "10 · Center"}</button>
      <button aria-pressed={focus} onClick={() => setFocus(true)}>{zh ? "11 · 以焦点为力心" : "11 · Focus"}</button>
    </div>
  </figure>;
}

export function CelestialSphere() {
  return <svg className="sphere" aria-hidden="true" width="330" height="195" viewBox="-165 -97 330 195" fill="none" stroke="currentColor">
    <path d="M-150 0H150M0-96V96M-71 -71L71 71M-71 71L71 -71" strokeWidth=".65" strokeDasharray="3 5"/>
    <g transform="rotate(23)">
      <circle r="75"/><circle r="78" strokeWidth=".6"/>
      <ellipse rx="38" ry="75"/><ellipse rx="14" ry="75" strokeWidth=".65"/>
      <path d="M0 -92V92"/>
      <ellipse rx="75" ry="25" strokeWidth="1.5"/>
      <ellipse rx="75" ry="21" strokeWidth=".7"/>
      {[-1,1].map(d=><g key={d}>
        <ellipse cy={d*37} rx="64" ry="18" strokeWidth=".65"/>
        <ellipse cy={d*56} rx="46" ry="11" strokeWidth=".65"/>
        <circle cy={d*85} r="3"/>
      </g>)}
    </g>
    <g transform="rotate(-17)">
      <ellipse rx="106" ry="26" strokeWidth="1.1"/>
      <ellipse rx="110" ry="30" strokeWidth=".7"/>
      {Array.from({length:80},(_,i)=> {
        const t = i * Math.PI / 40;
        return <line key={i} x1={106*Math.sin(t)} x2={110*Math.sin(t)} y1={26*Math.cos(t)} y2={30*Math.cos(t)} strokeWidth=".65"/>;
      })}
    </g>
    <circle r="5" fill="currentColor"/>
    {[[-135,-23],[117,-54],[128,16],[-108,44],[-85,-63],[79,63]].map(([x,y])=>
      <path key={x} transform={"translate("+x+" "+y+")"} d="M0 -5V5M-5 0H5M-2 -2L2 2M-2 2L2 -2" strokeWidth=".7"/>)}
  </svg>;
}
