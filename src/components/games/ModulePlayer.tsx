import React, {useCallback, useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  Hand,
  HelpCircle,
  Music,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import mascotCelebrateBoyImg from '../../assets/images/mascot_celebrate_boy_1796379338584.jpg';
import mascotThinkingGirlImg from '../../assets/images/mascot_thinking_girl_1796379340622.jpg';
import {
  generateApaHilangRounds,
  generateIngatNomborRounds,
  generateIngatObjekRounds,
  generateIngatSusunanRounds,
  getModuleMeta,
  getStoriesForLevel,
  INGAT_CERITA_DATA,
  MODULES_META,
  OBJECT_MAP,
  STORY_SCENES_DATA,
  type ApaHilangRound,
  type IngatCeritaData,
  type IngatGambarSceneData,
  type IngatNomborRound,
  type IngatObjekRound,
  type IngatSusunanRound,
} from '../../data/modulesData';
import type {
  DifficultyLevel,
  ModuleId,
  ModuleProgress,
  TimerPreset,
} from '../../types/game';
import {
  playCardFlip,
  playCorrectChime,
  playStartGame,
  playTimerTick,
  playTryAgainChime,
  playVictoryChime,
} from '../../utils/sound';
import {getMemorizeSeconds} from '../../utils/storage';
import {FantasyGardenShell} from '../GameChrome';
import {ColorSwatchIcon, ObjectIllustration} from '../illustrations/ObjectIcons';
import {StorySceneIllustration} from '../illustrations/StoryScenes';
import {ModuleIntroCard} from '../ModuleIntroCard';
import {CelebrationSummary} from './CelebrationSummary';
import {ConfettiBurst} from './ConfettiBurst';

interface ModulePlayerProps {
  moduleId: ModuleId;
  moduleProgress: ModuleProgress;
  timerPreset: TimerPreset;
  soundEnabled: boolean;
  musicEnabled: boolean;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onCompleteSession: (
    moduleId: ModuleId,
    level: DifficultyLevel,
    score: number,
    total: number,
    wrongCount: number,
    stars: 1 | 2 | 3,
  ) => void;
  onSelectNextModule: (nextId: ModuleId) => void;
  onBackToModules: () => void;
  onBackToMenu: () => void;
}

type Phase =
  | 'INTRO'
  | 'MEMORIZE'
  | 'CURTAIN'
  | 'QUESTION'
  | 'CORRECT'
  | 'WRONG'
  | 'SUMMARY';

/* Crisp 3D Red Cartoon Stopwatch SVG */
const Stopwatch3DIcon: React.FC<{className?: string}> = ({className = 'w-14 h-14'}) => (
  <svg viewBox="0 0 64 68" className={className} aria-hidden="true">
    <rect x="27" y="4" width="10" height="6" rx="2.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
    <rect x="29" y="10" width="6" height="5" fill="#991B1B" />
    <line x1="47" y1="14" x2="53" y2="19" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
    <circle cx="32" cy="39" r="23" fill="#EF4444" stroke="#FFFFFF" strokeWidth="3.5" />
    <circle cx="32" cy="39" r="17.5" fill="#FFFDF7" />
    <circle cx="32" cy="25" r="1.6" fill="#9CA3AF" />
    <circle cx="46" cy="39" r="1.6" fill="#9CA3AF" />
    <circle cx="32" cy="53" r="1.6" fill="#9CA3AF" />
    <circle cx="18" cy="39" r="1.6" fill="#9CA3AF" />
    <line x1="32" y1="39" x2="32" y2="28" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
    <line x1="32" y1="39" x2="41" y2="39" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="32" cy="39" r="3" fill="#DC2626" />
  </svg>
);

export const ModulePlayer: React.FC<ModulePlayerProps> = ({
  moduleId,
  moduleProgress,
  timerPreset,
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
  onCompleteSession,
  onSelectNextModule,
  onBackToModules,
  onBackToMenu,
}) => {
  const moduleMeta = getModuleMeta(moduleId);

  const [level, setLevel] = useState<DifficultyLevel>(1);
  const [phase, setPhase] = useState<Phase>('INTRO');
  const [roundIdx, setRoundIdx] = useState(0);
  const [sceneCursor, setSceneCursor] = useState(0);
  const [storyCursor, setStoryCursor] = useState(0);

  // Rounds data per module
  const [m1Rounds, setM1Rounds] = useState<IngatObjekRound[]>([]);
  const [m2Rounds, setM2Rounds] = useState<ApaHilangRound[]>([]);
  const [m3Rounds, setM3Rounds] = useState<IngatSusunanRound[]>([]);
  const [m4Scene, setM4Scene] = useState<IngatGambarSceneData>(STORY_SCENES_DATA[0]);
  const [m5Rounds, setM5Rounds] = useState<IngatNomborRound[]>([]);
  const [m6Story, setM6Story] = useState<IngatCeritaData>(INGAT_CERITA_DATA[0]);

  // Timer & child-friendly pacing state
  const [secondsLeft, setSecondsLeft] = useState(12);
  const [totalSeconds, setTotalSeconds] = useState(12);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  // Kid-friendly interactive memorize helpers
  const [tappedKeys, setTappedKeys] = useState<string[]>([]);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState(0);
  const [peekSecondsLeft, setPeekSecondsLeft] = useState(0);

  // Answer & score state
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [totalWrongAttempts, setTotalWrongAttempts] = useState(0);
  const [hadWrongAttemptThisRound, setHadWrongAttemptThisRound] = useState(false);
  const [wrongOptionIds, setWrongOptionIds] = useState<string[]>([]);
  const [foundMissingIds, setFoundMissingIds] = useState<string[]>([]);
  const [partialBanner, setPartialBanner] = useState<string | null>(null);
  const [lastExplanation, setLastExplanation] = useState<string>('');
  const [wrongDetailMessage, setWrongDetailMessage] = useState<string>(
    'Tidak mengapa, adik hampir dapat! Mari kita fikir perlahan-lahan dan cuba pilihan lain.',
  );
  const [showReviewPanel, setShowReviewPanel] = useState(false);

  // Summary data
  const [summaryData, setSummaryData] = useState<{
    score: number;
    total: number;
    stars: 1 | 2 | 3;
  } | null>(null);

  const getBaseDuration = useCallback(
    (mod: ModuleId, lvl: DifficultyLevel): number => {
      if (mod === 'ingat_gambar') return lvl === 1 ? 18 : lvl === 2 ? 16 : 15;
      if (mod === 'apa_hilang') return lvl === 1 ? 12 : lvl === 2 ? 13 : 15;
      return lvl === 1 ? 12 : lvl === 2 ? 13 : 14;
    },
    [],
  );

  const resetRoundFeedback = () => {
    setHadWrongAttemptThisRound(false);
    setWrongOptionIds([]);
    setFoundMissingIds([]);
    setPartialBanner(null);
    setShowReviewPanel(false);
    setTappedKeys([]);
    setIsTimerPaused(false);
    setPeekSecondsLeft(0);
    setActiveSentenceIdx(0);
  };

  const toggleTapRemember = (key: string) => {
    setTappedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const startActivity = useCallback(
    (targetLevel: DifficultyLevel, customIdx?: number) => {
      playStartGame(soundEnabled);
      setLevel(targetLevel);
      setRoundIdx(0);
      setFirstTryCorrectCount(0);
      setTotalWrongAttempts(0);
      setSummaryData(null);
      resetRoundFeedback();

      const duration = getMemorizeSeconds(
        timerPreset,
        getBaseDuration(moduleId, targetLevel),
      );
      setSecondsLeft(duration);
      setTotalSeconds(duration);

      if (moduleId === 'ingat_objek') {
        setM1Rounds(generateIngatObjekRounds(targetLevel));
        setPhase('MEMORIZE');
      } else if (moduleId === 'apa_hilang') {
        setM2Rounds(generateApaHilangRounds(targetLevel));
        setPhase('MEMORIZE');
      } else if (moduleId === 'ingat_susunan') {
        setM3Rounds(generateIngatSusunanRounds(targetLevel));
        setPhase('MEMORIZE');
      } else if (moduleId === 'ingat_gambar') {
        const idx =
          typeof customIdx === 'number'
            ? customIdx % STORY_SCENES_DATA.length
            : sceneCursor % STORY_SCENES_DATA.length;
        setM4Scene(STORY_SCENES_DATA[idx]);
        setPhase('MEMORIZE');
      } else if (moduleId === 'ingat_nombor') {
        setM5Rounds(generateIngatNomborRounds(targetLevel));
        setPhase('MEMORIZE');
      } else if (moduleId === 'ingat_cerita') {
        const stories = getStoriesForLevel(targetLevel);
        const idx =
          typeof customIdx === 'number'
            ? customIdx % stories.length
            : storyCursor % stories.length;
        setM6Story(stories[idx]);
        setPhase('MEMORIZE');
      }
    },
    [getBaseDuration, moduleId, sceneCursor, storyCursor, soundEnabled, timerPreset],
  );

  const moveFromMemorize = useCallback(() => {
    playCardFlip(soundEnabled);
    setIsTimerPaused(false);
    if (moduleId === 'apa_hilang') {
      setPhase('CURTAIN');
    } else {
      setPhase('QUESTION');
    }
  }, [moduleId, soundEnabled]);

  // Countdown effect during MEMORIZE (paused if parent hits Jeda, and unhurried for Modul 6 Story Reading)
  useEffect(() => {
    if (phase !== 'MEMORIZE') return;
    if (moduleId === 'ingat_cerita') return; // Calm, unhurried parent story reading!
    if (isTimerPaused) return;
    if (secondsLeft <= 0) {
      moveFromMemorize();
      return;
    }
    if (secondsLeft <= 3) {
      playTimerTick(soundEnabled);
    }
    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [phase, moduleId, isTimerPaused, secondsLeft, moveFromMemorize, soundEnabled]);

  // Brief 3-second gentle Peek ("Intai Sekejap") countdown on Question screen
  useEffect(() => {
    if (peekSecondsLeft <= 0) return;
    const t = window.setTimeout(() => {
      setPeekSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [peekSecondsLeft]);

  // Brief curtain transition for Modul 2 (Apa Yang Hilang?)
  useEffect(() => {
    if (phase !== 'CURTAIN') return;
    const t = window.setTimeout(() => {
      setPhase('QUESTION');
    }, 1050);
    return () => window.clearTimeout(t);
  }, [phase]);

  const getTotalRounds = (): number => {
    if (moduleId === 'ingat_objek') return m1Rounds.length;
    if (moduleId === 'apa_hilang') return m2Rounds.length;
    if (moduleId === 'ingat_susunan') return m3Rounds.length;
    if (moduleId === 'ingat_gambar') return m4Scene.questions.length;
    if (moduleId === 'ingat_nombor') return m5Rounds.length;
    return m6Story.questions.length;
  };

  const finishModule = useCallback(
    (finalScore: number, totalQuestions: number, finalWrong: number) => {
      const ratio = totalQuestions > 0 ? finalScore / totalQuestions : 1;
      const stars: 1 | 2 | 3 = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      playVictoryChime(soundEnabled);
      setSummaryData({
        score: finalScore,
        total: totalQuestions,
        stars,
      });
      setPhase('SUMMARY');
      onCompleteSession(moduleId, level, finalScore, totalQuestions, finalWrong, stars);
    },
    [level, moduleId, onCompleteSession, soundEnabled],
  );

  const handleSingleChoiceAnswer = (
    chosenId: string,
    correctId: string,
    explanation: string,
  ) => {
    if (chosenId === correctId) {
      playCorrectChime(soundEnabled);
      if (!hadWrongAttemptThisRound) {
        setFirstTryCorrectCount((prev) => prev + 1);
      }
      setLastExplanation(explanation);
      setShowReviewPanel(false);
      setPeekSecondsLeft(0);
      setPhase('CORRECT');
    } else {
      playTryAgainChime(soundEnabled);
      setHadWrongAttemptThisRound(true);
      setTotalWrongAttempts((prev) => prev + 1);
      setWrongOptionIds((prev) =>
        prev.includes(chosenId) ? prev : [...prev, chosenId],
      );
      setWrongDetailMessage(
        'Belum tepat lagi, jangan risau ya! Mari kita fikir semula dan pilih jawapan yang lain.',
      );
      setPhase('WRONG');
    }
  };

  const handleApaHilangPick = (pickedId: string, round: ApaHilangRound) => {
    if (foundMissingIds.includes(pickedId)) return;

    if (round.missingIds.includes(pickedId)) {
      playCorrectChime(soundEnabled);
      const nextFound = [...foundMissingIds, pickedId];
      setFoundMissingIds(nextFound);

      if (nextFound.length === round.missingIds.length) {
        if (!hadWrongAttemptThisRound) {
          setFirstTryCorrectCount((prev) => prev + 1);
        }
        const names = round.missingIds
          .map((id) => OBJECT_MAP[id]?.name ?? id)
          .join(' dan ');
        setLastExplanation(`Objek yang hilang tadi ialah ${names}.`);
        setPartialBanner(null);
        setPeekSecondsLeft(0);
        setPhase('CORRECT');
      } else {
        setPartialBanner(
          `Bagus! ${OBJECT_MAP[pickedId]?.name} betul! Cari 1 lagi objek yang hilang.`,
        );
      }
    } else {
      playTryAgainChime(soundEnabled);
      setHadWrongAttemptThisRound(true);
      setTotalWrongAttempts((prev) => prev + 1);
      setWrongOptionIds((prev) =>
        prev.includes(pickedId) ? prev : [...prev, pickedId],
      );
      setWrongDetailMessage(
        'Objek itu bukan yang hilang tadi. Jom lihat semula dan cuba pilih yang lain!',
      );
      setPhase('WRONG');
    }
  };

  const handleNextRound = () => {
    const total = getTotalRounds();
    const nextIdx = roundIdx + 1;

    if (nextIdx >= total) {
      finishModule(firstTryCorrectCount, total, totalWrongAttempts);
      return;
    }

    setRoundIdx(nextIdx);
    resetRoundFeedback();

    if (moduleId === 'ingat_gambar' || moduleId === 'ingat_cerita') {
      setPhase('QUESTION');
    } else {
      const duration = getMemorizeSeconds(
        timerPreset,
        getBaseDuration(moduleId, level),
      );
      setSecondsLeft(duration);
      setTotalSeconds(duration);
      setPhase('MEMORIZE');
    }
  };

  // Next module lookup for Completion Screen
  const currentModIdx = MODULES_META.findIndex((m) => m.id === moduleId);
  const nextModuleMeta =
    MODULES_META[(currentModIdx + 1) % MODULES_META.length];

  // ==================== SCREEN F: LEVEL SELECTION & INTRO ====================
  if (phase === 'INTRO') {
    return (
      <ModuleIntroCard
        moduleMeta={moduleMeta}
        moduleProgress={moduleProgress}
        selectedLevel={level}
        selectedSceneIdx={sceneCursor % STORY_SCENES_DATA.length}
        selectedStoryIdx={storyCursor}
        soundEnabled={soundEnabled}
        musicEnabled={musicEnabled}
        onToggleSound={onToggleSound}
        onToggleMusic={onToggleMusic}
        onSelectLevel={(lvl) => setLevel(lvl)}
        onSelectSceneIdx={(idx) => setSceneCursor(idx)}
        onSelectStoryIdx={(idx) => setStoryCursor(idx)}
        onStartActivity={() => startActivity(level)}
        onBack={onBackToModules}
      />
    );
  }

  // ==================== SCREEN K: COMPLETION SCREEN ====================
  if (phase === 'SUMMARY' && summaryData) {
    return (
      <CelebrationSummary
        moduleTitle={moduleMeta.title}
        level={level}
        score={summaryData.score}
        total={summaryData.total}
        stars={summaryData.stars}
        nextModuleTitle={nextModuleMeta.shortTitle}
        onReplay={() => {
          if (moduleId === 'ingat_gambar') {
            const nextScene = sceneCursor + 1;
            setSceneCursor(nextScene);
            startActivity(level, nextScene);
          } else if (moduleId === 'ingat_cerita') {
            const nextStory = storyCursor + 1;
            setStoryCursor(nextStory);
            startActivity(level, nextStory);
          } else {
            startActivity(level);
          }
        }}
        onNextModule={() => onSelectNextModule(nextModuleMeta.id)}
        onBackToMenu={onBackToMenu}
      />
    );
  }

  const totalRounds = getTotalRounds();
  const currentPercent =
    totalRounds > 0
      ? Math.round((firstTryCorrectCount / Math.max(1, roundIdx + 1)) * 100)
      : 100;

  // ==================== SCREEN I: CORRECT ANSWER SCREEN ====================
  if (phase === 'CORRECT') {
    const isLastRound = roundIdx + 1 >= totalRounds;
    return (
      <FantasyGardenShell variant="garden">
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex items-center justify-center">
          <div className="relative w-full panel-cream-3d rounded-[2.25rem] p-6 sm:p-9 animate-gentle-pop overflow-hidden">
            <ConfettiBurst active />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-[2rem] overflow-hidden border-4 border-[#FDE047] shadow-[0_8px_0_#CA8A04,0_16px_28px_rgba(30,27,75,0.22)]">
                  <img
                    src={mascotCelebrateBoyImg}
                    alt="Watak utama tersenyum gembira meraikan jawapan betul"
                    className="w-full h-full object-cover block"
                  />
                </div>
              </div>

              <div className="md:col-span-7 text-center md:text-left flex flex-col items-center md:items-start">
                <h2 className="title-3d-tahniah text-4xl sm:text-5xl font-black leading-none">
                  TAHNIAH!
                </h2>
                <p className="title-3d-betul mt-1 text-2xl sm:text-4xl font-black leading-tight">
                  JAWAPAN BETUL!
                </p>

                <div className="mt-4 flex items-center gap-2">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className="w-11 h-11 sm:w-12 sm:h-12 text-[#D97706] fill-[#FACC15] animate-star-bounce drop-shadow-sm"
                      style={{animationDelay: `${s * 80}ms`}}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FEF08A] to-[#FACC15] border-3 border-white shadow-[0_4px_0_#CA8A04] px-6 py-2 tabular-nums">
                  <span className="text-base sm:text-lg font-black text-[#3B1D06]">
                    Markah:
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-[#DC2626]">
                    {currentPercent}
                  </span>
                </div>

                {lastExplanation && (
                  <p className="mt-4 text-base sm:text-lg font-extrabold text-[#1E1B4B] bg-[#F5F3FF] border-2 border-[#DDD6FE] rounded-2xl px-4 py-3">
                    {lastExplanation}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3 w-full">
                  {(moduleId === 'ingat_gambar' || moduleId === 'ingat_cerita') && (
                    <button
                      type="button"
                      onClick={() => setShowReviewPanel((v) => !v)}
                      className="btn-game-soft inline-flex items-center gap-2 px-5 py-3 rounded-full text-base font-black cursor-pointer"
                    >
                      <Eye className="w-5 h-5" aria-hidden="true" />
                      <span>
                        {showReviewPanel
                          ? 'Tutup Semakan'
                          : moduleId === 'ingat_gambar'
                            ? 'Lihat Gambar'
                            : 'Lihat Cerita'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="btn-game-green flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xl sm:text-2xl font-black cursor-pointer"
                  >
                    <span>{isLastRound ? 'Lihat Keputusan' : 'Seterusnya'}</span>
                    <Play className="w-6 h-6 fill-white text-white" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {showReviewPanel && moduleId === 'ingat_gambar' && (
              <div className="mt-6 rounded-2xl overflow-hidden border-3 border-[#DDD6FE]">
                <StorySceneIllustration sceneId={m4Scene.sceneId} />
              </div>
            )}
            {showReviewPanel && moduleId === 'ingat_cerita' && (
              <div className="mt-6 rounded-2xl bg-[#FFFDF7] border-3 border-[#DDD6FE] p-5 text-left space-y-2">
                <p className="text-sm font-black text-[#6D28D9]">{m6Story.title}</p>
                {m6Story.sentences.map((s, idx) => (
                  <p key={idx} className="text-base sm:text-lg font-bold text-[#1E1B4B]">
                    {s}
                  </p>
                ))}
              </div>
            )}
          </div>
        </main>
      </FantasyGardenShell>
    );
  }

  // ==================== SCREEN J: WRONG ANSWER SCREEN ====================
  if (phase === 'WRONG') {
    return (
      <FantasyGardenShell variant="activity">
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex items-center justify-center">
          <div className="w-full panel-cream-3d rounded-[2.25rem] p-6 sm:p-9 text-center animate-gentle-pop">
            <div className="mx-auto w-52 h-52 sm:w-60 sm:h-60 rounded-[2rem] overflow-hidden border-4 border-[#F9A8D4] shadow-[0_8px_0_#DB2777,0_16px_26px_rgba(76,29,149,0.22)]">
              <img
                src={mascotThinkingGirlImg}
                alt="Watak utama sedang berfikir dengan mesra"
                className="w-full h-full object-cover block"
              />
            </div>

            <div className="mt-5 inline-flex items-center justify-center game-ribbon-purple px-8 py-2">
              <h2 className="title-stroke-purple text-3xl sm:text-4xl font-black">
                CUBA LAGI!
              </h2>
            </div>

            <p className="mt-4 max-w-xl mx-auto text-lg sm:text-xl font-extrabold text-[#1E1B4B] leading-relaxed">
              {wrongDetailMessage}
            </p>
            <p className="mt-2 text-sm sm:text-base font-bold text-[#6D28D9]">
              Tip: Adik juga boleh tekan butang &ldquo;Intai Sekejap&rdquo; jika terlupa!
            </p>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setPhase('QUESTION')}
                className="btn-game-yellow inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full text-xl sm:text-2xl font-black cursor-pointer"
              >
                <RotateCcw className="w-6 h-6 stroke-[2.75]" aria-hidden="true" />
                <span>Cuba Jawab Semula</span>
              </button>
            </div>
          </div>
        </main>
      </FantasyGardenShell>
    );
  }

  // ==================== ACTIVE GAME SHELL (SCREENS G & H) ====================
  const isUrgent = secondsLeft <= 3 && secondsLeft > 0 && !isTimerPaused;
  const timerRatio =
    totalSeconds > 0 ? Math.max(0, Math.min(1, secondsLeft / totalSeconds)) : 0;

  return (
    <FantasyGardenShell variant="activity">
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-col">
        {/* Top Activity HUD Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPhase('INTRO')}
              aria-label="Kembali ke Pilih Tahap"
              className="btn-circle-orange w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-6 h-6 stroke-[3]" aria-hidden="true" />
            </button>

            <div className="rounded-full bg-gradient-to-b from-[#FEF08A] to-[#FACC15] border-3 border-white shadow-[0_4px_0_#CA8A04] px-4 sm:px-5 py-1.5">
              <span className="text-sm sm:text-base font-black text-[#3B1D06]">
                {moduleMeta.shortTitle} · Tahap {level}
              </span>
            </div>
          </div>

          {/* Clear 2-Step Kid Visual Phase Indicator */}
          <div className="hidden md:flex items-center gap-2 bg-white/90 border-2 border-white rounded-full px-3 py-1 shadow-sm">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                phase === 'MEMORIZE'
                  ? 'bg-[#22C55E] text-white shadow-xs'
                  : 'text-[#6B7280]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>1. {moduleId === 'ingat_cerita' ? 'Dengar Cerita' : 'Lihat & Ingat'}</span>
            </span>
            <ArrowRight className="w-4 h-4 text-[#9CA3AF]" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                phase === 'QUESTION'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'text-[#6B7280]'
              }`}
            >
              <Hand className="w-3.5 h-3.5" aria-hidden="true" />
              <span>2. Sentuh Jawapan</span>
            </span>
          </div>

          {/* Right Quick Audio Toggles */}
          <div className="flex items-center gap-2">
            {/* Compact round star indicator */}
            <div className="flex items-center gap-1 mr-1">
              {Array.from({length: totalRounds}).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < roundIdx
                      ? 'text-[#D97706] fill-[#FACC15]'
                      : i === roundIdx
                        ? 'text-white fill-[#FEF08A]'
                        : 'text-white/45 fill-white/15'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicEnabled ? 'Senyapkan muzik latar' : 'Mainkan muzik latar'}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer ${
                musicEnabled ? 'btn-circle-orange' : 'btn-game-soft opacity-80'
              }`}
            >
              <Music className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Matikan bunyi' : 'Hidupkan bunyi'}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center cursor-pointer ${
                soundEnabled ? 'btn-circle-blue' : 'btn-game-soft opacity-80'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* ==================== PHASE: CURTAIN (Modul 2) ==================== */}
        {phase === 'CURTAIN' && (
          <div className="flex-1 flex items-center justify-center">
            <div className="panel-activity-board rounded-[2.25rem] p-10 sm:p-14 text-center max-w-xl w-full animate-gentle-pop">
              <div className="w-22 h-22 mx-auto rounded-full bg-gradient-to-b from-[#FEF08A] to-[#FACC15] border-4 border-white shadow-lg flex items-center justify-center">
                <EyeOff className="w-11 h-11 text-[#92400E]" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-3xl sm:text-4xl font-black text-[#4C1D95]">
                Tutup Mata Sekejap...
              </h2>
              <p className="mt-2 text-lg sm:text-xl font-bold text-[#4338CA]">
                Ada objek sedang menyorok! Bersedia untuk mencarinya!
              </p>
            </div>
          </div>
        )}

        {/* ==================== SCREEN G: MEMORY ACTIVITY SCREEN ==================== */}
        {phase === 'MEMORIZE' && (
          <div className="flex-1 flex flex-col gap-4 animate-gentle-pop">
            {/* Simple, Friendly Top Instruction Banner */}
            <div className="rounded-2xl bg-white/95 border-3 border-[#C4B5FD] shadow-sm px-5 py-3 text-center">
              <p className="text-base sm:text-xl font-black text-[#1E1B4B]">
                {moduleId === 'ingat_objek' &&
                  'Lihat dan ingat semua objek ini! Adik boleh sentuh gambar sambil sebut namanya.'}
                {moduleId === 'apa_hilang' &&
                  'Lihat semua objek ini baik-baik! Sekejap lagi ada yang akan menyorok.'}
                {moduleId === 'ingat_susunan' &&
                  'Ingat susunan dari nombor 1 hingga akhir! Sentuh kad untuk mengira bersama.'}
                {moduleId === 'ingat_gambar' &&
                  `Lihat gambar "${m4Scene.title}" dengan tenang bersama ibu atau ayah!`}
                {moduleId === 'ingat_nombor' &&
                  'Ingat nombor dan warna setiap kad! Sentuh kad sambil sebut nombornya.'}
                {moduleId === 'ingat_cerita' &&
                  `Ibu bapa, bacakan cerita "${m6Story.title}" dengan tenang. Sentuh ayat untuk menanda bacaan.`}
              </p>
            </div>

            {/* Responsive Board + Timer / Ready Card */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left/Center Spacious Clean White Board */}
              <div className="lg:col-span-9 panel-activity-board rounded-[2.25rem] p-5 sm:p-7 flex flex-col justify-center">
                {/* MODUL 1: INGAT OBJEK (Tappable to highlight while naming!) */}
                {moduleId === 'ingat_objek' && m1Rounds[roundIdx] && (
                  <div
                    className={`grid gap-4 sm:gap-5 ${
                      m1Rounds[roundIdx].displayCards.length <= 4
                        ? 'grid-cols-2'
                        : 'grid-cols-2 sm:grid-cols-3'
                    }`}
                  >
                    {m1Rounds[roundIdx].displayCards.map((card) => {
                      const checked = tappedKeys.includes(card.uid);
                      return (
                        <button
                          key={card.uid}
                          type="button"
                          onClick={() => toggleTapRemember(card.uid)}
                          className={`relative rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer ${
                            checked
                              ? 'bg-[#FEF9C3] border-3 border-[#F59E0B] shadow-md scale-[1.02]'
                              : 'bg-[#FAF8FF] border-2 border-[#E9D5FF] hover:border-[#A78BFA]'
                          }`}
                        >
                          {checked && (
                            <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#22C55E] text-white flex items-center justify-center shadow-sm">
                              <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                            </span>
                          )}
                          <ObjectIllustration
                            id={card.objectId}
                            colorOverride={card.colorOverride}
                            className="w-22 h-22 sm:w-28 sm:h-28"
                          />
                          <span className="text-lg sm:text-2xl font-black text-[#1E1B4B] text-center">
                            {card.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* MODUL 2: APA YANG HILANG? (Tappable cards!) */}
                {moduleId === 'apa_hilang' && m2Rounds[roundIdx] && (
                  <div
                    className={`grid gap-4 sm:gap-5 ${
                      m2Rounds[roundIdx].originalIds.length <= 4
                        ? 'grid-cols-2'
                        : 'grid-cols-2 sm:grid-cols-3'
                    }`}
                  >
                    {m2Rounds[roundIdx].originalIds.map((oid) => {
                      const checked = tappedKeys.includes(oid);
                      return (
                        <button
                          key={oid}
                          type="button"
                          onClick={() => toggleTapRemember(oid)}
                          className={`relative rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer ${
                            checked
                              ? 'bg-[#FEF9C3] border-3 border-[#F59E0B] shadow-md scale-[1.02]'
                              : 'bg-[#FAF8FF] border-2 border-[#E9D5FF] hover:border-[#A78BFA]'
                          }`}
                        >
                          {checked && (
                            <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#22C55E] text-white flex items-center justify-center shadow-sm">
                              <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                            </span>
                          )}
                          <ObjectIllustration
                            id={oid}
                            className="w-22 h-22 sm:w-28 sm:h-28"
                          />
                          <span className="text-lg sm:text-2xl font-black text-[#1E1B4B]">
                            {OBJECT_MAP[oid]?.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* MODUL 3: INGAT SUSUNAN (Tappable sequence cards!) */}
                {moduleId === 'ingat_susunan' && m3Rounds[roundIdx] && (
                  <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-4">
                    {m3Rounds[roundIdx].sequence.map((tok, idx) => {
                      const key = `${tok.id}-${idx}`;
                      const checked = tappedKeys.includes(key);
                      return (
                        <React.Fragment key={key}>
                          <button
                            type="button"
                            onClick={() => toggleTapRemember(key)}
                            className={`relative rounded-3xl px-4 py-4 min-w-[112px] flex flex-col items-center gap-2 transition-all cursor-pointer ${
                              checked
                                ? 'bg-[#FEF9C3] border-3 border-[#F59E0B] shadow-md scale-105'
                                : 'bg-[#FAF8FF] border-3 border-[#DDD6FE]'
                            }`}
                          >
                            <span className="w-8 h-8 rounded-full bg-[#7C3AED] text-white text-sm font-black flex items-center justify-center tabular-nums">
                              {idx + 1}
                            </span>
                            {tok.kind === 'color' && tok.colorKey ? (
                              <ColorSwatchIcon
                                colorKey={tok.colorKey}
                                className="w-18 h-18"
                              />
                            ) : (
                              <ObjectIllustration
                                id={tok.objectId ?? tok.id}
                                className="w-18 h-18"
                              />
                            )}
                            <span className="text-base sm:text-lg font-black text-[#1E1B4B]">
                              {tok.label}
                            </span>
                          </button>
                          {idx < m3Rounds[roundIdx].sequence.length - 1 && (
                            <ArrowRight
                              className="w-6 h-6 text-[#7C3AED] stroke-[3] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}

                {/* MODUL 4: INGAT GAMBAR */}
                {moduleId === 'ingat_gambar' && (
                  <div className="space-y-3">
                    <div className="rounded-2xl overflow-hidden border-3 border-[#DDD6FE] bg-[#FAF8FF]">
                      <StorySceneIllustration sceneId={m4Scene.sceneId} />
                    </div>
                    <p className="text-center text-sm sm:text-base font-extrabold text-[#5B21B6]">
                      Ajak adik lihat: {m4Scene.parentPrompt}
                    </p>
                  </div>
                )}

                {/* MODUL 5: INGAT NOMBOR (Tappable 3D number blocks!) */}
                {moduleId === 'ingat_nombor' && m5Rounds[roundIdx] && (
                  <div className="flex flex-wrap items-center justify-center gap-4 py-4">
                    {m5Rounds[roundIdx].cards.map((card, idx) => {
                      const key = `${card.value}-${idx}`;
                      const checked = tappedKeys.includes(key);
                      return (
                        <React.Fragment key={key}>
                          <button
                            type="button"
                            onClick={() => toggleTapRemember(key)}
                            className={`rounded-3xl border-3 px-5 py-5 min-w-[126px] flex flex-col items-center gap-2 transition-transform cursor-pointer ${
                              checked ? 'scale-105 ring-4 ring-[#FACC15]' : ''
                            }`}
                            style={{
                              background: `linear-gradient(180deg, #FFFFFF 0%, ${card.color.softBg} 100%)`,
                              borderColor: card.color.hex,
                              boxShadow: `0 6px 0 ${card.color.hex}`,
                            }}
                          >
                            <span className="text-xs font-black text-[#374151] uppercase">
                              Kad {card.color.label}
                            </span>
                            <span
                              className="text-5xl font-black tabular-nums"
                              style={{color: card.color.hex}}
                            >
                              {card.value}
                            </span>
                            {card.value <= 12 && (
                              <div className="flex flex-wrap justify-center gap-1.5 max-w-[82px] mt-1">
                                {Array.from({length: card.value}).map((_, d) => (
                                  <span
                                    key={d}
                                    className="w-3 h-3 rounded-full"
                                    style={{backgroundColor: card.color.hex}}
                                  />
                                ))}
                              </div>
                            )}
                          </button>
                          {idx < m5Rounds[roundIdx].cards.length - 1 && (
                            <ArrowRight
                              className="w-5 h-5 text-[#7C3AED] stroke-[3] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}

                {/* MODUL 6: INGAT CERITA (Unhurried sentence-by-sentence highlighted story!) */}
                {moduleId === 'ingat_cerita' && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b-2 border-[#EDE9FE]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-10 h-10 rounded-full bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                          <BookOpen className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-black text-[#7C3AED] uppercase tracking-wide">
                            {m6Story.subtitle} · Tiada Had Masa
                          </p>
                          <h2 className="text-2xl sm:text-3xl font-black text-[#1E1B4B]">
                            {m6Story.title}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {m6Story.sentences.map((sentence, idx) => {
                        const isHighlighted = activeSentenceIdx === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSentenceIdx(idx)}
                            className={`w-full text-left rounded-2xl px-4 py-3.5 transition-all cursor-pointer border-2 flex items-start gap-3 ${
                              isHighlighted
                                ? 'bg-[#FEF9C3] border-[#F59E0B] shadow-sm'
                                : 'bg-[#FFFDF7] border-[#EDE9FE] hover:border-[#C4B5FD]'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-full text-sm font-black flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                                isHighlighted
                                  ? 'bg-[#EA580C] text-white'
                                  : 'bg-[#EDE9FE] text-[#6D28D9]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="text-lg sm:text-2xl font-extrabold text-[#1E1B4B] leading-relaxed">
                              {sentence}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <p className="text-xs sm:text-sm font-black text-[#6D28D9] mb-2.5 text-center">
                        Gambar Petunjuk Cerita:
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        {m6Story.visualObjectIds.map((oid) => (
                          <div
                            key={oid}
                            className="rounded-2xl bg-[#FAF8FF] border-2 border-[#DDD6FE] px-4 py-2.5 flex flex-col items-center gap-1"
                          >
                            <ObjectIllustration id={oid} className="w-14 h-14 sm:w-16 sm:h-16" />
                            <span className="text-xs sm:text-sm font-extrabold text-[#1E1B4B]">
                              {OBJECT_MAP[oid]?.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Calm Story Card (Modul 6) OR Yellow Stopwatch Card with Pause (Moduls 1–5) */}
              {moduleId === 'ingat_cerita' ? (
                <div className="lg:col-span-3 card-game-yellow rounded-[2.25rem] p-5 flex flex-col items-center justify-between gap-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="w-16 h-16 rounded-full bg-white border-3 border-[#EAB308] shadow-md flex items-center justify-center">
                      <BookOpen className="w-9 h-9 text-[#7C3AED]" aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-xl font-black text-[#3B1D06]">
                      Baca Dengan Tenang
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#713F12]">
                      Tiada masa mengejar. Tekan butang hijau apabila ibu bapa selesai
                      membaca cerita!
                    </p>
                  </div>

                  <button
                    type="button"
                    data-custom-sfx="true"
                    onClick={moveFromMemorize}
                    className="btn-game-green w-full inline-flex items-center justify-center gap-2 px-4 py-4 rounded-2xl text-lg font-black cursor-pointer"
                  >
                    <Check className="w-6 h-6 stroke-[3]" aria-hidden="true" />
                    <span>Sudah Baca, Jawab!</span>
                  </button>
                </div>
              ) : (
                <div className="lg:col-span-3 card-game-yellow rounded-[2.25rem] p-5 flex flex-col items-center justify-between gap-3 text-center">
                  <div className="flex flex-col items-center">
                    <Stopwatch3DIcon className="w-15 h-15 sm:w-17 sm:h-17 drop-shadow-md" />
                    <span className="mt-1.5 text-base font-black text-[#3B1D06]">
                      {isTimerPaused ? 'Masa Dijeda' : 'Masa'}
                    </span>
                    <span
                      className={`text-5xl sm:text-6xl font-black tabular-nums leading-none mt-0.5 ${
                        isTimerPaused
                          ? 'text-[#6D28D9]'
                          : isUrgent
                            ? 'text-[#DC2626] animate-gentle-shake'
                            : 'text-[#DC2626]'
                      }`}
                    >
                      {secondsLeft}
                    </span>
                    <span className="text-base font-black text-[#3B1D06]">saat</span>
                  </div>

                  <div
                    className="w-full h-3.5 rounded-full bg-white/80 overflow-hidden p-0.5 shadow-inner"
                    role="progressbar"
                    aria-valuenow={secondsLeft}
                    aria-valuemin={0}
                    aria-valuemax={totalSeconds}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ease-linear ${
                        isTimerPaused
                          ? 'bg-[#7C3AED]'
                          : isUrgent
                            ? 'bg-[#EF4444]'
                            : 'bg-[#22C55E]'
                      }`}
                      style={{width: `${timerRatio * 100}%`}}
                    />
                  </div>

                  <div className="w-full space-y-2">
                    <button
                      type="button"
                      data-custom-sfx="true"
                      onClick={moveFromMemorize}
                      className="btn-game-green w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-base sm:text-lg font-black cursor-pointer"
                    >
                      <Check className="w-5 h-5 stroke-[3]" aria-hidden="true" />
                      <span>Saya Sudah Ingat!</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsTimerPaused((p) => !p)}
                        className="btn-game-soft inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-2xl text-xs sm:text-sm font-black cursor-pointer"
                      >
                        {isTimerPaused ? (
                          <>
                            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                            <span>Sambung</span>
                          </>
                        ) : (
                          <>
                            <Pause className="w-4 h-4" aria-hidden="true" />
                            <span>Jeda</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSecondsLeft((s) => s + 5);
                          setTotalSeconds((t) => t + 5);
                        }}
                        className="btn-game-soft inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-2xl text-xs sm:text-sm font-black cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                        <span>+5s</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== SCREEN H: MEMORY QUESTION SCREEN ==================== */}
        {phase === 'QUESTION' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-gentle-pop">
            {/* Top Row: Soalan X / Y + Gentle "Intai Sekejap" Helper */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
              <div className="game-ribbon-purple px-7 py-2">
                <span className="title-stroke-purple text-lg sm:text-2xl font-black tabular-nums">
                  Soalan {roundIdx + 1} / {totalRounds}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setHadWrongAttemptThisRound(true);
                  setPeekSecondsLeft(3);
                }}
                className="btn-game-blue inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm sm:text-base font-black cursor-pointer"
              >
                <Eye className="w-5 h-5" aria-hidden="true" />
                <span>
                  {peekSecondsLeft > 0
                    ? `Mengintai... (${peekSecondsLeft}s)`
                    : 'Intai Sekejap (3s)'}
                </span>
              </button>
            </div>

            {/* Gentle 3-Second Peek Overlay Panel (Reduces child frustration to zero!) */}
            {peekSecondsLeft > 0 && (
              <div className="w-full max-w-4xl mb-4 rounded-3xl bg-[#FEF9C3] border-4 border-[#FACC15] p-4 sm:p-5 shadow-lg animate-gentle-pop">
                <p className="text-center text-sm sm:text-base font-black text-[#92400E] mb-3 tabular-nums">
                  Intai Sekejap! Tutup dalam {peekSecondsLeft} saat...
                </p>

                {moduleId === 'ingat_objek' && m1Rounds[roundIdx] && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {m1Rounds[roundIdx].displayCards.map((c) => (
                      <div key={c.uid} className="rounded-2xl bg-white p-2.5 flex flex-col items-center gap-1 border-2 border-[#FDE68A]">
                        <ObjectIllustration id={c.objectId} colorOverride={c.colorOverride} className="w-14 h-14" />
                        <span className="text-xs font-black text-[#1E1B4B]">{c.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {moduleId === 'apa_hilang' && m2Rounds[roundIdx] && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {m2Rounds[roundIdx].originalIds.map((oid) => (
                      <div key={oid} className="rounded-2xl bg-white p-2.5 flex flex-col items-center gap-1 border-2 border-[#FDE68A]">
                        <ObjectIllustration id={oid} className="w-14 h-14" />
                        <span className="text-xs font-black text-[#1E1B4B]">{OBJECT_MAP[oid]?.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                {moduleId === 'ingat_susunan' && m3Rounds[roundIdx] && (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {m3Rounds[roundIdx].sequence.map((tok, i) => (
                      <div key={`${tok.id}-${i}`} className="rounded-2xl bg-white px-3 py-2 flex flex-col items-center gap-1 border-2 border-[#FDE68A]">
                        <span className="text-[11px] font-black text-[#7C3AED]">#{i + 1}</span>
                        {tok.kind === 'color' && tok.colorKey ? (
                          <ColorSwatchIcon colorKey={tok.colorKey} className="w-11 h-11" />
                        ) : (
                          <ObjectIllustration id={tok.objectId ?? tok.id} className="w-11 h-11" />
                        )}
                        <span className="text-xs font-black text-[#1E1B4B]">{tok.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {moduleId === 'ingat_gambar' && (
                  <div className="max-w-lg mx-auto rounded-2xl overflow-hidden border-2 border-[#F59E0B]">
                    <StorySceneIllustration sceneId={m4Scene.sceneId} />
                  </div>
                )}

                {moduleId === 'ingat_nombor' && m5Rounds[roundIdx] && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {m5Rounds[roundIdx].cards.map((card, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-white px-4 py-2 border-2 flex flex-col items-center"
                        style={{borderColor: card.color.hex}}
                      >
                        <span className="text-[11px] font-black text-[#4B5563]">{card.color.label}</span>
                        <span className="text-3xl font-black tabular-nums" style={{color: card.color.hex}}>
                          {card.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {moduleId === 'ingat_cerita' && (
                  <div className="bg-white rounded-2xl p-4 space-y-1.5 text-left">
                    {m6Story.sentences.map((s, i) => (
                      <p key={i} className="text-sm sm:text-base font-bold text-[#1E1B4B]">
                        {s}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Bright Yellow Parent Read-Aloud Banner */}
            <div className="rounded-full bg-gradient-to-b from-[#FEF08A] to-[#FACC15] border-3 border-white shadow-[0_4px_0_#CA8A04] px-6 py-2 mb-4 text-center">
              <p className="text-sm sm:text-base font-black text-[#3B1D06] tracking-wide">
                IBU BAPA, SILA BACAKAN SOALAN INI KEPADA ANAK.
              </p>
            </div>

            {/* Crisp White/Cream Rounded Question & Picture Answer Board */}
            <div className="w-full max-w-4xl panel-activity-board rounded-[2.25rem] p-5 sm:p-8">
              <h2 className="text-center text-2xl sm:text-4xl font-black text-[#1E1B4B] leading-snug">
                {moduleId === 'ingat_objek' && m1Rounds[roundIdx]?.question}
                {moduleId === 'apa_hilang' && m2Rounds[roundIdx]?.question}
                {moduleId === 'ingat_susunan' && m3Rounds[roundIdx]?.question}
                {moduleId === 'ingat_gambar' && m4Scene.questions[roundIdx]?.question}
                {moduleId === 'ingat_nombor' && m5Rounds[roundIdx]?.question}
                {moduleId === 'ingat_cerita' && m6Story.questions[roundIdx]?.question}
              </h2>

              {/* Friendly Child Tap Cue */}
              <p className="mt-2 text-center text-sm sm:text-base font-extrabold text-[#6D28D9]">
                Adik, sentuh kad jawapan yang betul di bawah!
              </p>

              {/* MODUL 2: Show Remaining Objects + Missing Question Slots */}
              {moduleId === 'apa_hilang' && m2Rounds[roundIdx] && (
                <div className="mt-4 rounded-2xl bg-[#FAF8FF] border-2 border-[#DDD6FE] p-4">
                  <p className="text-center text-sm font-black text-[#5B21B6] mb-3">
                    Objek yang masih tinggal:
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {m2Rounds[roundIdx].remainingIds.map((oid) => (
                      <div
                        key={oid}
                        className="rounded-2xl bg-white border-2 border-[#E9D5FF] px-3 py-2 flex flex-col items-center gap-1"
                      >
                        <ObjectIllustration id={oid} className="w-12 h-12 sm:w-14 sm:h-14" />
                        <span className="text-xs font-extrabold text-[#1E1B4B]">
                          {OBJECT_MAP[oid]?.name}
                        </span>
                      </div>
                    ))}
                    {m2Rounds[roundIdx].missingIds.map((mid, i) => {
                      const isFound = foundMissingIds.includes(mid);
                      return (
                        <div
                          key={`slot-${i}`}
                          className={`rounded-2xl border-3 border-dashed px-4 py-2 flex flex-col items-center justify-center min-w-[78px] min-h-[82px] ${
                            isFound
                              ? 'bg-[#DCFCE7] border-[#16A34A]'
                              : 'bg-[#FEF9C3] border-[#EAB308]'
                          }`}
                        >
                          {isFound ? (
                            <>
                              <ObjectIllustration id={mid} className="w-12 h-12" />
                              <span className="text-xs font-black text-[#166534]">
                                {OBJECT_MAP[mid]?.name}
                              </span>
                            </>
                          ) : (
                            <>
                              <HelpCircle className="w-8 h-8 text-[#D97706]" aria-hidden="true" />
                              <span className="text-xs font-black text-[#92400E] mt-1">
                                Hilang?
                              </span>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {partialBanner && (
                <div className="mt-4 rounded-2xl bg-[#DCFCE7] border-2 border-[#22C55E] px-4 py-3 text-center text-base sm:text-lg font-black text-[#14532D]">
                  {partialBanner}
                </div>
              )}

              {/* ===== ANSWER CHOICE CARDS ===== */}

              {/* MODUL 1 OPTIONS (Spacious 3-col on Tahap 1 matching reference!) */}
              {moduleId === 'ingat_objek' && m1Rounds[roundIdx] && (
                <div
                  className={`mt-5 grid gap-4 ${
                    m1Rounds[roundIdx].options.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {m1Rounds[roundIdx].options.map((opt) => {
                    const isWrong = wrongOptionIds.includes(opt.id);
                    const isThreeCol = m1Rounds[roundIdx].options.length === 3;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-custom-sfx="true"
                        disabled={isWrong}
                        onClick={() =>
                          handleSingleChoiceAnswer(
                            opt.id,
                            m1Rounds[roundIdx].correctOptionId,
                            m1Rounds[roundIdx].explanation,
                          )
                        }
                        className={`rounded-3xl p-5 flex items-center justify-center gap-3 min-h-[120px] cursor-pointer ${
                          isThreeCol ? 'flex-col text-center' : 'flex-col sm:flex-row sm:justify-start'
                        } ${
                          isWrong
                            ? 'bg-[#F3F4F6] border-2 border-[#E5E7EB] opacity-40 cursor-not-allowed'
                            : 'choice-tile-3d'
                        }`}
                      >
                        {opt.objectId && (
                          <ObjectIllustration id={opt.objectId} className="w-20 h-20 sm:w-22 sm:h-22 shrink-0" />
                        )}
                        {opt.colorKey && (
                          <ColorSwatchIcon colorKey={opt.colorKey} className="w-18 h-18 shrink-0" />
                        )}
                        {typeof opt.numberBadge === 'number' && (
                          <span className="w-18 h-18 rounded-2xl bg-[#EDE9FE] border-3 border-[#A78BFA] text-[#5B21B6] font-black text-4xl flex items-center justify-center shrink-0 tabular-nums">
                            {opt.numberBadge}
                          </span>
                        )}
                        <span className="text-xl sm:text-2xl font-black text-[#1E1B4B]">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MODUL 2 OPTIONS */}
              {moduleId === 'apa_hilang' && m2Rounds[roundIdx] && (
                <div
                  className={`mt-5 grid gap-4 ${
                    m2Rounds[roundIdx].optionIds.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {m2Rounds[roundIdx].optionIds.map((oid) => {
                    const isWrong = wrongOptionIds.includes(oid);
                    const isFound = foundMissingIds.includes(oid);
                    return (
                      <button
                        key={oid}
                        type="button"
                        data-custom-sfx="true"
                        disabled={isWrong || isFound}
                        onClick={() => handleApaHilangPick(oid, m2Rounds[roundIdx])}
                        className={`rounded-3xl p-5 flex flex-col items-center justify-center gap-2.5 min-h-[136px] cursor-pointer ${
                          isFound
                            ? 'bg-[#DCFCE7] border-3 border-[#16A34A]'
                            : isWrong
                              ? 'bg-[#F3F4F6] border-2 border-[#E5E7EB] opacity-40 cursor-not-allowed'
                              : 'choice-tile-3d'
                        }`}
                      >
                        <ObjectIllustration id={oid} className="w-20 h-20 sm:w-22 sm:h-22" />
                        <span className="text-lg sm:text-xl font-black text-[#1E1B4B]">
                          {OBJECT_MAP[oid]?.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MODUL 3 OPTIONS */}
              {moduleId === 'ingat_susunan' && m3Rounds[roundIdx] && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {m3Rounds[roundIdx].options.map((opt) => {
                    const isWrong = wrongOptionIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-custom-sfx="true"
                        disabled={isWrong}
                        onClick={() =>
                          handleSingleChoiceAnswer(
                            opt.id,
                            m3Rounds[roundIdx].correctOptionId,
                            m3Rounds[roundIdx].explanation,
                          )
                        }
                        className={`rounded-3xl p-5 flex items-center justify-center gap-4 min-h-[108px] cursor-pointer ${
                          isWrong
                            ? 'bg-[#F3F4F6] border-2 border-[#E5E7EB] opacity-40 cursor-not-allowed'
                            : 'choice-tile-3d'
                        }`}
                      >
                        {opt.fullSequence ? (
                          <div className="flex flex-wrap items-center justify-center gap-2">
                            {opt.fullSequence.map((t, i) => (
                              <React.Fragment key={`${t.id}-${i}`}>
                                <div className="flex flex-col items-center">
                                  <ObjectIllustration
                                    id={t.objectId ?? t.id}
                                    className="w-12 h-12"
                                  />
                                  <span className="text-xs font-extrabold text-[#1E1B4B]">
                                    {t.label}
                                  </span>
                                </div>
                                {i < opt.fullSequence!.length - 1 && (
                                  <ArrowRight
                                    className="w-4 h-4 text-[#7C3AED]"
                                    aria-hidden="true"
                                  />
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        ) : (
                          <>
                            {opt.token?.kind === 'color' && opt.token.colorKey && (
                              <ColorSwatchIcon
                                colorKey={opt.token.colorKey}
                                className="w-16 h-16 shrink-0"
                              />
                            )}
                            {opt.token?.kind === 'object' && opt.token.objectId && (
                              <ObjectIllustration
                                id={opt.token.objectId}
                                className="w-18 h-18 shrink-0"
                              />
                            )}
                            <span className="text-xl sm:text-2xl font-black text-[#1E1B4B]">
                              {opt.label}
                            </span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MODUL 4 OPTIONS (Auto-enriched with 3D object icons & big number badges!) */}
              {moduleId === 'ingat_gambar' && m4Scene.questions[roundIdx] && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {m4Scene.questions[roundIdx].options.map((opt) => {
                    const currentQ = m4Scene.questions[roundIdx];
                    const isWrong = wrongOptionIds.includes(opt.id);
                    const isNumeric = /^\d+$/.test(opt.id);
                    const hasObj = Boolean(OBJECT_MAP[opt.id]);

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-custom-sfx="true"
                        disabled={isWrong}
                        onClick={() =>
                          handleSingleChoiceAnswer(
                            opt.id,
                            currentQ.correctId,
                            currentQ.explanation,
                          )
                        }
                        className={`rounded-3xl p-5 flex items-center justify-center sm:justify-start gap-4 min-h-[100px] cursor-pointer ${
                          isWrong
                            ? 'bg-[#F3F4F6] border-2 border-[#E5E7EB] opacity-40 cursor-not-allowed'
                            : 'choice-tile-3d'
                        }`}
                      >
                        {opt.colorKey && (
                          <ColorSwatchIcon
                            colorKey={opt.colorKey}
                            className="w-15 h-15 shrink-0"
                          />
                        )}
                        {!opt.colorKey && hasObj && (
                          <ObjectIllustration
                            id={opt.id}
                            className="w-16 h-16 shrink-0"
                          />
                        )}
                        {!opt.colorKey && !hasObj && isNumeric && (
                          <span className="w-15 h-15 rounded-2xl bg-[#FEF08A] border-3 border-[#F59E0B] text-[#713F12] font-black text-3xl flex items-center justify-center shrink-0 tabular-nums">
                            {opt.id}
                          </span>
                        )}
                        <span className="text-xl sm:text-2xl font-black text-[#1E1B4B]">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MODUL 5 OPTIONS */}
              {moduleId === 'ingat_nombor' && m5Rounds[roundIdx] && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {m5Rounds[roundIdx].options.map((opt) => {
                    const isWrong = wrongOptionIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-custom-sfx="true"
                        disabled={isWrong}
                        onClick={() =>
                          handleSingleChoiceAnswer(
                            opt.id,
                            m5Rounds[roundIdx].correctOptionId,
                            m5Rounds[roundIdx].explanation,
                          )
                        }
                        className={`rounded-3xl p-5 flex items-center justify-center text-center min-h-[104px] cursor-pointer ${
                          isWrong
                            ? 'bg-[#F3F4F6] border-2 border-[#E5E7EB] opacity-40 cursor-not-allowed'
                            : 'choice-tile-3d'
                        }`}
                      >
                        <span
                          className={`font-black tabular-nums ${
                            opt.sequence
                              ? 'text-2xl sm:text-3xl text-[#1E1B4B] tracking-wide'
                              : 'text-4xl sm:text-5xl text-[#6D28D9]'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* MODUL 6: INGAT CERITA OPTIONS (With 3D icons & auto number badges!) */}
              {moduleId === 'ingat_cerita' && m6Story.questions[roundIdx] && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {m6Story.questions[roundIdx].options.map((opt) => {
                    const currentQ = m6Story.questions[roundIdx];
                    const isWrong = wrongOptionIds.includes(opt.id);
                    const isNumeric = /^\d+$/.test(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-custom-sfx="true"
                        disabled={isWrong}
                        onClick={() =>
                          handleSingleChoiceAnswer(
                            opt.id,
                            currentQ.correctId,
                            currentQ.explanation,
                          )
                        }
                        className={`rounded-3xl p-5 flex items-center justify-center sm:justify-start gap-4 min-h-[104px] cursor-pointer ${
                          isWrong
                            ? 'bg-[#F3F4F6] border-2 border-[#E5E7EB] opacity-40 cursor-not-allowed'
                            : 'choice-tile-3d'
                        }`}
                      >
                        {opt.objectId && (
                          <ObjectIllustration id={opt.objectId} className="w-18 h-18 shrink-0" />
                        )}
                        {opt.colorKey && (
                          <ColorSwatchIcon colorKey={opt.colorKey} className="w-15 h-15 shrink-0" />
                        )}
                        {!opt.objectId && !opt.colorKey && isNumeric && (
                          <span className="w-15 h-15 rounded-2xl bg-[#FEF08A] border-3 border-[#F59E0B] text-[#713F12] font-black text-3xl flex items-center justify-center shrink-0 tabular-nums">
                            {opt.id}
                          </span>
                        )}
                        <span className="text-xl sm:text-2xl font-black text-[#1E1B4B]">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </FantasyGardenShell>
  );
};
