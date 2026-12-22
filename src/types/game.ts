export type ModuleId =
  | 'ingat_objek'
  | 'apa_hilang'
  | 'ingat_susunan'
  | 'ingat_gambar'
  | 'ingat_nombor'
  | 'ingat_cerita';

export type DifficultyLevel = 1 | 2 | 3;

export type TimerPreset = 'santai' | 'biasa' | 'pantas';

export type AppScreen =
  | 'splash'
  | 'welcome'
  | 'parent_intro'
  | 'menu'
  | 'modules'
  | 'play'
  | 'progress'
  | 'guide'
  | 'settings'
  | 'map';

export type ObjectCategory =
  | 'buah'
  | 'haiwan'
  | 'kenderaan'
  | 'mainan'
  | 'pakaian'
  | 'alam'
  | 'makanan';

export type ObjectColorKey =
  | 'merah'
  | 'biru'
  | 'kuning'
  | 'hijau'
  | 'ungu'
  | 'jingga'
  | 'coklat';

export interface GameObjectItem {
  id: string;
  name: string;
  category: ObjectCategory;
  categoryLabel: string;
  defaultColor: ObjectColorKey;
  colorLabel: string;
}

export interface ModuleMetadata {
  id: ModuleId;
  number: number;
  title: string;
  shortTitle: string;
  shortDesc: string;
  goal: string;
  parentGuideSteps: string[];
  parentTip: string;
  accentHex: string;
  cardTheme: 'yellow' | 'pink' | 'green' | 'blue' | 'peach' | 'purple';
  badgeColor: string;
  iconKey: string;
}

export interface SessionRecord {
  id: string;
  moduleId: ModuleId;
  level: DifficultyLevel;
  score: number;
  total: number;
  wrongCount: number;
  stars: 1 | 2 | 3;
  playedAt: string;
}

export interface ModuleProgress {
  starsByLevel: Record<DifficultyLevel, number>;
  completedRounds: number;
}

export type MusicVolume = 'perlahan' | 'sederhana';

export interface StoredProgress {
  childName: string;
  totalStars: number;
  totalSessions: number;
  totalCorrectAnswers: number;
  totalWrongAnswers: number;
  claimedChests: number[];
  lastPlayedModule?: ModuleId;
  lastPlayedLevel?: DifficultyLevel;
  updatedAt?: string;
  modules: Record<ModuleId, ModuleProgress>;
  recentSessions: SessionRecord[];
  settings: {
    timerPreset: TimerPreset;
    soundEnabled: boolean;
    musicEnabled: boolean;
    musicVolume: MusicVolume;
  };
}

export interface ColorToken {
  key: ObjectColorKey;
  label: string;
  hex: string;
  softBg: string;
}
