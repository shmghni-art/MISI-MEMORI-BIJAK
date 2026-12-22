import React, {useId} from 'react';
import objectsAnimalsImg from '../../assets/images/objects_3d_animals_1797913913459.jpg';
import objectsFruitsCakeImg from '../../assets/images/objects_3d_fruits_cake_1797913912154.jpg';
import objectsItemsNatureImg from '../../assets/images/objects_3d_items_nature_1797913911421.jpg';
import objectsVehiclesToysImg from '../../assets/images/objects_3d_vehicles_toys_1797913914705.jpg';
import objectBungaImg from '../../assets/images/object_3d_bunga_1797913917299.jpg';
import objectMatahariImg from '../../assets/images/object_3d_matahari_1797913917640.jpg';
import type {ObjectColorKey} from '../../types/game';

interface Palette3D {
  highlight: string;
  main: string;
  midShadow: string;
  shadow: string;
  rim: string;
  bounce: string;
}

const PALETTE_3D: Record<ObjectColorKey, Palette3D> = {
  merah: {
    highlight: '#FF9E9E',
    main: '#EF4444',
    midShadow: '#DC2626',
    shadow: '#991B1B',
    rim: '#FECACA',
    bounce: '#FCA5A5',
  },
  biru: {
    highlight: '#93C5FD',
    main: '#2563EB',
    midShadow: '#1D4ED8',
    shadow: '#1E3A8A',
    rim: '#DBEAFE',
    bounce: '#60A5FA',
  },
  kuning: {
    highlight: '#FEF9C3',
    main: '#FACC15',
    midShadow: '#EAB308',
    shadow: '#A16207',
    rim: '#FEF08A',
    bounce: '#FDE047',
  },
  hijau: {
    highlight: '#86EFAC',
    main: '#22C55E',
    midShadow: '#16A34A',
    shadow: '#14532D',
    rim: '#DCFCE7',
    bounce: '#4ADE80',
  },
  ungu: {
    highlight: '#E9D5FF',
    main: '#9333EA',
    midShadow: '#7E22CE',
    shadow: '#4C1D95',
    rim: '#F3E8FF',
    bounce: '#C084FC',
  },
  jingga: {
    highlight: '#FED7AA',
    main: '#F97316',
    midShadow: '#EA580C',
    shadow: '#9A3412',
    rim: '#FFEDD5',
    bounce: '#FDBA74',
  },
  coklat: {
    highlight: '#E7C29E',
    main: '#A1622B',
    midShadow: '#854D1E',
    shadow: '#4E2A0D',
    rim: '#F3D5B5',
    bounce: '#C68B59',
  },
};

type ObjectSpriteSpec =
  | {
      kind: 'grid';
      src: string;
      cols: 3;
      rows: 2;
      col: 0 | 1 | 2;
      row: 0 | 1;
      zoom: number;
      defaultColor: ObjectColorKey;
      filter: string;
    }
  | {
      kind: 'solo';
      src: string;
      zoom: number;
      defaultColor: ObjectColorKey;
      filter: string;
    };

/* ============================================================================
   ALL 26 GAME OBJECTS — REALISTIC SIMPLE 3D STUDIO RENDERS (100% OFFLINE LOCAL)
   Each grid cell uses precise inset zoom so any cell edge is clipped cleanly
   and pure white studio backgrounds blend seamlessly via mix-blend-multiply.
   ============================================================================ */
const STUDIO_FILTER_WHITE = 'brightness(1.03) contrast(1.05)';
const STUDIO_FILTER_PURE = 'brightness(1.01) contrast(1.03)';

