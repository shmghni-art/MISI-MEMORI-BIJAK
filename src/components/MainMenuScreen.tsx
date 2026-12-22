import React from 'react';
import {Star} from 'lucide-react';
import type {StoredProgress} from '../types/game';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Menu3DIcon,
} from './GameChrome';

interface MainMenuScreenProps {
  progress: StoredProgress;
  onGoWelcome: () => void;
  onOpenModules: () => void;
  onOpenProgress: () => void;
  onOpenGuide: () => void;
  onOpenSettings: () => void;
  onOpenMap: () => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  progress,
  onGoWelcome,
  onOpenModules,
  onOpenProgress,
  onOpenGuide,
  onOpenSettings,
  onOpenMap,
  onToggleSound,
  onToggleMusic,
}) => {
  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Menu Utama"
        leftAction="home"
        onLeftClick={onGoWelcome}
        leftLabel="Kembali ke Halaman Selamat Datang"
        showSettingsButton
        onSettingsClick={onOpenSettings}
        soundEnabled={progress.settings.soundEnabled}
        musicEnabled={progress.settings.musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col justify-center">
        {/* Optional Personalized Greeting Banner */}
        {progress.childName && (
          <div className="mb-4 flex justify-center">
            <div className="panel-cream-3d rounded-full px-5 py-1.5 inline-flex items-center gap-2.5 text-sm sm:text-base font-black text-[#4C1D95]">
              <span>Hai, {progress.childName}!</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#B45309] tabular-nums">
                <Star className="w-4 h-4 fill-[#FACC15] text-[#D97706]" aria-hidden="true" />
                {progress.totalStars} / 54 Bintang
              </span>
            </div>
          </div>
        )}

        {/* Signature 2x2 Glossy 3D Menu Cards Matching Visual Reference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 animate-gentle-pop">
          {/* 1. PILIH MODUL (Yellow Card) */}
          <button
            type="button"
            onClick={onOpenModules}
            className="card-game-yellow interactive-3d rounded-[2rem] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Menu3DIcon kind="gamepad" className="w-20 h-18 sm:w-24 sm:h-20 drop-shadow-md" />
            <span className="text-2xl sm:text-3xl font-black text-[#3B1D06]">
              Pilih Modul
            </span>
            <span className="text-sm sm:text-base font-bold text-[#713F12]">
              6 Aktiviti Latihan Ingatan
            </span>
          </button>

          {/* 2. REKOD PRESTASI (Purple/Lilac Card) */}
          <button
            type="button"
            onClick={onOpenProgress}
            className="card-game-purple interactive-3d rounded-[2rem] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Menu3DIcon kind="chart" className="w-20 h-18 sm:w-24 sm:h-20 drop-shadow-md" />
            <span className="text-2xl sm:text-3xl font-black text-[#3B0764]">
              Rekod Prestasi
            </span>
            <span className="text-sm sm:text-base font-bold text-[#6B21A8] tabular-nums">
              {progress.totalStars} Bintang · {progress.totalSessions} Aktiviti
            </span>
          </button>

          {/* 3. PANDUAN IBU BAPA (Pink Card) */}
          <button
            type="button"
            onClick={onOpenGuide}
            className="card-game-pink interactive-3d rounded-[2rem] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Menu3DIcon kind="book" className="w-20 h-18 sm:w-24 sm:h-20 drop-shadow-md" />
            <span className="text-2xl sm:text-3xl font-black text-[#831843]">
              Panduan Ibu Bapa
            </span>
            <span className="text-sm sm:text-base font-bold text-[#9D174D]">
              Objektif &amp; Cara Membimbing Anak
            </span>
          </button>

          {/* 4. TETAPAN (Sky-Blue Card) */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="card-game-blue interactive-3d rounded-[2rem] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Menu3DIcon kind="gear" className="w-20 h-18 sm:w-24 sm:h-20 drop-shadow-md" />
            <span className="text-2xl sm:text-3xl font-black text-[#0C4A6E]">
              Tetapan
            </span>
            <span className="text-sm sm:text-base font-bold text-[#0369A1]">
              Muzik, Bunyi &amp; Skrin Penuh
            </span>
          </button>
        </div>

        {/* Interactive Progress Map Entry Banner (Screen O: Peta Perkembangan Taman Fantasi) */}
        <button
          type="button"
          onClick={onOpenMap}
          className="mt-5 sm:mt-6 card-game-green interactive-3d rounded-[2rem] px-6 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <div className="flex items-center gap-4">
            <Menu3DIcon kind="map" className="w-16 h-14 sm:w-20 sm:h-16 shrink-0 drop-shadow-md" />
            <div>
              <span className="block text-xl sm:text-2xl font-black text-[#14532D]">
                Peta Perkembangan Taman Fantasi
              </span>
              <span className="block text-sm sm:text-base font-bold text-[#166534]">
                Lihat laluan pengembaraan, bintang dan peti ganjaran adik!
              </span>
            </div>
          </div>

          <span className="btn-game-yellow px-5 py-2.5 rounded-full text-base font-black whitespace-nowrap shrink-0">
            Buka Peta
          </span>
        </button>
      </main>
    </FantasyGardenShell>
  );
};
