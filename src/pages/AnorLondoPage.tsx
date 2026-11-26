import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  Crown,
  Eye,
  Flame,
  KeyRound,
  Layers,
  Moon,
  Shield,
  Sparkles,
  Sun,
} from 'lucide-react';
import { ANOR_LONDO_ZONES, AnorLondoZone } from '../data/anorLondo';
import { REALMS } from '../data/realms';
import { InteractiveBonfire } from '../components/InteractiveBonfire';
import { ambientEngine } from '../audio/ambientEngine';

interface AnorLondoPageProps {
  illusionBroken: boolean;
  darkmoonWallOpened: boolean;
  onToggleIllusion: () => void;
  onOpenDarkmoonWall: () => void;
  onBackToMap: () => void;
  onInspectCharacter: (characterId: string) => void;
  litBonfires: string[];
  onLightBonfire: (realmId: string) => void;
}

const ERA_COMPARISON = [
  {
    aspect: '天空与光照',
    ds1: '葛温德林编织的永恒金色黄昏，建筑泛着苍白而庄严的日落暖光。',
    ds3: '幻象彻底消散，整座王城沉入伊鲁席尔冰冷寂静的银蓝冷月黑夜。',
  },
  {
    aspect: '王城大教堂正殿',
    ds1: '光洁大理石地面与高耸长窗，翁斯坦与斯摩在此迎接朝圣的不死人。',
    ds3: '地面被深海腐朽黑泥吞没，噬神者艾尔德利奇正于祭坛吞噬暗月神。',
  },
  {
    aspect: '巨人铁匠与银骑士',
    ds1: '沉默温厚的巨人铁匠在偏殿锻造神兵，银骑士守护着空城回廊。',
    ds3: '巨人铁匠手握残锤静静长眠于焦炭旁，唯余少量银骑士仍在阶梯机械巡逻。',
  },
  {
    aspect: '暗月灵庙与王室墓室',
    ds1: '佩戴暗月祭司戒指可令葛温雕像消散，步入空荡衣冠冢谒见暗月神。',
    ds3: '灵庙沦为幽魂契约仪式的阴暗长廊，昔日太阳王朝的血脉已荡然无存。',
  },
];

