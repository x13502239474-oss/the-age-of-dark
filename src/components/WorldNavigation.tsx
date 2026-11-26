import React, { useState } from 'react';
import {
  Compass,
  Crown,
  Flame,
  Hourglass,
  Menu,
  Network,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ViewId } from '../types/world';

interface WorldNavigationProps {
  currentView: ViewId;
  onNavigate: (view: ViewId, label?: string, sublabel?: string) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string; en: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'world-map', label: '世界疆域', en: 'REALMS', icon: Compass },
  { id: 'anor-londo', label: '亚诺尔隆德', en: 'ANOR LONDO', icon: Crown },
  { id: 'chronicle', label: '历史编年史', en: 'CHRONICLE', icon: Hourglass },
  { id: 'characters', label: '人物档案', en: 'LEGENDS', icon: Users },
  { id: 'lore', label: '世界观星图', en: 'LORE', icon: Network },
];

export const WorldNavigation: React.FC<WorldNavigationProps> = ({
  currentView,
  onNavigate,
  audioEnabled,
  onToggleAudio,
  reducedMotion,
  onToggleReducedMotion,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (currentView === 'home') return null;

  const handleNav = (id: ViewId, label: string, en: string) => {
    setMobileOpen(false);
    onNavigate(id, label, en);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#b89356]/20 bg-[#080706]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Return to First Flame */}
        <button
          type="button"
          onClick={() => handleNav('home', '火之将熄', 'THE AGE OF DARK')}
          className="group flex items-center gap-3 text-left"
          title="返回初始之火"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#b89356]/40 bg-[#120e0b] transition-colors group-hover:border-[#e0823c]">
            <Flame className="h-4 w-4 text-[#d95a1e] group-hover:animate-ember-flicker" />
          </span>
          <div>
            <div className="font-cinzel text-xs font-semibold tracking-[0.24em] text-[#e6d7bd] group-hover:text-[#f5e7cc]">
              THE AGE OF DARK
            </div>
            <div className="font-serif-cn text-[10px] tracking-[0.3em] text-[#9c8e7b]">
              火之将熄
            </div>
          </div>
        </button>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="主世界导航">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              currentView === item.id || (currentView === 'realm' && item.id === 'world-map');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id, item.label, item.en)}
                className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-2 font-serif-cn text-xs tracking-[0.16em] transition-colors ${
                  active
                    ? 'text-[#f0dec0]'
                    : 'text-[#a39686] hover:text-[#dfd0b8]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#d95a1e]' : 'text-[#8f867c]'}`} />
                <span>{item.label}</span>
                {active && (
                  <span className="absolute right-3 bottom-0 left-3 h-[1px] bg-gradient-to-r from-transparent via-[#dfc088] to-transparent" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioEnabled ? '关闭环境音效' : '开启环境音效'}
            title={audioEnabled ? '关闭环境音效' : '开启环境音效（合成黑暗环境音）'}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 py-1.5 text-[11px] tracking-[0.12em] transition-colors ${
              audioEnabled
                ? 'border-[#d95a1e]/60 bg-[#24130b]/80 text-[#f1c79c]'
                : 'border-[#b89356]/25 bg-[#120f0d] text-[#9b8e7d] hover:border-[#b89356]/50 hover:text-[#dfd0b8]'
            }`}
          >
            {audioEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#e67b35]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{audioEnabled ? '环境音：开' : '环境音：关'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-label={reducedMotion ? '开启完整动态效果' : '开启低耗静态模式'}
            title={reducedMotion ? '当前为低动态/降级模式，点击恢复粒子与动画' : '点击减少动态效果（适合低性能设备）'}
            className={`hidden shrink-0 items-center gap-1 whitespace-nowrap border px-2.5 py-1.5 text-[11px] tracking-[0.1em] transition-colors sm:flex ${
              reducedMotion
                ? 'border-[#b89356]/60 bg-[#1e1812] text-[#e5cfa3]'
                : 'border-[#b89356]/20 bg-[#120f0d] text-[#8d8173] hover:text-[#d8cdb8]'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>{reducedMotion ? '静态' : '动效'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="切换导航菜单"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#b89356]/30 text-[#d8cdb8] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#b89356]/20 bg-[#0b0908]/98 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id, item.label, item.en)}
                  className={`flex items-center justify-between border px-3.5 py-3 text-left font-serif-cn text-sm tracking-[0.15em] ${
                    active
                      ? 'border-[#b89356]/55 bg-[#18130e] text-[#f0dec0]'
                      : 'border-transparent text-[#a89b8a]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#b89356]" />
                    {item.label}
                  </span>
                  <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#7a6f62]">
                    {item.en}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onToggleReducedMotion();
                setMobileOpen(false);
              }}
              className="mt-2 border border-[#b89356]/25 px-3.5 py-2.5 text-left text-xs text-[#9b8e7d]"
            >
              动态效果：{reducedMotion ? '已降级为静态模式（点击恢复）' : '完整开启（点击降级）'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
