import type {MusicVolume} from '../types/game';

// 100% Offline Procedural Web Audio API Engine:
// - Tactile 3D Toybox Button & Game SFX (zero voice-over, zero speech synthesis)
// - Cozy Nintendo/Ghibli-inspired Marimba & Warm Rhodes Background Music Loop

let audioCtx: AudioContext | null = null;
let musicMasterGain: GainNode | null = null;
let musicInputBus: GainNode | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext})
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state !== 'running') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Unlocks Web Audio safely on first touch/pointerdown across iOS Safari, iPadOS & Android WebView */
export function unlockAudioEngine() {
  const ctx = getAudioContext();
  if (ctx && ctx.state !== 'running') {
    ctx.resume().catch(() => {});
  }
}

/** Suspends Web Audio cleanly when app goes to background or phone screen locks */
export function suspendAudioEngine() {
  if (audioCtx && audioCtx.state === 'running') {
    audioCtx.suspend().catch(() => {});
  }
}

/**
 * Builds a warm, cozy acoustic room bus:
 * Input -> Warm Lowpass (1250 Hz, zero harshness) -> Dry + Gentle Soft Echo -> Master Gain -> Destination
 */
function ensureMusicBus(ctx: AudioContext): {input: GainNode; master: GainNode} {
  if (!musicMasterGain || !musicInputBus) {
    musicInputBus = ctx.createGain();
    musicInputBus.gain.setValueAtTime(1, ctx.currentTime);

    // Warm mellow tone shaper (removes piercing/beepy high frequencies)
    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(1250, ctx.currentTime);
    warmFilter.Q.setValueAtTime(0.55, ctx.currentTime);

    // Subtle soft-room stereo ambience using two gentle cross-filtered delays
    const delayA = ctx.createDelay(1.0);
    delayA.delayTime.setValueAtTime(0.24, ctx.currentTime);
    const delayB = ctx.createDelay(1.0);
    delayB.delayTime.setValueAtTime(0.37, ctx.currentTime);

    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.setValueAtTime(920, ctx.currentTime);

    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.22, ctx.currentTime);

    const feedbackGain = ctx.createGain();
    feedbackGain.gain.setValueAtTime(0.18, ctx.currentTime);

    musicMasterGain = ctx.createGain();
    musicMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    // Dry path
    musicInputBus.connect(warmFilter);
    warmFilter.connect(musicMasterGain);

    // Cozy soft ambience path
    warmFilter.connect(delayA);
    delayA.connect(wetFilter);
    wetFilter.connect(delayB);
    delayB.connect(feedbackGain);
    feedbackGain.connect(delayA);
    wetFilter.connect(wetGain);
    delayB.connect(wetGain);
    wetGain.connect(musicMasterGain);

    musicMasterGain.connect(ctx.destination);
  }
  return {input: musicInputBus, master: musicMasterGain};
}

/** Warm wooden kalimba / felt-piano melody voice (gentle, rounded, zero click) */
function playKalimbaNote(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  volume: number,
) {
  const fundamental = ctx.createOscillator();
  const body = ctx.createOscillator();
  const env = ctx.createGain();
  const bodyGain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, startTime);

  // Soft warm octave-shimmer that decays quickly like a real wooden kalimba tine
  body.type = 'sine';
  body.frequency.setValueAtTime(freq * 2, startTime);

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(volume, startTime + 0.024);
  env.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + duration * 0.35);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  bodyGain.gain.setValueAtTime(0.0001, startTime);
  bodyGain.gain.linearRampToValueAtTime(volume * 0.16, startTime + 0.014);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.32);

  fundamental.connect(env);
  body.connect(bodyGain);
  bodyGain.connect(env);
  env.connect(dest);

  fundamental.start(startTime);
  body.start(startTime);
  fundamental.stop(startTime + duration + 0.04);
  body.stop(startTime + duration + 0.04);
}

/** Delicate harp / ukulele pluck for friendly garden accompaniment */
function playHarpPluck(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  volume: number,
) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, startTime);

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(volume, startTime + 0.018);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(env);
  env.connect(dest);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.04);
}

/** Fluffy warm cloud-pad chord cushion (pure sine voices with soft breathing swell) */
function playCloudPadChord(
  ctx: AudioContext,
  dest: AudioNode,
  freqs: number[],
  startTime: number,
  duration: number,
  volume: number,
) {
  const perVoice = volume / freqs.length;
  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    // Tiny organic chorus warmth (sub-cent detune)
    osc.frequency.setValueAtTime(freq * (1 + (idx - 1.5) * 0.0008), startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(perVoice, startTime + 0.35);
    env.gain.setValueAtTime(perVoice * 0.85, startTime + duration * 0.62);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  });
}

