import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { REALMS } from '../data/realms';
import { CharacterData, RealmData } from '../types/world';
import { GothicCrest } from '../components/GothicCrest';

interface CharactersPageProps {
  initialCharacterId?: string | null;
  onSelectRealm: (realm: RealmData) => void;
}

type LineageFilter = 'all' | 'sunlight' | 'lords' | 'abyss';

const LINEAGE_TABS: { id: LineageFilter; label: string }[] = [
  { id: 'all', label: '全部灵魂 (12)' },
  { id: 'sunlight', label: '太阳王朝与众神' },
  { id: 'lords', label: '薪王与洛斯里克' },
  { id: 'abyss', label: '深渊与流浪骑士' },
];

export const CharactersPage: React.FC<CharactersPageProps> = ({
  initialCharacterId,
  onSelectRealm,
}) => {
  const [activeId, setActiveId] = useState<string | null>(initialCharacterId || null);
  const [lineage, setLineage] = useState<LineageFilter>('all');

  useEffect(() => {
    if (initialCharacterId) {
      setActiveId(initialCharacterId);
    }
  }, [initialCharacterId]);

  const handleSelectCharacter = (id: string | null) => {
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeIndex = CHARACTERS.findIndex((c) => c.id === activeId);
  const activeChar = activeIndex >= 0 ? CHARACTERS[activeIndex] : null;
  const activeRealm = activeChar
    ? REALMS.find((r) => r.id === activeChar.realmId)
    : null;

  const filteredChars = CHARACTERS.filter((c) => {
    if (lineage === 'all') return true;
    if (lineage === 'sunlight') return ['gwyn', 'nameless-king', 'solaire', 'aldrich'].includes(c.id);
    if (lineage === 'lords') return ['lothric-prince', 'lorian-prince', 'lords-of-cinder', 'dancer'].includes(c.id);
    return ['artorias', 'abyss-watchers', 'oscar', 'gael'].includes(c.id);
  });

  const getAccentBorder = (accent: CharacterData['accent']) => {
    switch (accent) {
      case 'frost':
        return 'border-[#6aa7c7]/45 hover:border-[#9cd0eb]';
      case 'abyss':
        return 'border-[#7c53b0]/45 hover:border-[#b08ae0]';
      case 'ember':
        return 'border-[#d95a1e]/45 hover:border-[#f08b4f]';
      default:
        return 'border-[#b89356]/40 hover:border-[#ebd09c]';
    }
  };

  const getPosterImageFilter = (char: CharacterData) => {
    if (char.id === 'nameless-king') return 'hue-rotate(190deg) saturate(0.75) contrast(1.2) brightness(0.65)';
    if (char.id === 'aldrich') return 'hue-rotate(235deg) saturate(0.95) contrast(1.22) brightness(0.62)';
    if (char.id === 'dancer') return 'hue-rotate(15deg) saturate(1.1) contrast(1.12) brightness(0.74)';
    if (char.id === 'lorian-prince') return 'sepia(0.28) saturate(1.2) contrast(1.14) brightness(0.66)';
    return undefined;
  };

  const getGridSpan = (style: CharacterData['layoutStyle']) => {
    switch (style) {
      case 'monolith':
        return 'md:col-span-6 lg:col-span-5 min-h-[460px]';
      case 'wide-banner':
        return 'md:col-span-12 lg:col-span-7 min-h-[380px]';
      case 'split-cathedral':
        return 'md:col-span-6 lg:col-span-6 min-h-[400px]';
      default:
        return 'md:col-span-6 lg:col-span-4 min-h-[430px]';
    }
  };

  const prevChar =
    activeIndex >= 0
      ? CHARACTERS[(activeIndex - 1 + CHARACTERS.length) % CHARACTERS.length]
      : null;
  const nextChar =
    activeIndex >= 0 ? CHARACTERS[(activeIndex + 1) % CHARACTERS.length] : null;

  return (
    <div className="min-h-screen bg-[#070606] pt-20 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {activeChar ? (
            /* Movie-Poster Full Character Dossier */
            <motion.article
              key={activeChar.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectCharacter(null)}
                  className="inline-flex items-center gap-2 border border-[#b89356]/35 bg-[#100d0b] px-4 py-2 text-xs tracking-[0.18em] text-[#dfd1b8] hover:border-[#dfc088]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  返回众生与首领长廊
                </button>

                <div className="flex items-center gap-2">
                  {prevChar && (
                    <button
                      type="button"
                      onClick={() => handleSelectCharacter(prevChar.id)}
                      className="inline-flex items-center gap-1 border border-[#b89356]/25 bg-[#100d0b] px-3 py-2 text-xs text-[#c7b9a4] hover:border-[#dfc088] hover:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>{prevChar.name}</span>
                    </button>
                  )}
                  {nextChar && (
                    <button
                      type="button"
                      onClick={() => handleSelectCharacter(nextChar.id)}
                      className="inline-flex items-center gap-1 border border-[#b89356]/25 bg-[#100d0b] px-3 py-2 text-xs text-[#c7b9a4] hover:border-[#dfc088] hover:text-white"
                    >
                      <span>{nextChar.name}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Poster Header Split */}
              <div className="gothic-frame grid grid-cols-1 overflow-hidden lg:grid-cols-12">
                <div className="relative min-h-[440px] overflow-hidden lg:col-span-5">
                  <img
                    src={activeChar.image}
                    alt={activeChar.name}
                    style={
                      getPosterImageFilter(activeChar)
                        ? { filter: getPosterImageFilter(activeChar) }
                        : undefined
                    }
                    className="h-full w-full object-cover object-center brightness-90 contrast-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090807] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0d0a09]" />
                  <GothicCrest
                    characterId={activeChar.id}
                    accent={activeChar.accent}
                    className="pointer-events-none absolute top-5 right-5 h-20 w-20 opacity-45"
                  />
                  <div className="absolute right-5 bottom-5 left-5 lg:hidden">
                    <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#dfc088]">
                      {activeChar.era}
                    </div>
                    <h1 className="mt-1 font-serif-cn text-3xl tracking-[0.16em] text-[#f6ebd7]">
                      {activeChar.name}
                    </h1>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                  <div>
                    <div className="hidden lg:block">
                      <div className="font-cinzel text-[11px] uppercase tracking-[0.34em] text-[#dfc088]">
                        {activeChar.era}
                      </div>
                      <h1 className="mt-2 font-serif-cn text-4xl font-normal tracking-[0.18em] text-[#f7ecd8]">
                        {activeChar.name}
                      </h1>
                      <div className="mt-1 font-cinzel text-xs tracking-[0.26em] text-[#a69884]">
                        {activeChar.englishName}
                      </div>
                    </div>

                    <div className="mt-4 inline-block border border-[#b89356]/35 bg-[#17120e] px-3 py-1 text-xs tracking-[0.16em] text-[#e5cfa3]">
                      {activeChar.title}
                    </div>

                    <blockquote className="mt-6 border-l-2 border-[#d95a1e]/75 pl-4 font-serif-cn text-base italic leading-relaxed text-[#f0e2ca]">
                      {activeChar.epigraph}
                    </blockquote>

                    <div className="gothic-divider my-6" />

                    <div className="space-y-4 text-sm leading-loose text-[#cfc3b0]">
                      <div>
                        <span className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#b89356]">
                          IDENTITY · 身份与渊源
                        </span>
                        <p className="mt-1">{activeChar.identity}</p>
                      </div>
                      <div>
                        <span className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#b89356]">
                          DESTINY · 人物经历
                        </span>
                        <p className="mt-1">{activeChar.journey}</p>
                      </div>
                    </div>
                  </div>

                  {activeRealm && (
                    <div className="mt-8 border-t border-[#b89356]/20 pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectRealm(activeRealm)}
                        className="inline-flex items-center gap-2 border border-[#b89356]/55 bg-[#1b130d] px-5 py-2.5 text-xs tracking-[0.2em] text-[#f4e4c7] hover:border-[#e6a455]"
                      >
                        <Compass className="h-3.5 w-3.5 text-[#d95a1e]" />
                        前往其宿命之地：{activeRealm.name}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Literary Portrait + Key Events + Relationships */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <section className="parchment-panel p-7 lg:col-span-7">
                  <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#dfc088]">
                    <Sparkles className="h-3.5 w-3.5 text-[#d95a1e]" />
                    <span>LITERARY PORTRAIT · 命运侧写</span>
                  </div>
                  <p className="mt-4 font-serif-cn text-sm leading-loose tracking-[0.06em] text-[#e7dbc6]">
                    {activeChar.literaryPortrait}
                  </p>

                  <div className="gothic-divider my-6" />

                  <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#b89356]">
                    <Shield className="h-3.5 w-3.5" />
                    <span>HISTORICAL LEGACY · 战斗与历史地位</span>
                  </div>
                  <p className="mt-3 text-sm leading-loose text-[#c7baa6]">
                    {activeChar.legacy}
                  </p>
                </section>

                <aside className="space-y-6 lg:col-span-5">
                  <div className="gothic-frame p-6">
                    <div className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#b89356]">
                      KEY EVENTS · 重要事迹
                    </div>
                    <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#d4c7b3]">
                      {activeChar.keyEvents.map((ev, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="font-cinzel text-[#d95a1e]">0{i + 1}</span>
                          <span>{ev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="gothic-frame p-6">
                    <div className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#b89356]">
                      BOUND TIES · 人物羁绊
                    </div>
                    <div className="mt-4 space-y-2.5">
                      {activeChar.relationships.map((rel, i) => (
                        <button
                          key={i}
                          type="button"
                          disabled={!rel.targetId}
                          onClick={() => rel.targetId && handleSelectCharacter(rel.targetId)}
                          className={`flex w-full items-center justify-between border border-[#b89356]/20 bg-[#110e0c] px-3.5 py-2.5 text-left transition-colors ${
                            rel.targetId
                              ? 'hover:border-[#dfc088]/60 hover:bg-[#1a140f]'
                              : 'cursor-default opacity-80'
                          }`}
                        >
                          <div>
                            <div className="font-serif-cn text-xs text-[#efe2cb]">
                              {rel.name}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#9b8e7d]">
                              {rel.relation}
                            </div>
                          </div>
                          {rel.targetId && <Flame className="h-3.5 w-3.5 text-[#d95a1e]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </motion.article>
          ) : (
            /* Editorial Asymmetric Poster Gallery */
            <motion.div
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#b89356]/20 pb-6 md:flex-row md:items-end">
                <div>
                  <div className="flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.32em] text-[#b89356]">
                    <Users className="h-3.5 w-3.5 text-[#d95a1e]" />
                    <span>GALLERY OF LORDS &amp; WANDERERS · 诸王与旅人档案</span>
                  </div>
                  <h1 className="mt-2 font-serif-cn text-3xl font-normal tracking-[0.2em] text-[#f3e6cf] sm:text-4xl">
                    人物与首领电影志
                  </h1>
                  <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#a49888] sm:text-sm">
                    十二位横跨罗德兰与洛斯里克的悲剧灵魂。每位人物皆以契合其命运、纹章与气质的独立海报构图呈现。
                  </p>
                </div>

                {/* Lineage Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                  {LINEAGE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setLineage(tab.id)}
                      className={`border px-3.5 py-1.5 font-serif-cn text-xs tracking-[0.14em] transition-colors ${
                        lineage === tab.id
                          ? 'border-[#dfc088]/75 bg-[#20160f] text-[#f6e6c8]'
                          : 'border-[#b89356]/25 bg-[#100d0b] text-[#9b8f80] hover:border-[#b89356]/55 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                {filteredChars.map((char) => (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => handleSelectCharacter(char.id)}
                    className={`group relative flex flex-col justify-end overflow-hidden border bg-[#0d0b0a] text-left transition-all duration-500 ${getAccentBorder(
                      char.accent
                    )} ${getGridSpan(char.layoutStyle)}`}
                  >
                    <img
                      src={char.image}
                      alt={char.name}
                      loading="lazy"
                      style={
                        getPosterImageFilter(char)
                          ? { filter: getPosterImageFilter(char) }
                          : undefined
                      }
                      className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.68] contrast-[1.08] transition-transform duration-700 group-hover:scale-105 group-hover:brightness-[0.82]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060505] via-[#060505]/45 to-transparent" />

                    {/* Bespoke Heraldic Crest Watermark */}
                    <GothicCrest
                      characterId={char.id}
                      accent={char.accent}
                      className="pointer-events-none absolute top-4 right-4 h-16 w-16 opacity-35 transition-opacity duration-500 group-hover:opacity-70"
                    />

                    <div className="relative z-10 p-6 sm:p-7">
                      <div className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#dfc088]/90">
                        {char.era}
                      </div>
                      <h2 className="mt-1.5 font-serif-cn text-2xl tracking-[0.16em] text-[#f6ebd7] transition-colors group-hover:text-white sm:text-3xl">
                        {char.name}
                      </h2>
                      <div className="mt-0.5 font-cinzel text-[11px] tracking-[0.22em] text-[#a79985]">
                        {char.englishName}
                      </div>
                      <p className="mt-3 line-clamp-2 border-l border-[#d95a1e]/65 pl-3 font-serif-cn text-xs italic leading-relaxed text-[#d9ccb7]">
                        {char.epigraph}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-[#dfc088] opacity-85 transition-opacity group-hover:opacity-100">
                        <Flame className="h-3.5 w-3.5 text-[#d95a1e]" />
                        <span>展开命运档案 →</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
