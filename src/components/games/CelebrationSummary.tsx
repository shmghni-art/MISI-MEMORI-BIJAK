import React from 'react';
import {ArrowRight, Home, RotateCcw, Star} from 'lucide-react';
import mascotTrophyDuoImg from '../../assets/images/mascot_trophy_duo_1796379371986.jpg';
import type {DifficultyLevel} from '../../types/game';
import {FantasyGardenShell, GameRibbonHeader} from '../GameChrome';
import {ConfettiBurst} from './ConfettiBurst';

interface CelebrationSummaryProps {
  moduleTitle: string;
  level: DifficultyLevel;
  score: number;
  total: number;
  stars: 1 | 2 | 3;
  nextModuleTitle?: string;
  onReplay: () => void;
  onNextModule?: () => void;
  onBackToMenu: () => void;
}

export const CelebrationSummary: React.FC<CelebrationSummaryProps> = ({
  moduleTitle,
  level,
  score,
  total,
  stars,
  nextModuleTitle,
  onReplay,
  onNextModule,
  onBackToMenu,
}) => {
  const headline =
    stars === 3
      ? 'JUARA MEMORI CEMERLANG!'
      : stars === 2
        ? 'HEBAT SEKALI, ADIK!'
        : 'USAHA YANG SANGAT BAGUS!';

  const badgeLabel =
    stars === 3
      ? 'Pingat Emas Ingatan Tajam'
      : stars === 2
        ? 'Pingat Perak Ingatan Pantas'
        : 'Pingat Gangsa Penjelajah Bijak';

  const percentScore = total > 0 ? Math.round((score / total) * 100) : 100;

  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Aktiviti Selesai!"
        leftAction="home"
        onLeftClick={onBackToMenu}
        leftLabel="Kembali ke Menu Utama"
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-center">
        <div className="relative w-full panel-cream-3d rounded-[2.25rem] p-6 sm:p-9 text-center animate-gentle-pop overflow-hidden">
          <ConfettiBurst active />

          {/* Both Consistent 3D Mascots Cheering Beside Giant 3D Golden Trophy */}
          <div className="mx-auto max-w-md rounded-[1.75rem] overflow-hidden border-4 border-[#FDE047] shadow-[0_8px_0_#CA8A04,0_16px_28px_rgba(30,27,75,0.22)]">
            <img
              src={mascotTrophyDuoImg}
              alt="Kedua-dua watak utama meraikan trofi emas 3D"
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>

          <h2 className="mt-5 title-3d-tahniah text-3xl sm:text-5xl font-black tracking-tight">
            {headline}
          </h2>
          <p className="mt-1.5 text-base sm:text-lg font-extrabold text-[#4C1D95]">
            {moduleTitle} · Tahap {level}
          </p>

          {/* 3 Giant Animated 3D Stars */}
          <div
            className="mt-4 flex items-center justify-center gap-3"
            aria-label={`Mendapat ${stars} daripada 3 bintang`}
          >
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-14 h-14 sm:w-16 sm:h-16 animate-star-bounce ${
                  s <= stars
                    ? 'text-[#D97706] fill-[#FACC15] drop-shadow-[0_4px_4px_rgba(180,83,9,0.45)]'
                    : 'text-[#DDD6FE] fill-[#EDE9FE]'
                }`}
                style={{animationDelay: `${s * 90}ms`}}
                aria-hidden="true"
              />
            ))}
          </div>

          {/* Score & Achievement Badges */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <div className="card-game-yellow rounded-2xl px-6 py-3 tabular-nums">
              <span className="block text-xs font-extrabold text-[#713F12] uppercase">
                Jumlah Markah
              </span>
              <span className="text-2xl sm:text-3xl font-black text-[#3B1D06]">
                {percentScore} ({score}/{total})
              </span>
            </div>

            <div className="card-game-purple rounded-2xl px-6 py-3">
              <span className="block text-xs font-extrabold text-[#581C87] uppercase">
                Pencapaian
              </span>
              <span className="text-lg sm:text-xl font-black text-[#3B0764]">
                {badgeLabel}
              </span>
            </div>
          </div>

          {/* 3 Mandatory Completion Actions: Main Semula, Modul Seterusnya, Kembali ke Menu */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              data-custom-sfx="true"
              onClick={onReplay}
              className="btn-game-yellow inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-lg font-black cursor-pointer"
            >
              <RotateCcw className="w-5 h-5 stroke-[2.75]" aria-hidden="true" />
              <span>Main Semula</span>
            </button>

            {onNextModule && (
              <button
                type="button"
                onClick={onNextModule}
                className="btn-game-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-lg font-black cursor-pointer"
              >
                <span>
                  {nextModuleTitle ? `Modul Seterusnya` : 'Modul Seterusnya'}
                </span>
                <ArrowRight className="w-5 h-5 stroke-[3]" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onBackToMenu}
              className="btn-game-purple inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-lg font-black cursor-pointer"
            >
              <Home className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              <span>Kembali ke Menu</span>
            </button>
          </div>
        </div>
      </main>
    </FantasyGardenShell>
  );
};
