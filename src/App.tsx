import React, { useEffect, useState } from 'react';
import { AccentTheme, RealmData, SoundProfile, ViewId } from './types/world';
import { REALMS } from './data/realms';
import { ambientEngine } from './audio/ambientEngine';
import { AshParticles } from './components/AshParticles';
import { EmberCursor } from './components/EmberCursor';
import { BonfireTransition } from './components/BonfireTransition';
import { WorldNavigation } from './components/WorldNavigation';
import { WorldGuideWidget } from './components/WorldGuideWidget';
import { FooterMonument } from './components/FooterMonument';
import { HomePage } from './pages/HomePage';
import { WorldMapPage } from './pages/WorldMapPage';
import { RealmDetailPage } from './pages/RealmDetailPage';
import { AnorLondoPage } from './pages/AnorLondoPage';
import { ChroniclePage } from './pages/ChroniclePage';
import { CharactersPage } from './pages/CharactersPage';
import { LoreGraphPage } from './pages/LoreGraphPage';

export function App() {
  const [currentView, setCurrentView] = useState<ViewId>('home');
  const [activeRealmId, setActiveRealmId] = useState<string | null>(null);
  const [focusedCharacterId, setFocusedCharacterId] = useState<string | null>(null);
  const [visitedRealms, setVisitedRealms] = useState<string[]>(['firelink']);
  const [litBonfires, setLitBonfires] = useState<string[]>(['firelink']);
  const [discoveredSecrets, setDiscoveredSecrets] = useState<string[]>([]);
  const [anorLondoIllusionBroken, setAnorLondoIllusionBroken] = useState(false);
  const [darkmoonWallOpened, setDarkmoonWallOpened] = useState(false);

  // Audio defaults to OFF per requirement
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Respect system prefers-reduced-motion, plus allow manual low-power toggle
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Bonfire Transition State
  const [transition, setTransition] = useState<{
    active: boolean;
    label?: string;
    sublabel?: string;
  }>({ active: false });

  useEffect(() => {
    document.body.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  // Sync ambient audio profile with active view & realm
  useEffect(() => {
    let profile: SoundProfile = 'first-flame';
    if (currentView === 'anor-londo') {
      profile = anorLondoIllusionBroken ? 'boreal-frost' : 'cathedral-echo';
    } else if (currentView === 'realm' && activeRealmId) {
      const realm = REALMS.find((r) => r.id === activeRealmId);
      if (realm) profile = realm.soundProfile;
    } else if (currentView === 'world-map' || currentView === 'chronicle') {
      profile = 'wind-ruins';
    } else if (currentView === 'lore') {
      profile = 'abyss-void';
    } else if (currentView === 'characters') {
      profile = 'cathedral-echo';
    }
    ambientEngine.setProfile(profile);
  }, [currentView, activeRealmId, anorLondoIllusionBroken]);

  const handleToggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    ambientEngine.setEnabled(next);
  };

  const handleLightBonfire = (realmId: string) => {
    setLitBonfires((prev) => (prev.includes(realmId) ? prev : [...prev, realmId]));
  };

  const handleDiscoverSecret = (secretId: string) => {
    setDiscoveredSecrets((prev) => (prev.includes(secretId) ? prev : [...prev, secretId]));
  };

  const navigateWithBonfire = (
    nextView: ViewId,
    options?: {
      realmId?: string | null;
      characterId?: string | null;
      label?: string;
      sublabel?: string;
    }
  ) => {
    if (reducedMotion) {
      if (options?.realmId !== undefined) setActiveRealmId(options.realmId);
      if (options?.characterId !== undefined) setFocusedCharacterId(options.characterId);
      setCurrentView(nextView);
      window.scrollTo({ top: 0 });
      return;
    }

    ambientEngine.playBonfireChime();
    setTransition({
      active: true,
      label: options?.label,
      sublabel: options?.sublabel,
    });

    window.setTimeout(() => {
      if (options?.realmId !== undefined) setActiveRealmId(options.realmId);
      if (options?.characterId !== undefined) setFocusedCharacterId(options.characterId);
      setCurrentView(nextView);
      window.scrollTo({ top: 0 });
    }, 220);

    window.setTimeout(() => {
      setTransition({ active: false });
    }, 520);
  };

  const handleSelectRealm = (realm: RealmData) => {
    setVisitedRealms((prev) => (prev.includes(realm.id) ? prev : [...prev, realm.id]));
    if (realm.isFeaturedAnorLondo) {
      navigateWithBonfire('anor-londo', {
        realmId: 'anor-londo',
        label: '亚诺尔隆德',
        sublabel: 'ANOR LONDO',
      });
    } else {
      navigateWithBonfire('realm', {
        realmId: realm.id,
        label: realm.name,
        sublabel: realm.englishName,
      });
    }
  };

  const handleInspectCharacter = (characterId: string) => {
    navigateWithBonfire('characters', {
      characterId,
      label: '人物档案',
      sublabel: 'LEGENDS OF ASH',
    });
  };

  const activeRealm = REALMS.find((r) => r.id === activeRealmId) || REALMS[0];

  // Determine particle accent color
  let particleAccent: AccentTheme = 'ember';
  if (currentView === 'anor-londo') {
    particleAccent = anorLondoIllusionBroken ? 'frost' : 'gold';
  } else if (currentView === 'realm' && activeRealm) {
    particleAccent = activeRealm.accent;
  } else if (currentView === 'lore') {
    particleAccent = 'abyss';
  } else if (currentView === 'world-map') {
    particleAccent = 'gold';
  }

  return (
    <div className="relative min-h-screen bg-[#070606] text-[#d8cdb8]">
      <AshParticles
        accent={particleAccent}
        reducedMotion={reducedMotion}
        intensity={currentView === 'home' ? 'high' : 'normal'}
      />

      <EmberCursor accent={particleAccent} reducedMotion={reducedMotion} />

      <BonfireTransition
        isTransitioning={transition.active}
        label={transition.label}
        sublabel={transition.sublabel}
      />

      <WorldNavigation
        currentView={currentView}
        onNavigate={(view, label, sublabel) =>
          navigateWithBonfire(view, {
            characterId: view === 'characters' ? null : focusedCharacterId,
            label,
            sublabel,
          })
        }
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((v) => !v)}
      />

      <main className="relative z-10">
        {currentView === 'home' && (
          <HomePage
            onEnterWorld={() =>
              navigateWithBonfire('world-map', {
                label: '旧世界疆域',
                sublabel: 'THE CONVERGING LANDS',
              })
            }
            audioEnabled={audioEnabled}
            onToggleAudio={handleToggleAudio}
            reducedMotion={reducedMotion}
          />
        )}

        {currentView === 'world-map' && (
          <WorldMapPage
            onSelectRealm={handleSelectRealm}
            visitedRealms={visitedRealms}
            litBonfires={litBonfires}
          />
        )}

        {currentView === 'realm' && (
          <RealmDetailPage
            realm={activeRealm}
            onBackToMap={() =>
              navigateWithBonfire('world-map', {
                label: '旧世界疆域',
                sublabel: 'WORLD MAP',
              })
            }
            onTravelRealm={handleSelectRealm}
            onInspectCharacter={handleInspectCharacter}
            litBonfires={litBonfires}
            onLightBonfire={handleLightBonfire}
            onDiscoverSecret={handleDiscoverSecret}
          />
        )}

        {currentView === 'anor-londo' && (
          <AnorLondoPage
            illusionBroken={anorLondoIllusionBroken}
            darkmoonWallOpened={darkmoonWallOpened}
            onToggleIllusion={() => {
              setAnorLondoIllusionBroken((v) => {
                if (!v) handleDiscoverSecret('anor-londo-illusion');
                return !v;
              });
            }}
            onOpenDarkmoonWall={() => {
              setDarkmoonWallOpened(true);
              handleDiscoverSecret('darkmoon-tomb-wall');
            }}
            onBackToMap={() =>
              navigateWithBonfire('world-map', {
                label: '旧世界疆域',
                sublabel: 'WORLD MAP',
              })
            }
            onInspectCharacter={handleInspectCharacter}
            litBonfires={litBonfires}
            onLightBonfire={handleLightBonfire}
          />
        )}

        {currentView === 'chronicle' && (
          <ChroniclePage
            onSelectRealm={handleSelectRealm}
            onInspectCharacter={handleInspectCharacter}
          />
        )}

        {currentView === 'characters' && (
          <CharactersPage
            initialCharacterId={focusedCharacterId}
            onSelectRealm={handleSelectRealm}
          />
        )}

        {currentView === 'lore' && <LoreGraphPage />}
      </main>

      {currentView !== 'home' && (
        <FooterMonument
          litBonfires={litBonfires}
          discoveredSecrets={discoveredSecrets}
          onReturnFirstFlame={() =>
            navigateWithBonfire('home', {
              label: '火之将熄',
              sublabel: 'THE AGE OF DARK',
            })
          }
        />
      )}

      <WorldGuideWidget
        currentView={currentView}
        activeRealmId={activeRealmId}
        anorLondoIllusionBroken={anorLondoIllusionBroken}
        darkmoonWallOpened={darkmoonWallOpened}
        visitedCount={visitedRealms.length}
        litBonfireCount={litBonfires.length}
        discoveredSecretsCount={discoveredSecrets.length}
      />
    </div>
  );
}

export default App;