const OBJECT_3D_SPRITES: Record<string, ObjectSpriteSpec> = {
  // Buah-buahan & Makanan (Sheet 1: 3x2)
  epal: {
    kind: 'grid',
    src: objectsFruitsCakeImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 0,
    zoom: 1.09,
    defaultColor: 'merah',
    filter: STUDIO_FILTER_WHITE,
  },
  pisang: {
    kind: 'grid',
    src: objectsFruitsCakeImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 0,
    zoom: 1.09,
    defaultColor: 'kuning',
    filter: STUDIO_FILTER_WHITE,
  },
  oren: {
    kind: 'grid',
    src: objectsFruitsCakeImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 0,
    zoom: 1.09,
    defaultColor: 'jingga',
    filter: STUDIO_FILTER_WHITE,
  },
  anggur: {
    kind: 'grid',
    src: objectsFruitsCakeImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 1,
    zoom: 1.09,
    defaultColor: 'ungu',
    filter: STUDIO_FILTER_WHITE,
  },
  tembikai: {
    kind: 'grid',
    src: objectsFruitsCakeImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 1,
    zoom: 1.09,
    defaultColor: 'hijau',
    filter: STUDIO_FILTER_WHITE,
  },
  kek: {
    kind: 'grid',
    src: objectsFruitsCakeImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 1,
    zoom: 1.09,
    defaultColor: 'kuning',
    filter: STUDIO_FILTER_WHITE,
  },

  // Haiwan (Sheet 2: 3x2 — seamless white studio)
  kucing: {
    kind: 'grid',
    src: objectsAnimalsImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 0,
    zoom: 1.04,
    defaultColor: 'jingga',
    filter: STUDIO_FILTER_PURE,
  },
  arnab: {
    kind: 'grid',
    src: objectsAnimalsImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 0,
    zoom: 1.02,
    defaultColor: 'kuning',
    filter: STUDIO_FILTER_PURE,
  },
  ikan: {
    kind: 'grid',
    src: objectsAnimalsImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 0,
    zoom: 1.04,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_PURE,
  },
  burung: {
    kind: 'grid',
    src: objectsAnimalsImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 1,
    zoom: 1.04,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_PURE,
  },
  gajah: {
    kind: 'grid',
    src: objectsAnimalsImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 1,
    zoom: 1.03,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_PURE,
  },
  itik: {
    kind: 'grid',
    src: objectsAnimalsImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 1,
    zoom: 1.04,
    defaultColor: 'kuning',
    filter: STUDIO_FILTER_PURE,
  },

  // Kenderaan & Mainan (Sheet 3: 3x2)
  kereta: {
    kind: 'grid',
    src: objectsVehiclesToysImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 0,
    zoom: 1.08,
    defaultColor: 'merah',
    filter: STUDIO_FILTER_PURE,
  },
  basikal: {
    kind: 'grid',
    src: objectsVehiclesToysImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 0,
    zoom: 1.07,
    defaultColor: 'hijau',
    filter: STUDIO_FILTER_PURE,
  },
  kapal_terbang: {
    kind: 'grid',
    src: objectsVehiclesToysImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 0,
    zoom: 1.07,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_PURE,
  },
  bot: {
    kind: 'grid',
    src: objectsVehiclesToysImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 1,
    zoom: 1.08,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_PURE,
  },
  bola: {
    kind: 'grid',
    src: objectsVehiclesToysImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 1,
    zoom: 1.09,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_PURE,
  },
  teddy: {
    kind: 'grid',
    src: objectsVehiclesToysImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 1,
    zoom: 1.08,
    defaultColor: 'coklat',
    filter: STUDIO_FILTER_PURE,
  },

  // Barangan & Bintang (Sheet 4: 3x2)
  buku: {
    kind: 'grid',
    src: objectsItemsNatureImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 0,
    zoom: 1.08,
    defaultColor: 'hijau',
    filter: STUDIO_FILTER_WHITE,
  },
  topi: {
    kind: 'grid',
    src: objectsItemsNatureImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 0,
    zoom: 1.08,
    defaultColor: 'biru',
    filter: STUDIO_FILTER_WHITE,
  },
  kasut: {
    kind: 'grid',
    src: objectsItemsNatureImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 0,
    zoom: 1.08,
    defaultColor: 'merah',
    filter: STUDIO_FILTER_WHITE,
  },
  payung: {
    kind: 'grid',
    src: objectsItemsNatureImg,
    cols: 3,
    rows: 2,
    col: 0,
    row: 1,
    zoom: 1.07,
    defaultColor: 'ungu',
    filter: STUDIO_FILTER_WHITE,
  },
  belon: {
    kind: 'grid',
    src: objectsItemsNatureImg,
    cols: 3,
    rows: 2,
    col: 1,
    row: 1,
    zoom: 1.06,
    defaultColor: 'merah',
    filter: STUDIO_FILTER_WHITE,
  },
  bintang: {
    kind: 'grid',
    src: objectsItemsNatureImg,
    cols: 3,
    rows: 2,
    col: 2,
    row: 1,
    zoom: 1.09,
    defaultColor: 'kuning',
    filter: STUDIO_FILTER_WHITE,
  },

  // Alam (Solo 1:1 Studio Renders)
  bunga: {
    kind: 'solo',
    src: objectBungaImg,
    zoom: 1.08,
    defaultColor: 'merah',
    filter: STUDIO_FILTER_PURE,
  },
  matahari: {
    kind: 'solo',
    src: objectMatahariImg,
    zoom: 1.04,
    defaultColor: 'kuning',
    filter: STUDIO_FILTER_PURE,
  },
};

