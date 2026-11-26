import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface BonfireTransitionProps {
  isTransitioning: boolean;
  label?: string;
  sublabel?: string;
}

export const BonfireTransition: React.FC<BonfireTransitionProps> = ({
  isTransitioning,
  label,
  sublabel,
}) => {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="bonfire-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeInOut' }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060505]"
        >
          {/* Ambient radial ember halo */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 0.85 }}
            exit={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="pointer-events-none absolute h-80 w-80 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(217,90,30,0.28) 0%, rgba(184,147,86,0.12) 42%, rgba(6,5,5,0) 72%)',
            }}
          />

          {/* Coiled Sword Bonfire SVG */}
          <motion.svg
            width="56"
            height="92"
            viewBox="0 0 56 92"
            fill="none"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 mb-6"
          >
            {/* Flame glow */}
            <path
              d="M28 24 C20 38 14 52 19 68 C22 76 34 76 37 68 C42 52 36 38 28 24 Z"
              fill="url(#emberGrad)"
              opacity="0.88"
            />
            <path
              d="M28 36 C24 46 21 56 24 66 C26 70 30 70 32 66 C35 56 32 46 28 36 Z"
              fill="#f3c47a"
              opacity="0.72"
            />
            {/* Coiled Sword */}
            <path
              d="M28 8 L28 74 M21 20 L35 20 M24 32 C32 36 22 44 31 50 C23 56 31 63 28 70"
              stroke="#d8cdb8"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Ash mound */}
            <path
              d="M10 78 Q28 69 46 78"
              stroke="#8f867c"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.65"
            />
            <defs>
              <linearGradient id="emberGrad" x1="28" y1="24" x2="28" y2="75" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e87a2e" />
                <stop offset="0.6" stopColor="#b93d14" />
                <stop offset="1" stopColor="#2e1209" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </motion.svg>

          {label && (
            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.35em' }}
              animate={{ opacity: 1, letterSpacing: '0.24em' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 text-center"
            >
              <div className="font-serif-cn text-xl tracking-[0.25em] text-[#e8dcc6] sm:text-2xl">
                {label}
              </div>
              {sublabel && (
                <div className="mt-2 font-cinzel text-[11px] uppercase tracking-[0.35em] text-[#b89356]/80">
                  {sublabel}
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
