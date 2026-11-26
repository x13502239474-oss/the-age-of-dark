import React, { useEffect, useRef } from 'react';
import { AccentTheme } from '../types/world';

interface AshParticlesProps {
  accent: AccentTheme;
  reducedMotion: boolean;
  intensity?: 'low' | 'normal' | 'high';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  isEmber: boolean;
  wobble: number;
  wobbleSpeed: number;
}

const ACCENT_COLORS: Record<AccentTheme, string> = {
  ember: '217, 90, 30',
  gold: '223, 192, 136',
  frost: '122, 184, 218',
  abyss: '132, 86, 184',
  ash: '184, 147, 86',
};

export const AshParticles: React.FC<AshParticlesProps> = ({
  accent,
  reducedMotion,
  intensity = 'normal',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = intensity === 'high' ? 68 : intensity === 'low' ? 28 : 46;
    const particles: Particle[] = Array.from({ length: count }, () => {
      const isEmber = Math.random() < 0.34;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: isEmber ? -(0.22 + Math.random() * 0.55) : 0.14 + Math.random() * 0.35,
        size: isEmber ? 1.2 + Math.random() * 2.1 : 1.0 + Math.random() * 2.6,
        alpha: isEmber ? 0.35 + Math.random() * 0.55 : 0.12 + Math.random() * 0.25,
        isEmber,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.015,
      };
    });

    const emberRGB = ACCENT_COLORS[accent] || ACCENT_COLORS.ember;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.25;
        p.y += p.vy;

        if (p.isEmber && p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        } else if (!p.isEmber && p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        if (p.isEmber) {
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.4);
          glow.addColorStop(0, `rgba(${emberRGB}, ${p.alpha})`);
          glow.addColorStop(1, `rgba(${emberRGB}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(176, 168, 158, ${p.alpha})`;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 0.65, p.wobble, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [accent, reducedMotion, intensity]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] opacity-85"
    />
  );
};
