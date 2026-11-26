import React from 'react';
import { Eye, Flame, RotateCcw } from 'lucide-react';
import { REALMS } from '../data/realms';

interface FooterMonumentProps {
  litBonfires: string[];
  discoveredSecrets: string[];
  onReturnFirstFlame: () => void;
}

export const FooterMonument: React.FC<FooterMonumentProps> = ({
  litBonfires,
  discoveredSecrets,
  onReturnFirstFlame,
}) => {
  return (
    <footer className="relative z-10 border-t border-[#b89356]/20 bg-[#060505] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gothic-divider mb-8" />
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="font-cinzel text-xs tracking-[0.32em] text-[#dfc088]">
              THE AGE OF DARK · 火之将熄
            </div>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#8d8173]">
              非官方黑暗奇幻粉丝世界观体验作品 · 致敬《黑暗之魂1》与《黑暗之魂3》的史诗美学与悲剧叙事。所有场景美术、文案与环境音频均为原创构建。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-2 border border-[#b89356]/25 bg-[#100d0b] px-3.5 py-2 text-[#cbbba3]">
              <Flame className="h-3.5 w-3.5 text-[#d95a1e]" />
              <span>
                已点燃篝火：<strong className="text-[#f0d9ad]">{litBonfires.length}</strong> / {REALMS.length}
              </span>
            </div>

            <div className="flex items-center gap-2 border border-[#b89356]/25 bg-[#100d0b] px-3.5 py-2 text-[#cbbba3]">
              <Eye className="h-3.5 w-3.5 text-[#8ec3e2]" />
              <span>
                已揭开隐秘：<strong className="text-[#cde6f6]">{discoveredSecrets.length}</strong> / 3
              </span>
            </div>

            <button
              type="button"
              onClick={onReturnFirstFlame}
              className="flex items-center gap-1.5 border border-[#b89356]/40 bg-[#17120e] px-3.5 py-2 text-[#e6d5b8] transition-colors hover:border-[#dfc088] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#d95a1e]" />
              <span>重返初始之火</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
