import {Capacitor} from '@capacitor/core';
import React, {useEffect, useRef, useState} from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  HardDrive,
  Info,
  Maximize2,
  Minimize2,
  Music,
  RotateCcw,
  Upload,
  User,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import type {MusicVolume, StoredProgress, TimerPreset} from '../types/game';
import {
  exportProgressBackupJson,
  getOfflineDiagnostics,
  parseProgressBackupJson,
  type OfflineDiagnostics,
} from '../utils/storage';
import {
  FantasyGardenShell,
  GameRibbonHeader,
  Menu3DIcon,
} from './GameChrome';
import {PWAInstallButton} from './PWAControls';

interface SettingsScreenProps {
  progress: StoredProgress;
  onUpdateChildName: (name: string) => void;
  onChangeTimerPreset: (preset: TimerPreset) => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onChangeMusicVolume: (vol: MusicVolume) => void;
  onResetProgress: () => void;
  onRestoreProgress: (restored: StoredProgress) => void;
  onBackToMenu: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  progress,
  onUpdateChildName,
  onChangeTimerPreset,
  onToggleSound,
  onToggleMusic,
  onChangeMusicVolume,
  onResetProgress,
  onRestoreProgress,
  onBackToMenu,
}) => {
  const [nameInput, setNameInput] = useState(progress.childName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNote, setFullscreenNote] = useState<string | null>(null);
  const [diagnostics, setDiagnostics] = useState<OfflineDiagnostics | null>(
    null,
  );
  const isNativeApk = Capacitor.isNativePlatform();
  const [backupNotice, setBackupNotice] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [manualBackupText, setManualBackupText] = useState<string | null>(null);
  const [showRestoreTextBox, setShowRestoreTextBox] = useState(false);
  const [restoreTextInput, setRestoreTextInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;
    getOfflineDiagnostics().then((info) => {
      if (active) setDiagnostics(info);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const syncFs = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFs);
    syncFs();
    return () => document.removeEventListener('fullscreenchange', syncFs);
  }, []);

  const handleToggleFullscreen = async () => {
    setFullscreenNote(null);
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        } else {
          setFullscreenNote(
            'Pelayar ini tidak menyokong mod skrin penuh automatik.',
          );
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      setFullscreenNote(
        'Mod skrin penuh disekat oleh pelayar atau tetingkap semasa.',
      );
    }
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateChildName(nameInput.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleExportBackup = async () => {
    try {
      const json = exportProgressBackupJson(progress);

      // Inside Android WebView APK, blob <a download> is silently ignored by Android WebView.
      // Use clipboard copy + selectable local backup code box so export works 100% reliably on phones.
      if (isNativeApk) {
        setManualBackupText(json);
        let copied = false;
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(json);
            copied = true;
          }
        } catch {
          copied = false;
        }
        setBackupNotice({
          kind: 'ok',
          text: copied
            ? 'Kod sandaran telah disalin ke papan keratan! Ibu bapa boleh tampal dan simpan di aplikasi Nota peranti.'
            : 'Kod sandaran sedia di bawah. Tekan kotak teks untuk menyalin dan simpan di aplikasi Nota peranti.',
        });
        return;
      }

      const blob = new Blob([json], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `sandaran-misi-memori-bijak-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setBackupNotice({
        kind: 'ok',
        text: 'Fail sandaran rekod berjaya dimuat turun ke peranti ini (100% lokal).',
      });
    } catch {
      setBackupNotice({
        kind: 'err',
        text: 'Gagal mengeksport sandaran pada peranti ini.',
      });
    }
  };

  const handleRestoreFromText = () => {
    const parsed = parseProgressBackupJson(restoreTextInput.trim());
    if (!parsed) {
      setBackupNotice({
        kind: 'err',
        text: 'Kod sandaran tidak sah. Sila tampal teks sandaran lengkap daripada Misi Memori Bijak.',
      });
      return;
    }
    onRestoreProgress(parsed);
    setNameInput(parsed.childName);
    setRestoreTextInput('');
    setShowRestoreTextBox(false);
    setBackupNotice({
      kind: 'ok',
      text: 'Rekod permainan berjaya dipulihkan ke peranti ini!',
    });
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseProgressBackupJson(text);
      if (!parsed) {
        setBackupNotice({
          kind: 'err',
          text: 'Fail sandaran tidak sah. Sila pilih fail .json daripada Misi Memori Bijak.',
        });
        return;
      }
      onRestoreProgress(parsed);
      setNameInput(parsed.childName);
      setBackupNotice({
        kind: 'ok',
        text: 'Rekod permainan berjaya dipulihkan ke peranti ini!',
      });
    };
    reader.onerror = () => {
      setBackupNotice({
        kind: 'err',
        text: 'Gagal membaca fail sandaran yang dipilih.',
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const formatSizeMb = (bytes: number | null | undefined) => {
    if (typeof bytes !== 'number' || bytes <= 0) return '~11.8 MB';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <FantasyGardenShell variant="garden">
      <GameRibbonHeader
        title="Tetapan"
        icon={<Menu3DIcon kind="gear" className="w-8 h-8 sm:w-10 sm:h-10" />}
        leftAction="back"
        onLeftClick={onBackToMenu}
        leftLabel="Kembali ke Menu Utama"
        soundEnabled={progress.settings.soundEnabled}
        musicEnabled={progress.settings.musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5 animate-gentle-pop">
        {/* Audio & Display Controls */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-7 space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-[#3B0764]">
            Bunyi, Muzik &amp; Paparan
          </h2>

          {/* Muzik Latar */}
          <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-2xl bg-[#FEF08A] border-2 border-[#FACC15] flex items-center justify-center shrink-0">
                <Music className="w-6 h-6 text-[#B45309]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base sm:text-lg font-black text-[#1E1B4B]">
                  Muzik Latar
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#6B7280]">
                  Melodi kotak mainan ceria dijana 100% luar talian
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleMusic}
                className={`px-5 py-2.5 rounded-full text-sm font-black cursor-pointer ${
                  progress.settings.musicEnabled ? 'btn-game-green' : 'btn-game-soft'
                }`}
              >
                {progress.settings.musicEnabled ? 'Hidup' : 'Mati'}
              </button>

              {progress.settings.musicEnabled && (
                <div className="inline-flex rounded-full bg-[#F3E8FF] p-1 border-2 border-[#DDD6FE]">
                  {(['perlahan', 'sederhana'] as MusicVolume[]).map((vol) => {
                    const active = progress.settings.musicVolume === vol;
                    return (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => onChangeMusicVolume(vol)}
                        className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black capitalize cursor-pointer ${
                          active
                            ? 'bg-[#7C3AED] text-white shadow-xs'
                            : 'text-[#5B21B6]'
                        }`}
                      >
                        {vol}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Kesan Bunyi */}
          <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-2xl bg-[#E0F2FE] border-2 border-[#38BDF8] flex items-center justify-center shrink-0">
                {progress.settings.soundEnabled ? (
                  <Volume2 className="w-6 h-6 text-[#0284C7]" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-6 h-6 text-[#64748B]" aria-hidden="true" />
                )}
              </span>
              <div>
                <p className="text-base sm:text-lg font-black text-[#1E1B4B]">
                  Kesan Bunyi Butang &amp; Ganjaran
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#6B7280]">
                  Bunyi klik lembut dan loceng kejayaan (tiada suara automatik)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              className={`px-6 py-2.5 rounded-full text-sm font-black cursor-pointer self-start sm:self-auto ${
                progress.settings.soundEnabled ? 'btn-game-blue' : 'btn-game-soft'
              }`}
            >
              {progress.settings.soundEnabled ? 'Hidup' : 'Mati'}
            </button>
          </div>

          {/* Mod Skrin Penuh (Pelayar Web / Desktop sahaja — APK Android sudah skrin penuh) */}
          {!isNativeApk && (
            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-[#F3E8FF] border-2 border-[#C084FC] flex items-center justify-center shrink-0">
                  {isFullscreen ? (
                    <Minimize2 className="w-6 h-6 text-[#7C3AED]" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-6 h-6 text-[#7C3AED]" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <p className="text-base sm:text-lg font-black text-[#1E1B4B]">
                    Mod Skrin Penuh
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#6B7280]">
                    Luaskan paparan supaya anak lebih fokus bermain
                  </p>
                  {fullscreenNote && (
                    <p className="mt-1 text-xs font-extrabold text-[#B45309]">
                      {fullscreenNote}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="btn-game-purple px-5 py-2.5 rounded-full text-sm font-black cursor-pointer self-start sm:self-auto"
              >
                {isFullscreen ? 'Keluar Skrin Penuh' : 'Aktifkan Skrin Penuh'}
              </button>
            </div>
          )}

          {/* Masa Mengingat */}
          <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-2xl bg-[#DCFCE7] border-2 border-[#4ADE80] flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-[#15803D]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base sm:text-lg font-black text-[#1E1B4B]">
                  Tempoh Masa Mengingat
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#6B7280]">
                  Sesuaikan kelajuan mengikut keselesaan anak
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {([
                {id: 'santai', label: 'Santai (+6s)'},
                {id: 'biasa', label: 'Biasa'},
                {id: 'pantas', label: 'Pantas (-3s)'},
              ] as {id: TimerPreset; label: string}[]).map((opt) => {
                const active = progress.settings.timerPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeTimerPreset(opt.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-black cursor-pointer ${
                      active ? 'btn-game-yellow' : 'btn-game-soft'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Child Name & Reset Records */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-7 space-y-5">
          {/* Nama Anak */}
          <form onSubmit={handleSaveName} className="space-y-2.5">
            <label
              htmlFor="child-name-settings"
              className="flex items-center gap-2 text-lg font-black text-[#3B0764]"
            >
              <User className="w-5 h-5" aria-hidden="true" />
              <span>Nama Anak (Disimpan Lokal Sahaja)</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="child-name-settings"
                type="text"
                maxLength={28}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Contoh: Adam atau Aina"
                className="flex-1 rounded-2xl bg-white border-3 border-[#DDD6FE] px-4 py-3 text-base font-extrabold text-[#1E1B4B] focus:outline-none focus:border-[#7C3AED]"
              />
              <button
                type="submit"
                className="btn-game-green px-7 py-3 rounded-2xl text-base font-black cursor-pointer"
              >
                Simpan Nama
              </button>
            </div>
            {savedNotice && (
              <p className="text-sm font-extrabold text-[#15803D]">
                Nama anak berjaya disimpan di peranti ini!
              </p>
            )}
          </form>

          {/* Tetapan Semula Rekod */}
          <div className="pt-4 border-t-2 border-[#EDE9FE]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-[#991B1B]">
                  Tetapan Semula Rekod Permainan
                </h3>
                <p className="text-sm font-bold text-[#6B7280]">
                  Padam semua bintang, peti ganjaran dan rekod prestasi pada peranti ini.
                </p>
              </div>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(true);
                    setResetDone(false);
                  }}
                  className="btn-game-pink inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-black cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Tetapkan Semula</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setNameInput('');
                      setConfirmReset(false);
                      setResetDone(true);
                    }}
                    className="btn-game-pink px-5 py-2 rounded-full text-sm font-black cursor-pointer"
                  >
                    Ya, Padam Semua
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="btn-game-soft px-5 py-2 rounded-full text-sm font-black cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
            {resetDone && (
              <p className="mt-2 text-sm font-extrabold text-[#15803D]">
                Semua rekod permainan telah ditetapkan semula.
              </p>
            )}
          </div>
        </section>

        {/* Simpanan Luar Talian & Sandaran Lokal */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-7 space-y-4">
          <div className="flex items-center gap-2.5">
            <HardDrive className="w-6 h-6 text-[#0284C7]" aria-hidden="true" />
            <h2 className="text-xl font-black text-[#3B0764]">
              Simpanan Luar Talian &amp; Sandaran Peranti
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-bold text-[#374151]">
            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-3.5">
              <span className="block text-xs font-black text-[#7C3AED] uppercase">
                Pangkalan Data Lokal
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[#1E1B4B] font-extrabold">
                <CheckCircle2
                  className="w-4 h-4 text-[#16A34A] shrink-0"
                  aria-hidden="true"
                />
                {diagnostics?.indexedDbReady
                  ? 'IndexedDB + LocalStorage'
                  : 'LocalStorage Aktif'}
              </span>
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-3.5">
              <span className="block text-xs font-black text-[#0284C7] uppercase">
                Cache Aset Luar Talian
              </span>
              <span className="mt-1 block text-[#1E1B4B] font-extrabold">
                {isNativeApk
                  ? 'Aset Terbina Dalam APK (100% Lokal)'
                  : diagnostics?.serviceWorkerReady
                    ? diagnostics.cachedAssetCount > 0
                      ? `${diagnostics.cachedAssetCount} fail disimpan lokal`
                      : 'Service Worker Sedia'
                    : 'Sedia selepas muat penuh'}
              </span>
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-3.5">
              <span className="block text-xs font-black text-[#15803D] uppercase">
                Anggaran Saiz Aplikasi
              </span>
              <span className="mt-1 block text-[#1E1B4B] font-extrabold">
                {formatSizeMb(diagnostics?.estimatedUsageBytes)} (Tiada Internet)
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0] p-4 space-y-3">
            <div>
              <p className="text-sm sm:text-base font-black text-[#1E1B4B]">
                Sandaran Rekod Pilihan (100% Fail Lokal)
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#475569]">
                Simpan salinan bintang dan rekod anak ke peranti anda atau
                pulihkan pada tablet/telefon lain tanpa memerlukan akaun awan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleExportBackup}
                className="btn-game-blue inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-black cursor-pointer"
              >
                {isNativeApk ? (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {isNativeApk
                    ? 'Salin Kod Sandaran'
                    : 'Eksport Sandaran (.json)'}
                </span>
              </button>
              {isNativeApk ? (
                <button
                  type="button"
                  onClick={() => setShowRestoreTextBox((v) => !v)}
                  className="btn-game-soft inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-black cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Pulihkan Kod Sandaran</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-game-soft inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-black cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Pulihkan Sandaran (.json)</span>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFileChange}
                className="hidden"
                aria-label="Pilih fail sandaran JSON"
              />
            </div>
            {manualBackupText && (
              <div className="space-y-1.5">
                <textarea
                  readOnly
                  rows={3}
                  value={manualBackupText}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full rounded-xl bg-white border-2 border-[#CBD5E1] p-2.5 text-xs font-mono text-[#1E293B]"
                  aria-label="Kod sandaran JSON"
                />
              </div>
            )}
            {showRestoreTextBox && (
              <div className="space-y-2">
                <textarea
                  rows={3}
                  value={restoreTextInput}
                  onChange={(e) => setRestoreTextInput(e.target.value)}
                  placeholder="Tampal kod sandaran JSON di sini..."
                  className="w-full rounded-xl bg-white border-2 border-[#C4B5FD] p-2.5 text-xs font-mono text-[#1E293B] focus:outline-none focus:border-[#7C3AED]"
                  aria-label="Tampal kod sandaran JSON"
                />
                <button
                  type="button"
                  onClick={handleRestoreFromText}
                  className="btn-game-green px-5 py-2 rounded-full text-xs sm:text-sm font-black cursor-pointer"
                >
                  Sahkan &amp; Pulihkan Rekod
                </button>
              </div>
            )}
            {backupNotice && (
              <p
                className={`text-xs sm:text-sm font-extrabold ${
                  backupNotice.kind === 'ok'
                    ? 'text-[#15803D]'
                    : 'text-[#B91C1C]'
                }`}
              >
                {backupNotice.text}
              </p>
            )}
          </div>
        </section>

        {/* Maklumat Permainan */}
        <section className="panel-cream-3d rounded-[2rem] p-5 sm:p-7">
          <div className="flex items-center gap-2.5 mb-3">
            <Info className="w-6 h-6 text-[#7C3AED]" aria-hidden="true" />
            <h2 className="text-xl font-black text-[#3B0764]">
              Maklumat Permainan
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm sm:text-base font-bold text-[#374151]">
            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-3.5">
              <span className="block text-xs font-black text-[#7C3AED] uppercase">
                Nama &amp; Sasaran
              </span>
              <span className="text-[#1E1B4B] font-extrabold">
                Misi Memori Bijak · Kanak-Kanak 6 Tahun
              </span>
            </div>
            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-3.5">
              <span className="block text-xs font-black text-[#7C3AED] uppercase">
                Jenama
              </span>
              <span className="text-[#1E1B4B] font-extrabold">MindaNova</span>
            </div>
            <div className="rounded-2xl bg-white border-2 border-[#EDE9FE] p-3.5 flex items-center gap-2.5">
              <WifiOff
                className="w-5 h-5 text-[#15803D] shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="block text-xs font-black text-[#15803D] uppercase">
                  Mod Operasi
                </span>
                <span className="text-[#1E1B4B] font-extrabold">
                  100% Luar Talian · Tiada Suara AI
                </span>
              </div>
            </div>
          </div>
          <p className="mt-4 rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] px-4 py-3 text-xs sm:text-sm font-semibold text-[#4B5563] leading-relaxed">
            © MindaNova. Permainan ini dilindungi hak cipta. Dilarang mengedar,
            menyalin, mengubah suai atau menjual tanpa kebenaran bertulis
            daripada pemilik hak cipta.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <PWAInstallButton />
          </div>
        </section>
      </main>
    </FantasyGardenShell>
  );
};
