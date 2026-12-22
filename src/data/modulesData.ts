import type {
  ColorToken,
  DifficultyLevel,
  GameObjectItem,
  ModuleId,
  ModuleMetadata,
  ObjectColorKey,
} from '../types/game';
import type {StorySceneId} from '../components/illustrations/StoryScenes';

export const COLOR_TOKENS: ColorToken[] = [
  {key: 'merah', label: 'Merah', hex: '#EF4444', softBg: '#FEE2E2'},
  {key: 'biru', label: 'Biru', hex: '#2563EB', softBg: '#DBEAFE'},
  {key: 'kuning', label: 'Kuning', hex: '#EAB308', softBg: '#FEF9C3'},
  {key: 'hijau', label: 'Hijau', hex: '#16A34A', softBg: '#DCFCE7'},
  {key: 'ungu', label: 'Ungu', hex: '#9333EA', softBg: '#F3E8FF'},
  {key: 'jingga', label: 'Oren', hex: '#F97316', softBg: '#FFEDD5'},
];

export const GAME_OBJECTS: GameObjectItem[] = [
  {id: 'epal', name: 'Epal', category: 'buah', categoryLabel: 'Buah-buahan', defaultColor: 'merah', colorLabel: 'Merah'},
  {id: 'pisang', name: 'Pisang', category: 'buah', categoryLabel: 'Buah-buahan', defaultColor: 'kuning', colorLabel: 'Kuning'},
  {id: 'oren', name: 'Oren', category: 'buah', categoryLabel: 'Buah-buahan', defaultColor: 'jingga', colorLabel: 'Oren'},
  {id: 'anggur', name: 'Anggur', category: 'buah', categoryLabel: 'Buah-buahan', defaultColor: 'ungu', colorLabel: 'Ungu'},
  {id: 'tembikai', name: 'Tembikai', category: 'buah', categoryLabel: 'Buah-buahan', defaultColor: 'hijau', colorLabel: 'Hijau'},

  {id: 'kucing', name: 'Kucing', category: 'haiwan', categoryLabel: 'Haiwan', defaultColor: 'jingga', colorLabel: 'Oren'},
  {id: 'arnab', name: 'Arnab', category: 'haiwan', categoryLabel: 'Haiwan', defaultColor: 'coklat', colorLabel: 'Putih'},
  {id: 'ikan', name: 'Ikan', category: 'haiwan', categoryLabel: 'Haiwan', defaultColor: 'biru', colorLabel: 'Biru'},
  {id: 'burung', name: 'Burung', category: 'haiwan', categoryLabel: 'Haiwan', defaultColor: 'biru', colorLabel: 'Biru'},
  {id: 'gajah', name: 'Gajah', category: 'haiwan', categoryLabel: 'Haiwan', defaultColor: 'biru', colorLabel: 'Kelabu'},
  {id: 'itik', name: 'Itik', category: 'haiwan', categoryLabel: 'Haiwan', defaultColor: 'kuning', colorLabel: 'Kuning'},

  {id: 'kereta', name: 'Kereta', category: 'kenderaan', categoryLabel: 'Kenderaan', defaultColor: 'merah', colorLabel: 'Merah'},
  {id: 'basikal', name: 'Basikal', category: 'kenderaan', categoryLabel: 'Kenderaan', defaultColor: 'hijau', colorLabel: 'Hijau'},
  {id: 'kapal_terbang', name: 'Kapal Terbang', category: 'kenderaan', categoryLabel: 'Kenderaan', defaultColor: 'biru', colorLabel: 'Biru'},
  {id: 'bot', name: 'Perahu', category: 'kenderaan', categoryLabel: 'Kenderaan', defaultColor: 'biru', colorLabel: 'Biru'},

  {id: 'bola', name: 'Bola', category: 'mainan', categoryLabel: 'Mainan', defaultColor: 'biru', colorLabel: 'Biru'},
  {id: 'teddy', name: 'Teddy Bear', category: 'mainan', categoryLabel: 'Mainan', defaultColor: 'coklat', colorLabel: 'Coklat'},
  {id: 'belon', name: 'Belon', category: 'mainan', categoryLabel: 'Mainan', defaultColor: 'merah', colorLabel: 'Merah'},

  {id: 'buku', name: 'Buku', category: 'pakaian', categoryLabel: 'Barangan', defaultColor: 'hijau', colorLabel: 'Hijau'},
  {id: 'topi', name: 'Topi', category: 'pakaian', categoryLabel: 'Barangan', defaultColor: 'biru', colorLabel: 'Biru'},
  {id: 'kasut', name: 'Kasut', category: 'pakaian', categoryLabel: 'Barangan', defaultColor: 'merah', colorLabel: 'Merah'},
  {id: 'payung', name: 'Payung', category: 'pakaian', categoryLabel: 'Barangan', defaultColor: 'ungu', colorLabel: 'Ungu'},

  {id: 'bintang', name: 'Bintang', category: 'alam', categoryLabel: 'Alam', defaultColor: 'kuning', colorLabel: 'Kuning'},
  {id: 'bunga', name: 'Bunga', category: 'alam', categoryLabel: 'Alam', defaultColor: 'merah', colorLabel: 'Merah'},
  {id: 'matahari', name: 'Matahari', category: 'alam', categoryLabel: 'Alam', defaultColor: 'kuning', colorLabel: 'Kuning'},
  {id: 'kek', name: 'Kek', category: 'makanan', categoryLabel: 'Makanan', defaultColor: 'kuning', colorLabel: 'Kuning'},
];

export const OBJECT_MAP: Record<string, GameObjectItem> = Object.fromEntries(
  GAME_OBJECTS.map((item) => [item.id, item]),
);

