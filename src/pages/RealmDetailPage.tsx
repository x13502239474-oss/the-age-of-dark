import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, Eye, Flame, ScrollText, Users } from 'lucide-react';
import { RealmData } from '../types/world';
import { REALMS } from '../data/realms';
import { CHARACTERS } from '../data/characters';
import { InteractiveBonfire } from '../components/InteractiveBonfire';

interface RealmDetailPageProps {
  realm: RealmData;
  onBackToMap: () => void;
  onTravelRealm: (realm: RealmData) => void;
  onInspectCharacter: (characterId: string) => void;
  litBonfires: string[];
  onLightBonfire: (realmId: string) => void;
  onDiscoverSecret: (secretId: string) => void;
}

export const RealmDetailPage: React.FC<RealmDetailPageProps> = ({
  realm,
  onBackToMap,
  onTravelRealm,
  onInspectCharacter,
  litBonfires,
  onLightBonfire,
  onDiscoverSecret,
}) => {
  const [secretRevealed, setSecretRevealed] = useState(false);

  const relatedChars = CHARACTERS.filter((c) => realm.relatedCharacters.includes(c.id));
  const adjacentRealms = REALMS.filter((r) => realm.connectedRealms.includes(r.id));

  return (
    <article className="min-h-screen bg-[#070606] pb-24">
      {/* Full-bleed Cinematic Scene Hero */}
      <section className="relative flex min-h-[76vh] w-full items-end overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={realm.image}
            alt={realm.name}
            className="h-full w-full object-cover object-center brightness-[0.72] contrast-[1.08] animate-slow-drift"
          />
          <div className="vignette-overlay absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070606] via-[#070606]/35 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToMap}
            className="mb-8 inline-flex items-center gap-2 border border-[#b89356]/35 bg-[#0b0908]/80 px-4 py-2 text-xs tracking-[0.18em] text-[#d6c6ac] backdrop-blur-sm transition-colors hover:border-[#dfc088] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回世界疆域古图
          </button>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-cinzel text-xs uppercase tracking-[0.34em] text-[#dfc088]">
              {realm.eraTag}
            </div>
            <h1 className="mt-2 font-serif-cn text-4xl font-normal tracking-[0.2em] text-[#f5ead6] sm:text-5xl md:text-6xl">
              {realm.name}
            </h1>
            <div className="mt-2 font-cinzel text-sm tracking-[0.26em] text-[#a79884]">
              {realm.englishName}
            </div>
            <p className="mt-5 max-w-2xl border-l-2 border-[#d95a1e]/65 pl-4 font-serif-cn text-sm leading-relaxed text-[#ddd1bd] sm:text-base">
              {realm.subtitle}
            </p>
          </motion.div>

          {/* Interactive Bonfire Anchor in the Scene */}
          <div className="mt-8">
            <InteractiveBonfire
              realmId={realm.id}
              bonfire={realm.bonfire}
              accent={realm.accent}
              isLit={litBonfires.includes(realm.id)}
              onLightBonfire={onLightBonfire}
            />
          </div>
        </div>
      </section>

      {/* Atmospheric Narrative Content */}
      <div className="mx-auto mt-10 max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Geography & History Stone Columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="gothic-frame p-7"
          >
            <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#b89356]">
              GEOGRAPHY &amp; ATMOSPHERE
            </div>
            <h2 className="mt-2 font-serif-cn text-xl tracking-[0.16em] text-[#f0e2c9]">
              地理与环境风貌
            </h2>
            <div className="gothic-divider my-4" />
            <p className="text-sm leading-loose text-[#c7baa7]">{realm.geography}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="gothic-frame p-7"
          >
            <div className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#b89356]">
              HISTORICAL RECORD
            </div>
            <h2 className="mt-2 font-serif-cn text-xl tracking-[0.16em] text-[#f0e2c9]">
              疆域历史变迁
            </h2>
            <div className="gothic-divider my-4" />
            <p className="text-sm leading-loose text-[#c7baa7]">{realm.history}</p>
          </motion.section>
        </div>

        {/* Key Historical Events */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="parchment-panel p-7 sm:p-9"
        >
          <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#b89356]">
            <ScrollText className="h-3.5 w-3.5 text-[#d95a1e]" />
            <span>KEY HISTORICAL EVENTS · 重要历史节点</span>
          </div>
          <div className="mt-6 space-y-4">
            {realm.keyEvents.map((ev, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 border-b border-[#b89356]/15 pb-4 last:border-b-0 last:pb-0"
              >
                <span className="font-cinzel text-xs text-[#b89356]/80">
                  0{idx + 1}
                </span>
                <p className="font-serif-cn text-sm leading-relaxed text-[#dfd3bf]">{ev}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Hidden Story Interactive Unseal */}
        <section className="gothic-frame p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#d95a1e]">
                <Eye className="h-3.5 w-3.5" />
                <span>HIDDEN LORE · 尘封密闻</span>
              </div>
              <h2 className="mt-1.5 font-serif-cn text-xl tracking-[0.15em] text-[#f1e3cb]">
                {realm.hiddenStoryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!secretRevealed) {
                  onDiscoverSecret('realm-hidden-lore');
                }
                setSecretRevealed(!secretRevealed);
              }}
              className="border border-[#b89356]/55 bg-[#1b140e] px-5 py-2.5 text-xs tracking-[0.2em] text-[#f0ddc0] transition-colors hover:border-[#e6a455] hover:bg-[#271b11]"
            >
              {secretRevealed ? '重新封存密闻' : '拂去灰烬 · 揭开隐藏故事'}
            </button>
          </div>

          {secretRevealed ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 border-l-2 border-[#dfc088]/60 pl-5 font-serif-cn text-sm leading-loose text-[#e6dac6]"
            >
              {realm.hiddenStory}
            </motion.p>
          ) : (
            <p className="mt-4 text-xs italic text-[#8a7f72]">
              这段石碑铭文早已被厚重灰烬掩埋。点击右侧按钮，拂去尘埃以阅读隐藏其中的往事。
            </p>
          )}
        </section>

        {/* Related Characters & Adjacent Realms */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Related Characters */}
          <section className="gothic-frame p-7">
            <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#b89356]">
              <Users className="h-3.5 w-3.5 text-[#d95a1e]" />
              <span>BOUND SOULS · 相关人物</span>
            </div>
            <div className="mt-5 space-y-3">
              {relatedChars.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onInspectCharacter(ch.id)}
                  className="group flex w-full items-center gap-4 border border-[#b89356]/20 bg-[#100d0b] p-3 text-left transition-all hover:border-[#dfc088]/60 hover:bg-[#19130f]"
                >
                  <img
                    src={ch.image}
                    alt={ch.name}
                    className="h-14 w-12 shrink-0 object-cover brightness-90"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-serif-cn text-sm text-[#efe2cb] group-hover:text-white">
                      {ch.name}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-[#9b8e7d]">{ch.title}</div>
                  </div>
                  <Flame className="h-4 w-4 text-[#8c6b3f] group-hover:text-[#e3732c]" />
                </button>
              ))}
            </div>
          </section>

          {/* Connected Realms */}
          <section className="gothic-frame p-7">
            <div className="flex items-center gap-2 font-cinzel text-[10px] uppercase tracking-[0.28em] text-[#b89356]">
              <Compass className="h-3.5 w-3.5 text-[#d95a1e]" />
              <span>CONNECTED REALMS · 经由篝火前往毗邻疆域</span>
            </div>
            <div className="mt-5 space-y-3">
              {adjacentRealms.map((adj) => (
                <button
                  key={adj.id}
                  type="button"
                  onClick={() => onTravelRealm(adj)}
                  className="group flex w-full items-center justify-between border border-[#b89356]/20 bg-[#100d0b] px-4 py-3.5 text-left transition-all hover:border-[#dfc088]/60 hover:bg-[#1a140f]"
                >
                  <div>
                    <div className="font-serif-cn text-sm text-[#efe2cb] group-hover:text-white">
                      {adj.name}
                    </div>
                    <div className="mt-0.5 font-cinzel text-[10px] tracking-[0.2em] text-[#8f8476]">
                      {adj.englishName}
                    </div>
                  </div>
                  <span className="text-xs tracking-[0.14em] text-[#b89356] group-hover:text-[#f0d49c]">
                    经由篝火抵达 →
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};
