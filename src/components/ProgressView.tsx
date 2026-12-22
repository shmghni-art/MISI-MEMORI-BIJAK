import React from 'react';
import {CheckCircle2, Map, Play, Star, XCircle} from 'lucide-react';
import mascotTrophyDuoImg from '../assets/images/mascot_trophy_duo_1796379371986.jpg';
import {getModuleMeta, MODULES_META} from '../data/modulesData';
import type {ModuleId, StoredProgress} from '../types/game';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Menu3DIcon,
  Module3DBadgeIcon,
} from './GameChrome';

interface ProgressViewProps {
  progress: StoredProgress;
  onSelectModule: (moduleId: ModuleId) => void;
  onOpenMap: () => void;
  onBackToMenu: () => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  onSelectModule,
  onOpenMap,
  onBackToMenu,
  onToggleSound,
  onToggleMusic,
}) => {
  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Rekod Prestasi"
        icon={<Menu3DIcon kind="chart" className="w-8 h-8 sm:w-10 sm:h-10" />}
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

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6 animate-gentle-pop">
        {/* Two-Panel Performance Layout Matching Bottom-Right Visual Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT PANEL: Jumlah Keseluruhan + 3D Trophy */}
          <section className="lg:col-span-5 panel-cream-3d rounded-[2rem] p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-b from-[#FFFDF2] to-[#FEF9C3]/40">
            <div>
              <h2 className="text-center text-2xl sm:text-3xl font-black text-[#3B1D06] pb-3 border-b-2 border-[#FDE68A]">
                Jumlah Keseluruhan
              </h2>

              {progress.childName && (
                <p className="mt-2 text-center text-sm sm:text-base font-extrabold text-[#6D28D9]">
                  Rekod Kemajuan {progress.childName}
                </p>
              )}

              <div className="mt-4 space-y-3">
                {/* Aktiviti Dimainkan */}
                <div className="rounded-2xl bg-white border-2 border-[#FDE68A] px-4 py-3 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#FEF08A] border-2 border-[#FACC15] flex items-center justify-center shrink-0">
                      <Star className="w-6 h-6 text-[#CA8A04] fill-[#FACC15]" aria-hidden="true" />
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-[#1E1B4B]">
                      Aktiviti Dimainkan
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-[#4C1D95] tabular-nums">
                    {progress.totalSessions}
                  </span>
                </div>

                {/* Jawapan Betul */}
                <div className="rounded-2xl bg-white border-2 border-[#BBF7D0] px-4 py-3 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#DCFCE7] border-2 border-[#4ADE80] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-[#16A34A]" aria-hidden="true" />
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-[#1E1B4B]">
                      Jawapan Betul
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-[#15803D] tabular-nums">
                    {progress.totalCorrectAnswers}
                  </span>
                </div>

                {/* Jawapan Salah */}
                <div className="rounded-2xl bg-white border-2 border-[#FECACA] px-4 py-3 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#FEE2E2] border-2 border-[#F87171] flex items-center justify-center shrink-0">
                      <XCircle className="w-6 h-6 text-[#DC2626]" aria-hidden="true" />
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-[#1E1B4B]">
                      Cuba Semula
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-[#DC2626] tabular-nums">
                    {progress.totalWrongAnswers}
                  </span>
                </div>

                {/* Jumlah Bintang */}
                <div className="rounded-2xl bg-gradient-to-b from-[#FEF9C3] to-[#FDE047] border-2 border-[#EAB308] px-4 py-3 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-white border-2 border-[#EAB308] flex items-center justify-center shrink-0">
                      <Star className="w-6 h-6 text-[#D97706] fill-[#F59E0B]" aria-hidden="true" />
                    </span>
                    <span className="text-base sm:text-lg font-black text-[#3B1D06]">
                      Jumlah Bintang
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-[#B45309] tabular-nums">
                    {progress.totalStars} / 54
                  </span>
                </div>
              </div>
            </div>

            {/* 3D Golden Trophy & Mascots */}
            <div className="mt-5 rounded-3xl overflow-hidden border-3 border-[#FACC15] shadow-md">
              <img
                src={mascotTrophyDuoImg}
                alt="Trofi emas 3D dan dua watak utama"
                className="w-full aspect-[16/10] object-cover block"
              />
            </div>
          </section>

          {/* RIGHT PANEL: Pencapaian Mengikut Modul */}
          <section className="lg:col-span-7 panel-cream-3d rounded-[2rem] p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#EDE9FE]">
                <h2 className="text-2xl sm:text-3xl font-black text-[#3B0764]">
                  Pencapaian Mengikut Modul
                </h2>
                <button
                  type="button"
                  onClick={onOpenMap}
                  className="btn-game-purple inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-black cursor-pointer"
                >
                  <Map className="w-4 h-4" aria-hidden="true" />
                  <span>Peta Taman</span>
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {MODULES_META.map((mod) => {
                  const mp = progress.modules[mod.id];
                  const modStars =
                    (mp?.starsByLevel[1] || 0) +
                    (mp?.starsByLevel[2] || 0) +
                    (mp?.starsByLevel[3] || 0);
                  const pct = Math.round((modStars / 9) * 100);

                  return (
                    <div
                      key={mod.id}
                      className="rounded-2xl bg-white border-2 border-[#EDE9FE] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <Module3DBadgeIcon
                          moduleId={mod.id}
                          className="w-12 h-12 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-base sm:text-lg font-black text-[#1E1B4B] truncate">
                              {mod.shortTitle}
                            </p>
                            <span className="inline-flex items-center gap-1 text-sm sm:text-base font-black text-[#B45309] tabular-nums shrink-0">
                              <Star
                                className="w-5 h-5 text-[#D97706] fill-[#FACC15]"
                                aria-hidden="true"
                              />
                              {modStars} / 9
                            </span>
                          </div>

                          {/* Level Completion Indicators + Progress Bar */}
                          <div className="mt-1.5 flex items-center gap-2">
                            <div className="flex-1 h-2.5 rounded-full bg-[#F3E8FF] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#22C55E] transition-all duration-300"
                                style={{width: `${pct}%`}}
                              />
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {([1, 2, 3] as const).map((lvl) => {
                                const done = (mp?.starsByLevel[lvl] || 0) > 0;
                                return (
                                  <span
                                    key={lvl}
                                    className={`px-2 py-0.5 rounded-full text-[11px] font-black tabular-nums ${
                                      done
                                        ? 'bg-[#DCFCE7] text-[#15803D]'
                                        : 'bg-[#F3F4F6] text-[#9CA3AF]'
                                    }`}
                                  >
                                    T{lvl}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className="btn-game-yellow inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-black cursor-pointer shrink-0"
                      >
                        <Play className="w-4 h-4 fill-[#3B1D06]" aria-hidden="true" />
                        <span>Main</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Recent Activity History */}
        {progress.recentSessions.length > 0 && (
          <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-7">
            <h2 className="text-xl sm:text-2xl font-black text-[#3B0764] mb-4">
              Aktiviti Terkini Disimpan di Peranti Ini
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {progress.recentSessions.slice(0, 6).map((session) => {
                const meta = getModuleMeta(session.moduleId);
                return (
                  <div
                    key={session.id}
                    className="rounded-2xl bg-white border-2 border-[#EDE9FE] px-4 py-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-black text-[#1E1B4B] truncate">
                        {meta.shortTitle}
                      </p>
                      <p className="text-xs font-bold text-[#6B7280] tabular-nums">
                        Tahap {session.level} · Betul {session.score}/{session.total}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= session.stars
                              ? 'text-[#D97706] fill-[#FACC15]'
                              : 'text-[#E5E7EB]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </FantasyGardenShell>
  );
};
