'use client';

import {AnimatePresence, m} from 'framer-motion';
import {useEffect, useState} from 'react';

const ROTATE_MS = 3600;

/** Cycles through statements while an invisible copy of the longest one keeps the height fixed. */
export default function RotatingStatement({statements}: {statements: readonly string[]}) {
  const [index, setIndex] = useState(0);
  const longest = statements.reduce((a, b) => (b.length > a.length ? b : a), '');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % statements.length);
    }, ROTATE_MS);

    return () => window.clearInterval(interval);
  }, [statements.length]);

  return (
    <div className="relative grid min-h-[2.2rem] min-w-0 flex-1 overflow-hidden text-[clamp(1.05rem,2vw,1.45rem)] text-white/78 sm:min-h-[2.45rem]">
      <span aria-hidden="true" className="invisible leading-snug [grid-area:1/1]">
        {longest}
      </span>
      <div className="[grid-area:1/1]">
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={index}
            initial={{opacity: 0, y: 14, filter: 'blur(6px)'}}
            animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
            exit={{opacity: 0, y: -12, filter: 'blur(6px)'}}
            transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
            className="text-[clamp(1.05rem,2vw,1.45rem)] leading-snug"
          >
            {statements[index]}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