export const MODULES_META: ModuleMetadata[] = [
  {
    id: 'ingat_objek',
    number: 1,
    title: 'Modul 1: Ingat Objek',
    shortTitle: 'Ingat Objek',
    shortDesc: 'Lihat objek 3D, ingat nama, warna dan kategorinya.',
    goal: 'Melatih ingatan visual, kategori, warna dan bilangan objek.',
    parentGuideSteps: [
      'Tunjukkan semua objek di skrin dan sebutkan nama atau warnanya bersama anak.',
      'Apabila masa tamat atau anak sudah bersedia, objek akan disembunyikan.',
      'Bacakan soalan yang tertera dengan jelas dan minta anak memilih jawapan.',
    ],
    parentTip: 'Galakkan anak menyebut nama objek perlahan-lahan semasa fasa melihat.',
    accentHex: '#CA8A04',
    cardTheme: 'yellow',
    badgeColor: '#16A34A',
    iconKey: 'epal',
  },
  {
    id: 'apa_hilang',
    number: 2,
    title: 'Modul 2: Apa Yang Hilang?',
    shortTitle: 'Apa Yang Hilang?',
    shortDesc: 'Perhatikan semua objek, kemudian cari yang hilang.',
    goal: 'Melatih ketajaman ingatan terhadap perubahan visual.',
    parentGuideSteps: [
      'Minta anak melihat semua objek yang dipaparkan dengan teliti.',
      'Skrin akan ditutup seketika dan satu (atau dua di Tahap 3) objek akan dikeluarkan.',
      'Bacakan soalan dan minta anak mengenal pasti objek yang telah hilang.',
    ],
    parentTip: 'Untuk Tahap 3, ingatkan anak bahawa DUA objek telah hilang.',
    accentHex: '#DB2777',
    cardTheme: 'pink',
    badgeColor: '#E11D48',
    iconKey: 'teddy',
  },
  {
    id: 'ingat_susunan',
    number: 3,
    title: 'Modul 3: Ingat Susunan',
    shortTitle: 'Ingat Susunan',
    shortDesc: 'Ingat kedudukan warna dan objek dari kiri ke kanan.',
    goal: 'Melatih ingatan urutan, kedudukan pertama, sebelum dan selepas.',
    parentGuideSteps: [
      'Tunjuk setiap warna atau objek mengikut arah anak panah dari kiri ke kanan.',
      'Bantu anak mengulang susunan itu sekali sebelum kad disembunyikan.',
      'Bacakan soalan urutan dan biarkan anak memilih jawapan yang tepat.',
    ],
    parentTip: 'Gunakan jari untuk menjejak urutan dari kiri ke kanan bersama anak.',
    accentHex: '#4D7C0F',
    cardTheme: 'green',
    badgeColor: '#2563EB',
    iconKey: 'bintang',
  },
  {
    id: 'ingat_gambar',
    number: 4,
    title: 'Modul 4: Ingat Gambar',
    shortTitle: 'Ingat Gambar',
    shortDesc: 'Perhatikan ilustrasi suasana 3D dan jawab soalan.',
    goal: 'Melatih daya pemerhatian menyeluruh dan ingatan butiran gambar.',
    parentGuideSteps: [
      'Luangkan masa melihat seluruh gambar bersama anak — perhatikan warna, haiwan dan bilangan.',
      'Apabila gambar ditutup, 4 soalan tentang gambar itu akan dipaparkan satu demi satu.',
      'Selepas menjawab, ibu bapa boleh menekan butang "Lihat Gambar" untuk menyemak bersama.',
    ],
    parentTip: 'Tanya anak apa yang menarik perhatiannya semasa melihat gambar.',
    accentHex: '#0284C7',
    cardTheme: 'blue',
    badgeColor: '#4F46E5',
    iconKey: 'bunga',
  },
  {
    id: 'ingat_nombor',
    number: 5,
    title: 'Modul 5: Ingat Nombor',
    shortTitle: 'Ingat Nombor',
    shortDesc: 'Ingat nombor pada kad berwarna dan susunannya.',
    goal: 'Melatih ingatan jangka pendek nombor dan asas numerasi umur 6 tahun.',
    parentGuideSteps: [
      'Bacakan setiap nombor dan warna kad yang dipaparkan bersama anak.',
      'Apabila kad nombor disembunyikan, bacakan soalan kepada anak.',
      'Bantu anak berfikir tentang kedudukan, warna kad atau nilai nombor tersebut.',
    ],
    parentTip: 'Titik pengiraan di bawah nombor membantu anak memahami nilai nombor.',
    accentHex: '#EA580C',
    cardTheme: 'peach',
    badgeColor: '#7C3AED',
    iconKey: 'belon',
  },
  {
    id: 'ingat_cerita',
    number: 6,
    title: 'Modul 6: Ingat Cerita',
    shortTitle: 'Ingat Cerita',
    shortDesc: 'Dengar cerita pendek ibu bapa dan ingat butirannya.',
    goal: 'Melatih ingatan pendengaran, kefahaman cerita dan turutan peristiwa.',
    parentGuideSteps: [
      'Bacakan cerita pendek di skrin dengan intonasi yang ceria dan jelas kepada anak.',
      'Tunjukkan ikon objek cerita di bawah perenggan bagi membantu anak membayangkan cerita.',
      'Tekan "Saya Sudah Ingat!" apabila selesai membaca, lalu bacakan soalan satu demi satu.',
    ],
    parentTip: 'Berhenti sejenak selepas setiap ayat supaya anak sempat membayangkan cerita itu.',
    accentHex: '#7C3AED',
    cardTheme: 'purple',
    badgeColor: '#9333EA',
    iconKey: 'buku',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ============================================================================
   MODUL 1: INGAT OBJEK
   Variasi: kategori, warna, bilangan, nama objek, objek tertentu
   ============================================================================ */
export interface IngatObjekCard {
  uid: string;
  objectId: string;
  label: string;
  colorOverride?: ObjectColorKey;
}

export interface IngatObjekOption {
  id: string;
  label: string;
  objectId?: string;
  colorKey?: ObjectColorKey;
  numberBadge?: number;
}

export interface IngatObjekRound {
  id: string;
  variationLabel: string;
  displayCards: IngatObjekCard[];
  question: string;
  options: IngatObjekOption[];
  correctOptionId: string;
  explanation: string;
}

export function generateIngatObjekRounds(level: DifficultyLevel): IngatObjekRound[] {
  // Always include the signature prompt example in Tahap 1 or Tahap 2!
  const signatureRound: IngatObjekRound = {
    id: 'm1-sig',
    variationLabel: 'Ingat Kategori',
    displayCards: [
      {uid: 's1', objectId: 'epal', label: 'Epal'},
      {uid: 's2', objectId: 'kereta', label: 'Kereta'},
      {uid: 's3', objectId: 'kucing', label: 'Kucing'},
      {uid: 's4', objectId: 'bola', label: 'Bola'},
      {uid: 's5', objectId: 'pisang', label: 'Pisang'},
      {uid: 's6', objectId: 'teddy', label: 'Teddy Bear'},
    ].slice(0, level === 1 ? 4 : 6),
    question: 'Apakah haiwan yang adik nampak tadi?',
    options: shuffle(
      level === 1
        ? [
            {id: 'kucing', label: 'Kucing', objectId: 'kucing'},
            {id: 'arnab', label: 'Arnab', objectId: 'arnab'},
            {id: 'ikan', label: 'Ikan', objectId: 'ikan'},
          ]
        : [
            {id: 'kucing', label: 'Kucing', objectId: 'kucing'},
            {id: 'arnab', label: 'Arnab', objectId: 'arnab'},
            {id: 'ikan', label: 'Ikan', objectId: 'ikan'},
            {id: 'burung', label: 'Burung', objectId: 'burung'},
          ],
    ),
    correctOptionId: 'kucing',
    explanation: 'Kucing adalah satu-satunya haiwan yang ditunjukkan tadi.',
  };

  // Variation 2: Ingat Warna Objek
  const colorChoices: {key: ObjectColorKey; label: string}[] = [
    {key: 'merah', label: 'Merah'},
    {key: 'biru', label: 'Biru'},
    {key: 'kuning', label: 'Kuning'},
    {key: 'hijau', label: 'Hijau'},
    {key: 'ungu', label: 'Ungu'},
  ];
  const colorTargets = shuffle(['topi', 'kasut', 'kereta', 'payung', 'buku', 'belon', 'bunga', 'bola']);
  const targetObjId = colorTargets[0];
  const targetObj = OBJECT_MAP[targetObjId];
  const assignedColors = shuffle(colorChoices);
  const targetColor = assignedColors[0];
  const countColorCards = level === 1 ? 4 : level === 2 ? 6 : 7;
  const colorCards: IngatObjekCard[] = colorTargets.slice(0, countColorCards).map((oid, idx) => ({
    uid: `col-${idx}`,
    objectId: oid,
    label: OBJECT_MAP[oid].name,
    colorOverride: assignedColors[idx % assignedColors.length].key,
  }));

  const colorRound: IngatObjekRound = {
    id: 'm1-color',
    variationLabel: 'Ingat Warna',
    displayCards: shuffle(colorCards),
    question: `Apakah warna ${targetObj.name.toLowerCase()} yang adik lihat tadi?`,
    options: shuffle(assignedColors.slice(0, level === 1 ? 3 : 4)).map((c) => ({
      id: c.key,
      label: c.label,
      colorKey: c.key,
    })),
    correctOptionId: targetColor.key,
    explanation: `${targetObj.name} tadi berwarna ${targetColor.label}.`,
  };

  // Variation 3: Ingat Bilangan Objek
  const countTargetObj = shuffle(['bintang', 'epal', 'belon', 'bunga'])[0];
  const countOtherObj = shuffle(['kereta', 'bola', 'pisang', 'topi'])[0];
  const targetQty = level === 1 ? 2 : level === 2 ? 3 : 4;
  const otherQty = level === 1 ? 2 : 3;
  const countCards: IngatObjekCard[] = shuffle([
    ...Array.from({length: targetQty}, (_, i) => ({
      uid: `qty-t-${i}`,
      objectId: countTargetObj,
      label: OBJECT_MAP[countTargetObj].name,
    })),
    ...Array.from({length: otherQty}, (_, i) => ({
      uid: `qty-o-${i}`,
      objectId: countOtherObj,
      label: OBJECT_MAP[countOtherObj].name,
    })),
  ]);

  const optCountQty = level === 1 ? 3 : 4;
  const qtyPool = [1, 2, 3, 4, 5].filter((n) => n !== targetQty);
  const qtyOptions = shuffle([targetQty, ...shuffle(qtyPool).slice(0, optCountQty - 1)]);

  const quantityRound: IngatObjekRound = {
    id: 'm1-qty',
    variationLabel: 'Ingat Bilangan',
    displayCards: countCards,
    question: `Berapakah bilangan ${OBJECT_MAP[countTargetObj].name.toLowerCase()} yang adik nampak tadi?`,
    options: qtyOptions.map((n) => ({
      id: String(n),
      label: `${n} biji`,
      numberBadge: n,
    })),
    correctOptionId: String(targetQty),
    explanation: `Terdapat ${targetQty} ${OBJECT_MAP[countTargetObj].name.toLowerCase()} yang dipaparkan tadi.`,
  };

  // Variation 4: Ingat Objek Tertentu (Kenderaan)
  const vehicleTarget = shuffle(GAME_OBJECTS.filter((o) => o.category === 'kenderaan'))[0];
  const nonVehicles = shuffle(GAME_OBJECTS.filter((o) => o.category !== 'kenderaan')).slice(
    0,
    level === 1 ? 3 : level === 2 ? 5 : 7,
  );
  const vehicleDistractors = shuffle(
    GAME_OBJECTS.filter((o) => o.category === 'kenderaan' && o.id !== vehicleTarget.id),
  ).slice(0, level === 1 ? 2 : 3);

  const vehicleRound: IngatObjekRound = {
    id: 'm1-vehicle',
    variationLabel: 'Ingat Kategori',
    displayCards: shuffle([vehicleTarget, ...nonVehicles]).map((o, i) => ({
      uid: `veh-${i}`,
      objectId: o.id,
      label: o.name,
    })),
    question: 'Apakah kenderaan yang adik nampak tadi?',
    options: shuffle([vehicleTarget, ...vehicleDistractors]).map((o) => ({
      id: o.id,
      label: o.name,
      objectId: o.id,
    })),
    correctOptionId: vehicleTarget.id,
    explanation: `${vehicleTarget.name} ialah kenderaan yang muncul tadi.`,
  };

  // Variation 5: Ingat Nama Objek (Yang ADA tadi)
  const allShuffled = shuffle(GAME_OBJECTS);
  const shownCount = level === 1 ? 4 : level === 2 ? 6 : 8;
  const shownItems = allShuffled.slice(0, shownCount);
  const notShownItems = allShuffled.slice(shownCount, shownCount + (level === 1 ? 2 : 3));
  const correctShown = shownItems[0];

  const recallNameRound: IngatObjekRound = {
    id: 'm1-exist',
    variationLabel: 'Ingat Nama Objek',
    displayCards: shuffle(shownItems).map((o, i) => ({
      uid: `ex-${i}`,
      objectId: o.id,
      label: o.name,
    })),
    question: 'Manakah antara objek berikut yang ADA dalam gambar tadi?',
    options: shuffle([correctShown, ...notShownItems]).map((o) => ({
      id: o.id,
      label: o.name,
      objectId: o.id,
    })),
    correctOptionId: correctShown.id,
    explanation: `${correctShown.name} ada dalam senarai objek tadi.`,
  };

  return [signatureRound, colorRound, quantityRound, vehicleRound, recallNameRound];
}

/* ============================================================================
   MODUL 2: APA YANG HILANG?
   Tahap 1: 4 objek (1 hilang), Tahap 2: 6 objek (1 hilang), Tahap 3: 7 objek (2 hilang!)
   ============================================================================ */
export interface ApaHilangRound {
  id: string;
  originalIds: string[];
  remainingIds: string[];
  missingIds: string[];
  optionIds: string[];
  question: string;
}

export function generateApaHilangRounds(level: DifficultyLevel): ApaHilangRound[] {
  const totalCount = level === 1 ? 4 : level === 2 ? 6 : 7;
  const missingCount = level === 3 ? 2 : 1;
  const rounds: ApaHilangRound[] = [];

  for (let r = 0; r < 5; r++) {
    const pool = shuffle(GAME_OBJECTS);
    const original = pool.slice(0, totalCount);
    const missing = original.slice(0, missingCount);
    const remaining = shuffle(original.slice(missingCount));
    const distractors = pool.slice(
      totalCount,
      totalCount + (missingCount === 2 ? 4 : level === 1 ? 2 : 3),
    );
    const optionIds = shuffle([...missing, ...distractors]).map((o) => o.id);

    rounds.push({
      id: `m2-${level}-${r}`,
      originalIds: original.map((o) => o.id),
      remainingIds: remaining.map((o) => o.id),
      missingIds: missing.map((o) => o.id),
      optionIds,
      question:
        missingCount === 1
          ? 'Cuba perhatikan semula. Objek apakah yang telah hilang?'
          : 'Tahap Cabaran! Pilih DUA objek yang telah hilang daripada paparan tadi.',
    });
  }
  return rounds;
}

/* ============================================================================
   MODUL 3: INGAT SUSUNAN
   Termasuk contoh tepat: Merah -> Biru -> Kuning -> Hijau
   ============================================================================ */
export interface SequenceToken {
  id: string;
  label: string;
  kind: 'color' | 'object';
  colorKey?: ObjectColorKey;
  objectId?: string;
}

export interface IngatSusunanRound {
  id: string;
  sequence: SequenceToken[];
  question: string;
  options: {id: string; label: string; token?: SequenceToken; fullSequence?: SequenceToken[]}[];
  correctOptionId: string;
  explanation: string;
}

export function generateIngatSusunanRounds(level: DifficultyLevel): IngatSusunanRound[] {
  const rounds: IngatSusunanRound[] = [];

  // Round 1: Signature prompt color sequence (Merah -> Biru -> Kuning -> Hijau [+ extra in higher levels])
  const baseColors: SequenceToken[] = [
    {id: 'merah', label: 'Merah', kind: 'color', colorKey: 'merah'},
    {id: 'biru', label: 'Biru', kind: 'color', colorKey: 'biru'},
    {id: 'kuning', label: 'Kuning', kind: 'color', colorKey: 'kuning'},
    {id: 'hijau', label: 'Hijau', kind: 'color', colorKey: 'hijau'},
    {id: 'ungu', label: 'Ungu', kind: 'color', colorKey: 'ungu'},
    {id: 'jingga', label: 'Oren', kind: 'color', colorKey: 'jingga'},
  ];
  const seq1Len = level === 1 ? 4 : level === 2 ? 5 : 6;
  const seq1 = baseColors.slice(0, seq1Len);

  rounds.push({
    id: 'm3-sig-color',
    sequence: seq1,
    question: 'Apakah warna yang berada selepas Biru?',
    options: shuffle(seq1.slice(0, 4)).map((t) => ({
      id: t.id,
      label: t.label,
      token: t,
    })),
    correctOptionId: 'kuning',
    explanation: 'Dalam susunan tadi, warna Kuning berada betul-betul selepas warna Biru.',
  });

  // Round 2: Object sequence — ask FIRST item
  const seqLen = level === 1 ? 4 : level === 2 ? 5 : 6;
  const objSeq2 = shuffle(GAME_OBJECTS)
    .slice(0, seqLen)
    .map<SequenceToken>((o) => ({
      id: o.id,
      label: o.name,
      kind: 'object',
      objectId: o.id,
    }));
  rounds.push({
    id: 'm3-first',
    sequence: objSeq2,
    question: 'Apakah objek yang berada di tempat PERTAMA (paling kiri)?',
    options: shuffle(objSeq2.slice(0, 4)).map((t) => ({
      id: t.id,
      label: t.label,
      token: t,
    })),
    correctOptionId: objSeq2[0].id,
    explanation: `${objSeq2[0].label} berada di tempat pertama.`,
  });

  // Round 3: Object sequence — ask LAST item
  const objSeq3 = shuffle(GAME_OBJECTS)
    .slice(0, seqLen)
    .map<SequenceToken>((o) => ({
      id: o.id,
      label: o.name,
      kind: 'object',
      objectId: o.id,
    }));
  const lastToken = objSeq3[objSeq3.length - 1];
  const lastOptions = shuffle([lastToken, ...objSeq3.slice(0, 3)]);
  rounds.push({
    id: 'm3-last',
    sequence: objSeq3,
    question: 'Apakah objek yang berada di tempat TERAKHIR (paling kanan)?',
    options: lastOptions.map((t) => ({
      id: t.id,
      label: t.label,
      token: t,
    })),
    correctOptionId: lastToken.id,
    explanation: `${lastToken.label} berada di kedudukan terakhir.`,
  });

  // Round 4: Ask item BEFORE another item
  const objSeq4 = shuffle(GAME_OBJECTS)
    .slice(0, level === 3 ? 7 : seqLen)
    .map<SequenceToken>((o) => ({
      id: o.id,
      label: o.name,
      kind: 'object',
      objectId: o.id,
    }));
  const pivotIdx = Math.min(2, objSeq4.length - 1);
  const answerBefore = objSeq4[pivotIdx - 1];
  const beforeChoices = shuffle([
    answerBefore,
    ...objSeq4.filter((t) => t.id !== answerBefore.id).slice(0, 3),
  ]);
  rounds.push({
    id: 'm3-before',
    sequence: objSeq4,
    question: `Apakah objek yang berada SEBELUM ${objSeq4[pivotIdx].label}?`,
    options: beforeChoices.map((t) => ({
      id: t.id,
      label: t.label,
      token: t,
    })),
    correctOptionId: answerBefore.id,
    explanation: `${answerBefore.label} berada tepat sebelum ${objSeq4[pivotIdx].label}.`,
  });

  // Round 5: Choose the exact full sequence (3-4 items so it is clear & fun!)
  const fullLen = level === 1 ? 3 : 4;
  const fullSeq = shuffle(GAME_OBJECTS)
    .slice(0, fullLen)
    .map<SequenceToken>((o) => ({
      id: o.id,
      label: o.name,
      kind: 'object',
      objectId: o.id,
    }));
  const wrongA = [...fullSeq].reverse();
  const wrongB = [fullSeq[1], fullSeq[0], ...fullSeq.slice(2)];
  const wrongC = [...fullSeq.slice(1), fullSeq[0]];

  rounds.push({
    id: 'm3-full',
    sequence: fullSeq,
    question: 'Pilih susunan objek yang SAMA seperti yang adik lihat tadi!',
    options: shuffle([
      {id: 'correct', label: fullSeq.map((t) => t.label).join(' → '), fullSequence: fullSeq},
      {id: 'wrongA', label: wrongA.map((t) => t.label).join(' → '), fullSequence: wrongA},
      {id: 'wrongB', label: wrongB.map((t) => t.label).join(' → '), fullSequence: wrongB},
      {id: 'wrongC', label: wrongC.map((t) => t.label).join(' → '), fullSequence: wrongC},
    ]),
    correctOptionId: 'correct',
    explanation: `Susunan yang betul ialah ${fullSeq.map((t) => t.label).join(' → ')}.`,
  });

  return rounds;
}

/* ============================================================================
   MODUL 4: INGAT GAMBAR
   5 ilustrasi suasana penuh dengan soalan tepat berdasarkan gambar asal
   ============================================================================ */
export interface SceneQuestion {
  id: string;
  question: string;
  options: {id: string; label: string; colorKey?: ObjectColorKey}[];
  correctId: string;
  explanation: string;
}

export interface IngatGambarSceneData {
  sceneId: StorySceneId;
  title: string;
  parentPrompt: string;
  questions: SceneQuestion[];
}

export const STORY_SCENES_DATA: IngatGambarSceneData[] = [
  {
    sceneId: 'taman_permainan',
    title: 'Taman Permainan Ceria',
    parentPrompt: 'Ajak anak melihat kucing, belon, warna baju budak, bola dan burung di langit.',
    questions: [
      {
        id: 'tp-1',
        question: 'Berapa ekor kucing yang kelihatan dalam gambar tadi?',
        options: [
          {id: '1', label: '1 ekor'},
          {id: '2', label: '2 ekor'},
          {id: '3', label: '3 ekor'},
          {id: '4', label: '4 ekor'},
        ],
        correctId: '2',
        explanation: 'Terdapat 2 ekor kucing oren di atas rumput.',
      },
      {
        id: 'tp-2',
        question: 'Apakah warna baju budak dalam gambar itu?',
        options: [
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
        ],
        correctId: 'biru',
        explanation: 'Budak di taman permainan itu memakai baju berwarna Biru.',
      },
      {
        id: 'tp-3',
        question: 'Berapa biji belon yang terikat pada bangku tadi?',
        options: [
          {id: '2', label: '2 biji'},
          {id: '3', label: '3 biji'},
          {id: '4', label: '4 biji'},
          {id: '5', label: '5 biji'},
        ],
        correctId: '3',
        explanation: 'Ada 3 biji belon: merah, biru dan kuning.',
      },
      {
        id: 'tp-4',
        question: 'Apakah warna bola yang berada di sebelah budak itu?',
        options: [
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
        ],
        correctId: 'merah',
        explanation: 'Bola di sebelah budak itu berwarna Merah.',
      },
    ],
  },
  {
    sceneId: 'ruang_makan',
    title: 'Ruang Makan Keluarga',
    parentPrompt: 'Perhatikan objek di atas meja, haiwan di bawah meja dan warna jam di dinding.',
    questions: [
      {
        id: 'rm-1',
        question: 'Apakah yang berada di atas meja bersama kek dan teko biru?',
        options: [
          {id: 'epal', label: '2 biji epal merah'},
          {id: 'pisang', label: '2 biji pisang'},
          {id: 'bola', label: 'Sebiji bola'},
          {id: 'buku', label: 'Sebuah buku'},
        ],
        correctId: 'epal',
        explanation: 'Di atas meja terdapat 2 biji epal merah, sebiji kek dan teko biru.',
      },
      {
        id: 'rm-2',
        question: 'Berapakah batang lilin di atas kek coklat tadi?',
        options: [
          {id: '1', label: '1 lilin'},
          {id: '2', label: '2 lilin'},
          {id: '3', label: '3 lilin'},
          {id: '4', label: '4 lilin'},
        ],
        correctId: '3',
        explanation: 'Ada 3 batang lilin menyala di atas kek coklat.',
      },
      {
        id: 'rm-3',
        question: 'Haiwan apakah yang duduk di bawah meja?',
        options: [
          {id: 'kucing', label: 'Kucing putih'},
          {id: 'arnab', label: 'Arnab'},
          {id: 'itik', label: 'Itik'},
          {id: 'burung', label: 'Burung'},
        ],
        correctId: 'kucing',
        explanation: 'Seekor kucing putih sedang duduk di bawah meja.',
      },
      {
        id: 'rm-4',
        question: 'Apakah warna jam bulat yang tergantung di dinding?',
        options: [
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
        ],
        correctId: 'hijau',
        explanation: 'Jam bulat di dinding berwarna Hijau.',
      },
    ],
  },
  {
    sceneId: 'pantai_indah',
    title: 'Pantai Indah',
    parentPrompt: 'Perhatikan payung pantai, ketam di atas pasir, perahu layar biru dan ikan oren di laut.',
    questions: [
      {
        id: 'pi-1',
        question: 'Berapa ekor ikan oren yang melompat di laut?',
        options: [
          {id: '1', label: '1 ekor'},
          {id: '2', label: '2 ekor'},
          {id: '3', label: '3 ekor'},
          {id: '4', label: '4 ekor'},
        ],
        correctId: '3',
        explanation: 'Ada 3 ekor ikan oren melompat di atas air laut.',
      },
      {
        id: 'pi-2',
        question: 'Apakah warna payung pantai yang terbuka di atas pasir?',
        options: [
          {id: 'merah_putih', label: 'Merah dan Putih', colorKey: 'merah'},
          {id: 'hijau_kuning', label: 'Hijau dan Kuning', colorKey: 'hijau'},
          {id: 'biru_kuning', label: 'Biru dan Kuning', colorKey: 'biru'},
          {id: 'ungu_putih', label: 'Ungu dan Putih', colorKey: 'ungu'},
        ],
        correctId: 'merah_putih',
        explanation: 'Payung pantai di atas pasir berbelang Merah dan Putih.',
      },
      {
        id: 'pi-3',
        question: 'Apakah haiwan berwarna merah yang berada di atas pasir?',
        options: [
          {id: 'ketam', label: 'Ketam merah'},
          {id: 'kucing', label: 'Kucing'},
          {id: 'itik', label: 'Itik'},
          {id: 'burung', label: 'Burung'},
        ],
        correctId: 'ketam',
        explanation: 'Seekor ketam merah comel berada di atas pasir.',
      },
      {
        id: 'pi-4',
        question: 'Apakah warna layar perahu di laut tadi?',
        options: [
          {id: 'biru', label: 'Biru dan Putih', colorKey: 'biru'},
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
        ],
        correctId: 'biru',
        explanation: 'Perahu layar di laut berwarna Biru dan Putih.',
      },
    ],
  },
  {
    sceneId: 'ladang_pak_mat',
    title: 'Ladang Pak Mat',
    parentPrompt: 'Kira bilangan itik di kolam, lembu, epal di pokok dan warna traktor.',
    questions: [
      {
        id: 'lp-1',
        question: 'Berapa ekor itik kuning berenang di dalam kolam?',
        options: [
          {id: '1', label: '1 ekor'},
          {id: '2', label: '2 ekor'},
          {id: '3', label: '3 ekor'},
          {id: '4', label: '4 ekor'},
        ],
        correctId: '3',
        explanation: 'Ada 3 ekor itik kuning di dalam kolam biru.',
      },
      {
        id: 'lp-2',
        question: 'Berapa biji epal merah kelihatan pada pokok epal?',
        options: [
          {id: '2', label: '2 biji'},
          {id: '3', label: '3 biji'},
          {id: '4', label: '4 biji'},
          {id: '5', label: '5 biji'},
        ],
        correctId: '5',
        explanation: 'Terdapat 5 biji epal merah besar pada pokok epal itu.',
      },
      {
        id: 'lp-3',
        question: 'Apakah warna traktor yang berada di ladang itu?',
        options: [
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
        ],
        correctId: 'hijau',
        explanation: 'Traktor di ladang Pak Mat berwarna Hijau.',
      },
      {
        id: 'lp-4',
        question: 'Berapa ekor lembu yang kelihatan dalam gambar tadi?',
        options: [
          {id: '1', label: '1 ekor'},
          {id: '2', label: '2 ekor'},
          {id: '3', label: '3 ekor'},
          {id: '4', label: '4 ekor'},
        ],
        correctId: '2',
        explanation: 'Ada 2 ekor lembu bertompok hitam putih.',
      },
    ],
  },
  {
    sceneId: 'bilik_tidur',
    title: 'Bilik Tidur Adik',
    parentPrompt: 'Lihat warna selimut katil, patung di atas katil, buku dan bintang di dinding.',
    questions: [
      {
        id: 'bt-1',
        question: 'Apakah warna selimut pada katil adik?',
        options: [
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
        ],
        correctId: 'ungu',
        explanation: 'Selimut di atas katil berwarna Ungu.',
      },
      {
        id: 'bt-2',
        question: 'Apakah mainan yang duduk di atas katil?',
        options: [
          {id: 'teddy', label: 'Teddy Bear coklat'},
          {id: 'kereta', label: 'Kereta mainan'},
          {id: 'kapal', label: 'Kapal terbang'},
          {id: 'belon', label: 'Belon'},
        ],
        correctId: 'teddy',
        explanation: 'Seekor patung Teddy Bear coklat duduk di atas katil.',
      },
      {
        id: 'bt-3',
        question: 'Berapakah bintang kuning yang melekat di dinding bilik?',
        options: [
          {id: '2', label: '2 bintang'},
          {id: '3', label: '3 bintang'},
          {id: '4', label: '4 bintang'},
          {id: '5', label: '5 bintang'},
        ],
        correctId: '3',
        explanation: 'Terdapat 3 bintang kuning di dinding bilik tidur.',
      },
      {
        id: 'bt-4',
        question: 'Apakah objek yang berada di atas karpet biru?',
        options: [
          {id: 'bola', label: 'Bola sepak'},
          {id: 'kasut', label: 'Kasut merah'},
          {id: 'topi', label: 'Topi'},
          {id: 'epal', label: 'Epal'},
        ],
        correctId: 'bola',
        explanation: 'Sebiji bola sepak berada di atas karpet biru.',
      },
    ],
  },
];

export function getSceneForLevel(level: DifficultyLevel): IngatGambarSceneData[] {
  if (level === 1) return [STORY_SCENES_DATA[0], STORY_SCENES_DATA[1]];
  if (level === 2) return [STORY_SCENES_DATA[2], STORY_SCENES_DATA[3]];
  return [STORY_SCENES_DATA[4], STORY_SCENES_DATA[0]];
}

/* ============================================================================
   MODUL 5: INGAT NOMBOR
   Tahap 1: 3 nombor (1-9), Tahap 2: 4 nombor (1-12), Tahap 3: 5 nombor (1-20)
   ============================================================================ */
export interface NumberCardItem {
  value: number;
  color: ColorToken;
}

export interface IngatNomborRound {
  id: string;
  cards: NumberCardItem[];
  question: string;
  options: {id: string; label: string; value?: number; sequence?: number[]}[];
  correctOptionId: string;
  explanation: string;
}

function pickUniqueNumbers(count: number, maxVal: number): number[] {
  const pool = Array.from({length: maxVal}, (_, i) => i + 1);
  return shuffle(pool).slice(0, count);
}

export function generateIngatNomborRounds(level: DifficultyLevel): IngatNomborRound[] {
  const count = level === 1 ? 3 : level === 2 ? 4 : 5;
  const maxVal = level === 1 ? 9 : level === 2 ? 12 : 20;
  const rounds: IngatNomborRound[] = [];

  // Round 1: Nombor pada kad warna tertentu
  const nums1 = pickUniqueNumbers(count, maxVal);
  const cols1 = shuffle(COLOR_TOKENS).slice(0, count);
  const cards1 = nums1.map((value, idx) => ({value, color: cols1[idx]}));
  const targetCard1 = cards1[Math.floor(Math.random() * cards1.length)];
  const extraDistractors1 = pickUniqueNumbers(10, maxVal).filter((n) => !nums1.includes(n));
  const opts1 = shuffle([targetCard1.value, ...nums1.filter((n) => n !== targetCard1.value).slice(0, 2), extraDistractors1[0]]);

  rounds.push({
    id: 'm5-color',
    cards: cards1,
    question: `Apakah nombor yang tertulis pada kad berwarna ${targetCard1.color.label}?`,
    options: opts1.map((v) => ({id: String(v), label: String(v), value: v})),
    correctOptionId: String(targetCard1.value),
    explanation: `Kad berwarna ${targetCard1.color.label} mempunyai nombor ${targetCard1.value}.`,
  });

  // Round 2: Nombor di kedudukan kedua
  const nums2 = pickUniqueNumbers(count, maxVal);
  const cols2 = shuffle(COLOR_TOKENS).slice(0, count);
  const cards2 = nums2.map((value, idx) => ({value, color: cols2[idx]}));
  const targetVal2 = nums2[1];
  const extra2 = pickUniqueNumbers(10, maxVal).filter((n) => !nums2.includes(n));
  const opts2 = shuffle([targetVal2, nums2[0], nums2[nums2.length - 1], extra2[0]]);

  rounds.push({
    id: 'm5-pos',
    cards: cards2,
    question: 'Apakah nombor KEDUA yang adik lihat dari kiri tadi?',
    options: opts2.map((v) => ({id: String(v), label: String(v), value: v})),
    correctOptionId: String(targetVal2),
    explanation: `Nombor kedua dalam urutan ${nums2.join(' → ')} ialah ${targetVal2}.`,
  });

  // Round 3: Nombor paling BESAR
  const nums3 = pickUniqueNumbers(count, maxVal);
  const cols3 = shuffle(COLOR_TOKENS).slice(0, count);
  const cards3 = nums3.map((value, idx) => ({value, color: cols3[idx]}));
  const maxNum = Math.max(...nums3);
  const opts3 = shuffle(nums3.slice(0, 4).includes(maxNum) ? nums3.slice(0, 4) : [maxNum, ...nums3.filter((n) => n !== maxNum).slice(0, 3)]);
  while (opts3.length < 4) {
    const extra = pickUniqueNumbers(10, maxVal).find((n) => !opts3.includes(n)) ?? 9;
    opts3.push(extra);
  }

  rounds.push({
    id: 'm5-max',
    cards: cards3,
    question: 'Apakah nombor yang PALING BESAR antara kad tadi?',
    options: shuffle(opts3).map((v) => ({id: String(v), label: String(v), value: v})),
    correctOptionId: String(maxNum),
    explanation: `Nombor paling besar yang ditunjukkan tadi ialah ${maxNum}.`,
  });

  // Round 4: Nombor paling KECIL
  const nums4 = pickUniqueNumbers(count, maxVal);
  const cols4 = shuffle(COLOR_TOKENS).slice(0, count);
  const cards4 = nums4.map((value, idx) => ({value, color: cols4[idx]}));
  const minNum = Math.min(...nums4);
  const opts4 = shuffle(nums4.slice(0, 4).includes(minNum) ? nums4.slice(0, 4) : [minNum, ...nums4.filter((n) => n !== minNum).slice(0, 3)]);
  while (opts4.length < 4) {
    const extra = pickUniqueNumbers(10, maxVal).find((n) => !opts4.includes(n)) ?? 1;
    opts4.push(extra);
  }

  rounds.push({
    id: 'm5-min',
    cards: cards4,
    question: 'Apakah nombor yang PALING KECIL antara kad tadi?',
    options: shuffle(opts4).map((v) => ({id: String(v), label: String(v), value: v})),
    correctOptionId: String(minNum),
    explanation: `Nombor paling kecil yang ditunjukkan tadi ialah ${minNum}.`,
  });

  // Round 5: Pilih urutan nombor tepat
  const seqLen5 = level === 1 ? 3 : 4;
  const nums5 = pickUniqueNumbers(seqLen5, maxVal);
  const cols5 = shuffle(COLOR_TOKENS).slice(0, seqLen5);
  const cards5 = nums5.map((value, idx) => ({value, color: cols5[idx]}));
  const rev5 = [...nums5].reverse();
  const swap5 = [nums5[1], nums5[0], ...nums5.slice(2)];
  const rot5 = [...nums5.slice(1), nums5[0]];

  rounds.push({
    id: 'm5-seq',
    cards: cards5,
    question: 'Pilih susunan nombor yang SAMA seperti yang adik lihat tadi!',
    options: shuffle([
      {id: 'ok', label: nums5.join('  →  '), sequence: nums5},
      {id: 'w1', label: rev5.join('  →  '), sequence: rev5},
      {id: 'w2', label: swap5.join('  →  '), sequence: swap5},
      {id: 'w3', label: rot5.join('  →  '), sequence: rot5},
    ]),
    correctOptionId: 'ok',
    explanation: `Urutan nombor yang tepat ialah ${nums5.join(' → ')}.`,
  });

  return rounds;
}

/* ============================================================================
   MODUL 6: INGAT CERITA (CERITA PENDEK BAHASA MELAYU BERSAMA IBU BAPA)
   6 cerita lengkap luar talian merangkumi Tahap 1, Tahap 2 dan Tahap 3
   ============================================================================ */
export interface IngatCeritaOption {
  id: string;
  label: string;
  objectId?: string;
  colorKey?: ObjectColorKey;
}

export interface IngatCeritaQuestion {
  id: string;
  question: string;
  options: IngatCeritaOption[];
  correctId: string;
  explanation: string;
}

export interface IngatCeritaData {
  storyId: string;
  level: DifficultyLevel;
  title: string;
  subtitle: string;
  sentences: string[];
  visualObjectIds: string[];
  questions: IngatCeritaQuestion[];
}

export const INGAT_CERITA_DATA: IngatCeritaData[] = [
  {
    storyId: 'cerita_taman_adam',
    level: 1,
    title: 'Adam Pergi ke Taman',
    subtitle: 'Cerita Ringkas · 3 Ayat',
    sentences: [
      'Pada suatu pagi, Adam memakai topi kuning dan membawa sebiji bola biru ke taman.',
      'Di taman, Adam nampak seekor kucing oren yang comel sedang duduk di bawah pokok.',
      'Adam makan dua biji epal merah sebelum pulang ke rumah dengan gembira.',
    ],
    visualObjectIds: ['topi', 'bola', 'kucing', 'epal'],
    questions: [
      {
        id: 'cta-1',
        question: 'Apakah warna topi yang dipakai oleh Adam?',
        options: [
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
        ],
        correctId: 'kuning',
        explanation: 'Adam memakai topi berwarna Kuning semasa pergi ke taman.',
      },
      {
        id: 'cta-2',
        question: 'Apakah mainan yang dibawa oleh Adam ke taman?',
        options: [
          {id: 'bola', label: 'Bola biru', objectId: 'bola'},
          {id: 'teddy', label: 'Teddy Bear', objectId: 'teddy'},
          {id: 'basikal', label: 'Basikal', objectId: 'basikal'},
          {id: 'belon', label: 'Belon', objectId: 'belon'},
        ],
        correctId: 'bola',
        explanation: 'Adam membawa sebiji bola biru ke taman.',
      },
      {
        id: 'cta-3',
        question: 'Haiwan apakah yang Adam nampak di bawah pokok?',
        options: [
          {id: 'kucing', label: 'Kucing', objectId: 'kucing'},
          {id: 'arnab', label: 'Arnab', objectId: 'arnab'},
          {id: 'itik', label: 'Itik', objectId: 'itik'},
          {id: 'burung', label: 'Burung', objectId: 'burung'},
        ],
        correctId: 'kucing',
        explanation: 'Adam nampak seekor kucing oren yang comel di bawah pokok.',
      },
      {
        id: 'cta-4',
        question: 'Buah apakah yang dimakan oleh Adam sebelum pulang?',
        options: [
          {id: 'epal', label: 'Epal merah', objectId: 'epal'},
          {id: 'pisang', label: 'Pisang', objectId: 'pisang'},
          {id: 'anggur', label: 'Anggur', objectId: 'anggur'},
          {id: 'tembikai', label: 'Tembikai', objectId: 'tembikai'},
        ],
        correctId: 'epal',
        explanation: 'Adam makan dua biji epal merah sebelum pulang ke rumah.',
      },
    ],
  },
  {
    storyId: 'cerita_hari_jadi_aina',
    level: 1,
    title: 'Hari Jadi Aina',
    subtitle: 'Cerita Ringkas · 3 Ayat',
    sentences: [
      'Hari ini ialah hari jadi Aina yang ke enam tahun.',
      'Ibu membuat sebiji kek yang sedap dan menghias ruang tamu dengan belon merah.',
      'Ayah pula menghadiahkan seekor patung Teddy Bear coklat kepada Aina.',
    ],
    visualObjectIds: ['kek', 'belon', 'teddy', 'bunga'],
    questions: [
      {
        id: 'hja-1',
        question: 'Hari jadi siapakah yang disambut dalam cerita tadi?',
        options: [
          {id: 'aina', label: 'Aina'},
          {id: 'adam', label: 'Adam'},
          {id: 'ali', label: 'Ali'},
          {id: 'sara', label: 'Sara'},
        ],
        correctId: 'aina',
        explanation: 'Cerita tadi tentang hari jadi Aina yang ke enam tahun.',
      },
      {
        id: 'hja-2',
        question: 'Apakah makanan yang dibuat oleh ibu untuk Aina?',
        options: [
          {id: 'kek', label: 'Kek', objectId: 'kek'},
          {id: 'epal', label: 'Epal', objectId: 'epal'},
          {id: 'pisang', label: 'Pisang', objectId: 'pisang'},
          {id: 'oren', label: 'Oren', objectId: 'oren'},
        ],
        correctId: 'kek',
        explanation: 'Ibu membuat sebiji kek yang sedap untuk Aina.',
      },
      {
        id: 'hja-3',
        question: 'Apakah warna belon yang menghias ruang tamu?',
        options: [
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
        ],
        correctId: 'merah',
        explanation: 'Ruang tamu dihias dengan belon berwarna Merah.',
      },
      {
        id: 'hja-4',
        question: 'Apakah hadiah yang diberikan oleh ayah kepada Aina?',
        options: [
          {id: 'teddy', label: 'Teddy Bear', objectId: 'teddy'},
          {id: 'buku', label: 'Buku', objectId: 'buku'},
          {id: 'bola', label: 'Bola', objectId: 'bola'},
          {id: 'kasut', label: 'Kasut', objectId: 'kasut'},
        ],
        correctId: 'teddy',
        explanation: 'Ayah menghadiahkan seekor patung Teddy Bear coklat kepada Aina.',
      },
    ],
  },
  {
    storyId: 'cerita_berkelah_pantai',
    level: 2,
    title: 'Berkelah di Tepi Pantai',
    subtitle: 'Cerita Sederhana · 4 Ayat',
    sentences: [
      'Pada hari Ahad, Adam dan Aina menaiki kereta merah bersama ibu dan ayah ke pantai.',
      'Di tepi laut, mereka melihat tiga ekor ikan biru melompat di atas air.',
      'Ibu membuka payung ungu supaya mereka tidak panas terkena matahari.',
      'Selepas bermain pasir, mereka makan buah tembikai dan pisang yang manis.',
    ],
    visualObjectIds: ['kereta', 'ikan', 'payung', 'tembikai'],
    questions: [
      {
        id: 'bkp-1',
        question: 'Kenderaan apakah yang dinaiki oleh keluarga Adam ke pantai?',
        options: [
          {id: 'kereta', label: 'Kereta merah', objectId: 'kereta'},
          {id: 'basikal', label: 'Basikal', objectId: 'basikal'},
          {id: 'bot', label: 'Perahu', objectId: 'bot'},
          {id: 'kapal_terbang', label: 'Kapal Terbang', objectId: 'kapal_terbang'},
        ],
        correctId: 'kereta',
        explanation: 'Mereka menaiki kereta merah bersama ibu dan ayah.',
      },
      {
        id: 'bkp-2',
        question: 'Berapa ekor ikan biru yang mereka nampak melompat di laut?',
        options: [
          {id: '1', label: '1 ekor'},
          {id: '2', label: '2 ekor'},
          {id: '3', label: '3 ekor'},
          {id: '5', label: '5 ekor'},
        ],
        correctId: '3',
        explanation: 'Ada 3 ekor ikan biru melompat di atas air laut.',
      },
      {
        id: 'bkp-3',
        question: 'Apakah warna payung yang dibuka oleh ibu?',
        options: [
          {id: 'ungu', label: 'Ungu', colorKey: 'ungu'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
        ],
        correctId: 'ungu',
        explanation: 'Ibu membuka payung berwarna Ungu di tepi pantai.',
      },
      {
        id: 'bkp-4',
        question: 'Apakah buah yang dimakan selepas mereka bermain pasir?',
        options: [
          {id: 'tembikai', label: 'Tembikai dan Pisang', objectId: 'tembikai'},
          {id: 'epal', label: 'Epal dan Anggur', objectId: 'epal'},
          {id: 'oren', label: 'Oren sahaja', objectId: 'oren'},
          {id: 'kek', label: 'Kek coklat', objectId: 'kek'},
        ],
        correctId: 'tembikai',
        explanation: 'Mereka makan buah tembikai dan pisang yang manis.',
      },
    ],
  },
  {
    storyId: 'cerita_zoo_riang',
    level: 2,
    title: 'Lawatan ke Taman Haiwan',
    subtitle: 'Cerita Sederhana · 4 Ayat',
    sentences: [
      'Aina membawa sebuah buku hijau dan sepasang kasut merah ke taman haiwan.',
      'Haiwan pertama yang Aina jumpa ialah seekor gajah besar yang sedang minum air.',
      'Kemudian, Aina memberi lobak kepada dua ekor arnab putih yang sangat jinak.',
      'Sebelum pulang, seekor burung biru terbang di langit sambil menyanyi merdu.',
    ],
    visualObjectIds: ['buku', 'gajah', 'arnab', 'burung'],
    questions: [
      {
        id: 'lzr-1',
        question: 'Apakah warna buku yang dibawa oleh Aina?',
        options: [
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
        ],
        correctId: 'hijau',
        explanation: 'Aina membawa sebuah buku berwarna Hijau.',
      },
      {
        id: 'lzr-2',
        question: 'Haiwan apakah yang PERTAMA sekali Aina jumpa?',
        options: [
          {id: 'gajah', label: 'Gajah', objectId: 'gajah'},
          {id: 'arnab', label: 'Arnab', objectId: 'arnab'},
          {id: 'kucing', label: 'Kucing', objectId: 'kucing'},
          {id: 'itik', label: 'Itik', objectId: 'itik'},
        ],
        correctId: 'gajah',
        explanation: 'Haiwan pertama yang Aina jumpa ialah seekor gajah besar.',
      },
      {
        id: 'lzr-3',
        question: 'Berapa ekor arnab putih yang Aina beri makan?',
        options: [
          {id: '1', label: '1 ekor'},
          {id: '2', label: '2 ekor'},
          {id: '4', label: '4 ekor'},
          {id: '5', label: '5 ekor'},
        ],
        correctId: '2',
        explanation: 'Aina memberi lobak kepada 2 ekor arnab putih.',
      },
      {
        id: 'lzr-4',
        question: 'Haiwan apakah yang terbang di langit sebelum Aina pulang?',
        options: [
          {id: 'burung', label: 'Burung biru', objectId: 'burung'},
          {id: 'itik', label: 'Itik kuning', objectId: 'itik'},
          {id: 'ikan', label: 'Ikan', objectId: 'ikan'},
          {id: 'kucing', label: 'Kucing', objectId: 'kucing'},
        ],
        correctId: 'burung',
        explanation: 'Seekor burung biru terbang di langit sambil menyanyi merdu.',
      },
    ],
  },
  {
    storyId: 'cerita_kampung_datuk',
    level: 3,
    title: 'Cuti di Kampung Datuk',
    subtitle: 'Cerita Mencabar · 5 Ayat',
    sentences: [
      'Pada cuti sekolah, Adam menunggang basikal hijau di halaman rumah datuk.',
      'Di tepi kolam, empat ekor itik kuning sedang berenang dengan gembira.',
      'Nenek memetik sejambak bunga merah dan segugus anggur ungu dari kebun.',
      'Pada waktu petang, Adam melihat sebuah kapal terbang melintas tinggi di awan.',
      'Malam itu, Adam dan Aina mengira lima butir bintang terang sebelum tidur.',
    ],
    visualObjectIds: ['basikal', 'itik', 'anggur', 'kapal_terbang', 'bintang'],
    questions: [
      {
        id: 'ckd-1',
        question: 'Apakah warna basikal yang ditunggang oleh Adam di rumah datuk?',
        options: [
          {id: 'hijau', label: 'Hijau', colorKey: 'hijau'},
          {id: 'merah', label: 'Merah', colorKey: 'merah'},
          {id: 'biru', label: 'Biru', colorKey: 'biru'},
          {id: 'kuning', label: 'Kuning', colorKey: 'kuning'},
        ],
        correctId: 'hijau',
        explanation: 'Adam menunggang basikal berwarna Hijau.',
      },
      {
        id: 'ckd-2',
        question: 'Berapa ekor itik kuning yang berenang di dalam kolam?',
        options: [
          {id: '2', label: '2 ekor'},
          {id: '3', label: '3 ekor'},
          {id: '4', label: '4 ekor'},
          {id: '6', label: '6 ekor'},
        ],
        correctId: '4',
        explanation: 'Terdapat 4 ekor itik kuning berenang di tepi kolam.',
      },
      {
        id: 'ckd-3',
        question: 'Apakah buah berwarna ungu yang dipetik oleh nenek?',
        options: [
          {id: 'anggur', label: 'Anggur ungu', objectId: 'anggur'},
          {id: 'epal', label: 'Epal merah', objectId: 'epal'},
          {id: 'oren', label: 'Oren', objectId: 'oren'},
          {id: 'pisang', label: 'Pisang', objectId: 'pisang'},
        ],
        correctId: 'anggur',
        explanation: 'Nenek memetik segugus anggur ungu dari kebun.',
      },
      {
        id: 'ckd-4',
        question: 'Berapa butir bintang yang dikira oleh Adam dan Aina pada waktu malam?',
        options: [
          {id: '3', label: '3 butir'},
          {id: '4', label: '4 butir'},
          {id: '5', label: '5 butir'},
          {id: '7', label: '7 butir'},
        ],
        correctId: '5',
        explanation: 'Adam dan Aina mengira 5 butir bintang terang sebelum tidur.',
      },
    ],
  },
  {
    storyId: 'cerita_pengembaraan_istana',
    level: 3,
    title: 'Pengembaraan Taman Istana',
    subtitle: 'Cerita Mencabar · 5 Ayat',
    sentences: [
      'Adam dan Aina berjalan merentasi taman bunga menuju ke istana kecil di atas bukit.',
      'Adam membawa sebuah perahu mainan manakala Aina membawa tiga biji buah oren.',
      'Di tengah jalan, mereka bertemu seekor arnab comel yang sedang melompat di jambatan.',
      'Matahari bersinar cerah berwarna kuning emas di langit biru yang luas.',
      'Apabila tiba di pintu istana, mereka mendapat sebutir bintang emas sebagai ganjaran!',
    ],
    visualObjectIds: ['bot', 'oren', 'arnab', 'matahari', 'bintang'],
    questions: [
      {
        id: 'pti-1',
        question: 'Apakah mainan yang dibawa oleh Adam dalam perjalanan ke istana?',
        options: [
          {id: 'bot', label: 'Perahu mainan', objectId: 'bot'},
          {id: 'kereta', label: 'Kereta', objectId: 'kereta'},
          {id: 'bola', label: 'Bola', objectId: 'bola'},
          {id: 'teddy', label: 'Teddy Bear', objectId: 'teddy'},
        ],
        correctId: 'bot',
        explanation: 'Adam membawa sebuah perahu mainan.',
      },
      {
        id: 'pti-2',
        question: 'Berapa biji buah oren yang dibawa oleh Aina?',
        options: [
          {id: '1', label: '1 biji'},
          {id: '2', label: '2 biji'},
          {id: '3', label: '3 biji'},
          {id: '4', label: '4 biji'},
        ],
        correctId: '3',
        explanation: 'Aina membawa 3 biji buah oren.',
      },
      {
        id: 'pti-3',
        question: 'Haiwan apakah yang melompat di atas jambatan tadi?',
        options: [
          {id: 'arnab', label: 'Arnab', objectId: 'arnab'},
          {id: 'kucing', label: 'Kucing', objectId: 'kucing'},
          {id: 'gajah', label: 'Gajah', objectId: 'gajah'},
          {id: 'burung', label: 'Burung', objectId: 'burung'},
        ],
        correctId: 'arnab',
        explanation: 'Mereka bertemu seekor arnab comel yang melompat di jambatan.',
      },
      {
        id: 'pti-4',
        question: 'Apakah ganjaran yang diterima apabila mereka tiba di pintu istana?',
        options: [
          {id: 'bintang', label: 'Bintang emas', objectId: 'bintang'},
          {id: 'kek', label: 'Sebiji kek', objectId: 'kek'},
          {id: 'topi', label: 'Topi baru', objectId: 'topi'},
          {id: 'buku', label: 'Buku cerita', objectId: 'buku'},
        ],
        correctId: 'bintang',
        explanation: 'Mereka mendapat sebutir bintang emas sebagai ganjaran!',
      },
    ],
  },
];

export function getStoriesForLevel(level: DifficultyLevel): IngatCeritaData[] {
  const exact = INGAT_CERITA_DATA.filter((s) => s.level === level);
  return exact.length > 0 ? exact : INGAT_CERITA_DATA;
}

export function getModuleMeta(id: ModuleId): ModuleMetadata {
  return MODULES_META.find((m) => m.id === id) ?? MODULES_META[0];
}
