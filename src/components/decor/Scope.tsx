import { useOnScreen } from '@/hooks/useOnScreen';

const PERIOD = 160;
const AMP = 62;
const MID = 100;
/** Three phases, 120° apart. Two spare periods let the drawing loop without a visible seam. */
const PHASES = [
  { color: '#FF9A3D', shift: 0 }, { color: '#5BD3F2', shift: 1 / 3 }, { color: '#35CF85', shift: 2 / 3 },
].map((p) => {
  let d = '';
  for (let x = 0; x <= 320 + PERIOD; x += 5) {
    d += `${x ? 'L' : 'M'}${x} ${(MID - AMP * Math.sin(2 * Math.PI * (x / PERIOD - p.shift))).toFixed(1)}`;
  }
  return { ...p, d };
});

/** Oscilloscope screen showing a running three-phase supply, with the phosphor afterglow of a real one. */
export function Scope({ className }: { className?: string }) {
  const [ref, onScreen] = useOnScreen<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 320 200" aria-hidden="true" className={className} data-paused={onScreen ? undefined : ''}>
      <rect width="320" height="200" fill="#0A1A33" />
      <path d={`${[40, 80, 120, 160, 200, 240, 280].map((x) => `M${x} 0V200`).join('')}${[20, 60, 100, 140, 180].map((y) => `M0 ${y}H320`).join('')}`} stroke="#183460" fill="none" />
      <path d="M0 100H320M160 0V200" stroke="#25467A" strokeWidth="1.5" fill="none" />
      <g className="scope-run" fill="none" strokeLinejoin="round">
        {PHASES.map((p) => (
          <g key={p.color} stroke={p.color}>
            <path d={p.d} strokeWidth="9" strokeOpacity=".08" />
            <path d={p.d} strokeWidth="5" strokeOpacity=".16" />
            <path d={p.d} strokeWidth="2" />
          </g>
        ))}
      </g>
    </svg>
  );
}
