'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix: string;
  fallback: string;
}

export function AnimatedCounter({ value, decimals = 0, suffix, fallback }: AnimatedCounterProps) {
  const ref = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(fallback);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setDisplay(value.toFixed(decimals) + suffix);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated.current) return;
          hasAnimated.current = true;
          observer.unobserve(el);

          const startTime = performance.now();
          const duration = 1200;

          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setDisplay((value * ease).toFixed(decimals) + suffix);
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals, suffix]);

  return <b ref={ref}>{display}</b>;
}
