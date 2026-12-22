# Panduan Pembinaan Android APK 100% Luar Talian — Misi Memori Bijak (MindaNova)

Projek ini kini lengkap dengan sistem **PWA**, projek natif **Capacitor Android (`android/`)**, dan **GitHub Actions workflow** (`.github/workflows/build-android-apk.yml`) untuk menjana fail **Android APK** secara automatik.

## Versi Teknologi Serasi
- **React**: `19.0.1`
- **Vite**: `8.x` + `vite-plugin-pwa` `2.0.0`
- **Node.js**: `22.x` LTS
- **Capacitor Core / CLI / Android**: `7.6.x` (`^7.4.0`)
- **Gradle Wrapper**: `8.11.1` + Android Gradle Plugin `8.7.2`
- **Java JDK**: `21` (Eclipse Temurin)
- **Android SDK**: `compileSdk 35`, `targetSdk 35`, `minSdk 23`

---

## Cara 1: Bina APK Automatik Melalui GitHub Actions (Disyorkan)
1. Tolak (*push*) kod projek ke cabang `main` atau `master` di GitHub (atau buka tab **Actions → Build Android APK (Misi Memori Bijak) → Run workflow**).
2. Workflow akan menjalankan:
   - `npm run lint` (semakan TypeScript)
   - `npm run build` (binaan produksi PWA)
   - `npm run audit:offline` (pengesahan sifar URL luaran & precache)
   - `npm run android:sync` (`npx cap sync android` + pembersihan aset dev)
   - `./gradlew assembleDebug` (menggunakan Java 21 + Android SDK 35)
3. Selepas selesai, muat turun fail **`misi-memori-bijak-debug.apk`** daripada bahagian **Artifacts** (`misi-memori-bijak-android-apk`).

---

## Cara 2: Bina APK Secara Lokal (Komputer Dengan Android Studio / JDK 21)
1. Pasang dependencies dan bina aset web + sync Android:
   ```bash
   npm install
   npm run build:android
   ```
2. Jana Debug APK menggunakan Gradle:
   ```bash
   cd android
   chmod +x gradlew
   ./gradlew assembleDebug
   ```
   Fail APK akan dijana di:
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```
3. Untuk Release APK bertandatangan, buka folder `android/` dalam Android Studio → **Build → Generate Signed Bundle / APK → APK**.

---

## Senarai Semak Ujian Peranti Android (Mod Pesawat)
1. Pasang fail APK pada telefon atau tablet Android.
2. Matikan Wi-Fi, matikan data mudah alih, dan aktifkan **Mod Pesawat**.
3. Buka **Misi Memori Bijak** dan uji semua 6 modul, ilustrasi 3D, muzik latar, kesan bunyi butang, dan simpanan bintang (IndexedDB + LocalStorage).
4. Tutup aplikasi sepenuhnya dan buka semula dalam Mod Pesawat untuk memastikan rekod prestasi kekal tersimpan.
