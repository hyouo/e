const symbols = [
  <>
    <path d="M4 20 12 3l8 17ZM6 16h12M7 20l9-10" />
    <circle cx="12" cy="12" r="8.5" strokeDasharray="2 3" />
  </>,
  <>
    <rect x="5" y="5" width="14" height="14" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3" />
  </>,
  <>
    <circle cx="12" cy="12" r="7" />
    <ellipse cx="12" cy="12" rx="12" ry="3" transform="rotate(-31 12 12)" />
    <path d="M19 2v4m-2-2h4" />
  </>,
  <>
    <ellipse cx="12" cy="12" rx="10.5" ry="4" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r=".8" />
  </>,
  <>
    <path d="M8 3h8m-6 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 14q2-1 5 0t5 0" />
    <circle cx="13" cy="17" r=".7" />
  </>,
  <>
    <path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12l9-5m-18 0 9 5" />
    <path d="m3 17 9-5 9 5M12 2v10" strokeDasharray="2 2" />
  </>,
  <>
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="5" ry="9.5" transform="rotate(20 12 12)" />
    <path d="M3 9q7 5 18 6M7 4q7 5 14 5M3 15q6 4 13 5" />
  </>,
  <>
    <path d="M7 2c0 10 10 10 10 20M17 2C17 12 7 12 7 22M8 4h8m-7 3h6m-6 10h6m-7 3h8" />
  </>,
  <>
    <path d="M12 4v18M7 7c-5-4-5 8 5 5s5-8 1-6M9 20c-4-3 2-4 5-4 5-1 2-4-2-4" />
    <circle cx="12" cy="3" r="1.3" />
  </>,
  <>
    <path d="M12 22V8m0 0Q8 4 12 1q4 3 0 7Zm0 5Q5 12 5 6q6 0 7 7Zm0 0q7-1 7-7-6 0-7 7Zm0 7q-7-1-7-7 6 0 7 7Zm0 0q7-1 7-7-6 0-7 7Z" />
  </>,
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M10 2h4l.5 3 2.3 1 2.6-1.4 2 3L19 10v4l2.4 2.4-2 3-2.6-1.4-2.3 1-.5 3h-4l-.5-3-2.3-1-2.6 1.4-2-3L5 14v-4L2.6 7.6l2-3L7.2 6l2.3-1Z" />
  </>,
];

export function Instrument({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {symbols[index]}
    </svg>
  );
}

export function Compass() {
  return (
    <svg viewBox="-36 -36 72 72" fill="none" stroke="currentColor" strokeWidth=".75" aria-hidden="true">
      <circle r="25" />
      <circle r="21" opacity=".5" />
      {Array.from({ length: 32 }, (_, i) => (
        <path key={i} transform={"rotate(" + i * 11.25 + ")"} d={i % 4 ? "M0-23V-25" : "M0-20V-29"} />
      ))}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={"rotate(" + a + ") scale(" + (a % 90 ? 0.6 : 1) + ")"}>
          <path d="M-4 0 0-34 4 0Z" />
          <path fill="currentColor" d="M0 0 0-34 4 0Z" />
        </g>
      ))}
      <circle r="4" fill="var(--paper)" />
      <circle r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Plate({ index }: { index: number }) {
  const x = ((index % 4) * 100) / 3,
    y = (Math.floor(index / 4) * 100) / 3;
  return <i aria-hidden="true" className="engraving" style={{ backgroundPosition: x + "% " + y + "%" }} />;
}
