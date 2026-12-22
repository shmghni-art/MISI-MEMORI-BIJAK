import type {
  DifficultyLevel,
  ModuleId,
  MusicVolume,
  SessionRecord,
  StoredProgress,
  TimerPreset,
} from '../types/game';

const STORAGE_KEY = 'misi_memori_bijak_rekod_v2';
const LEGACY_KEY = 'misi_memori_bijak_rekod_v1';

const IDB_NAME = 'MisiMemoriBijakDB';
const IDB_VERSION = 1;
const IDB_STORE = 'player_state';
const IDB_RECORD_KEY = 'progress_v2';

export const ALL_MODULE_IDS: ModuleId[] = [
  'ingat_objek',
  'apa_hilang',
  'ingat_susunan',
  'ingat_gambar',
  'ingat_nombor',
  'ingat_cerita',
];

export interface OfflineDiagnostics {
  indexedDbReady: boolean;
  localStorageReady: boolean;
  serviceWorkerReady: boolean;
  cachedAssetCount: number;
  estimatedUsageBytes: number | null;
}

export function createDefaultProgress(): StoredProgress {
  const modules = {} as StoredProgress['modules'];
  for (const id of ALL_MODULE_IDS) {
    modules[id] = {
      starsByLevel: {1: 0, 2: 0, 3: 0},
      completedRounds: 0,
    };
  }
  return {
    childName: '',
    totalStars: 0,
    totalSessions: 0,
    totalCorrectAnswers: 0,
    totalWrongAnswers: 0,
    claimedChests: [],
    lastPlayedModule: undefined,
    lastPlayedLevel: undefined,
    updatedAt: new Date().toISOString(),
    modules,
    recentSessions: [],
    settings: {
      timerPreset: 'biasa',
      soundEnabled: true,
      musicEnabled: true,
      musicVolume: 'perlahan',
    },
  };
}

function isValidTimerPreset(val: unknown): val is TimerPreset {
  return val === 'santai' || val === 'biasa' || val === 'pantas';
}

function isValidMusicVolume(val: unknown): val is MusicVolume {
  return val === 'perlahan' || val === 'sederhana';
}

function isValidDifficulty(val: unknown): val is DifficultyLevel {
  return val === 1 || val === 2 || val === 3;
}

function isValidModuleId(val: unknown): val is ModuleId {
  return typeof val === 'string' && ALL_MODULE_IDS.includes(val as ModuleId);
}

export function sanitizeProgress(
  parsed: Partial<StoredProgress> | null | undefined,
): StoredProgress {
  const defaults = createDefaultProgress();
  if (!parsed || typeof parsed !== 'object') return defaults;

  const mergedModules = {...defaults.modules};
  if (parsed.modules && typeof parsed.modules === 'object') {
    for (const id of ALL_MODULE_IDS) {
      const mod = parsed.modules[id];
      if (mod && typeof mod === 'object') {
        const clampStar = (n: unknown) =>
          typeof n === 'number' && Number.isFinite(n)
            ? Math.max(0, Math.min(3, Math.round(n)))
            : 0;
        mergedModules[id] = {
          starsByLevel: {
            1: clampStar(mod.starsByLevel?.[1]),
            2: clampStar(mod.starsByLevel?.[2]),
            3: clampStar(mod.starsByLevel?.[3]),
          },
          completedRounds:
            typeof mod.completedRounds === 'number' && mod.completedRounds >= 0
              ? Math.round(mod.completedRounds)
              : 0,
        };
      }
    }
  }

  const recentSessions: SessionRecord[] = Array.isArray(parsed.recentSessions)
    ? parsed.recentSessions
        .filter(
          (s): s is SessionRecord =>
            Boolean(s) &&
            typeof s === 'object' &&
            isValidModuleId(s.moduleId) &&
            isValidDifficulty(s.level),
        )
        .slice(0, 20)
        .map((s) => ({
          id:
            typeof s.id === 'string'
              ? s.id
              : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          moduleId: s.moduleId,
          level: s.level,
          score: typeof s.score === 'number' ? Math.max(0, s.score) : 0,
          total: typeof s.total === 'number' ? Math.max(1, s.total) : 5,
          wrongCount:
            typeof s.wrongCount === 'number'
              ? Math.max(0, s.wrongCount)
              : Math.max(0, (s.total ?? 5) - (s.score ?? 0)),
          stars:
            s.stars === 1 || s.stars === 2 || s.stars === 3 ? s.stars : 1,
          playedAt:
            typeof s.playedAt === 'string'
              ? s.playedAt
              : new Date().toISOString(),
        }))
    : [];

  return {
    childName:
      typeof parsed.childName === 'string' ? parsed.childName.slice(0, 28) : '',
    totalStars: computeTotalStars(mergedModules),
    totalSessions:
      typeof parsed.totalSessions === 'number' && parsed.totalSessions >= 0
        ? Math.round(parsed.totalSessions)
        : 0,
    totalCorrectAnswers:
      typeof parsed.totalCorrectAnswers === 'number' &&
      parsed.totalCorrectAnswers >= 0
        ? Math.round(parsed.totalCorrectAnswers)
        : recentSessions.reduce((acc, s) => acc + s.score, 0),
    totalWrongAnswers:
      typeof parsed.totalWrongAnswers === 'number' &&
      parsed.totalWrongAnswers >= 0
        ? Math.round(parsed.totalWrongAnswers)
        : recentSessions.reduce((acc, s) => acc + s.wrongCount, 0),
    claimedChests: Array.isArray(parsed.claimedChests)
      ? parsed.claimedChests.filter((c): c is number => typeof c === 'number')
      : [],
    lastPlayedModule: isValidModuleId(parsed.lastPlayedModule)
      ? parsed.lastPlayedModule
      : undefined,
    lastPlayedLevel: isValidDifficulty(parsed.lastPlayedLevel)
      ? parsed.lastPlayedLevel
      : undefined,
    updatedAt:
      typeof parsed.updatedAt === 'string'
        ? parsed.updatedAt
        : new Date().toISOString(),
    modules: mergedModules,
    recentSessions,
    settings: {
      timerPreset: isValidTimerPreset(parsed.settings?.timerPreset)
        ? parsed.settings.timerPreset
        : 'biasa',
      soundEnabled:
        typeof parsed.settings?.soundEnabled === 'boolean'
          ? parsed.settings.soundEnabled
          : true,
      musicEnabled:
        typeof parsed.settings?.musicEnabled === 'boolean'
          ? parsed.settings.musicEnabled
          : true,
      musicVolume: isValidMusicVolume(parsed.settings?.musicVolume)
        ? parsed.settings.musicVolume
        : 'perlahan',
    },
  };
}

