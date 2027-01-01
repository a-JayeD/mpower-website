import { createElement, useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

const STAGGER_MS = 80;

/**
 * Each direct child slides into focus (blurred → sharp) the first time it
 * scrolls into view; children that arrive together follow one another.
 * Children added later ("Load more") are picked up too.
 * With "reduce motion" on, index.css shows everything immediately.
 */
export function Reveal({ as = 'div', className, children }: {
  as?: 'div' | 'ul'; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries, self) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * STAGGER_MS}ms`);
        el.setAttribute('data-in', '');
        self.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px' }) : null;
    const watch = (nodes: Iterable<Node>) => {
      for (const n of nodes) {
        if (!(n instanceof HTMLElement) || n.hasAttribute('data-in')) continue;
        if (io) io.observe(n); else n.setAttribute('data-in', '');
      }
    };
    watch(root.children);
    // A child may swap its own root element (e.g. once settings load) without this component rendering again.
    const added = new MutationObserver((records) => records.forEach((r) => watch(r.addedNodes)));
    added.observe(root, { childList: true });
    return () => { io?.disconnect(); added.disconnect(); };
  }, []);

  return createElement(as, { ref, className: cn('reveal', className) }, children);
}
