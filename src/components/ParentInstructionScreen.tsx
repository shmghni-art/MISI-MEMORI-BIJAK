import React from 'react';
import {ArrowRight, Heart} from 'lucide-react';
import familyTabletImg from '../assets/images/family_tablet_play_1796379336570.jpg';
import {FantasyGardenShell, GameRibbonHeader} from './GameChrome';

interface ParentInstructionScreenProps {
  soundEnabled: boolean;
  musicEnabled: boolean;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onBack: () => void;
  onContinueToMenu: () => void;
}

const PARENT_RULES = [
  {
    num: 1,
    bg: 'from-[#A855F7] to-[#7C3AED]',
    text: 'Permainan ini perlu dimainkan bersama ibu, ayah atau penjaga.',
  },
  {
    num: 2,
    bg: 'from-[#FB923C] to-[#EA580C]',
    text: 'Ibu bapa perlu membaca semua arahan dan soalan kepada anak.',
  },
  {
    num: 3,
    bg: 'from-[#FACC15] to-[#D97706]',
    text: 'Berikan masa kepada anak untuk melihat, mendengar dan mengingat dengan teliti.',
  },
  {
    num: 4,
    bg: 'from-[#38BDF8] to-[#2563EB]',
    text: 'Anak perlu memilih jawapan berdasarkan apa yang telah diingat.',
  },
  {
    num: 5,
    bg: 'from-[#4ADE80] to-[#16A34A]',
    text: 'Jangan risau jika tersalah. Cuba lagi dengan senyuman!',
  },
];

export const ParentInstructionScreen: React.FC<ParentInstructionScreenProps> = ({
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
  onBack,
  onContinueToMenu,
}) => {
  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Main Bersama Ibu Bapa"
        leftAction="back"
        onLeftClick={onBack}
        leftLabel="Kembali ke Selamat Datang"
        soundEnabled={soundEnabled}
        musicEnabled={musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
          {/* Left: 3D Cartoon Family Playing Tablet Together */}
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_10px_0_rgba(76,29,149,0.28),0_22px_38px_rgba(30,27,75,0.3)] bg-white">
              <img
                src={familyTabletImg}
                alt="Ibu, ayah dan anak bertopi kuning bermain tablet bersama dengan gembira"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
            <p className="mt-3 text-center text-sm sm:text-base font-extrabold text-white drop-shadow-[0_2px_4px_rgba(30,27,75,0.75)]">
              Tiada suara automatik atau bacaan AI · 100% Luar Talian
            </p>
          </div>

          {/* Right: Cream 3D Instruction Panel Matching Visual Reference */}
          <div className="lg:col-span-7">
            <div className="panel-cream-3d rounded-[2rem] p-5 sm:p-7">
              <h2 className="text-center text-2xl sm:text-3xl font-black text-[#DC2626] tracking-tight">
                PENTING! Sebelum Bermain
              </h2>

              <ol className="mt-4 space-y-3">
                {PARENT_RULES.map((rule) => (
                  <li
                    key={rule.num}
                    className="flex items-start gap-3.5 bg-white rounded-2xl border-2 border-[#EDE9FE] px-4 py-3 shadow-sm"
                  >
                    <span
                      className={`w-9 h-9 rounded-full bg-gradient-to-b ${rule.bg} border-2 border-white shadow-md text-white font-black text-lg flex items-center justify-center shrink-0 tabular-nums`}
                    >
                      {rule.num}
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-[#1E1B4B] leading-snug pt-0.5">
                      {rule.text}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Prominent Pink-Red Heart Warning Banner */}
              <div className="mt-5 rounded-full bg-gradient-to-b from-[#FB7185] via-[#E11D48] to-[#BE123C] border-3 border-white shadow-[0_5px_0_#881337] px-5 py-3.5 flex items-center gap-3.5 text-white">
                <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <Heart className="w-6 h-6 text-[#E11D48] fill-[#E11D48]" aria-hidden="true" />
                </span>
                <p className="text-sm sm:text-base font-black leading-snug tracking-wide">
                  IBU BAPA, SILA BACAKAN SEMUA SOALAN DAN ARAHAN KEPADA ANAK.
                </p>
              </div>

              {/* Continue to Main Menu Button */}
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={onContinueToMenu}
                  className="btn-game-green w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full text-xl sm:text-2xl font-black cursor-pointer"
                >
                  <span>Saya Faham, Teruskan</span>
                  <ArrowRight className="w-6 h-6 stroke-[3]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </FantasyGardenShell>
  );
};
