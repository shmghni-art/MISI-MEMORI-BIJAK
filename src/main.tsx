import {Capacitor} from '@capacitor/core';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register offline Service Worker on Web/PWA browsers only.
// Inside the Capacitor Android APK, all assets are already bundled locally inside
// the APK — skipping SW registration prevents 2x storage duplication and stale cache on APK upgrades.
if (!Capacitor.isNativePlatform()) {
  registerSW({immediate: true});
} else if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => {
      regs.forEach((reg) => {
        reg.unregister().catch(() => {});
      });
    })
    .catch(() => {});
}

createRoot(document.getElementById('root')!).render(<App />);
