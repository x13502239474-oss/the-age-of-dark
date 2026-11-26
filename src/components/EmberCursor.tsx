import React, { useEffect, useRef } from 'react';
import { AccentTheme } from '../types/world';

interface EmberCursorProps {
  accent: AccentTheme;
  reducedMotion: boolean;
}

const CURSOR_GLOW: Record<AccentTheme, string> = {
  ember: 'rgba(217, 90, 30, 0.11)',
  gold: 'rgba(223, 192, 136, 0.10)',
  frost: 'rgba(106, 167, 199, 0.11)',
  abyss: 'rgba(124, 83, 176, 0.12)',
  ash: 'rgba(184, 147, 86, 0.09)',
};

/**
 * Restrained ambient torchlight that softly illuminates dark stone surfaces
 * near the pointer on desktop devices. Disabled in reducedMotion mode.
 */
export const EmberCursor: React.FC<EmberCursorProps> = ({ accent, reducedMotion }) => {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 220}px, ${currentY - 220}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[6] h-[440px] w-[440px] rounded-full will-change-transform"
      style={{
        background: `radial-gradient(circle, ${CURSOR_GLOW[accent]} 0%, rgba(7,6,6,0) 68%)`,
      }}
    />
  );
};
