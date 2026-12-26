'use client';

import {useEffect} from 'react';

/** Smooth wheel scrolling. Touch devices already scroll smoothly, so they skip the download. */
export default function SmoothScroll() {
  useEffect(() => {
    const canUse =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUse) return;

    let isCancelled = false;
    let destroy: (() => void) | undefined;

    void import('lenis').then(({default: Lenis}) => {
      if (isCancelled) return;
      const lenis = new Lenis({lerp: 0.14, smoothWheel: true, autoRaf: true});
      destroy = () => lenis.destroy();
    });

    return () => {
      isCancelled = true;
      destroy?.();
    };
  }, []);

  return null;
}
