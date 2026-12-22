import React, {useEffect, useState} from 'react';
import {Play} from 'lucide-react';
import mascotsWelcomeImg from '../assets/images/mascots_welcome_duo_1796379336069.jpg';
import {GameLogoStack} from './GameChrome';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onFinish}) => {
  const [percent, setPercent] = useState(12);

  useEffect(() => {
    const t1 = window.setTimeout(() => setPercent(54), 350);
    const t2 = window.setTimeout(() => setPercent(88), 950);
    const t3 = window.setTimeout(() => setPercent(100), 1450);
    const done = window.setTimeout(() => onFinish(), 2100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(done);
    };
  }, [onFinish]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-between px-4 py-8 sm:py-10">
      {/* Full Fantasy Garden + Both 3D Mascots Hero Art */}
      <img
        src={mascotsWelcomeImg}
        alt="Dua watak utama Misi Memori Bijak di taman fantasi"
        className="pointer-events-none fixed inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#38BDF8]/35 via-transparent to-[#1E1B4B]/45"
      />

      {/* Top Logo & 3D Brain Emblem */}
      <div className="relative z-10 mt-4 sm:mt-8 animate-gentle-pop">
        <GameLogoStack />
        <p className="mt-3 text-center text-base sm:text-xl font-extrabold text-white drop-shadow-[0_2px_4px_rgba(30,27,75,0.65)]">
          Permainan Latihan Ingatan Kanak-Kanak (6 Tahun)
        </p>
      </div>

      {/* Bottom Progress & Instant Skip Button */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-4 mb-4">
        <div className="w-full h-5 rounded-full bg-white/85 border-3 border-white shadow-lg overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FACC15] via-[#4ADE80] to-[#38BDF8] transition-all duration-500 ease-out"
            style={{width: `${percent}%`}}
          />
        </div>
        <button
          type="button"
          onClick={onFinish}
          className="btn-game-yellow inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-lg font-black cursor-pointer"
        >
          <Play className="w-5 h-5 fill-[#EF4444] text-[#EF4444]" aria-hidden="true" />
          <span>Teruskan</span>
        </button>
      </div>
    </div>
  );
};
