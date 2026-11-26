import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, Flame, Hourglass, Sparkles } from 'lucide-react';
import { CHRONICLE_EVENTS } from '../data/chronicle';
import { CHARACTERS } from '../data/characters';
import { REALMS } from '../data/realms';
import { RealmData } from '../types/world';

interface ChroniclePageProps {
  onSelectRealm: (realm: RealmData) => void;
  onInspectCharacter: (characterId: string) => void;
}

export const ChroniclePage: React.FC<ChroniclePageProps> = ({
  onSelectRealm,
  onInspectCharacter,
}) => {
  const [selectedId, setSelectedId] = useState<string>(CHRONICLE_EVENTS[1].id);
  const activeEvent =
    CHRONICLE_EVENTS.find((e) => e.id === selectedId) || CHRONICLE_EVENTS[0];

  const linkedRealm = REALMS.find((r) => r.id === activeEvent.relatedRealmId);
  const linkedChars = CHARACTERS.filter((c) =>
    activeEvent.relatedCharacters.includes(c.id)
  );

  return (
    <div className="min-h-screen bg-[#070606] pt-20 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 border-b border-[#b89356]/20 pb-6">
          <div className="flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.32em] text-[#b89356]">
            <Hourglass className="h-3.5 w-3.5 text-[#d95a1e]" />
            <span>CHRONICLE OF FIRE AND ASH · 传火纪元编年史</span>
          </div>
          <h1 className="mt-2 font-serif-cn text-3xl font-normal tracking-[0.2em] text-[#f3e6cf] sm:text-4xl">
            世界历史编年史
          </h1>
          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#a49888] sm:text-sm">
            从太初灰雾与初始之火的诞生，到洛斯里克诸王拒绝传火的末世钟声。本编年史严格区分「原作明确记载」与「合理推测及叙事补充」，呈现《黑暗之魂1》与《黑暗之魂3》跨越千年的宿命呼应。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Vertical Illuminated Timeline Spine */}
          <aside className="lg:col-span-4">
            <div className="relative border-l border-[#b89356]/25 pl-6">
              <div className="space-y-2.5">
                {CHRONICLE_EVENTS.map((ev, idx) => {
                  const isSelected = ev.id === selectedId;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setSelectedId(ev.id)}
                      className={`group relative block w-full border px-4 py-3.5 text-left transition-all ${
                        isSelected
                          ? 'border-[#dfc088]/70 bg-[#19130e] shadow-[0_0_24px_rgba(217,90,30,0.16)]'
                          : 'border-[#b89356]/18 bg-[#0e0c0a] hover:border-[#b89356]/45 hover:bg-[#15110d]'
                      }`}
                    >
                      {/* Timeline Node Dot */}
                      <span
                        className={`absolute top-1/2 -left-[31px] flex h-3.5 w-3.5 -translate-y-1/2 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#e3732c] bg-[#d95a1e] shadow-[0_0_12px_#d95a1e]'
                            : 'border-[#7a6443] bg-[#0d0b09] group-hover:border-[#dfc088]'
                        }`}
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#9b8d7a]">
                          {String(idx + 1).padStart(2, '0')} · {ev.era}
                        </span>
                        <span className="border border-[#b89356]/25 px-1.5 py-0.5 font-cinzel text-[9px] text-[#c9b38c]">
                          {ev.gameLink}
                        </span>
                      </div>
                      <div
                        className={`mt-1 font-serif-cn text-sm tracking-[0.12em] ${
                          isSelected ? 'text-[#f6e8cf]' : 'text-[#cfc3b0]'
                        }`}
                      >
                        {ev.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Active Chronicle Detail Plate */}
          <main className="lg:col-span-8">
            <motion.article
              key={activeEvent.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="gothic-frame overflow-hidden"
            >
              {/* Cinematic Era Artwork Banner */}
              <div className="relative h-64 w-full overflow-hidden border-b border-[#b89356]/25 sm:h-80">
                <img
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  className="h-full w-full object-cover brightness-80 contrast-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908] via-[#0b0908]/35 to-transparent" />
                <div className="absolute right-6 bottom-6 left-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="border border-[#dfc088]/50 bg-[#140f0b]/85 px-2.5 py-0.5 font-cinzel text-[10px] tracking-[0.22em] text-[#f0d8a8]">
                      {activeEvent.gameLink}
                    </span>
                    <span className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#cbb89a]">
                      {activeEvent.era}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif-cn text-3xl tracking-[0.18em] text-[#f7ebd6]">
                    {activeEvent.title}
                  </h2>
                  <div className="font-cinzel text-xs tracking-[0.26em] text-[#a79884]">
                    {activeEvent.englishTitle}
                  </div>
                </div>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <p className="border-l-2 border-[#d95a1e]/70 pl-4 font-serif-cn text-sm leading-loose text-[#e7dbc6] sm:text-base">
                  {activeEvent.summary}
                </p>

                {/* Canonical vs Interpretation Distinction */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="border border-[#b89356]/25 bg-[#120e0c] p-5">
                    <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#dfc088]">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>原作明确记载 · CANONICAL</span>
                    </div>
                    <p className="mt-3 text-xs leading-loose text-[#cfc3b0]">
                      {activeEvent.canonicalRecord}
                    </p>
                  </div>

                  <div className="border border-[#b89356]/20 bg-[#100d0b] p-5">
                    <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#b39ddb]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>考据推测与叙事解读 · INTERPRETATION</span>
                    </div>
                    <p className="mt-3 text-xs leading-loose text-[#bfb3a1]">
                      {activeEvent.interpretationNote}
                    </p>
                  </div>
                </div>

                {/* Era Echo DS1 <-> DS3 */}
                <div className="parchment-panel p-5">
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#e08949]">
                    ECHO BETWEEN DS1 &amp; DS3 · 跨越纪元的历史呼应
                  </div>
                  <p className="mt-2.5 text-sm leading-loose text-[#e0d3be]">
                    {activeEvent.echoBetweenEras}
                  </p>
                  <div className="gothic-divider my-4" />
                  <p className="text-xs leading-relaxed text-[#b2a594]">
                    <strong className="text-[#dfc088]">深远影响：</strong>
                    {activeEvent.impact}
                  </p>
                </div>

                {/* Linked Realm & Characters */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#b89356]/20 pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#8f8476]">关联人物：</span>
                    {linkedChars.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => onInspectCharacter(ch.id)}
                        className="flex items-center gap-1.5 border border-[#b89356]/30 bg-[#130f0c] px-3 py-1.5 text-xs text-[#e3d5bd] hover:border-[#dfc088] hover:text-white"
                      >
                        <Flame className="h-3 w-3 text-[#d95a1e]" />
                        {ch.name}
                      </button>
                    ))}
                  </div>

                  {linkedRealm && (
                    <button
                      type="button"
                      onClick={() => onSelectRealm(linkedRealm)}
                      className="inline-flex items-center gap-2 border border-[#b89356]/55 bg-[#1b130d] px-4 py-2 text-xs tracking-[0.16em] text-[#f2e2c6] hover:border-[#e6a455]"
                    >
                      <Compass className="h-3.5 w-3.5 text-[#d95a1e]" />
                      前往相关疆域：{linkedRealm.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          </main>
        </div>
      </div>
    </div>
  );
};
