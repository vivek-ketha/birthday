import React, { useEffect, useRef } from 'react';

/**
 * Lightweight, buttery-smooth 60fps stardust & micro-heart sparkle canvas
 * that blooms softly wherever her finger taps/glides on mobile or cursor moves on desktop.
 */
export default function TouchSparkleTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    const particles = [];
    let lastSpawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const palette = ['#E698A6', '#D4A55D', '#F5C4CE', '#EAD09B', '#DC7B8E'];

    const spawnParticles = (x, y, count = 2) => {
      for (let i = 0; i < count; i += 1) {
        if (particles.length > 75) particles.shift();
        particles.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.45 - Math.random() * 0.95,
          size: 3.5 + Math.random() * 4.5,
          life: 1,
          decay: 0.018 + Math.random() * 0.015,
          color: palette[Math.floor(Math.random() * palette.length)],
          isHeart: Math.random() > 0.45,
        });
      }
    };

    const onPointerMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn < 42) return;
      lastSpawn = now;
      spawnParticles(e.clientX, e.clientY, 2);
    };

    const onTouchStart = (e) => {
      const t = e.touches[0];
      if (t) spawnParticles(t.clientX, t.clientY, 6);
    };

    const onClick = (e) => {
      spawnParticles(e.clientX, e.clientY, 7);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const drawHeart = (x, y, size) => {
      const s = size * 0.55;
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.75);
      ctx.bezierCurveTo(x - s * 1.4, y - s * 0.3, x - s * 0.7, y - s * 1.35, x, y - s * 0.45);
      ctx.bezierCurveTo(x + s * 0.7, y - s * 1.35, x + s * 1.4, y - s * 0.3, x, y + s * 0.75);
      ctx.fill();
    };

    const drawStar = (x, y, size) => {
      const r = size * 0.75;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life * 0.78);
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          drawHeart(p.x, p.y, p.size * (0.7 + p.life * 0.35));
        } else {
          drawStar(p.x, p.y, p.size * (0.7 + p.life * 0.35));
        }
        ctx.restore();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="sparkle-trail-canvas" aria-hidden="true" />;
}
