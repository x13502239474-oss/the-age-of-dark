import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Crown, Flame, MapPin, ZoomIn, ZoomOut } from 'lucide-react';
import { REALMS } from '../data/realms';
import { RealmData } from '../types/world';

interface WorldMapPageProps {
  onSelectRealm: (realm: RealmData) => void;
  visitedRealms: string[];
  litBonfires: string[];
}

type EraFilter = 'all' | 'ds1' | 'ds3' | 'abyss';

const ERA_FILTERS: { id: EraFilter; label: string }[] = [
  { id: 'all', label: '全部疆域' },
  { id: 'ds1', label: '罗德兰旧影 · DS1' },
  { id: 'ds3', label: '洛斯里克末世 · DS3' },
  { id: 'abyss', label: '深渊与世界尽头' },
];

export const WorldMapPage: React.FC<WorldMapPageProps> = ({
  onSelectRealm,
  visitedRealms,
  litBonfires,
}) => {
  const [selectedId, setSelectedId] = useState<string>('anor-londo');
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [focusedZoom, setFocusedZoom] = useState<boolean>(false);

  const activeRealm = REALMS.find((r) => r.id === selectedId) || REALMS[0];

  const matchesFilter = (realm: RealmData) => {
    if (eraFilter === 'all') return true;
    if (eraFilter === 'ds1') return realm.eraTag.includes('DS1');
    if (eraFilter === 'ds3') return realm.eraTag.includes('DS3');
    return ['abyss', 'ringed-city', 'kiln'].includes(realm.id);
  };

  const getAccentGlow = (accent: RealmData['accent']) => {
    switch (accent) {
      case 'frost':
        return 'shadow-[0_0_18px_rgba(106,167,199,0.75)] border-[#7ab8da] text-[#9ed2ee]';
      case 'abyss':
        return 'shadow-[0_0_18px_rgba(116,74,168,0.8)] border-[#9768d1] text-[#bfa0e8]';
      case 'gold':
        return 'shadow-[0_0_20px_rgba(223,192,136,0.85)] border-[#dfc088] text-[#f4dfb6]';
      case 'ember':
        return 'shadow-[0_0_20px_rgba(217,90,30,0.85)] border-[#e3732c] text-[#f5b482]';
      default:
        return 'shadow-[0_0_16px_rgba(184,147,86,0.6)] border-[#b89356] text-[#dfd1ba]';
    }
  };

  // Compute gentle camera focus transform toward the selected realm when zoomed
  const panX = focusedZoom ? Math.max(-14, Math.min(14, (50 - activeRealm.mapX) * 0.35)) : 0;
  const panY = focusedZoom ? Math.max(-12, Math.min(12, (50 - activeRealm.mapY) * 0.35)) : 0;

  return (
    <div className="min-h-screen bg-[#080706] pt-20 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#b89356]/20 pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.32em] text-[#b89356]">
              <Compass className="h-3.5 w-3.5 text-[#d95a1e]" />
              <span>CARTOGRAPHY OF CONVERGING LANDS · 坍缩疆域古图</span>
            </div>
            <h2 className="mt-2 font-serif-cn text-2xl font-normal tracking-[0.18em] text-[#f0e3cc] sm:text-3xl">
              旧世界探索疆域
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#a49888] sm:text-sm">
              随着传火循环逼近尽头，罗德兰的众神旧都与洛斯里克的末世王国在同一片灰暗苍穹下交叠。点选地图上的篝火锚点，或按纪元筛选探索脉络。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#9b8e7d]">
            <span className="border border-[#b89356]/30 bg-[#120f0d] px-3 py-1.5">
              已踏足：<strong className="text-[#dfc088]">{visitedRealms.length}</strong> / {REALMS.length}
            </span>
            <span className="border border-[#d95a1e]/35 bg-[#18100c] px-3 py-1.5">
              已燃篝火：<strong className="text-[#f0a56b]">{litBonfires.length}</strong> / {REALMS.length}
            </span>
          </div>
        </div>

        {/* Era Filter Bar + Focus Zoom Control */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {ERA_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setEraFilter(f.id)}
                className={`border px-3.5 py-1.5 font-serif-cn text-xs tracking-[0.14em] transition-colors ${
                  eraFilter === f.id
                    ? 'border-[#dfc088]/75 bg-[#20160f] text-[#f6e6c8]'
                    : 'border-[#b89356]/25 bg-[#110e0c] text-[#9b8f80] hover:border-[#b89356]/55 hover:text-[#dfd0b8]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFocusedZoom((z) => !z)}
            className="flex items-center gap-1.5 border border-[#b89356]/35 bg-[#120f0d] px-3.5 py-1.5 text-xs tracking-[0.14em] text-[#d6c6ac] transition-colors hover:border-[#dfc088] hover:text-white"
          >
            {focusedZoom ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            <span>{focusedZoom ? '全景俯瞰' : '聚焦选定疆域'}</span>
          </button>
        </div>

        {/* Main Interactive Map + Lore Scroll Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Parchment Map Canvas */}
          <div className="gothic-frame relative overflow-hidden lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#120e0b]">
              <div
                className="relative h-full w-full transition-transform duration-700 ease-out"
                style={{
                  transform: focusedZoom
                    ? `scale(1.24) translate(${panX}%, ${panY}%)`
                    : 'scale(1) translate(0%, 0%)',
                }}
              >
                <img
                  src="./art/world-map-parchment.jpg"
                  alt="黑暗奇幻世界羊皮纸地图"
                  className="h-full w-full object-cover brightness-[0.76] contrast-[1.12] sepia-[0.18]"
                />
                <div className="vignette-overlay pointer-events-none absolute inset-0" />

                {/* Subtle SVG Ley-lines connecting realms */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {REALMS.flatMap((realm) =>
                    realm.connectedRealms
                      .filter((targetId) => realm.id < targetId)
                      .map((targetId) => {
                        const target = REALMS.find((r) => r.id === targetId);
                        if (!target) return null;
                        const isHighlighted =
                          selectedId === realm.id || selectedId === target.id;
                        const inFilter = matchesFilter(realm) && matchesFilter(target);
                        return (
                          <line
                            key={`${realm.id}-${target.id}`}
                            x1={realm.mapX}
                            y1={realm.mapY}
                            x2={target.mapX}
                            y2={target.mapY}
                            stroke={isHighlighted ? '#dfc088' : '#8f754d'}
                            strokeWidth={isHighlighted ? '0.35' : '0.18'}
                            strokeDasharray="1.2 1.2"
                            opacity={!inFilter ? 0.1 : isHighlighted ? 0.82 : 0.35}
                          />
                        );
                      })
                  )}
                </svg>

                {/* Interactive Bonfire Markers */}
                {REALMS.map((realm) => {
                  const isSelected = realm.id === selectedId;
                  const isLit = litBonfires.includes(realm.id);
                  const visible = matchesFilter(realm);
                  return (
                    <button
                      key={realm.id}
                      type="button"
                      onClick={() => setSelectedId(realm.id)}
                      onDoubleClick={() => onSelectRealm(realm)}
                      style={{ left: `${realm.mapX}%`, top: `${realm.mapY}%` }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 focus:outline-none ${
                        visible ? 'opacity-100' : 'opacity-25 hover:opacity-75'
                      }`}
                      aria-label={`选择地点：${realm.name}`}
                    >
                      <span
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full border bg-[#0c0908]/90 transition-all duration-300 sm:h-9 sm:w-9 ${
                          isSelected
                            ? `scale-115 ${getAccentGlow(realm.accent)}`
                            : isLit
                            ? 'border-[#e3732c]/70 text-[#e88b48] shadow-[0_0_14px_rgba(217,90,30,0.45)] hover:scale-110'
                            : 'border-[#b89356]/45 text-[#b89356] hover:scale-110 hover:border-[#dfc088]'
                        }`}
                      >
                        {realm.isFeaturedAnorLondo ? (
                          <Crown className="h-4 w-4" />
                        ) : (
                          <Flame
                            className={`h-3.5 w-3.5 ${
                              isSelected || isLit ? 'animate-ember-flicker' : 'opacity-75'
                            }`}
                          />
                        )}
                        {isSelected && (
                          <span className="pointer-events-none absolute -inset-2 rounded-full border border-[#dfc088]/40 animate-ping" />
                        )}
                      </span>

                      <span
                        className={`mt-1.5 block whitespace-nowrap border px-2 py-0.5 font-serif-cn text-[11px] tracking-[0.12em] backdrop-blur-sm transition-all ${
                          isSelected
                            ? 'border-[#dfc088]/70 bg-[#120d09]/95 text-[#f6e8cf]'
                            : 'border-[#b89356]/25 bg-[#0b0908]/85 text-[#c9bba5] group-hover:border-[#b89356]/60 group-hover:text-white'
                        }`}
                      >
                        {realm.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Antique Compass Rose Ornament */}
              <svg
                viewBox="0 0 80 80"
                className="pointer-events-none absolute top-3 right-3 hidden h-16 w-16 opacity-45 sm:block"
                aria-hidden="true"
              >
                <circle cx="40" cy="40" r="30" fill="none" stroke="#b89356" strokeWidth="0.7" strokeDasharray="2 2" />
                <path d="M40 6 L44 36 L74 40 L44 44 L40 74 L36 44 L6 40 L36 36 Z" fill="#b89356" opacity="0.45" />
                <circle cx="40" cy="40" r="4" fill="#dfc088" />
              </svg>

              {/* Map Legend Overlay */}
              <div className="pointer-events-none absolute bottom-3 left-3 hidden border border-[#b89356]/25 bg-[#0a0807]/80 px-3 py-1.5 text-[10px] tracking-[0.15em] text-[#a39481] sm:block">
                单击篝火查看简报 · 双击或点右侧按钮踏入场景
              </div>
            </div>

            {/* Quick Realm Strip below map */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#b89356]/20 bg-[#0d0b09] p-3">
              {REALMS.map((r) => {
                const isLit = litBonfires.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedId(r.id)}
                    className={`flex items-center gap-1.5 border px-2.5 py-1 text-[11px] tracking-[0.1em] transition-colors ${
                      selectedId === r.id
                        ? 'border-[#dfc088]/70 bg-[#201710] text-[#f2e2c6]'
                        : 'border-[#b89356]/20 bg-[#120f0d] text-[#9b8f80] hover:border-[#b89356]/45 hover:text-[#dfd0b8]'
                    }`}
                  >
                    {isLit && <span className="h-1.5 w-1.5 rounded-full bg-[#e3732c]" />}
                    <span>{r.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Realm Preview Scroll */}
          <motion.div
            key={activeRealm.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="gothic-frame flex flex-col justify-between overflow-hidden lg:col-span-4"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden border-b border-[#b89356]/25">
                <img
                  src={activeRealm.image}
                  alt={activeRealm.name}
                  className="h-full w-full object-cover brightness-90 transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908] via-[#0b0908]/30 to-transparent" />
                {litBonfires.includes(activeRealm.id) && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 border border-[#e3732c]/60 bg-[#1c0f08]/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#f2b885]">
                    <Flame className="h-3 w-3 text-[#e3732c]" />
                    <span>篝火已燃</span>
                  </div>
                )}
                <div className="absolute right-4 bottom-3 left-4">
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.26em] text-[#dfc088]">
                    {activeRealm.eraTag}
                  </div>
                  <h3 className="mt-0.5 font-serif-cn text-2xl tracking-[0.14em] text-[#f5e9d4]">
                    {activeRealm.name}
                  </h3>
                  <div className="font-cinzel text-[11px] tracking-[0.18em] text-[#a79986]">
                    {activeRealm.englishName}
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-5">
                <p className="border-l border-[#b89356]/55 pl-3.5 font-serif-cn text-xs italic leading-relaxed text-[#e0d2bb]">
                  {activeRealm.subtitle}
                </p>
                <p className="text-xs leading-relaxed text-[#b7ab99]">{activeRealm.summary}</p>

                <div className="gothic-divider" />

                <div>
                  <div className="mb-2 flex items-center gap-1.5 font-cinzel text-[10px] uppercase tracking-[0.22em] text-[#9b8d7a]">
                    <MapPin className="h-3 w-3 text-[#d95a1e]" />
                    <span>毗邻疆域</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeRealm.connectedRealms.map((cid) => {
                      const target = REALMS.find((r) => r.id === cid);
                      if (!target) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => setSelectedId(cid)}
                          className="border border-[#b89356]/25 bg-[#15110e] px-2.5 py-1 text-[11px] text-[#c7b9a4] transition-colors hover:border-[#dfc088]/60 hover:text-white"
                        >
                          {target.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#b89356]/20 bg-[#0d0a08] p-5">
              <button
                type="button"
                onClick={() => onSelectRealm(activeRealm)}
                className="group flex w-full items-center justify-center gap-2.5 border border-[#b89356]/65 bg-[#1d140d] py-3.5 font-serif-cn text-xs tracking-[0.26em] text-[#f5e5c8] transition-all hover:border-[#e6a455] hover:bg-[#2a1b10]"
              >
                <span>
                  {activeRealm.isFeaturedAnorLondo
                    ? '踏入亚诺尔隆德全景探索'
                    : `踏入${activeRealm.name}`}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
