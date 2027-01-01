import { useEffect, useState } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

/** False when the visitor's device asks for less motion. Follows changes to the setting. */
export function useMotion(): boolean {
  const [motion, setMotion] = useState(() => !window.matchMedia?.(QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia?.(QUERY);
    if (!mq) return;
    const on = () => setMotion(!mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return motion;
}
