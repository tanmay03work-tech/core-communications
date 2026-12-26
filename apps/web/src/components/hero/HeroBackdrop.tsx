'use client';

import dynamic from 'next/dynamic';
import {m, useScroll, useTransform} from 'framer-motion';
import {useRef} from 'react';
import RadarAnimation from '@/components/hero/RadarAnimation';

const ParticleCanvas = dynamic(() => import('@/components/hero/ParticleCanvas'), {ssr: false});

export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement | null>(null);
  const {scrollYProgress} = useScroll({target: ref, offset: ['start start', 'end start']});

  const blobOneX = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const blobOneY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const blobTwoX = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const blobTwoY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const blobThreeX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const blobThreeY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <ParticleCanvas />
      <div className="hero-grid" />
      <div className="hero-noise" />
      <m.div className="hero-blob hero-blob-one" style={{x: blobOneX, y: blobOneY}} />
      <m.div className="hero-blob hero-blob-two" style={{x: blobTwoX, y: blobTwoY}} />
      <m.div className="hero-blob hero-blob-three" style={{x: blobThreeX, y: blobThreeY}} />
      <RadarAnimation />
    </div>
  );
}
