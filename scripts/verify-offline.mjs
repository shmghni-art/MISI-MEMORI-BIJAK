#!/usr/bin/env node
/**
 * Automated Zero-Internet, PWA, Capacitor & Android Readiness Audit for Misi Memori Bijak.
 * Verifies:
 * 1. Application source (`src/`, `index.html`) has ZERO network/AI/TTS calls or remote URLs.
 * 2. Production `dist/` bundles (`index.html`, `manifest.webmanifest`, `sw.js`, app JS/CSS)
 *    have ZERO external runtime URLs and 100% precache coverage.
 * 3. Capacitor config, native `android/` Gradle project, zero-INTERNET `AndroidManifest.xml`,
 *    launcher mipmap icons, and GitHub Actions APK workflow are complete.
 */
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('FAIL: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

// Allowed non-network XML namespaces & framework/CSS license metadata comments
const ALLOWED_URL_PATTERNS = [
  /^https?:\/\/www\.w3\.org\//i,
  /^https?:\/\/reactjs\.org\//i,
  /^https?:\/\/react\.dev\//i,
  /^https?:\/\/fb\.me\//i,
  /^https?:\/\/github\.com\/facebook\/react/i,
  /^https?:\/\/localhost\b/i,
  /^https:\/\/tailwindcss\.com\/?$/i,
  /^https:\/\/bit\.ly\/wb-precache$/i,
];

function walkFiles(baseDir, currentDir = baseDir, ignorePrefixes = []) {
  const results = [];
  for (const entry of fs.readdirSync(currentDir, {withFileTypes: true})) {
    const full = path.join(currentDir, entry.name);
    const rel = path.relative(baseDir, full).replace(/\\/g, '/');
    if (
      ignorePrefixes.some((prefix) => rel === prefix || rel.startsWith(`${prefix}/`))
    ) {
      continue;
    }
    if (entry.isDirectory()) {
      results.push(...walkFiles(baseDir, full, ignorePrefixes));
    } else {
      results.push({full, rel, size: fs.statSync(full).size});
    }
  }
  return results;
}

// 1. Audit application source code (`src/` + `index.html`) for forbidden runtime APIs or remote URLs
const srcFiles = [
  ...walkFiles(srcDir).filter((f) => /\.(ts|tsx|js|jsx|css)$/i.test(f.rel)),
  {
    full: path.join(rootDir, 'index.html'),
    rel: 'index.html',
    size: fs.statSync(path.join(rootDir, 'index.html')).size,
  },
];

const forbiddenSrcCalls = [];
const srcExternalUrls = [];

for (const file of srcFiles) {
  const content = fs.readFileSync(file.full, 'utf8');
  const forbiddenPatterns = [
    {name: 'fetch()', re: /\bfetch\s*\(/},
    {name: 'XMLHttpRequest', re: /\bXMLHttpRequest\b/},
    {name: 'WebSocket', re: /\bWebSocket\b/},
    {name: 'speechSynthesis', re: /\bspeechSynthesis\b/},
    {name: '@google/genai', re: /@google\/genai|\bGoogleGenAI\b/},
    {name: 'Google Fonts / CDN', re: /fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com|cdn\.jsdelivr\.net/i},
  ];
  for (const pat of forbiddenPatterns) {
    if (pat.re.test(content)) {
      forbiddenSrcCalls.push({file: file.rel, match: pat.name});
    }
  }
  const urlMatches = content.match(/https?:\/\/[^\s"'`)<>\\]+/g) || [];
  for (const url of urlMatches) {
    if (!ALLOWED_URL_PATTERNS.some((re) => re.test(url))) {
      srcExternalUrls.push({file: file.rel, url});
    }
  }
}

// 2. Collect active production bundle files (excluding dev reference & unbundled src mirrors)
const activeFiles = walkFiles(distDir, distDir, ['assets/aistudio', 'src']);
const totalActiveBytes = activeFiles.reduce((sum, f) => sum + f.size, 0);

// Scan compiled app bundles for quoted runtime URLs (excludes license/JSDoc comments)
const textExts = new Set(['.html', '.css', '.js', '.mjs', '.json', '.webmanifest']);
const distExternalUrls = [];

for (const file of activeFiles) {
  const ext = path.extname(file.rel).toLowerCase();
  if (!textExts.has(ext)) continue;
  if (/^workbox-[a-f0-9]+\.js$/i.test(file.rel)) continue;

  // Strip block comments before scanning for runtime URLs
  const content = fs
    .readFileSync(file.full, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '');
  const matches = [
    ...content.matchAll(/["'`](https?:\/\/[^"'`\s<>\\]+)["'`]/g),
    ...content.matchAll(/url\(\s*(https?:\/\/[^)\s]+)\s*\)/gi),
  ].map((m) => m[1]);

  for (const url of matches) {
    if (!ALLOWED_URL_PATTERNS.some((re) => re.test(url))) {
      distExternalUrls.push({file: file.rel, url});
    }
  }
}

// 3. Verify Service Worker & Workbox precache completeness
const swPath = path.join(distDir, 'sw.js');
const manifestPath = path.join(distDir, 'manifest.webmanifest');
const swExists = fs.existsSync(swPath);
const manifestExists = fs.existsSync(manifestPath);

let swPrecacheUrls = [];
if (swExists) {
  const swContent = fs.readFileSync(swPath, 'utf8');
  const urlMatches = [...swContent.matchAll(/["']?url["']?\s*:\s*["']([^"']+)["']/g)];
  swPrecacheUrls = urlMatches.map((m) => m[1]);
}

const bundledImages = activeFiles
  .filter((f) => /\.(jpg|jpeg|png|webp|svg)$/i.test(f.rel))
  .map((f) => f.rel);

const missingImagesFromPrecache = bundledImages.filter(
  (img) => !swPrecacheUrls.includes(img),
);

const bundledJsCss = activeFiles
  .filter(
    (f) =>
      /\.(js|css)$/i.test(f.rel) &&
      f.rel !== 'sw.js' &&
      !f.rel.startsWith('workbox-') &&
      f.rel !== 'registerSW.js',
  )
  .map((f) => f.rel);

const missingBundlesFromPrecache = bundledJsCss.filter(
  (asset) => !swPrecacheUrls.includes(asset),
);

// 4. Verify Web App Manifest fields & icons
let manifestOk = false;
if (manifestExists) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const manifestIcons = (manifest.icons || []).map((i) => i.src.replace(/^\//, ''));
  manifestOk = Boolean(
    manifest.id &&
      manifest.name &&
      manifest.short_name &&
      manifest.short_name.length <= 12 &&
      manifest.display === 'standalone' &&
      manifest.start_url === '/' &&
      manifestIcons.every((iconRel) => fs.existsSync(path.join(distDir, iconRel))),
  );
}

// 5. Verify Capacitor config, native Android project, zero-INTERNET manifest, and GitHub Actions workflow
const liveAndroidManifestPath = path.join(
  rootDir,
  'android',
  'app',
  'src',
  'main',
  'AndroidManifest.xml',
);
const capacitorConfigPath = path.join(rootDir, 'capacitor.config.json');
const gradlewPath = path.join(rootDir, 'android', 'gradlew');
const ghWorkflowPath = path.join(
  rootDir,
  '.github',
  'workflows',
  'build-android-apk.yml',
);

const liveAndroidManifestExists = fs.existsSync(liveAndroidManifestPath);
const androidHasInternetPerm = liveAndroidManifestExists
  ? /<uses-permission[^>]+INTERNET/i.test(
      fs.readFileSync(liveAndroidManifestPath, 'utf8'),
    )
  : true;

let capacitorConfigOk = false;
if (fs.existsSync(capacitorConfigPath)) {
  const capCfg = JSON.parse(fs.readFileSync(capacitorConfigPath, 'utf8'));
  capacitorConfigOk = Boolean(
    capCfg.appId === 'my.edu.misimemoribijak' &&
      capCfg.appName === 'Misi Memori Bijak' &&
      capCfg.webDir === 'dist' &&
      !capCfg.server?.url,
  );
}

const androidProjectComplete =
  liveAndroidManifestExists &&
  fs.existsSync(gradlewPath) &&
  fs.existsSync(path.join(rootDir, 'android', 'app', 'build.gradle')) &&
  fs.existsSync(
    path.join(
      rootDir,
      'android',
      'app',
      'src',
      'main',
      'res',
      'mipmap-xxxhdpi',
      'ic_launcher.png',
    ),
  );

const githubWorkflowExists = fs.existsSync(ghWorkflowPath);

const report = {
  totalActiveFiles: activeFiles.length,
  totalInstallSizeMB: Number((totalActiveBytes / (1024 * 1024)).toFixed(2)),
  bundledImageCount: bundledImages.length,
  swExists,
  swPrecacheCount: new Set(swPrecacheUrls).size,
  missingImagesFromPrecache,
  missingBundlesFromPrecache,
  manifestExists,
  manifestOk,
  forbiddenSrcCalls,
  srcExternalUrls,
  distExternalUrls,
  capacitorConfigOk,
  androidProjectComplete,
  androidManifestZeroInternetPermission:
    liveAndroidManifestExists && !androidHasInternetPerm,
  githubWorkflowExists,
};

console.log(JSON.stringify(report, null, 2));

const passed =
  swExists &&
  manifestOk &&
  forbiddenSrcCalls.length === 0 &&
  srcExternalUrls.length === 0 &&
  distExternalUrls.length === 0 &&
  missingImagesFromPrecache.length === 0 &&
  missingBundlesFromPrecache.length === 0 &&
  capacitorConfigOk &&
  androidProjectComplete &&
  report.androidManifestZeroInternetPermission &&
  githubWorkflowExists;

if (!passed) {
  console.error('\nOFFLINE AUDIT FAILED — See details above.');
  process.exit(1);
}

console.log(
  `\nOFFLINE AUDIT PASSED: ${report.swPrecacheCount} assets precached, 0 external runtime URLs, ~${report.totalInstallSizeMB} MB total install size, Android & GitHub Actions ready.`,
);
