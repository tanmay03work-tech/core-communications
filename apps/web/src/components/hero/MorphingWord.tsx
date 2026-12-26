'use client';

import {AnimatePresence, m} from 'framer-motion';
import {useEffect, useState} from 'react';
import {useReducedMotionSafe} from '@/hooks/useReducedMotionSafe';

const MORPH_MS = 2800;

export default function MorphingWord({words}: {words: readonly string[]}) {
  const prefersReducedMotion = useReducedMotionSafe();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, MORPH_MS);

    return () => window.clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-flex min-h-[1.1em] min-w-[10ch] overflow-hidden align-baseline text-accent">
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={words[index]}
          initial={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 20, filter: 'blur(4px)'}}
          animate={prefersReducedMotion ? {opacity: 1} : {opacity: 1, y: 0, filter: 'blur(0px)'}}
          exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -16, filter: 'blur(4px)'}}
          transition={prefersReducedMotion ? {duration: 0} : {duration: 0.4, ease: [0.22, 1, 0.36, 1]}}
          className="block whitespace-nowrap font-serif italic"
        >
          {words[index]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
