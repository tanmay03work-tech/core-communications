'use client';

import dynamic from 'next/dynamic';

const CustomCursor = dynamic(() => import('@/components/layout/CustomCursor'), {ssr: false});
const PointerGlow = dynamic(() => import('@/components/layout/PointerGlow'), {ssr: false});
const SmoothScroll = dynamic(() => import('@/components/layout/SmoothScroll'), {ssr: false});

/** Decorative behaviour that is loaded after the page itself. */
export default function ClientEffects() {
  return (
    <>
      <CustomCursor />
      <PointerGlow />
      <SmoothScroll />
    </>
  );
}
