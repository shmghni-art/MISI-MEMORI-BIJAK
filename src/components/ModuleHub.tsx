import React from 'react';
import {Map, Star} from 'lucide-react';
import {MODULES_META} from '../data/modulesData';
import type {ModuleId, StoredProgress} from '../types/game';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Module3DBadgeIcon,
} from './GameChrome';

interface ModuleHubProps {
  progress: StoredProgress;
  onSelectModule: (moduleId: ModuleId) => void;
  onBackToMenu: () => void;
  onOpenMap: () => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
}

const CARD_STYLE_MAP = {
  yellow: {card: 'card-game-yellow', title: 'text-[#3B1D06]', desc: 'text-[#713F12]'},
  pink: {card: 'card-game-pink', title: 'text-[#831843]', desc: 'text-[#9D174D]'},
  green: {card: 'card-game-green', title: 'text-[#14532D]', desc: 'text-[#365314]'},
  blue: {card: 'card-game-blue', title: 'text-[#0C4A6E]', desc: 'text-[#075985]'},
  peach: {card: 'card-game-peach', title: 'text-[#7C2D12]', desc: 'text-[#9A3412]'},
  purple: {card: 'card-game-purple', title: 'text-[#3B0764]', desc: 'text-[#581C87]'},
} as const;

export const ModuleHub: React.FC<ModuleHubProps> = ({
  progress,
  onSelectModule,
  onBackToMenu,
  onOpenMap,
  onToggleSound,
  onToggleMusic,
}) => {
  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Pilih Modul"
        leftAction="back"
        onLeftClick={onBackToMenu}
        leftLabel="Kembali ke Menu Utama"
        showMapButton
        onMapClick={onOpenMap}
        soundEnabled={progress.settings.soundEnabled}
        musicEnabled={progress.settings.musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col justify-center">
        {/* 6 Glossy 3D Colorful Module Cards Matching Visual Reference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 animate-gentle-pop">
          {MODULES_META.map((mod) => {
            const modProg = progress.modules[mod.id];
            const earnedStars =
              (modProg?.starsByLevel[1] || 0) +
              (modProg?.starsByLevel[2] || 0) +
              (modProg?.starsByLevel[3] || 0);
            const completedLevels = ([1, 2, 3] as const).filter(
              (lvl) => (modProg?.starsByLevel[lvl] || 0) > 0,
            ).length;
            const theme = CARD_STYLE_MAP[mod.cardTheme];

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`${theme.card} interactive-3d rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
              >
                <div>
                  {/* Top Row: Numbered Circular Badge + 3D Module Icon */}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="w-11 h-11 rounded-full border-3 border-white shadow-md text-white font-black text-xl flex items-center justify-center shrink-0 tabular-nums"
                      style={{backgroundColor: mod.badgeColor}}
                    >
                      {mod.number}
                    </span>

                    <div className="flex-1 flex justify-center pr-6">
                      <Module3DBadgeIcon
                        moduleId={mod.id}
                        className="w-20 h-20 sm:w-22 sm:h-22 drop-shadow-md"
                      />
                    </div>
                  </div>

                  {/* Module Name & Short Description */}
                  <h2
                    className={`mt-3 text-center text-2xl font-black leading-tight ${theme.title}`}
                  >
                    {mod.shortTitle}
                  </h2>
                  <p
                    className={`mt-1.5 text-center text-sm sm:text-base font-bold leading-snug ${theme.desc}`}
                  >
                    {mod.shortDesc}
                  </p>
                </div>

                {/* Progress Status & Earned Stars */}
                <div className="mt-4 pt-3 border-t-2 border-white/60">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-black">
                    <span className={theme.title}>
                      {completedLevels === 3
                        ? 'Semua Tahap Selesai!'
                        : completedLevels > 0
                          ? `${completedLevels} / 3 Tahap`
                          : 'Sedia Dimainkan'}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-white/85 px-2.5 py-0.5 rounded-full text-[#92400E] tabular-nums shadow-xs">
                      <Star
                        className="w-4 h-4 text-[#D97706] fill-[#FACC15]"
                        aria-hidden="true"
                      />
                      {earnedStars} / 9
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full rounded-full bg-white/70 overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FACC15] transition-all duration-300"
                      style={{width: `${Math.round((earnedStars / 9) * 100)}%`}}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Shortcut to Fantasy Garden Progress Map */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onOpenMap}
            className="btn-game-purple inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-base sm:text-lg font-black cursor-pointer"
          >
            <Map className="w-5 h-5" aria-hidden="true" />
            <span>Lihat Peta Perkembangan Taman Fantasi</span>
          </button>
        </div>
      </main>
    </FantasyGardenShell>
  );
};
