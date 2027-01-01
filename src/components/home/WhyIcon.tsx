/**
 * Small working drawings beside the four reasons, in the same order as
 * t.why.items: a lamp circuit, a meter, two scripts, a checklist.
 */
export function WhyIcon({ index }: { index: number }) {
  return (
    <span aria-hidden className="why-icon flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-board text-trace-bright">
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {DRAWINGS[index % DRAWINGS.length]}
      </svg>
    </span>
  );
}

const DRAWINGS = [
  // Battery, switch and lamp: the switch closes and the lamp lights.
  <>
    <path d="M8 27V40H40V16H32M8 21V16H12" />
    <path d="M3 21H13M5.5 27H10.5" />
    <path d="M12 16L19 16" className="why-switch" />
    <circle cx="26" cy="16" r="6" fill="#FFB45C" stroke="none" className="why-lamp" />
    <circle cx="26" cy="16" r="6" /><path d="M22 12L30 20M30 12L22 20" strokeWidth="1.5" />
  </>,
  // Analogue meter with a settling needle.
  <>
    <path d="M6 33A18 18 0 0 1 42 33" /><path d="M6 33V39H42V33" />
    <path d="M12.5 21.5L15 24M24 15V18.5M35.5 21.5L33 24" strokeWidth="1.5" />
    <path d="M24 33V21" stroke="#FFB45C" className="why-needle" />
    <circle cx="24" cy="33" r="2" fill="currentColor" stroke="none" />
  </>,
  // Bangla explanation, English term.
  <g stroke="none" fill="currentColor" fontFamily="IBM Plex Sans, Hind Siliguri, sans-serif" fontWeight="600" fontSize="19" textAnchor="middle">
    <text x="14" y="25" className="why-script">অ</text>
    <text x="34" y="37" fill="#FFB45C" className="why-script why-script-b">A</text>
    <path d="M26 12H37V20M34 17L37 20L40 17M22 38H11V30M8 33L11 30L14 33" fill="none" stroke="currentColor" strokeWidth="1.5" strokeOpacity=".6" />
  </g>,
  // Checklist ticking itself off.
  <>
    <rect x="9" y="6" width="30" height="36" rx="3" />
    <path d="M25 16H33M25 25H33M25 34H33" strokeWidth="1.5" strokeOpacity=".6" />
    {[16, 25, 34].map((y, i) => (
      <path key={y} d={`M14.5 ${y}L17 ${y + 2.5}L21 ${y - 2.5}`} pathLength={1} stroke="#FFB45C" className="why-tick" style={{ animationDelay: `${i * 0.35}s` }} />
    ))}
  </>,
];
