import React, {useState} from 'react';
import {Gift, Lock, Play, Sparkles, Star} from 'lucide-react';
import fantasyMapImg from '../assets/images/fantasy_map_garden_1796379340415.jpg';
import mascotCelebrateBoyImg from '../assets/images/mascot_celebrate_boy_1796379338584.jpg';
import {MODULES_META} from '../data/modulesData';
import type {ModuleId, StoredProgress} from '../types/game';
import {playVictoryChime} from '../utils/sound';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Menu3DIcon,
  Module3DBadgeIcon,
} from './GameChrome';
import {ConfettiBurst} from './games/ConfettiBurst';

interface ProgressMapScreenProps {
  progress: StoredProgress;
  onSelectModule: (moduleId: ModuleId) => void;
  onClaimChest: (chestId: number) => void;
  onBackToMenu: () => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
}

/* Coordinates along the winding golden cobblestone path in fantasy_map_garden_1796379340415.jpg */
const MAP_STOP_POSITIONS: Record<ModuleId, {left: string; top: string}> = {
  ingat_objek: {left: '26%', top: '82%'},
  apa_hilang: {left: '19%', top: '60%'},
  ingat_susunan: {left: '35%', top: '45%'},
  ingat_gambar: {left: '56%', top: '46%'},
  ingat_nombor: {left: '72%', top: '38%'},
  ingat_cerita: {left: '74%', top: '23%'},
};

const TREASURE_CHESTS = [
  {
    id: 1,
    requiredStars: 6,
    title: 'Peti Gangsa Taman',
    reward: 'Lencana Penjelajah Cilik',
    left: '25%',
    top: '48%',
  },
  {
    id: 2,
    requiredStars: 18,
    title: 'Peti Perak Jambatan',
    reward: 'Lencana Ingatan Hebat',
    left: '63%',
    top: '57%',
  },
  {
    id: 3,
    requiredStars: 36,
    title: 'Peti Emas Istana',
    reward: 'Mahkota Juara Memori Bijak!',
    left: '84%',
    top: '20%',
  },
];

