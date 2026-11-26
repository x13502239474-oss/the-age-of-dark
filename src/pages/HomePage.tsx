import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Volume2, VolumeX } from 'lucide-react';
import { WORLD_GUIDE } from '../data/guide';

interface HomePageProps {
  onEnterWorld: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  reducedMotion: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onEnterWorld,
  audioEnabled,
  onToggleAudio,
  reducedMotion,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 16;
      const ny = (e.clientY / window.innerHeight - 0.5) * 12;
      setParallax({ x: -nx, y: -ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050404]">
      {/* Full-bleed cinematic backdrop emerging from darkness */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        style={
          reducedMotion
            ? undefined
            : {
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.06)`,
                transition: 'transform 0.35s ease-out',
              }
        }
      >
        <img
          src="./art/hero-first-flame.jpg"
          alt="初始之火与灰烬废墟"
          className="h-full w-full object-cover object-center brightness-[0.68] contrast-[1.08] animate-slow-drift"
        />
      </motion.div>

      {/* Atmospheric vignette + distant First Flame ember pulse */}
      <div className="vignette-overlay pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0 animate-ember-flicker"
        style={{
          background:
            'radial-gradient(circle at 50% 62%, rgba(217, 90, 30, 0.22) 0%, rgba(184, 147, 86, 0.08) 28%, rgba(5, 4, 4, 0) 62%)',
        }}
      />

      {/* Restrained top-right audio control (no navbar on Home) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="fixed top-6 right-6 z-30"
      >
        <button
          type="button"
          onClick={onToggleAudio}
          className="flex items-center gap-2 border border-[#b89356]/30 bg-[#0b0908]/75 px-3.5 py-2 text-xs tracking-[0.16em] text-[#c9bba6] backdrop-blur-sm transition-colors hover:border-[#dfc088]/70 hover:text-[#f2e4c9]"
        >
          {audioEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#e67b35]" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#8f867c]" />
          )}
          <span>{audioEnabled ? '环境音已开启' : '开启环境音'}</span>
        </button>
      </motion.div>

      {/* Central monumental typography & prologue */}
      <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        {/* Subtle First Flame sigil */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="mb-6 flex flex-col items-center"
        >
          <div className="flex h-11 w-11 items-center justify-center border border-[#b89356]/40 bg-[#0c0908]/70 shadow-[0_0_32px_rgba(217,90,30,0.35)]">
            <Flame className="h-5 w-5 text-[#e3732c] animate-ember-flicker" />
          </div>
          <span className="mt-4 font-cinzel text-[10px] uppercase tracking-[0.45em] text-[#b89356]/85">
            DARK SOULS I &amp; III · IMMERSIVE CHRONICLE
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18, letterSpacing: '0.32em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.2em' }}
          transition={{ delay: 0.85, duration: 1.5, ease: 'easeOut' }}
          className="font-display text-3xl font-normal tracking-[0.2em] text-[#f3e6ce] drop-shadow-[0_4px_28px_rgba(0,0,0,0.95)] sm:text-5xl md:text-6xl"
        >
          THE AGE OF DARK
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1.3 }}
          className="mt-4 flex items-center gap-5"
        >
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#b89356]/70 sm:w-20" />
          <p className="font-serif-cn text-xl tracking-[0.48em] text-[#dfc088] sm:text-2xl">
            火之将熄
          </p>
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#b89356]/70 sm:w-20" />
        </motion.div>

        {/* Original Epic Prologue */}
        <motion.blockquote
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 1.4 }}
          className="mt-10 max-w-xl space-y-2.5 font-serif-cn text-sm leading-loose tracking-[0.18em] text-[#d9cebc]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base"
        >
          <p>「火焰曾照亮世界。</p>
          <p>王曾统治众生。</p>
          <p>但万物终将衰败。</p>
          <p>当最后的余烬散尽，世界将迎来它真正的命运。」</p>
        </motion.blockquote>

        {/* Enter World Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.25, duration: 1.1 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onEnterWorld}
            className="group relative overflow-hidden border border-[#b89356]/60 bg-[#0d0a08]/80 px-10 py-4 font-serif-cn text-sm tracking-[0.35em] text-[#f2e4ca] shadow-[0_0_40px_rgba(0,0,0,0.9)] transition-all duration-500 hover:border-[#e7a95f] hover:bg-[#1a110b]/90 hover:shadow-[0_0_45px_rgba(217,90,30,0.35)]"
          >
            <span className="relative z-10 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#d95a1e] transition-transform duration-500 group-hover:scale-125" />
              踏入这个世界
              <span className="h-1.5 w-1.5 rotate-45 bg-[#d95a1e] transition-transform duration-500 group-hover:scale-125" />
            </span>
          </button>
        </motion.div>

        {/* Subtle Watcher Whisper */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.72 }}
          transition={{ delay: 2.7, duration: 1.2 }}
          className="mt-12 max-w-md font-serif-cn text-xs leading-relaxed tracking-[0.1em] text-[#9b8f80]"
        >
          {WORLD_GUIDE.intro}
        </motion.p>
      </div>
    </section>
  );
};
