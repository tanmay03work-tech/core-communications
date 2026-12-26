import type {CSSProperties} from 'react';
import FloatingMetrics from '@/components/hero/FloatingMetrics';
import HeroBackdrop from '@/components/hero/HeroBackdrop';
import MorphingWord from '@/components/hero/MorphingWord';
import RotatingStatement from '@/components/hero/RotatingStatement';
import TypedLine from '@/components/hero/TypedLine';
import {HERO} from '@/lib/constants';

const LEAD_LINE = 'Your business needs a story investors and customers care about';
const MORPH_WORDS = ['Credibility', 'Cut-through', 'Clarity'];
const METRICS = HERO.stats.map((stat) => ({
  value: `${stat.value}${stat.suffix}`,
  label: stat.label,
}));
const PROBLEM_STATEMENTS = [
  'Raising capital and need investors to understand your story?',
  'Entering Australia and need local market intelligence?',
  'Looking for earned media to amplify your marketing campaigns?',
  'Need greater visibility among customers, suppliers and partners?',
  'Want executives recognised as trusted industry voices?',
  'Launching innovative technology but struggling to explain its value?',
  'Expanding into new markets and need people to know who you are?',
  'Looking for a go-to-market communications strategy that resonates locally?',
];

function enter(delay: number, distance = 20) {
  return {'--enter-delay': `${delay}s`, '--enter-y': `${distance}px`} as CSSProperties;
}

export default function HeroSection() {
  return (
    <section className="hero-shell relative min-h-screen overflow-hidden border-b border-white/10 bg-deep">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1540px] grid-cols-1 gap-10 px-5 pb-16 pt-28 sm:px-container-padding lg:grid-cols-[minmax(0,1fr)_minmax(19rem,23rem)] lg:items-center lg:gap-12 lg:pb-20 lg:pt-32 xl:grid-cols-[minmax(0,1fr)_minmax(22rem,27rem)] xl:gap-16">
        <div className="min-w-0 max-w-[72rem] lg:justify-self-start">
          <div className="hero-enter section-tag mb-8" style={enter(0, 22)}>
            {HERO.tag}
          </div>

          <p
            className="hero-enter mb-4 max-w-[52rem] text-[clamp(1.05rem,2.4vw,1.5rem)] font-light leading-snug text-white/72"
            style={enter(0.08, 18)}
          >
            <TypedLine text={LEAD_LINE} />
          </p>

          <p
            className="hero-enter mb-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#E8B84B]"
            style={enter(0.12, 16)}
          >
            Welcome to Core Communications
          </p>

          <h1 className="max-w-full font-heading text-[clamp(2.45rem,11.5vw,3.2rem)] leading-[1.06] text-white sm:text-hero sm:leading-[0.98] xl:text-[clamp(4.05rem,4.45vw,5.45rem)]">
            <span className="mb-2 block overflow-x-visible overflow-y-hidden pb-[0.14em]">
              <span className="hero-line block max-w-full break-words xl:whitespace-nowrap" style={enter(0.14)}>
                {HERO.headline.line1}{' '}
              </span>
            </span>
            <span className="mb-2 block overflow-x-visible overflow-y-hidden pb-[0.14em]">
              <span className="hero-line block max-w-full break-words" style={enter(0.26)}>
                <span className="text-white/82">{HERO.headline.line2}</span>{' '}
                <MorphingWord words={MORPH_WORDS} />{' '}
              </span>
            </span>
            <span className="block overflow-x-visible overflow-y-hidden pb-[0.14em]">
              <span className="hero-line block max-w-full break-words" style={enter(0.38)}>
                {HERO.headline.line3}
              </span>
            </span>
          </h1>

          <p className="hero-slide mt-7 max-w-[48rem] text-body-lg text-white/68" style={enter(0, 28)}>
            {HERO.subtitle}
          </p>

          <div
            className="hero-enter mt-8 flex max-w-[62rem] flex-wrap items-baseline gap-x-3 gap-y-2 text-white"
            style={enter(0.42)}
          >
            <div className="shrink-0 text-[clamp(1.05rem,1.7vw,1.35rem)] font-semibold text-[#00D4AA]">You are</div>
            <RotatingStatement statements={PROBLEM_STATEMENTS} />
          </div>

          <div className="hero-enter mobile-scroll-pane -mx-5 mt-8 flex gap-3 px-5 pb-2 lg:hidden" style={enter(0.5)}>
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex min-h-[5.8rem] w-[19rem] shrink-0 items-center gap-3 rounded-[2rem] border border-white/10 bg-white/[0.06] px-4 py-3 text-white backdrop-blur-xl"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_6px_rgba(0,184,150,0.12)]" />
                <span className="w-[5.6rem] shrink-0 font-heading text-base font-bold tracking-tight">{metric.value}</span>
                <span className="min-w-0 text-[0.72rem] leading-snug tracking-[0.06em] text-white/62">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex lg:min-h-[34rem] lg:items-center lg:justify-end">
          <FloatingMetrics metrics={METRICS} />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-6 z-10 flex justify-center">
        <div className="hero-enter flex items-center gap-3 text-white/45" style={enter(0.8)}>
          <span className="hero-scroll-line" aria-hidden="true" />
          <span className="text-[0.7rem] uppercase tracking-[0.24em]">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