export const ProgressMapScreen: React.FC<ProgressMapScreenProps> = ({
  progress,
  onSelectModule,
  onClaimChest,
  onBackToMenu,
  onToggleSound,
  onToggleMusic,
}) => {
  const [celebratingChest, setCelebratingChest] = useState<{
    title: string;
    reward: string;
  } | null>(null);

  // Place mascot avatar beside the first module that isn't yet 9/9 stars (or final castle stop if all done)
  const activeStopModule =
    MODULES_META.find((m) => {
      const mp = progress.modules[m.id];
      const stars =
        (mp?.starsByLevel[1] || 0) +
        (mp?.starsByLevel[2] || 0) +
        (mp?.starsByLevel[3] || 0);
      return stars < 9;
    }) ?? MODULES_META[MODULES_META.length - 1];

  const handleOpenChest = (chest: (typeof TREASURE_CHESTS)[number]) => {
    if (progress.totalStars < chest.requiredStars) return;
    playVictoryChime(progress.settings.soundEnabled);
    onClaimChest(chest.id);
    setCelebratingChest({title: chest.title, reward: chest.reward});
  };

  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Peta Perkembangan"
        icon={<Menu3DIcon kind="map" className="w-8 h-8 sm:w-10 sm:h-10" />}
        leftAction="back"
        onLeftClick={onBackToMenu}
        leftLabel="Kembali ke Menu Utama"
        soundEnabled={progress.settings.soundEnabled}
        musicEnabled={progress.settings.musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-3 sm:py-5 space-y-5 animate-gentle-pop">
        {/* Top Summary Strip */}
        <div className="panel-cream-3d rounded-3xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={mascotCelebrateBoyImg}
              alt="Watak utama di peta pengembaraan"
              className="w-12 h-12 rounded-full border-3 border-[#FACC15] object-cover shadow-sm"
            />
            <div>
              <p className="text-base sm:text-lg font-black text-[#1E1B4B]">
                Perjalanan Menuju Istana Memori Bijak
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#6D28D9]">
                Sentuh mana-mana destinasi modul di peta atau buka peti ganjaran!
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FEF08A] to-[#FACC15] border-2 border-[#EAB308] px-5 py-1.5 tabular-nums shadow-sm">
            <Star className="w-5 h-5 text-[#B45309] fill-[#F59E0B]" aria-hidden="true" />
            <span className="text-base sm:text-lg font-black text-[#3B1D06]">
              {progress.totalStars} / 54 Bintang
            </span>
          </div>
        </div>

        {/* Interactive Chest Reward Banner */}
        {celebratingChest && (
          <div className="relative panel-cream-3d rounded-3xl p-5 bg-gradient-to-b from-[#FEF9C3] to-[#FDE047] border-4 border-white text-center overflow-hidden animate-gentle-pop">
            <ConfettiBurst active />
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <span className="w-13 h-13 rounded-2xl bg-white flex items-center justify-center shadow-md shrink-0">
                  <Sparkles className="w-7 h-7 text-[#D97706]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg sm:text-xl font-black text-[#3B1D06]">
                    Tahniah! {celebratingChest.title} Berjaya Dibuka!
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-[#713F12]">
                    Ganjaran Adik: {celebratingChest.reward}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCelebratingChest(null)}
                className="btn-game-purple px-5 py-2 rounded-full text-sm font-black cursor-pointer shrink-0"
              >
                Hebat!
              </button>
            </div>
          </div>
        )}

        {/* Interactive 3D Fantasy Garden Map Canvas (Desktop & Tablet Scenic Map) */}
        <div className="relative w-full aspect-[16/9] min-h-[340px] rounded-[2.25rem] overflow-hidden border-4 border-white shadow-[0_10px_0_rgba(76,29,149,0.28),0_22px_40px_rgba(30,27,75,0.3)] bg-[#7DD3FC]">
          <img
            src={fantasyMapImg}
            alt="Peta taman fantasi menuju istana dengan laluan batu emas"
            className="w-full h-full object-cover block"
          />

          {/* 6 Interactive Module Destination Nodes along the Winding Path */}
          {MODULES_META.map((mod) => {
            const pos = MAP_STOP_POSITIONS[mod.id];
            const mp = progress.modules[mod.id];
            const stars =
              (mp?.starsByLevel[1] || 0) +
              (mp?.starsByLevel[2] || 0) +
              (mp?.starsByLevel[3] || 0);
            const isMastered = stars >= 9;
            const isCurrentMascotStop = activeStopModule.id === mod.id;

            return (
              <div
                key={mod.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{left: pos.left, top: pos.top}}
              >
                {/* Mascot Marker floating above child's current active stop */}
                {isCurrentMascotStop && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none animate-float-slow z-20">
                    <img
                      src={mascotCelebrateBoyImg}
                      alt="Lokasi adik sekarang"
                      className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border-3 border-[#FEF08A] shadow-lg object-cover"
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isMastered ? '' : ''
                  }`}
                >
                  <span
                    className={`w-13 h-13 sm:w-16 sm:h-16 rounded-full border-4 border-white shadow-[0_6px_0_rgba(30,27,75,0.3)] flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isMastered
                        ? 'bg-gradient-to-b from-[#FEF08A] to-[#F59E0B]'
                        : 'bg-gradient-to-b from-white to-[#F3E8FF]'
                    }`}
                  >
                    <Module3DBadgeIcon
                      moduleId={mod.id}
                      className="w-9 h-9 sm:w-11 sm:h-11"
                    />
                  </span>

                  <span className="mt-1 px-2.5 py-0.5 rounded-full bg-white/95 border-2 border-[#7C3AED] shadow-md text-[10px] sm:text-xs font-black text-[#1E1B4B] whitespace-nowrap flex items-center gap-1">
                    <span>{mod.number}. {mod.shortTitle}</span>
                    <Star
                      className="w-3 h-3 text-[#D97706] fill-[#FACC15]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums text-[#B45309]">{stars}</span>
                  </span>
                </button>
              </div>
            );
          })}

          {/* 3 Interactive Peti Ganjaran (Treasure Chests) */}
          {TREASURE_CHESTS.map((chest) => {
            const unlocked = progress.totalStars >= chest.requiredStars;
            const claimed = progress.claimedChests.includes(chest.id);

            return (
              <button
                key={chest.id}
                type="button"
                data-custom-sfx={unlocked ? 'true' : undefined}
                disabled={!unlocked}
                onClick={() => handleOpenChest(chest)}
                title={
                  unlocked
                    ? `Buka ${chest.title}`
                    : `Kumpul ${chest.requiredStars} bintang untuk buka`
                }
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center transition-transform ${
                  unlocked
                    ? 'cursor-pointer hover:scale-110'
                    : 'cursor-not-allowed opacity-90'
                }`}
                style={{left: chest.left, top: chest.top}}
              >
                <span
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-3 border-white shadow-lg flex items-center justify-center ${
                    claimed
                      ? 'bg-gradient-to-b from-[#4ADE80] to-[#16A34A]'
                      : unlocked
                        ? 'bg-gradient-to-b from-[#FEF08A] to-[#EA580C] animate-float-slow'
                        : 'bg-[#64748B]/90'
                  }`}
                >
                  {unlocked ? (
                    <Gift className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
                  ) : (
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-white/90" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#3B0764]/90 text-white text-[10px] font-black whitespace-nowrap tabular-nums">
                  {claimed ? 'Dibuka!' : `${chest.requiredStars}★`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Accessible Quick-Tap Destination Cards & Treasure Chest Tracker (Ideal for Phones) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 panel-cream-3d rounded-[2rem] p-5">
            <h2 className="text-lg sm:text-xl font-black text-[#3B0764] mb-3">
              Destinasi Modul di Taman Fantasi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULES_META.map((mod) => {
                const mp = progress.modules[mod.id];
                const stars =
                  (mp?.starsByLevel[1] || 0) +
                  (mp?.starsByLevel[2] || 0) +
                  (mp?.starsByLevel[3] || 0);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className="btn-game-soft rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Module3DBadgeIcon moduleId={mod.id} className="w-10 h-10 shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-sm sm:text-base font-black text-[#1E1B4B] truncate">
                          {mod.number}. {mod.shortTitle}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B45309] tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#D97706]" aria-hidden="true" />
                          {stars} / 9 Bintang
                        </span>
                      </div>
                    </div>
                    <Play className="w-5 h-5 text-[#7C3AED] fill-[#7C3AED] shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 panel-cream-3d rounded-[2rem] p-5">
            <h2 className="text-lg sm:text-xl font-black text-[#3B0764] mb-3">
              Peti Ganjaran Bintang
            </h2>
            <div className="space-y-3">
              {TREASURE_CHESTS.map((chest) => {
                const unlocked = progress.totalStars >= chest.requiredStars;
                const claimed = progress.claimedChests.includes(chest.id);
                return (
                  <button
                    key={chest.id}
                    type="button"
                    data-custom-sfx={unlocked ? 'true' : undefined}
                    disabled={!unlocked}
                    onClick={() => handleOpenChest(chest)}
                    className={`w-full rounded-2xl p-3.5 flex items-center justify-between gap-3 text-left border-2 transition-all ${
                      claimed
                        ? 'bg-[#DCFCE7] border-[#4ADE80]'
                        : unlocked
                          ? 'card-game-yellow cursor-pointer'
                          : 'bg-[#F3F4F6] border-[#E5E7EB] opacity-75'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          claimed
                            ? 'bg-[#16A34A] text-white'
                            : unlocked
                              ? 'bg-[#EA580C] text-white'
                              : 'bg-[#9CA3AF] text-white'
                        }`}
                      >
                        {unlocked ? (
                          <Gift className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Lock className="w-5 h-5" aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <span className="block text-sm font-black text-[#1E1B4B]">
                          {chest.title}
                        </span>
                        <span className="block text-xs font-bold text-[#4B5563]">
                          {claimed
                            ? chest.reward
                            : unlocked
                              ? 'Tekan untuk buka!'
                              : `Perlu ${chest.requiredStars} bintang`}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </FantasyGardenShell>
  );
};
