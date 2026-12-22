import React, {useState} from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  Hand,
  Image as ImageIcon,
  Play,
  Star,
} from 'lucide-react';
import {getStoriesForLevel, STORY_SCENES_DATA} from '../data/modulesData';
import type {DifficultyLevel, ModuleMetadata, ModuleProgress} from '../types/game';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Module3DBadgeIcon,
} from './GameChrome';

interface ModuleIntroCardProps {
  moduleMeta: ModuleMetadata;
  moduleProgress: ModuleProgress;
  selectedLevel: DifficultyLevel;
  selectedSceneIdx: number;
  selectedStoryIdx: number;
  soundEnabled: boolean;
  musicEnabled: boolean;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onSelectLevel: (level: DifficultyLevel) => void;
  onSelectSceneIdx: (idx: number) => void;
  onSelectStoryIdx: (idx: number) => void;
  onStartActivity: () => void;
  onBack: () => void;
}

const LEVEL_CARDS: {
  lvl: DifficultyLevel;
  title: string;
  subtitle: string;
  desc: string;
  cardClass: string;
  medalBg: string;
}[] = [
  {
    lvl: 1,
    title: 'Tahap 1',
    subtitle: 'Mudah',
    desc: 'Paling senang · 3 pilihan',
    cardClass: 'level-card-green',
    medalBg: 'from-[#FEF08A] to-[#F59E0B]',
  },
  {
    lvl: 2,
    title: 'Tahap 2',
    subtitle: 'Sederhana',
    desc: 'Sedikit mencabar · 4 pilihan',
    cardClass: 'level-card-blue',
    medalBg: 'from-[#E0F2FE] to-[#93C5FD]',
  },
  {
    lvl: 3,
    title: 'Tahap 3',
    subtitle: 'Mencabar',
    desc: 'Untuk juara memori!',
    cardClass: 'level-card-pink',
    medalBg: 'from-[#FDE047] to-[#EA580C]',
  },
];

