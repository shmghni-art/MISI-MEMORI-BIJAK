#!/usr/bin/env node
/**
 * Syncs Vite's production build (`dist/`) into the Android Capacitor project
 * and removes unused dev/reference mirrors inside `android/app/src/main/assets/public/`
 * so the resulting APK remains minimal (~9.6 MB web assets) and 100% offline.
 */
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const androidPublicDir = path.join(
  root,
  'android',
  'app',
  'src',
  'main',
  'assets',
  'public',
);

execSync('npx cap sync android', {stdio: 'inherit'});

// Remove dev-only reference collage & unbundled src mirror from Android APK assets
// (keeps `dist/` untouched for web/AI Studio preview)
const pruneTargets = [
  path.join(androidPublicDir, 'assets', 'aistudio'),
  path.join(androidPublicDir, 'src'),
];

for (const target of pruneTargets) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, {recursive: true, force: true});
    console.log(`Pruned unused APK asset mirror: ${path.relative(root, target)}`);
  }
}

// Verify critical bundled assets exist in Android assets/public
const indexHtml = path.join(androidPublicDir, 'index.html');
const assetsDir = path.join(androidPublicDir, 'assets');
if (!fs.existsSync(indexHtml) || !fs.existsSync(assetsDir)) {
  console.error('FAIL: Android web assets missing after cap sync.');
  process.exit(1);
}

const jpgCount = fs
  .readdirSync(assetsDir)
  .filter((f) => f.toLowerCase().endsWith('.jpg')).length;

console.log(
  `Android assets verified: index.html present, ${jpgCount} bundled 3D illustrations synced.`,
);
