import type {CSSProperties} from 'react';

type Metric = {
  value: string;
  label: string;
};

export default function FloatingMetrics({metrics}: {metrics: Metric[]}) {
  return (
    <div className="relative z-20 flex w-full max-w-[22rem] flex-col gap-4">
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          className="hero-enter"
          style={{'--enter-x': '20px', '--enter-y': '18px', '--enter-delay': `${index * 0.12}s`} as CSSProperties}
        >
          <div className="metric-pill glow-card relative flex min-h-[6.1rem] w-full items-center gap-4 rounded-[2rem] border border-white/10 bg-white/[0.06] px-5 py-3 backdrop-blur-xl hover:-translate-x-1.5 hover:border-accent/40">
            <span className="metric-dot" />
            <span className="w-[7rem] shrink-0 font-heading text-lg font-bold tracking-tight text-white">{metric.value}</span>
            <span className="min-w-0 text-sm leading-snug tracking-[0.08em] text-white/58">{metric.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