export const ModuleIntroCard: React.FC<ModuleIntroCardProps> = ({
  moduleMeta,
  moduleProgress,
  selectedLevel,
  selectedSceneIdx,
  selectedStoryIdx,
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
  onSelectLevel,
  onSelectSceneIdx,
  onSelectStoryIdx,
  onStartActivity,
  onBack,
}) => {
  const [showFullParentGuide, setShowFullParentGuide] = useState(false);

  const levelStories =
    moduleMeta.id === 'ingat_cerita' ? getStoriesForLevel(selectedLevel) : [];

  const step1Text =
    moduleMeta.id === 'ingat_cerita' ? 'Dengar Cerita' : 'Lihat & Ingat';

  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title={moduleMeta.shortTitle}
        icon={<Module3DBadgeIcon moduleId={moduleMeta.id} className="w-9 h-9 sm:w-11 sm:h-11" />}
        leftAction="back"
        onLeftClick={onBack}
        leftLabel="Kembali ke Pilih Modul"
        soundEnabled={soundEnabled}
        musicEnabled={musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-3 sm:py-5 animate-gentle-pop">
        {/* Visual 3-Step Kid-Friendly How-To Strip (Super easy to grasp at a glance!) */}
        <div className="mb-5 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-3xl mx-auto">
          <div className="panel-cream-3d rounded-2xl px-3 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-2 text-center sm:text-left">
            <span className="w-9 h-9 rounded-full bg-[#38BDF8] border-2 border-white shadow-sm text-white flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-[11px] font-black text-[#0284C7] uppercase">
                Langkah 1
              </span>
              <span className="block text-xs sm:text-sm font-black text-[#1E1B4B]">
                {step1Text}
              </span>
            </div>
          </div>

          <div className="panel-cream-3d rounded-2xl px-3 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-2 text-center sm:text-left">
            <span className="w-9 h-9 rounded-full bg-[#FACC15] border-2 border-white shadow-sm text-[#713F12] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-[11px] font-black text-[#B45309] uppercase">
                Langkah 2
              </span>
              <span className="block text-xs sm:text-sm font-black text-[#1E1B4B]">
                Dengar Ibu/Ayah
              </span>
            </div>
          </div>

          <div className="panel-cream-3d rounded-2xl px-3 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-2 text-center sm:text-left">
            <span className="w-9 h-9 rounded-full bg-[#22C55E] border-2 border-white shadow-sm text-white flex items-center justify-center shrink-0">
              <Hand className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-[11px] font-black text-[#15803D] uppercase">
                Langkah 3
              </span>
              <span className="block text-xs sm:text-sm font-black text-[#1E1B4B]">
                Sentuh Jawapan
              </span>
            </div>
          </div>
        </div>

        {/* Sub-banner "Pilih Tahap" */}
        <div className="flex justify-center mb-4">
          <span className="btn-game-blue pointer-events-none px-7 py-2 rounded-full text-lg sm:text-xl font-black tracking-wide">
            Pilih Tahap
          </span>
        </div>

        {/* 3 Color-Coded Glossy 3D Level Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {LEVEL_CARDS.map((card) => {
            const isSelected = selectedLevel === card.lvl;
            const earned = moduleProgress.starsByLevel[card.lvl] || 0;

            return (
              <button
                key={card.lvl}
                type="button"
                onClick={() => onSelectLevel(card.lvl)}
                className={`${card.cardClass} interactive-3d relative rounded-[2rem] px-5 pt-6 pb-5 flex flex-col items-center text-center text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isSelected ? 'ring-5 ring-[#FEF08A] scale-[1.03]' : 'opacity-92'
                }`}
              >
                {/* Top Metallic Star Medallion */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-b ${card.medalBg} border-3 border-white shadow-lg flex items-center justify-center mb-2.5`}
                >
                  <Star
                    className="w-8 h-8 sm:w-9 sm:h-9 text-white fill-white drop-shadow-sm"
                    aria-hidden="true"
                  />
                </div>

                <span className="text-2xl sm:text-3xl font-black drop-shadow-sm">
                  {card.title}
                </span>
                <span className="text-xl font-extrabold text-white/95">
                  {card.subtitle}
                </span>
                <span className="mt-1 text-xs sm:text-sm font-bold text-white/90">
                  {card.desc}
                </span>

                {/* Earned Stars Row */}
                <div
                  className="mt-3.5 flex items-center justify-center gap-1.5 bg-black/15 px-4 py-1.5 rounded-full"
                  aria-label={`${earned} daripada 3 bintang diperoleh`}
                >
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-6 h-6 ${
                        s <= earned
                          ? 'text-[#FEF08A] fill-[#FACC15] drop-shadow-sm'
                          : 'text-white/45 fill-white/15'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {isSelected && (
                  <span className="mt-3 inline-flex items-center gap-1 px-4 py-1 rounded-full bg-white text-[#4C1D95] text-xs font-black uppercase tracking-wider shadow-sm">
                    <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                    <span>Dipilih</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Action & Parent Box — Giant MULA BERMAIN CTA front and center! */}
        <div className="mt-5 panel-cream-3d rounded-[2rem] p-5 sm:p-6 space-y-4">
          {/* Mandatory Parent Read-Aloud Reminder */}
          <div className="rounded-2xl bg-gradient-to-b from-[#FEF08A] to-[#FDE047] border-2 border-[#EAB308] px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <BookOpen
                className="w-6 h-6 text-[#92400E] shrink-0"
                aria-hidden="true"
              />
              <p className="text-sm sm:text-base font-black text-[#713F12]">
                IBU BAPA, SILA BACAKAN SEMUA SOALAN DAN ARAHAN KEPADA ANAK.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowFullParentGuide((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 text-[#713F12] text-xs sm:text-sm font-black cursor-pointer shadow-xs"
            >
              <span>{showFullParentGuide ? 'Tutup Panduan' : 'Panduan Ibu Bapa'}</span>
              {showFullParentGuide ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Expandable Detailed Parent Guide (cleanly tucked away unless parent taps it) */}
          {showFullParentGuide && (
            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-4 space-y-2 animate-gentle-pop">
              <p className="text-sm font-black text-[#6D28D9]">
                Matlamat: {moduleMeta.goal}
              </p>
              <ol className="space-y-1.5 text-sm sm:text-base font-bold text-[#1E1B4B] list-decimal list-inside">
                {moduleMeta.parentGuideSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <p className="text-xs sm:text-sm font-extrabold text-[#15803D] pt-1">
                Tip: {moduleMeta.parentTip}
              </p>
            </div>
          )}

          {/* Modul 4: 5-World 3D Scene Picker */}
          {moduleMeta.id === 'ingat_gambar' && (
            <div className="pt-1">
              <p className="text-sm sm:text-base font-black text-[#4C1D95] mb-2.5 flex items-center gap-2">
                <ImageIcon className="w-5 h-5" aria-hidden="true" />
                <span>Pilih Gambar 3D:</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {STORY_SCENES_DATA.map((sc, idx) => {
                  const active = selectedSceneIdx === idx;
                  return (
                    <button
                      key={sc.sceneId}
                      type="button"
                      onClick={() => onSelectSceneIdx(idx)}
                      className={`rounded-2xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'btn-game-purple text-white'
                          : 'btn-game-soft text-[#3B0764]'
                      }`}
                    >
                      <span className="block text-[11px] font-bold opacity-85">
                        Gambar {idx + 1}
                      </span>
                      <span className="block text-sm font-black leading-tight">
                        {sc.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Modul 6: Ingat Cerita Story Picker */}
          {moduleMeta.id === 'ingat_cerita' && levelStories.length > 0 && (
            <div className="pt-1">
              <p className="text-sm sm:text-base font-black text-[#4C1D95] mb-2.5 flex items-center gap-2">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
                <span>Pilih Cerita Pendek:</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {levelStories.map((story, idx) => {
                  const active = selectedStoryIdx % levelStories.length === idx;
                  return (
                    <button
                      key={story.storyId}
                      type="button"
                      onClick={() => onSelectStoryIdx(idx)}
                      className={`rounded-2xl px-4 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? 'btn-game-purple text-white'
                          : 'btn-game-soft text-[#3B0764]'
                      }`}
                    >
                      <span className="block text-xs font-bold opacity-85">
                        {story.subtitle}
                      </span>
                      <span className="block text-base sm:text-lg font-black">
                        {story.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Giant Obvious Start Button — Never Auto-Starts */}
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              data-custom-sfx="true"
              onClick={onStartActivity}
              className="btn-game-yellow w-full sm:w-auto sm:min-w-[300px] inline-flex items-center justify-center gap-3.5 px-10 py-4 sm:py-5 rounded-full text-2xl sm:text-3xl font-black cursor-pointer"
            >
              <span className="w-10 h-10 rounded-full bg-[#16A34A] border-2 border-white flex items-center justify-center shadow-sm">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" aria-hidden="true" />
              </span>
              <span>MULA AKTIVITI</span>
            </button>
          </div>
        </div>
      </main>
    </FantasyGardenShell>
  );
};
