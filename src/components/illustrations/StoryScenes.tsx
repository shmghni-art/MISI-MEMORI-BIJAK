import React, {useState} from 'react';
import sceneTaman3D from '../../assets/images/scene_3d_taman_1796362078613.jpg';
import sceneRuangMakan3D from '../../assets/images/scene_3d_ruang_makan_1796362080728.jpg';
import scenePantai3D from '../../assets/images/scene_3d_pantai_1796362080693.jpg';
import sceneLadang3D from '../../assets/images/scene_3d_ladang_1796371460731.jpg';
import sceneBilikTidur3D from '../../assets/images/scene_3d_bilik_tidur_1796371460773.jpg';

export type StorySceneId =
  | 'taman_permainan'
  | 'ruang_makan'
  | 'pantai_indah'
  | 'ladang_pak_mat'
  | 'bilik_tidur';

interface StorySceneProps {
  sceneId: StorySceneId;
  className?: string;
}

const RENDERED_3D_SCENES: Record<StorySceneId, {src: string; alt: string}> = {
  taman_permainan: {
    src: sceneTaman3D,
    alt: 'Ilustrasi 3D Taman Permainan Ceria dengan 2 kucing oren, budak berbaju biru, bola merah dan 3 belon',
  },
  ruang_makan: {
    src: sceneRuangMakan3D,
    alt: 'Ilustrasi 3D Ruang Makan Keluarga dengan kek coklat 3 lilin, 2 epal merah, teko biru, kucing putih dan jam hijau',
  },
  pantai_indah: {
    src: scenePantai3D,
    alt: 'Ilustrasi 3D Pantai Indah dengan payung pantai merah putih, istana pasir, ketam merah, perahu layar biru dan 3 ikan oren',
  },
  ladang_pak_mat: {
    src: sceneLadang3D,
    alt: 'Ilustrasi 3D Ladang Pak Mat dengan bangsal merah, 2 lembu, traktor hijau, pokok dengan 5 epal merah dan 3 itik kuning di kolam',
  },
  bilik_tidur: {
    src: sceneBilikTidur3D,
    alt: 'Ilustrasi 3D Bilik Tidur Adik dengan selimut ungu, teddy bear coklat, 3 bintang kuning, lampu kuning, 2 buku dan bola sepak di karpet biru',
  },
};

