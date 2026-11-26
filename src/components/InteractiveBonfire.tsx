import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Sparkles, X } from 'lucide-react';
import { RealmBonfire } from '../types/world';
import { ambientEngine } from '../audio/ambientEngine';

interface InteractiveBonfireProps {
  realmId?: string;
  bonfire: RealmBonfire;
  accent?: 'ember' | 'gold' | 'frost' | 'abyss' | 'ash';
  isLit?: boolean;
  onLightBonfire?: (realmId: string) => void;
  onRestAction?: () => void;
  actionLabel?: string;
}

export const InteractiveBonfire: React.FC<InteractiveBonfireProps> = ({
  realmId,
  bonfire,
  accent = 'ember',
  isLit = false,
  onLightBonfire,
  onRestAction,
  actionLabel,
}) => {
  const [open, setOpen] = useState(false);
  const [localKindled, setLocalKindled] = useState(isLit);

  const kindled = isLit || localKindled;

  const handleToggle = () => {
    if (!open) {
      setLocalKindled(true);
      if (realmId && onLightBonfire) {
        onLightBonfire(realmId);
      }
      ambientEngine.playBonfireChime();
    }
    setOpen(!open);
  };

  const glowColor =
    accent === 'frost'
      ? 'rgba(106, 167, 199, 0.35)'
      : accent === 'abyss'
      ? 'rgba(116, 74, 168, 0.38)'
      : 'rgba(217, 90, 30, 0.38)';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        className="group relative flex items-center gap-3.5 border border-[#b89356]/35 bg-[#100d0b]/90 px-5 py-3 text-left transition-all duration-300 hover:border-[#dfc088]/70 hover:bg-[#17120e]"
      >
        <span
          className="relative flex h-10 w-10 items-center justify-center border border-[#b89356]/40 bg-[#090706]"
          style={{ boxShadow: `0 0 22px ${glowColor}` }}
        >
          <Flame
            className={`h-5 w-5 transition-transform duration-500 group-hover:scale-110 ${
              kindled ? 'text-[#e57c35] animate-ember-flicker' : 'text-[#b89356]'
            }`}
          />
        </span>
        <div>
          <div className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#b89356]/85">
            {kindled ? 'BONFIRE LIT · 篝火已燃' : 'REST AT BONFIRE · 点燃篝火'}
          </div>
          <div className="mt-0.5 font-serif-cn text-sm text-[#ebe0cc] group-hover:text-white">
            {bonfire.name}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            className="gothic-frame mt-4 max-w-xl p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-[#dfc088]">
                <Sparkles className="h-4 w-4 text-[#d95a1e]" />
                <span className="font-cinzel text-xs uppercase tracking-[0.25em]">
                  {bonfire.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭篝火低语"
                className="text-[#8f867c] transition-colors hover:text-[#e8dcc6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 border-l border-[#d95a1e]/60 pl-4 font-serif-cn text-sm italic leading-relaxed text-[#e8dcc6]">
              「{bonfire.quote}」
            </p>

            <div className="gothic-divider my-4" />

            <p className="text-xs leading-relaxed text-[#bfb4a2]">{bonfire.loreReveal}</p>

            <div className="mt-4 border border-[#b89356]/20 bg-[#191410]/85 px-3.5 py-2.5 text-xs text-[#d6b67d]">
              <span className="font-semibold text-[#e6924f]">余烬线索：</span>
              {bonfire.hiddenClue}
            </div>

            {onRestAction && actionLabel && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onRestAction();
                }}
                className="mt-4 w-full border border-[#b89356]/45 bg-[#1c1510] py-2.5 font-serif-cn text-xs tracking-[0.22em] text-[#ecd7b2] transition-colors hover:border-[#dfc088] hover:bg-[#271c13]"
              >
                {actionLabel}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
