import type {CSSProperties} from 'react';

// Fixed positions: random ones would differ between the server and the browser.
const DOTS = [
  {top: '26%', left: '62%', delay: '0.2s', duration: '2.4s'},
  {top: '58%', left: '24%', delay: '1.1s', duration: '3.1s'},
  {top: '71%', left: '68%', delay: '1.8s', duration: '2.7s'},
];

export default function RadarAnimation() {
  return (
    <div
      className="pointer-events-none absolute right-[-6vw] top-1/2 hidden h-[42vw] w-[42vw] max-h-[44rem] max-w-[44rem] -translate-y-1/2 opacity-[0.15] lg:block"
      aria-hidden="true"
    >
      <div className="radar-shell">
        <div className="radar-sweep" />
        {Array.from({length: 5}, (_, index) => (
          <div key={index} className="radar-ring" style={{inset: `${index * 10}%`}} />
        ))}
        {DOTS.map((dot) => (
          <span
            key={dot.top}
            className="radar-dot"
            style={
              {
                '--dot-top': dot.top,
                '--dot-left': dot.left,
                '--dot-delay': dot.delay,
                '--dot-duration': dot.duration,
              } as CSSProperties
            }
          />
        ))}
        <div className="radar-center" />
      </div>
    </div>
  );
}
