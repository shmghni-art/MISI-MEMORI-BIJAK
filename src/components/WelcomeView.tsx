import React from 'react';
import {Music, Play, Star, Volume2, VolumeX} from 'lucide-react';
import mascotsWelcomeImg from '../assets/images/mascots_welcome_duo_1796379336069.jpg';
import {GameLogoStack} from './GameChrome';

interface WelcomeViewProps {
  totalStars: number;
  totalSessions: number;
  soundEnabled: boolean;
  musicEnabled: boolean;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onStartPlay: () => void;
  onSkipToMenu: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  totalStars,
  totalSessions,
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
  onStartPlay,
  onSkipToMenu,
}) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between">
      {/* Full-bleed Sunlit Fantasy Garden with Both Main 3D Cartoon Mascots */}
      <img
        src={mascotsWelcomeImg}
        alt="Watak utama lelaki bertopi kuning dan perempuan bertudung merah jambu di taman fantasi"
        className="pointer-events-none fixed inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#0284C7]/28 via-transparent to-[#1E1B4B]/42"
      />

      {/* Top Quick Audio & Stars Bar */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 flex items-center justify-between gap-3">
        {totalSessions > 0 ? (
          <div className="game-ribbon-purple px-4 py-1.5 inline-flex items-center gap-2">
            <Star className="w-5 h-5 text-[#FDE047] fill-[#FACC15]" aria-hidden="true" />
            <span className="text-sm sm:text-base font-black text-white tabular-nums">
              {totalStars} Bintang
            </span>
          </div>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? 'Senyapkan muzik latar' : 'Mainkan muzik latar'}
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer ${
              musicEnabled ? 'btn-circle-orange' : 'btn-game-soft opacity-85'
            }`}
          >
            <Music className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Matikan kesan bunyi' : 'Hidupkan kesan bunyi'}
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer ${
              soundEnabled ? 'btn-circle-blue' : 'btn-game-soft opacity-85'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Center Stage: Stacked 3D Logo + Welcome Heading + Description + Big Glossy Yellow CTA */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-between max-w-4xl mx-auto w-full px-4 py-4 sm:py-6">
        <div className="flex flex-col items-center text-center animate-gentle-pop mt-1 sm:mt-2">
          <p className="game-ribbon-purple px-5 py-1.5 text-xs sm:text-sm font-black text-[#FEF08A] tracking-wide mb-3">
            SELAMAT DATANG KE MISI MEMORI BIJAK!
          </p>

          <GameLogoStack />

          <div className="mt-4 max-w-md rounded-2xl bg-gradient-to-b from-[#FEF08A] to-[#FACC15] border-3 border-white shadow-[0_5px_0_#CA8A04,0_10px_20px_rgba(30,27,75,0.28)] px-5 py-2.5">
            <p className="text-sm sm:text-base font-black text-[#3B1D06] leading-snug">
              Permainan Latihan Ingatan untuk Kanak-Kanak (6 Tahun) · Dimainkan
              Bersama Ibu Bapa
            </p>
          </div>
        </div>

        {/* Bottom Primary CTA matching the iconic glossy yellow MULA BERMAIN button */}
        <div className="flex flex-col items-center gap-3 mb-4 sm:mb-7 w-full max-w-sm">
          <button
            type="button"
            onClick={onStartPlay}
            className="btn-game-yellow w-full inline-flex items-center justify-center gap-3.5 px-8 py-4 sm:py-5 rounded-full text-2xl sm:text-3xl font-black tracking-tight cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="w-11 h-11 rounded-full bg-gradient-to-b from-[#FB7185] to-[#DC2626] border-2 border-white shadow-md flex items-center justify-center shrink-0">
              <Play className="w-6 h-6 text-white fill-white ml-0.5" aria-hidden="true" />
            </span>
            <span>MULA BERMAIN</span>
          </button>

          {totalSessions > 0 && (
            <button
              type="button"
              onClick={onSkipToMenu}
              className="btn-game-purple px-6 py-2.5 rounded-full text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Terus ke Menu Utama
            </button>
          )}
        </div>
      </main>
    </div>
  );
};