/** Round, cozy warm bass pulse */
function playCozyBass(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  volume: number,
) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(volume, startTime + 0.05);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(env);
  env.connect(dest);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

/* ============================================================================
   1. TACTILE 3D TOYBOX SOUND EFFECTS (SFX)
   ============================================================================ */

/** Warm, friendly soft wooden-bubble pop when ANY button is pressed */
export function playButtonClick(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(660, now + 0.055);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.095);
}

/** Alias kept for compatibility */
export function playTapChime(enabled: boolean) {
  playButtonClick(enabled);
}

/** Soft airy card-flip pop for transitions */
export function playCardFlip(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(560, now + 0.09);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.13);
}

/** Friendly upbeat 3-note kalimba chime when starting a mission */
export function playStartGame(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playKalimbaNote(ctx, ctx.destination, 349.23, now, 0.22, 0.11); // F4
  playKalimbaNote(ctx, ctx.destination, 440.0, now + 0.085, 0.22, 0.11); // A4
  playKalimbaNote(ctx, ctx.destination, 523.25, now + 0.17, 0.34, 0.12); // C5
}

/** Soft gentle wooden tick for final 3 seconds of countdown */
export function playTimerTick(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playKalimbaNote(ctx, ctx.destination, 698.46, now, 0.08, 0.055);
}

/** Joyful warm sparkling chime for correct answer */
export function playCorrectChime(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playKalimbaNote(ctx, ctx.destination, 523.25, now, 0.24, 0.12); // C5
  playKalimbaNote(ctx, ctx.destination, 659.25, now + 0.08, 0.24, 0.12); // E5
  playKalimbaNote(ctx, ctx.destination, 783.99, now + 0.16, 0.28, 0.13); // G5
  playKalimbaNote(ctx, ctx.destination, 1046.5, now + 0.25, 0.44, 0.12); // C6
}

/** Gentle, warm encouraging cartoon boop for trying again (never harsh) */
export function playTryAgainChime(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playKalimbaNote(ctx, ctx.destination, 392.0, now, 0.18, 0.08); // G4
  playKalimbaNote(ctx, ctx.destination, 349.23, now + 0.13, 0.26, 0.075); // F4
}

/** Celebratory warm garden fanfare for finishing a level or opening a chest */
export function playVictoryChime(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes: [number, number, number][] = [
    [349.23, 0.0, 0.2], // F4
    [440.0, 0.1, 0.2], // A4
    [523.25, 0.2, 0.2], // C5
    [698.46, 0.31, 0.28], // F5
    [523.25, 0.47, 0.18], // C5
    [698.46, 0.59, 0.58], // F5
  ];
  notes.forEach(([freq, offset, dur]) => {
    playKalimbaNote(ctx, ctx.destination, freq, now + offset, dur, 0.12);
  });
  playCloudPadChord(
    ctx,
    ctx.destination,
    [174.61, 220.0, 261.63, 349.23],
    now + 0.55,
    1.1,
    0.11,
  );
}

/* ============================================================================
   2. SUNLIT FANTASY GARDEN BACKGROUND MUSIC (100% OFFLINE PROCEDURAL SOUNDTRACK)
   Warm, gentle, kid-friendly 16-bar F-Major Acoustic Kalimba + Soft Harp + Cloud Pad
   Relaxed 82 BPM — soothing for 6-year-olds & never overpowers parents reading aloud
   ============================================================================ */

