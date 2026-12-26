'use client';

import {useEffect, useState} from 'react';

const TYPE_MS = 80;
const DELETE_MS = 45;
const HOLD_MS = 1200;

/** Types a line, deletes it and repeats. The full text reserves its space, so nothing below moves. */
export default function TypedLine({text}: {text: string}) {
  const [length, setLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const isComplete = length === text.length;
    const timeout = window.setTimeout(
      () => {
        if (isDeleting ? length === 0 : isComplete) {
          setIsDeleting(!isDeleting);
          return;
        }

        setLength(length + (isDeleting ? -1 : 1));
      },
      isDeleting ? DELETE_MS : isComplete ? HOLD_MS : TYPE_MS,
    );

    return () => window.clearTimeout(timeout);
  }, [isDeleting, length, text]);

  return (
    <span className="grid">
      <span className="opacity-0 [grid-area:1/1]">{text}</span>
      <span aria-hidden="true" className="[grid-area:1/1]">
        {text.slice(0, length)}
        <span className="ml-1 inline-block h-[1.05em] w-px animate-pulse bg-accent/80 align-middle" />
      </span>
    </span>
  );
}
