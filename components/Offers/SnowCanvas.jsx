'use client';

import { useEffect, useRef } from 'react';

export default function SnowCanvas({ count = 120, color = '255,255,255', gold = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = true;
    let particles = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const makeParticle = (randomY) => {
      const seed = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: 0.8 + seed * 3.2,
        vy: 0.3 + seed * 1.2,
        a: Math.random() * Math.PI * 2,
        sway: 0.4 + Math.random() * 0.8,
        o: 0.35 + seed * 0.6,
        star: seed > 0.88,
        gold: gold && Math.random() < 0.18,
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const total = Math.round(count * Math.min(1, width / 1200) + count * 0.25);
      particles = Array.from({ length: total }, () => makeParticle(true));
    };

    const drawStar = (x, y, radius) => {
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const angle = (k * Math.PI) / 3;
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * radius * 2.2, y + Math.sin(angle) * radius * 2.2);
      }
      ctx.stroke();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.a += 0.01;
        p.y += p.vy;
        p.x += Math.sin(p.a) * p.sway * 0.6 + 0.15;
        if (p.y > height + 10 || p.x > width + 10) {
          Object.assign(p, makeParticle(false), { x: Math.random() * width });
        }
        const rgb = p.gold ? '255,215,106' : color;
        if (p.star) {
          ctx.strokeStyle = `rgba(${rgb},${p.o})`;
          ctx.lineWidth = 1;
          drawStar(p.x, p.y, p.r);
        } else {
          ctx.fillStyle = `rgba(${rgb},${p.o})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (inView) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            cancelAnimationFrame(rafId);
            if (inView) rafId = requestAnimationFrame(tick);
          })
        : null;

    if (io) {
      io.observe(canvas);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [count, color, gold]);

  return <canvas ref={canvasRef} className="snow" aria-hidden="true" />;
}
