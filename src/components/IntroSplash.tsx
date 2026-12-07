'use client';

import { useEffect, useState } from 'react';

export function IntroSplash() {
  const [phase, setPhase] = useState<'idle' | 'showing' | 'revealing' | 'done'>('idle');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyPlayed = window.sessionStorage.getItem('venture_intro_seen') === '1';

    if (prefersReduced || alreadyPlayed) {
      setPhase('done');
      return;
    }

    setPhase('showing');
    window.sessionStorage.setItem('venture_intro_seen', '1');

    const revealTimer = window.setTimeout(() => setPhase('revealing'), 650);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1020);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'idle' || phase === 'done') return null;

  return (
    <div
      className={`intro-screen ${phase === 'revealing' ? 'is-revealing' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1600 400" role="presentation" focusable="false">
        <text className="intro-word" x="800" y="290" textAnchor="middle">
          VENTURE
        </text>
      </svg>
    </div>
  );
}
