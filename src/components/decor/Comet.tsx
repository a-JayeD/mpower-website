import type { CSSProperties } from 'react';

const TAILS = [
  { len: 0.22, opacity: 0.12, width: 2.4 },
  { len: 0.16, opacity: 0.16, width: 2 },
  { len: 0.1, opacity: 0.26, width: 1.7 },
  { len: 0.06, opacity: 0.42, width: 1.4 },
  { len: 0.02, opacity: 1, width: 1.2 },
];

/**
 * A pulse of current running along a path, smeared along its direction of
 * travel like a moving light in a long exposure. The blur is a few strokes of
 * falling length sharing one head, which is far cheaper than a blur filter.
 */
export function Comet({ d, color, width = 2, duration = 4, delay = 0, tail = 1, paused }: {
  d: string; color: string; width?: number; duration?: number; delay?: number; /** Trail length, relative to the path */ tail?: number; paused?: boolean;
}) {
  return (
    <g fill="none" stroke={color} className="motion-only">
      {TAILS.map((t) => (
        <path key={t.len} d={d} pathLength={1} className="comet" strokeWidth={width * t.width} strokeOpacity={t.opacity}
          strokeDasharray={`${t.len * tail} 3`}
          style={{
            '--tail': `${t.len * tail}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s`,
            animationPlayState: paused ? 'paused' : undefined,
          } as CSSProperties} />
      ))}
    </g>
  );
}
