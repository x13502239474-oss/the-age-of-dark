import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Flame, MessageSquare, Sparkles, X } from 'lucide-react';
import { ViewId } from '../types/world';
import { getGuideContextGreeting, getGuideTopics, WORLD_GUIDE } from '../data/guide';

interface WorldGuideWidgetProps {
  currentView: ViewId;
  activeRealmId?: string | null;
  anorLondoIllusionBroken?: boolean;
  darkmoonWallOpened?: boolean;
  visitedCount: number;
  litBonfireCount: number;
  discoveredSecretsCount: number;
}

export const WorldGuideWidget: React.FC<WorldGuideWidgetProps> = ({
  currentView,
  activeRealmId,
  anorLondoIllusionBroken,
  darkmoonWallOpened,
  visitedCount,
  litBonfireCount,
  discoveredSecretsCount,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    setSelectedTopicId(null);
  }, [currentView, activeRealmId, anorLondoIllusionBroken, darkmoonWallOpened]);

  if (currentView === 'home') return null;

  const greeting = getGuideContextGreeting(currentView, activeRealmId, anorLondoIllusionBroken);
  const baseTopics = getGuideTopics(currentView, activeRealmId, anorLondoIllusionBroken);

  const topics =
    discoveredSecretsCount >= 1 || litBonfireCount >= 2
      ? [
          ...baseTopics,
          {
            id: 'final-whisper',
            label: '【已解锁】你眼中的“火之终局”究竟是什么？',
            reply:
              darkmoonWallOpened && anorLondoIllusionBroken
                ? '「你既已刺破亚诺尔隆德的黄昏，又踏入葛温空荡的衣冠冢……你应当比任何人都明白：神明早已离场。与其再次焚烧自己换取转瞬即逝的余温，不如安静地接纳黑夜——因为在足够深沉的黑暗之后，总会有微小的火光重新在远方跃动。」'
                : '「你已在这片废墟中点燃了数簇余烬，也听见了石碑后的低语。去往亚诺尔隆德吧，击碎幻象并开启暗月灵庙的雕像幻壁——唯有见过神明最脆弱的真相，你才算真正理解这场持续千年的轮回。」',
            clue: `探索进度：已燃篝火 ${litBonfireCount} 处 · 已揭开世界隐秘 ${discoveredSecretsCount}/3 项`,
          },
        ]
      : baseTopics;

  const activeTopic = topics.find((t) => t.id === selectedTopicId);

  return (
    <div className="fixed right-3 bottom-3 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="gothic-frame mb-3 w-[calc(100vw-1.5rem)] max-w-md overflow-hidden"
            aria-label="世界引导者对话"
          >
            {/* Header with portrait */}
            <div className="relative flex items-center gap-3.5 border-b border-[#b89356]/25 bg-[#120e0c] px-5 py-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden border border-[#b89356]/55">
                <img
                  src={WORLD_GUIDE.portrait}
                  alt={WORLD_GUIDE.name}
                  className="h-full w-full scale-150 object-cover object-center brightness-90 contrast-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080605]/70 via-transparent to-transparent" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-serif-cn text-sm font-medium text-[#efe2ca]">
                  {WORLD_GUIDE.name}
                </div>
                <div className="font-cinzel text-[10px] tracking-[0.18em] text-[#a79274]">
                  {WORLD_GUIDE.englishName}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProfile(!showProfile)}
                className="border border-[#b89356]/30 px-2 py-1 text-[10px] tracking-[0.12em] text-[#c7b392] hover:border-[#dfc088] hover:text-white"
              >
                {showProfile ? '返回对话' : '其人来历'}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="收起守望者对话"
                className="text-[#8f867c] transition-colors hover:text-[#e8dcc6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
              {showProfile ? (
                <div className="space-y-3 text-xs leading-relaxed text-[#c6baa7]">
                  <p className="font-serif-cn text-sm text-[#e7d6b8]">{WORLD_GUIDE.title}</p>
                  <p>{WORLD_GUIDE.backstory}</p>
                  <div className="grid grid-cols-3 gap-2 border border-[#b89356]/25 bg-[#16120e] p-3 text-center text-[11px]">
                    <div>
                      <div className="text-[#9b8e7d]">踏足疆域</div>
                      <div className="mt-0.5 font-cinzel text-sm text-[#dfc088]">{visitedCount}</div>
                    </div>
                    <div>
                      <div className="text-[#9b8e7d]">点燃篝火</div>
                      <div className="mt-0.5 font-cinzel text-sm text-[#e88a45]">{litBonfireCount}</div>
                    </div>
                    <div>
                      <div className="text-[#9b8e7d]">揭开隐秘</div>
                      <div className="mt-0.5 font-cinzel text-sm text-[#8ec3e2]">{discoveredSecretsCount}/3</div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Her narrative voice */}
                  <div className="border-l-2 border-[#b89356]/60 bg-[#14100d]/90 px-4 py-3.5">
                    <p className="font-serif-cn text-sm leading-relaxed text-[#eae0ce]">
                      {activeTopic ? activeTopic.reply : greeting}
                    </p>
                    {activeTopic?.clue && (
                      <div className="mt-3 flex items-start gap-2 border-t border-[#b89356]/20 pt-2.5 text-xs text-[#e09d5e]">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{activeTopic.clue}</span>
                      </div>
                    )}
                  </div>

                  {/* Inquiry choices */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#8f867c]">
                      <span>ASK THE WATCHER · 向守望者低语</span>
                      <span className="flex items-center gap-1 text-[#b89356]">
                        <Eye className="h-3 w-3" />
                        {discoveredSecretsCount}/3
                      </span>
                    </div>
                    {topics.map((topic) => {
                      const active = selectedTopicId === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setSelectedTopicId(topic.id)}
                          className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left font-serif-cn text-xs transition-all ${
                            active
                              ? 'border-[#d95a1e]/70 bg-[#21140d] text-[#f4e4c7]'
                              : 'border-[#b89356]/25 bg-[#110e0c] text-[#c3b6a2] hover:border-[#b89356]/60 hover:bg-[#191410] hover:text-[#efe3cd]'
                          }`}
                        >
                          <span>{topic.label}</span>
                          <Flame
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? 'text-[#e67b35]' : 'text-[#6e5a3c]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="group relative flex items-center gap-3 border border-[#b89356]/50 bg-[#0d0a09]/95 px-3 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.85)] transition-all hover:border-[#dfc088] sm:px-3.5 sm:py-2.5"
      >
        <div className="relative h-8 w-8 overflow-hidden border border-[#b89356]/60 sm:h-9 sm:w-9">
          <img
            src={WORLD_GUIDE.portrait}
            alt="瑟拉"
            className="h-full w-full scale-150 object-cover brightness-90"
          />
          <span className="absolute right-0.5 bottom-0.5 h-2 w-2 rounded-full bg-[#e67b35] shadow-[0_0_8px_#e67b35]" />
        </div>
        <div className="hidden text-left sm:block">
          <div className="font-serif-cn text-xs text-[#efe2ca]">守望者 · 瑟拉</div>
          <div className="font-cinzel text-[9px] uppercase tracking-[0.22em] text-[#9b8a72]">
            {open ? '收起低语' : '聆听指引'}
          </div>
        </div>
        <MessageSquare className="h-4 w-4 text-[#b89356] sm:hidden" />
      </button>
    </div>
  );
};
