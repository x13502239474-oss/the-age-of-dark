import React from 'react';
import { AccentTheme } from '../types/world';

interface GothicCrestProps {
  characterId: string;
  accent: AccentTheme;
  className?: string;
}

/**
 * Original minimal Gothic sigil watermark tailored to each character's legend,
 * giving every cinematic poster a bespoke heraldic identity.
 */
export const GothicCrest: React.FC<GothicCrestProps> = ({
  characterId,
  accent,
  className = 'h-24 w-24',
}) => {
  const stroke =
    accent === 'frost'
      ? '#8ec3e2'
      : accent === 'abyss'
      ? '#a985d8'
      : accent === 'ember'
      ? '#e58642'
      : '#dfc088';

  // Sunlight / Crown sigil for Gwyn, Solaire, Nameless King
  if (['gwyn', 'solaire', 'nameless-king'].includes(characterId)) {
    return (
      <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
        <circle cx="50" cy="50" r="22" stroke={stroke} strokeWidth="1.2" opacity="0.7" />
        <circle cx="50" cy="50" r="13" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="10"
            x2="50"
            y2="24"
            stroke={stroke}
            strokeWidth="1.2"
            transform={`rotate(${deg} 50 50)`}
            opacity="0.65"
          />
        ))}
      </svg>
    );
  }

  // Wolf Sword & Abyssal Spiral for Artorias, Abyss Watchers, Aldrich
  if (['artorias', 'abyss-watchers', 'aldrich'].includes(characterId)) {
    return (
      <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
        <path d="M50 12 L50 88 M35 28 L65 28" stroke={stroke} strokeWidth="1.4" opacity="0.75" />
        <circle cx="50" cy="52" r="26" stroke={stroke} strokeWidth="1" strokeDasharray="6 4" opacity="0.55" />
        <path
          d="M28 66 Q50 32 72 66"
          stroke={stroke}
          strokeWidth="1.1"
          opacity="0.65"
        />
      </svg>
    );
  }

  // Twin Royal Halo / Eclipse for Lothric, Lorian, Lords of Cinder, Gael
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <circle cx="50" cy="48" r="25" stroke={stroke} strokeWidth="1.3" opacity="0.72" />
      <circle cx="50" cy="48" r="19" stroke={stroke} strokeWidth="0.8" opacity="0.45" />
      <path d="M50 14 L56 26 L50 23 L44 26 Z" fill={stroke} opacity="0.65" />
      <path d="M32 78 L50 66 L68 78" stroke={stroke} strokeWidth="1.1" opacity="0.6" />
    </svg>
  );
};
