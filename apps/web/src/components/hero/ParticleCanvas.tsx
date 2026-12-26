'use client';

import {useEffect, useRef} from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
};

const DESKTOP_COUNT = 130;
const MOBILE_COUNT = 70;
const MOBILE_WIDTH = 768;
const CONNECTION_DISTANCE = 130;
const MAX_LINE_OPACITY = 0.28;
// Lines are drawn in a few opacity groups rather than one canvas call per line.
const LINE_GROUPS = 8;
const MOUSE_RADIUS = 110;
const FRAME_MS = 1000 / 30;
// Speeds were tuned for 60 frames a second; two steps per frame keep the same pace at 30.
const STEPS_PER_FRAME = 2;
const COLORS = ['rgba(0, 184, 150, 0.88)', 'rgba(0, 212, 170, 0.74)'];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function createParticles(width: number, height: number): Particle[] {
  return Array.from({length: width < MOBILE_WIDTH ? MOBILE_COUNT : DESKTOP_COUNT}, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: randomBetween(-0.35, 0.35),
    vy: randomBetween(-0.35, 0.35),
    radius: randomBetween(0.3, 1.8),
    color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
  }));
}

function moveParticle(particle: Particle, width: number, height: number, mouse: {x: number; y: number} | null) {
  if (mouse) {
    const dx = particle.x - mouse.x;
    const dy = particle.y - mouse.y;
    const distance = Math.hypot(dx, dy);

    if (distance > 0 && distance < MOUSE_RADIUS) {
      const force = ((MOUSE_RADIUS - distance) / MOUSE_RADIUS) * 0.14;
      particle.vx += (dx / distance) * force;
      particle.vy += (dy / distance) * force;
    }
  }

  particle.x += particle.vx;
  particle.y += particle.vy;
  particle.vx *= 0.995;
  particle.vy *= 0.995;

  if (particle.x <= 0 || particle.x >= width) {
    particle.vx *= -1;
    particle.x = Math.max(0, Math.min(width, particle.x));
  }

  if (particle.y <= 0 || particle.y >= height) {
    particle.vy *= -1;
    particle.y = Math.max(0, Math.min(height, particle.y));
  }
}

function draw(context: CanvasRenderingContext2D, particles: Particle[], width: number, height: number) {
  context.clearRect(0, 0, width, height);

  for (const particle of particles) {
    context.beginPath();
    context.fillStyle = particle.color;
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }

  const groups = Array.from({length: LINE_GROUPS}, () => new Path2D());

  for (let i = 0; i < particles.length; i += 1) {
    const a = particles[i]!;

    for (let j = i + 1; j < particles.length; j += 1) {
      const b = particles[j]!;
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const squared = dx * dx + dy * dy;

      if (squared < CONNECTION_DISTANCE * CONNECTION_DISTANCE) {
        const strength = 1 - Math.sqrt(squared) / CONNECTION_DISTANCE;
        const group = groups[Math.min(LINE_GROUPS - 1, Math.floor(strength * LINE_GROUPS))]!;
        group.moveTo(a.x, a.y);
        group.lineTo(b.x, b.y);
      }
    }
  }

  context.lineWidth = 0.8;
  groups.forEach((group, index) => {
    context.strokeStyle = `rgba(0, 184, 150, ${((index + 0.5) / LINE_GROUPS) * MAX_LINE_OPACITY})`;
    context.stroke(group);
  });
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest('section');
    const context = canvas?.getContext('2d');

    if (!canvas || !hero || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let mouse: {x: number; y: number} | null = null;
    let isOnScreen = true;
    let frame = 0;
    let lastDraw = 0;

    const tick = (now: number) => {
      frame = window.requestAnimationFrame(tick);
      if (now - lastDraw < FRAME_MS - 2) return;
      lastDraw = now;

      for (const particle of particles) {
        for (let step = 0; step < STEPS_PER_FRAME; step += 1) moveParticle(particle, width, height, mouse);
      }

      draw(context, particles, width, height);
    };

    const updatePlayback = () => {
      window.cancelAnimationFrame(frame);
      if (!reducedMotion && isOnScreen && !document.hidden && width > 0) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;

      // Mobile browsers change the height while scrolling; only a real change restarts the field.
      if (nextWidth !== width || particles.length === 0) {
        particles = createParticles(nextWidth, nextHeight);
      }

      width = nextWidth;
      height = nextHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(context, particles, width, height);
      updatePlayback();
    });

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isOnScreen = entry?.isIntersecting ?? true;
      updatePlayback();
    });

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      mouse = {x: event.clientX - bounds.left, y: event.clientY - bounds.top};
    };
    const handlePointerLeave = () => {
      mouse = null;
    };

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', updatePlayback);
    hero.addEventListener('pointermove', handlePointerMove);
    hero.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}
