import { useOnScreen } from '@/hooks/useOnScreen';

const COILS = Array.from({ length: 12 }, (_, i) => i * 30);
/** Ghost copies trailing the rotor, as a camera would smear it. */
const GHOSTS = [
  { lag: -30, opacity: 0.07 }, { lag: -22, opacity: 0.12 }, { lag: -15, opacity: 0.2 }, { lag: -8, opacity: 0.34 }, { lag: 0, opacity: 1 },
];
const BLADE = 'M100 100 C92 84 90 66 96 50 A50 50 0 0 1 118 53 C118 70 112 86 100 100Z';

/** End view of an induction motor: the stator coils fire in turn and the rotor follows, with motion blur. */
export function Motor({ className }: { className?: string }) {
  const [ref, onScreen] = useOnScreen<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 200 200" aria-hidden="true" className={className} data-paused={onScreen ? undefined : ''}>
      <circle cx="100" cy="100" r="96" fill="#0A1A33" fillOpacity=".6" stroke="#25467A" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#25467A" strokeWidth="1.5" />
      {COILS.map((a, i) => (
        <g key={a} transform={`rotate(${a} 100 100)`}>
          <rect x="91" y="12" width="18" height="21" rx="4" fill="#10264A" stroke="#25467A" strokeWidth="1.5" />
          <rect x="91" y="12" width="18" height="21" rx="4" fill="#1AAFD8" className="motor-coil" style={{ animationDelay: `${(i % 6) * 0.25}s` }} />
        </g>
      ))}
      <g className="motor-rotor">
        {GHOSTS.map((g) => (
          <g key={g.lag} transform={`rotate(${g.lag} 100 100)`} fill="#5BD3F2" opacity={g.opacity}>
            {[0, 120, 240].map((a) => <path key={a} d={BLADE} transform={`rotate(${a} 100 100)`} />)}
          </g>
        ))}
      </g>
      <circle cx="100" cy="100" r="11" fill="#0A1A33" stroke="#5BD3F2" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="3" fill="#5BD3F2" />
    </svg>
  );
}
