export type ViewId =
  | 'home'
  | 'world-map'
  | 'realm'
  | 'anor-londo'
  | 'chronicle'
  | 'characters'
  | 'lore';

export type SoundProfile =
  | 'first-flame'
  | 'wind-ruins'
  | 'cathedral-echo'
  | 'boreal-frost'
  | 'abyss-void';

export type AccentTheme = 'ember' | 'gold' | 'frost' | 'abyss' | 'ash';

export interface RealmBonfire {
  name: string;
  quote: string;
  loreReveal: string;
  hiddenClue: string;
}

export interface RealmData {
  id: string;
  name: string;
  englishName: string;
  eraTag: string;
  subtitle: string;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
  accent: AccentTheme;
  soundProfile: SoundProfile;
  image: string;
  isFeaturedAnorLondo?: boolean;
  summary: string;
  geography: string;
  history: string;
  keyEvents: string[];
  relatedCharacters: string[]; // character IDs
  connectedRealms: string[]; // realm IDs
  hiddenStoryTitle: string;
  hiddenStory: string;
  bonfire: RealmBonfire;
}

export interface ChronicleEvent {
  id: string;
  era: string;
  title: string;
  englishTitle: string;
  gameLink: 'DS1' | 'DS3' | 'DS1 → DS3';
  accent: AccentTheme;
  image: string;
  summary: string;
  canonicalRecord: string;
  interpretationNote: string;
  impact: string;
  echoBetweenEras: string;
  relatedCharacters: string[];
  relatedRealmId: string;
}

export interface CharacterData {
  id: string;
  name: string;
  englishName: string;
  title: string;
  era: string;
  accent: AccentTheme;
  layoutStyle: 'monolith' | 'wide-banner' | 'split-cathedral' | 'tall-portrait';
  image: string;
  epigraph: string;
  identity: string;
  journey: string;
  keyEvents: string[];
  relationships: { targetId?: string; name: string; relation: string }[];
  legacy: string;
  literaryPortrait: string;
  realmId: string;
}

export interface LoreNode {
  id: string;
  name: string;
  englishName: string;
  category: 'concept' | 'faction' | 'force';
  accent: AccentTheme;
  x: number; // percentage on graph canvas
  y: number;
  summary: string;
  deepLore: string;
  ds1ToDs3Evolution: string;
  connections: { targetId: string; label: string }[];
}
