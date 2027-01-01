import { useEffect, useRef } from 'react';

/** Thin trace under the header that fills as the page is read. */
export function ScrollProgress() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollTop / max) : 0})`;
    };
    const ask = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  return <span ref={ref} aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-trace via-trace-bright to-spark" style={{ transform: 'scaleX(0)' }} />;
}