interface ObjectIllustrationProps {
  id: string;
  colorOverride?: ObjectColorKey;
  className?: string;
}

/* ============================================================================
   REALISTIC SIMPLE 3D STUDIO SPHERE FOR COLOR SWATCHES
   Used in Modul 1 (Ingat Warna), Modul 3 (Ingat Susunan), Modul 4 & Modul 6
   ============================================================================ */
export const ColorSwatchIcon: React.FC<{
  colorKey: ObjectColorKey;
  className?: string;
}> = ({colorKey, className = 'w-16 h-16'}) => {
  const uid = useId().replace(/:/g, '');
  const p = PALETTE_3D[colorKey] || PALETTE_3D.merah;

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <filter id={`sw-sh-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <filter id={`sw-gl-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <radialGradient id={`sw-main-${uid}`} cx="34%" cy="27%" r="72%">
          <stop offset="0%" stopColor={p.highlight} />
          <stop offset="38%" stopColor={p.main} />
          <stop offset="76%" stopColor={p.midShadow} />
          <stop offset="94%" stopColor={p.shadow} />
          <stop offset="100%" stopColor={p.bounce} />
        </radialGradient>
        <radialGradient id={`sw-rim-${uid}`} cx="62%" cy="84%" r="48%">
          <stop offset="0%" stopColor={p.rim} stopOpacity="0.55" />
          <stop offset="100%" stopColor={p.rim} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Realistic soft diffused floor contact shadow */}
      <ellipse
        cx="51"
        cy="86"
        rx="28"
        ry="7"
        fill="#0F172A"
        opacity="0.2"
        filter={`url(#sw-sh-${uid})`}
      />
      <ellipse cx="50" cy="84" rx="18" ry="3.8" fill="#0F172A" opacity="0.16" />
      {/* Primary satin-clay 3D orb */}
      <circle cx="50" cy="48" r="35" fill={`url(#sw-main-${uid})`} />
      {/* Floor bounce light along bottom edge */}
      <circle cx="50" cy="48" r="35" fill={`url(#sw-rim-${uid})`} />
      {/* Softbox top-left studio highlight */}
      <ellipse
        cx="37"
        cy="31"
        rx="13.5"
        ry="7.8"
        fill="#FFFFFF"
        opacity="0.58"
        transform="rotate(-28 37 31)"
        filter={`url(#sw-gl-${uid})`}
      />
      <ellipse
        cx="36"
        cy="29"
        rx="7.5"
        ry="3.6"
        fill="#FFFFFF"
        opacity="0.72"
        transform="rotate(-28 36 29)"
      />
    </svg>
  );
};

/* ============================================================================
   STUDIO-LIT REALISTIC SIMPLE 3D VECTOR FALLBACK FOR COLOR OVERRIDES
   Guarantees 100% unmistakable color accuracy in Modul 1 ("Ingat Warna") when
   an object is rendered in a non-default color (merah/biru/kuning/hijau/ungu).
   ============================================================================ */
