import {Container} from '@/components/layout/Container';

type PageHeroProps = {
  tag: string;
  heading: string;
  intro: string;
};

export default function PageHero({tag, heading, intro}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-grid" aria-hidden="true" />
      <div className="page-hero-glow" aria-hidden="true" />
      <Container className="relative z-10 max-w-7xl">
        <div className="max-w-3xl">
          <div className="section-tag mb-6">{tag}</div>
          <h1 className="font-semibold leading-[1.02] tracking-[-0.03em] text-white" style={{fontSize: 'var(--step-h1)'}}>
            {heading}
          </h1>
          <p className="mt-6 max-w-2xl font-sans text-[1rem] font-normal leading-relaxed text-white/74">{intro}</p>
        </div>
      </Container>
    </section>
  );
}
