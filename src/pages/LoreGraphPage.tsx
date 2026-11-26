import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Network, Sparkles } from 'lucide-react';
import { LORE_NODES } from '../data/lore';
import { LoreNode } from '../types/world';

export const LoreGraphPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('first-flame');
  const activeNode = LORE_NODES.find((n) => n.id === selectedId) || LORE_NODES[0];

  const isConnectedToActive = (nodeId: string) => {
    if (nodeId === activeNode.id) return true;
    const direct = activeNode.connections.some((c) => c.targetId === nodeId);
    const reverse = LORE_NODES.find((n) => n.id === nodeId)?.connections.some(
      (c) => c.targetId === activeNode.id
    );
    return Boolean(direct || reverse);
  };

  const getCategoryLabel = (cat: LoreNode['category']) => {
    if (cat === 'force') return '本源法则';
    if (cat === 'faction') return '种族与势力';
    return '核心概念';
  };

  const getNodeStyle = (node: LoreNode, selected: boolean, connected: boolean) => {
    if (selected) {
      return 'border-[#f0d090] bg-[#24160c] text-[#fff2d6] shadow-[0_0_26px_rgba(217,90,30,0.6)] scale-110 z-20';
    }
    if (connected) {
      return 'border-[#b89356]/75 bg-[#17120e] text-[#efe0c4] shadow-[0_0_16px_rgba(184,147,86,0.28)] z-10';
    }
    return 'border-[#b89356]/25 bg-[#0e0c0a]/90 text-[#9c8f7d] opacity-70 hover:opacity-100 hover:border-[#b89356]/60';
  };

  return (
    <div className="min-h-screen bg-[#070606] pt-20 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 border-b border-[#b89356]/20 pb-6">
          <div className="flex items-center gap-2 font-cinzel text-[11px] uppercase tracking-[0.32em] text-[#b89356]">
            <Network className="h-3.5 w-3.5 text-[#d95a1e]" />
            <span>COSMOLOGY &amp; FACTIONS · 世界观与因果星图</span>
          </div>
          <h1 className="mt-2 font-serif-cn text-3xl font-normal tracking-[0.2em] text-[#f3e6cf] sm:text-4xl">
            世界观与势力关系图谱
          </h1>
          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#a49888] sm:text-sm">
            点选星图中的任意节点，点亮它与初始之火、神族、古龙、人类、薪王与深渊之间的宿命羁绊，并查阅其在《黑暗之魂1》至《黑暗之魂3》间的演变。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Constellation Relationship Graph */}
          <div className="gothic-frame relative overflow-hidden lg:col-span-7">
            <div
              className="relative h-[480px] w-full sm:h-[580px]"
              style={{
                background:
                  'radial-gradient(circle at 50% 30%, rgba(217, 90, 30, 0.08), transparent 45%), radial-gradient(circle at 60% 82%, rgba(101, 65, 140, 0.12), transparent 45%), #0a0807',
              }}
            >
              {/* Subtle Astrolabe Rings */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="34"
                  fill="none"
                  stroke="#b89356"
                  strokeWidth="0.12"
                  strokeDasharray="1 1.5"
                  opacity="0.25"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="20"
                  fill="none"
                  stroke="#b89356"
                  strokeWidth="0.1"
                  opacity="0.2"
                />

                {/* Causal Relationship Lines */}
                {LORE_NODES.flatMap((node) =>
                  node.connections.map((conn) => {
                    const target = LORE_NODES.find((n) => n.id === conn.targetId);
                    if (!target) return null;
                    const active =
                      node.id === activeNode.id || target.id === activeNode.id;
                    return (
                      <g key={`${node.id}-${target.id}`}>
                        <line
                          x1={node.x}
                          y1={node.y}
                          x2={target.x}
                          y2={target.y}
                          stroke={active ? '#e2a356' : '#6d5b42'}
                          strokeWidth={active ? '0.38' : '0.16'}
                          opacity={active ? 0.85 : 0.25}
                        />
                      </g>
                    );
                  })
                )}
              </svg>

              {/* Interactive Nodes */}
              {LORE_NODES.map((node) => {
                const selected = node.id === activeNode.id;
                const connected = isConnectedToActive(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 border px-3 py-2 text-center transition-all duration-300 ${getNodeStyle(
                      node,
                      selected,
                      connected
                    )}`}
                  >
                    <div className="font-serif-cn text-xs whitespace-nowrap tracking-[0.12em] sm:text-sm">
                      {node.name}
                    </div>
                    <div className="hidden font-cinzel text-[8px] uppercase tracking-[0.18em] opacity-75 sm:block">
                      {getCategoryLabel(node.category)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Quick Selector for small screens */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#b89356]/20 bg-[#0d0a08] p-3">
              {LORE_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelectedId(n.id)}
                  className={`border px-2.5 py-1 text-[11px] transition-colors ${
                    selectedId === n.id
                      ? 'border-[#dfc088]/70 bg-[#21160e] text-[#f5e5c8]'
                      : 'border-[#b89356]/20 bg-[#120f0d] text-[#9c8f7d] hover:text-white'
                  }`}
                >
                  {n.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Lore Dossier Scroll */}
          <motion.aside
            key={activeNode.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="gothic-frame flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="border border-[#b89356]/40 bg-[#17120e] px-2.5 py-1 text-[10px] tracking-[0.2em] text-[#dfc088]">
                  {getCategoryLabel(activeNode.category)}
                </span>
                <Flame className="h-4 w-4 text-[#d95a1e]" />
              </div>

              <h2 className="mt-4 font-serif-cn text-3xl tracking-[0.16em] text-[#f6ebd7]">
                {activeNode.name}
              </h2>
              <div className="mt-1 font-cinzel text-xs tracking-[0.24em] text-[#9b8d7a]">
                {activeNode.englishName}
              </div>

              <p className="mt-5 border-l-2 border-[#d95a1e]/70 pl-4 font-serif-cn text-sm leading-relaxed text-[#e6dac5]">
                {activeNode.summary}
              </p>

              <div className="gothic-divider my-5" />

              <div className="space-y-4 text-xs leading-loose text-[#c7baa6]">
                <div>
                  <div className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#b89356]">
                    ESSENCE · 本质解析
                  </div>
                  <p className="mt-1.5">{activeNode.deepLore}</p>
                </div>

                <div className="parchment-panel p-4">
                  <div className="flex items-center gap-1.5 font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#e09352]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>DS1 → DS3 时代演变</span>
                  </div>
                  <p className="mt-2 text-xs leading-loose text-[#ddd0bc]">
                    {activeNode.ds1ToDs3Evolution}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Relation Jump Buttons */}
            <div className="mt-6 border-t border-[#b89356]/20 pt-5">
              <div className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#9b8d7a]">
                CAUSAL LINKS · 点击跳转关联节点
              </div>
              <div className="space-y-2">
                {activeNode.connections.map((conn) => {
                  const target = LORE_NODES.find((n) => n.id === conn.targetId);
                  if (!target) return null;
                  return (
                    <button
                      key={conn.targetId}
                      type="button"
                      onClick={() => setSelectedId(target.id)}
                      className="flex w-full items-center justify-between border border-[#b89356]/25 bg-[#120e0b] px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[#dfc088]/65 hover:bg-[#1b140e]"
                    >
                      <span className="text-[#a59784]">{conn.label}</span>
                      <span className="font-serif-cn text-[#efe2cb]">{target.name} →</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};