const ColorOverride3DObject: React.FC<{
  id: string;
  colorKey: ObjectColorKey;
  className: string;
}> = ({id, colorKey, className}) => {
  const uid = useId().replace(/:/g, '');
  const p = PALETTE_3D[colorKey] || PALETTE_3D.merah;

  const shadowFilter = (
    <filter id={`co-sh-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="3" />
    </filter>
  );

  const softSpecFilter = (
    <filter id={`co-sp-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="1.8" />
    </filter>
  );

  switch (id) {
    case 'kereta':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <linearGradient id={`car-b-${uid}`} x1="25%" y1="10%" x2="75%" y2="95%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="38%" stopColor={p.main} />
              <stop offset="82%" stopColor={p.midShadow} />
              <stop offset="100%" stopColor={p.shadow} />
            </linearGradient>
            <linearGradient id={`car-w-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="45%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="81" rx="38" ry="7" fill="#0F172A" opacity="0.2" filter={`url(#co-sh-${uid})`} />
          {/* Car dome roof */}
          <path
            d="M27 51 C31 32 41 26 55 26 C68 26 75 34 78 51 Z"
            fill={`url(#car-b-${uid})`}
          />
          {/* Rounded glossy body */}
          <path
            d="M12 63 C12 52 21 47 34 47 L73 47 C84 47 89 53 89 63 C89 71 84 74 75 74 L24 74 C15 74 12 70 12 63 Z"
            fill={`url(#car-b-${uid})`}
          />
          {/* Tinted 3D windows */}
          <path d="M32 48 C35 35 42 31 52 31 L52 48 Z" fill={`url(#car-w-${uid})`} />
          <path d="M56 31 C65 31 70 36 73 48 L56 48 Z" fill={`url(#car-w-${uid})`} />
          {/* Soft studio speculars */}
          <path d="M35 30 Q54 27 68 31" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.5" fill="none" filter={`url(#co-sp-${uid})`} />
          <ellipse cx="26" cy="54" rx="10" ry="3.2" fill="#FFFFFF" opacity="0.4" filter={`url(#co-sp-${uid})`} />
          {/* Headlight & bumper */}
          <circle cx="17" cy="61" r="4.8" fill="#FEF9C3" stroke="#D97706" strokeWidth="1" />
          <rect x="12" y="68" width="14" height="4.5" rx="2.2" fill="#475569" />
          {/* 3D Rubber Tires */}
          <circle cx="29" cy="74" r="10.5" fill="#1F2937" />
          <circle cx="29" cy="74" r="5.5" fill="#E2E8F0" />
          <circle cx="29" cy="74" r="2.2" fill="#64748B" />
          <circle cx="72" cy="74" r="10.5" fill="#1F2937" />
          <circle cx="72" cy="74" r="5.5" fill="#E2E8F0" />
          <circle cx="72" cy="74" r="2.2" fill="#64748B" />
        </svg>
      );

    case 'topi':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <radialGradient id={`cap-d-${uid}`} cx="38%" cy="28%" r="72%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="45%" stopColor={p.main} />
              <stop offset="86%" stopColor={p.midShadow} />
              <stop offset="100%" stopColor={p.shadow} />
            </radialGradient>
            <linearGradient id={`cap-v-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={p.main} />
              <stop offset="100%" stopColor={p.shadow} />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="80" rx="36" ry="7" fill="#0F172A" opacity="0.2" filter={`url(#co-sh-${uid})`} />
          {/* Curved baseball visor */}
          <path
            d="M12 69 C18 59 42 56 64 63 C54 75 24 79 12 69 Z"
            fill={`url(#cap-v-${uid})`}
          />
          {/* Dome crown */}
          <path
            d="M27 61 C27 33 43 22 61 24 C77 26 86 42 84 64 C70 71 42 70 27 61 Z"
            fill={`url(#cap-d-${uid})`}
          />
          {/* Seam stitch lines */}
          <path d="M56 24 C48 39 46 54 47 67" stroke={p.shadow} strokeWidth="1.4" opacity="0.35" fill="none" />
          <path d="M58 24 C67 37 72 52 72 67" stroke={p.shadow} strokeWidth="1.4" opacity="0.35" fill="none" />
          {/* Top button */}
          <ellipse cx="56" cy="23" rx="4.5" ry="2.8" fill={p.midShadow} />
          {/* Soft highlight */}
          <ellipse cx="44" cy="36" rx="11" ry="5" fill="#FFFFFF" opacity="0.4" transform="rotate(-24 44 36)" filter={`url(#co-sp-${uid})`} />
        </svg>
      );

    case 'kasut':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <linearGradient id={`sh-u-${uid}`} x1="20%" y1="10%" x2="80%" y2="95%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="45%" stopColor={p.main} />
              <stop offset="95%" stopColor={p.shadow} />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="82" rx="39" ry="6.5" fill="#0F172A" opacity="0.2" filter={`url(#co-sh-${uid})`} />
          {/* Sneaker upper */}
          <path
            d="M15 65 C15 53 26 48 37 46 L48 31 C53 26 60 28 63 34 C68 38 77 37 83 34 C87 38 88 53 86 67 L15 67 Z"
            fill={`url(#sh-u-${uid})`}
          />
          {/* Rounded white toe cap */}
          <path d="M14 66 C14 55 23 50 32 51 C34 57 34 64 33 67 L14 67 Z" fill="#F8FAFC" />
          {/* Thick crisp white rubber sole */}
          <path d="M12 65 L88 65 C89 72 86 77 77 77 L21 77 C13 77 11 72 12 65 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M14 73 L86 73 C85 76 82 77 76 77 L22 77 C17 77 15 76 14 73 Z" fill="#E2E8F0" />
          {/* Crisp white laces */}
          <line x1="39" y1="47" x2="50" y2="51" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="44" y1="40" x2="55" y2="44" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="49" y1="34" x2="59" y2="38" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          {/* Highlight */}
          <ellipse cx="70" cy="49" rx="10" ry="3.8" fill="#FFFFFF" opacity="0.32" transform="rotate(-12 70 49)" filter={`url(#co-sp-${uid})`} />
        </svg>
      );

    case 'payung':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <radialGradient id={`um-c-${uid}`} cx="38%" cy="22%" r="76%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="45%" stopColor={p.main} />
              <stop offset="85%" stopColor={p.midShadow} />
              <stop offset="100%" stopColor={p.shadow} />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="89" rx="22" ry="5" fill="#0F172A" opacity="0.18" filter={`url(#co-sh-${uid})`} />
          {/* Wooden shaft & curved handle */}
          <path
            d="M50 18 L50 76 C50 86 36 87 36 77"
            fill="none"
            stroke="#C68B59"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          <path
            d="M50 18 L50 76 C50 86 36 87 36 77"
            fill="none"
            stroke="#F3D5B5"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Underside shadow of canopy */}
          <ellipse cx="50" cy="54" rx="36" ry="7" fill={p.shadow} opacity="0.55" />
          {/* Glossy 3D umbrella dome */}
          <path
            d="M12 53 C14 25 32 17 50 17 C68 17 86 25 88 53 C78 48 68 50 61 54 C54 49 46 49 39 54 C32 50 22 48 12 53 Z"
            fill={`url(#um-c-${uid})`}
          />
          {/* Rib creases */}
          <path d="M50 17 C42 29 39 41 39 53" stroke={p.shadow} strokeWidth="1.5" opacity="0.35" fill="none" />
          <path d="M50 17 C58 29 61 41 61 53" stroke={p.shadow} strokeWidth="1.5" opacity="0.35" fill="none" />
          {/* Top tip */}
          <rect x="48" y="12" width="4" height="7" rx="2" fill={p.midShadow} />
          {/* Specular sheen */}
          <ellipse cx="36" cy="30" rx="13" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-24 36 30)" filter={`url(#co-sp-${uid})`} />
        </svg>
      );

    case 'buku':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <linearGradient id={`bk-c-${uid}`} x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="45%" stopColor={p.main} />
              <stop offset="92%" stopColor={p.shadow} />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="84" rx="34" ry="7" fill="#0F172A" opacity="0.2" filter={`url(#co-sh-${uid})`} />
          {/* Back cover + crisp cream page stack */}
          <path d="M22 68 L54 79 L84 44 L52 33 Z" fill={p.shadow} />
          <path d="M23 64 L54 75 L83 41 L83 34 L54 68 L23 57 Z" fill="#F8F4E8" stroke="#D6CEB8" strokeWidth="1" />
          {/* Angled 3D hardcover top */}
          <path
            d="M17 55 L49 18 C51 16 54 16 57 17 L84 28 C86 29 86 32 84 34 L54 68 C51 70 48 70 45 69 L19 59 C16 58 16 56 17 55 Z"
            fill={`url(#bk-c-${uid})`}
          />
          {/* Rounded spine curve */}
          <path d="M17 56 C16 61 18 65 23 67 L52 78 C54 78 55 75 54 70 L21 58 Z" fill={p.midShadow} />
          {/* Golden 3D star emblem on cover */}
          <path
            d="M57 34 L59.8 40 L66.5 40.6 L61.5 45 L63 51.4 L57 48 L51 51.4 L52.5 45 L47.5 40.6 L54.2 40 Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <ellipse cx="44" cy="34" rx="11" ry="4" fill="#FFFFFF" opacity="0.34" transform="rotate(-38 44 34)" filter={`url(#co-sp-${uid})`} />
        </svg>
      );

    case 'belon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <radialGradient id={`bl-b-${uid}`} cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="40%" stopColor={p.main} />
              <stop offset="82%" stopColor={p.midShadow} />
              <stop offset="100%" stopColor={p.shadow} />
            </radialGradient>
          </defs>
          {/* Wavy string */}
          <path
            d="M50 71 C44 78 56 83 49 91 C47 93 48 95 50 96"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Tied neck knot */}
          <path d="M46 68 L54 68 L56 73 L44 73 Z" fill={p.shadow} />
          {/* Glossy inflated 3D balloon */}
          <path
            d="M50 11 C31 11 21 25 22 42 C23 56 38 68 50 69 C62 68 77 56 78 42 C79 25 69 11 50 11 Z"
            fill={`url(#bl-b-${uid})`}
          />
          {/* Studio softbox reflection */}
          <ellipse cx="38" cy="27" rx="10" ry="6" fill="#FFFFFF" opacity="0.62" transform="rotate(-28 38 27)" filter={`url(#co-sp-${uid})`} />
          <ellipse cx="35" cy="24" rx="5.5" ry="2.8" fill="#FFFFFF" opacity="0.8" transform="rotate(-28 35 24)" />
        </svg>
      );

    case 'bunga':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <radialGradient id={`fl-p-${uid}`} cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="48%" stopColor={p.main} />
              <stop offset="92%" stopColor={p.shadow} />
            </radialGradient>
            <radialGradient id={`fl-c-${uid}`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </radialGradient>
          </defs>
          <ellipse cx="50" cy="91" rx="20" ry="4.8" fill="#0F172A" opacity="0.18" filter={`url(#co-sh-${uid})`} />
          {/* Natural green stem & leaves (always green!) */}
          <path d="M50 52 C51 66 50 78 48 89" stroke="#15803D" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M49 74 C36 69 27 71 29 79 C36 83 45 81 49 74 Z" fill="#22C55E" />
          <path d="M51 69 C64 62 74 64 72 72 C65 77 56 76 51 69 Z" fill="#16A34A" />
          {/* 5 puffy clay petals */}
          {[0, 72, 144, 216, 288].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const cx = 50 + Math.cos(rad) * 18.5;
            const cy = 39 + Math.sin(rad) * 18.5;
            return (
              <circle
                key={deg}
                cx={cx}
                cy={cy}
                r="14.5"
                fill={`url(#fl-p-${uid})`}
              />
            );
          })}
          {/* Puffy yellow center */}
          <circle cx="50" cy="39" r="12.5" fill={`url(#fl-c-${uid})`} />
          <ellipse cx="46" cy="34" rx="5" ry="2.8" fill="#FFFFFF" opacity="0.55" transform="rotate(-24 46 34)" filter={`url(#co-sp-${uid})`} />
        </svg>
      );

    case 'bola':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            {shadowFilter}
            {softSpecFilter}
            <radialGradient id={`sb-w-${uid}`} cx="34%" cy="28%" r="74%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
            <radialGradient id={`sb-p-${uid}`} cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor={p.highlight} />
              <stop offset="50%" stopColor={p.main} />
              <stop offset="100%" stopColor={p.shadow} />
            </radialGradient>
            <clipPath id={`sb-cl-${uid}`}>
              <circle cx="50" cy="48" r="35" />
            </clipPath>
          </defs>
          <ellipse cx="50" cy="87" rx="28" ry="6.5" fill="#0F172A" opacity="0.2" filter={`url(#co-sh-${uid})`} />
          <circle cx="50" cy="48" r="35" fill={`url(#sb-w-${uid})`} />
          <g clipPath={`url(#sb-cl-${uid})`}>
            {/* Classic pentagon panels in overridden color */}
            <polygon points="50,33 63,43 58,58 42,58 37,43" fill={`url(#sb-p-${uid})`} />
            <polygon points="50,10 61,18 57,26 43,26 39,18" fill={`url(#sb-p-${uid})`} />
            <polygon points="17,34 27,30 30,44 21,54 12,48" fill={`url(#sb-p-${uid})`} />
            <polygon points="83,34 88,48 79,54 70,44 73,30" fill={`url(#sb-p-${uid})`} />
            <polygon points="31,70 43,72 45,84 32,86 24,78" fill={`url(#sb-p-${uid})`} />
            <polygon points="69,70 76,78 68,86 55,84 57,72" fill={`url(#sb-p-${uid})`} />
            {/* Subtle seam lines */}
            <path
              d="M50 33 L50 26 M63 43 L70 44 M37 43 L30 44 M42 58 L38 71 M58 58 L62 71"
              stroke="#94A3B8"
              strokeWidth="1.6"
              opacity="0.7"
            />
          </g>
          <ellipse cx="37" cy="30" rx="13" ry="7" fill="#FFFFFF" opacity="0.62" transform="rotate(-26 37 30)" filter={`url(#co-sp-${uid})`} />
        </svg>
      );

    default:
      return <ColorSwatchIcon colorKey={colorKey} className={className} />;
  }
};

