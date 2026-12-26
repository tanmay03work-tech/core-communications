'use client';

import {useEffect} from 'react';

/** Tells the card under the mouse where the pointer is; `.glow-card` draws the light. */
export default function PointerGlow() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let frame = 0;

    const handleMove = (event: PointerEvent) => {
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>('.glow-card') : null;
      if (!card) return;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
      });
    };

    document.addEventListener('pointermove', handleMove, {passive: true});

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return null;
}
