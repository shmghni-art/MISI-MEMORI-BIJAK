import {useCallback, useEffect, useRef, useState} from 'react';
import {MainMenuScreen} from './components/MainMenuScreen';
import {ModuleHub} from './components/ModuleHub';
import {OfflineGuideView} from './components/OfflineGuideView';
import {OfflineIndicator} from './components/PWAControls';
import {ParentInstructionScreen} from './components/ParentInstructionScreen';
import {ProgressMapScreen} from './components/ProgressMapScreen';
import {ProgressView} from './components/ProgressView';
import {SettingsScreen} from './components/SettingsScreen';
import {SplashScreen} from './components/SplashScreen';
import {WelcomeView} from './components/WelcomeView';
import {ModulePlayer} from './components/games/ModulePlayer';
import type {
  AppScreen,
  DifficultyLevel,
  ModuleId,
  MusicVolume,
  StoredProgress,
  TimerPreset,
} from './types/game';
import {
  playButtonClick,
  setBackgroundMusicVolume,
  stopBackgroundMusic,
  suspendAudioEngine,
  syncBackgroundMusic,
  unlockAudioEngine,
} from './utils/sound';
import {
  claimMapChest,
  createDefaultProgress,
  hydrateProgressFromIndexedDB,
  loadProgress,
  recordCompletedSession,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('ingat_objek');
  const [progress, setProgress] = useState<StoredProgress>(() =>
    loadProgress(),
  );

  // Refs synced for universal button SFX, Android back button + safe BGM unlock
  const screenRef = useRef<AppScreen>(screen);
  const soundEnabledRef = useRef(progress.settings.soundEnabled);
  const musicEnabledRef = useRef(progress.settings.musicEnabled);
  const musicVolumeRef = useRef(progress.settings.musicVolume);
  const hasUnlockedAudioRef = useRef(false);

  screenRef.current = screen;
  soundEnabledRef.current = progress.settings.soundEnabled;
  musicEnabledRef.current = progress.settings.musicEnabled;
  musicVolumeRef.current = progress.settings.musicVolume;

  // Reconcile IndexedDB with localStorage on boot (restores saved data if localStorage was evicted)
  useEffect(() => {
    let active = true;
    hydrateProgressFromIndexedDB(progress).then((recovered) => {
      if (active && recovered) {
        setProgress(recovered);
      }
    });
    return () => {
      active = false;
    };
    // Run once on startup using initial localStorage snapshot
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleFirstPointer = () => {
      unlockAudioEngine();
      if (!hasUnlockedAudioRef.current) {
        hasUnlockedAudioRef.current = true;
        if (musicEnabledRef.current) {
          syncBackgroundMusic(true, musicVolumeRef.current);
        }
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest('button');

      handleFirstPointer();

      if (!btn || btn.disabled) return;
      if (btn.getAttribute('data-custom-sfx') === 'true') return;

      playButtonClick(soundEnabledRef.current);
    };

    const pauseForBackground = () => {
      stopBackgroundMusic();
      suspendAudioEngine();
    };

    const resumeFromForeground = () => {
      if (
        !document.hidden &&
        hasUnlockedAudioRef.current &&
        musicEnabledRef.current
      ) {
        unlockAudioEngine();
        syncBackgroundMusic(true, musicVolumeRef.current);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseForBackground();
      } else {
        resumeFromForeground();
      }
    };

    // Android hardware/gesture Back button bridge (invoked by MainActivity.java)
    const win = window as unknown as {__handleAndroidBack?: () => boolean};
    win.__handleAndroidBack = () => {
      const current = screenRef.current;
      if (current === 'play') {
        playButtonClick(soundEnabledRef.current);
        setScreen('modules');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return true;
      }
      if (
        current === 'modules' ||
        current === 'progress' ||
        current === 'guide' ||
        current === 'settings' ||
        current === 'map'
      ) {
        playButtonClick(soundEnabledRef.current);
        setScreen('menu');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return true;
      }
      if (current === 'parent_intro') {
        playButtonClick(soundEnabledRef.current);
        setScreen('welcome');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return true;
      }
      return false;
    };

    document.addEventListener('pointerdown', handleFirstPointer, {
      capture: true,
      passive: true,
    });
    document.addEventListener('click', handleGlobalClick, true);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', pauseForBackground);
    window.addEventListener('pageshow', resumeFromForeground);
    return () => {
      delete win.__handleAndroidBack;
      document.removeEventListener('pointerdown', handleFirstPointer, true);
      document.removeEventListener('click', handleGlobalClick, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', pauseForBackground);
      window.removeEventListener('pageshow', resumeFromForeground);
      pauseForBackground();
    };
  }, []);

  const handleNavigate = useCallback((nextScreen: AppScreen) => {
    setScreen(nextScreen);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleSelectModule = useCallback((moduleId: ModuleId) => {
    setActiveModuleId(moduleId);
    setScreen('play');
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleChangeTimerPreset = (preset: TimerPreset) => {
    const updated: StoredProgress = {
      ...progress,
      settings: {...progress.settings, timerPreset: preset},
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleToggleSound = () => {
    const nextSound = !progress.settings.soundEnabled;
    if (nextSound) {
      playButtonClick(true);
    }
    const updated: StoredProgress = {
      ...progress,
      settings: {...progress.settings, soundEnabled: nextSound},
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleToggleMusic = () => {
    const nextMusic = !progress.settings.musicEnabled;
    hasUnlockedAudioRef.current = true;
    syncBackgroundMusic(nextMusic, progress.settings.musicVolume);
    const updated: StoredProgress = {
      ...progress,
      settings: {...progress.settings, musicEnabled: nextMusic},
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleChangeMusicVolume = (vol: MusicVolume) => {
    setBackgroundMusicVolume(vol);
    const updated: StoredProgress = {
      ...progress,
      settings: {...progress.settings, musicVolume: vol},
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleUpdateChildName = (name: string) => {
    const updated: StoredProgress = {
      ...progress,
      childName: name,
    };
    setProgress(updated);
    saveProgress(updated);
  };

  const handleCompleteSession = (
    moduleId: ModuleId,
    level: DifficultyLevel,
    score: number,
    total: number,
    wrongCount: number,
    stars: 1 | 2 | 3,
  ) => {
    const updated = recordCompletedSession(
      progress,
      moduleId,
      level,
      score,
      total,
      wrongCount,
      stars,
    );
    setProgress(updated);
  };

  const handleClaimChest = (chestId: number) => {
    const updated = claimMapChest(progress, chestId);
    setProgress(updated);
  };

  const handleResetProgress = () => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    saveProgress(fresh);
    syncBackgroundMusic(fresh.settings.musicEnabled, fresh.settings.musicVolume);
  };

  const handleRestoreProgress = (restored: StoredProgress) => {
    setProgress(restored);
    saveProgress(restored);
    syncBackgroundMusic(
      restored.settings.musicEnabled,
      restored.settings.musicVolume,
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Screen A: Splash Screen */}
      {screen === 'splash' && (
        <SplashScreen onFinish={() => handleNavigate('welcome')} />
      )}

      {/* Screen B: Welcome Screen */}
      {screen === 'welcome' && (
        <WelcomeView
          totalStars={progress.totalStars}
          totalSessions={progress.totalSessions}
          soundEnabled={progress.settings.soundEnabled}
          musicEnabled={progress.settings.musicEnabled}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
          onStartPlay={() => handleNavigate('parent_intro')}
          onSkipToMenu={() => handleNavigate('menu')}
        />
      )}

      {/* Screen C: Parent Instruction Screen */}
      {screen === 'parent_intro' && (
        <ParentInstructionScreen
          soundEnabled={progress.settings.soundEnabled}
          musicEnabled={progress.settings.musicEnabled}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
          onBack={() => handleNavigate('welcome')}
          onContinueToMenu={() => handleNavigate('menu')}
        />
      )}

      {/* Screen D: Main Menu */}
      {screen === 'menu' && (
        <MainMenuScreen
          progress={progress}
          onGoWelcome={() => handleNavigate('welcome')}
          onOpenModules={() => handleNavigate('modules')}
          onOpenProgress={() => handleNavigate('progress')}
          onOpenGuide={() => handleNavigate('guide')}
          onOpenSettings={() => handleNavigate('settings')}
          onOpenMap={() => handleNavigate('map')}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
        />
      )}

      {/* Screen E: Module Selection Screen */}
      {screen === 'modules' && (
        <ModuleHub
          progress={progress}
          onSelectModule={handleSelectModule}
          onBackToMenu={() => handleNavigate('menu')}
          onOpenMap={() => handleNavigate('map')}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
        />
      )}

      {/* Screens F, G, H, I, J, K: Level Selection, Activity, Question, Correct, Wrong, Completion */}
      {screen === 'play' && (
        <ModulePlayer
          key={activeModuleId}
          moduleId={activeModuleId}
          moduleProgress={progress.modules[activeModuleId]}
          timerPreset={progress.settings.timerPreset}
          soundEnabled={progress.settings.soundEnabled}
          musicEnabled={progress.settings.musicEnabled}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
          onCompleteSession={handleCompleteSession}
          onSelectNextModule={handleSelectModule}
          onBackToModules={() => handleNavigate('modules')}
          onBackToMenu={() => handleNavigate('menu')}
        />
      )}

      {/* Screen L: Performance Screen */}
      {screen === 'progress' && (
        <ProgressView
          progress={progress}
          onSelectModule={handleSelectModule}
          onOpenMap={() => handleNavigate('map')}
          onBackToMenu={() => handleNavigate('menu')}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
        />
      )}

      {/* Screen M: Parent Guide Screen */}
      {screen === 'guide' && (
        <OfflineGuideView
          soundEnabled={progress.settings.soundEnabled}
          musicEnabled={progress.settings.musicEnabled}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
          onBackToMenu={() => handleNavigate('menu')}
          onStartModules={() => handleNavigate('modules')}
          onSelectModule={handleSelectModule}
        />
      )}

      {/* Screen N: Settings Screen */}
      {screen === 'settings' && (
        <SettingsScreen
          progress={progress}
          onUpdateChildName={handleUpdateChildName}
          onChangeTimerPreset={handleChangeTimerPreset}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
          onChangeMusicVolume={handleChangeMusicVolume}
          onResetProgress={handleResetProgress}
          onRestoreProgress={handleRestoreProgress}
          onBackToMenu={() => handleNavigate('menu')}
        />
      )}

      {/* Screen O: Progress Map Screen */}
      {screen === 'map' && (
        <ProgressMapScreen
          progress={progress}
          onSelectModule={handleSelectModule}
          onClaimChest={handleClaimChest}
          onBackToMenu={() => handleNavigate('menu')}
          onToggleSound={handleToggleSound}
          onToggleMusic={handleToggleMusic}
        />
      )}

      <OfflineIndicator />

      {/* Subtle non-intrusive brand watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed bottom-2 right-3 z-30 text-[11px] font-extrabold tracking-wide text-white/65 drop-shadow-[0_1px_2px_rgba(30,27,75,0.5)]"
      >
        MindaNova
      </div>
    </div>
  );
}