/* ============================================================================
   MAIN 3D OBJECT COMPONENT — ALL 26 GAME OBJECTS
   ============================================================================ */
export const ObjectIllustration: React.FC<ObjectIllustrationProps> = ({
  id,
  colorOverride,
  className = 'w-20 h-20',
}) => {
  const sprite = OBJECT_3D_SPRITES[id];

  if (!sprite) {
    return <ColorSwatchIcon colorKey={colorOverride ?? 'biru'} className={className} />;
  }

  // In Modul 1 ("Ingat Warna"), when an object is explicitly recolored to a
  // different color than its natural 3D render, show the color-accurate studio 3D SVG
  // so every color question (merah, biru, kuning, hijau, ungu) is 100% unmistakable.
  if (colorOverride && colorOverride !== sprite.defaultColor) {
    return (
      <ColorOverride3DObject
        id={id}
        colorKey={colorOverride}
        className={className}
      />
    );
  }

  if (sprite.kind === 'solo') {
    const scalePct = Math.round(sprite.zoom * 100);
    const offsetPct = (100 - scalePct) / 2;
    return (
      <span
        className={`relative inline-block overflow-hidden select-none shrink-0 ${className}`}
        aria-hidden="true"
      >
        <img
          src={sprite.src}
          alt=""
          draggable={false}
          decoding="async"
          className="absolute max-w-none pointer-events-none mix-blend-multiply"
          style={{
            width: `${scalePct}%`,
            height: `${scalePct}%`,
            left: `${offsetPct}%`,
            top: `${offsetPct}%`,
            objectFit: 'contain',
            filter: sprite.filter,
          }}
        />
      </span>
    );
  }

  // Exact 3x2 uniform grid cell extraction with gentle inset zoom to cleanly clip cell boundaries
  const widthPct = sprite.cols * 100 * sprite.zoom;
  const heightPct = sprite.rows * 100 * sprite.zoom;
  const leftPct = 50 - (sprite.col + 0.5) * 100 * sprite.zoom;
  const topPct = 50 - (sprite.row + 0.5) * 100 * sprite.zoom;

  return (
    <span
      className={`relative inline-block overflow-hidden select-none shrink-0 ${className}`}
      aria-hidden="true"
    >
      <img
        src={sprite.src}
        alt=""
        draggable={false}
        decoding="async"
        className="absolute max-w-none pointer-events-none mix-blend-multiply"
        style={{
          width: `${widthPct}%`,
          height: `${heightPct}%`,
          left: `${leftPct}%`,
          top: `${topPct}%`,
          filter: sprite.filter,
        }}
      />
    </span>
  );
};
