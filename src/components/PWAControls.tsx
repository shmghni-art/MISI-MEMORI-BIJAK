import {Capacitor} from '@capacitor/core';
import React, {useState} from 'react';
import {Download, Share2, Smartphone, WifiOff, X} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`btn-game-purple inline-flex items-center justify-center gap-2 rounded-full font-black cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-base'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Pasang Aplikasi (Luar Talian)</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuideModal(true)}
        className={`btn-game-purple inline-flex items-center justify-center gap-2 rounded-full font-black cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-base'
        }`}
      >
        {isIOS ? (
          <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
        <span>
          {isIOS ? 'Pasang di iPhone / iPad' : 'Cara Pasang Luar Talian'}
        </span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="panel-cream-3d w-full max-w-md rounded-[2rem] p-6">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="pwa-install-title"
                className="text-xl font-black text-[#3B0764]"
              >
                {isIOS
                  ? 'Pasang di iPhone atau iPad'
                  : 'Pasang Untuk Main Tanpa Internet'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Tutup panduan"
                className="p-2 rounded-full bg-[#F3E8FF] text-[#5B21B6] hover:bg-[#EDE9FE] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <>
                <p className="mt-3 text-sm sm:text-base font-bold text-[#4B5563] leading-relaxed">
                  Untuk bermain 100% luar talian pada iPhone atau iPad:
                </p>
                <ol className="mt-4 space-y-2.5 text-sm sm:text-base font-bold text-[#1E1B4B] list-decimal list-inside">
                  <li>
                    Tekan butang <strong>Kongsi (Share)</strong> di bahagian
                    bawah pelayar Safari.
                  </li>
                  <li>
                    Tatal ke bawah dan pilih{' '}
                    <strong>Tambah ke Skrin Utama (Add to Home Screen)</strong>.
                  </li>
                  <li>
                    Tekan <strong>Tambah</strong>. Selepas dipasang, permainan
                    boleh dibuka terus dalam mod pesawat.
                  </li>
                </ol>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm sm:text-base font-bold text-[#4B5563] leading-relaxed">
                  Semua aset permainan disimpan secara automatik ke peranti anda
                  oleh Service Worker:
                </p>
                <ol className="mt-4 space-y-2.5 text-sm sm:text-base font-bold text-[#1E1B4B] list-decimal list-inside">
                  <li>
                    Pada telefon <strong>Android (Chrome)</strong>: tekan menu{' '}
                    <strong>⋮</strong> di penjuru atas dan pilih{' '}
                    <strong>Pasang aplikasi / Tambah ke skrin utama</strong>.
                  </li>
                  <li>
                    Pada <strong>Komputer (Chrome / Edge)</strong>: klik ikon{' '}
                    <strong>Pasang</strong> pada bar alamat di sebelah kanan.
                  </li>
                  <li>
                    Selepas pemasangan selesai, matikan Wi-Fi atau aktifkan mod
                    pesawat — permainan kekal berfungsi 100%.
                  </li>
                </ol>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="btn-game-green mt-6 w-full py-3 rounded-full text-base font-black cursor-pointer"
            >
              Faham, Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline || Capacitor.isNativePlatform()) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-40 flex items-center gap-2.5 rounded-full bg-[#3B0764] px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-lg border-2 border-white/80"
    >
      <WifiOff className="w-4 h-4 text-[#FDE047] shrink-0" aria-hidden="true" />
      <span>Mod Luar Talian Aktif — 100% Sedia Tanpa Internet</span>
    </div>
  );
};