export const AnorLondoPage: React.FC<AnorLondoPageProps> = ({
  illusionBroken,
  darkmoonWallOpened,
  onToggleIllusion,
  onOpenDarkmoonWall,
  onBackToMap,
  onInspectCharacter,
  litBonfires,
  onLightBonfire,
}) => {
  const [selectedZone, setSelectedZone] = useState<AnorLondoZone>(ANOR_LONDO_ZONES[0]);
  const [flash, setFlash] = useState(false);
  const [eraCompareView, setEraCompareView] = useState<'both' | 'ds1' | 'ds3'>('both');

  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const anorRealm = REALMS.find((r) => r.id === 'anor-londo')!;

  const handleShatterClick = () => {
    setFlash(true);
    ambientEngine.playBonfireChime();
    window.setTimeout(() => {
      onToggleIllusion();
    }, 180);
    window.setTimeout(() => {
      setFlash(false);
    }, 650);
  };

  return (
    <div
      className={`min-h-screen pb-24 transition-colors duration-1000 ${
        illusionBroken ? 'bg-[#06080d]' : 'bg-[#090806]'
      }`}
    >
      {/* Dramatic Illusion Shatter Flash */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none fixed inset-0 z-50 bg-[#dbe9f5]"
          />
        )}
      </AnimatePresence>

      {/* Flagship Interactive Panorama Section with Scroll Parallax */}
      <section ref={heroRef} className="relative pt-16">
        <div className="relative min-h-[82vh] w-full overflow-hidden border-b border-[#b89356]/30">
          {/* Panoramic Cathedral City Painting with Golden Dusk <-> Darkmoon Night Morph */}
          <motion.div style={{ y: bgY }} className="absolute inset-0 scale-105">
            <img
              src="./art/anor-londo-panorama.jpg"
              alt="亚诺尔隆德众神王城全景"
              className="h-full w-full object-cover object-center transition-all duration-1000"
              style={
                illusionBroken
                  ? {
                      filter:
                        'hue-rotate(178deg) saturate(0.78) brightness(0.55) contrast(1.25)',
                    }
                  : {
                      filter: 'sepia(0.14) saturate(1.06) brightness(0.82) contrast(1.06)',
                    }
              }
            />
            <div className="vignette-overlay absolute inset-0" />
            <div
              className="pointer-events-none absolute inset-0 transition-all duration-1000"
              style={{
                background: illusionBroken
                  ? 'radial-gradient(circle at 50% 22%, rgba(120, 174, 214, 0.24) 0%, rgba(7, 10, 18, 0.55) 60%, rgba(6, 8, 13, 0.94) 100%)'
                  : 'radial-gradient(circle at 50% 24%, rgba(236, 198, 126, 0.22) 0%, rgba(18, 14, 10, 0.32) 55%, rgba(9, 8, 6, 0.92) 100%)',
              }}
            />
          </motion.div>

          {/* Top Bar Controls over Panorama */}
          <div className="relative z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pt-6 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-2 border border-[#b89356]/40 bg-[#0b0908]/80 px-4 py-2 text-xs tracking-[0.18em] text-[#e0d2ba] backdrop-blur-sm transition-colors hover:border-[#dfc088]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回世界地图
            </button>

            <button
              type="button"
              onClick={handleShatterClick}
              className={`group flex items-center gap-2.5 border px-5 py-2.5 text-xs tracking-[0.2em] backdrop-blur-md transition-all duration-500 ${
                illusionBroken
                  ? 'border-[#7ab8da]/70 bg-[#0b1522]/85 text-[#cfe8f8] shadow-[0_0_28px_rgba(106,167,199,0.35)] hover:border-[#b3dcf2]'
                  : 'border-[#dfc088]/70 bg-[#1a130b]/85 text-[#f6e3be] shadow-[0_0_28px_rgba(223,192,136,0.28)] hover:border-[#f7d894]'
              }`}
            >
              {illusionBroken ? (
                <>
                  <Sun className="h-4 w-4 text-[#dfc088]" />
                  <span>重现黄昏幻象</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#89c4e6]" />
                  <span>击碎黄昏幻象 · 揭开暗月真容</span>
                </>
              )}
            </button>
          </div>

          {/* Title Banner */}
          <div className="relative z-20 mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <div
                className={`flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.34em] ${
                  illusionBroken ? 'text-[#8ec3e2]' : 'text-[#dfc088]'
                }`}
              >
                <Crown className="h-3.5 w-3.5" />
                <span>
                  {illusionBroken
                    ? 'DARKMOON REALITY · 暗月笼罩的空城真容'
                    : 'CITY OF THE GODS · 永恒黄昏的众神王城'}
                </span>
              </div>
              <h1 className="mt-2 font-serif-cn text-4xl font-normal tracking-[0.22em] text-[#f7eedc] sm:text-5xl">
                亚诺尔隆德
              </h1>
              <div className="mt-1 font-cinzel text-xs tracking-[0.32em] text-[#b4a796]">
                ANOR LONDO — BASTION OF SUNLIGHT &amp; ILLUSION
              </div>
            </div>
          </div>

          {/* Interactive Architectural Hotspots across the Panorama */}
          <div className="relative z-20 mx-auto mt-8 h-[340px] max-w-6xl sm:h-[420px]">
            {ANOR_LONDO_ZONES.map((zone, idx) => {
              const isSelected = selectedZone.id === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZone(zone)}
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? illusionBroken
                          ? 'scale-115 border-[#8cc7e8] bg-[#0d1a29]/95 text-[#d7eefb] shadow-[0_0_24px_rgba(122,184,218,0.8)]'
                          : 'scale-115 border-[#f0d295] bg-[#21170b]/95 text-[#fae9c6] shadow-[0_0_24px_rgba(223,192,136,0.85)]'
                        : 'border-[#b89356]/55 bg-[#0c0a08]/85 text-[#cab89c] hover:scale-110 hover:border-[#f0d295]'
                    }`}
                  >
                    <span className="font-cinzel text-[11px]">0{idx + 1}</span>
                    {isSelected && (
                      <span
                        className={`pointer-events-none absolute -inset-2 rounded-full border animate-ping ${
                          illusionBroken ? 'border-[#8cc7e8]/45' : 'border-[#dfc088]/45'
                        }`}
                      />
                    )}
                  </span>
                  <span
                    className={`mt-1.5 block whitespace-nowrap border px-2.5 py-0.5 font-serif-cn text-[11px] tracking-[0.12em] backdrop-blur-md ${
                      isSelected
                        ? illusionBroken
                          ? 'border-[#8cc7e8]/70 bg-[#0b1522]/95 text-[#e2f2fc]'
                          : 'border-[#dfc088]/75 bg-[#18120a]/95 text-[#faecd1]'
                        : 'border-[#b89356]/30 bg-[#0a0807]/85 text-[#cbbca5]'
                    }`}
                  >
                    {zone.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Architectural Zone Inspection Dock */}
          <div className="relative z-20 mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
            <motion.div
              key={`${selectedZone.id}-${illusionBroken ? 'dark' : 'sun'}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="gothic-frame p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`font-cinzel text-[10px] uppercase tracking-[0.26em] ${
                        illusionBroken ? 'text-[#8ec3e2]' : 'text-[#dfc088]'
                      }`}
                    >
                      {selectedZone.eraNote}
                    </span>
                    <span className="text-[#5d5349]">|</span>
                    <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#9b8e7d]">
                      {selectedZone.englishName}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif-cn text-2xl tracking-[0.16em] text-[#f4e8d3]">
                    {selectedZone.name}
                  </h2>
                  <p className="mt-2 font-serif-cn text-xs italic text-[#cbb99b]">
                    {selectedZone.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-loose text-[#cfc3b0]">
                    {selectedZone.description}
                  </p>
                </div>

                <div className="flex flex-col justify-between space-y-4 border-t border-[#b89356]/20 pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <div>
                    <div className="font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#b89356]">
                      DYNASTY &amp; ARCHITECTURE · 王朝与建筑考据
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#bdb19f]">
                      {selectedZone.gwynDynastyDetail}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#9e9282]">
                      {selectedZone.architecturalNote}
                    </p>
                  </div>

                  {selectedZone.secretHint && (
                    <div className="border border-[#b89356]/30 bg-[#14100d] px-3.5 py-2.5 text-xs text-[#e0b878]">
                      <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-[#d95a1e]" />
                      {selectedZone.secretHint}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deep Lore Chapters of Anor Londo */}
      <div className="mx-auto mt-14 max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Interactive Bonfire */}
        <InteractiveBonfire
          realmId="anor-londo"
          bonfire={anorRealm.bonfire}
          accent={illusionBroken ? 'frost' : 'gold'}
          isLit={litBonfires.includes('anor-londo')}
          onLightBonfire={onLightBonfire}
        />

        {/* Chapter 1: Gwyn Dynasty Rise & Fall */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="gothic-frame p-7 sm:p-10"
        >
          <div className="font-cinzel text-[11px] uppercase tracking-[0.32em] text-[#dfc088]">
            CHAPTER I · THE SUNLIGHT DYNASTY
          </div>
          <h2 className="mt-2 font-serif-cn text-2xl tracking-[0.18em] text-[#f5ead6] sm:text-3xl">
            葛温王朝的建立与无声衰落
          </h2>
          <div className="gothic-divider my-6" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="space-y-2.5">
              <div className="font-cinzel text-xs tracking-[0.22em] text-[#b89356]">
                I. 讨龙建都
              </div>
              <p className="text-xs leading-loose text-[#c7baa6]">
                古龙倒下后，太阳王葛温在云海群峰之间立起亚诺尔隆德。苍白大理石与镀金尖塔象征神族对光、雷与秩序的绝对主宰，四骑士与银骑士拱卫王座。
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="font-cinzel text-xs tracking-[0.22em] text-[#b89356]">
                II. 离城与幻梦
              </div>
              <p className="text-xs leading-loose text-[#c7baa6]">
                当初始之火显露衰微，葛温踏入火炉以身续火；长子被放逐除名，太阳公主远走他乡。唯有幼子葛温德林独自留守，以永恒黄昏的幻象维系王朝最后的尊严。
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="font-cinzel text-xs tracking-[0.22em] text-[#b89356]">
                III. 寒夜与噬神
              </div>
              <p className="text-xs leading-loose text-[#c7baa6]">
                抵达洛斯里克时代，亚诺尔隆德已沦为伊鲁席尔上方的冰冷旧壳。暴君沙力万囚禁暗月神，噬神者艾尔德利奇在昔日神殿吞噬旧神——太阳王朝至此彻底落幕。
              </p>
            </div>
          </div>
        </motion.section>

        {/* Chapter 2: DS1 vs DS3 Interactive Era Comparison */}
        <section className="gothic-frame p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#dfc088]">
                <Layers className="h-4 w-4 text-[#d95a1e]" />
                <span>TWO ERAS OF ONE CITY · 跨越千年的王城对照</span>
              </div>
              <h2 className="mt-2 font-serif-cn text-2xl tracking-[0.16em] text-[#f5ead6]">
                《黑暗之魂1》与《黑暗之魂3》的亚诺尔隆德变迁
              </h2>
            </div>

            <div className="flex gap-1.5">
              {[
                { id: 'both', label: '双时代对照' },
                { id: 'ds1', label: '仅看 DS1 黄昏' },
                { id: 'ds3', label: '仅看 DS3 寒夜' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEraCompareView(tab.id as 'both' | 'ds1' | 'ds3')}
                  className={`border px-3 py-1.5 text-xs tracking-[0.12em] transition-colors ${
                    eraCompareView === tab.id
                      ? 'border-[#dfc088]/75 bg-[#20160f] text-[#f5e5c8]'
                      : 'border-[#b89356]/25 bg-[#100d0b] text-[#9b8e7d] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="gothic-divider my-6" />

          <div className="space-y-4">
            {ERA_COMPARISON.map((row) => (
              <div
                key={row.aspect}
                className="grid grid-cols-1 gap-4 border border-[#b89356]/20 bg-[#100d0b]/90 p-5 md:grid-cols-12"
              >
                <div className="font-serif-cn text-sm font-medium tracking-[0.14em] text-[#dfc088] md:col-span-3">
                  {row.aspect}
                </div>
                {eraCompareView !== 'ds3' && (
                  <div
                    className={`text-xs leading-relaxed text-[#d6c9b4] ${
                      eraCompareView === 'both' ? 'md:col-span-4' : 'md:col-span-9'
                    }`}
                  >
                    <span className="mb-1 block font-cinzel text-[10px] tracking-[0.2em] text-[#d9a65a]">
                      DS1 · 太阳王朝余晖
                    </span>
                    {row.ds1}
                  </div>
                )}
                {eraCompareView !== 'ds1' && (
                  <div
                    className={`text-xs leading-relaxed text-[#bdd0dc] ${
                      eraCompareView === 'both'
                        ? 'border-t border-[#b89356]/15 pt-3 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-4'
                        : 'md:col-span-9'
                    }`}
                  >
                    <span className="mb-1 block font-cinzel text-[10px] tracking-[0.2em] text-[#8ec3e2]">
                      DS3 · 洛斯里克寒夜废殿
                    </span>
                    {row.ds3}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Chapter 3: Ornstein & Smough */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="parchment-panel p-7 sm:p-10"
        >
          <div className="flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#dfc088]">
            <Shield className="h-4 w-4 text-[#d95a1e]" />
            <span>CHAPTER III · THE LAST GUARDIANS OF THE CATHEDRAL</span>
          </div>
          <h2 className="mt-2 font-serif-cn text-2xl tracking-[0.18em] text-[#f5ead6] sm:text-3xl">
            翁斯坦与斯摩：空城正殿的双重挽歌
          </h2>
          <div className="gothic-divider my-6" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-[#b89356]/25 bg-[#120e0b]/90 p-6">
              <div className="font-cinzel text-xs tracking-[0.24em] text-[#dfc088]">
                DRAGONSLAYER ORNSTEIN · 猎龙者翁斯坦
              </div>
              <p className="mt-3 text-sm leading-loose text-[#cfc3b0]">
                葛温王下四骑士之首，以黄金狮甲与雷光猎龙枪名震诸国。后世铭文揭示，在某个无人知晓的年代，真正的翁斯坦离开了日渐空虚的大教堂，孤身踏上寻找被除名太阳长子的漫长旅途——最终将盔甲与长枪遗落在了古龙之顶的云雾之中。
              </p>
            </div>
            <div className="border border-[#b89356]/25 bg-[#120e0b]/90 p-6">
              <div className="font-cinzel text-xs tracking-[0.24em] text-[#d98a5f]">
                EXECUTIONER SMOUGH · 刽子手斯摩
              </div>
              <p className="mt-3 text-sm leading-loose text-[#cfc3b0]">
                渴望跻身四骑士却因嗜骨残忍而被拒之门外的巨汉刽子手。然而极具悲剧意味的是，当诸神远走、骑士散尽之后，真正独自死守亚诺尔隆德大教堂直至最后一位守卫的，恰恰是这位曾被神族嫌弃的刽子手。
              </p>
            </div>
          </div>
        </motion.section>

        {/* Chapter 4: Dual Hidden Secrets Archive */}
        <section
          className={`gothic-frame p-7 sm:p-10 transition-all duration-700 ${
            illusionBroken ? 'border-[#7ab8da]/50' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div
                className={`flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.3em] ${
                  illusionBroken ? 'text-[#8ec3e2]' : 'text-[#b89356]'
                }`}
              >
                <Eye className="h-4 w-4" />
                <span>HIDDEN SECRETS OF ANOR LONDO · 王城背后的双重秘密</span>
              </div>
              <h2 className="mt-2 font-serif-cn text-2xl tracking-[0.16em] text-[#f5ead6]">
                {illusionBroken ? '暗月灵庙的终极真相已显现' : '被金色夕阳掩盖的暗月密档'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {!illusionBroken && (
                <button
                  type="button"
                  onClick={handleShatterClick}
                  className="border border-[#8ec3e2]/55 bg-[#0f1822] px-4 py-2.5 text-xs tracking-[0.18em] text-[#cde6f6] transition-colors hover:border-[#b5dcf2]"
                >
                  击碎黄昏幻象
                </button>
              )}

              {!darkmoonWallOpened && (
                <button
                  type="button"
                  onClick={() => {
                    ambientEngine.playBonfireChime();
                    onOpenDarkmoonWall();
                  }}
                  className="flex items-center gap-2 border border-[#b89356]/55 bg-[#1b140d] px-4 py-2.5 text-xs tracking-[0.18em] text-[#f2dfb9] transition-colors hover:border-[#e6a455]"
                >
                  <KeyRound className="h-3.5 w-3.5 text-[#d95a1e]" />
                  <span>佩戴暗月祭司戒指 · 消散雕像幻壁</span>
                </button>
              )}
            </div>
          </div>

          <div className="gothic-divider my-6" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Secret 1: Illusion Truth */}
            <div className="border border-[#b89356]/20 bg-[#0e0c0a]/90 p-5">
              <div className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#8ec3e2]">
                SECRET I · 永恒夕阳的谎言
              </div>
              {illusionBroken ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2.5 text-xs leading-loose text-[#b9cad6]">
                  <p>
                    太阳王葛温踏入火炉之时，亚诺尔隆德便已失去真正的主人。葛温德林以暗月魔力在空城上空悬起永不西沉的夕阳，只为掩饰神族早已无力维系火之时代的脆弱事实。
                  </p>
                  <p>
                    当噬神者艾尔德利奇吞噬葛温德林之际，他甚至窥见了暗月神记忆深处那位被隐藏在绘画世界中的苍白半龙少女。
                  </p>
                </motion.div>
              ) : (
                <p className="mt-3 text-xs italic leading-relaxed text-[#95897a]">
                  尚未揭晓。点击「击碎黄昏幻象」即可刺破这层温柔的金光伪装。
                </p>
              )}
            </div>

            {/* Secret 2: Illusory Statue Wall in Darkmoon Tomb */}
            <div className="border border-[#b89356]/20 bg-[#0e0c0a]/90 p-5">
              <div className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#dfc088]">
                SECRET II · 葛温的空置衣冠冢
              </div>
              {darkmoonWallOpened ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2.5 text-xs leading-loose text-[#d8cbb4]">
                  <p>
                    巨型太阳王雕像在暗月戒指的共鸣下缓缓化作虚影消散，露出深藏于旋转高塔底部的狭长幽廊。
                  </p>
                  <p>
                    廊道尽头并非威严的神殿，而是一座空无一物的石棺——葛温早已在初始火炉中燃尽躯壳，长子亦在离去前于空墓前留下最后的太阳剑祈祷。留在此地守护空坟的，唯余不被日光接纳的幼子葛温德林。
                  </p>
                </motion.div>
              ) : (
                <p className="mt-3 text-xs italic leading-relaxed text-[#95897a]">
                  暗月灵庙尽头的葛温雕像后似有微风渗出。点击「佩戴暗月祭司戒指」以消散幻影之壁。
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Quick Character Links tied to Anor Londo */}
        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-[#b89356]/20 pt-8">
          <div className="font-cinzel text-xs uppercase tracking-[0.24em] text-[#9b8d7a]">
            与亚诺尔隆德宿命相连之人：
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[
              { id: 'gwyn', name: '太阳王葛温' },
              { id: 'nameless-king', name: '无名王者' },
              { id: 'aldrich', name: '噬神者艾尔德利奇' },
              { id: 'solaire', name: '索拉尔' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onInspectCharacter(item.id)}
                className="flex items-center gap-2 border border-[#b89356]/35 bg-[#120e0b] px-4 py-2 text-xs tracking-[0.14em] text-[#e5d6bc] transition-colors hover:border-[#dfc088] hover:bg-[#1e1610]"
              >
                <Flame className="h-3.5 w-3.5 text-[#d95a1e]" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