/* ============================================================================
   INDEXEDDB PRIMARY PERSISTENCE ENGINE (100% LOCAL & OFFLINE)
   ============================================================================ */

function openProgressDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeProgressToIndexedDB(
  progress: StoredProgress,
): Promise<boolean> {
  const db = await openProgressDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(progress, IDB_RECORD_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

async function readProgressFromIndexedDB(): Promise<StoredProgress | null> {
  const db = await openProgressDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(IDB_RECORD_KEY);
      req.onsuccess = () => {
        db.close();
        if (req.result && typeof req.result === 'object') {
          resolve(sanitizeProgress(req.result as Partial<StoredProgress>));
        } else {
          resolve(null);
        }
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

/* ============================================================================
   SYNCHRONOUS LOCALSTORAGE MIRROR + ASYNC INDEXEDDB RECONCILIATION
   ============================================================================ */

export function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return sanitizeProgress(parsed);
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: StoredProgress): void {
  if (typeof window === 'undefined') return;
  const stamped: StoredProgress = {
    ...progress,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
  } catch {
    // Ignore localStorage quota errors gracefully; IndexedDB will persist
  }
  void writeProgressToIndexedDB(stamped);
}

/**
 * Reconciles IndexedDB and localStorage on app boot without losing any saved data.
 * If localStorage was cleared (common on iOS Safari / Android WebView), IndexedDB restores it.
 * If localStorage has existing data and IndexedDB is empty, seeds IndexedDB automatically.
 */
export async function hydrateProgressFromIndexedDB(
  currentLocal: StoredProgress,
): Promise<StoredProgress | null> {
  const idbRecord = await readProgressFromIndexedDB();
  const hasLocalData =
    currentLocal.totalSessions > 0 ||
    currentLocal.totalStars > 0 ||
    currentLocal.childName.length > 0 ||
    currentLocal.claimedChests.length > 0;

  if (!idbRecord) {
    // Seed IndexedDB from existing localStorage record on first upgrade
    void writeProgressToIndexedDB(currentLocal);
    return null;
  }

  const hasIdbData =
    idbRecord.totalSessions > 0 ||
    idbRecord.totalStars > 0 ||
    idbRecord.childName.length > 0 ||
    idbRecord.claimedChests.length > 0;

  if (!hasLocalData && hasIdbData) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(idbRecord));
    } catch {
      // Ignore quota errors
    }
    return idbRecord;
  }

  // If IndexedDB has strictly more progress (e.g., recovered after cache eviction), restore it
  if (
    idbRecord.totalSessions > currentLocal.totalSessions ||
    idbRecord.totalStars > currentLocal.totalStars
  ) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(idbRecord));
    } catch {
      // Ignore quota errors
    }
    return idbRecord;
  }

  // Keep IndexedDB mirrored with latest localStorage state
  void writeProgressToIndexedDB(currentLocal);
  return null;
}

/* ============================================================================
   100% LOCAL BACKUP EXPORT & RESTORE (ZERO NETWORK)
   ============================================================================ */

