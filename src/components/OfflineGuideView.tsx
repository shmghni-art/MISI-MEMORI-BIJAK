import React from 'react';
import {
  CheckCircle2,
  Heart,
  HelpCircle,
  Lightbulb,
  Play,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import familyTabletImg from '../assets/images/family_tablet_play_1796379336570.jpg';
import {MODULES_META} from '../data/modulesData';
import type {ModuleId} from '../types/game';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Menu3DIcon,
  Module3DBadgeIcon,
} from './GameChrome';

interface OfflineGuideViewProps {
  soundEnabled: boolean;
  musicEnabled: boolean;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onBackToMenu: () => void;
  onStartModules: () => void;
  onSelectModule: (moduleId: ModuleId) => void;
}

const COACHING_TIPS = [
  {
    title: 'Beri Petunjuk, Bukan Jawapan Terus',
    desc: 'Jika anak ragu-ragu, bantu dengan soalan kecil seperti "Cuba ingat warna apa yang duduk di sebelah kiri tadi?" supaya otak anak aktif mengingat sendiri.',
  },
  {
    title: 'Bacakan dengan Intonasi Ceria',
    desc: 'Permainan ini sengaja direka tanpa suara AI supaya interaksi mesra antara suara ibu bapa dan anak dapat merangsang tumpuan dan ikatan emosi.',
  },
  {
    title: 'Raikan Usaha Setiap Percubaan',
    desc: 'Apabila skrin "Cuba Lagi!" muncul, beri senyuman dan katakan "Bagus adik cuba! Jom tengok pilihan lain pula." Kesilapan adalah sebahagian daripada latihan memori.',
  },
  {
    title: 'Main 10–15 Minit Sehari',
    desc: 'Sesi singkat tetapi kerap lebih berkesan untuk kanak-kanak berumur 6 tahun berbanding sesi yang terlalu lama.',
  },
];

export const OfflineGuideView: React.FC<OfflineGuideViewProps> = ({
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
  onBackToMenu,
  onStartModules,
  onSelectModule,
}) => {
  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Panduan Ibu Bapa"
        icon={<Menu3DIcon kind="book" className="w-8 h-8 sm:w-10 sm:h-10" />}
        leftAction="back"
        onLeftClick={onBackToMenu}
        leftLabel="Kembali ke Menu Utama"
        soundEnabled={soundEnabled}
        musicEnabled={musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6 animate-gentle-pop">
        {/* Hero Parent-Child Guide Panel */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-lg">
              <img
                src={familyTabletImg}
                alt="Ibu bapa membimbing anak bermain Misi Memori Bijak bersama"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F3] border-2 border-[#F472B6] px-4 py-1 text-sm font-black text-[#9D174D]">
              <Heart className="w-4 h-4 fill-[#EC4899] text-[#EC4899]" aria-hidden="true" />
              <span>Peranan Utama Ibu, Ayah &amp; Penjaga</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-[#1E1B4B] leading-tight">
              Cara Membimbing Anak Berumur 6 Tahun Bermain Dengan Berkesan
            </h2>

            <p className="text-base sm:text-lg font-bold text-[#374151] leading-relaxed">
              <strong>Misi Memori Bijak</strong> dibina khas sebagai ruang
              pembelajaran bersama antara ibu bapa dan anak. Ibu bapa membacakan
              arahan, cerita dan soalan, manakala anak melihat, mendengar,
              mengingat dan menyentuh jawapan di skrin.
            </p>

            <div className="rounded-2xl bg-gradient-to-b from-[#FEF08A] to-[#FDE047] border-2 border-[#EAB308] p-4 font-black text-[#713F12] text-sm sm:text-base">
              IBU BAPA, SILA BACAKAN SEMUA SOALAN DAN ARAHAN KEPADA ANAK.
            </div>
          </div>
        </section>

        {/* Coaching Without Giving Direct Answers */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-8">
          <div className="flex items-center gap-2.5 mb-4">
            <Lightbulb className="w-7 h-7 text-[#D97706] shrink-0" aria-hidden="true" />
            <h2 className="text-2xl font-black text-[#3B0764]">
              Cara Membantu Anak Tanpa Memberi Jawapan Terus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COACHING_TIPS.map((tip, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-4 sm:p-5 flex items-start gap-3.5"
              >
                <span className="w-9 h-9 rounded-full bg-[#7C3AED] text-white font-black text-base flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-[#1E1B4B]">
                    {tip.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-[#4B5563] leading-relaxed">
                    {tip.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Objectives & Guide for All 6 Modules */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-8">
          <div className="flex items-center gap-2.5 mb-5">
            <HelpCircle className="w-7 h-7 text-[#7C3AED] shrink-0" aria-hidden="true" />
            <h2 className="text-2xl font-black text-[#3B0764]">
              Objektif &amp; Cara Bermain Setiap 6 Modul
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MODULES_META.map((mod) => (
              <div
                key={mod.id}
                className="rounded-3xl bg-white border-2 border-[#DDD6FE] p-5 flex flex-col justify-between gap-3 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <Module3DBadgeIcon moduleId={mod.id} className="w-12 h-12 shrink-0" />
                    <div>
                      <h3 className="text-lg font-black text-[#1E1B4B]">
                        {mod.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-extrabold text-[#6D28D9]">
                        Objektif: {mod.goal}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[#374151] list-disc list-inside">
                    {mod.parentGuideSteps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ul>
                  <p className="mt-2.5 text-xs sm:text-sm font-extrabold text-[#15803D]">
                    Tip: {mod.parentTip}
                  </p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className="btn-game-yellow inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-black cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-[#3B1D06]" aria-hidden="true" />
                    <span>Cuba Modul Ini</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 100% Offline Guarantee & Installation Info */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-8">
          <div className="flex items-center gap-2.5 mb-3">
            <WifiOff className="w-7 h-7 text-[#0284C7] shrink-0" aria-hidden="true" />
            <h2 className="text-2xl font-black text-[#0C4A6E]">
              Jaminan 100% Luar Talian (Offline)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base font-bold text-[#1E1B4B]">
            <div className="rounded-2xl bg-[#F0F9FF] border-2 border-[#BAE6FD] p-4 space-y-2">
              <p className="flex items-center gap-2 text-[#0369A1] font-black">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Sedia Dimainkan Tanpa Internet</span>
              </p>
              <p className="font-semibold text-[#334155]">
                Selepas aplikasi dibuka sekali untuk pemasangan awal dan
                penyimpanan cache oleh Service Worker, semua 6 modul, ilustrasi
                3D, cerita, soalan, muzik latar dan kesan bunyi berfungsi 100%
                walaupun Wi-Fi dan data mudah alih dimatikan.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F0FDF4] border-2 border-[#BBF7D0] p-4 space-y-2">
              <p className="flex items-center gap-2 text-[#15803D] font-black">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Privasi Selamat &amp; Tiada Akaun</span>
              </p>
              <p className="font-semibold text-[#334155]">
                Tiada pendaftaran, tiada iklan, tiada sambungan ke pelayan awan
                dan tiada bacaan suara automatik. Semua rekod bintang disimpan
                secara lokal pada peranti anda sahaja.
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onStartModules}
              className="btn-game-green inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-lg sm:text-xl font-black cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" aria-hidden="true" />
              <span>Mula Pilih Modul Sekarang</span>
            </button>
          </div>
        </section>
      </main>
    </FantasyGardenShell>
  );
};