const N = {
  C3: 130.81,
  D3: 146.83,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// 16 warm, sunny F-major bars (Section A: Bars 1-8, Section B: Bars 9-16)
const GARDEN_BARS: {bass: number; pad: number[]; harp: number[]}[] = [
  // Section A — Sunny Morning Meadow
  {bass: N.F3, pad: [N.F3, N.A3, N.C4, N.F4], harp: [N.F4, N.A4, N.C5, N.A4]}, // F
  {bass: N.C3, pad: [N.C4, N.E4, N.G4], harp: [N.E4, N.G4, N.C5, N.G4]}, // C
  {bass: N.D3, pad: [N.D4, N.F4, N.A4], harp: [N.D4, N.F4, N.A4, N.F4]}, // Dm
  {bass: N.Bb3 / 2, pad: [N.Bb3, N.D4, N.F4], harp: [N.D4, N.F4, N.Bb4, N.F4]}, // Bb
  {bass: N.F3, pad: [N.F3, N.A3, N.C4, N.E4], harp: [N.F4, N.A4, N.C5, N.A4]}, // Fmaj7
  {bass: N.Bb3 / 2, pad: [N.Bb3, N.D4, N.F4, N.A4], harp: [N.D4, N.F4, N.A4, N.F4]}, // Bbmaj7
  {bass: N.G3 / 2, pad: [N.G3, N.Bb3, N.D4, N.F4], harp: [N.G4, N.Bb4, N.D5, N.Bb4]}, // Gm7
  {bass: N.C3, pad: [N.C4, N.E4, N.G4, N.A4], harp: [N.E4, N.G4, N.C5, N.G4]}, // C6

  // Section B — Gentle Butterfly Walk
  {bass: N.Bb3 / 2, pad: [N.Bb3, N.D4, N.F4, N.A4], harp: [N.F4, N.Bb4, N.D5, N.Bb4]}, // Bbmaj7
  {bass: N.F3, pad: [N.F3, N.A3, N.C4, N.F4], harp: [N.A4, N.C5, N.F4, N.C5]}, // F
  {bass: N.G3 / 2, pad: [N.G3, N.Bb3, N.D4], harp: [N.G4, N.Bb4, N.D5, N.Bb4]}, // Gm
  {bass: N.C3, pad: [N.C4, N.E4, N.G4], harp: [N.G4, N.C5, N.E4, N.G4]}, // C
  {bass: N.A3 / 2, pad: [N.A3, N.C4, N.E4, N.G4], harp: [N.A4, N.C5, N.E5, N.C5]}, // Am7
  {bass: N.D3, pad: [N.D4, N.F4, N.A4, N.C5], harp: [N.F4, N.A4, N.D5, N.A4]}, // Dm7
  {bass: N.Bb3 / 2, pad: [N.Bb3, N.D4, N.F4], harp: [N.D4, N.F4, N.Bb4, N.A4]}, // Bb
  {bass: N.C3, pad: [N.C4, N.F4, N.G4, N.A4], harp: [N.E4, N.G4, N.C5, N.G4]}, // Csus/resolve
];

// Gentle, hummable 128-step (eighth-note) warm kalimba lullaby-playtime melody
// Kept comfortably in mid-sweet register (C4–F5) so it is NEVER shrill or tiring
const GARDEN_MELODY_128: (number | null)[] = [
  // Bar 1 (F)
  N.A4, null, N.C5, null, N.A4, N.G4, N.F4, null,
  // Bar 2 (C)
  N.G4, null, N.A4, null, N.G4, null, N.E4, null,
  // Bar 3 (Dm)
  N.F4, null, N.A4, null, N.C5, N.A4, N.F4, null,
  // Bar 4 (Bb)
  N.D4, null, N.F4, N.G4, N.F4, null, null, null,
  // Bar 5 (Fmaj7)
  N.A4, null, N.C5, null, N.D5, N.C5, N.A4, null,
  // Bar 6 (Bbmaj7)
  N.Bb4, null, N.A4, N.G4, N.F4, null, N.D4, null,
  // Bar 7 (Gm7)
  N.G4, null, N.Bb4, null, N.A4, null, N.G4, null,
  // Bar 8 (C6)
  N.A4, null, N.G4, null, N.E4, null, null, null,

  // Bar 9 (Bbmaj7)
  N.D5, null, N.C5, null, N.Bb4, N.A4, N.F4, null,
  // Bar 10 (F)
  N.C5, null, N.A4, null, N.F4, null, N.A4, null,
  // Bar 11 (Gm)
  N.Bb4, null, N.A4, N.G4, N.Bb4, null, N.D5, null,
  // Bar 12 (C)
  N.C5, null, N.G4, null, N.A4, null, null, null,
  // Bar 13 (Am7)
  N.C5, null, N.E5, null, N.D5, N.C5, N.A4, null,
  // Bar 14 (Dm7)
  N.A4, null, N.C5, N.A4, N.F4, null, N.G4, null,
  // Bar 15 (Bb)
  N.Bb4, null, N.A4, N.G4, N.F4, null, N.G4, null,
  // Bar 16 (C -> soft home cadence)
  N.A4, null, N.G4, null, N.F4, null, null, null,
];

let bgmTimerId: number | null = null;
let bgmPlaying = false;
let bgmStep = 0;
let bgmNextStepTime = 0;
let bgmTargetVolume: MusicVolume = 'perlahan';

// Gentle relaxed 82 BPM (0.3658s per eighth note) — calm, swaying, child-friendly pace
const EIGHTH_DURATION = 60 / 82 / 2;

function getTargetGain(vol: MusicVolume): number {
  return vol === 'sederhana' ? 0.36 : 0.22;
}

function scheduleBgmStep(ctx: AudioContext, stepIdx: number, time: number) {
  const {input} = ensureMusicBus(ctx);

  const barIdx = Math.floor(stepIdx / 8) % GARDEN_BARS.length;
  const stepInBar = stepIdx % 8;
  const bar = GARDEN_BARS[barIdx];

  // 1. Soft breathing cloud pad + warm round bass on beat 1
  if (stepInBar === 0) {
    playCloudPadChord(ctx, input, bar.pad, time, EIGHTH_DURATION * 7.8, 0.19);
    playCozyBass(ctx, input, bar.bass, time, EIGHTH_DURATION * 4.2, 0.2);
  }

  // Gentle bass sway on beat 3
  if (stepInBar === 4) {
    playCozyBass(ctx, input, bar.bass * 1.5, time, EIGHTH_DURATION * 3.4, 0.11);
  }

  // 2. Gentle fingerpicked harp/ukulele arpeggio on every quarter beat (steps 0, 2, 4, 6)
  if (stepInBar % 2 === 0) {
    const harpNote = bar.harp[(stepInBar / 2) % bar.harp.length];
    // Slight natural human feel (soft accent on beat 1, softer on off-beats)
    const harpVol = stepInBar === 0 ? 0.085 : 0.065;
    playHarpPluck(ctx, input, harpNote, time + 0.015, EIGHTH_DURATION * 2.4, harpVol);
  }

  // 3. Warm wooden kalimba melody note
  const melodyFreq = GARDEN_MELODY_128[stepIdx % GARDEN_MELODY_128.length];
  if (melodyFreq) {
    const isPhraseDownbeat = stepInBar === 0 || stepInBar === 4;
    playKalimbaNote(
      ctx,
      input,
      melodyFreq,
      time,
      EIGHTH_DURATION * 2.35,
      isPhraseDownbeat ? 0.21 : 0.17,
    );
  }
}

function bgmSchedulerTick() {
  if (!bgmPlaying || !audioCtx) return;
  if (audioCtx.state !== 'running') return;

  // Prevent note-burst overlap after returning from background/device sleep
  if (bgmNextStepTime < audioCtx.currentTime - 0.15) {
    bgmNextStepTime = audioCtx.currentTime + 0.06;
  }

  const scheduleAhead = 0.32;
  while (bgmNextStepTime < audioCtx.currentTime + scheduleAhead) {
    scheduleBgmStep(audioCtx, bgmStep, bgmNextStepTime);
    bgmNextStepTime += EIGHTH_DURATION;
    bgmStep = (bgmStep + 1) % 128;
  }
}

export function startBackgroundMusic(volume: MusicVolume = 'perlahan') {
  bgmTargetVolume = volume;
  const ctx = getAudioContext();
  if (!ctx) return;

  const {master} = ensureMusicBus(ctx);
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  // Warm gentle fade-in so it never startles the child
  master.gain.setTargetAtTime(getTargetGain(volume), now, 0.32);

  if (bgmPlaying) return;

  bgmPlaying = true;
  bgmNextStepTime = ctx.currentTime + 0.1;
  bgmTimerId = window.setInterval(bgmSchedulerTick, 100);
}

export function setBackgroundMusicVolume(volume: MusicVolume) {
  bgmTargetVolume = volume;
  if (!audioCtx || !musicMasterGain || !bgmPlaying) return;
  const now = audioCtx.currentTime;
  musicMasterGain.gain.cancelScheduledValues(now);
  musicMasterGain.gain.setTargetAtTime(getTargetGain(volume), now, 0.16);
}

export function stopBackgroundMusic() {
  bgmPlaying = false;
  if (bgmTimerId !== null) {
    window.clearInterval(bgmTimerId);
    bgmTimerId = null;
  }
  if (audioCtx && musicMasterGain) {
    const now = audioCtx.currentTime;
    musicMasterGain.gain.cancelScheduledValues(now);
    musicMasterGain.gain.setTargetAtTime(0.0001, now, 0.12);
  }
}

export function syncBackgroundMusic(enabled: boolean, volume: MusicVolume) {
  if (enabled) {
    startBackgroundMusic(volume);
  } else {
    stopBackgroundMusic();
  }
}

export function isBackgroundMusicActive(): boolean {
  return bgmPlaying && bgmTargetVolume !== undefined;
}