export function exportProgressBackupJson(progress: StoredProgress): string {
  return JSON.stringify(
    {
      app: 'Misi Memori Bijak',
      backupVersion: 2,
      exportedAt: new Date().toISOString(),
      data: progress,
    },
    null,
    2,
  );
}

export function parseProgressBackupJson(rawText: string): StoredProgress | null {
  try {
    const parsed = JSON.parse(rawText) as {
      app?: string;
      data?: Partial<StoredProgress>;
    } & Partial<StoredProgress>;
    const candidate =
      parsed && typeof parsed === 'object' && parsed.data
        ? parsed.data
        : parsed;
    if (!candidate || typeof candidate !== 'object' || !candidate.modules) {
      return null;
    }
    return sanitizeProgress(candidate);
  } catch {
    return null;
  }
}

/* ============================================================================
   OFFLINE CACHE & STORAGE DIAGNOSTICS (100% LOCAL BROWSER APIS)
   ============================================================================ */

export async function getOfflineDiagnostics(): Promise<OfflineDiagnostics> {
  if (typeof window === 'undefined') {
    return {
      indexedDbReady: false,
      localStorageReady: false,
      serviceWorkerReady: false,
      cachedAssetCount: 0,
      estimatedUsageBytes: null,
    };
  }

  let localStorageReady = false;
  try {
    const probeKey = '__mmb_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    localStorageReady = true;
  } catch {
    localStorageReady = false;
  }

  const db = await openProgressDB();
  const indexedDbReady = db !== null;
  if (db) db.close();

  let serviceWorkerReady = false;
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      serviceWorkerReady = Boolean(
        navigator.serviceWorker.controller || reg?.active || reg?.installing,
      );
    } catch {
      serviceWorkerReady = false;
    }
  }

  let cachedAssetCount = 0;
  if ('caches' in window) {
    try {
      const cacheNames = await window.caches.keys();
      for (const name of cacheNames) {
        const cache = await window.caches.open(name);
        const keys = await cache.keys();
        cachedAssetCount += keys.length;
      }
    } catch {
      cachedAssetCount = 0;
    }
  }

  let estimatedUsageBytes: number | null = null;
  if (navigator.storage && typeof navigator.storage.estimate === 'function') {
    try {
      const estimate = await navigator.storage.estimate();
      if (typeof estimate.usage === 'number') {
        estimatedUsageBytes = estimate.usage;
      }
    } catch {
      estimatedUsageBytes = null;
    }
  }

  return {
    indexedDbReady,
    localStorageReady,
    serviceWorkerReady,
    cachedAssetCount,
    estimatedUsageBytes,
  };
}

export function computeTotalStars(
  modules: StoredProgress['modules'],
): number {
  let total = 0;
  for (const id of ALL_MODULE_IDS) {
    const m = modules[id];
    if (m) {
      total +=
        (m.starsByLevel[1] || 0) +
        (m.starsByLevel[2] || 0) +
        (m.starsByLevel[3] || 0);
    }
  }
  return total;
}

export function recordCompletedSession(
  current: StoredProgress,
  moduleId: ModuleId,
  level: DifficultyLevel,
  score: number,
  total: number,
  wrongCount: number,
  stars: 1 | 2 | 3,
): StoredProgress {
  const prevMod = current.modules[moduleId];
  const updatedStarsForLevel = Math.max(prevMod.starsByLevel[level] || 0, stars);

  const updatedModules: StoredProgress['modules'] = {
    ...current.modules,
    [moduleId]: {
      starsByLevel: {
        ...prevMod.starsByLevel,
        [level]: updatedStarsForLevel,
      },
      completedRounds: prevMod.completedRounds + 1,
    },
  };

  const session: SessionRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    moduleId,
    level,
    score,
    total,
    wrongCount,
    stars,
    playedAt: new Date().toISOString(),
  };

  const next: StoredProgress = {
    ...current,
    totalStars: computeTotalStars(updatedModules),
    totalSessions: current.totalSessions + 1,
    totalCorrectAnswers: current.totalCorrectAnswers + score,
    totalWrongAnswers: current.totalWrongAnswers + wrongCount,
    lastPlayedModule: moduleId,
    lastPlayedLevel: level,
    updatedAt: new Date().toISOString(),
    modules: updatedModules,
    recentSessions: [session, ...current.recentSessions].slice(0, 20),
  };

  saveProgress(next);
  return next;
}

export function claimMapChest(
  current: StoredProgress,
  chestId: number,
): StoredProgress {
  if (current.claimedChests.includes(chestId)) return current;
  const next: StoredProgress = {
    ...current,
    claimedChests: [...current.claimedChests, chestId],
    updatedAt: new Date().toISOString(),
  };
  saveProgress(next);
  return next;
}

export function getMemorizeSeconds(
  preset: TimerPreset,
  baseSeconds: number,
): number {
  if (preset === 'santai') return baseSeconds + 6;
  if (preset === 'pantas') return Math.max(5, baseSeconds - 3);
  return baseSeconds;
}