export const StorySceneIllustration: React.FC<StorySceneProps> = ({
  sceneId,
  className = 'w-full h-auto',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const rendered3D = RENDERED_3D_SCENES[sceneId];

  if (rendered3D && !imgFailed) {
    return (
      <img
        src={rendered3D.src}
        alt={rendered3D.alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} block object-cover`}
      />
    );
  }

  // Fallback & additional 3D-shaded diorama SVG scenes (Ladang Pak Mat & Bilik Tidur Adik)
  switch (sceneId) {
    case 'ladang_pak_mat':
      return (
        <svg viewBox="0 0 640 360" className={className} role="img" aria-label="Ilustrasi 3D Ladang Pak Mat">
          <defs>
            <linearGradient id="farm-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
            <linearGradient id="farm-grass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            <linearGradient id="barn-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="45%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
            <radialGradient id="tree-canopy" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="55%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#14532D" />
            </radialGradient>
            <radialGradient id="pond-grad" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="65%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
          </defs>
          <rect width="640" height="205" fill="url(#farm-sky)" />
          <rect y="205" width="640" height="155" fill="url(#farm-grass)" />
          {/* Soft 3D clouds */}
          <g fill="#FFFFFF" opacity="0.95">
            <ellipse cx="320" cy="54" rx="44" ry="18" />
            <ellipse cx="352" cy="48" rx="30" ry="16" />
          </g>

          {/* Red Barn with 3D shadow */}
          <ellipse cx="140" cy="232" rx="74" ry="12" fill="#14532D" opacity="0.22" />
          <polygon points="58,138 140,76 222,138" fill="#7F1D1D" />
          <rect x="72" y="138" width="136" height="90" rx="4" fill="url(#barn-red)" />
          <rect x="115" y="172" width="50" height="56" rx="4" fill="#6B1414" />
          <line x1="115" y1="172" x2="165" y2="228" stroke="#FEE2E2" strokeWidth="3.5" />
          <line x1="165" y1="172" x2="115" y2="228" stroke="#FEE2E2" strokeWidth="3.5" />

          {/* 3D Apple Tree with EXACTLY 4 Red Apples */}
          <ellipse cx="534" cy="236" rx="46" ry="10" fill="#14532D" opacity="0.22" />
          <rect x="520" y="146" width="26" height="90" rx="8" fill="#78350F" />
          <circle cx="533" cy="112" r="58" fill="url(#tree-canopy)" />
          {[
            [506, 94],
            [554, 92],
            [518, 131],
            [556, 129],
          ].map(([ax, ay], i) => (
            <g key={i}>
              <circle cx={ax} cy={ay} r="9.5" fill="#EF4444" />
              <circle cx={ax - 3} cy={ay - 3} r="2.6" fill="#FCA5A5" />
            </g>
          ))}

          {/* Green Tractor */}
          <g transform="translate(262, 158)">
            <ellipse cx="52" cy="76" rx="48" ry="9" fill="#14532D" opacity="0.24" />
            <rect x="24" y="24" width="68" height="36" rx="8" fill="#16A34A" />
            <rect x="24" y="24" width="68" height="10" rx="5" fill="#4ADE80" opacity="0.45" />
            <rect x="16" y="4" width="38" height="28" rx="6" fill="#DCFCE7" stroke="#15803D" strokeWidth="3" />
            <circle cx="28" cy="64" r="19" fill="#1F2937" />
            <circle cx="28" cy="64" r="8" fill="#FACC15" />
            <circle cx="82" cy="70" r="12" fill="#1F2937" />
            <circle cx="82" cy="70" r="5" fill="#FACC15" />
          </g>

          {/* Blue Pond with EXACTLY 3 Yellow Ducks */}
          <ellipse cx="478" cy="306" rx="118" ry="42" fill="url(#pond-grad)" stroke="#BAE6FD" strokeWidth="3" />
          {[418, 474, 530].map((dx, i) => (
            <g key={i} transform={`translate(${dx}, ${i === 1 ? 286 : 298})`}>
              <ellipse cx="14" cy="16" rx="14" ry="9" fill="#FACC15" />
              <circle cx="22" cy="7" r="7.5" fill="#FACC15" />
              <polygon points="28,6 36,8 28,10" fill="#F97316" />
              <circle cx="23" cy="6" r="1.6" fill="#1F2937" />
            </g>
          ))}

          {/* 2 Cows (Black & White) */}
          {[
            [62, 260],
            [188, 274],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              <ellipse cx="44" cy="68" rx="34" ry="7" fill="#14532D" opacity="0.22" />
              <rect x="12" y="18" width="56" height="34" rx="14" fill="#FFFFFF" />
              <circle cx="32" cy="32" r="8" fill="#1F2937" />
              <circle cx="52" cy="40" r="6" fill="#1F2937" />
              <rect x="18" y="48" width="8" height="18" rx="3" fill="#334155" />
              <rect x="52" y="48" width="8" height="18" rx="3" fill="#334155" />
              <circle cx="72" cy="24" r="14" fill="#FFFFFF" />
              <ellipse cx="78" cy="29" rx="7" ry="5" fill="#FDA4AF" />
              <circle cx="69" cy="21" r="2.3" fill="#1F2937" />
            </g>
          ))}
        </svg>
      );

    case 'bilik_tidur':
    default:
      return (
        <svg viewBox="0 0 640 360" className={className} role="img" aria-label="Ilustrasi 3D Bilik Tidur Adik">
          <defs>
            <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEFCE8" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
            <linearGradient id="room-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6D2B5" />
              <stop offset="100%" stopColor="#C9AD86" />
            </linearGradient>
            <linearGradient id="blanket-purple" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="50%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#581C87" />
            </linearGradient>
          </defs>
          <rect width="640" height="245" fill="url(#room-wall)" />
          <rect y="245" width="640" height="115" fill="url(#room-floor)" />

          {/* 3 Yellow 3D Stars on Wall */}
          {[140, 260, 380].map((sx, idx) => (
            <path
              key={idx}
              d={`M${sx} 40 L${sx + 6} 54 L${sx + 21} 56 L${sx + 10} 66 L${sx + 13} 81 L${sx} 73 L${sx - 13} 81 L${sx - 10} 66 L${sx - 21} 56 L${sx - 6} 54 Z`}
              fill="#FACC15"
              stroke="#CA8A04"
              strokeWidth="2"
            />
          ))}

          {/* Blue Rug */}
          <ellipse cx="472" cy="308" rx="114" ry="34" fill="#3B82F6" stroke="#93C5FD" strokeWidth="3" />

          {/* Bed with PURPLE Blanket */}
          <ellipse cx="212" cy="290" rx="148" ry="12" fill="#78350F" opacity="0.2" />
          <rect x="64" y="148" width="22" height="136" rx="7" fill="#78350F" />
          <rect x="86" y="210" width="268" height="44" rx="8" fill="#B45309" />
          <rect x="86" y="248" width="18" height="36" rx="4" fill="#78350F" />
          <rect x="336" y="248" width="18" height="36" rx="4" fill="#78350F" />
          <rect x="92" y="186" width="64" height="28" rx="12" fill="#FFFFFF" />
          <rect x="148" y="190" width="206" height="52" rx="12" fill="url(#blanket-purple)" />

          {/* Brown Teddy Bear on Bed */}
          <g transform="translate(215, 124)">
            <circle cx="16" cy="14" r="8" fill="#92400E" />
            <circle cx="48" cy="14" r="8" fill="#92400E" />
            <ellipse cx="32" cy="52" rx="19" ry="18" fill="#92400E" />
            <circle cx="32" cy="26" r="16" fill="#A1622B" />
            <ellipse cx="32" cy="31" rx="7.5" ry="5.5" fill="#E0B589" />
            <circle cx="26" cy="23" r="2.5" fill="#1F2937" />
            <circle cx="38" cy="23" r="2.5" fill="#1F2937" />
          </g>

          {/* Nightstand with YELLOW Lamp & 2 Books */}
          <ellipse cx="502" cy="276" rx="76" ry="9" fill="#78350F" opacity="0.2" />
          <rect x="430" y="188" width="144" height="82" rx="10" fill="#B45309" />
          <rect x="444" y="202" width="116" height="26" rx="5" fill="#D97706" />
          <circle cx="502" cy="215" r="4.5" fill="#FEF3C7" />
          <rect x="526" y="158" width="10" height="30" fill="#475569" />
          <polygon points="508,158 554,158 546,124 516,124" fill="#FACC15" />
          <rect x="444" y="172" width="54" height="16" rx="3" fill="#EF4444" />
          <rect x="448" y="156" width="50" height="16" rx="3" fill="#16A34A" />

          {/* 1 Soccer Ball on Blue Rug */}
          <ellipse cx="472" cy="322" rx="20" ry="5" fill="#1E3A8A" opacity="0.3" />
          <circle cx="472" cy="302" r="22" fill="#FFFFFF" />
          <polygon points="472,292 481,299 477,310 467,310 463,299" fill="#1F2937" />
        </svg>
      );
  }
};
