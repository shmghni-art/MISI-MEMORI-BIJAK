import React from 'react';
import {ArrowLeft, Home, Map, Music, Settings, Volume2, VolumeX} from 'lucide-react';
import fantasyGardenBg from '../assets/images/fantasy_garden_bg_1796379331577.jpg';
import type {ModuleId} from '../types/game';
import {ObjectIllustration} from './illustrations/ObjectIcons';

/* ============================================================================
   UNIFIED FANTASY GARDEN WORLD SHELL
   - variant="garden": Full colorful 3D fantasy garden + castle backdrop
   - variant="activity": Calm soft lavender-blue focus arena for memory exercises
   ============================================================================ */
interface FantasyGardenShellProps {
  variant?: 'garden' | 'activity';
  children: React.ReactNode;
}

export const FantasyGardenShell: React.FC<FantasyGardenShellProps> = ({
  variant = 'garden',
  children,
}) => {
  if (variant === 'activity') {
    return (
      <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#A78BFA] via-[#DDD6FE] to-[#C4B5FD]">
        {/* Subtle distant blurred garden bokeh along bottom edge so identity stays unified without distracting the child */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 opacity-20 bg-cover bg-center"
          style={{backgroundImage: `url(${fantasyGardenBg})`}}
        />
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Fixed Fantasy Garden 3D Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{backgroundImage: `url(${fantasyGardenBg})`}}
      />
      {/* Gentle luminous sky veil so text & 3D cards always pop with crisp WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#38BDF8]/20 via-transparent to-[#16A34A]/15"
      />
      <div className="relative z-10 min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
};

/* ============================================================================
   SIGNATURE PURPLE CURVED 3D RIBBON HEADER BAR
   Strictly matches the circular orange back/home + purple ribbon + right controls
   ============================================================================ */
interface GameRibbonHeaderProps {
  title: string;
  leftAction?: 'back' | 'home' | 'none';
  onLeftClick?: () => void;
  leftLabel?: string;
  icon?: React.ReactNode;
  showSettingsButton?: boolean;
  onSettingsClick?: () => void;
  showMapButton?: boolean;
  onMapClick?: () => void;
  soundEnabled?: boolean;
  musicEnabled?: boolean;
  onToggleSound?: () => void;
  onToggleMusic?: () => void;
}

export const GameRibbonHeader: React.FC<GameRibbonHeaderProps> = ({
  title,
  leftAction = 'back',
  onLeftClick,
  leftLabel,
  icon,
  showSettingsButton = false,
  onSettingsClick,
  showMapButton = false,
  onMapClick,
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
}) => {
  return (
    <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-2">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Circular 3D Action Button */}
        <div className="flex items-center gap-2 shrink-0 min-w-[52px]">
          {leftAction !== 'none' && onLeftClick && (
            <button
              type="button"
              onClick={onLeftClick}
              aria-label={
                leftLabel ??
                (leftAction === 'home' ? 'Ke Menu Utama' : 'Kembali')
              }
              className="btn-circle-orange w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {leftAction === 'home' ? (
                <Home className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.75]" aria-hidden="true" />
              ) : (
                <ArrowLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[3]" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {/* Center Signature Purple 3D Ribbon */}
        <div className="game-ribbon-purple px-5 sm:px-9 py-2.5 sm:py-3 flex items-center justify-center gap-2.5 sm:gap-3.5 max-w-[68%] sm:max-w-none">
          {icon && <span className="shrink-0 flex items-center">{icon}</span>}
          <h1 className="title-stroke-purple text-xl sm:text-3xl font-black tracking-tight text-center leading-tight truncate">
            {title}
          </h1>
        </div>

        {/* Right Circular 3D Quick Controls */}
        <div className="flex items-center justify-end gap-2 shrink-0 min-w-[52px]">
          {showMapButton && onMapClick && (
            <button
              type="button"
              onClick={onMapClick}
              aria-label="Peta Perkembangan"
              title="Peta Perkembangan"
              className="btn-circle-blue w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Map className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" aria-hidden="true" />
            </button>
          )}

          {onToggleMusic && typeof musicEnabled === 'boolean' && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicEnabled ? 'Senyapkan muzik latar' : 'Mainkan muzik latar'}
              title={musicEnabled ? 'Muzik: Hidup' : 'Muzik: Mati'}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer transition-opacity ${
                musicEnabled ? 'btn-circle-orange' : 'btn-game-soft opacity-80'
              }`}
            >
              <Music className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
            </button>
          )}

          {onToggleSound && typeof soundEnabled === 'boolean' && (
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Matikan kesan bunyi' : 'Hidupkan kesan bunyi'}
              title={soundEnabled ? 'Bunyi: Hidup' : 'Bunyi: Mati'}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer transition-opacity ${
                soundEnabled ? 'btn-circle-blue' : 'btn-game-soft opacity-80'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 stroke-[2.6]" aria-hidden="true" />
              )}
            </button>
          )}

          {showSettingsButton && onSettingsClick && (
            <button
              type="button"
              onClick={onSettingsClick}
              aria-label="Tetapan Permainan"
              title="Tetapan"
              className="btn-circle-purple w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Settings className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

/* ============================================================================
   3D PINK BRAIN ICON & STACKED "MISI MEMORI BIJAK" GAME LOGO
   ============================================================================ */
export const Brain3DIcon: React.FC<{className?: string}> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 80 68" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="brainPinkL" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#FBCFE8" />
        <stop offset="45%" stopColor="#F472B6" />
        <stop offset="100%" stopColor="#BE185D" />
      </radialGradient>
      <radialGradient id="brainPinkR" cx="65%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#FBCFE8" />
        <stop offset="45%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#9D174D" />
      </radialGradient>
      <filter id="brainShadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#4C1D95" floodOpacity="0.38" />
      </filter>
    </defs>
    <g filter="url(#brainShadow)">
      {/* Left Hemisphere */}
      <path
        d="M39 14 C34 8, 22 9, 18 17 C11 19, 9 29, 14 36 C10 43, 15 54, 25 54 C28 59, 36 58, 39 52 Z"
        fill="url(#brainPinkL)"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Right Hemisphere */}
      <path
        d="M41 14 C46 8, 58 9, 62 17 C69 19, 71 29, 66 36 C70 43, 65 54, 55 54 C52 59, 44 58, 41 52 Z"
        fill="url(#brainPinkR)"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Soft folds */}
      <path
        d="M24 23 C28 21, 32 24, 31 28 M21 34 C25 32, 30 35, 29 40 M25 46 C29 45, 33 47, 34 44"
        fill="none"
        stroke="#9D174D"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M56 23 C52 21, 48 24, 49 28 M59 34 C55 32, 50 35, 51 40 M55 46 C51 45, 47 47, 46 44"
        fill="none"
        stroke="#831843"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Glossy highlights */}
      <ellipse cx="26" cy="18" rx="6" ry="3.2" fill="#FFFFFF" opacity="0.55" transform="rotate(-18 26 18)" />
      <ellipse cx="54" cy="18" rx="6" ry="3.2" fill="#FFFFFF" opacity="0.5" transform="rotate(18 54 18)" />
      {/* Sparkle stars */}
      <circle cx="10" cy="14" r="3" fill="#FEF08A" />
      <circle cx="71" cy="14" r="3.5" fill="#FEF08A" />
    </g>
  </svg>
);

export const GameLogoStack: React.FC<{compact?: boolean}> = ({compact = false}) => (
  <div className="flex flex-col items-center select-none text-center">
    <Brain3DIcon
      className={
        compact
          ? 'w-14 h-12 sm:w-16 sm:h-14 -mb-1 animate-float-slow'
          : 'w-20 h-16 sm:w-24 sm:h-20 -mb-2 animate-float-slow'
      }
    />
    <div className="flex flex-col items-center leading-[0.92] tracking-tight font-black">
      <span
        className={`logo-word-misi ${
          compact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-6xl'
        }`}
      >
        MISI
      </span>
      <span
        className={`logo-word-memori ${
          compact ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-7xl'
        }`}
      >
        MEMORI
      </span>
      <span
        className={`logo-word-bijak ${
          compact ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-7xl'
        }`}
      >
        BIJAK
      </span>
    </div>
  </div>
);

/* ============================================================================
   DISTINCTIVE 3D CARTOON ICONS FOR ALL 6 MODULES & MENU CARDS
   Matches reference collage (Apple, Puzzle Cube ?, Colored Blocks, Picture Frame,
   1-2-3 Blocks, Open Storybook, Gamepad, Bar Chart, Guide Book, Gear)
   ============================================================================ */
export const Module3DBadgeIcon: React.FC<{
  moduleId: ModuleId;
  className?: string;
}> = ({moduleId, className = 'w-16 h-16'}) => {
  if (moduleId === 'ingat_objek') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-white p-1 shadow-[0_3px_0_rgba(76,29,149,0.22)] border-2 border-white shrink-0 ${className}`}
        aria-hidden="true"
      >
        <ObjectIllustration id="epal" className="w-full h-full" />
      </span>
    );
  }

  if (moduleId === 'apa_hilang') {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="cubeRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
        </defs>
        <ellipse cx="38" cy="70" rx="22" ry="6" fill="#000" opacity="0.14" />
        {/* 3D Isometric Cube */}
        <polygon points="34,14 56,26 34,38 12,26" fill="url(#cubeTop)" stroke="#FFF" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="12,26 34,38 34,64 12,52" fill="url(#cubeLeft)" stroke="#FFF" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="56,26 34,38 34,64 56,52" fill="url(#cubeRight)" stroke="#FFF" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Big Pink 3D Question Mark */}
        <text
          x="59"
          y="42"
          textAnchor="middle"
          fontSize="34"
          fontWeight="900"
          fill="#EC4899"
          stroke="#FFFFFF"
          strokeWidth="4"
          paintOrder="stroke"
        >
          ?
        </text>
      </svg>
    );
  }

  if (moduleId === 'ingat_susunan') {
    return (
      <svg viewBox="0 0 84 80" className={className} aria-hidden="true">
        <ellipse cx="42" cy="68" rx="32" ry="6" fill="#000" opacity="0.14" />
        {/* Yellow block (small) */}
        <rect x="7" y="38" width="20" height="24" rx="6" fill="#FACC15" stroke="#FFF" strokeWidth="2.5" />
        <rect x="10" y="41" width="14" height="5" rx="2.5" fill="#FFF" opacity="0.45" />
        {/* Red block (tall) */}
        <rect x="31" y="20" width="22" height="42" rx="6" fill="#EF4444" stroke="#FFF" strokeWidth="2.5" />
        <rect x="34" y="24" width="16" height="6" rx="3" fill="#FFF" opacity="0.42" />
        {/* Green block (medium) */}
        <rect x="57" y="28" width="20" height="34" rx="6" fill="#22C55E" stroke="#FFF" strokeWidth="2.5" />
        <rect x="60" y="32" width="14" height="5" rx="2.5" fill="#FFF" opacity="0.42" />
      </svg>
    );
  }

  if (moduleId === 'ingat_gambar') {
    return (
      <svg viewBox="0 0 84 80" className={className} aria-hidden="true">
        <ellipse cx="42" cy="70" rx="28" ry="5" fill="#000" opacity="0.14" />
        <rect x="10" y="14" width="64" height="50" rx="11" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="15" y="19" width="54" height="40" rx="7" fill="#BAE6FD" />
        <circle cx="56" cy="29" r="6" fill="#FDE047" />
        <path d="M15 52 L32 33 L46 47 L55 39 L69 52 L69 59 L15 59 Z" fill="#22C55E" />
        <path d="M27 38 L32 33 L37 38 Z" fill="#FFFFFF" opacity="0.85" />
      </svg>
    );
  }

  if (moduleId === 'ingat_nombor') {
    return (
      <svg viewBox="0 0 86 80" className={className} aria-hidden="true">
        <ellipse cx="43" cy="68" rx="32" ry="5" fill="#000" opacity="0.14" />
        {/* 1 */}
        <rect x="5" y="22" width="24" height="36" rx="7" fill="#22C55E" stroke="#FFF" strokeWidth="2.5" />
        <text x="17" y="48" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFF">1</text>
        {/* 2 */}
        <rect x="31" y="18" width="24" height="40" rx="7" fill="#3B82F6" stroke="#FFF" strokeWidth="2.5" />
        <text x="43" y="46" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFF">2</text>
        {/* 3 */}
        <rect x="57" y="22" width="24" height="36" rx="7" fill="#EC4899" stroke="#FFF" strokeWidth="2.5" />
        <text x="69" y="48" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFF">3</text>
      </svg>
    );
  }

  // ingat_cerita — Open 3D Golden Storybook
  return (
    <svg viewBox="0 0 86 80" className={className} aria-hidden="true">
      <ellipse cx="43" cy="69" rx="30" ry="5" fill="#000" opacity="0.15" />
      {/* Cover */}
      <path d="M9 24 Q26 16 43 26 Q60 16 77 24 L77 61 Q60 54 43 62 Q26 54 9 61 Z" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
      {/* Pages */}
      <path d="M14 22 Q28 15 43 24 L43 56 Q28 49 14 55 Z" fill="#FFFDF5" stroke="#E5D5B5" strokeWidth="1.5" />
      <path d="M72 22 Q58 15 43 24 L43 56 Q58 49 72 55 Z" fill="#FFF7E2" stroke="#E5D5B5" strokeWidth="1.5" />
      {/* Tiny story lines & golden star */}
      <line x1="20" y1="31" x2="36" y2="33" stroke="#A78BFA" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="20" y1="39" x2="35" y2="41" stroke="#F472B6" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="20" y1="47" x2="32" y2="48" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M58 29 L60 34 L65 34.5 L61 38 L62.2 43 L58 40.3 L53.8 43 L55 38 L51 34.5 L56 34 Z" fill="#FACC15" stroke="#D97706" strokeWidth="1.2" />
    </svg>
  );
};

export const Menu3DIcon: React.FC<{
  kind: 'gamepad' | 'chart' | 'book' | 'gear' | 'map';
  className?: string;
}> = ({kind, className = 'w-16 h-16'}) => {
  if (kind === 'gamepad') {
    return (
      <svg viewBox="0 0 84 68" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="gpBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <path
          d="M22 16 H62 C72 16 78 26 76 42 C74 54 64 58 58 50 L52 44 H32 L26 50 C20 58 10 54 8 42 C6 26 12 16 22 16 Z"
          fill="url(#gpBlue)"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="21" y="25" width="6" height="16" rx="2.5" fill="#FEF08A" />
        <rect x="16" y="30" width="16" height="6" rx="2.5" fill="#FEF08A" />
        <circle cx="56" cy="28" r="4" fill="#4ADE80" />
        <circle cx="64" cy="35" r="4" fill="#F472B6" />
        <circle cx="50" cy="35" r="4" fill="#FACC15" />
      </svg>
    );
  }

  if (kind === 'chart') {
    return (
      <svg viewBox="0 0 80 72" className={className} aria-hidden="true">
        <rect x="10" y="36" width="16" height="26" rx="5" fill="#FACC15" stroke="#FFF" strokeWidth="3" />
        <rect x="32" y="24" width="16" height="38" rx="5" fill="#38BDF8" stroke="#FFF" strokeWidth="3" />
        <rect x="54" y="10" width="16" height="52" rx="5" fill="#22C55E" stroke="#FFF" strokeWidth="3" />
      </svg>
    );
  }

  if (kind === 'book') {
    return <Module3DBadgeIcon moduleId="ingat_cerita" className={className} />;
  }

  if (kind === 'map') {
    return (
      <svg viewBox="0 0 84 72" className={className} aria-hidden="true">
        <polygon points="8,18 30,10 54,18 76,10 76,56 54,64 30,56 8,64" fill="#BBF7D0" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" />
        <polygon points="30,10 54,18 54,64 30,56" fill="#86EFAC" />
        <path d="M18 52 Q36 30 48 40 T68 24" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 0" />
        <circle cx="20" cy="50" r="5" fill="#EF4444" stroke="#FFF" strokeWidth="2" />
        <circle cx="66" cy="24" r="6" fill="#9333EA" stroke="#FFF" strokeWidth="2" />
      </svg>
    );
  }

  // gear
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gearGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <path
        d="M34 10 H46 L49 19 C52 20 55 21 57 23 L66 19 L72 29 L65 36 C66 39 66 41 65 44 L72 51 L66 61 L57 57 C55 59 52 60 49 61 L46 70 H34 L31 61 C28 60 25 59 23 57 L14 61 L8 51 L15 44 C14 41 14 39 15 36 L8 29 L14 19 L23 23 C25 21 28 20 31 19 Z"
        fill="url(#gearGrad)"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="40" r="13" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="3.5" />
    </svg>
  );
};
