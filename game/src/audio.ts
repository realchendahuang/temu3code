// Pure procedural Web Audio API comedy sound effects, character voices & 12-day adaptive BGM
// Zero external audio files, 100% CC0; master DynamicsCompressor bus prevents clipping under heavy combat.

export type BgmIntensity = 0 | 1 | 2;
export type StageBgmTheme =
  | 'meadow'
  | 'bridge'
  | 'furnace'
  | 'studio'
  | 'court'
  | 'yacht'
  | 'moon'
  | 'meta'
  | 'casino'
  | 'olympus'
  | 'arctic'
  | 'blackhole';
export type EndingJingleKind = 'saint' | 'spin' | 'unhinged' | 'defeat';
export type VoiceSpeaker =
  | 'theo_rage'
  | 'theo_vip'
  | 'dev'
  | 'blogger'
  | 'sniffer'
  | 'gdpr'
  | 'vip'
  | 'streamer'
  | 'judge'
  | 'pr_queen'
  | 'intern'
  | 'shark'
  | 'ai_bot'
  | 'orbital'
  | 'algo'
  | 'vc_whale'
  | 'dealer'
  | 'titan'
  | 'taxman'
  | 'omega';

interface ToneOptions {
  freq: number;
  endFreq?: number;
  glideDelay?: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
  attack?: number;
  hold?: number;
  filterFreq?: number;
  peakFilterFreq?: number;
  endFilterFreq?: number;
  filterType?: BiquadFilterType;
  q?: number;
  detune?: number;
  pan?: number;
  dest?: 'sfx' | 'bgm';
  vibratoHz?: number;
  vibratoDepth?: number;
  vibratoDelay?: number;
}

interface NoiseOptions {
  duration: number;
  gain?: number;
  filterFreq?: number;
  peakFilterFreq?: number;
  endFilterFreq?: number;
  filterType?: BiquadFilterType;
  q?: number;
  pan?: number;
  delay?: number;
  attack?: number;
  dest?: 'sfx' | 'bgm';
}

const midiToHz = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

// ============================================================================
// DAY 1 — MEADOW ("The Beef"): Sunny Medieval-Comedy D-Major / Urgent D-Minor
// ============================================================================

// 0 = rest (64 eighth-notes = 8 bars)
const MEADOW_MELODY_MAJOR: readonly number[] = [
  // Bar 1 (D)
  62, 0, 66, 69, 74, 0, 71, 69,
  // Bar 2 (A)
  69, 0, 64, 67, 66, 0, 64, 0,
  // Bar 3 (Bm)
  62, 64, 66, 69, 71, 0, 69, 66,
  // Bar 4 (G -> A)
  67, 0, 66, 64, 69, 0, 0, 0,
  // Bar 5 (D)
  74, 0, 73, 71, 69, 0, 66, 69,
  // Bar 6 (G)
  71, 0, 74, 71, 67, 0, 69, 71,
  // Bar 7 (Em -> D/F#)
  76, 0, 74, 71, 74, 0, 69, 66,
  // Bar 8 (A turnaround)
  64, 66, 67, 69, 64, 0, 69, 0,
];

const MEADOW_MELODY_MINOR: readonly number[] = [
  // Bar 1 (Dm)
  62, 62, 65, 69, 74, 0, 72, 69,
  // Bar 2 (C / Am)
  72, 0, 70, 69, 67, 0, 64, 67,
  // Bar 3 (Bb)
  65, 65, 69, 70, 74, 0, 70, 69,
  // Bar 4 (Gm -> A7)
  67, 69, 70, 67, 69, 0, 73, 0,
  // Bar 5 (Dm)
  74, 74, 72, 70, 69, 0, 65, 69,
  // Bar 6 (Gm)
  70, 70, 74, 70, 67, 0, 69, 70,
  // Bar 7 (Bb -> C)
  74, 0, 72, 70, 72, 0, 76, 72,
  // Bar 8 (A7 turnaround)
  73, 0, 69, 73, 76, 74, 73, 69,
];

const MEADOW_CHORDS_MAJOR: readonly (readonly [number, number, number])[] = [
  [50, 54, 57], [50, 54, 57], // Bar 1: D
  [45, 49, 52], [45, 49, 52], // Bar 2: A
  [47, 50, 54], [47, 50, 54], // Bar 3: Bm
  [43, 47, 50], [45, 49, 52], // Bar 4: G -> A
  [50, 54, 57], [50, 54, 57], // Bar 5: D
  [43, 47, 50], [43, 47, 50], // Bar 6: G
  [52, 55, 59], [54, 57, 62], // Bar 7: Em -> D/F#
  [45, 49, 52], [45, 52, 55], // Bar 8: A -> A7
];

const MEADOW_CHORDS_MINOR: readonly (readonly [number, number, number])[] = [
  [50, 53, 57], [50, 53, 57], // Bar 1: Dm
  [48, 52, 55], [45, 48, 52], // Bar 2: C -> Am
  [46, 50, 53], [46, 50, 53], // Bar 3: Bb
  [43, 46, 50], [45, 49, 52], // Bar 4: Gm -> A
  [50, 53, 57], [50, 53, 57], // Bar 5: Dm
  [43, 46, 50], [43, 46, 50], // Bar 6: Gm
  [46, 50, 53], [48, 52, 55], // Bar 7: Bb -> C
  [45, 49, 52], [45, 49, 55], // Bar 8: A -> A7
];

// ============================================================================
// DAY 2 — BRIDGE ("Going Viral"): Silent-Film Slapstick Chase / Newsroom E-Minor
// ============================================================================

const BRIDGE_MELODY_CHASE: readonly number[] = [
  // Bar 1 (Em chromatic slapstick hook)
  64, 67, 71, 70, 71, 76, 75, 76,
  // Bar 2 (Em -> B7 tumbling run)
  74, 72, 71, 69, 67, 66, 63, 71,
  // Bar 3 (Em -> Am newsflash call)
  64, 67, 71, 76, 72, 0, 76, 72,
  // Bar 4 (B7 silent-film cliffhanger)
  71, 70, 71, 72, 71, 66, 63, 0,
  // Bar 5 (Em viral ticker surge)
  76, 76, 75, 76, 79, 78, 76, 71,
  // Bar 6 (Am -> D7)
  72, 72, 71, 72, 74, 72, 71, 69,
  // Bar 7 (G -> C escalating chase)
  67, 71, 74, 79, 76, 72, 76, 79,
  // Bar 8 (B7 frantic chromatic whip-back)
  78, 77, 78, 79, 78, 75, 71, 0,
];

const BRIDGE_BASS_WALK: readonly number[] = [
  // Bar 1 (Em)
  40, 0, 43, 0, 47, 0, 46, 47,
  // Bar 2 (Em -> B7)
  40, 0, 43, 45, 47, 0, 42, 47,
  // Bar 3 (Em -> Am)
  40, 0, 47, 46, 45, 0, 48, 45,
  // Bar 4 (B7)
  47, 0, 42, 45, 47, 46, 45, 42,
  // Bar 5 (Em)
  40, 0, 47, 0, 43, 0, 46, 47,
  // Bar 6 (Am -> D7)
  45, 0, 48, 49, 50, 0, 45, 42,
  // Bar 7 (G -> C)
  43, 0, 47, 48, 48, 0, 43, 46,
  // Bar 8 (B7 -> D# leading back to E)
  47, 46, 47, 48, 47, 45, 42, 39,
];

const BRIDGE_CHORDS: readonly (readonly [number, number, number])[] = [
  [52, 55, 59], [52, 55, 59], // Bar 1: Em
  [52, 55, 59], [47, 51, 57], // Bar 2: Em -> B7
  [52, 55, 59], [45, 48, 52], // Bar 3: Em -> Am
  [47, 51, 57], [47, 51, 54], // Bar 4: B7
  [52, 55, 59], [52, 55, 59], // Bar 5: Em
  [45, 48, 52], [50, 54, 60], // Bar 6: Am -> D7
  [43, 47, 50], [48, 52, 55], // Bar 7: G -> C
  [47, 51, 57], [47, 51, 54], // Bar 8: B7
];

// ============================================================================
// DAY 3 — FURNACE ("4 AM Panic"): Smoking Server-Room Synthwave / Lo-Fi C-Minor
// ============================================================================

const FURNACE_MELODY_LOFI: readonly number[] = [
  // Bar 1 (Cm)
  72, 0, 74, 75, 79, 0, 75, 0,
  // Bar 2 (Ab)
  75, 0, 72, 0, 68, 0, 72, 74,
  // Bar 3 (Fm)
  72, 0, 68, 65, 68, 0, 72, 0,
  // Bar 4 (G7)
  71, 0, 67, 71, 74, 0, 0, 0,
  // Bar 5 (Cm -> Eb)
  72, 0, 75, 79, 82, 0, 79, 75,
  // Bar 6 (Ab -> Fm)
  75, 0, 72, 74, 72, 0, 68, 65,
  // Bar 7 (Eb -> G7)
  67, 0, 70, 74, 71, 0, 74, 77,
  // Bar 8 (Cm -> G7)
  75, 0, 72, 67, 71, 0, 67, 0,
];

const FURNACE_MELODY_ALERT: readonly number[] = [
  // Bar 1 (Cm alert synth riff)
  72, 72, 0, 75, 79, 75, 74, 72,
  // Bar 2 (Ab)
  75, 72, 75, 79, 80, 79, 75, 72,
  // Bar 3 (Fm)
  77, 77, 0, 75, 72, 75, 72, 68,
  // Bar 4 (G7)
  71, 74, 77, 74, 79, 77, 74, 71,
  // Bar 5 (Cm -> Eb)
  72, 75, 79, 82, 84, 82, 79, 75,
  // Bar 6 (Ab -> Fm)
  80, 79, 75, 72, 77, 75, 72, 68,
  // Bar 7 (Eb -> G7)
  75, 79, 82, 79, 83, 79, 77, 74,
  // Bar 8 (Cm -> G7)
  84, 79, 75, 72, 74, 77, 79, 71,
];

const FURNACE_CHORDS: readonly (readonly [number, number, number])[] = [
  [48, 51, 55], [48, 51, 55], // Bar 1: Cm
  [44, 48, 51], [44, 48, 51], // Bar 2: Ab
  [41, 44, 48], [41, 44, 48], // Bar 3: Fm
  [43, 47, 50], [43, 47, 53], // Bar 4: G -> G7
  [48, 51, 55], [51, 55, 58], // Bar 5: Cm -> Eb
  [44, 48, 51], [41, 44, 48], // Bar 6: Ab -> Fm
  [51, 55, 58], [43, 47, 53], // Bar 7: Eb -> G7
  [48, 51, 55], [43, 47, 50], // Bar 8: Cm -> G7
];

// ============================================================================
// DAY 4 — STUDIO ("Livestream Comeback Show"): Funky Talk-Show / Breaking-News Panic (Gm / Bb)
// ============================================================================

const STUDIO_MELODY_GROOVE: readonly number[] = [
  // Bar 1 (Gm7 funky talk-show hook)
  67, 0, 70, 72, 74, 0, 70, 67,
  // Bar 2 (Bb -> F upbeat broadcast lift)
  74, 0, 77, 74, 72, 0, 69, 0,
  // Bar 3 (Cm7 cheeky podcast groove)
  72, 0, 75, 74, 72, 70, 67, 0,
  // Bar 4 (Eb -> D7 snappy turnaround)
  70, 0, 67, 70, 66, 0, 62, 0,
  // Bar 5 (Gm7 -> Bb)
  67, 70, 74, 0, 77, 0, 74, 72,
  // Bar 6 (Eb -> F)
  75, 0, 74, 72, 77, 0, 72, 69,
  // Bar 7 (Cm7 -> Gm/D)
  72, 0, 75, 79, 74, 0, 70, 67,
  // Bar 8 (Eb -> D7 punchy brass pick-up)
  75, 0, 74, 72, 74, 0, 66, 0,
];

const STUDIO_MELODY_PANIC: readonly number[] = [
  // Bar 1 (Gm breaking-news headline panic)
  74, 74, 0, 79, 77, 74, 70, 74,
  // Bar 2 (Bb -> F urgent live-feed surge)
  77, 77, 0, 82, 81, 77, 72, 77,
  // Bar 3 (Cm7)
  79, 0, 75, 79, 82, 79, 75, 72,
  // Bar 4 (Eb -> D7 rising newsroom alarm)
  75, 74, 75, 79, 78, 74, 78, 81,
  // Bar 5 (Gm -> Bb)
  79, 79, 0, 77, 74, 77, 79, 82,
  // Bar 6 (Eb -> F)
  82, 79, 75, 79, 81, 77, 72, 77,
  // Bar 7 (Cm7 -> Gm/D)
  84, 82, 79, 75, 79, 77, 74, 70,
  // Bar 8 (Eb -> D7 frantic broadcast whip-back)
  75, 75, 79, 75, 78, 78, 81, 74,
];

// Notes >= 51 trigger bright slap-bass octave pops; lower notes play punchy thumb-slap bass
const STUDIO_SLAP_BASS: readonly number[] = [
  // Bar 1 (Gm7)
  43, 0, 55, 43, 0, 46, 48, 50,
  // Bar 2 (Bb -> F)
  46, 0, 58, 46, 41, 0, 53, 45,
  // Bar 3 (Cm7)
  48, 0, 60, 48, 0, 46, 43, 46,
  // Bar 4 (Eb -> D7)
  39, 0, 51, 39, 38, 0, 42, 45,
  // Bar 5 (Gm7 -> Bb)
  43, 0, 55, 43, 46, 0, 58, 48,
  // Bar 6 (Eb -> F)
  39, 0, 51, 39, 41, 0, 53, 45,
  // Bar 7 (Cm7 -> Gm/D)
  48, 0, 55, 48, 50, 0, 46, 43,
  // Bar 8 (Eb -> D7)
  39, 39, 51, 0, 38, 42, 45, 50,
];

const STUDIO_CHORDS: readonly (readonly [number, number, number])[] = [
  [55, 58, 62], [55, 58, 62], // Bar 1: Gm
  [58, 62, 65], [53, 57, 60], // Bar 2: Bb -> F
  [48, 51, 55], [48, 51, 55], // Bar 3: Cm
  [51, 55, 58], [50, 54, 60], // Bar 4: Eb -> D7
  [55, 58, 62], [58, 62, 65], // Bar 5: Gm -> Bb
  [51, 55, 58], [53, 57, 60], // Bar 6: Eb -> F
  [48, 51, 55], [50, 55, 58], // Bar 7: Cm -> Gm/D
  [51, 55, 58], [50, 54, 60], // Bar 8: Eb -> D7
];

// ============================================================================
// DAY 5 — COURT ("Grand Courthouse Hearing"): Harpsichord Inquiry / Verdict Showdown (A-Minor)
// ============================================================================

const COURT_MELODY_INQUIRY: readonly number[] = [
  // Bar 1 (Am regal cross-examination motif)
  69, 0, 72, 76, 72, 71, 69, 0,
  // Bar 2 (F -> E7 courtroom harmonic-minor sting)
  69, 0, 72, 69, 68, 0, 64, 0,
  // Bar 3 (Dm -> Am/C)
  74, 0, 72, 69, 72, 0, 76, 72,
  // Bar 4 (Bdim -> E7 dramatic baroque suspense)
  71, 74, 72, 71, 68, 0, 71, 0,
  // Bar 5 (Am -> G rising testimony tension)
  76, 0, 72, 76, 79, 0, 74, 71,
  // Bar 6 (F -> C)
  77, 0, 76, 72, 76, 0, 72, 0,
  // Bar 7 (Dm -> F baroque harpsichord cascade)
  74, 72, 74, 77, 76, 74, 72, 69,
  // Bar 8 (E -> E7 unresolved gavel tension)
  71, 0, 68, 71, 76, 0, 74, 71,
];

const COURT_MELODY_VERDICT: readonly number[] = [
  // Bar 1 (Am soaring heroic-satire objection brass)
  69, 0, 76, 76, 79, 77, 76, 72,
  // Bar 2 (F -> E7 fierce courtroom showdown)
  77, 77, 0, 76, 74, 76, 71, 68,
  // Bar 3 (Dm -> Am/C)
  74, 0, 77, 81, 79, 76, 72, 76,
  // Bar 4 (Bdim -> E7 grand cliffhanger)
  74, 72, 71, 74, 76, 0, 80, 0,
  // Bar 5 (Am -> G climax fanfare)
  81, 81, 0, 79, 76, 79, 74, 79,
  // Bar 6 (F -> C turnabout brass flourish)
  77, 76, 77, 81, 79, 0, 76, 72,
  // Bar 7 (Dm -> F final charge)
  74, 76, 77, 81, 81, 79, 77, 76,
  // Bar 8 (E -> E7 thunderous verdict cadence)
  76, 0, 80, 83, 80, 76, 74, 71,
];

const COURT_CHORDS: readonly (readonly [number, number, number])[] = [
  [57, 60, 64], [57, 60, 64], // Bar 1: Am
  [53, 57, 60], [52, 56, 62], // Bar 2: F -> E7
  [50, 53, 57], [48, 52, 57], // Bar 3: Dm -> Am/C
  [50, 53, 59], [52, 56, 59], // Bar 4: Bdim -> E
  [57, 60, 64], [55, 59, 62], // Bar 5: Am -> G
  [53, 57, 60], [52, 55, 60], // Bar 6: F -> C
  [50, 53, 57], [53, 57, 60], // Bar 7: Dm -> F
  [52, 56, 59], [52, 56, 62], // Bar 8: E -> E7
];

// Smooth baroque courtroom bass line (A2 -> F2 -> E2 -> D2 -> C2 -> B1 -> E2 ...)
const COURT_BASS_ROOTS: readonly number[] = [
  45, 45, // Bar 1: A2
  41, 40, // Bar 2: F2 -> E2
  38, 36, // Bar 3: D2 -> C2
  35, 40, // Bar 4: B1 -> E2
  45, 43, // Bar 5: A2 -> G2
  41, 36, // Bar 6: F2 -> C2
  38, 41, // Bar 7: D2 -> F2
  40, 40, // Bar 8: E2 -> E2
];

// ============================================================================
// DAY 6 — YACHT ("Sunset IPO Superyacht Party"): Yacht-Rock Synth-Funk (F-Maj / Dm) -> Hostile Takeover Panic!
// ============================================================================

const YACHT_MELODY_SUNSET: readonly number[] = [
  // Bar 1 (Fmaj7 breezy tropical sunset hook)
  72, 0, 74, 76, 77, 0, 76, 72,
  // Bar 2 (Dm9 silky yacht-rock answer)
  74, 0, 72, 69, 72, 0, 69, 0,
  // Bar 3 (Gm7 -> C9 buoyant champagne groove)
  70, 0, 74, 77, 76, 0, 74, 72,
  // Bar 4 (Am7 -> Dm7 sunset breeze repose)
  76, 0, 72, 69, 74, 0, 0, 0,
  // Bar 5 (Bbmaj7 soaring golden-hour deck euphoria)
  77, 0, 81, 79, 77, 0, 74, 77,
  // Bar 6 (Am7 -> Dm7)
  79, 0, 76, 72, 74, 0, 69, 72,
  // Bar 7 (Gm7 -> C9sus4 classic yacht-rock lift)
  74, 0, 77, 79, 77, 0, 74, 72,
  // Bar 8 (Fmaj7 -> C13 cheeky IPO toast turnaround)
  72, 74, 77, 76, 79, 0, 76, 0,
];

const YACHT_MELODY_PANIC: readonly number[] = [
  // Bar 1 (Dm hostile takeover siren-brass hook)
  74, 74, 0, 77, 81, 79, 77, 74,
  // Bar 2 (Bb -> C Wall-Street bell surge)
  77, 0, 74, 70, 76, 0, 79, 76,
  // Bar 3 (Dm -> F trading-floor escalation)
  81, 81, 0, 77, 81, 84, 81, 77,
  // Bar 4 (Gm -> A7 margin-call tension)
  79, 77, 79, 82, 81, 0, 73, 76,
  // Bar 5 (Dm high-stakes climax)
  86, 86, 0, 84, 81, 77, 81, 74,
  // Bar 6 (Gm -> C crashing red-candle dash)
  82, 0, 79, 74, 79, 84, 79, 76,
  // Bar 7 (Bb -> Gm shark-fin pursuit)
  81, 77, 74, 77, 79, 82, 79, 74,
  // Bar 8 (A -> A7 urgent closing-bell whip-back)
  81, 0, 76, 81, 85, 81, 79, 76,
];

// Buoyant disco-funk octave bassline (F-Major / D-Minor); notes >= 48 pop brightly on the upper octave
const YACHT_BASS_FUNK: readonly number[] = [
  // Bar 1 (Fmaj7)
  41, 0, 53, 41, 0, 53, 45, 48,
  // Bar 2 (Dm9)
  38, 0, 50, 38, 0, 50, 41, 45,
  // Bar 3 (Gm7 -> C9)
  43, 0, 55, 43, 36, 0, 48, 43,
  // Bar 4 (Am7 -> Dm7)
  45, 0, 57, 45, 38, 0, 50, 41,
  // Bar 5 (Bbmaj7)
  46, 0, 58, 46, 0, 58, 50, 53,
  // Bar 6 (Am7 -> Dm7)
  45, 0, 57, 45, 38, 0, 50, 45,
  // Bar 7 (Gm7 -> C9sus4)
  43, 0, 55, 43, 36, 0, 48, 50,
  // Bar 8 (Fmaj7 -> C13)
  41, 0, 53, 45, 36, 48, 36, 43,
];

// Lush 4-note Rhodes electric-piano voicings (Fmaj7, Dm9, Gm7, C9, Bbmaj7, C9sus4, C13)
const YACHT_CHORDS_SUNSET: readonly (readonly [number, number, number, number])[] = [
  [53, 57, 60, 64], [53, 57, 60, 64], // Bar 1: Fmaj7
  [50, 53, 57, 64], [50, 53, 57, 64], // Bar 2: Dm9
  [55, 58, 62, 65], [52, 58, 62, 67], // Bar 3: Gm7 -> C9
  [57, 60, 64, 67], [50, 53, 57, 60], // Bar 4: Am7 -> Dm7
  [58, 62, 65, 69], [58, 62, 65, 69], // Bar 5: Bbmaj7
  [57, 60, 64, 67], [50, 53, 57, 60], // Bar 6: Am7 -> Dm7
  [55, 58, 62, 65], [53, 58, 60, 65], // Bar 7: Gm7 -> C9sus4
  [53, 57, 60, 64], [52, 58, 62, 69], // Bar 8: Fmaj7 -> C13
];

// Urgent Wall-Street D-Minor takeover chords for Intensity 2
const YACHT_CHORDS_PANIC: readonly (readonly [number, number, number])[] = [
  [50, 53, 57], [50, 53, 57], // Bar 1: Dm
  [46, 50, 53], [48, 52, 55], // Bar 2: Bb -> C
  [50, 53, 57], [53, 57, 60], // Bar 3: Dm -> F
  [55, 58, 62], [57, 61, 64], // Bar 4: Gm -> A
  [50, 53, 57], [50, 53, 57], // Bar 5: Dm
  [55, 58, 62], [48, 52, 55], // Bar 6: Gm -> C
  [46, 50, 53], [55, 58, 62], // Bar 7: Bb -> Gm
  [57, 61, 64], [55, 61, 64], // Bar 8: A -> A7
];

const YACHT_PANIC_BASS_ROOTS: readonly number[] = [
  38, 38, // Bar 1: D2
  34, 36, // Bar 2: Bb1 -> C2
  38, 41, // Bar 3: D2 -> F2
  43, 45, // Bar 4: G2 -> A2
  38, 38, // Bar 5: D2
  43, 36, // Bar 6: G2 -> C2
  34, 43, // Bar 7: Bb1 -> G2
  45, 45, // Bar 8: A2 -> A2
];

// ============================================================================
// DAY 7 — MOON ("Midnight Rocket Launchpad"): Retro-Futuristic Space Synthwave (Cm / Eb) -> Rocket Liftoff Grand Finale!
// ============================================================================

const MOON_MELODY_SYNTHWAVE: readonly number[] = [
  // Bar 1 (Cm9 nostalgic midnight launchpad motif)
  72, 0, 74, 75, 79, 0, 75, 74,
  // Bar 2 (Abmaj7 starry orbital shimmer)
  72, 0, 79, 75, 72, 0, 70, 0,
  // Bar 3 (Ebmaj7 -> Bb soaring cosmic horizon)
  75, 0, 79, 82, 86, 0, 82, 79,
  // Bar 4 (Fm9 -> G7sus4 countdown suspension)
  80, 0, 79, 75, 74, 0, 0, 0,
  // Bar 5 (Cm9 -> Eb/G luminous retro sci-fi climb)
  79, 0, 75, 79, 82, 0, 84, 82,
  // Bar 6 (Abmaj7 -> Bb6)
  79, 0, 75, 72, 74, 0, 77, 79,
  // Bar 7 (Fm7 -> Abmaj7 wide starry vista)
  80, 0, 84, 82, 79, 0, 75, 72,
  // Bar 8 (Eb -> G7 launch-pad turnaround)
  75, 0, 79, 75, 74, 0, 71, 0,
];

const MOON_MELODY_LIFTOFF: readonly number[] = [
  // Bar 1 (Cm heroic rocket-liftoff brass fanfare!)
  72, 0, 79, 79, 82, 0, 79, 75,
  // Bar 2 (Ab -> Bb ignition surge)
  80, 0, 79, 75, 82, 0, 79, 77,
  // Bar 3 (Eb -> Bb soaring orbital ascent!)
  87, 0, 86, 82, 86, 0, 82, 79,
  // Bar 4 (Fm -> G dramatic thruster climb)
  80, 79, 80, 84, 83, 0, 79, 74,
  // Bar 5 (Cm -> Eb starfighter chorus peak!)
  84, 84, 0, 79, 87, 0, 86, 82,
  // Bar 6 (Ab -> Bb grand orbital climb)
  84, 0, 80, 84, 86, 0, 82, 77,
  // Bar 7 (Eb -> Ab triumphant sky-high apex!)
  87, 0, 86, 87, 89, 87, 84, 80,
  // Bar 8 (Fm -> G7 cinematic turnaround!)
  84, 80, 77, 80, 83, 0, 86, 79,
];

// Pulsing analog arpeggiated space-synthwave bassline (Cm / Eb-Major rolling octave + fifths)
const MOON_BASS_ARP: readonly number[] = [
  // Bar 1 (Cm9)
  36, 48, 43, 48, 36, 48, 43, 39,
  // Bar 2 (Abmaj7)
  44, 56, 51, 56, 44, 56, 51, 48,
  // Bar 3 (Ebmaj7 -> Bb)
  39, 51, 46, 51, 46, 58, 53, 50,
  // Bar 4 (Fm9 -> G7sus4)
  41, 53, 48, 53, 43, 55, 50, 48,
  // Bar 5 (Cm9 -> Eb/G)
  36, 48, 43, 48, 43, 55, 51, 46,
  // Bar 6 (Abmaj7 -> Bb6)
  44, 56, 51, 48, 46, 58, 53, 50,
  // Bar 7 (Fm7 -> Abmaj7)
  41, 53, 48, 44, 44, 56, 51, 48,
  // Bar 8 (Eb -> G7)
  39, 51, 46, 51, 43, 55, 47, 50,
];

// Shimmering 4-note cosmic synth-pad voicings (Cm9, Abmaj7, Ebmaj7, Bb, Fm9, G7sus4, G7)
const MOON_CHORDS_SPACE: readonly (readonly [number, number, number, number])[] = [
  [48, 51, 55, 62], [48, 51, 55, 62], // Bar 1: Cm9
  [44, 48, 51, 55], [44, 48, 51, 55], // Bar 2: Abmaj7
  [51, 55, 58, 62], [46, 50, 53, 58], // Bar 3: Ebmaj7 -> Bb
  [41, 44, 48, 55], [43, 48, 50, 55], // Bar 4: Fm9 -> G7sus4
  [48, 51, 55, 62], [43, 51, 55, 58], // Bar 5: Cm9 -> Eb/G
  [44, 48, 51, 55], [46, 50, 53, 55], // Bar 6: Abmaj7 -> Bb6
  [41, 44, 48, 51], [44, 48, 51, 55], // Bar 7: Fm7 -> Abmaj7
  [51, 55, 58, 63], [43, 47, 50, 53], // Bar 8: Eb -> G7
];

// Heroic Rocket Liftoff Finale triad voicings for Intensity 2
const MOON_CHORDS_FINALE: readonly (readonly [number, number, number])[] = [
  [48, 51, 55], [48, 51, 55], // Bar 1: Cm
  [44, 48, 51], [46, 50, 53], // Bar 2: Ab -> Bb
  [51, 55, 58], [46, 50, 53], // Bar 3: Eb -> Bb
  [41, 44, 48], [43, 47, 50], // Bar 4: Fm -> G
  [48, 51, 55], [51, 55, 58], // Bar 5: Cm -> Eb
  [44, 48, 51], [46, 50, 53], // Bar 6: Ab -> Bb
  [51, 55, 58], [44, 48, 51], // Bar 7: Eb -> Ab
  [41, 44, 48], [43, 47, 53], // Bar 8: Fm -> G7
];

const MOON_FINALE_BASS_ROOTS: readonly number[] = [
  36, 36, // Bar 1: C2
  32, 34, // Bar 2: Ab1 -> Bb1
  39, 34, // Bar 3: Eb2 -> Bb1
  41, 43, // Bar 4: F2 -> G2
  36, 39, // Bar 5: C2 -> Eb2
  32, 34, // Bar 6: Ab1 -> Bb1
  39, 32, // Bar 7: Eb2 -> Ab1
  41, 43, // Bar 8: F2 -> G2
];

// ============================================================================
// DAY 8 — META ("Neon VR Metaverse Sanctuary"): Vaporwave Glitch-Electro (F#m / A-Maj) -> Cyber-Matrix Overdrive!
// ============================================================================

const META_MELODY_VAPOR: readonly number[] = [
  // Bar 1 (F#m9 dreamy neon vaporwave hook)
  73, 0, 76, 78, 80, 0, 78, 73,
  // Bar 2 (Dmaj7 slick VHS lounge echo)
  78, 0, 73, 69, 73, 0, 69, 0,
  // Bar 3 (Amaj7 -> Eadd9 luminous VR skyline)
  76, 0, 80, 81, 80, 0, 76, 71,
  // Bar 4 (Bm9 -> C#m7 floating digital suspension)
  73, 0, 71, 69, 68, 0, 0, 0,
  // Bar 5 (F#m9 -> A/E holographic spire ascent)
  78, 0, 80, 81, 85, 0, 81, 80,
  // Bar 6 (Dmaj9 -> E6)
  78, 0, 76, 73, 76, 0, 80, 76,
  // Bar 7 (Bm7 -> Dmaj7 crystalline prism cascade)
  74, 0, 78, 81, 78, 0, 73, 69,
  // Bar 8 (C#m7 -> C#7sus4 glitch-electro turnaround)
  76, 0, 73, 71, 73, 0, 68, 0,
];

const META_MELODY_OVERDRIVE: readonly number[] = [
  // Bar 1 (F#m blazing Final Boss cyberpunk anthem!)
  78, 78, 0, 81, 85, 0, 81, 78,
  // Bar 2 (D -> E soaring matrix overdrive surge)
  86, 0, 85, 81, 83, 0, 80, 76,
  // Bar 3 (A -> E/G# electric skyline climax)
  85, 85, 0, 81, 88, 0, 83, 80,
  // Bar 4 (Bm -> C# dramatic harmonic-minor voltage spike)
  86, 85, 83, 81, 80, 0, 77, 80,
  // Bar 5 (F#m -> A ultimate neon apex!)
  90, 90, 0, 85, 88, 0, 85, 81,
  // Bar 6 (D -> E rave-orchestral power climb)
  86, 0, 81, 86, 88, 0, 83, 80,
  // Bar 7 (Bm -> D blinding laser-sweep cascade!)
  83, 85, 86, 90, 86, 85, 81, 78,
  // Bar 8 (C# -> C#7 relentless final-boss turnaround!)
  80, 80, 85, 80, 89, 85, 83, 80,
];

// Rubbery syncopated acid-funk synth bassline (F#m / A-Maj); notes >= 48 pop with high-Q resonant squelch!
const META_BASS_ACID: readonly number[] = [
  // Bar 1 (F#m9)
  42, 0, 54, 42, 0, 45, 49, 54,
  // Bar 2 (Dmaj7)
  38, 0, 50, 38, 0, 45, 49, 45,
  // Bar 3 (Amaj7 -> Eadd9)
  45, 0, 57, 45, 40, 0, 52, 47,
  // Bar 4 (Bm9 -> C#m7)
  35, 0, 47, 42, 37, 0, 49, 44,
  // Bar 5 (F#m9 -> A/E)
  42, 0, 54, 42, 40, 0, 52, 45,
  // Bar 6 (Dmaj9 -> E6)
  38, 0, 50, 45, 40, 0, 52, 47,
  // Bar 7 (Bm7 -> Dmaj7)
  35, 0, 47, 42, 38, 0, 50, 45,
  // Bar 8 (C#m7 -> C#7sus4)
  37, 0, 49, 44, 37, 49, 44, 40,
];

// Lush 4-note Vaporwave poly-synth chorus voicings (F#m9, Dmaj7, Amaj7, Eadd9, Bm9, C#m7, Dmaj9, E6, C#7sus4)
const META_CHORDS_VAPOR: readonly (readonly [number, number, number, number])[] = [
  [54, 57, 61, 68], [54, 57, 61, 68], // Bar 1: F#m9
  [50, 54, 57, 61], [50, 54, 57, 61], // Bar 2: Dmaj7
  [57, 61, 64, 68], [52, 56, 59, 66], // Bar 3: Amaj7 -> Eadd9
  [47, 50, 54, 61], [49, 52, 56, 59], // Bar 4: Bm9 -> C#m7
  [54, 57, 61, 68], [52, 57, 61, 64], // Bar 5: F#m9 -> A/E
  [50, 54, 61, 64], [52, 56, 59, 61], // Bar 6: Dmaj9 -> E6
  [47, 50, 54, 57], [50, 54, 57, 61], // Bar 7: Bm7 -> Dmaj7
  [49, 52, 56, 59], [49, 54, 56, 59], // Bar 8: C#m7 -> C#7sus4
];

// Epic soaring Final Boss Cyber-Matrix Overdrive triads (F#-Minor harmonic progression)
const META_CHORDS_OVERDRIVE: readonly (readonly [number, number, number])[] = [
  [54, 57, 61], [54, 57, 61], // Bar 1: F#m
  [50, 54, 57], [52, 56, 59], // Bar 2: D -> E
  [57, 61, 64], [56, 59, 64], // Bar 3: A -> E/G#
  [47, 50, 54], [49, 53, 56], // Bar 4: Bm -> C#
  [54, 57, 61], [57, 61, 64], // Bar 5: F#m -> A
  [50, 54, 57], [52, 56, 59], // Bar 6: D -> E
  [47, 50, 54], [50, 54, 57], // Bar 7: Bm -> D
  [49, 53, 56], [49, 53, 59], // Bar 8: C# -> C#7
];

const META_OVERDRIVE_BASS_ROOTS: readonly number[] = [
  42, 42, // Bar 1: F#2
  38, 40, // Bar 2: D2 -> E2
  45, 44, // Bar 3: A2 -> G#2
  35, 37, // Bar 4: B1 -> C#2
  42, 45, // Bar 5: F#2 -> A2
  38, 40, // Bar 6: D2 -> E2
  35, 38, // Bar 7: B1 -> D2
  37, 37, // Bar 8: C#2 -> C#2
];

// ============================================================================
// DAY 9 — CASINO ("Las Vegas High-Roller Casino"): Big-Band Electro-Jazz Heist (Dm) -> High-Stakes Roulette Chase!
// ============================================================================

const CASINO_MELODY_HEIST: readonly number[] = [
  // Bar 1 (Dm9 -> Dm7 slick casino heist Rhodes/vibraphone hook)
  62, 0, 65, 69, 72, 0, 74, 0,
  // Bar 2 (Gm7 -> A7b9 smoky Vegas blues b9 lick)
  75, 74, 72, 69, 67, 0, 61, 0,
  // Bar 3 (Dm9 -> Fmaj7 chromatic jazz enclosure)
  62, 0, 69, 68, 69, 72, 76, 0,
  // Bar 4 (Bbmaj7 -> A7b9 velvet lounge turnaround)
  74, 0, 70, 69, 67, 0, 64, 0,
  // Bar 5 (Gm9 -> C9 swanky high-roller bounce)
  70, 0, 74, 77, 76, 0, 74, 72,
  // Bar 6 (Fmaj7 -> Bbmaj7)
  76, 0, 72, 69, 74, 0, 70, 69,
  // Bar 7 (Em7b5 -> A7#9 bebop heist tension)
  70, 0, 67, 64, 67, 0, 72, 73,
  // Bar 8 (Dm7 -> A7b9 cheeky snap back to bar 1)
  74, 0, 69, 65, 64, 0, 61, 0,
];

const CASINO_MELODY_ROULETTE: readonly number[] = [
  // Bar 1 (Dm blazing big-band brass chase riff!)
  74, 0, 74, 77, 81, 0, 80, 81,
  // Bar 2 (Gm -> A7 high-stakes roulette spin!)
  82, 0, 79, 74, 79, 0, 73, 76,
  // Bar 3 (Dm -> F big-band shout brass!)
  74, 77, 81, 0, 84, 0, 81, 77,
  // Bar 4 (Bb -> A7 casino getaway horn stab)
  82, 81, 79, 77, 76, 0, 73, 0,
  // Bar 5 (Gm -> C7 jackpot surge!)
  82, 0, 86, 82, 84, 0, 79, 76,
  // Bar 6 (F -> Bb swinging brass chase)
  81, 0, 84, 81, 82, 0, 77, 74,
  // Bar 7 (Em7b5 -> A7 frantic roulette climax!)
  82, 0, 79, 76, 81, 0, 85, 81,
  // Bar 8 (Dm -> A7 all-in big-band turnaround!)
  86, 86, 0, 81, 85, 0, 81, 76,
];

// Authentic swinging walking double-bass line in D-Minor (quarter-note walk + swung chromatic pickups)
const CASINO_BASS_WALK: readonly number[] = [
  // Bar 1 (Dm9 -> Dm7 walking into G2)
  38, 0, 41, 0, 45, 0, 42, 0,
  // Bar 2 (Gm7 -> A7b9 walking chromatic C#2 -> D2)
  43, 0, 46, 0, 45, 0, 40, 37,
  // Bar 3 (Dm9 -> Fmaj7 walking B2 -> Bb2)
  38, 0, 40, 0, 41, 0, 45, 47,
  // Bar 4 (Bbmaj7 -> A7b9 descending A2 -> Ab2 -> G2)
  46, 0, 41, 0, 45, 0, 44, 0,
  // Bar 5 (Gm9 -> C9 walking F#2 -> F2)
  43, 0, 46, 0, 48, 0, 43, 42,
  // Bar 6 (Fmaj7 -> Bbmaj7 walking Eb2 -> E2)
  41, 0, 45, 0, 46, 0, 41, 39,
  // Bar 7 (Em7b5 -> A7#9 walking C#2 -> D2)
  40, 0, 43, 0, 45, 0, 37, 0,
  // Bar 8 (Dm7 -> A7b9 classic bebop turnaround into D2)
  38, 0, 41, 43, 45, 0, 40, 37,
];

// Lush 4-note jazz Rhodes / Big-Band heist voicings (Dm9, Dm7, Gm7, A7b9, Fmaj7, Bbmaj7, Gm9, C9, Em7b5, A7#9)
const CASINO_CHORDS_HEIST: readonly (readonly [number, number, number, number])[] = [
  [50, 53, 57, 64], [50, 53, 57, 60], // Bar 1: Dm9 -> Dm7
  [55, 58, 62, 65], [52, 55, 58, 61], // Bar 2: Gm7 -> A7b9
  [50, 53, 57, 64], [53, 57, 60, 64], // Bar 3: Dm9 -> Fmaj7
  [46, 50, 53, 57], [52, 55, 58, 61], // Bar 4: Bbmaj7 -> A7b9
  [55, 58, 62, 69], [52, 58, 60, 62], // Bar 5: Gm9 -> C9
  [53, 57, 60, 64], [46, 50, 53, 57], // Bar 6: Fmaj7 -> Bbmaj7
  [52, 55, 58, 62], [49, 55, 60, 64], // Bar 7: Em7b5 -> A7#9
  [50, 53, 57, 60], [52, 55, 58, 61], // Bar 8: Dm7 -> A7b9
];

// Punchy 3-note big-band roulette chase brass voicings for Intensity 2
const CASINO_CHORDS_ROULETTE: readonly (readonly [number, number, number])[] = [
  [50, 53, 57], [50, 53, 60], // Bar 1: Dm -> Dm7
  [55, 58, 62], [55, 57, 61], // Bar 2: Gm -> A7
  [50, 53, 57], [53, 57, 60], // Bar 3: Dm -> F
  [46, 50, 53], [52, 55, 61], // Bar 4: Bb -> A7
  [55, 58, 62], [52, 55, 58], // Bar 5: Gm -> C7
  [53, 57, 60], [46, 50, 53], // Bar 6: F -> Bb
  [52, 55, 58], [55, 60, 64], // Bar 7: Em7b5 -> A7#9
  [50, 53, 57], [52, 55, 61], // Bar 8: Dm -> A7
];

const CASINO_ROULETTE_BASS_ROOTS: readonly number[] = [
  38, 38, // Bar 1: D2
  43, 45, // Bar 2: G2 -> A2
  38, 41, // Bar 3: D2 -> F2
  34, 45, // Bar 4: Bb1 -> A2
  43, 36, // Bar 5: G2 -> C2
  41, 34, // Bar 6: F2 -> Bb1
  40, 45, // Bar 7: E2 -> A2
  38, 45, // Bar 8: D2 -> A2
];

// ============================================================================
// DAY 10 — OLYMPUS ("Golden-Cloud Celestial Tech-Olympus"): Harp & Choir Prelude (Em/G) -> Mythic Thunder-God Final Symphony!
// ============================================================================

const OLYMPUS_MELODY_PRELUDE: readonly number[] = [
  // Bar 1 (Em9 -> Em7 noble celestial horn prelude)
  71, 0, 74, 76, 79, 0, 78, 74,
  // Bar 2 (Cmaj7 -> Dadd9 golden cloud horizon)
  76, 0, 74, 71, 74, 0, 69, 0,
  // Bar 3 (Gmaj7 -> D/F# radiant marble temple ascent)
  79, 0, 81, 83, 81, 0, 78, 74,
  // Bar 4 (Cmaj9 -> B7sus4 serene celestial pause)
  76, 0, 74, 71, 71, 0, 0, 0,
  // Bar 5 (Em9 -> Gmaj7 soaring sunlit choir lift)
  76, 0, 79, 83, 86, 0, 83, 79,
  // Bar 6 (Am9 -> Cmaj7 noble mythic poise)
  81, 0, 79, 76, 79, 0, 76, 71,
  // Bar 7 (G/B -> D golden laurel procession)
  74, 0, 79, 78, 81, 0, 78, 74,
  // Bar 8 (Cmaj7 -> B7 grand harmonic-minor prelude cadence)
  76, 0, 74, 71, 75, 0, 71, 0,
];

const OLYMPUS_MELODY_SYMPHONY: readonly number[] = [
  // Bar 1 (Em soaring heroic Thunder-God brass call!)
  76, 0, 79, 79, 83, 0, 81, 79,
  // Bar 2 (C -> D mythic titan clash!)
  84, 0, 83, 79, 81, 0, 78, 74,
  // Bar 3 (G -> D/F# triumphant sky-peak fanfare!)
  83, 83, 0, 86, 88, 0, 86, 81,
  // Bar 4 (C -> B7 dramatic olympian lightning swell)
  84, 83, 81, 79, 78, 0, 75, 78,
  // Bar 5 (Em -> G grand series finale apex!)
  88, 88, 0, 86, 83, 0, 86, 83,
  // Bar 6 (Am -> D heroic orchestral counter-charge!)
  84, 0, 81, 84, 86, 0, 81, 78,
  // Bar 7 (C -> D blazing celestial trident peak!)
  84, 86, 88, 86, 90, 0, 86, 81,
  // Bar 8 (B -> B7 thunderous grand finale turnaround!)
  87, 0, 83, 87, 91, 87, 83, 78,
];

// Shimmering 4-note Celestial Harp & Angelic Choir voicings (Em9, Cmaj7, Dadd9, Gmaj7, D/F#, B7sus4, Am9, B7)
const OLYMPUS_CHORDS_PRELUDE: readonly (readonly [number, number, number, number])[] = [
  [52, 55, 59, 66], [52, 55, 59, 62], // Bar 1: Em9 -> Em7
  [48, 52, 55, 59], [50, 54, 57, 64], // Bar 2: Cmaj7 -> Dadd9
  [55, 59, 62, 66], [54, 57, 62, 66], // Bar 3: Gmaj7 -> D/F#
  [48, 52, 55, 62], [47, 52, 54, 57], // Bar 4: Cmaj9 -> B7sus4
  [52, 55, 59, 66], [55, 59, 62, 66], // Bar 5: Em9 -> Gmaj7
  [45, 48, 52, 59], [48, 52, 55, 59], // Bar 6: Am9 -> Cmaj7
  [47, 50, 55, 62], [50, 54, 57, 62], // Bar 7: G/B -> D
  [48, 52, 55, 59], [47, 51, 54, 57], // Bar 8: Cmaj7 -> B7
];

const OLYMPUS_PRELUDE_BASS_ROOTS: readonly number[] = [
  40, 40, // Bar 1: E2
  36, 38, // Bar 2: C2 -> D2
  43, 42, // Bar 3: G2 -> F#2
  36, 35, // Bar 4: C2 -> B1
  40, 43, // Bar 5: E2 -> G2
  33, 36, // Bar 6: A1 -> C2
  35, 38, // Bar 7: B1 -> D2
  36, 35, // Bar 8: C2 -> B1
];

// Colossal Mythic Thunder-God Final Symphony triads (E-Minor / G-Major grand finale!)
const OLYMPUS_CHORDS_SYMPHONY: readonly (readonly [number, number, number])[] = [
  [52, 55, 59], [52, 55, 59], // Bar 1: Em
  [48, 52, 55], [50, 54, 57], // Bar 2: C -> D
  [55, 59, 62], [54, 57, 62], // Bar 3: G -> D/F#
  [48, 52, 55], [47, 51, 54], // Bar 4: C -> B
  [52, 55, 59], [55, 59, 62], // Bar 5: Em -> G
  [57, 60, 64], [50, 54, 57], // Bar 6: Am -> D
  [48, 52, 55], [50, 54, 57], // Bar 7: C -> D
  [47, 51, 54], [47, 51, 57], // Bar 8: B -> B7
];

const OLYMPUS_SYMPHONY_BASS_ROOTS: readonly number[] = [
  40, 40, // Bar 1: E2
  36, 38, // Bar 2: C2 -> D2
  43, 42, // Bar 3: G2 -> F#2
  36, 35, // Bar 4: C2 -> B1
  40, 43, // Bar 5: E2 -> G2
  33, 38, // Bar 6: A1 -> D2
  36, 38, // Bar 7: C2 -> D2
  35, 35, // Bar 8: B1 -> B1
];

// ============================================================================
// DAY 11 — ARCTIC ("Aurora Borealis Glacier Vault"): Nordic Aurora Ice-Bells & Chillwave (Bm/D) -> Glacier Avalanche Synth-Orchestra Chase!
// ============================================================================

const ARCTIC_MELODY_AURORA: readonly number[] = [
  // Bar 1 (Bm9 -> Bm7 sparkling Nordic aurora ice-bell motif)
  78, 0, 74, 78, 81, 0, 78, 74,
  // Bar 2 (Gmaj7 -> Dmaj7 serene glacial horizon)
  76, 0, 74, 71, 73, 0, 69, 0,
  // Bar 3 (Em9 -> Aadd9 shimmering celesta wind)
  71, 0, 74, 78, 76, 0, 73, 69,
  // Bar 4 (Dmaj9 -> F#m7 crystalline frost suspension)
  74, 0, 73, 71, 73, 0, 0, 0,
  // Bar 5 (Bm9 -> D/F# high northern-lights bloom)
  78, 0, 81, 83, 86, 0, 85, 81,
  // Bar 6 (Gmaj7 -> Em9 glacier vault echo)
  83, 0, 78, 74, 79, 0, 76, 71,
  // Bar 7 (C#m7b5 -> F#7sus4 Nordic chillwave tension)
  79, 0, 78, 76, 78, 0, 74, 73,
  // Bar 8 (Gmaj7 -> F#7 icy harmonic-minor turnaround)
  74, 0, 71, 74, 73, 0, 70, 0,
];

const ARCTIC_MELODY_AVALANCHE: readonly number[] = [
  // Bar 1 (Bm urgent glacier-avalanche chase hook!)
  71, 71, 0, 74, 78, 0, 76, 74,
  // Bar 2 (G -> A soaring frosty string surge)
  79, 0, 78, 74, 76, 0, 73, 69,
  // Bar 3 (Bm -> D blistering ice-cliff ascent!)
  78, 78, 0, 81, 86, 0, 81, 78,
  // Bar 4 (Em -> F# sharp harmonic-minor frost break)
  79, 78, 76, 74, 73, 0, 70, 73,
  // Bar 5 (Bm -> G roaring avalanche climax!)
  83, 83, 0, 81, 78, 0, 79, 74,
  // Bar 6 (Em -> A icy synth-orchestra counter-charge)
  79, 0, 76, 79, 81, 0, 76, 73,
  // Bar 7 (G -> Em crystalline blizzard sweep!)
  83, 81, 79, 78, 79, 83, 88, 83,
  // Bar 8 (F# -> F#7 relentless frozen turnaround!)
  85, 0, 82, 85, 90, 85, 82, 78,
];

// Ethereal 4-note Nordic Aurora glacial synth-pad & ice-chime voicings (Bm9, Bm7, Gmaj7, Dmaj7, Em9, Aadd9, Dmaj9, F#m7, D/F#, C#m7b5, F#7sus4, F#7)
const ARCTIC_CHORDS_AURORA: readonly (readonly [number, number, number, number])[] = [
  [47, 50, 54, 61], [47, 50, 54, 57], // Bar 1: Bm9 -> Bm7
  [43, 47, 50, 54], [50, 54, 57, 61], // Bar 2: Gmaj7 -> Dmaj7
  [52, 55, 59, 66], [45, 49, 52, 59], // Bar 3: Em9 -> Aadd9
  [50, 54, 61, 64], [42, 45, 49, 52], // Bar 4: Dmaj9 -> F#m7
  [47, 50, 54, 61], [54, 57, 62, 66], // Bar 5: Bm9 -> D/F#
  [43, 47, 50, 54], [52, 55, 59, 66], // Bar 6: Gmaj7 -> Em9
  [49, 52, 55, 59], [42, 47, 49, 52], // Bar 7: C#m7b5 -> F#7sus4
  [43, 47, 50, 54], [42, 46, 49, 52], // Bar 8: Gmaj7 -> F#7
];

const ARCTIC_AURORA_BASS_ROOTS: readonly number[] = [
  35, 35, // Bar 1: B1
  43, 38, // Bar 2: G2 -> D2
  40, 45, // Bar 3: E2 -> A2
  38, 42, // Bar 4: D2 -> F#2
  35, 42, // Bar 5: B1 -> F#2
  43, 40, // Bar 6: G2 -> E2
  37, 42, // Bar 7: C#2 -> F#2
  43, 42, // Bar 8: G2 -> F#2
];

// Urgent Glacier Avalanche Synth-Orchestra Chase triads (B-Minor)
const ARCTIC_CHORDS_AVALANCHE: readonly (readonly [number, number, number])[] = [
  [47, 50, 54], [47, 50, 54], // Bar 1: Bm
  [43, 47, 50], [45, 49, 52], // Bar 2: G -> A
  [47, 50, 54], [50, 54, 57], // Bar 3: Bm -> D
  [52, 55, 59], [42, 46, 49], // Bar 4: Em -> F#
  [47, 50, 54], [43, 47, 50], // Bar 5: Bm -> G
  [52, 55, 59], [45, 49, 52], // Bar 6: Em -> A
  [43, 47, 50], [52, 55, 59], // Bar 7: G -> Em
  [42, 46, 49], [42, 46, 52], // Bar 8: F# -> F#7
];

const ARCTIC_AVALANCHE_BASS_ROOTS: readonly number[] = [
  35, 35, // Bar 1: B1
  43, 45, // Bar 2: G2 -> A2
  35, 38, // Bar 3: B1 -> D2
  40, 42, // Bar 4: E2 -> F#2
  35, 43, // Bar 5: B1 -> G2
  40, 45, // Bar 6: E2 -> A2
  43, 40, // Bar 7: G2 -> E2
  42, 42, // Bar 8: F#2 -> F#2
];

// ============================================================================
// DAY 12 — BLACKHOLE ("Cosmic Event-Horizon Singularity"): Interstellar Pipe-Organ (Dm) -> Apocalyptic Final-Boss Singularity Climax!
// ============================================================================

const BLACKHOLE_MELODY_HORIZON: readonly number[] = [
  // Bar 1 (Dm9 -> Dm haunting Interstellar relativity motif)
  69, 0, 76, 0, 74, 0, 69, 0,
  // Bar 2 (Bbmaj7 vast event-horizon cathedral swell)
  70, 0, 77, 0, 76, 0, 74, 0,
  // Bar 3 (C6 -> Am7 orbiting cosmic shimmer)
  72, 0, 76, 79, 76, 0, 72, 69,
  // Bar 4 (Dmadd9 -> A7sus4 deep-space gravity pause)
  74, 0, 76, 0, 74, 0, 0, 0,
  // Bar 5 (Bbmaj7 -> Gm9 soaring interstellar nebula arc)
  77, 0, 81, 0, 79, 0, 74, 70,
  // Bar 6 (Dm/A -> A7 ominous singularity pull)
  74, 0, 77, 81, 79, 0, 73, 0,
  // Bar 7 (Bbmaj7 -> Csus4 radiant accretion-disk drift)
  81, 0, 77, 74, 79, 0, 77, 72,
  // Bar 8 (Gm6 -> A7b9 eerie cosmic turnaround)
  76, 0, 74, 70, 73, 0, 69, 0,
];

const BLACKHOLE_MELODY_SINGULARITY: readonly number[] = [
  // Bar 1 (Dm colossal apocalyptic final-boss brass call!)
  74, 0, 81, 81, 82, 0, 81, 77,
  // Bar 2 (Bb -> C heroic defiance at the event horizon!)
  77, 0, 74, 77, 79, 0, 84, 79,
  // Bar 3 (Dm -> F soaring cosmic symphony peak!)
  86, 86, 0, 84, 81, 0, 84, 81,
  // Bar 4 (Gm -> A dramatic gravitational rift tension)
  82, 81, 79, 77, 76, 0, 73, 76,
  // Bar 5 (Bb -> C monumental supernova ascent!)
  86, 0, 82, 86, 88, 0, 84, 79,
  // Bar 6 (Dm -> Bb roaring orchestral-electronic apex!)
  89, 89, 0, 88, 86, 0, 82, 77,
  // Bar 7 (Gm -> Eb Neapolitan cosmic singularity twist!)
  86, 82, 79, 82, 87, 0, 86, 82,
  // Bar 8 (A -> A7 apocalyptic grand-finale turnaround!)
  85, 0, 81, 85, 88, 86, 85, 81,
];

// Colossal 4-note Hans-Zimmer-style Cathedral Pipe-Organ voicings in D-Minor (Dm9, Dm, Bbmaj7, C6, Am7, A7sus4, Gm9, Dm/A, A7, Csus4, Gm6, A7b9)
const BLACKHOLE_CHORDS_HORIZON: readonly (readonly [number, number, number, number])[] = [
  [50, 53, 57, 64], [50, 53, 57, 62], // Bar 1: Dm9 -> Dm
  [46, 50, 53, 57], [46, 50, 53, 57], // Bar 2: Bbmaj7
  [48, 52, 55, 57], [45, 48, 52, 55], // Bar 3: C6 -> Am7
  [50, 53, 57, 64], [45, 50, 52, 55], // Bar 4: Dmadd9 -> A7sus4
  [46, 50, 53, 57], [43, 46, 50, 57], // Bar 5: Bbmaj7 -> Gm9
  [45, 50, 53, 57], [45, 49, 52, 55], // Bar 6: Dm/A -> A7
  [46, 50, 53, 57], [48, 53, 55, 60], // Bar 7: Bbmaj7 -> Csus4
  [43, 46, 52, 55], [45, 49, 55, 58], // Bar 8: Gm6 -> A7b9
];

const BLACKHOLE_HORIZON_BASS_ROOTS: readonly number[] = [
  38, 38, // Bar 1: D2
  34, 34, // Bar 2: Bb1
  36, 33, // Bar 3: C2 -> A1
  38, 33, // Bar 4: D2 -> A1
  34, 43, // Bar 5: Bb1 -> G2
  33, 33, // Bar 6: A1 -> A1
  34, 36, // Bar 7: Bb1 -> C2
  43, 33, // Bar 8: G2 -> A1
];

// Apocalyptic Final-Boss Singularity Climax triads (D-Minor with cosmic Neapolitan Eb twist!)
const BLACKHOLE_CHORDS_SINGULARITY: readonly (readonly [number, number, number])[] = [
  [50, 53, 57], [50, 53, 57], // Bar 1: Dm
  [46, 50, 53], [48, 52, 55], // Bar 2: Bb -> C
  [50, 53, 57], [53, 57, 60], // Bar 3: Dm -> F
  [43, 46, 50], [45, 49, 52], // Bar 4: Gm -> A
  [46, 50, 53], [48, 52, 55], // Bar 5: Bb -> C
  [50, 53, 57], [46, 50, 53], // Bar 6: Dm -> Bb
  [43, 46, 50], [51, 55, 58], // Bar 7: Gm -> Eb (Neapolitan singularity!)
  [45, 49, 52], [45, 49, 55], // Bar 8: A -> A7
];

const BLACKHOLE_SINGULARITY_BASS_ROOTS: readonly number[] = [
  38, 38, // Bar 1: D2
  34, 36, // Bar 2: Bb1 -> C2
  38, 41, // Bar 3: D2 -> F2
  43, 45, // Bar 4: G2 -> A2
  34, 36, // Bar 5: Bb1 -> C2
  38, 34, // Bar 6: D2 -> Bb1
  43, 39, // Bar 7: G2 -> Eb2
  33, 33, // Bar 8: A1 -> A1
];

// Counter-arpeggio index pattern across 4 eighth-notes of a half-bar
const ARP_PATTERN: readonly number[] = [0, 1, 2, 1];
const FURNACE_ARP_PATTERN: readonly number[] = [0, 2, 1, 2];
const STUDIO_TICKER_ARP_A: readonly number[] = [0, 1, 2, 1];
const STUDIO_TICKER_ARP_B: readonly number[] = [2, 1, 0, 2];
const COURT_ARP_PATTERN: readonly number[] = [0, 2, 1, 2];
const YACHT_TRADING_ARP_A: readonly number[] = [0, 1, 2, 1];
const YACHT_TRADING_ARP_B: readonly number[] = [2, 0, 1, 2];
const MOON_STARFIGHTER_ARP_A: readonly number[] = [0, 1, 2, 1];
const MOON_STARFIGHTER_ARP_B: readonly number[] = [2, 0, 1, 2];
const META_CRYSTAL_ARP: readonly number[] = [0, 2, 3, 1];
const META_MATRIX_ARP_A: readonly number[] = [0, 1, 2, 1];
const META_MATRIX_ARP_B: readonly number[] = [2, 1, 0, 2];
const CASINO_SLOT_ARP: readonly number[] = [0, 2, 1, 2];
const OLYMPUS_HARP_ARP: readonly number[] = [0, 1, 2, 3];
const OLYMPUS_STRING_OSTINATO_A: readonly number[] = [0, 1, 2, 1];
const OLYMPUS_STRING_OSTINATO_B: readonly number[] = [2, 0, 1, 2];
const ARCTIC_ICE_ARP: readonly number[] = [0, 2, 1, 3];
const ARCTIC_CRYSTAL_ARP_A: readonly number[] = [0, 1, 2, 1];
const ARCTIC_CRYSTAL_ARP_B: readonly number[] = [2, 0, 1, 2];
const BLACKHOLE_ORGAN_ARP: readonly number[] = [0, 2, 3, 2];
const BLACKHOLE_STARFIELD_ARP_A: readonly number[] = [0, 1, 2, 1];
const BLACKHOLE_STARFIELD_ARP_B: readonly number[] = [2, 1, 0, 2];

const MASTER_LEVEL = 0.88;
const SFX_LEVEL = 0.94;
const BGM_LEVEL = 0.27;
const AUDIO_PREFS_KEY = 'temu3_kingdom_audio_v1';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private bgmDuckGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private _muted = false;
  private _bgmMuted = false;
  private _stageTheme: StageBgmTheme = 'meadow';
  private bgmRunning = false;
  private bgmIntensity: BgmIntensity = 0;
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private bgmNextTime = 0;

  private lastTriggered = new Map<string, number>();
  private coinStreak = 0;
  private lastCoinAt = 0;

  constructor() {
    this.loadPrefs();
  }

  private getStorage(): Storage | null {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        return localStorage;
      }
    } catch {
      // Ignore SecurityError in sandboxed iframes or restricted privacy modes
    }
    return null;
  }

  private loadPrefs(): void {
    const storage = this.getStorage();
    if (!storage) return;
    try {
      const raw = storage.getItem(AUDIO_PREFS_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      const record = parsed as { muted?: unknown; bgmMuted?: unknown };
      if (typeof record.muted === 'boolean') {
        this._muted = record.muted;
      }
      if (typeof record.bgmMuted === 'boolean') {
        this._bgmMuted = record.bgmMuted;
      }
    } catch {
      // Ignore malformed JSON or storage errors
    }
  }

  private savePrefs(): void {
    const storage = this.getStorage();
    if (!storage) return;
    try {
      storage.setItem(
        AUDIO_PREFS_KEY,
        JSON.stringify({ muted: this._muted, bgmMuted: this._bgmMuted })
      );
    } catch {
      // Ignore storage quota or security errors
    }
  }

  public get muted(): boolean {
    return this._muted;
  }

  public set muted(val: boolean) {
    const next = Boolean(val);
    const changed = this._muted !== next;
    this._muted = next;
    this.savePrefs();
    if (changed) {
      this.syncAudioRouting();
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public get bgmMuted(): boolean {
    return this._bgmMuted;
  }

  public set bgmMuted(val: boolean) {
    const next = Boolean(val);
    const changed = this._bgmMuted !== next;
    this._bgmMuted = next;
    this.savePrefs();
    if (changed) {
      this.syncAudioRouting();
    }
  }

  public setBgmMuted(muted: boolean): void {
    this.bgmMuted = muted;
  }

  public get stageTheme(): StageBgmTheme {
    return this._stageTheme;
  }

  public setStageTheme(theme: StageBgmTheme): void {
    const normalized: StageBgmTheme =
      theme === 'bridge'
        ? 'bridge'
        : theme === 'furnace'
          ? 'furnace'
          : theme === 'studio'
            ? 'studio'
            : theme === 'court'
              ? 'court'
              : theme === 'yacht'
                ? 'yacht'
                : theme === 'moon'
                  ? 'moon'
                  : theme === 'meta'
                    ? 'meta'
                    : theme === 'casino'
                      ? 'casino'
                      : theme === 'olympus'
                        ? 'olympus'
                        : theme === 'arctic'
                          ? 'arctic'
                          : theme === 'blackhole'
                            ? 'blackhole'
                            : 'meadow';
    if (this._stageTheme === normalized) return;
    this._stageTheme = normalized;
    // Start the new day's musical theme cleanly on Bar 1 Beat 1
    this.bgmStep = 0;
  }

  public startBgm(): void {
    this.bgmRunning = true;
    if (this._muted || this._bgmMuted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    this.syncGainLevels(ctx);
    this.startBgmScheduler(ctx);
  }

  public stopBgm(): void {
    this.bgmRunning = false;
    this.stopBgmScheduler();
    if (this.ctx && this.bgmGain) {
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setTargetAtTime(0, now, 0.03);
    }
  }

  public setIntensity(level: BgmIntensity): void {
    const clamped: BgmIntensity = level === 2 ? 2 : level === 1 ? 1 : 0;
    this.bgmIntensity = clamped;
  }

  private ensure(): AudioContext | null {
    if (this._muted) return null;
    if (!this.ctx) {
      if (typeof window === 'undefined') return null;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
      this.initGraph(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private initGraph(ctx: AudioContext): void {
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, ctx.currentTime);
    compressor.knee.setValueAtTime(16, ctx.currentTime);
    compressor.ratio.setValueAtTime(8, ctx.currentTime);
    compressor.attack.setValueAtTime(0.003, ctx.currentTime);
    compressor.release.setValueAtTime(0.16, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this._muted ? 0 : MASTER_LEVEL, ctx.currentTime);

    const sfxGain = ctx.createGain();
    sfxGain.gain.setValueAtTime(SFX_LEVEL, ctx.currentTime);

    const bgmGain = ctx.createGain();
    bgmGain.gain.setValueAtTime(this._bgmMuted ? 0 : BGM_LEVEL, ctx.currentTime);

    const bgmDuckGain = ctx.createGain();
    bgmDuckGain.gain.setValueAtTime(1, ctx.currentTime);

    sfxGain.connect(compressor);
    bgmDuckGain.connect(bgmGain);
    bgmGain.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.masterGain = masterGain;
    this.sfxGain = sfxGain;
    this.bgmGain = bgmGain;
    this.bgmDuckGain = bgmDuckGain;
  }

  private syncAudioRouting(): void {
    if (this._muted) {
      this.stopBgmScheduler();
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0, now, 0.015);
      }
      return;
    }

    if (this.bgmRunning && !this._bgmMuted) {
      const ctx = this.ensure();
      if (ctx) {
        this.syncGainLevels(ctx);
        this.startBgmScheduler(ctx);
      }
      return;
    }

    this.stopBgmScheduler();
    if (this.ctx) {
      this.syncGainLevels(this.ctx);
    }
  }

  private syncGainLevels(ctx: AudioContext): void {
    const now = ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this._muted ? 0 : MASTER_LEVEL, now, 0.02);
    }
    if (this.bgmGain) {
      this.bgmGain.gain.cancelScheduledValues(now);
      const targetBgm = this._bgmMuted || !this.bgmRunning ? 0 : BGM_LEVEL;
      this.bgmGain.gain.setTargetAtTime(targetBgm, now, 0.03);
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.max(1, Math.floor(ctx.sampleRate * 1.5));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  private canTrigger(key: string, minIntervalMs: number): boolean {
    if (this._muted) return false;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const prev = this.lastTriggered.get(key) ?? -Infinity;
    if (nowMs - prev < minIntervalMs) return false;
    this.lastTriggered.set(key, nowMs);
    return true;
  }

  private jitter(amount = 0.06): number {
    return 1 + (Math.random() * 2 - 1) * amount;
  }

  private duckBgm(depth = 0.42, holdSec = 0.35, releaseSec = 0.45): void {
    if (!this.ctx || !this.bgmDuckGain || !this.bgmRunning || this._bgmMuted || this._muted) return;
    const now = this.ctx.currentTime;
    const g = this.bgmDuckGain.gain;
    const floor = Math.max(0.05, Math.min(1, depth));
    g.cancelScheduledValues(now);
    g.setValueAtTime(Math.max(0.05, g.value), now);
    g.linearRampToValueAtTime(floor, now + 0.03);
    g.setValueAtTime(floor, now + Math.max(0.04, holdSec));
    g.linearRampToValueAtTime(1, now + Math.max(0.04, holdSec) + Math.max(0.05, releaseSec));
  }

  private playTone(opts: ToneOptions, ctxOverride?: AudioContext, absStart?: number): void {
    const ctx = ctxOverride ?? this.ensure();
    if (!ctx) return;
    const target = opts.dest === 'bgm' ? this.bgmDuckGain : this.sfxGain;
    if (!target) return;

    const start = Math.max(
      ctx.currentTime,
      absStart !== undefined ? absStart + (opts.delay ?? 0) : ctx.currentTime + (opts.delay ?? 0)
    );
    const duration = Math.max(0.015, opts.duration);
    const attack = Math.min(duration * 0.45, Math.max(0.002, opts.attack ?? 0.01));
    const hold = Math.max(0, Math.min(duration - attack - 0.005, opts.hold ?? 0));
    const decayStart = start + attack + hold;
    const endTime = start + duration;

    const gainPeak = Math.max(0.0005, opts.gain ?? 0.14);
    const startFreq = Math.max(20, opts.freq);
    const endFreq = Math.max(20, opts.endFreq ?? opts.freq);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type ?? 'triangle';
    osc.frequency.setValueAtTime(startFreq, start);
    if (opts.detune) {
      osc.detune.setValueAtTime(opts.detune, start);
    }
    if (endFreq !== startFreq) {
      const glideDelay = Math.max(0, Math.min(duration - 0.008, opts.glideDelay ?? 0));
      if (glideDelay > 0.001) {
        osc.frequency.setValueAtTime(startFreq, start + glideDelay);
      }
      osc.frequency.exponentialRampToValueAtTime(endFreq, endTime);
    }

    if (opts.vibratoHz && opts.vibratoDepth) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(opts.vibratoHz, start);
      const vibDelay = Math.max(0, Math.min(duration * 0.65, opts.vibratoDelay ?? 0));
      if (vibDelay > 0.005) {
        lfoGain.gain.setValueAtTime(0.0001, start);
        lfoGain.gain.setValueAtTime(0.0001, start + vibDelay);
        lfoGain.gain.linearRampToValueAtTime(
          opts.vibratoDepth,
          Math.min(endTime, start + vibDelay + 0.12)
        );
      } else {
        lfoGain.gain.setValueAtTime(opts.vibratoDepth, start);
      }
      lfo.connect(lfoGain).connect(osc.frequency);
      lfo.start(start);
      lfo.stop(endTime + 0.03);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(gainPeak, start + attack);
    if (hold > 0.001) {
      gain.gain.setValueAtTime(gainPeak, decayStart);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, Math.max(decayStart + 0.004, endTime));

    let outputNode: AudioNode = target;
    if (opts.pan && Math.abs(opts.pan) > 0.001 && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, opts.pan)), start);
      panner.connect(target);
      outputNode = panner;
    }

    if (opts.filterFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = opts.filterType ?? 'lowpass';
      const fStart = Math.max(40, opts.filterFreq);
      filter.frequency.setValueAtTime(fStart, start);
      if (opts.peakFilterFreq && opts.peakFilterFreq !== fStart) {
        const peakAt = start + Math.min(duration * 0.42, Math.max(attack, 0.038));
        filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.peakFilterFreq), peakAt);
        if (opts.endFilterFreq) {
          filter.frequency.exponentialRampToValueAtTime(
            Math.max(40, opts.endFilterFreq),
            Math.max(peakAt + 0.005, endTime)
          );
        }
      } else if (opts.endFilterFreq && opts.endFilterFreq !== fStart) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFilterFreq), endTime);
      }
      if (opts.q) {
        filter.Q.setValueAtTime(opts.q, start);
      }
      osc.connect(filter).connect(gain).connect(outputNode);
    } else {
      osc.connect(gain).connect(outputNode);
    }

    osc.start(start);
    osc.stop(endTime + 0.025);
  }

  private playNoise(opts: NoiseOptions, ctxOverride?: AudioContext, absStart?: number): void {
    const ctx = ctxOverride ?? this.ensure();
    if (!ctx) return;
    const target = opts.dest === 'bgm' ? this.bgmDuckGain : this.sfxGain;
    if (!target) return;

    const start = Math.max(
      ctx.currentTime,
      absStart !== undefined ? absStart + (opts.delay ?? 0) : ctx.currentTime + (opts.delay ?? 0)
    );
    const duration = Math.max(0.01, opts.duration);
    const attack = Math.min(duration * 0.4, Math.max(0.002, opts.attack ?? 0.005));
    const gainPeak = Math.max(0.0005, opts.gain ?? 0.14);
    const endTime = start + duration;

    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = opts.filterType ?? 'lowpass';
    const startCut = Math.max(40, opts.filterFreq ?? 1000);
    filter.frequency.setValueAtTime(startCut, start);
    if (opts.peakFilterFreq && opts.peakFilterFreq !== startCut) {
      const peakAt = start + Math.min(duration * 0.45, Math.max(attack, duration * 0.3));
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.peakFilterFreq), peakAt);
      if (opts.endFilterFreq) {
        filter.frequency.exponentialRampToValueAtTime(
          Math.max(40, opts.endFilterFreq),
          Math.max(peakAt + 0.004, endTime)
        );
      }
    } else if (opts.endFilterFreq && opts.endFilterFreq !== startCut) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFilterFreq), endTime);
    }
    if (opts.q) {
      filter.Q.setValueAtTime(opts.q, start);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(gainPeak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    if (opts.pan && Math.abs(opts.pan) > 0.001 && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, opts.pan)), start);
      src.connect(filter).connect(gain).connect(panner).connect(target);
    } else {
      src.connect(filter).connect(gain).connect(target);
    }
    const offset = Math.random() * 1.1;
    src.start(start, offset, duration + 0.025);
  }

  // =========================================================================
  // Reusable Comedy Synthesis Building Blocks
  // =========================================================================

  /** Crisp Cash Register "Ka-Ching!" (mechanical drawer snap + dual high metallic bell shimmer) */
  private playCashRegister(baseDelay = 0, gainScale = 1): void {
    // 1. Mechanical cash-drawer release snap & key clack
    this.playNoise({
      duration: 0.024,
      gain: 0.16 * gainScale,
      attack: 0.002,
      filterFreq: 3100,
      endFilterFreq: 1200,
      filterType: 'bandpass',
      q: 1.8,
      delay: baseDelay,
    });
    this.playTone({
      freq: 290,
      endFreq: 120,
      duration: 0.036,
      type: 'triangle',
      gain: 0.14 * gainScale,
      attack: 0.002,
      delay: baseDelay,
    });
    // Drawer spring slide click
    this.playNoise({
      duration: 0.035,
      gain: 0.11 * gainScale,
      attack: 0.003,
      filterFreq: 4800,
      filterType: 'highpass',
      delay: baseDelay + 0.024,
    });

    // 2. Dual high metallic register bell shimmer ("CHING!")
    const bellDelay = baseDelay + 0.045;
    const bellPartials: readonly [number, number, number][] = [
      [2093.0, 0.42, 0.14],   // C7 crisp bell core
      [2637.02, 0.46, 0.13],  // E7 bright dual bell sparkle
      [4186.01, 0.3, 0.065],  // C8 harmonic shimmer
      [5587.65, 0.22, 0.048], // Inharmonic metallic bell ring
      [6644.88, 0.16, 0.03],  // High brassy air ping
    ];
    for (const [freq, dur, g] of bellPartials) {
      this.playTone({
        freq,
        endFreq: freq * 1.001,
        duration: dur,
        type: 'sine',
        gain: g * gainScale,
        attack: 0.002,
        delay: bellDelay,
      });
    }
    // Tiny hammer strike on the bell dome
    this.playTone({
      freq: 3520,
      endFreq: 2637,
      duration: 0.022,
      type: 'triangle',
      gain: 0.09 * gainScale,
      attack: 0.002,
      delay: bellDelay,
    });
  }

  /** Authentic DSLR / smartphone camera shutter ("KA-CHAK! / CLICK!") */
  private playCameraShutter(delay = 0): void {
    // Curtain 1: ultra-crisp mechanical mirror slap
    this.playNoise({
      duration: 0.016,
      gain: 0.22,
      attack: 0.002,
      filterFreq: 4400,
      endFilterFreq: 1900,
      filterType: 'bandpass',
      q: 1.9,
      delay,
    });
    this.playTone({
      freq: 2950,
      endFreq: 980,
      duration: 0.018,
      type: 'triangle',
      gain: 0.13,
      attack: 0.002,
      delay,
    });
    // Curtain 2: snappy closing shutter click 34ms later
    this.playNoise({
      duration: 0.022,
      gain: 0.19,
      attack: 0.002,
      filterFreq: 3400,
      endFilterFreq: 1300,
      filterType: 'bandpass',
      q: 2.1,
      delay: delay + 0.034,
    });
    this.playTone({
      freq: 2150,
      endFreq: 740,
      duration: 0.024,
      type: 'sine',
      gain: 0.1,
      attack: 0.002,
      delay: delay + 0.034,
    });
  }

  /** Realistic night field-cricket stridulation chirp (~4.4 kHz modulated sine micro-pulses) */
  private playCricketChirp(delay: number): void {
    // 4 rapid stridulation wing-rub micro-pulses forming one unmistakable "chirp"
    for (let p = 0; p < 4; p++) {
      const t = delay + p * 0.031;
      const pulseFreq = 4380 + (p % 2 === 0 ? 40 : -20);
      this.playTone({
        freq: pulseFreq,
        endFreq: pulseFreq * 0.996,
        duration: 0.024,
        type: 'sine',
        gain: 0.095,
        attack: 0.003,
        hold: 0.008,
        delay: t,
      });
      // Subtle 2nd harmonic gives authentic crisp insect stridulation texture
      this.playTone({
        freq: pulseFreq * 2,
        duration: 0.018,
        type: 'sine',
        gain: 0.016,
        attack: 0.002,
        delay: t,
      });
    }
  }

  /** Expressive muted-brass trombone note with plunger-mute "wah" filter & optional pitch droop */
  private playTromboneNote(
    freq: number,
    endFreq: number,
    duration: number,
    delay: number,
    opts?: {
      glideDelay?: number;
      vibratoHz?: number;
      vibratoDepth?: number;
      vibratoDelay?: number;
      gain?: number;
    }
  ): void {
    const g = opts?.gain ?? 0.15;
    // Main brass reed core with plunger-mute WAH filter bloom (closed -> open -> nasal droop)
    this.playTone({
      freq,
      endFreq,
      glideDelay: opts?.glideDelay,
      duration,
      type: 'sawtooth',
      gain: g,
      attack: 0.025,
      hold: Math.max(0.04, duration * 0.48),
      delay,
      detune: 4,
      filterFreq: 380,
      peakFilterFreq: 1480,
      endFilterFreq: 480,
      filterType: 'lowpass',
      q: 2.2,
      vibratoHz: opts?.vibratoHz,
      vibratoDepth: opts?.vibratoDepth,
      vibratoDelay: opts?.vibratoDelay,
    });
    // Slightly detuned second brass layer for fat comic horn body
    this.playTone({
      freq,
      endFreq,
      glideDelay: opts?.glideDelay,
      duration,
      type: 'sawtooth',
      gain: g * 0.58,
      attack: 0.03,
      hold: Math.max(0.04, duration * 0.45),
      delay,
      detune: -5,
      filterFreq: 420,
      peakFilterFreq: 1120,
      endFilterFreq: 400,
      filterType: 'lowpass',
      q: 1.4,
      vibratoHz: opts?.vibratoHz,
      vibratoDepth: opts?.vibratoDepth,
      vibratoDelay: opts?.vibratoDelay,
    });
    // Warm fundamental reinforcement
    this.playTone({
      freq,
      endFreq,
      glideDelay: opts?.glideDelay,
      duration,
      type: 'triangle',
      gain: g * 0.45,
      attack: 0.02,
      hold: Math.max(0.03, duration * 0.4),
      delay,
      vibratoHz: opts?.vibratoHz,
      vibratoDepth: opts?.vibratoDepth,
      vibratoDelay: opts?.vibratoDelay,
    });
  }

  /** Expressive melancholic solo piano note (felt hammer thump + decaying warm harmonics) */
  private playPianoNote(freq: number, duration: number, delay: number, gain = 0.1): void {
    this.playTone({
      freq,
      duration,
      type: 'triangle',
      gain,
      attack: 0.005,
      delay,
      filterFreq: 2100,
      endFilterFreq: 540,
    });
    this.playTone({
      freq: freq * 2,
      duration: duration * 0.52,
      type: 'sine',
      gain: gain * 0.34,
      attack: 0.004,
      delay,
    });
    this.playTone({
      freq: freq * 3,
      duration: duration * 0.25,
      type: 'sine',
      gain: gain * 0.12,
      attack: 0.003,
      delay,
    });
  }

  // =========================================================================
  // Adaptive 12-Day Procedural BGM Scheduler (lookahead Web Audio clock)
  // =========================================================================

  private startBgmScheduler(ctx: AudioContext): void {
    if (this.bgmTimer !== null || typeof window === 'undefined') return;
    this.bgmNextTime = ctx.currentTime + 0.05;
    this.tickBgm();
    this.bgmTimer = window.setInterval(() => this.tickBgm(), 50);
  }

  private stopBgmScheduler(): void {
    if (this.bgmTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private getStepDuration(): number {
    // 8th-note durations tailored to each Day's comedic atmosphere & intensity
    const i = this.bgmIntensity;
    if (this._stageTheme === 'bridge') {
      // Day 2: Fast frantic silent-film slapstick chase / breaking-news rush
      const bpm = i === 2 ? 172 : i === 1 ? 154 : 136;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'furnace') {
      // Day 3: 4:00 AM smoking server-room synthwave / lo-fi -> panic alert synth
      const bpm = i === 2 ? 136 : i === 1 ? 118 : 104;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'studio') {
      // Day 4: Cheeky funky talk-show groove -> Breaking-News Broadcast Panic!
      const bpm = i === 2 ? 152 : i === 1 ? 126 : 112;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'court') {
      // Day 5: Suspenseful courtroom harpsichord inquiry -> Grand Verdict Showdown!
      const bpm = i === 2 ? 144 : i === 1 ? 124 : 106;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'yacht') {
      // Day 6: Lush Sunset Yacht-Rock Synth-Funk -> Hostile Takeover Yacht Panic!
      const bpm = i === 2 ? 148 : i === 1 ? 124 : 114;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'moon') {
      // Day 7: Retro-Futuristic Space Synthwave (110/122 BPM) -> Rocket Liftoff Grand Finale (150 BPM)!
      const bpm = i === 2 ? 150 : i === 1 ? 122 : 110;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'meta') {
      // Day 8: Vaporwave Glitch-Electro (116/128 BPM) -> Final Boss Cyber-Matrix Overdrive (154 BPM)!
      const bpm = i === 2 ? 154 : i === 1 ? 128 : 116;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'casino') {
      // Day 9: Swinging Big-Band Electro-Jazz Casino Heist (116/128 BPM) -> High-Stakes Roulette Chase (150 BPM)!
      const bpm = i === 2 ? 150 : i === 1 ? 128 : 116;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'olympus') {
      // Day 10: Celestial Harp & Choir-String Prelude (104/118 BPM) -> Mythic Thunder-God Final Symphony (152 BPM)!
      const bpm = i === 2 ? 152 : i === 1 ? 118 : 104;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'arctic') {
      // Day 11: Ethereal Nordic Aurora Ice-Bells & Chillwave (106/118 BPM) -> Glacier Avalanche Synth-Orchestra Chase (146 BPM)!
      const bpm = i === 2 ? 146 : i === 1 ? 118 : 106;
      return 60 / bpm / 2;
    }
    if (this._stageTheme === 'blackhole') {
      // Day 12: Interstellar Cosmic Pipe-Organ & Deep-Space Pulse (100/114 BPM) -> Apocalyptic Final-Boss Singularity Climax (156 BPM)!
      const bpm = i === 2 ? 156 : i === 1 ? 114 : 100;
      return 60 / bpm / 2;
    }
    // Day 1 (meadow): Sunny cheeky medieval-comedy march -> urgent D-Minor battle
    const bpm = i === 2 ? 146 : i === 1 ? 130 : 114;
    return 60 / bpm / 2;
  }

  private tickBgm(): void {
    if (!this.bgmRunning || this._muted || this._bgmMuted) {
      this.stopBgmScheduler();
      return;
    }
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    // Prevent catch-up burst after background tab throttling
    if (this.bgmNextTime < ctx.currentTime - 0.16) {
      this.bgmNextTime = ctx.currentTime + 0.05;
    }

    const lookahead = 0.18;
    while (this.bgmNextTime < ctx.currentTime + lookahead) {
      const stepDur = this.getStepDuration();
      this.scheduleBgmStep(ctx, this.bgmStep, this.bgmNextTime, stepDur);
      this.bgmNextTime += stepDur;
      this.bgmStep = (this.bgmStep + 1) % 64;
    }
  }

  private scheduleBgmStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    switch (this._stageTheme) {
      case 'bridge':
        this.scheduleBridgeStep(ctx, step, time, stepDur);
        break;
      case 'furnace':
        this.scheduleFurnaceStep(ctx, step, time, stepDur);
        break;
      case 'studio':
        this.scheduleStudioStep(ctx, step, time, stepDur);
        break;
      case 'court':
        this.scheduleCourtStep(ctx, step, time, stepDur);
        break;
      case 'yacht':
        this.scheduleYachtStep(ctx, step, time, stepDur);
        break;
      case 'moon':
        this.scheduleMoonStep(ctx, step, time, stepDur);
        break;
      case 'meta':
        this.scheduleMetaStep(ctx, step, time, stepDur);
        break;
      case 'casino':
        this.scheduleCasinoStep(ctx, step, time, stepDur);
        break;
      case 'olympus':
        this.scheduleOlympusStep(ctx, step, time, stepDur);
        break;
      case 'arctic':
        this.scheduleArcticStep(ctx, step, time, stepDur);
        break;
      case 'blackhole':
        this.scheduleBlackholeStep(ctx, step, time, stepDur);
        break;
      case 'meadow':
      default:
        this.scheduleMeadowStep(ctx, step, time, stepDur);
        break;
    }
  }

  // --- DAY 1: MEADOW (Sunny cheeky plucked medieval-comedy D-Major / Urgent D-Minor) ---
  private scheduleMeadowStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const minor = intensity === 2;
    const melodySeq = minor ? MEADOW_MELODY_MINOR : MEADOW_MELODY_MAJOR;
    const chords = minor ? MEADOW_CHORDS_MINOR : MEADOW_CHORDS_MAJOR;

    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const chord = chords[halfBar];

    // 1. Cheeky Medieval Lute / Harp Plucked Accompaniment
    const arpMidi = chord[ARP_PATTERN[inHalfBar]] + 12;
    const shouldPluck =
      intensity === 0 ? inHalfBar === 0 || inHalfBar === 2 || inHalfBar === 3 : true;
    if (shouldPluck) {
      this.playTone(
        {
          freq: midiToHz(arpMidi),
          duration: stepDur * (intensity === 0 ? 1.25 : 0.82),
          type: 'triangle',
          gain: intensity === 0 ? 0.115 : intensity === 1 ? 0.088 : 0.075,
          attack: 0.006,
          filterFreq: intensity === 2 ? 1950 : 2600,
          endFilterFreq: 1100,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 2. Bouncy Bassline (playful pluck -> march bounce -> urgent driving ostinato)
    const rootMidi = chord[0] - 12;
    const fifthMidi = chord[2] - 12;
    if (intensity === 0) {
      if (inHalfBar === 0) {
        this.playTone(
          {
            freq: midiToHz(rootMidi),
            duration: stepDur * 2.1,
            type: 'triangle',
            gain: 0.165,
            attack: 0.012,
            filterFreq: 560,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else if (inBar === 6) {
        // Cheeky sunny bounce pickup
        this.playTone(
          {
            freq: midiToHz(fifthMidi),
            duration: stepDur * 0.9,
            type: 'triangle',
            gain: 0.105,
            attack: 0.008,
            filterFreq: 680,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else if (intensity === 1) {
      if (inBar % 2 === 0) {
        const bassNote = inBar === 4 ? fifthMidi : rootMidi;
        this.playTone(
          {
            freq: midiToHz(bassNote),
            duration: stepDur * 1.2,
            type: 'triangle',
            gain: 0.185,
            attack: 0.009,
            filterFreq: 720,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else if (inBar === 7) {
        this.playTone(
          {
            freq: midiToHz(rootMidi + 12),
            duration: stepDur * 0.65,
            type: 'triangle',
            gain: 0.105,
            attack: 0.007,
            filterFreq: 860,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else {
      // Intensity 2: Driving 8th-note urgent D-Minor bass ostinato
      const ostinatoNote = inBar % 2 === 0 ? rootMidi : inBar === 7 ? fifthMidi : rootMidi + 12;
      this.playTone(
        {
          freq: midiToHz(ostinatoNote),
          duration: stepDur * 0.78,
          type: 'sawtooth',
          gain: inBar % 2 === 0 ? 0.135 : 0.09,
          attack: 0.006,
          filterFreq: 640,
          endFilterFreq: 320,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 3. Lead Melody (bright whistle/lute -> cheeky medieval fife -> urgent D-Minor brass)
    const melMidi = melodySeq[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = melodySeq[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.65 : stepDur * 0.9;

      if (intensity === 0) {
        // Bright sunny whistle + warm lute overtone
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'triangle',
            gain: 0.135,
            attack: 0.018,
            filterFreq: 2150,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz * 2,
            duration: noteLen * 0.72,
            type: 'sine',
            gain: 0.044,
            attack: 0.02,
            vibratoHz: 5.5,
            vibratoDepth: 3.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else if (intensity === 1) {
        // Cheeky upbeat penny-whistle & chiptune fife
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'square',
            gain: 0.072,
            attack: 0.009,
            filterFreq: 1950,
            endFilterFreq: 1250,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 1.02,
            type: 'triangle',
            gain: 0.115,
            attack: 0.011,
            detune: 4,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        // Intensity 2: Urgent heroic D-Minor brass/chiptune lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.9,
            type: 'sawtooth',
            gain: 0.095,
            attack: 0.008,
            filterFreq: 2350,
            endFilterFreq: 1200,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz * 0.5,
            duration: noteLen * 0.85,
            type: 'square',
            gain: 0.055,
            attack: 0.008,
            filterFreq: 1120,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Percussion Layer
    if (intensity === 0) {
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.045,
            gain: 0.028,
            filterFreq: 5200,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else if (intensity === 1) {
      if (inBar === 0 || inBar === 4) {
        this.playTone(
          {
            freq: 115,
            endFreq: 48,
            duration: 0.11,
            type: 'sine',
            gain: 0.16,
            attack: 0.004,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.075,
            gain: 0.075,
            filterFreq: 2100,
            endFilterFreq: 1100,
            filterType: 'bandpass',
            q: 1.2,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 7 && Math.floor(step / 8) % 2 === 1) {
        this.playNoise(
          {
            duration: 0.05,
            gain: 0.055,
            filterFreq: 2400,
            filterType: 'bandpass',
            q: 1.4,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playNoise(
          {
            duration: 0.05,
            gain: 0.068,
            filterFreq: 2600,
            filterType: 'bandpass',
            q: 1.4,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    } else {
      if (inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6) {
        this.playTone(
          {
            freq: inBar === 0 ? 128 : 108,
            endFreq: 42,
            duration: 0.13,
            type: 'sine',
            gain: 0.21,
            attack: 0.004,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.085,
            gain: 0.1,
            filterFreq: 2200,
            endFilterFreq: 950,
            filterType: 'bandpass',
            q: 1.1,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        this.playNoise(
          {
            duration: 0.032,
            gain: 0.038,
            filterFreq: 6200,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (step === 31 || step === 63 || step === 30 || step === 62) {
        this.playNoise(
          {
            duration: 0.05,
            gain: 0.085,
            filterFreq: 2400,
            filterType: 'bandpass',
            q: 1.2,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    }
  }

  // --- DAY 2: BRIDGE (Frantic Silent-Film Slapstick Chase / Breaking-News Viral Rush in E-Minor) ---
  private scheduleBridgeStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inBar = step % 8;
    const chord = BRIDGE_CHORDS[halfBar];

    // 1. Staccato Walking Bass (pizzicato ragtime slapstick upright bass)
    const walkMidi = BRIDGE_BASS_WALK[step];
    if (walkMidi > 0) {
      const bassHz = midiToHz(walkMidi);
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * (intensity === 2 ? 0.58 : 0.68),
          type: intensity === 2 ? 'sawtooth' : 'triangle',
          gain: intensity === 2 ? 0.145 : 0.17,
          attack: 0.004,
          filterFreq: intensity === 2 ? 820 : 640,
          endFilterFreq: 260,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Punchy woody pluck attack on downbeats
      if (inBar === 0 || inBar === 4) {
        this.playTone(
          {
            freq: bassHz * 2,
            duration: stepDur * 0.35,
            type: 'triangle',
            gain: 0.065,
            attack: 0.003,
            filterFreq: 1100,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else if (intensity === 2 && inBar % 2 === 1) {
      // Frantic octave bounce on silent-film offbeats at Intensity 2
      const octaveRoot = chord[0] - 12;
      this.playTone(
        {
          freq: midiToHz(octaveRoot + 12),
          duration: stepDur * 0.45,
          type: 'sawtooth',
          gain: 0.075,
          attack: 0.004,
          filterFreq: 760,
          endFilterFreq: 320,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 2. Crisp Silent-Film "Oom-Pah" Staccato Ragtime Chords (offbeats)
    if (inBar === 1 || inBar === 3 || inBar === 5 || inBar === 7) {
      const chordVoices = intensity === 0 ? [chord[1] + 12, chord[2] + 12] : [chord[0] + 12, chord[1] + 12, chord[2] + 12];
      for (const noteMidi of chordVoices) {
        this.playTone(
          {
            freq: midiToHz(noteMidi),
            duration: stepDur * 0.48,
            type: intensity === 2 ? 'square' : 'triangle',
            gain: intensity === 2 ? 0.036 : 0.052,
            attack: 0.004,
            filterFreq: intensity === 2 ? 1900 : 2500,
            endFilterFreq: 900,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 3. Chromatic Chase Lead (xylophone/clarinet -> frantic newsroom chiptune -> extra frantic brassy lead!)
    const melMidi = BRIDGE_MELODY_CHASE[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextMidi = BRIDGE_MELODY_CHASE[(step + 1) % 64];
      const staccatoLen = nextMidi === 0 ? stepDur * 1.15 : stepDur * 0.68;

      if (intensity === 0) {
        // Playful silent-film wooden xylophone / cheeky clarinet staccato
        this.playTone(
          {
            freq: hz,
            duration: staccatoLen,
            type: 'triangle',
            gain: 0.13,
            attack: 0.004,
            filterFreq: 3000,
            endFilterFreq: 1400,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz * 3,
            duration: staccatoLen * 0.3,
            type: 'sine',
            gain: 0.028,
            attack: 0.002,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else if (intensity === 1) {
        // Snappy viral-chase newsroom square + xylophone double
        this.playTone(
          {
            freq: hz,
            duration: staccatoLen * 1.05,
            type: 'square',
            gain: 0.072,
            attack: 0.005,
            filterFreq: 2200,
            endFilterFreq: 1100,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: staccatoLen,
            type: 'triangle',
            gain: 0.095,
            attack: 0.004,
            detune: 5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        // Intensity 2: Extra frantic BRASSY chase lead (detuned horns + sharp octave punch!)
        this.playTone(
          {
            freq: hz,
            duration: staccatoLen * 1.05,
            type: 'sawtooth',
            gain: 0.092,
            attack: 0.005,
            detune: 6,
            filterFreq: 950,
            peakFilterFreq: 3100,
            endFilterFreq: 1200,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: staccatoLen,
            type: 'sawtooth',
            gain: 0.068,
            attack: 0.006,
            detune: -6,
            filterFreq: 2100,
            endFilterFreq: 1000,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Brassy octave lower support on strong beats for huge chase energy
        if (inBar % 2 === 0) {
          this.playTone(
            {
              freq: hz * 0.5,
              duration: staccatoLen * 0.9,
              type: 'sawtooth',
              gain: 0.055,
              attack: 0.006,
              filterFreq: 1200,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }
    }

    // Breaking-news teleprinter Morse pulse at Intensity 1 & 2 on bar starts
    if (intensity >= 1 && (inBar === 0 || (intensity === 2 && inBar === 4))) {
      this.playTone(
        {
          freq: 1975.53, // B6 crisp breaking-news ticker ping
          duration: 0.032,
          type: 'sine',
          gain: intensity === 2 ? 0.042 : 0.026,
          attack: 0.002,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 4. Crisp Newsroom Hi-Hat / Snare Ticks & Slapstick Woodblock
    // Teleprinter hi-hat tick on every 8th note (subtle at Int 0, razor-crisp at Int 1/2)
    this.playNoise(
      {
        duration: intensity === 2 ? 0.022 : 0.026,
        gain: inBar % 2 === 0 ? (intensity === 0 ? 0.026 : 0.046) : intensity === 0 ? 0.018 : 0.032,
        attack: 0.002,
        filterFreq: 7200,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time
    );

    // Snare ticks on 2 & 6 (crisp newsroom / silent-film chase brush-snare)
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: intensity === 0 ? 0.045 : 0.068,
          gain: intensity === 0 ? 0.045 : intensity === 1 ? 0.085 : 0.105,
          attack: 0.002,
          filterFreq: 2700,
          endFilterFreq: 1200,
          filterType: 'bandpass',
          q: 1.5,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // Slapstick kick
    if (intensity === 1 && (inBar === 0 || inBar === 4)) {
      this.playTone(
        {
          freq: 125,
          endFreq: 52,
          duration: 0.09,
          type: 'sine',
          gain: 0.16,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    } else if (intensity === 2 && inBar % 2 === 0) {
      this.playTone(
        {
          freq: inBar === 0 ? 136 : 118,
          endFreq: 46,
          duration: 0.095,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.19 : 0.13,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // Cheeky silent-film woodblock accent on bar turnarounds (step 7, 23, 39, 55)
    if (inBar === 7 && Math.floor(step / 8) % 2 === 0) {
      this.playTone(
        {
          freq: 1080,
          endFreq: 860,
          duration: 0.035,
          type: 'triangle',
          gain: 0.065,
          attack: 0.002,
          filterFreq: 1800,
          filterType: 'bandpass',
          q: 3.0,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // Frantic 16th-note newsroom snare roll at bars 4 & 8 when Intensity >= 1
    if (intensity >= 1 && (step === 31 || step === 63)) {
      this.playNoise(
        {
          duration: 0.042,
          gain: 0.08,
          attack: 0.002,
          filterFreq: 2900,
          filterType: 'bandpass',
          q: 1.4,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
    }
  }

  // --- DAY 3: FURNACE (4:00 AM Smoking Server-Room Synthwave / Lo-Fi in C-Minor) ---
  private scheduleFurnaceStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const chord = FURNACE_CHORDS[halfBar];
    const melodySeq = intensity === 2 ? FURNACE_MELODY_ALERT : FURNACE_MELODY_LOFI;

    // 1. Pulsing Low Analog Synth Bass (warm filtered sawtooth + sub-sine pulse)
    const rootMidi = chord[0] - 12;
    const bassPulseStep = intensity === 0 ? inBar % 2 === 0 : true;
    if (bassPulseStep) {
      const isOffbeat = inBar % 2 === 1;
      const bassNote = intensity === 2 && inBar === 7 ? rootMidi + 12 : rootMidi;
      const bassHz = midiToHz(bassNote);
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * (intensity === 0 ? 1.7 : 0.88),
          type: 'sawtooth',
          gain: intensity === 0 ? 0.115 : isOffbeat ? 0.125 : 0.105,
          attack: 0.007,
          filterFreq: intensity === 2 ? 920 : intensity === 1 ? 660 : 440,
          endFilterFreq: intensity === 2 ? 250 : 190,
          q: intensity === 2 ? 2.6 : 1.6,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Warm analog sub foundation on downbeats
      if (inBar === 0 || inBar === 4) {
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * 2.2,
            type: 'sine',
            gain: 0.135,
            attack: 0.012,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 2. Glassy Midnight Arpeggio (shimmering synthwave crystal pluck)
    const arpIdx = FURNACE_ARP_PATTERN[inHalfBar];
    const arpOctaveShift = intensity === 2 && inHalfBar === 3 ? 24 : 12;
    const arpMidi = chord[arpIdx] + arpOctaveShift;
    const arpHz = midiToHz(arpMidi);
    this.playTone(
      {
        freq: arpHz,
        duration: stepDur * (intensity === 0 ? 1.45 : 0.92),
        type: 'triangle',
        gain: intensity === 0 ? 0.08 : intensity === 1 ? 0.075 : 0.07,
        attack: 0.005,
        filterFreq: intensity === 2 ? 3600 : 2800,
        endFilterFreq: 1200,
        dest: 'bgm',
      },
      ctx,
      time
    );
    // Glassy high sine shimmer on alternating arp steps
    if (inHalfBar === 0 || inHalfBar === 2) {
      this.playTone(
        {
          freq: arpHz * 2,
          duration: stepDur * 0.75,
          type: 'sine',
          gain: 0.025,
          attack: 0.004,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 3. Subtle Filtered Server-Fan Pulse (rhythmic midnight cooling-rack hum/breath)
    if (inBar === 0 || inBar === 4) {
      this.playNoise(
        {
          duration: stepDur * 2.4,
          gain: intensity === 2 ? 0.032 : 0.024,
          attack: stepDur * 0.6,
          filterFreq: intensity === 2 ? 520 : 380,
          peakFilterFreq: intensity === 2 ? 980 : 620,
          endFilterFreq: 340,
          filterType: 'bandpass',
          q: 2.4,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 4. Lead Synth (moody lo-fi midnight bell -> glowing synthwave lead -> 4 AM alert synth rhythm!)
    const melMidi = melodySeq[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = melodySeq[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.9 : stepDur * 0.88;

      if (intensity === 0) {
        // Dreamy 4 AM lo-fi electric-bell / glassy pad lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'triangle',
            gain: 0.11,
            attack: 0.024,
            detune: 3,
            filterFreq: 1550,
            endFilterFreq: 800,
            vibratoHz: 4.4,
            vibratoDepth: 3,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz * 2,
            duration: noteLen * 0.55,
            type: 'sine',
            gain: 0.032,
            attack: 0.015,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else if (intensity === 1) {
        // Glowing retro synthwave sawtooth + detuned pad lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: 0.075,
            attack: 0.014,
            detune: 6,
            filterFreq: 2050,
            endFilterFreq: 950,
            q: 1.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 1.05,
            type: 'triangle',
            gain: 0.088,
            attack: 0.016,
            detune: -5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        // Intensity 2: High-energy 4 AM alert synth rhythm (razor resonant pluck + octave bite!)
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.85,
            type: 'sawtooth',
            gain: 0.09,
            attack: 0.005,
            detune: 5,
            filterFreq: 3200,
            endFilterFreq: 1100,
            q: 2.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz * 0.5,
            duration: noteLen * 0.8,
            type: 'square',
            gain: 0.055,
            attack: 0.006,
            filterFreq: 1300,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4 AM Server-rack alert radar-ping accent at Intensity 2 every 2 bars
    if (intensity === 2 && step % 16 === 0) {
      this.playTone(
        {
          freq: 1567.98, // G6 urgent server alert ping
          endFreq: 1567.98,
          duration: 0.075,
          type: 'sine',
          gain: 0.048,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: 2093.0, // C7 double-ping echo
          duration: 0.065,
          type: 'sine',
          gain: 0.036,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
    }

    // 5. Percussion (lo-fi muted pulse -> 80s gated synthwave -> driving 4 AM darksynth)
    if (intensity === 0) {
      if (inBar === 0 || inBar === 4) {
        this.playTone(
          {
            freq: 92,
            endFreq: 42,
            duration: 0.12,
            type: 'sine',
            gain: 0.125,
            attack: 0.005,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.045,
            gain: 0.03,
            filterFreq: 3200,
            endFilterFreq: 1400,
            filterType: 'bandpass',
            q: 1.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else if (intensity === 1) {
      if (inBar === 0 || inBar === 4) {
        this.playTone(
          {
            freq: 122,
            endFreq: 44,
            duration: 0.13,
            type: 'sine',
            gain: 0.19,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        // Classic 80s synthwave wide gated snare
        this.playNoise(
          {
            duration: 0.115,
            gain: 0.09,
            attack: 0.003,
            filterFreq: 2100,
            endFilterFreq: 750,
            filterType: 'bandpass',
            q: 1.0,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        this.playNoise(
          {
            duration: 0.024,
            gain: 0.028,
            filterFreq: 6400,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else {
      // Intensity 2: Driving 4-on-the-floor 4 AM panic synth kick + crisp gated snare
      if (inBar % 2 === 0) {
        this.playTone(
          {
            freq: 132,
            endFreq: 42,
            duration: 0.12,
            type: 'sine',
            gain: 0.21,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.11,
            gain: 0.105,
            attack: 0.003,
            filterFreq: 2300,
            endFilterFreq: 820,
            filterType: 'bandpass',
            q: 1.0,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Crisp 8th-note electronic hats + 16th-note alert fills at bars 4 & 8
      this.playNoise(
        {
          duration: 0.024,
          gain: inBar % 2 === 1 ? 0.044 : 0.028,
          filterFreq: 7000,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
      if (step === 30 || step === 31 || step === 62 || step === 63) {
        this.playNoise(
          {
            duration: 0.04,
            gain: 0.075,
            filterFreq: 2600,
            filterType: 'bandpass',
            q: 1.3,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    }
  }

  // --- DAY 4: STUDIO (Funky Podcast/Talk-Show Groove -> Breaking-News Broadcast Panic in Gm / Bb) ---
  private scheduleStudioStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const chord = STUDIO_CHORDS[halfBar];
    const melodySeq = intensity === 2 ? STUDIO_MELODY_PANIC : STUDIO_MELODY_GROOVE;

    // Subtle funky talk-show swing pocket in prep & mid groove; razor-straight urgency in Panic mode
    const swingOffset = intensity < 2 && inBar % 2 === 1 ? stepDur * 0.13 : 0;
    const swungTime = time + swingOffset;

    // 1. Bouncy Slap-Bass Synth (funky thumb thump + bright resonant octave pops!)
    const bassMidi = STUDIO_SLAP_BASS[step];
    if (bassMidi > 0) {
      const bassHz = midiToHz(bassMidi);
      const isPop = bassMidi >= 51;
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * (isPop ? 0.58 : intensity === 2 ? 0.72 : 0.88),
          type: 'sawtooth',
          gain: isPop ? 0.125 : intensity === 2 ? 0.14 : 0.13,
          attack: 0.003,
          filterFreq: isPop ? 2350 : intensity === 2 ? 1250 : 980,
          endFilterFreq: isPop ? 540 : 250,
          q: isPop ? 3.4 : 2.2,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * (isPop ? 0.42 : 0.75),
          type: 'triangle',
          gain: isPop ? 0.095 : 0.14,
          attack: 0.003,
          filterFreq: isPop ? 1500 : 620,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      // Crisp metallic slap-pop string snap on octave pops
      if (isPop) {
        this.playNoise(
          {
            duration: 0.015,
            gain: 0.036,
            attack: 0.002,
            filterFreq: 3900,
            filterType: 'bandpass',
            q: 2.2,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
    } else if (intensity === 2 && inBar % 2 === 1) {
      // Frantic straight broadcast offbeat bass pulse during rests at Intensity 2
      const rootHz = midiToHz(chord[0] - 12);
      this.playTone(
        {
          freq: rootHz,
          duration: stepDur * 0.52,
          type: 'sawtooth',
          gain: 0.095,
          attack: 0.004,
          filterFreq: 950,
          endFilterFreq: 280,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 2. Brassy Talk-Show Stabs (0/1) -> Urgent Newsroom Ticker Arpeggios + Frantic Broadcast Chords (2)
    if (intensity < 2) {
      const stabHit = inBar === 2 || inBar === 5 || (intensity === 1 && inBar === 0);
      if (stabHit) {
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          this.playTone(
            {
              freq: noteHz,
              duration: stepDur * (inBar === 5 ? 0.72 : 0.52),
              type: 'sawtooth',
              gain: intensity === 1 ? 0.044 : 0.036,
              attack: 0.006,
              detune: idx % 2 === 0 ? 4 : -4,
              filterFreq: 680,
              peakFilterFreq: intensity === 1 ? 2850 : 2300,
              endFilterFreq: 920,
              q: 1.6,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
        }
      } else if (inBar === 1 || inBar === 3 || inBar === 7) {
        // Cheeky muted funk rhythm clavinet/guitar chuck on offbeats
        const chuckHz = midiToHz(chord[1] + 12);
        this.playTone(
          {
            freq: chuckHz,
            duration: stepDur * 0.34,
            type: 'triangle',
            gain: 0.045,
            attack: 0.003,
            filterFreq: 2200,
            endFilterFreq: 900,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
    } else {
      // Intensity 2: Urgent 16th-note Newsroom Ticker Arpeggio (2 crisp sub-steps per 8th!)
      const arpA = midiToHz(chord[STUDIO_TICKER_ARP_A[inHalfBar]] + 12);
      const arpB = midiToHz(chord[STUDIO_TICKER_ARP_B[inHalfBar]] + 12);
      this.playTone(
        {
          freq: arpA,
          duration: stepDur * 0.44,
          type: 'triangle',
          gain: 0.068,
          attack: 0.002,
          filterFreq: 3400,
          endFilterFreq: 1400,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: arpB,
          duration: stepDur * 0.42,
          type: 'square',
          gain: 0.036,
          attack: 0.002,
          filterFreq: 2500,
          endFilterFreq: 1100,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );

      // Frantic syncopated broadcast brass chords on 0, 3, 6
      if (inBar === 0 || inBar === 3 || inBar === 6) {
        for (let idx = 0; idx < chord.length; idx++) {
          this.playTone(
            {
              freq: midiToHz(chord[idx] + 12),
              duration: stepDur * 0.62,
              type: 'sawtooth',
              gain: 0.045,
              attack: 0.005,
              detune: idx % 2 === 0 ? 5 : -5,
              filterFreq: 850,
              peakFilterFreq: 3100,
              endFilterFreq: 1100,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }

      // Breaking-News live broadcast 3-pip alert every 2 bars
      if (step % 16 === 0) {
        this.playTone(
          { freq: 1760.0, duration: 0.035, type: 'sine', gain: 0.034, attack: 0.002, dest: 'bgm' },
          ctx,
          time
        );
        this.playTone(
          { freq: 1760.0, duration: 0.035, type: 'sine', gain: 0.034, attack: 0.002, dest: 'bgm' },
          ctx,
          time + stepDur * 0.5
        );
        this.playTone(
          { freq: 2349.32, duration: 0.055, type: 'sine', gain: 0.04, attack: 0.002, dest: 'bgm' },
          ctx,
          time + stepDur
        );
      }
    }

    // 3. Lead Voice (funky clavinet/keys -> live talk-show brass -> Breaking-News Panic headline synth!)
    const melMidi = melodySeq[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = melodySeq[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.45 : stepDur * 0.84;

      if (intensity === 0) {
        // Cheeky funky talk-show clavinet / electric organ lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'triangle',
            gain: 0.12,
            attack: 0.005,
            filterFreq: 2600,
            endFilterFreq: 1050,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.65,
            type: 'square',
            gain: 0.046,
            attack: 0.004,
            filterFreq: 2100,
            endFilterFreq: 900,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      } else if (intensity === 1) {
        // Punchy late-night studio brass section lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: 0.088,
            attack: 0.008,
            detune: 5,
            filterFreq: 780,
            peakFilterFreq: 2700,
            endFilterFreq: 1150,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.96,
            type: 'triangle',
            gain: 0.095,
            attack: 0.007,
            detune: -4,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      } else {
        // Intensity 2: Frantic Breaking-News headline synth-brass lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.88,
            type: 'sawtooth',
            gain: 0.095,
            attack: 0.004,
            detune: 6,
            filterFreq: 1100,
            peakFilterFreq: 3400,
            endFilterFreq: 1300,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz * 0.5,
            duration: noteLen * 0.82,
            type: 'square',
            gain: 0.056,
            attack: 0.005,
            filterFreq: 1250,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Percussion (crisp rimshot & swung hi-hat groove -> frantic broadcast kit)
    if (intensity === 0) {
      if (inBar === 0 || inBar === 5) {
        this.playTone(
          {
            freq: 114,
            endFreq: 46,
            duration: 0.1,
            type: 'sine',
            gain: 0.155,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      // Crisp talk-show wooden rimshot on 2 & 6
      if (inBar === 2 || inBar === 6) {
        this.playTone(
          {
            freq: 1180,
            endFreq: 620,
            duration: 0.026,
            type: 'triangle',
            gain: 0.078,
            attack: 0.002,
            filterFreq: 1600,
            filterType: 'bandpass',
            q: 2.8,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        this.playNoise(
          {
            duration: 0.032,
            gain: 0.058,
            attack: 0.002,
            filterFreq: 3400,
            endFilterFreq: 1600,
            filterType: 'bandpass',
            q: 2.0,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      // Swung crisp hi-hat pocket (open shimmer on step 7)
      this.playNoise(
        {
          duration: inBar === 7 ? 0.075 : 0.024,
          gain: inBar === 7 ? 0.036 : inBar % 2 === 0 ? 0.032 : 0.024,
          attack: 0.002,
          filterFreq: 7400,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    } else if (intensity === 1) {
      if (inBar === 0 || inBar === 3 || inBar === 5) {
        this.playTone(
          {
            freq: inBar === 0 ? 128 : 112,
            endFreq: 44,
            duration: 0.11,
            type: 'sine',
            gain: inBar === 0 ? 0.19 : 0.145,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      if (inBar === 2 || inBar === 6) {
        // Punchy studio snare + rimshot crack
        this.playNoise(
          {
            duration: 0.082,
            gain: 0.092,
            attack: 0.002,
            filterFreq: 2600,
            endFilterFreq: 1050,
            filterType: 'bandpass',
            q: 1.3,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        this.playTone(
          {
            freq: 1120,
            endFreq: 540,
            duration: 0.024,
            type: 'triangle',
            gain: 0.068,
            attack: 0.002,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      this.playNoise(
        {
          duration: inBar === 7 ? 0.08 : 0.024,
          gain: inBar === 7 ? 0.044 : inBar % 2 === 0 ? 0.04 : 0.028,
          attack: 0.002,
          filterFreq: 7600,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    } else {
      // Intensity 2: Driving Breaking-News Broadcast Panic drums!
      if (inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6) {
        this.playTone(
          {
            freq: inBar === 0 ? 136 : 118,
            endFreq: 42,
            duration: 0.115,
            type: 'sine',
            gain: inBar === 0 || inBar === 4 ? 0.21 : 0.155,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.09,
            gain: 0.105,
            attack: 0.002,
            filterFreq: 2500,
            endFilterFreq: 960,
            filterType: 'bandpass',
            q: 1.2,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Razor-crisp 16th-note broadcast hi-hats
      this.playNoise(
        {
          duration: 0.02,
          gain: 0.042,
          attack: 0.002,
          filterFreq: 7800,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playNoise(
        {
          duration: 0.018,
          gain: 0.026,
          attack: 0.002,
          filterFreq: 8200,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
      // Frantic newsroom turnaround snare fills at bars 4 & 8
      if (step === 30 || step === 31 || step === 62 || step === 63) {
        this.playNoise(
          {
            duration: 0.042,
            gain: 0.088,
            attack: 0.002,
            filterFreq: 2800,
            filterType: 'bandpass',
            q: 1.3,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    }
  }

  // --- DAY 5: COURT (Courtroom Harpsichord & Pizzicato Strings -> Grand Verdict Showdown in A-Minor) ---
  private scheduleCourtStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const chord = COURT_CHORDS[halfBar];
    const bassRoot = COURT_BASS_ROOTS[halfBar];
    const bassHz = midiToHz(bassRoot);
    const melodySeq = intensity === 2 ? COURT_MELODY_VERDICT : COURT_MELODY_INQUIRY;

    // 1. Baroque Courtroom Harpsichord Accompaniment (tense plucks -> 8th arps -> 16th baroque flurry!)
    const arpIdx = COURT_ARP_PATTERN[inHalfBar];
    const arpHz = midiToHz(chord[arpIdx] + 12);
    const shouldPluckHarpsi =
      intensity === 0 ? inHalfBar === 0 || inHalfBar === 2 || inHalfBar === 3 : true;
    if (shouldPluckHarpsi) {
      // Crisp quill-plucked harpsichord timbre (bright decaying sawtooth + 2x metallic glint)
      this.playTone(
        {
          freq: arpHz,
          duration: stepDur * (intensity === 2 ? 0.52 : intensity === 0 ? 1.1 : 0.78),
          type: 'sawtooth',
          gain: intensity === 0 ? 0.068 : intensity === 1 ? 0.06 : 0.052,
          attack: 0.002,
          filterFreq: 4200,
          endFilterFreq: 1350,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: arpHz * 2,
          duration: stepDur * 0.36,
          type: 'triangle',
          gain: intensity === 2 ? 0.024 : 0.028,
          attack: 0.002,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Intensity 2: Double-time 16th-note baroque harpsichord flurry!
      if (intensity === 2) {
        const subHz = midiToHz(chord[(arpIdx + 1) % 3] + 12);
        this.playTone(
          {
            freq: subHz,
            duration: stepDur * 0.45,
            type: 'sawtooth',
            gain: 0.044,
            attack: 0.002,
            filterFreq: 3900,
            endFilterFreq: 1300,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    }

    // 2. Pizzicato Strings (0/1) -> Thunderous Courtroom Pipe-Organ Bass (2)
    if (intensity === 0) {
      // Suspenseful courtroom pizzicato cello & double-bass
      if (inBar === 0 || inBar === 2 || inBar === 4 || inBar === 6 || inBar === 7) {
        const pizzMidi =
          inBar === 2 || inBar === 6 ? bassRoot + 7 : inBar === 7 ? bassRoot + 12 : bassRoot;
        const pizzHz = midiToHz(pizzMidi);
        this.playTone(
          {
            freq: pizzHz,
            duration: stepDur * (inBar === 7 ? 0.55 : 0.74),
            type: 'triangle',
            gain: inBar === 0 || inBar === 4 ? 0.175 : 0.125,
            attack: 0.003,
            filterFreq: 860,
            endFilterFreq: 250,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: pizzHz,
            duration: stepDur * 0.58,
            type: 'sine',
            gain: 0.11,
            attack: 0.004,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else if (intensity === 1) {
      // Cross-Examination Allegro: driving 8th-note pizzicato cello & viola bounce
      const pizzMidi = inBar % 2 === 0 ? bassRoot : inBar === 7 ? bassRoot + 7 : bassRoot + 12;
      const pizzHz = midiToHz(pizzMidi);
      this.playTone(
        {
          freq: pizzHz,
          duration: stepDur * 0.65,
          type: 'triangle',
          gain: inBar % 2 === 0 ? 0.18 : 0.12,
          attack: 0.003,
          filterFreq: 980,
          endFilterFreq: 280,
          dest: 'bgm',
        },
        ctx,
        time
      );
      if (inBar % 2 === 0) {
        this.playTone(
          {
            freq: pizzHz,
            duration: stepDur * 0.75,
            type: 'sawtooth',
            gain: 0.075,
            attack: 0.005,
            filterFreq: 680,
            endFilterFreq: 240,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else {
      // Intensity 2: THUNDEROUS COURTROOM PIPE-ORGAN BASS!
      if (inHalfBar === 0) {
        const organDur = stepDur * 3.85;
        const organHold = stepDur * 2.55;
        // 8' Principal pedal pipe
        this.playTone(
          {
            freq: bassHz,
            duration: organDur,
            type: 'sawtooth',
            gain: 0.115,
            attack: 0.018,
            hold: organHold,
            filterFreq: 680,
            endFilterFreq: 520,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Deep cathedral sub-pedal foundation
        this.playTone(
          {
            freq: bassHz,
            duration: organDur,
            type: 'sine',
            gain: 0.145,
            attack: 0.02,
            hold: organHold,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // 4' Octave organ rank
        this.playTone(
          {
            freq: bassHz * 2,
            duration: organDur * 0.95,
            type: 'sawtooth',
            gain: 0.056,
            attack: 0.022,
            hold: organHold * 0.9,
            detune: 4,
            filterFreq: 1350,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // 2-2/3' Nazard fifth pipe-organ mixture harmonic
        this.playTone(
          {
            freq: bassHz * 3,
            duration: organDur * 0.85,
            type: 'triangle',
            gain: 0.032,
            attack: 0.025,
            hold: organHold * 0.8,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Driving low-string 8th-note chug on odd beats to propel the final boss chase
      if (inBar % 2 === 1) {
        this.playTone(
          {
            freq: bassHz * 2,
            duration: stepDur * 0.56,
            type: 'sawtooth',
            gain: 0.072,
            attack: 0.005,
            filterFreq: 780,
            endFilterFreq: 320,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 3. Lead Voice (Regal Harpsichord -> Strings + Harpsichord -> Soaring Heroic-Satire Brass Fanfare!)
    const melMidi = melodySeq[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = melodySeq[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.65 : stepDur * 0.88;

      if (intensity === 0) {
        // Regal solo courtroom harpsichord lead
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: 0.088,
            attack: 0.002,
            filterFreq: 3800,
            endFilterFreq: 1150,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.9,
            type: 'triangle',
            gain: 0.082,
            attack: 0.003,
            detune: 3,
            dest: 'bgm',
          },
          ctx,
          time
        );
        if (inBar === 0 || inBar === 4) {
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.45,
              type: 'sine',
              gain: 0.028,
              attack: 0.002,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      } else if (intensity === 1) {
        // Cross-Examination Allegro: Harpsichord + urgent courtroom bowed violins
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: 0.085,
            attack: 0.012,
            detune: 5,
            filterFreq: 2350,
            endFilterFreq: 1150,
            vibratoHz: 5.2,
            vibratoDepth: 3.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 0.72,
            type: 'triangle',
            gain: 0.095,
            attack: 0.003,
            detune: -4,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        // Intensity 2: SOARING HEROIC-SATIRE BRASS FANFARE!
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 1.04,
            type: 'sawtooth',
            gain: 0.1,
            attack: 0.009,
            hold: noteLen * 0.35,
            detune: 6,
            filterFreq: 820,
            peakFilterFreq: 3300,
            endFilterFreq: 1400,
            vibratoHz: 5.5,
            vibratoDepth: 4.2,
            vibratoDelay: 0.06,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: 0.072,
            attack: 0.011,
            hold: noteLen * 0.3,
            detune: -6,
            filterFreq: 900,
            peakFilterFreq: 2600,
            endFilterFreq: 1150,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Heroic lower-octave French horn choir support on strong beats
        if (inBar % 2 === 0) {
          this.playTone(
            {
              freq: hz * 0.5,
              duration: noteLen * 0.92,
              type: 'sawtooth',
              gain: 0.062,
              attack: 0.01,
              filterFreq: 1250,
              endFilterFreq: 680,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Bright trumpet overtone gleam on soaring climax high notes
        if (melMidi >= 79) {
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.55,
              type: 'sine',
              gain: 0.026,
              attack: 0.008,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }
    }

    // 4. Courtroom Percussion (Pocket Watch Tick -> Orchestral March -> Dramatic Timpani Hits!)
    if (intensity === 0) {
      // Suspenseful courtroom pocket-watch / stenographer tick
      if (inBar % 2 === 0) {
        this.playNoise(
          {
            duration: 0.016,
            gain: inBar === 0 ? 0.032 : 0.022,
            attack: 0.002,
            filterFreq: inBar % 4 === 0 ? 3900 : 3100,
            filterType: 'bandpass',
            q: 3.2,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Subtle low courtroom timpani heartbeat on bar downbeat
      if (inBar === 0) {
        this.playTone(
          {
            freq: bassHz * 1.25,
            endFreq: bassHz,
            duration: 0.16,
            type: 'sine',
            gain: 0.11,
            attack: 0.006,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else if (intensity === 1) {
      if (inBar === 0 || inBar === 4) {
        // Tuned orchestral timpani downbeat
        this.playTone(
          {
            freq: bassHz * 1.38,
            endFreq: bassHz,
            duration: 0.18,
            type: 'sine',
            gain: 0.175,
            attack: 0.004,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.078,
            gain: 0.078,
            attack: 0.002,
            filterFreq: 2400,
            endFilterFreq: 1050,
            filterType: 'bandpass',
            q: 1.4,
            dest: 'bgm',
          },
          ctx,
          time
        );
      } else {
        this.playNoise(
          {
            duration: 0.022,
            gain: 0.025,
            attack: 0.002,
            filterFreq: 6600,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    } else {
      // Intensity 2: DRAMATIC ORCHESTRAL TIMPANI HITS & GRAND VERDICT PERCUSSION!
      if (inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6) {
        const strongHit = inBar === 0 || inBar === 4;
        this.playTone(
          {
            freq: bassHz * 1.48,
            endFreq: bassHz,
            duration: strongHit ? 0.24 : 0.16,
            type: 'sine',
            gain: strongHit ? 0.23 : 0.165,
            attack: 0.004,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Felt timpani mallet thud on kettle head
        this.playNoise(
          {
            duration: 0.045,
            gain: strongHit ? 0.075 : 0.05,
            attack: 0.003,
            filterFreq: 480,
            endFilterFreq: 160,
            filterType: 'lowpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Authoritative orchestral courtroom snare on 2 & 6
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: 0.095,
            gain: 0.105,
            attack: 0.002,
            filterFreq: 2300,
            endFilterFreq: 950,
            filterType: 'bandpass',
            q: 1.1,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Grand brass cymbal shimmer on Bar 1 & Bar 5 downbeats
      if (step === 0 || step === 32) {
        this.playNoise(
          {
            duration: 0.34,
            gain: 0.068,
            attack: 0.006,
            filterFreq: 5600,
            endFilterFreq: 2400,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Dramatic 16th-note timpani + military snare turnaround rolls at bars 4 & 8
      if (step === 30 || step === 31 || step === 62 || step === 63) {
        this.playTone(
          {
            freq: bassHz * 1.35,
            endFreq: bassHz,
            duration: 0.09,
            type: 'sine',
            gain: 0.14,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
        this.playNoise(
          {
            duration: 0.048,
            gain: 0.088,
            attack: 0.002,
            filterFreq: 2500,
            filterType: 'bandpass',
            q: 1.3,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    }
  }

  // --- DAY 6: YACHT (Sunset Yacht-Rock Synth-Funk in F-Maj/Dm -> Hostile Takeover Yacht Panic!) ---
  private scheduleYachtStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / GROOVE (114 / 124 BPM): Lush Sunset Yacht-Rock Synth-Funk
      // =====================================================================
      const chord = YACHT_CHORDS_SUNSET[halfBar];
      const swingOffset = inBar % 2 === 1 ? stepDur * 0.09 : 0;
      const grooveTime = time + swingOffset;

      // 1. Glossy Rhodes Electric-Piano Chord Stabs (silky warm bell-tine shimmer!)
      const isEpStab =
        intensity === 0
          ? inBar === 0 || inBar === 3 || inBar === 6
          : inBar === 0 || inBar === 2 || inBar === 5 || inBar === 7;
      if (isEpStab) {
        const stabDur =
          inBar === 0
            ? stepDur * (intensity === 0 ? 2.25 : 1.5)
            : inBar === 3 || inBar === 5
              ? stepDur * 1.15
              : stepDur * 0.72;
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx]);
          // Warm Rhodes fundamental tine
          this.playTone(
            {
              freq: noteHz,
              duration: stabDur,
              type: 'triangle',
              gain: idx === 0 ? 0.056 : 0.046,
              attack: 0.005,
              detune: idx % 2 === 0 ? 4 : -4,
              filterFreq: intensity === 1 ? 2600 : 2150,
              endFilterFreq: 860,
              vibratoHz: 4.8,
              vibratoDepth: 2.6,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
          // Glossy bell-tine attack glint (3x overtone shimmer on upper notes)
          if (idx >= 2) {
            this.playTone(
              {
                freq: noteHz * 2,
                duration: Math.min(stabDur * 0.45, 0.16),
                type: 'sine',
                gain: intensity === 1 ? 0.02 : 0.016,
                attack: 0.002,
                dest: 'bgm',
              },
              ctx,
              grooveTime
            );
          }
        }
      }

      // 2. Warm Buoyant Disco-Funk Octave Bassline
      const bassMidi = YACHT_BASS_FUNK[step];
      if (bassMidi > 0) {
        const bassHz = midiToHz(bassMidi);
        const isHighOctave = bassMidi >= 48;
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (isHighOctave ? 0.62 : 0.92),
            type: intensity === 1 ? 'sawtooth' : 'triangle',
            gain: isHighOctave ? 0.115 : intensity === 1 ? 0.135 : 0.165,
            attack: 0.004,
            filterFreq: isHighOctave ? 1650 : intensity === 1 ? 940 : 680,
            endFilterFreq: isHighOctave ? 480 : 240,
            q: isHighOctave ? 2.4 : 1.5,
            dest: 'bgm',
          },
          ctx,
          grooveTime
        );
        // Warm sub-sine disco body under low roots
        if (!isHighOctave) {
          this.playTone(
            {
              freq: bassHz,
              duration: stepDur * 1.05,
              type: 'sine',
              gain: 0.125,
              attack: 0.006,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
        }
      }

      // 3. Bright Tropical Synth Lead (glossy sunset marimba-synth -> breezy synth-brass pop!)
      const melMidi = YACHT_MELODY_SUNSET[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = YACHT_MELODY_SUNSET[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 1.75 : stepDur * 0.88;

        if (intensity === 0) {
          // Breezy glossy tropical synth lead + delicate bell-marimba transient
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'triangle',
              gain: 0.12,
              attack: 0.012,
              detune: 3,
              filterFreq: 2800,
              endFilterFreq: 1180,
              vibratoHz: 5.2,
              vibratoDepth: 3.4,
              vibratoDelay: 0.05,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.42,
              type: 'sine',
              gain: 0.036,
              attack: 0.004,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
        } else {
          // Intensity 1: Glossy sunset synth-funk poly-lead with lush filter bloom!
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'sawtooth',
              gain: 0.082,
              attack: 0.008,
              detune: 5,
              filterFreq: 860,
              peakFilterFreq: 2950,
              endFilterFreq: 1220,
              q: 1.8,
              vibratoHz: 5.6,
              vibratoDepth: 3.8,
              vibratoDelay: 0.05,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
          this.playTone(
            {
              freq: hz,
              duration: noteLen * 0.96,
              type: 'triangle',
              gain: 0.095,
              attack: 0.006,
              detune: -5,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.36,
              type: 'sine',
              gain: 0.028,
              attack: 0.003,
              dest: 'bgm',
            },
            ctx,
            grooveTime
          );
        }
      }

      // 4. Breezy Tropical Shaker / Conga Groove & Disco-Yacht Kit
      // Continuous breezy shaker cabasa pulse (accented push-pull)
      this.playNoise(
        {
          duration: inBar % 2 === 1 ? 0.044 : 0.024,
          gain: inBar % 2 === 1 ? (intensity === 1 ? 0.042 : 0.034) : intensity === 1 ? 0.026 : 0.02,
          attack: 0.004,
          filterFreq: 6800,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        grooveTime
      );
      // Extra 16th-note breezy shaker shimmer at Intensity 1
      if (intensity === 1 && inBar % 2 === 0) {
        this.playNoise(
          {
            duration: 0.02,
            gain: 0.02,
            attack: 0.002,
            filterFreq: 7600,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }

      // Tuned tropical congas (high slap on 3 & 7, warm open low tumbao on 6)
      if (inBar === 3 || inBar === 7) {
        this.playTone(
          {
            freq: inBar === 3 ? 395 : 445,
            endFreq: inBar === 3 ? 255 : 295,
            duration: 0.072,
            type: 'triangle',
            gain: intensity === 1 ? 0.09 : 0.078,
            attack: 0.003,
            filterFreq: 1250,
            dest: 'bgm',
          },
          ctx,
          grooveTime
        );
        this.playNoise(
          {
            duration: 0.022,
            gain: 0.042,
            attack: 0.002,
            filterFreq: 2100,
            filterType: 'bandpass',
            q: 2.2,
            dest: 'bgm',
          },
          ctx,
          grooveTime
        );
      } else if (inBar === 6) {
        this.playTone(
          {
            freq: 255,
            endFreq: 178,
            duration: 0.11,
            type: 'sine',
            gain: intensity === 1 ? 0.1 : 0.088,
            attack: 0.004,
            dest: 'bgm',
          },
          ctx,
          grooveTime
        );
      }

      // Warm disco-yacht kick (2-beat chill at Int 0, buoyant 4-on-the-floor at Int 1)
      if (intensity === 0 ? inBar === 0 || inBar === 4 : inBar % 2 === 0) {
        this.playTone(
          {
            freq: intensity === 1 ? 124 : 108,
            endFreq: 45,
            duration: 0.11,
            type: 'sine',
            gain: intensity === 1 ? 0.185 : 0.145,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }

      // Crisp yacht-party disco clap / snare on 2 & 6 at Intensity 1
      if (intensity === 1 && (inBar === 2 || inBar === 6)) {
        this.playNoise(
          {
            duration: 0.078,
            gain: 0.086,
            attack: 0.002,
            filterFreq: 2450,
            endFilterFreq: 1100,
            filterType: 'bandpass',
            q: 1.4,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (148 BPM): HOSTILE TAKEOVER YACHT PANIC! (D-Minor)
    // =========================================================================
    const chord = YACHT_CHORDS_PANIC[halfBar];
    const rootMidi = YACHT_PANIC_BASS_ROOTS[halfBar];

    // 1. Driving Octave Synth-Bass (relentless Wall-Street takeover pump!)
    const bassMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    const bassHz = midiToHz(bassMidi);
    this.playTone(
      {
        freq: bassHz,
        duration: stepDur * 0.72,
        type: 'sawtooth',
        gain: inBar % 2 === 0 ? 0.145 : 0.11,
        attack: 0.003,
        filterFreq: inBar % 2 === 0 ? 1120 : 1580,
        endFilterFreq: 280,
        q: 2.5,
        dest: 'bgm',
      },
      ctx,
      time
    );
    if (inBar % 2 === 0) {
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * 0.95,
          type: 'sine',
          gain: 0.14,
          attack: 0.004,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 2. Urgent Wall-Street Trading-Floor 16th-Note Arpeggios!
    const arpA = midiToHz(chord[YACHT_TRADING_ARP_A[inHalfBar]] + 12);
    const arpB = midiToHz(chord[YACHT_TRADING_ARP_B[inHalfBar]] + 12);
    this.playTone(
      {
        freq: arpA,
        duration: stepDur * 0.44,
        type: 'triangle',
        gain: 0.068,
        attack: 0.002,
        filterFreq: 3600,
        endFilterFreq: 1450,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playTone(
      {
        freq: arpB,
        duration: stepDur * 0.42,
        type: 'square',
        gain: 0.036,
        attack: 0.002,
        filterFreq: 2700,
        endFilterFreq: 1150,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );

    // Wall-Street trading-floor opening-bell / ticker double-ping every 2 bars
    if (step % 16 === 0) {
      this.playTone(
        { freq: 1760.0, duration: 0.048, type: 'sine', gain: 0.042, attack: 0.002, dest: 'bgm' },
        ctx,
        time
      );
      this.playTone(
        { freq: 2349.32, duration: 0.055, type: 'sine', gain: 0.044, attack: 0.002, dest: 'bgm' },
        ctx,
        time + stepDur * 0.5
      );
    }

    // 3. Dramatic Wall-Street Brass Stabs on Syncopated Power Accents (0, 3, 6)
    if (inBar === 0 || inBar === 3 || inBar === 6) {
      for (let idx = 0; idx < chord.length; idx++) {
        this.playTone(
          {
            freq: midiToHz(chord[idx] + 12),
            duration: stepDur * (inBar === 0 ? 0.72 : 0.56),
            type: 'sawtooth',
            gain: 0.048,
            attack: 0.005,
            detune: idx % 2 === 0 ? 6 : -6,
            filterFreq: 780,
            peakFilterFreq: 3300,
            endFilterFreq: 1100,
            q: 1.7,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Urgent Hostile-Takeover Brass-Synth Lead
    const melMidi = YACHT_MELODY_PANIC[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = YACHT_MELODY_PANIC[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.48 : stepDur * 0.86;
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.096,
          attack: 0.005,
          detune: 6,
          filterFreq: 980,
          peakFilterFreq: 3450,
          endFilterFreq: 1300,
          vibratoHz: 5.8,
          vibratoDepth: 4.0,
          vibratoDelay: 0.05,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.85,
          type: 'square',
          gain: 0.056,
          attack: 0.005,
          filterFreq: 1280,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 5. Shimmering High-Hat Sprint & Urgent Takeover Disco-Action Kit!
    // Driving 4-on-the-floor kick
    if (inBar % 2 === 0) {
      this.playTone(
        {
          freq: inBar === 0 ? 138 : 124,
          endFreq: 42,
          duration: 0.11,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.21 : 0.175,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Snappy snare crack on 2 & 6
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.092,
          gain: 0.105,
          attack: 0.002,
          filterFreq: 2550,
          endFilterFreq: 980,
          filterType: 'bandpass',
          q: 1.2,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Relentless shimmering 16th-note high-hat sprint (with open-hat sizzle on 3 & 7!)
    const isOpenHat = inBar === 3 || inBar === 7;
    this.playNoise(
      {
        duration: isOpenHat ? 0.072 : 0.02,
        gain: isOpenHat ? 0.052 : 0.04,
        attack: 0.002,
        filterFreq: isOpenHat ? 6600 : 7800,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playNoise(
      {
        duration: 0.018,
        gain: 0.03,
        attack: 0.002,
        filterFreq: 8600,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // High-energy yacht-panic turnaround fill at bars 4 & 8
    if (step === 30 || step === 31 || step === 62 || step === 63) {
      this.playNoise(
        {
          duration: 0.044,
          gain: 0.09,
          attack: 0.002,
          filterFreq: 2900,
          filterType: 'bandpass',
          q: 1.3,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
    }
  }

  // --- DAY 7: MOON (Retro-Futuristic Space Synthwave Cm/Eb -> Rocket Liftoff Grand Finale!) ---
  private scheduleMoonStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const barIdx = Math.floor(step / 8) % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / IDLE (110 / 122 BPM): Atmospheric Retro-Futuristic Space Synthwave
      // =====================================================================
      const chord = MOON_CHORDS_SPACE[halfBar];

      // 1. Pulsing Analog Arpeggiated Synthwave Bassline (rolling octave + fifth analog pulse!)
      const bassMidi = MOON_BASS_ARP[step];
      const bassHz = midiToHz(bassMidi);
      const isRootAnchor = inBar === 0 || inBar === 4;
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * (intensity === 1 ? 0.84 : 1.02),
          type: 'sawtooth',
          gain: isRootAnchor ? (intensity === 1 ? 0.135 : 0.115) : intensity === 1 ? 0.095 : 0.082,
          attack: 0.004,
          filterFreq: intensity === 1 ? (isRootAnchor ? 1280 : 1520) : isRootAnchor ? 860 : 1040,
          endFilterFreq: intensity === 1 ? 260 : 210,
          q: intensity === 1 ? 2.5 : 1.9,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Warm analog sub-octave body anchoring beat 1 & beat 3
      if (isRootAnchor) {
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (intensity === 1 ? 1.55 : 2.1),
            type: 'sine',
            gain: intensity === 1 ? 0.145 : 0.13,
            attack: 0.008,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Subtle 16th-note analog bass pulse shimmer at Intensity 1
      if (intensity === 1 && (inBar === 3 || inBar === 7)) {
        this.playTone(
          {
            freq: midiToHz(bassMidi + 12),
            duration: stepDur * 0.44,
            type: 'sawtooth',
            gain: 0.062,
            attack: 0.003,
            filterFreq: 1650,
            endFilterFreq: 420,
            q: 2.2,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }

      // 2. Shimmering Cosmic Pad Swells (lush starry Juno/CS-80 chorus pads!)
      const isPadTrigger = inBar === 0 || (inBar === 4 && barIdx >= 2);
      if (isPadTrigger) {
        const padDur = inBar === 0 && barIdx < 2 ? stepDur * 7.2 : stepDur * 3.85;
        const padAttack = Math.min(0.45, stepDur * (intensity === 1 ? 0.72 : 1.05));
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          this.playTone(
            {
              freq: noteHz,
              duration: padDur,
              type: idx === 0 ? 'triangle' : 'sine',
              gain: idx === 0 ? 0.046 : idx === 3 ? 0.036 : 0.038,
              attack: padAttack,
              hold: padDur * 0.25,
              detune: idx % 2 === 0 ? 6 : -6,
              filterFreq: intensity === 1 ? 2150 : 1650,
              peakFilterFreq: intensity === 1 ? 3200 : 2550,
              endFilterFreq: 980,
              vibratoHz: 4.2,
              vibratoDepth: 3.0,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Ethereal starry octave sparkle on the top chord tone
        this.playTone(
          {
            freq: midiToHz(chord[3] + 24),
            duration: padDur * 0.68,
            type: 'sine',
            gain: intensity === 1 ? 0.022 : 0.018,
            attack: padAttack * 1.1,
            vibratoHz: 5.5,
            vibratoDepth: 4.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }

      // 3. Crisp Mission-Control Countdown Telemetry Bleeps (iconic Apollo/Houston space pips!)
      if (step % 16 === 0) {
        // Crisp Apollo Quindar-style telemetry double-beep ("BEEP-BIP!")
        this.playTone(
          {
            freq: 2475,
            duration: 0.048,
            type: 'sine',
            gain: intensity === 1 ? 0.034 : 0.028,
            attack: 0.002,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: 2525,
            duration: 0.042,
            type: 'sine',
            gain: intensity === 1 ? 0.026 : 0.022,
            attack: 0.002,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      } else if (inBar === 6 && barIdx % 2 === 1) {
        // Subtle mission-control radar countdown tick
        this.playTone(
          {
            freq: barIdx === 7 ? 2093.0 : 1567.98,
            duration: 0.038,
            type: 'sine',
            gain: intensity === 1 ? 0.03 : 0.022,
            attack: 0.002,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }

      // 4. Nostalgic Sci-Fi Lead (glassy starry synth lead -> luminous analog synthwave brass!)
      const melMidi = MOON_MELODY_SYNTHWAVE[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = MOON_MELODY_SYNTHWAVE[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 1.95 : stepDur * 0.92;

        if (intensity === 0) {
          // Dreamy nostalgic retro-space synth lead (Juno glass + ethereal harmonic)
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'triangle',
              gain: 0.12,
              attack: 0.018,
              detune: 4,
              filterFreq: 2450,
              endFilterFreq: 1050,
              vibratoHz: 4.8,
              vibratoDepth: 3.8,
              vibratoDelay: 0.07,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.58,
              type: 'sine',
              gain: 0.035,
              attack: 0.012,
              vibratoHz: 4.8,
              vibratoDepth: 4.2,
              vibratoDelay: 0.08,
              dest: 'bgm',
            },
            ctx,
            time
          );
        } else {
          // Intensity 1: Luminous retro-futuristic dual-osc synthwave lead with warm filter sweep
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'sawtooth',
              gain: 0.082,
              attack: 0.01,
              detune: 6,
              filterFreq: 940,
              peakFilterFreq: 3100,
              endFilterFreq: 1200,
              q: 1.7,
              vibratoHz: 5.4,
              vibratoDepth: 4.2,
              vibratoDelay: 0.06,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: hz,
              duration: noteLen * 1.02,
              type: 'triangle',
              gain: 0.095,
              attack: 0.012,
              detune: -6,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.44,
              type: 'sine',
              gain: 0.028,
              attack: 0.005,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }

      // 5. Space-Synthwave Percussion (calm launchpad pulse -> retro 80s gated synthwave drive)
      if (intensity === 0) {
        if (inBar === 0 || inBar === 4) {
          this.playTone(
            {
              freq: 102,
              endFreq: 42,
              duration: 0.13,
              type: 'sine',
              gain: 0.14,
              attack: 0.004,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        if (inBar % 2 === 1) {
          this.playNoise(
            {
              duration: 0.028,
              gain: 0.024,
              attack: 0.002,
              filterFreq: 6800,
              filterType: 'highpass',
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      } else {
        // Intensity 1: Punchy 80s synthwave 4-on-the-floor kick + airy wide gated snare + crisp hats
        if (inBar % 2 === 0) {
          this.playTone(
            {
              freq: inBar === 0 ? 130 : 118,
              endFreq: 42,
              duration: 0.125,
              type: 'sine',
              gain: 0.19,
              attack: 0.003,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        if (inBar === 2 || inBar === 6) {
          this.playNoise(
            {
              duration: 0.125,
              gain: 0.092,
              attack: 0.003,
              filterFreq: 2450,
              endFilterFreq: 780,
              filterType: 'bandpass',
              q: 1.0,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        this.playNoise(
          {
            duration: inBar % 2 === 1 ? 0.036 : 0.02,
            gain: inBar % 2 === 1 ? 0.038 : 0.024,
            attack: 0.002,
            filterFreq: 7400,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Retro Simmons-style synth-tom turnaround at end of bar 8
        if (step === 62 || step === 63) {
          this.playTone(
            {
              freq: step === 62 ? 210 : 155,
              endFreq: step === 62 ? 95 : 68,
              duration: 0.11,
              type: 'triangle',
              gain: 0.12,
              attack: 0.003,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (150 BPM): ROCKET LIFTOFF GRAND FINALE! (Cm / Eb-Major)
    // =========================================================================
    const chord = MOON_CHORDS_FINALE[halfBar];
    const rootMidi = MOON_FINALE_BASS_ROOTS[halfBar];

    // 1. Thunderous Sub-Octave Rocket Bass (rumbling propulsion sub-sine + octave sawtooth drive!)
    const bassMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    const bassHz = midiToHz(bassMidi);
    this.playTone(
      {
        freq: bassHz,
        duration: stepDur * 0.78,
        type: 'sawtooth',
        gain: inBar % 2 === 0 ? 0.145 : 0.112,
        attack: 0.003,
        filterFreq: inBar % 2 === 0 ? 1180 : 1680,
        endFilterFreq: 260,
        q: 2.6,
        dest: 'bgm',
      },
      ctx,
      time
    );
    // Deep sub-octave rocket propulsion rumble on every quarter-note beat
    if (inBar % 2 === 0) {
      this.playTone(
        {
          freq: midiToHz(rootMidi),
          duration: stepDur * 1.15,
          type: 'sine',
          gain: 0.16,
          attack: 0.004,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 2. Driving 16th-Note Starfighter Arpeggios (twin-16th laser-crisp orbital cascade!)
    const arpOctA = inHalfBar === 3 ? 24 : 12;
    const arpA = midiToHz(chord[MOON_STARFIGHTER_ARP_A[inHalfBar]] + arpOctA);
    const arpB = midiToHz(chord[MOON_STARFIGHTER_ARP_B[inHalfBar]] + 12);
    this.playTone(
      {
        freq: arpA,
        duration: stepDur * 0.44,
        type: 'triangle',
        gain: 0.068,
        attack: 0.002,
        filterFreq: 3900,
        endFilterFreq: 1550,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playTone(
      {
        freq: arpB,
        duration: stepDur * 0.42,
        type: 'square',
        gain: 0.036,
        attack: 0.002,
        filterFreq: 2950,
        endFilterFreq: 1200,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );

    // Heroic orbital liftoff telemetry ping every 2 bars
    if (step % 16 === 0) {
      this.playTone(
        { freq: 2093.0, duration: 0.045, type: 'sine', gain: 0.038, attack: 0.002, dest: 'bgm' },
        ctx,
        time
      );
      this.playTone(
        { freq: 2637.02, duration: 0.052, type: 'sine', gain: 0.04, attack: 0.002, dest: 'bgm' },
        ctx,
        time + stepDur * 0.5
      );
    }

    // 3. Epic Brass-Synth Power Chord Swells on Bar Accents (0 & 4)
    if (inBar === 0 || inBar === 4) {
      for (let idx = 0; idx < chord.length; idx++) {
        this.playTone(
          {
            freq: midiToHz(chord[idx] + 12),
            duration: stepDur * (inBar === 0 ? 1.85 : 1.35),
            type: 'sawtooth',
            gain: 0.046,
            attack: 0.014,
            detune: idx % 2 === 0 ? 7 : -7,
            filterFreq: 720,
            peakFilterFreq: 3150,
            endFilterFreq: 1120,
            q: 1.6,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Soaring Epic Brass-Synth Fanfare Lead (Grand Finale Anthem!)
    const melMidi = MOON_MELODY_LIFTOFF[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = MOON_MELODY_LIFTOFF[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.62 : stepDur * 0.88;
      // Bright detuned epic brass-synth main voice
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.098,
          attack: 0.006,
          detune: 6,
          filterFreq: 960,
          peakFilterFreq: 3750,
          endFilterFreq: 1380,
          q: 1.5,
          vibratoHz: 5.8,
          vibratoDepth: 4.5,
          vibratoDelay: 0.05,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Warm detuned chorus brass companion
      this.playTone(
        {
          freq: hz,
          duration: noteLen * 0.96,
          type: 'sawtooth',
          gain: 0.062,
          attack: 0.008,
          detune: -6,
          filterFreq: 1150,
          peakFilterFreq: 2800,
          endFilterFreq: 1050,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Octave-below heroic brass reinforcement
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.86,
          type: 'square',
          gain: 0.052,
          attack: 0.006,
          filterFreq: 1320,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 5. Cinematic Snare / Timpani Propulsion Kit & Grand Liftoff Fills!
    // Driving rocket propulsion kick (4-on-the-floor + extra double-kick thruster push on bar end)
    if (inBar % 2 === 0 || (inBar === 7 && barIdx % 2 === 1)) {
      this.playTone(
        {
          freq: inBar === 0 ? 142 : 126,
          endFreq: 40,
          duration: 0.115,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.215 : 0.175,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Tuned cinematic timpani boom accenting every bar downbeat
    if (inBar === 0) {
      this.playTone(
        {
          freq: midiToHz(rootMidi + 12),
          endFreq: midiToHz(rootMidi) * 0.94,
          duration: 0.24,
          type: 'triangle',
          gain: 0.125,
          attack: 0.004,
          filterFreq: 480,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Punchy cinematic snare crack on 2 & 6
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.105,
          gain: 0.11,
          attack: 0.002,
          filterFreq: 2600,
          endFilterFreq: 860,
          filterType: 'bandpass',
          q: 1.1,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Rapid 16th-note starfighter hi-hat shimmer
    const isOpenHat = inBar === 3 || inBar === 7;
    this.playNoise(
      {
        duration: isOpenHat ? 0.068 : 0.02,
        gain: isOpenHat ? 0.05 : 0.036,
        attack: 0.002,
        filterFreq: isOpenHat ? 6800 : 8000,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playNoise(
      {
        duration: 0.017,
        gain: 0.028,
        attack: 0.002,
        filterFreq: 8800,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Cinematic snare + descending timpani propulsion fills at end of bars 4 & 8!
    if (step === 29 || step === 30 || step === 31 || step === 61 || step === 62 || step === 63) {
      const fillIdx = step >= 61 ? step - 61 : step - 29; // 0, 1, 2
      // Tightening cinematic military snare roll
      this.playNoise(
        {
          duration: 0.045,
          gain: 0.08 + fillIdx * 0.015,
          attack: 0.002,
          filterFreq: 2700 + fillIdx * 240,
          filterType: 'bandpass',
          q: 1.3,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
      // Resonant propulsion timpani descent launching into the next phrase
      const timpFreq = fillIdx === 0 ? 156 : fillIdx === 1 ? 131 : 104;
      this.playTone(
        {
          freq: timpFreq,
          endFreq: timpFreq * 0.62,
          duration: 0.125,
          type: 'triangle',
          gain: 0.135,
          attack: 0.003,
          filterFreq: 520,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
  }

  // --- DAY 8: META (Neon VR Metaverse Sanctuary: Vaporwave Glitch-Electro F#m/A -> Cyber-Matrix Overdrive!) ---
  private scheduleMetaStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const barIdx = Math.floor(step / 8) % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / IDLE (116 / 128 BPM): Dreamy Slick Vaporwave Glitch-Electro (F#m / A-Maj)
      // =====================================================================
      const chord = META_CHORDS_VAPOR[halfBar];

      // 1. Lush Detuned Poly-Synth Chorus Chords (wide stereo vaporwave synth wash!)
      const isChordTrigger =
        intensity === 0
          ? inBar === 0 || (inBar === 4 && barIdx >= 2)
          : inBar === 0 || inBar === 3 || inBar === 6;
      if (isChordTrigger) {
        const padDur =
          intensity === 0
            ? inBar === 0 && barIdx < 2
              ? stepDur * 7.0
              : stepDur * 3.85
            : inBar === 0
              ? stepDur * 2.4
              : stepDur * 1.25;
        const padAttack = intensity === 0 ? Math.min(0.28, stepDur * 0.72) : 0.012;
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          const stereoPan = idx % 2 === 0 ? -0.34 : 0.34;
          // Warm detuned chorus poly-synth layer A
          this.playTone(
            {
              freq: noteHz,
              duration: padDur,
              type: intensity === 1 ? 'sawtooth' : 'triangle',
              gain: idx === 0 ? 0.04 : 0.032,
              attack: padAttack,
              hold: padDur * 0.22,
              detune: 9,
              pan: stereoPan,
              filterFreq: intensity === 1 ? 1350 : 1120,
              peakFilterFreq: intensity === 1 ? 2650 : 2150,
              endFilterFreq: 780,
              q: 1.5,
              vibratoHz: 4.1,
              vibratoDepth: 4.2,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Opposite-panned detuned chorus companion for lush dreamy VHS width
          this.playTone(
            {
              freq: noteHz,
              duration: padDur * 0.96,
              type: 'sine',
              gain: idx === 0 ? 0.034 : 0.026,
              attack: padAttack * 1.1,
              detune: -9,
              pan: -stereoPan,
              vibratoHz: 4.4,
              vibratoDepth: 3.6,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }

      // 2. Crisp Rubbery Acid-Funk Synth Bass (TB-303 style resonant filter squelch!)
      const bassMidi = META_BASS_ACID[step];
      if (bassMidi > 0) {
        const bassHz = midiToHz(bassMidi);
        const isAcidPop = bassMidi >= 48;
        this.playTone(
          {
            freq: bassHz,
            endFreq: isAcidPop && inBar === 7 ? bassHz * 1.03 : bassHz,
            duration: stepDur * (isAcidPop ? 0.66 : 0.92),
            type: 'sawtooth',
            gain: isAcidPop ? (intensity === 1 ? 0.118 : 0.1) : intensity === 1 ? 0.132 : 0.118,
            attack: 0.003,
            filterFreq: isAcidPop ? 540 : 380,
            peakFilterFreq: isAcidPop ? (intensity === 1 ? 2350 : 1850) : intensity === 1 ? 1280 : 940,
            endFilterFreq: isAcidPop ? 360 : 210,
            q: isAcidPop ? 4.4 : 2.8,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Solid sub-sine foundation anchoring low acid roots
        if (!isAcidPop) {
          this.playTone(
            {
              freq: bassHz,
              duration: stepDur * 1.15,
              type: 'sine',
              gain: intensity === 1 ? 0.14 : 0.128,
              attack: 0.005,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Extra rubbery 16th-note acid-funk bounce ghost at Intensity 1
        if (intensity === 1 && (inBar === 3 || inBar === 7)) {
          this.playTone(
            {
              freq: midiToHz(bassMidi + 12),
              duration: stepDur * 0.42,
              type: 'sawtooth',
              gain: 0.068,
              attack: 0.002,
              filterFreq: 680,
              peakFilterFreq: 2550,
              endFilterFreq: 420,
              q: 4.8,
              dest: 'bgm',
            },
            ctx,
            time + stepDur * 0.5
          );
        }
      }

      // 3. Hypnotic Crystalline Arpeggios (stereo ping-pong glass-prism chimes!)
      const arpIdx = META_CRYSTAL_ARP[inHalfBar];
      const arpOct = inHalfBar === 2 ? 24 : 12;
      const arpHz = midiToHz(chord[arpIdx] + arpOct);
      const arpPan = inHalfBar % 2 === 0 ? -0.46 : 0.46;
      this.playTone(
        {
          freq: arpHz,
          duration: stepDur * (intensity === 1 ? 0.85 : 1.32),
          type: 'triangle',
          gain: intensity === 1 ? 0.064 : 0.056,
          attack: 0.003,
          pan: arpPan,
          filterFreq: 4200,
          endFilterFreq: 1600,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // High glassy crystal overtone ping
      this.playTone(
        {
          freq: arpHz * 2,
          duration: stepDur * 0.55,
          type: 'sine',
          gain: intensity === 1 ? 0.028 : 0.022,
          attack: 0.002,
          pan: -arpPan * 0.85,
          dest: 'bgm',
        },
        ctx,
        time + (intensity === 1 ? stepDur * 0.5 : 0.006)
      );

      // 4. Dreamy Slick Vaporwave Glitch-Electro Lead
      const melMidi = META_MELODY_VAPOR[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = META_MELODY_VAPOR[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 1.85 : stepDur * 0.9;

        if (intensity === 0) {
          // Dreamy VHS-chorused bell-synth lead
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'triangle',
              gain: 0.115,
              attack: 0.015,
              detune: 6,
              pan: -0.14,
              filterFreq: 2650,
              endFilterFreq: 1120,
              vibratoHz: 4.8,
              vibratoDepth: 4.4,
              vibratoDelay: 0.06,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.54,
              type: 'sine',
              gain: 0.032,
              attack: 0.008,
              detune: -5,
              pan: 0.18,
              dest: 'bgm',
            },
            ctx,
            time
          );
        } else {
          // Intensity 1: Slick detuned glitch-electro poly-lead + micro-stutter echo on phrase turns!
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'sawtooth',
              gain: 0.08,
              attack: 0.007,
              detune: 7,
              pan: -0.16,
              filterFreq: 980,
              peakFilterFreq: 3350,
              endFilterFreq: 1280,
              q: 1.9,
              vibratoHz: 5.4,
              vibratoDepth: 4.2,
              vibratoDelay: 0.05,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: hz,
              duration: noteLen * 0.96,
              type: 'triangle',
              gain: 0.09,
              attack: 0.006,
              detune: -7,
              pan: 0.16,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Subtle glitch-electro micro-repeat echo on bar endings (step % 16 === 14)
          if (step % 16 === 14) {
            this.playTone(
              {
                freq: hz * 2,
                duration: stepDur * 0.32,
                type: 'square',
                gain: 0.032,
                attack: 0.002,
                pan: 0.52,
                filterFreq: 2800,
                filterType: 'bandpass',
                q: 3.4,
                dest: 'bgm',
              },
              ctx,
              time + stepDur * 0.5
            );
          }
        }
      }

      // 5. Stereo Bit-Crushed Hi-Hats & Glitch-Electro Percussion
      const hatPan = inBar % 2 === 0 ? -0.52 : 0.52;
      const isOffHat = inBar % 2 === 1;
      // Stereo bit-crushed hi-hat: sharp highpass sizzle + high-Q metallic sample-rate-reduction ring!
      this.playNoise(
        {
          duration: isOffHat ? 0.036 : 0.018,
          gain: isOffHat ? (intensity === 1 ? 0.042 : 0.032) : intensity === 1 ? 0.026 : 0.018,
          attack: 0.002,
          pan: hatPan,
          filterFreq: isOffHat ? 5800 : 7600,
          filterType: 'bandpass',
          q: 3.6,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Bit-crushed aliasing chirp spark layered on offbeats
      if (isOffHat) {
        this.playTone(
          {
            freq: inBar === 3 || inBar === 7 ? 6400 : 4950,
            endFreq: 3100,
            duration: 0.016,
            type: 'square',
            gain: intensity === 1 ? 0.02 : 0.014,
            attack: 0.002,
            pan: -hatPan * 0.8,
            filterFreq: 5400,
            filterType: 'bandpass',
            q: 4.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Glitch micro-stutter 16th hi-hat bounce on bar turnaround (step % 8 === 7)
      if (inBar === 7) {
        this.playNoise(
          {
            duration: 0.016,
            gain: intensity === 1 ? 0.036 : 0.024,
            attack: 0.002,
            pan: -0.58,
            filterFreq: 6800,
            filterType: 'bandpass',
            q: 4.0,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }

      // Crisp electro kick (chill 2-beat at Int 0, tight 4-on-the-floor at Int 1)
      if (intensity === 0 ? inBar === 0 || inBar === 4 : inBar % 2 === 0) {
        this.playTone(
          {
            freq: intensity === 1 ? 132 : 112,
            endFreq: 42,
            duration: 0.115,
            type: 'sine',
            gain: intensity === 1 ? 0.195 : 0.145,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // Vaporwave gated electro clap/snare on 2 & 6
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: intensity === 1 ? 0.095 : 0.072,
            gain: intensity === 1 ? 0.09 : 0.056,
            attack: 0.002,
            filterFreq: 2650,
            endFilterFreq: 980,
            filterType: 'bandpass',
            q: 1.3,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (154 BPM): FINAL BOSS CYBER-MATRIX OVERDRIVE! (F#-Minor)
    // =========================================================================
    const chord = META_CHORDS_OVERDRIVE[halfBar];
    const rootMidi = META_OVERDRIVE_BASS_ROOTS[halfBar];

    // 1. Stuttering Glitch-Electro Bass Drops!
    const isGlitchChop = inBar === 3 || inBar === 7;
    const bassMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    const bassHz = midiToHz(bassMidi);

    if (isGlitchChop) {
      // Rapid 16th-note stuttering glitch-electro bass chop (2 tight re-triggered bursts!)
      this.playTone(
        {
          freq: bassHz,
          endFreq: bassHz * 0.94,
          duration: stepDur * 0.4,
          type: 'sawtooth',
          gain: 0.135,
          attack: 0.002,
          pan: -0.22,
          filterFreq: 2450,
          endFilterFreq: 380,
          q: 4.2,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: bassHz * (inBar === 7 ? 1.5 : 2),
          endFreq: bassHz,
          duration: stepDur * 0.42,
          type: 'square',
          gain: 0.115,
          attack: 0.002,
          pan: 0.22,
          filterFreq: 2800,
          endFilterFreq: 420,
          q: 3.8,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
    } else {
      // Aggressive cyber-matrix bass drive + heavy pitch-drop slam on bar beat 1!
      const isDropHit = inBar === 0 && barIdx % 2 === 0;
      this.playTone(
        {
          freq: isDropHit ? bassHz * 1.45 : bassHz,
          endFreq: bassHz,
          duration: stepDur * 0.78,
          type: 'sawtooth',
          gain: inBar % 2 === 0 ? 0.145 : 0.112,
          attack: 0.003,
          filterFreq: isDropHit ? 2600 : inBar % 2 === 0 ? 1280 : 1850,
          endFilterFreq: 260,
          q: 3.2,
          dest: 'bgm',
        },
        ctx,
        time
      );
      if (inBar % 2 === 0) {
        this.playTone(
          {
            freq: isDropHit ? midiToHz(rootMidi) * 1.5 : midiToHz(rootMidi),
            endFreq: midiToHz(rootMidi),
            duration: stepDur * 1.15,
            type: 'sine',
            gain: 0.165,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 2. Driving 16th-Note Rave-Orchestral Laser Arpeggios (stereo matrix cascade!)
    const arpOctA = inHalfBar === 3 ? 24 : 12;
    const arpA = midiToHz(chord[META_MATRIX_ARP_A[inHalfBar]] + arpOctA);
    const arpB = midiToHz(chord[META_MATRIX_ARP_B[inHalfBar]] + 12);
    this.playTone(
      {
        freq: arpA,
        duration: stepDur * 0.44,
        type: 'triangle',
        gain: 0.066,
        attack: 0.002,
        pan: -0.42,
        filterFreq: 4200,
        endFilterFreq: 1650,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playTone(
      {
        freq: arpB,
        duration: stepDur * 0.42,
        type: 'square',
        gain: 0.038,
        attack: 0.002,
        pan: 0.42,
        filterFreq: 3200,
        endFilterFreq: 1250,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );

    // 3. Epic Soaring Finale Rave-Orchestral Super-Saw Chord Swells (bars & half-bars!)
    if (inBar === 0 || inBar === 4) {
      for (let idx = 0; idx < chord.length; idx++) {
        const stereoPan = idx === 0 ? 0 : idx === 1 ? -0.38 : 0.38;
        this.playTone(
          {
            freq: midiToHz(chord[idx] + 12),
            duration: stepDur * (inBar === 0 ? 1.85 : 1.4),
            type: 'sawtooth',
            gain: 0.044,
            attack: 0.012,
            detune: idx % 2 === 0 ? 8 : -8,
            pan: stereoPan,
            filterFreq: 860,
            peakFilterFreq: 3650,
            endFilterFreq: 1220,
            q: 1.7,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Blazing Cyberpunk Lead Synth (triple-layered detuned neon overdrive!)
    const melMidi = META_MELODY_OVERDRIVE[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = META_MELODY_OVERDRIVE[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.56 : stepDur * 0.86;
      // Blazing razor cyberpunk main sawtooth
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.096,
          attack: 0.004,
          detune: 7,
          pan: -0.14,
          filterFreq: 1120,
          peakFilterFreq: 4200,
          endFilterFreq: 1550,
          q: 2.0,
          vibratoHz: 6.2,
          vibratoDepth: 4.8,
          vibratoDelay: 0.045,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Stereo unison detuned cyber companion
      this.playTone(
        {
          freq: hz,
          duration: noteLen * 0.94,
          type: 'sawtooth',
          gain: 0.064,
          attack: 0.005,
          detune: -7,
          pan: 0.14,
          filterFreq: 1350,
          peakFilterFreq: 3100,
          endFilterFreq: 1180,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Gritty lower-octave cyberpunk square bite
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.84,
          type: 'square',
          gain: 0.052,
          attack: 0.005,
          filterFreq: 1480,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 5. Driving 16th-Note Rave-Orchestral Percussion & Stereo Glitch Fills!
    // Relentless 4-on-the-floor rave kick + double-kick overdrive push at bar ends
    if (inBar % 2 === 0 || (inBar === 7 && barIdx % 2 === 1)) {
      this.playTone(
        {
          freq: inBar === 0 ? 148 : 132,
          endFreq: 38,
          duration: 0.115,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.215 : 0.18,
          attack: 0.002,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Epic orchestral timpani slam anchoring phrase peaks (Bar 1 & Bar 5)
    if (step === 0 || step === 32) {
      this.playTone(
        {
          freq: midiToHz(rootMidi + 12),
          endFreq: midiToHz(rootMidi) * 0.92,
          duration: 0.26,
          type: 'triangle',
          gain: 0.13,
          attack: 0.004,
          filterFreq: 500,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Punchy layered rave snare/clap on 2 & 6
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.102,
          gain: 0.11,
          attack: 0.002,
          filterFreq: 2750,
          endFilterFreq: 920,
          filterType: 'bandpass',
          q: 1.15,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Driving stereo bit-crushed 16th-note rave hi-hats
    const isOpenHat = inBar === 3 || inBar === 7;
    this.playNoise(
      {
        duration: isOpenHat ? 0.064 : 0.019,
        gain: isOpenHat ? 0.048 : 0.036,
        attack: 0.002,
        pan: -0.48,
        filterFreq: isOpenHat ? 6400 : 7900,
        filterType: 'bandpass',
        q: 3.0,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playNoise(
      {
        duration: 0.016,
        gain: 0.03,
        attack: 0.002,
        pan: 0.48,
        filterFreq: 8600,
        filterType: 'bandpass',
        q: 3.4,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Rapid cyber-matrix stutter-glitch snare & bit-crush turnaround fills at bars 4 & 8!
    if (step === 30 || step === 31 || step === 62 || step === 63) {
      const isFinalStep = step === 31 || step === 63;
      this.playNoise(
        {
          duration: 0.038,
          gain: isFinalStep ? 0.095 : 0.082,
          attack: 0.002,
          pan: isFinalStep ? 0.4 : -0.4,
          filterFreq: isFinalStep ? 3300 : 2800,
          filterType: 'bandpass',
          q: 1.8,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
      if (isFinalStep) {
        this.playTone(
          {
            freq: 1480,
            endFreq: 2960,
            duration: stepDur * 0.45,
            type: 'square',
            gain: 0.046,
            attack: 0.002,
            pan: -0.5,
            filterFreq: 3200,
            filterType: 'bandpass',
            q: 3.5,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }
    }
  }

  // --- DAY 9: CASINO (Las Vegas High-Roller Casino: Swinging Big-Band Electro-Jazz Heist Dm -> High-Stakes Roulette Chase!) ---
  private scheduleCasinoStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const barIdx = Math.floor(step / 8) % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / IDLE (116 / 128 BPM): Swinging Big-Band Electro-Jazz Casino Heist (D-Minor)
      // =====================================================================
      const swingOffset = inBar % 2 === 1 ? stepDur * 0.24 : 0;
      const swungTime = time + swingOffset;
      const chord = CASINO_CHORDS_HEIST[halfBar];

      // 1. Walking Acoustic Double-Bass Line (warm woody plucked upright jazz bass!)
      const walkMidi = CASINO_BASS_WALK[step];
      if (walkMidi > 0) {
        const bassHz = midiToHz(walkMidi);
        const isPickup = inBar % 2 === 1;
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (isPickup ? 0.72 : 1.62),
            type: 'triangle',
            gain: isPickup ? 0.145 : intensity === 1 ? 0.185 : 0.17,
            attack: 0.006,
            filterFreq: isPickup ? 780 : 620,
            endFilterFreq: 240,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        // Deep warm upright wooden body fundamental
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (isPickup ? 0.65 : 1.75),
            type: 'sine',
            gain: isPickup ? 0.11 : 0.155,
            attack: 0.007,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        // Subtle gut-string finger-pluck transient on walking downbeats
        if (!isPickup) {
          this.playNoise(
            {
              duration: 0.015,
              gain: 0.022,
              attack: 0.002,
              filterFreq: 1350,
              filterType: 'bandpass',
              q: 2.2,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
        }
      } else if (intensity === 1 && inBar === 7) {
        // Cheeky swung octave upright ghost-pluck on empty turnaround steps at Intensity 1
        this.playTone(
          {
            freq: midiToHz(chord[0] - 12),
            duration: stepDur * 0.56,
            type: 'triangle',
            gain: 0.095,
            attack: 0.004,
            filterFreq: 720,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }

      // 2. Glossy Rhodes Jazz Comping Chords + Snappy Big-Band Brass Stabs
      const isRhodesComp =
        intensity === 0 ? inBar === 0 || inBar === 3 || inBar === 6 : inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6;
      if (isRhodesComp) {
        const compDur = inBar === 0 ? stepDur * 2.15 : stepDur * 1.18;
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          const stereoPan = idx % 2 === 0 ? -0.32 : 0.32;
          // Velvety glossy Rhodes sine-bell core
          this.playTone(
            {
              freq: noteHz,
              duration: compDur,
              type: 'sine',
              gain: idx === 0 ? 0.044 : 0.036,
              attack: 0.005,
              pan: stereoPan,
              vibratoHz: 4.8,
              vibratoDepth: 2.6,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
          // Metallic Rhodes tine sparkle overtone
          this.playTone(
            {
              freq: noteHz * 3,
              duration: stepDur * 0.42,
              type: 'sine',
              gain: 0.012,
              attack: 0.002,
              pan: -stereoPan,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
        }
      }

      // Snappy Big-Band Brass Stabs on classic Charleston & casino-heist accents!
      const isBrassStab =
        (intensity === 0 && ((inBar === 2 && barIdx % 2 === 1) || step % 16 === 14)) ||
        (intensity === 1 && (inBar === 2 || inBar === 5 || step % 16 === 14));
      if (isBrassStab) {
        for (let idx = 0; idx < 3; idx++) {
          const stabHz = midiToHz(chord[idx] + 12);
          this.playTone(
            {
              freq: stabHz,
              duration: stepDur * (inBar === 5 ? 0.72 : 0.52),
              type: 'sawtooth',
              gain: intensity === 1 ? 0.044 : 0.034,
              attack: 0.005,
              detune: idx % 2 === 0 ? 5 : -5,
              pan: idx === 0 ? 0 : idx === 1 ? -0.36 : 0.36,
              filterFreq: 560,
              peakFilterFreq: intensity === 1 ? 2950 : 2350,
              endFilterFreq: 860,
              q: 1.7,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
        }
      }

      // 3. Glossy Vibraphone / Rhodes Jazz Licks (0) -> Sassy Big-Band Brass + Vibe Lead (1)
      const melMidi = CASINO_MELODY_HEIST[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = CASINO_MELODY_HEIST[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 1.8 : stepDur * 0.88;

        // Glossy Jazz Vibraphone core (pure ringing bar + iconic 4x mallet overtone + motor shimmer)
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 1.05,
            type: 'sine',
            gain: intensity === 0 ? 0.125 : 0.092,
            attack: 0.004,
            pan: -0.14,
            vibratoHz: 5.5,
            vibratoDepth: 3.4,
            vibratoDelay: 0.05,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        this.playTone(
          {
            freq: Math.min(7200, hz * 4),
            duration: Math.min(0.065, noteLen * 0.32),
            type: 'sine',
            gain: intensity === 0 ? 0.028 : 0.022,
            attack: 0.002,
            pan: 0.2,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        if (intensity === 0) {
          // Warm glossy Rhodes body companion
          this.playTone(
            {
              freq: hz,
              duration: noteLen * 0.92,
              type: 'triangle',
              gain: 0.062,
              attack: 0.006,
              detune: 4,
              pan: 0.14,
              filterFreq: 2150,
              endFilterFreq: 900,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
        } else {
          // Intensity 1: Sassy Big-Band Jazz Horn doubling the vibraphone heist lick!
          this.playTone(
            {
              freq: hz,
              duration: noteLen,
              type: 'sawtooth',
              gain: 0.084,
              attack: 0.007,
              detune: 5,
              pan: 0.16,
              filterFreq: 740,
              peakFilterFreq: 2950,
              endFilterFreq: 1080,
              q: 1.6,
              vibratoHz: 5.4,
              vibratoDepth: 4.0,
              vibratoDelay: 0.06,
              dest: 'bgm',
            },
            ctx,
            swungTime
          );
        }
      }

      // 4. Crisp Swung Ride Cymbal + Brushed Jazz Snare + Electro-Jazz Pocket
      // Classic jazz swing ride pattern: "ting, ting-a-ting, ting-a-ting" (0, 2, 3, 4, 6, 7)
      const isRideMain = inBar === 0 || inBar === 2 || inBar === 4 || inBar === 6;
      const isRideSkip = inBar === 3 || inBar === 7;
      if (isRideMain || isRideSkip) {
        this.playNoise(
          {
            duration: isRideMain ? 0.056 : 0.032,
            gain: isRideMain ? (intensity === 1 ? 0.038 : 0.03) : intensity === 1 ? 0.03 : 0.022,
            attack: 0.002,
            pan: 0.36,
            filterFreq: isRideMain ? 6600 : 7800,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        // Shimmering metallic jazz ride cymbal bell ping
        this.playTone(
          {
            freq: isRideMain ? 4680 : 5420,
            endFreq: isRideMain ? 4590 : 5320,
            duration: isRideMain ? 0.058 : 0.028,
            type: 'sine',
            gain: isRideMain ? 0.015 : 0.011,
            attack: 0.002,
            pan: 0.36,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      // Brushed jazz snare swish + hi-hat foot chick on backbeats 2 & 6
      if (inBar === 2 || inBar === 6) {
        this.playNoise(
          {
            duration: intensity === 1 ? 0.095 : 0.088,
            gain: intensity === 1 ? 0.072 : 0.048,
            attack: 0.006,
            pan: -0.22,
            filterFreq: 2450,
            peakFilterFreq: 3400,
            endFilterFreq: 1150,
            filterType: 'bandpass',
            q: 1.2,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
        // Crisp hi-hat pedal "chick"
        this.playNoise(
          {
            duration: 0.02,
            gain: intensity === 1 ? 0.042 : 0.03,
            attack: 0.002,
            pan: -0.44,
            filterFreq: 8400,
            filterType: 'highpass',
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      } else if (inBar === 1 || inBar === 5) {
        // Subtle jazz wire-brush stir across the snare head
        this.playNoise(
          {
            duration: 0.055,
            gain: 0.018,
            attack: 0.01,
            pan: -0.18,
            filterFreq: 3100,
            filterType: 'bandpass',
            q: 1.4,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      // Electro-jazz warm kick (feather-light on 0 & 4 at Int 0; tight swing-electro bounce at Int 1)
      if (intensity === 0 ? inBar === 0 || inBar === 4 : inBar === 0 || inBar === 3 || inBar === 4) {
        this.playTone(
          {
            freq: intensity === 1 ? 126 : 104,
            endFreq: 42,
            duration: 0.11,
            type: 'sine',
            gain: intensity === 1 ? (inBar === 3 ? 0.14 : 0.185) : 0.13,
            attack: 0.003,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (150 BPM): HIGH-STAKES ROULETTE CHASE! (D-Minor Electro-Swing)
    // =========================================================================
    const swingOffset = inBar % 2 === 1 ? stepDur * 0.16 : 0;
    const swungTime = time + swingOffset;
    const chord = CASINO_CHORDS_ROULETTE[halfBar];
    const rootMidi = CASINO_ROULETTE_BASS_ROOTS[halfBar];

    // 1. Driving Swing-Electro Bassline (pumping octave electro-swing sawtooth + deep upright sub!)
    const bassMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    const bassHz = midiToHz(bassMidi);
    this.playTone(
      {
        freq: bassHz,
        duration: stepDur * 0.72,
        type: 'sawtooth',
        gain: inBar % 2 === 0 ? 0.145 : 0.112,
        attack: 0.003,
        filterFreq: inBar % 2 === 0 ? 1150 : 1850,
        endFilterFreq: 260,
        q: 2.8,
        dest: 'bgm',
      },
      ctx,
      swungTime
    );
    if (inBar % 2 === 0) {
      this.playTone(
        {
          freq: midiToHz(rootMidi),
          duration: stepDur * 1.12,
          type: 'sine',
          gain: 0.165,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    }

    // 2. Frantic Slot-Bell Syncopation! (glittering offbeat Vegas brass bells + roulette chimes)
    const slotBellMidi = chord[CASINO_SLOT_ARP[inHalfBar]] + 24;
    const slotHz = midiToHz(slotBellMidi);
    if (inBar === 1 || inBar === 3 || inBar === 6) {
      const bellPan = inBar === 1 ? -0.48 : inBar === 3 ? 0.48 : -0.32;
      this.playTone(
        {
          freq: slotHz,
          duration: stepDur * 0.65,
          type: 'sine',
          gain: 0.056,
          attack: 0.002,
          pan: bellPan,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      // Inharmonic metallic casino slot-bell shimmer partial
      this.playTone(
        {
          freq: Math.min(7600, slotHz * 2.756),
          duration: stepDur * 0.36,
          type: 'sine',
          gain: 0.024,
          attack: 0.002,
          pan: -bellPan,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    }
    // Frantic rapid double-bell roulette clatter on bar turnarounds (step % 16 === 15)
    if (step % 16 === 15) {
      this.playTone(
        { freq: 2349.32, duration: 0.048, type: 'sine', gain: 0.052, attack: 0.002, pan: 0.42, dest: 'bgm' },
        ctx,
        swungTime
      );
      this.playTone(
        { freq: 3135.96, duration: 0.058, type: 'sine', gain: 0.046, attack: 0.002, pan: -0.42, dest: 'bgm' },
        ctx,
        swungTime + stepDur * 0.48
      );
    }

    // 3. Punchy Big-Band Shout-Chorus Chord Stabs (syncopated brass blasts on 0, 3, 6!)
    if (inBar === 0 || inBar === 3 || inBar === 6) {
      for (let idx = 0; idx < chord.length; idx++) {
        this.playTone(
          {
            freq: midiToHz(chord[idx] + 12),
            duration: stepDur * (inBar === 0 ? 1.1 : 0.66),
            type: 'sawtooth',
            gain: 0.048,
            attack: 0.005,
            detune: idx % 2 === 0 ? 6 : -6,
            pan: idx === 0 ? 0 : idx === 1 ? -0.38 : 0.38,
            filterFreq: 780,
            peakFilterFreq: 3350,
            endFilterFreq: 1050,
            q: 1.6,
            dest: 'bgm',
          },
          ctx,
          swungTime
        );
      }
    }

    // 4. Blazing Big-Band Brass-Section Chase Riffs!
    const melMidi = CASINO_MELODY_ROULETTE[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = CASINO_MELODY_ROULETTE[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.5 : stepDur * 0.84;
      // Blazing lead trumpet voice
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.098,
          attack: 0.004,
          detune: 6,
          pan: -0.15,
          filterFreq: 1020,
          peakFilterFreq: 3850,
          endFilterFreq: 1320,
          q: 1.7,
          vibratoHz: 6.0,
          vibratoDepth: 4.5,
          vibratoDelay: 0.05,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      // Warm sax-section unison companion
      this.playTone(
        {
          freq: hz,
          duration: noteLen * 0.94,
          type: 'sawtooth',
          gain: 0.064,
          attack: 0.006,
          detune: -6,
          pan: 0.15,
          filterFreq: 1200,
          peakFilterFreq: 2850,
          endFilterFreq: 1020,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      // Booming big-band trombone lower-octave punch
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.84,
          type: 'square',
          gain: 0.054,
          attack: 0.005,
          filterFreq: 1380,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    }

    // 5. High-Stakes Electro-Swing Drum Kit (4-on-the-floor kick + snappy brass-band snare + sizzling swung ride!)
    if (inBar % 2 === 0 || (inBar === 7 && barIdx % 2 === 1)) {
      this.playTone(
        {
          freq: inBar === 0 ? 144 : 126,
          endFreq: 40,
          duration: 0.11,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.215 : 0.175,
          attack: 0.002,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    }
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.098,
          gain: 0.108,
          attack: 0.002,
          filterFreq: 2700,
          endFilterFreq: 950,
          filterType: 'bandpass',
          q: 1.2,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      // Sharp jazz rimshot snap layered on the snare
      this.playTone(
        {
          freq: 1220,
          endFreq: 560,
          duration: 0.024,
          type: 'triangle',
          gain: 0.068,
          attack: 0.002,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    }
    // Sizzling swung ride cymbal driving the roulette chase
    const isRide = inBar !== 1 && inBar !== 5;
    if (isRide) {
      const isSkip = inBar === 3 || inBar === 7;
      this.playNoise(
        {
          duration: isSkip ? 0.036 : 0.058,
          gain: isSkip ? 0.044 : 0.04,
          attack: 0.002,
          pan: 0.4,
          filterFreq: isSkip ? 7600 : 6400,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
      this.playTone(
        {
          freq: isSkip ? 5520 : 4720,
          duration: isSkip ? 0.032 : 0.05,
          type: 'sine',
          gain: 0.018,
          attack: 0.002,
          pan: 0.4,
          dest: 'bgm',
        },
        ctx,
        swungTime
      );
    }
    // Frantic Vegas big-band snare turnaround fills at bars 4 & 8!
    if (step === 30 || step === 31 || step === 62 || step === 63) {
      this.playNoise(
        {
          duration: 0.04,
          gain: 0.092,
          attack: 0.002,
          pan: step % 2 === 0 ? -0.32 : 0.32,
          filterFreq: 2950,
          filterType: 'bandpass',
          q: 1.4,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
    }
  }

  // --- DAY 10: OLYMPUS (Golden-Cloud Celestial Tech-Olympus: Harp & Choir Prelude Em/G -> Mythic Thunder-God Final Symphony!) ---
  private scheduleOlympusStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const barIdx = Math.floor(step / 8) % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / IDLE (104 / 118 BPM): Majestic Celestial Harp & Choir-String Prelude (E-Minor / G-Major)
      // =====================================================================
      const chord = OLYMPUS_CHORDS_PRELUDE[halfBar];
      const bassRoot = OLYMPUS_PRELUDE_BASS_ROOTS[halfBar];

      // 1. Shimmering Angelic Synth Choir Pads & Lush Cloud Strings
      const isPadTrigger = inBar === 0 || (inBar === 4 && barIdx !== 0);
      if (isPadTrigger) {
        const padDur = inBar === 0 && barIdx === 0 ? stepDur * 7.2 : stepDur * 3.9;
        const padAttack = Math.min(0.32, stepDur * 0.78);
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          const stereoPan = idx % 2 === 0 ? -0.4 : 0.4;
          // Angelic "Ahhh" vowel-formant synth choir voice
          this.playTone(
            {
              freq: noteHz,
              duration: padDur,
              type: 'sawtooth',
              gain: idx === 0 ? 0.036 : 0.028,
              attack: padAttack,
              hold: padDur * 0.25,
              detune: 7,
              pan: stereoPan,
              filterFreq: 860,
              peakFilterFreq: 1420,
              endFilterFreq: 740,
              filterType: 'bandpass',
              q: 2.1,
              vibratoHz: 4.6,
              vibratoDepth: 3.6,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Warm celestial string-choir silk layer
          this.playTone(
            {
              freq: noteHz,
              duration: padDur * 0.96,
              type: 'triangle',
              gain: idx === 0 ? 0.038 : 0.028,
              attack: padAttack * 1.05,
              detune: -7,
              pan: -stereoPan,
              filterFreq: 1950,
              endFilterFreq: 1100,
              vibratoHz: 4.8,
              vibratoDepth: 3.2,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Luminous angelic upper-octave halo on top chord tone
          if (idx === chord.length - 1) {
            this.playTone(
              {
                freq: noteHz * 2,
                duration: padDur * 0.85,
                type: 'sine',
                gain: 0.018,
                attack: padAttack * 1.2,
                vibratoHz: 5.2,
                vibratoDepth: 4.5,
                dest: 'bgm',
              },
              ctx,
              time
            );
          }
        }
      }

      // 2. Noble Orchestral Contrabass / Cello Foundation
      if (intensity === 0 ? inHalfBar === 0 : inBar % 2 === 0) {
        const bassHz = midiToHz(bassRoot);
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (intensity === 0 ? 3.5 : 1.55),
            type: 'triangle',
            gain: intensity === 1 ? 0.165 : 0.15,
            attack: intensity === 0 ? 0.04 : 0.012,
            filterFreq: 520,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (intensity === 0 ? 3.6 : 1.65),
            type: 'sine',
            gain: 0.135,
            attack: intensity === 0 ? 0.035 : 0.01,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }

      // 3. Sparkling Celestial Harp Arpeggios (sweeping stereo golden harp plucks!)
      const harpIdx = OLYMPUS_HARP_ARP[inHalfBar];
      const harpOct = inBar >= 4 && harpIdx === 3 ? 24 : 12;
      const harpHz = midiToHz(chord[harpIdx] + harpOct);
      const harpPan = -0.45 + harpIdx * 0.3;
      this.playTone(
        {
          freq: harpHz,
          duration: stepDur * (intensity === 1 ? 1.25 : 1.65),
          type: 'triangle',
          gain: intensity === 1 ? 0.088 : 0.095,
          attack: 0.003,
          pan: harpPan,
          filterFreq: 3800,
          endFilterFreq: 1350,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: harpHz * 2,
          duration: stepDur * 0.72,
          type: 'sine',
          gain: 0.032,
          attack: 0.002,
          pan: -harpPan * 0.7,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Intensity 1: Extra sparkling 16th-note high golden harp shimmer!
      if (intensity === 1) {
        const echoHz = midiToHz(chord[(harpIdx + 2) % 4] + 24);
        this.playTone(
          {
            freq: echoHz,
            duration: stepDur * 0.62,
            type: 'sine',
            gain: 0.034,
            attack: 0.002,
            pan: -harpPan,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }

      // 4. Noble French Horn Swells singing the Celestial Prelude Melody!
      const melMidi = OLYMPUS_MELODY_PRELUDE[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = OLYMPUS_MELODY_PRELUDE[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 2.05 : stepDur * 0.98;
        // Warm noble French horn swell
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: intensity === 1 ? 0.092 : 0.078,
            attack: intensity === 1 ? 0.022 : 0.036,
            hold: noteLen * 0.28,
            detune: 4,
            pan: -0.14,
            filterFreq: 460,
            peakFilterFreq: intensity === 1 ? 2350 : 1850,
            endFilterFreq: 780,
            q: 1.3,
            vibratoHz: 4.9,
            vibratoDepth: 3.6,
            vibratoDelay: 0.08,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Velvety orchestral horn/string body
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 1.04,
            type: 'triangle',
            gain: intensity === 1 ? 0.1 : 0.095,
            attack: 0.026,
            detune: -4,
            pan: 0.14,
            filterFreq: 2100,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Sparkling celesta halo on held notes at Intensity 1
        if (intensity === 1 && nextStep === 0) {
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.65,
              type: 'sine',
              gain: 0.03,
              attack: 0.006,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }

      // 5. Celestial Temple Chimes (0) -> Ceremonial Timpani & Orchestral Snare (1)
      if (intensity === 0) {
        if (step % 16 === 0) {
          this.playTone(
            { freq: 2637.02, duration: 0.42, type: 'sine', gain: 0.024, attack: 0.004, pan: -0.42, dest: 'bgm' },
            ctx,
            time
          );
          this.playTone(
            { freq: 3135.96, duration: 0.38, type: 'sine', gain: 0.02, attack: 0.004, pan: 0.42, dest: 'bgm' },
            ctx,
            time + stepDur * 0.5
          );
        }
      } else {
        // Ceremonial Olympian timpani on beats 0 & 4
        if (inBar === 0 || inBar === 4) {
          this.playTone(
            {
              freq: midiToHz(bassRoot + 12),
              endFreq: midiToHz(bassRoot) * 0.96,
              duration: 0.24,
              type: 'triangle',
              gain: inBar === 0 ? 0.165 : 0.13,
              attack: 0.005,
              filterFreq: 420,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: 108,
              endFreq: 44,
              duration: 0.14,
              type: 'sine',
              gain: 0.15,
              attack: 0.004,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Crisp ceremonial orchestral snare tap on 2 & 6
        if (inBar === 2 || inBar === 6) {
          this.playNoise(
            {
              duration: 0.072,
              gain: 0.068,
              attack: 0.003,
              filterFreq: 2450,
              endFilterFreq: 1050,
              filterType: 'bandpass',
              q: 1.4,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Subtle sunlit temple cymbal shimmer on offbeats
        if (inBar % 2 === 1) {
          this.playNoise(
            {
              duration: 0.032,
              gain: 0.022,
              attack: 0.002,
              filterFreq: 7200,
              filterType: 'highpass',
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (152 BPM): MYTHIC THUNDER-GOD FINAL SYMPHONY! (E-Minor / G-Major)
    // =========================================================================
    const chord = OLYMPUS_CHORDS_SYMPHONY[halfBar];
    const rootMidi = OLYMPUS_SYMPHONY_BASS_ROOTS[halfBar];
    const bassHz = midiToHz(rootMidi);

    // 1. Colossal Cathedral Pipe-Organ (16'/8'/4'/2-2/3' ranks!) + Driving Orchestral Low Brass
    if (inHalfBar === 0) {
      const organDur = stepDur * 3.85;
      const organHold = stepDur * 2.55;
      // Deep 16'/8' pedal sub-sine foundation
      this.playTone(
        {
          freq: bassHz,
          duration: organDur,
          type: 'sine',
          gain: 0.155,
          attack: 0.016,
          hold: organHold,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // 8' Principal booming pipe-organ rank
      this.playTone(
        {
          freq: bassHz,
          duration: organDur,
          type: 'sawtooth',
          gain: 0.112,
          attack: 0.014,
          hold: organHold,
          filterFreq: 760,
          endFilterFreq: 540,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // 4' Octave pipe-organ rank
      this.playTone(
        {
          freq: bassHz * 2,
          duration: organDur * 0.95,
          type: 'sawtooth',
          gain: 0.058,
          attack: 0.018,
          hold: organHold * 0.9,
          detune: 5,
          pan: -0.24,
          filterFreq: 1480,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // 2-2/3' Golden Nazard fifth mixture rank
      this.playTone(
        {
          freq: bassHz * 3,
          duration: organDur * 0.85,
          type: 'triangle',
          gain: 0.036,
          attack: 0.02,
          hold: organHold * 0.8,
          pan: 0.24,
          filterFreq: 2150,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Driving 8th-note heroic orchestral bass / cello pulse
    const pulseMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    this.playTone(
      {
        freq: midiToHz(pulseMidi),
        duration: stepDur * 0.72,
        type: 'sawtooth',
        gain: inBar % 2 === 0 ? 0.118 : 0.088,
        attack: 0.004,
        filterFreq: 960,
        endFilterFreq: 300,
        dest: 'bgm',
      },
      ctx,
      time
    );

    // 2. Rapid Lightning String Ostinatos! (blistering 16th-note stereo spiccato violins!)
    const strOctA = inHalfBar === 3 ? 24 : 12;
    const strA = midiToHz(chord[OLYMPUS_STRING_OSTINATO_A[inHalfBar]] + strOctA);
    const strB = midiToHz(chord[OLYMPUS_STRING_OSTINATO_B[inHalfBar]] + 12);
    this.playTone(
      {
        freq: strA,
        duration: stepDur * 0.44,
        type: 'sawtooth',
        gain: 0.056,
        attack: 0.003,
        pan: -0.44,
        filterFreq: 3400,
        endFilterFreq: 1350,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playTone(
      {
        freq: strB,
        duration: stepDur * 0.44,
        type: 'sawtooth',
        gain: 0.052,
        attack: 0.003,
        pan: 0.44,
        filterFreq: 3100,
        endFilterFreq: 1200,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Crisp spiccato bow bite accenting the lightning string ostinato
    this.playTone(
      {
        freq: strA,
        duration: stepDur * 0.3,
        type: 'triangle',
        gain: 0.038,
        attack: 0.002,
        pan: -0.34,
        dest: 'bgm',
      },
      ctx,
      time
    );

    // 3. Epic Angelic Choir + Symphonic Brass Chord Swells on Bar Accents (0 & 4)
    if (inBar === 0 || inBar === 4) {
      for (let idx = 0; idx < chord.length; idx++) {
        const stereoPan = idx === 0 ? 0 : idx === 1 ? -0.4 : 0.4;
        this.playTone(
          {
            freq: midiToHz(chord[idx] + 12),
            duration: stepDur * (inBar === 0 ? 1.95 : 1.45),
            type: 'sawtooth',
            gain: 0.045,
            attack: 0.012,
            detune: idx % 2 === 0 ? 7 : -7,
            pan: stereoPan,
            filterFreq: 780,
            peakFilterFreq: 3450,
            endFilterFreq: 1180,
            q: 1.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Soaring Heroic Brass Melody (Grand Series Finale Orchestral Anthem!)
    const melMidi = OLYMPUS_MELODY_SYMPHONY[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = OLYMPUS_MELODY_SYMPHONY[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.72 : stepDur * 0.9;
      // Blazing heroic lead trumpet & French horn unison
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.102,
          attack: 0.006,
          detune: 6,
          pan: -0.14,
          filterFreq: 940,
          peakFilterFreq: 3950,
          endFilterFreq: 1450,
          q: 1.5,
          vibratoHz: 5.8,
          vibratoDepth: 4.8,
          vibratoDelay: 0.05,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: hz,
          duration: noteLen * 0.96,
          type: 'sawtooth',
          gain: 0.066,
          attack: 0.008,
          detune: -6,
          pan: 0.14,
          filterFreq: 1120,
          peakFilterFreq: 2950,
          endFilterFreq: 1120,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Monumental lower-octave trombone/tuba power
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.88,
          type: 'square',
          gain: 0.056,
          attack: 0.006,
          filterFreq: 1380,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Angelic celestial octave crown on held heroic peaks
      if (nextStep === 0) {
        this.playTone(
          {
            freq: Math.min(4800, hz * 2),
            duration: noteLen * 0.72,
            type: 'sine',
            gain: 0.028,
            attack: 0.01,
            vibratoHz: 6.2,
            vibratoDepth: 4.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 5. Colossal Timpani Thunder, Orchestral Cymbal Crashes & Grand-Finale Percussion!
    if (inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6) {
      // Tuned thunderous orchestral timpani boom
      this.playTone(
        {
          freq: midiToHz(rootMidi + 12),
          endFreq: midiToHz(rootMidi) * 0.9,
          duration: inBar === 0 ? 0.28 : 0.19,
          type: 'triangle',
          gain: inBar === 0 || inBar === 4 ? 0.17 : 0.125,
          attack: 0.003,
          filterFreq: 480,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Deep battle sub-kick punch
      this.playTone(
        {
          freq: inBar === 0 ? 142 : 122,
          endFreq: 38,
          duration: 0.125,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.215 : 0.165,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Monumental cymbal crash & thunderclap accent on Bar 1 & Bar 5 phrase peaks!
    if (step === 0 || step === 32) {
      this.playNoise(
        {
          duration: 0.34,
          gain: 0.088,
          attack: 0.004,
          filterFreq: 5600,
          endFilterFreq: 3200,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playNoise(
        {
          duration: 0.28,
          gain: 0.09,
          attack: 0.006,
          filterFreq: 420,
          endFilterFreq: 95,
          filterType: 'lowpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Driving symphonic war-snare on 2 & 6
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.108,
          gain: 0.112,
          attack: 0.002,
          filterFreq: 2650,
          endFilterFreq: 860,
          filterType: 'bandpass',
          q: 1.15,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Crisp high-energy 16th-note lightning hi-hat / orchestral tambourine shimmer
    this.playNoise(
      {
        duration: inBar === 3 || inBar === 7 ? 0.056 : 0.019,
        gain: inBar === 3 || inBar === 7 ? 0.044 : 0.032,
        attack: 0.002,
        pan: -0.4,
        filterFreq: 7800,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playNoise(
      {
        duration: 0.016,
        gain: 0.025,
        attack: 0.002,
        pan: 0.4,
        filterFreq: 8600,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Colossal ascending timpani + snare thunder crescendo at bars 4 & 8!
    if (step === 29 || step === 30 || step === 31 || step === 61 || step === 62 || step === 63) {
      const fillIdx = step >= 61 ? step - 61 : step - 29; // 0, 1, 2
      this.playNoise(
        {
          duration: 0.044,
          gain: 0.084 + fillIdx * 0.015,
          attack: 0.002,
          filterFreq: 2600 + fillIdx * 280,
          filterType: 'bandpass',
          q: 1.3,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
      const thunderTimp = fillIdx === 0 ? 110 : fillIdx === 1 ? 131 : 165;
      this.playTone(
        {
          freq: thunderTimp,
          endFreq: thunderTimp * 0.64,
          duration: 0.135,
          type: 'triangle',
          gain: 0.145,
          attack: 0.003,
          filterFreq: 520,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
  }

  // --- DAY 11: ARCTIC ("Aurora Borealis Glacier Vault") ---
  // Ethereal Nordic Aurora Ice-Bells & Chillwave (Bm/D, 106/118 BPM) -> Glacier Avalanche Synth-Orchestra Chase (146 BPM)!
  private scheduleArcticStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const barIdx = Math.floor(step / 8) % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / IDLE (106 / 118 BPM): Ethereal Nordic Aurora Ice-Bells & Chillwave (B-Minor / D-Major)
      // =====================================================================
      const chord = ARCTIC_CHORDS_AURORA[halfBar];
      const bassRoot = ARCTIC_AURORA_BASS_ROOTS[halfBar];

      // 1. Shimmering Glacial Synth Pads (wide stereo aurora curtain!)
      const isPadTrigger = inBar === 0 || (inBar === 4 && barIdx !== 0);
      if (isPadTrigger) {
        const padDur = inBar === 0 && barIdx === 0 ? stepDur * 7.4 : stepDur * 4.0;
        const padAttack = Math.min(0.36, stepDur * 0.85);
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          const stereoPan = idx % 2 === 0 ? -0.44 : 0.44;
          // Frosty glassy chillwave synth pad voice
          this.playTone(
            {
              freq: noteHz,
              duration: padDur,
              type: 'triangle',
              gain: idx === 0 ? 0.044 : 0.032,
              attack: padAttack,
              hold: padDur * 0.24,
              detune: idx % 2 === 0 ? 6 : -6,
              pan: stereoPan,
              filterFreq: 1450,
              peakFilterFreq: 2650,
              endFilterFreq: 980,
              vibratoHz: 4.2,
              vibratoDepth: 3.4,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Ethereal airy aurora shimmer bandpass layer
          this.playTone(
            {
              freq: noteHz * 2,
              duration: padDur * 0.9,
              type: 'sine',
              gain: idx === chord.length - 1 ? 0.022 : 0.014,
              attack: padAttack * 1.15,
              detune: idx % 2 === 0 ? -5 : 5,
              pan: -stereoPan,
              vibratoHz: 5.1,
              vibratoDepth: 4.2,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }

      // 2. Serene Nordic Chillwave Bass (deep glassy sub + rounded pluck)
      const isBassHit =
        intensity === 0 ? inHalfBar === 0 : inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6;
      if (isBassHit) {
        const bassMidi = intensity === 1 && inBar === 6 ? bassRoot + 12 : bassRoot;
        const bassHz = midiToHz(bassMidi);
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (intensity === 0 ? 3.5 : 1.35),
            type: 'sine',
            gain: intensity === 1 ? 0.165 : 0.155,
            attack: intensity === 0 ? 0.028 : 0.01,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: bassHz,
            duration: stepDur * (intensity === 0 ? 2.6 : 1.05),
            type: 'triangle',
            gain: intensity === 1 ? 0.105 : 0.088,
            attack: 0.009,
            filterFreq: intensity === 1 ? 680 : 480,
            endFilterFreq: 240,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }

      // 3. Crystalline Ice-Chime Arpeggios (glimmering frost drops across stereo sky!)
      const arpIdx = ARCTIC_ICE_ARP[inHalfBar];
      const arpOct = inBar >= 4 && arpIdx === 3 ? 24 : 12;
      const arpHz = midiToHz(chord[arpIdx] + arpOct);
      const arpPan = -0.48 + arpIdx * 0.32;
      this.playTone(
        {
          freq: arpHz,
          duration: stepDur * (intensity === 1 ? 1.05 : 1.45),
          type: 'sine',
          gain: intensity === 1 ? 0.064 : 0.068,
          attack: 0.002,
          pan: arpPan,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Glassy high crystal overtone (2x harmonic bell ping)
      this.playTone(
        {
          freq: Math.min(6400, arpHz * 2),
          duration: stepDur * 0.55,
          type: 'sine',
          gain: 0.024,
          attack: 0.002,
          pan: -arpPan * 0.75,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Intensity 1: extra shimmering 16th-note aurora ice-sparkle echo!
      if (intensity === 1) {
        const sparkHz = midiToHz(chord[(arpIdx + 1) % 4] + 24);
        this.playTone(
          {
            freq: Math.min(6800, sparkHz),
            duration: stepDur * 0.48,
            type: 'sine',
            gain: 0.028,
            attack: 0.002,
            pan: -arpPan,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }

      // 4. Sparkling Glockenspiel / Celesta Ice-Chime Melody!
      const melMidi = ARCTIC_MELODY_AURORA[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = ARCTIC_MELODY_AURORA[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 2.15 : stepDur * 1.05;
        // Pure celesta / glockenspiel glass core
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sine',
            gain: intensity === 1 ? 0.118 : 0.108,
            attack: 0.003,
            pan: -0.14,
            vibratoHz: 5.4,
            vibratoDepth: 3.0,
            vibratoDelay: 0.12,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Sparkling bell-mallet 2x crystal chime
        this.playTone(
          {
            freq: hz * 2,
            duration: noteLen * 0.62,
            type: 'triangle',
            gain: intensity === 1 ? 0.056 : 0.048,
            attack: 0.002,
            pan: 0.18,
            filterFreq: 4800,
            endFilterFreq: 1800,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // High icicle ping (4x harmonic transient)
        this.playTone(
          {
            freq: Math.min(7200, hz * 4),
            duration: 0.075,
            type: 'sine',
            gain: 0.02,
            attack: 0.002,
            pan: 0.34,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Subtle dreamy aurora delay echo (+half-step) on held notes
        if (nextStep === 0) {
          this.playTone(
            {
              freq: hz,
              duration: noteLen * 0.65,
              type: 'sine',
              gain: 0.036,
              attack: 0.008,
              pan: 0.42,
              dest: 'bgm',
            },
            ctx,
            time + stepDur * 0.75
          );
        }
      }

      // 5. Crisp Frosty Percussion (delicate snow crystals -> Nordic chillwave beat)
      if (intensity === 0) {
        if (inBar === 2 || inBar === 6) {
          this.playNoise(
            {
              duration: 0.034,
              gain: 0.024,
              attack: 0.002,
              pan: inBar === 2 ? -0.34 : 0.34,
              filterFreq: 7600,
              filterType: 'highpass',
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Distant glacial wind-chime sparkle on bar 1 & 5
        if (step === 0 || step === 32) {
          this.playTone(
            { freq: 2959.96, duration: 0.46, type: 'sine', gain: 0.022, attack: 0.003, pan: -0.46, dest: 'bgm' },
            ctx,
            time
          );
          this.playTone(
            { freq: 3951.07, duration: 0.4, type: 'sine', gain: 0.018, attack: 0.003, pan: 0.46, dest: 'bgm' },
            ctx,
            time + stepDur * 0.5
          );
        }
      } else {
        // Soft punchy chillwave sub-kick on 0 & 4 (plus syncopated pickup on bar-even 6)
        if (inBar === 0 || inBar === 4) {
          this.playTone(
            {
              freq: 118,
              endFreq: 42,
              duration: 0.13,
              type: 'sine',
              gain: 0.175,
              attack: 0.003,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Crisp frosty rim-snap / snow-brush snare on 2 & 6
        if (inBar === 2 || inBar === 6) {
          this.playNoise(
            {
              duration: 0.068,
              gain: 0.072,
              attack: 0.002,
              filterFreq: 3800,
              endFilterFreq: 1450,
              filterType: 'bandpass',
              q: 1.6,
              dest: 'bgm',
            },
            ctx,
            time
          );
          this.playTone(
            {
              freq: 1640,
              endFreq: 880,
              duration: 0.024,
              type: 'triangle',
              gain: 0.036,
              attack: 0.002,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Crisp frosty crystal hi-hat ticks on offbeats
        if (inBar % 2 === 1) {
          this.playNoise(
            {
              duration: 0.026,
              gain: 0.03,
              attack: 0.002,
              pan: inBar === 3 || inBar === 7 ? 0.36 : -0.36,
              filterFreq: 8400,
              filterType: 'highpass',
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (146 BPM): GLACIER AVALANCHE SYNTH-ORCHESTRA CHASE! (B-Minor)
    // =========================================================================
    const chord = ARCTIC_CHORDS_AVALANCHE[halfBar];
    const rootMidi = ARCTIC_AVALANCHE_BASS_ROOTS[halfBar];
    const bassHz = midiToHz(rootMidi);

    // 1. Driving Sub-Bass & Glacier Synth Bass Ostinato
    if (inHalfBar === 0) {
      // Heavy glacial sub-bass foundation anchor
      this.playTone(
        {
          freq: bassHz,
          duration: stepDur * 3.7,
          type: 'sine',
          gain: 0.165,
          attack: 0.008,
          hold: stepDur * 2.2,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    const pulseMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    this.playTone(
      {
        freq: midiToHz(pulseMidi),
        duration: stepDur * 0.72,
        type: 'sawtooth',
        gain: inBar % 2 === 0 ? 0.125 : 0.092,
        attack: 0.004,
        filterFreq: 1080,
        endFilterFreq: 300,
        q: 1.8,
        dest: 'bgm',
      },
      ctx,
      time
    );

    // 2. Thundering Crystalline 16th-Note Arpeggios! (blistering stereo frost-crystal cascade!)
    const crysOctA = inHalfBar === 3 ? 24 : 12;
    const crysA = midiToHz(chord[ARCTIC_CRYSTAL_ARP_A[inHalfBar]] + crysOctA);
    const crysB = midiToHz(chord[ARCTIC_CRYSTAL_ARP_B[inHalfBar]] + 24);
    this.playTone(
      {
        freq: crysA,
        duration: stepDur * 0.45,
        type: 'triangle',
        gain: 0.062,
        attack: 0.002,
        pan: -0.46,
        filterFreq: 4400,
        endFilterFreq: 1650,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playTone(
      {
        freq: Math.min(6800, crysB),
        duration: stepDur * 0.42,
        type: 'sine',
        gain: 0.052,
        attack: 0.002,
        pan: 0.46,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Razor-sharp crystalline ice-bell glint on beat down-pulses
    if (inBar % 2 === 0) {
      this.playTone(
        {
          freq: Math.min(7200, crysA * 2),
          duration: stepDur * 0.34,
          type: 'sine',
          gain: 0.026,
          attack: 0.002,
          pan: 0.32,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 3. Urgent Frosty String Ensemble Chords on Bar Accents (0 & 4)
    if (inBar === 0 || inBar === 4) {
      for (let idx = 0; idx < chord.length; idx++) {
        const stereoPan = idx === 0 ? 0 : idx === 1 ? -0.42 : 0.42;
        this.playTone(
          {
            freq: midiToHz(chord[idx] + 12),
            duration: stepDur * (inBar === 0 ? 1.95 : 1.45),
            type: 'sawtooth',
            gain: 0.044,
            attack: 0.012,
            detune: idx % 2 === 0 ? 8 : -8,
            pan: stereoPan,
            filterFreq: 1050,
            peakFilterFreq: 3600,
            endFilterFreq: 1350,
            q: 1.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Urgent Frosty Strings + Crystalline Synth-Orchestra Chase Lead!
    const melMidi = ARCTIC_MELODY_AVALANCHE[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = ARCTIC_MELODY_AVALANCHE[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.72 : stepDur * 0.88;
      // Bowed urgent frosty strings (stereo detuned sawtooth ensemble)
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.096,
          attack: 0.007,
          detune: 7,
          pan: -0.18,
          filterFreq: 1120,
          peakFilterFreq: 4200,
          endFilterFreq: 1550,
          q: 1.4,
          vibratoHz: 6.0,
          vibratoDepth: 4.5,
          vibratoDelay: 0.05,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: hz,
          duration: noteLen * 0.96,
          type: 'sawtooth',
          gain: 0.068,
          attack: 0.008,
          detune: -7,
          pan: 0.18,
          filterFreq: 1350,
          peakFilterFreq: 3200,
          endFilterFreq: 1200,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Sparkling crystal glockenspiel double cutting right through the blizzard!
      this.playTone(
        {
          freq: Math.min(5800, hz * 2),
          duration: noteLen * 0.62,
          type: 'sine',
          gain: 0.036,
          attack: 0.002,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Driving lower-octave cello/synth-brass body
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.85,
          type: 'square',
          gain: 0.048,
          attack: 0.006,
          filterFreq: 1250,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }

    // 5. Avalanche Percussion & Ice-Shatter Hi-Hats!
    if (inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6) {
      this.playTone(
        {
          freq: inBar === 0 ? 138 : 118,
          endFreq: 38,
          duration: 0.125,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.21 : 0.16,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Glacier-crack crash on Bar 1 & Bar 5 peaks
    if (step === 0 || step === 32) {
      this.playNoise(
        {
          duration: 0.3,
          gain: 0.084,
          attack: 0.003,
          filterFreq: 6400,
          endFilterFreq: 2800,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Frosty punch snare on 2 & 6
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.098,
          gain: 0.108,
          attack: 0.002,
          filterFreq: 3100,
          endFilterFreq: 1050,
          filterType: 'bandpass',
          q: 1.25,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Razor-crisp 16th-note ice-shatter hi-hats (metallic crystal shimmer!)
    this.playNoise(
      {
        duration: inBar === 3 || inBar === 7 ? 0.052 : 0.018,
        gain: inBar === 3 || inBar === 7 ? 0.048 : 0.034,
        attack: 0.002,
        pan: -0.44,
        filterFreq: 8600,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playNoise(
      {
        duration: 0.016,
        gain: 0.028,
        attack: 0.002,
        pan: 0.44,
        filterFreq: 9400,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Dramatic ice-shatter snare roll fills at bars 4 & 8!
    if (step === 29 || step === 30 || step === 31 || step === 61 || step === 62 || step === 63) {
      const fillIdx = step >= 61 ? step - 61 : step - 29;
      this.playNoise(
        {
          duration: 0.042,
          gain: 0.082 + fillIdx * 0.015,
          attack: 0.002,
          filterFreq: 3200 + fillIdx * 420,
          filterType: 'bandpass',
          q: 1.4,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
      this.playTone(
        {
          freq: 2960 + fillIdx * 480,
          endFreq: 1975,
          duration: 0.036,
          type: 'sine',
          gain: 0.032,
          attack: 0.002,
          pan: fillIdx % 2 === 0 ? -0.35 : 0.35,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
    }
  }

  // --- DAY 12: BLACKHOLE ("Cosmic Event-Horizon Singularity") ---
  // Interstellar Cosmic Pipe-Organ & Deep-Space Pulse (Dm, 100/114 BPM) -> Apocalyptic Final-Boss Singularity Climax (156 BPM)!
  private scheduleBlackholeStep(ctx: AudioContext, step: number, time: number, stepDur: number): void {
    const intensity = this.bgmIntensity;
    const halfBar = Math.floor(step / 4) % 16;
    const inHalfBar = step % 4;
    const inBar = step % 8;
    const barIdx = Math.floor(step / 8) % 8;

    if (intensity < 2) {
      // =====================================================================
      // PREP / IDLE (100 / 114 BPM): Haunting Interstellar Cosmic Pipe-Organ & Deep-Space Pulse (D-Minor)
      // =====================================================================
      const chord = BLACKHOLE_CHORDS_HORIZON[halfBar];
      const bassRoot = BLACKHOLE_HORIZON_BASS_ROOTS[halfBar];
      const bassHz = midiToHz(bassRoot);

      // 1. Colossal Hans-Zimmer-Style Cathedral Pipe-Organ Chords (16'/8'/4'/2' ranks!)
      const isOrganTrigger = inBar === 0 || (inBar === 4 && barIdx !== 1);
      if (isOrganTrigger) {
        const organDur = inBar === 0 && barIdx === 1 ? stepDur * 7.6 : stepDur * 3.95;
        const organAttack = Math.min(0.24, stepDur * 0.52);
        const organHold = organDur * 0.42;
        // 16' Abyssal Cathedral Pedal Sub-Pipe
        this.playTone(
          {
            freq: bassHz,
            duration: organDur,
            type: 'sine',
            gain: 0.17,
            attack: organAttack * 0.7,
            hold: organHold,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // 8' Principal Low Organ Pipe
        this.playTone(
          {
            freq: bassHz,
            duration: organDur * 0.98,
            type: 'sawtooth',
            gain: 0.088,
            attack: organAttack,
            hold: organHold,
            filterFreq: 620,
            endFilterFreq: 420,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Colossal 4-voice cathedral chord ranks (8' + 4' + eerie harmonic shimmer)
        for (let idx = 0; idx < chord.length; idx++) {
          const noteHz = midiToHz(chord[idx] + 12);
          const stereoPan = idx % 2 === 0 ? -0.45 : 0.45;
          // Rich pipe-organ principal rank
          this.playTone(
            {
              freq: noteHz,
              duration: organDur,
              type: 'sawtooth',
              gain: idx === 0 ? 0.04 : 0.03,
              attack: organAttack,
              hold: organHold,
              detune: idx % 2 === 0 ? 5 : -5,
              pan: stereoPan,
              filterFreq: 1080,
              peakFilterFreq: intensity === 1 ? 1850 : 1420,
              endFilterFreq: 760,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Hollow wooden flute-pipe octave reinforcement
          this.playTone(
            {
              freq: noteHz,
              duration: organDur * 0.96,
              type: 'triangle',
              gain: idx === 0 ? 0.042 : 0.032,
              attack: organAttack * 0.9,
              hold: organHold,
              pan: -stereoPan,
              filterFreq: 1750,
              dest: 'bgm',
            },
            ctx,
            time
          );
          // Eerie cosmic upper-octave shimmer on top chord tone
          if (idx === chord.length - 1) {
            this.playTone(
              {
                freq: noteHz * 2,
                duration: organDur * 0.88,
                type: 'sine',
                gain: 0.02,
                attack: organAttack * 1.4,
                vibratoHz: 3.8,
                vibratoDepth: 5.5,
                dest: 'bgm',
              },
              ctx,
              time
            );
          }
        }
      }

      // 2. Hypnotic Interstellar Rotating Organ / Celesta Arpeggio
      const arpIdx = BLACKHOLE_ORGAN_ARP[inHalfBar];
      const arpHz = midiToHz(chord[arpIdx] + 12);
      const arpPan = inHalfBar % 2 === 0 ? -0.34 : 0.34;
      this.playTone(
        {
          freq: arpHz,
          duration: stepDur * (intensity === 1 ? 0.92 : 1.18),
          type: 'triangle',
          gain: intensity === 1 ? 0.08 : 0.072,
          attack: 0.005,
          pan: arpPan,
          filterFreq: 2400,
          endFilterFreq: 960,
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playTone(
        {
          freq: arpHz * 2,
          duration: stepDur * 0.65,
          type: 'sine',
          gain: 0.024,
          attack: 0.004,
          pan: -arpPan,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Intensity 1: Swirling 16th-note deep-space starlight echo
      if (intensity === 1) {
        const echoHz = midiToHz(chord[(arpIdx + 1) % 4] + 24);
        this.playTone(
          {
            freq: echoHz,
            duration: stepDur * 0.5,
            type: 'sine',
            gain: 0.028,
            attack: 0.003,
            pan: -arpPan * 1.2,
            dest: 'bgm',
          },
          ctx,
          time + stepDur * 0.5
        );
      }

      // 3. Haunting Interstellar Melody Lead (cathedral horn-organ + eerie cosmic harmonic halo!)
      const melMidi = BLACKHOLE_MELODY_HORIZON[step];
      if (melMidi > 0) {
        const hz = midiToHz(melMidi);
        const nextStep = BLACKHOLE_MELODY_HORIZON[(step + 1) % 64];
        const noteLen = nextStep === 0 ? stepDur * 2.25 : stepDur * 1.05;
        this.playTone(
          {
            freq: hz,
            duration: noteLen,
            type: 'sawtooth',
            gain: intensity === 1 ? 0.086 : 0.074,
            attack: 0.032,
            hold: noteLen * 0.32,
            detune: 4,
            pan: -0.12,
            filterFreq: 520,
            peakFilterFreq: intensity === 1 ? 2200 : 1650,
            endFilterFreq: 740,
            q: 1.4,
            vibratoHz: 4.4,
            vibratoDepth: 3.8,
            vibratoDelay: 0.1,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: hz,
            duration: noteLen * 1.05,
            type: 'triangle',
            gain: intensity === 1 ? 0.095 : 0.088,
            attack: 0.022,
            detune: -4,
            pan: 0.12,
            filterFreq: 1900,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Eerie glass-harmonic fifth/octave cosmic shimmer on held notes
        if (nextStep === 0) {
          this.playTone(
            {
              freq: hz * 2,
              duration: noteLen * 0.78,
              type: 'sine',
              gain: 0.026,
              attack: 0.018,
              vibratoHz: 5.0,
              vibratoDepth: 5.2,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }

      // 4. Ticking Relativity Clockwork Pulse (Miller's Planet metronomic escapement!) + Deep-Space Sub Pulse
      const isClockTick = intensity === 0 ? inBar % 2 === 0 : true;
      if (isClockTick) {
        const isAccentTick = inBar === 0 || inBar === 4;
        const tickPan = inBar % 4 < 2 ? -0.32 : 0.32;
        this.playNoise(
          {
            duration: 0.012,
            gain: isAccentTick ? 0.068 : 0.044,
            attack: 0.002,
            pan: tickPan,
            filterFreq: isAccentTick ? 4200 : 5400,
            endFilterFreq: 1800,
            filterType: 'bandpass',
            q: 3.4,
            dest: 'bgm',
          },
          ctx,
          time
        );
        this.playTone(
          {
            freq: isAccentTick ? 1760 : 2349.32,
            endFreq: isAccentTick ? 1100 : 1480,
            duration: 0.016,
            type: 'triangle',
            gain: isAccentTick ? 0.048 : 0.028,
            attack: 0.002,
            pan: tickPan,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }

      // Deep-space gravity pulse percussion
      if (intensity === 0) {
        if (step === 0 || step === 32) {
          this.playTone(
            {
              freq: 92,
              endFreq: 32,
              duration: 0.32,
              type: 'sine',
              gain: 0.18,
              attack: 0.006,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      } else {
        // Deep relativity sub-kick on 0 & 4
        if (inBar === 0 || inBar === 4) {
          this.playTone(
            {
              freq: 112,
              endFreq: 34,
              duration: 0.18,
              type: 'sine',
              gain: 0.19,
              attack: 0.004,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
        // Cavernous cosmic rim/snare pulse on 2 & 6
        if (inBar === 2 || inBar === 6) {
          this.playNoise(
            {
              duration: 0.088,
              gain: 0.074,
              attack: 0.003,
              filterFreq: 2150,
              endFilterFreq: 840,
              filterType: 'bandpass',
              q: 1.5,
              dest: 'bgm',
            },
            ctx,
            time
          );
        }
      }
      return;
    }

    // =========================================================================
    // INTENSE / BATTLE (156 BPM): APOCALYPTIC FINAL-BOSS SINGULARITY CLIMAX! (D-Minor)
    // =========================================================================
    const chord = BLACKHOLE_CHORDS_SINGULARITY[halfBar];
    const rootMidi = BLACKHOLE_SINGULARITY_BASS_ROOTS[halfBar];
    const bassHz = midiToHz(rootMidi);

    // 1. Massive Sub-Octave Gravity Bass Drops + Colossal Pipe-Organ Pedal Foundation!
    if (inHalfBar === 0) {
      const organDur = stepDur * 3.88;
      const organHold = stepDur * 2.5;
      // Massive sub-octave gravity bass drop on Bar starts (0, 8, 16...)
      if (inBar === 0) {
        this.playTone(
          {
            freq: bassHz * 2,
            endFreq: Math.max(26, bassHz * 0.5),
            duration: stepDur * 2.6,
            type: 'sine',
            gain: 0.215,
            attack: 0.005,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
      // 16' Pedal Singularity Organ Sub-Sine
      this.playTone(
        {
          freq: bassHz,
          duration: organDur,
          type: 'sine',
          gain: 0.165,
          attack: 0.012,
          hold: organHold,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // 8' Apocalyptic Cathedral Organ + Low Brass Growl
      this.playTone(
        {
          freq: bassHz,
          duration: organDur,
          type: 'sawtooth',
          gain: 0.118,
          attack: 0.012,
          hold: organHold,
          filterFreq: 860,
          peakFilterFreq: 1320,
          endFilterFreq: 480,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // 4' Pipe-Organ Principal Rank
      this.playTone(
        {
          freq: bassHz * 2,
          duration: organDur * 0.94,
          type: 'sawtooth',
          gain: 0.056,
          attack: 0.016,
          hold: organHold * 0.85,
          detune: 6,
          pan: -0.26,
          filterFreq: 1620,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Relentless 8th-note orchestral-electronic boss bassline
    const pulseMidi = inBar % 2 === 0 ? rootMidi : inBar === 7 ? rootMidi + 7 : rootMidi + 12;
    this.playTone(
      {
        freq: midiToHz(pulseMidi),
        duration: stepDur * 0.72,
        type: 'sawtooth',
        gain: inBar % 2 === 0 ? 0.125 : 0.09,
        attack: 0.004,
        filterFreq: 1020,
        endFilterFreq: 280,
        q: 1.7,
        dest: 'bgm',
      },
      ctx,
      time
    );

    // 2. Rapid 16th-Note Starfield Arps! (blistering stereo cosmic synth arpeggios!)
    const starOctA = inHalfBar === 3 ? 24 : 12;
    const starA = midiToHz(chord[BLACKHOLE_STARFIELD_ARP_A[inHalfBar]] + starOctA);
    const starB = midiToHz(chord[BLACKHOLE_STARFIELD_ARP_B[inHalfBar]] + 24);
    this.playTone(
      {
        freq: starA,
        duration: stepDur * 0.44,
        type: 'sawtooth',
        gain: 0.054,
        attack: 0.002,
        pan: -0.48,
        filterFreq: 3800,
        endFilterFreq: 1350,
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playTone(
      {
        freq: Math.min(6800, starB),
        duration: stepDur * 0.42,
        type: 'triangle',
        gain: 0.052,
        attack: 0.002,
        pan: 0.48,
        filterFreq: 4600,
        endFilterFreq: 1600,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Sparkling high starlight sine glint on the 16th-note rebound
    this.playTone(
      {
        freq: Math.min(7200, starB * 2),
        duration: stepDur * 0.28,
        type: 'sine',
        gain: 0.02,
        attack: 0.002,
        pan: -0.36,
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );

    // 3. Colossal Epic Choir-Synth & Brass Power Chords on Bar Accents (0 & 4)
    if (inBar === 0 || inBar === 4) {
      for (let idx = 0; idx < chord.length; idx++) {
        const stereoPan = idx === 0 ? 0 : idx === 1 ? -0.44 : 0.44;
        const noteHz = midiToHz(chord[idx] + 12);
        // Monumental symphonic brass stab
        this.playTone(
          {
            freq: noteHz,
            duration: stepDur * (inBar === 0 ? 1.95 : 1.45),
            type: 'sawtooth',
            gain: 0.045,
            attack: 0.01,
            detune: idx % 2 === 0 ? 7 : -7,
            pan: stereoPan,
            filterFreq: 820,
            peakFilterFreq: 3650,
            endFilterFreq: 1180,
            q: 1.5,
            dest: 'bgm',
          },
          ctx,
          time
        );
        // Dramatic vocal-formant epic choir-synth swell
        this.playTone(
          {
            freq: noteHz,
            duration: stepDur * 2.1,
            type: 'sawtooth',
            gain: 0.032,
            attack: 0.028,
            detune: idx % 2 === 0 ? -6 : 6,
            pan: -stereoPan,
            filterFreq: 960,
            peakFilterFreq: 1640,
            endFilterFreq: 820,
            filterType: 'bandpass',
            q: 2.2,
            vibratoHz: 5.2,
            vibratoDepth: 4.0,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 4. Soaring Heroic Brass & Choir-Synth Final-Boss Lead!
    const melMidi = BLACKHOLE_MELODY_SINGULARITY[step];
    if (melMidi > 0) {
      const hz = midiToHz(melMidi);
      const nextStep = BLACKHOLE_MELODY_SINGULARITY[(step + 1) % 64];
      const noteLen = nextStep === 0 ? stepDur * 1.76 : stepDur * 0.9;
      // Blazing heroic lead trumpet & French horn unison
      this.playTone(
        {
          freq: hz,
          duration: noteLen,
          type: 'sawtooth',
          gain: 0.104,
          attack: 0.006,
          detune: 6,
          pan: -0.15,
          filterFreq: 960,
          peakFilterFreq: 4200,
          endFilterFreq: 1450,
          q: 1.5,
          vibratoHz: 5.9,
          vibratoDepth: 5.0,
          vibratoDelay: 0.05,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Soaring choir-synth unison double
      this.playTone(
        {
          freq: hz,
          duration: noteLen * 0.98,
          type: 'sawtooth',
          gain: 0.072,
          attack: 0.012,
          detune: -6,
          pan: 0.15,
          filterFreq: 1180,
          peakFilterFreq: 2150,
          endFilterFreq: 980,
          filterType: 'bandpass',
          q: 1.8,
          vibratoHz: 5.6,
          vibratoDepth: 4.6,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Monumental lower-octave trombone/tuba bass power
      this.playTone(
        {
          freq: hz * 0.5,
          duration: noteLen * 0.88,
          type: 'square',
          gain: 0.058,
          attack: 0.006,
          filterFreq: 1420,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Radiant upper-octave cosmic choir crown on held climactic peaks
      if (nextStep === 0) {
        this.playTone(
          {
            freq: Math.min(5200, hz * 2),
            duration: noteLen * 0.74,
            type: 'sine',
            gain: 0.032,
            attack: 0.012,
            vibratoHz: 6.4,
            vibratoDepth: 5.0,
            dest: 'bgm',
          },
          ctx,
          time
        );
      }
    }

    // 5. Dramatic Timpani / Snare Finale Percussion & Apocalyptic Gravity Crashes!
    if (inBar === 0 || inBar === 3 || inBar === 4 || inBar === 6) {
      // Tuned booming war-timpani
      this.playTone(
        {
          freq: midiToHz(rootMidi + 12),
          endFreq: midiToHz(rootMidi) * 0.88,
          duration: inBar === 0 ? 0.28 : 0.19,
          type: 'triangle',
          gain: inBar === 0 || inBar === 4 ? 0.175 : 0.13,
          attack: 0.003,
          filterFreq: 480,
          dest: 'bgm',
        },
        ctx,
        time
      );
      // Apocalyptic sub-kick slam
      this.playTone(
        {
          freq: inBar === 0 ? 148 : 124,
          endFreq: 34,
          duration: 0.13,
          type: 'sine',
          gain: inBar === 0 || inBar === 4 ? 0.22 : 0.17,
          attack: 0.003,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Monumental singularity cymbal crash & deep-space gravity boom on Bar 1 & Bar 5 peaks!
    if (step === 0 || step === 32) {
      this.playNoise(
        {
          duration: 0.36,
          gain: 0.092,
          attack: 0.004,
          filterFreq: 5800,
          endFilterFreq: 2800,
          filterType: 'highpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
      this.playNoise(
        {
          duration: 0.32,
          gain: 0.096,
          attack: 0.005,
          filterFreq: 460,
          endFilterFreq: 85,
          filterType: 'lowpass',
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Cracking final-boss symphonic war-snare on 2 & 6
    if (inBar === 2 || inBar === 6) {
      this.playNoise(
        {
          duration: 0.112,
          gain: 0.118,
          attack: 0.002,
          filterFreq: 2750,
          endFilterFreq: 880,
          filterType: 'bandpass',
          q: 1.15,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
    // Driving 16th-note cosmic hi-hat / starfield percussion pulse
    this.playNoise(
      {
        duration: inBar === 3 || inBar === 7 ? 0.054 : 0.018,
        gain: inBar === 3 || inBar === 7 ? 0.044 : 0.032,
        attack: 0.002,
        pan: -0.42,
        filterFreq: 8000,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time
    );
    this.playNoise(
      {
        duration: 0.015,
        gain: 0.026,
        attack: 0.002,
        pan: 0.42,
        filterFreq: 8800,
        filterType: 'highpass',
        dest: 'bgm',
      },
      ctx,
      time + stepDur * 0.5
    );
    // Colossal dramatic timpani + snare finale crescendo roll at bars 4 & 8!
    if (step >= 28 && step <= 31 || step >= 60 && step <= 63) {
      const fillIdx = step >= 60 ? step - 60 : step - 28; // 0, 1, 2, 3
      this.playNoise(
        {
          duration: 0.044,
          gain: 0.08 + fillIdx * 0.014,
          attack: 0.002,
          filterFreq: 2450 + fillIdx * 260,
          filterType: 'bandpass',
          q: 1.3,
          dest: 'bgm',
        },
        ctx,
        time + stepDur * 0.5
      );
      const finaleTimp = fillIdx === 0 ? 98 : fillIdx === 1 ? 110 : fillIdx === 2 ? 131 : 147;
      this.playTone(
        {
          freq: finaleTimp,
          endFreq: finaleTimp * 0.62,
          duration: 0.14,
          type: 'triangle',
          gain: 0.145 + fillIdx * 0.01,
          attack: 0.003,
          filterFreq: 540,
          dest: 'bgm',
        },
        ctx,
        time
      );
    }
  }

  // =========================================================================
  // Four Outcome Jingles (saint | spin | unhinged | defeat)
  // =========================================================================

  public playEndingJingle(kind: EndingJingleKind): void {
    if (!this.canTrigger('endingJingle', 320)) return;

    if (kind === 'saint') {
      // Shimmering ascending celestial harp glissando + warm major-9th choir pad!
      this.duckBgm(0.2, 1.5, 0.8);
      const harpNotes = [
        293.66, // D4
        329.63, // E4
        369.99, // F#4
        440.0,  // A4
        493.88, // B4
        554.37, // C#5
        587.33, // D5
        659.25, // E5
        739.99, // F#5
        880.0,  // A5
        1108.73, // C#6
        1174.66, // D6
      ];
      harpNotes.forEach((n, idx) => {
        const t = idx * 0.042;
        const isTop = idx >= harpNotes.length - 2;
        this.playTone({
          freq: n,
          endFreq: n * 1.002,
          duration: isTop ? 0.85 : 0.45,
          type: 'triangle',
          gain: isTop ? 0.11 : 0.088,
          attack: 0.005,
          delay: t,
          filterFreq: 3800,
        });
        this.playTone({
          freq: n * 2,
          duration: isTop ? 0.65 : 0.25,
          type: 'sine',
          gain: isTop ? 0.045 : 0.025,
          attack: 0.006,
          delay: t + 0.005,
        });
      });

      // Warm Dmaj9 celestial choir pad (D3, A3, F#4, C#5, E5)
      const choirNotes: readonly [number, number][] = [
        [146.83, 0.085], // D3 warm root
        [220.0, 0.07],   // A3 fifth
        [369.99, 0.075], // F#4 major 3rd
        [554.37, 0.068], // C#5 major 7th
        [659.25, 0.064], // E5 glowing 9th
      ];
      for (const [freq, g] of choirNotes) {
        this.playTone({
          freq,
          duration: 1.55,
          type: 'sawtooth',
          gain: g,
          attack: 0.26,
          hold: 0.48,
          delay: 0.2,
          detune: 5,
          filterFreq: 720,
          peakFilterFreq: 1380,
          endFilterFreq: 680,
          filterType: 'lowpass',
          q: 1.4,
          vibratoHz: 4.5,
          vibratoDepth: 3.5,
          vibratoDelay: 0.25,
        });
        this.playTone({
          freq,
          duration: 1.55,
          type: 'sine',
          gain: g * 0.72,
          attack: 0.24,
          hold: 0.48,
          delay: 0.2,
          detune: -5,
        });
      }
      // Halo sparkle high chime
      this.playTone({ freq: 1479.98, duration: 0.9, type: 'sine', gain: 0.042, attack: 0.05, delay: 0.56 });
      this.playTone({ freq: 2349.32, duration: 0.8, type: 'sine', gain: 0.032, attack: 0.06, delay: 0.64 });
      return;
    }

    if (kind === 'spin') {
      // Smug jazzy brass sting + crisp cash-register Ka-Ching! ring!
      this.duckBgm(0.22, 1.2, 0.7);
      // Cheeky swagger pickup riff: G3 -> Bb3 -> B3 -> C4
      const pickup: readonly [number, number, number][] = [
        [196.0, 0.0, 0.11],
        [233.08, 0.105, 0.11],
        [246.94, 0.21, 0.11],
      ];
      for (const [f, d, dur] of pickup) {
        this.playTromboneNote(f, f * 1.006, dur, d, { gain: 0.11 });
      }
      // Fat smug jazzy C13 brass chord stab (C4, E4, Bb4, D5, A5)
      const jazzChord = [261.63, 329.63, 466.16, 587.33, 880.0];
      jazzChord.forEach((f, idx) => {
        this.playTone({
          freq: f,
          endFreq: f * 1.004,
          duration: 0.52,
          type: 'sawtooth',
          gain: idx === 0 ? 0.11 : 0.072,
          attack: 0.016,
          hold: 0.18,
          delay: 0.32,
          detune: idx % 2 === 0 ? 5 : -5,
          filterFreq: 560,
          peakFilterFreq: 2700,
          endFilterFreq: 1100,
          vibratoHz: 5.5,
          vibratoDepth: 4,
          vibratoDelay: 0.16,
        });
      });
      // Punchy jazz snare rim + upright bass drop under stab
      this.playTone({ freq: 130.81, endFreq: 65.4, duration: 0.36, type: 'triangle', gain: 0.19, attack: 0.005, delay: 0.32 });
      this.playNoise({ duration: 0.06, gain: 0.1, filterFreq: 3000, filterType: 'bandpass', q: 1.8, delay: 0.32 });

      // Crisp Cash Register "Ka-Ching!" crowning the smug spin!
      this.playCashRegister(0.56, 1.05);
      return;
    }

    if (kind === 'unhinged') {
      // Slightly detuned frantic 4 AM music-box/synth chime + manic double-beep!
      this.duckBgm(0.22, 1.3, 0.7);
      const boxNotes: readonly [number, number, number][] = [
        // [freq, delay, cents detune] — manic, slightly warped 4 AM music-box rush
        [523.25, 0.0, -18],
        [622.25, 0.095, 24],
        [987.77, 0.18, -28],
        [739.99, 0.255, 31],
        [783.99, 0.32, -22],
        [1046.5, 0.38, 26],
        [1108.73, 0.435, -34],
        [1479.98, 0.485, 36],
      ];
      for (const [f, d, det] of boxNotes) {
        // Metallic slightly-warped music-box tine
        this.playTone({
          freq: f,
          endFreq: f * 0.992,
          duration: 0.26,
          type: 'triangle',
          gain: 0.105,
          attack: 0.003,
          delay: d,
          detune: det,
          filterFreq: 3800,
        });
        this.playTone({
          freq: f * 2.01,
          duration: 0.14,
          type: 'sine',
          gain: 0.048,
          attack: 0.002,
          delay: d,
          detune: -det * 0.6,
        });
      }
      // Subtle 4 AM CRT static glitch breath
      this.playNoise({
        duration: 0.14,
        gain: 0.055,
        filterFreq: 2600,
        endFilterFreq: 900,
        filterType: 'bandpass',
        q: 2.2,
        delay: 0.54,
      });
      // Manic double-beep! (unhinged 4 AM microwave / server alert: beep-BEEP!)
      this.playTone({
        freq: 1760,
        duration: 0.095,
        type: 'square',
        gain: 0.11,
        attack: 0.003,
        hold: 0.06,
        delay: 0.64,
        filterFreq: 3200,
      });
      this.playTone({
        freq: 2349.32,
        endFreq: 2390,
        duration: 0.15,
        type: 'square',
        gain: 0.125,
        attack: 0.003,
        hold: 0.09,
        delay: 0.78,
        filterFreq: 3600,
      });
      return;
    }

    // kind === 'defeat': Classic unmistakable Sad Trombone (Wah-Wah-Waaah...)
    // 4 descending brassy notes: D4 -> C#4 -> C4 -> B3 (with slide-down pitch bend & slow vibrato!)
    this.duckBgm(0.2, 1.65, 0.8);
    this.playTromboneNote(293.66, 290.5, 0.3, 0.0, { gain: 0.155 });   // D4  ("Wah")
    this.playTromboneNote(277.18, 274.2, 0.3, 0.34, { gain: 0.155 });  // C#4 ("Wah")
    this.playTromboneNote(261.63, 258.8, 0.3, 0.68, { gain: 0.155 });  // C4  ("Wah")
    this.playTromboneNote(246.94, 217.5, 0.92, 1.02, {                 // B3 -> droop ("Waaaaah...")
      glideDelay: 0.16,
      vibratoHz: 5.2,
      vibratoDepth: 6.5,
      vibratoDelay: 0.2,
      gain: 0.17,
    });
    // Soft sad tuba/timpani period at the bottom of the slide
    this.playTone({
      freq: 123.47,
      endFreq: 108.5,
      glideDelay: 0.16,
      duration: 0.86,
      type: 'triangle',
      gain: 0.12,
      attack: 0.04,
      hold: 0.3,
      delay: 1.02,
      filterFreq: 420,
    });
  }

  // =========================================================================
  // Cartoon Character Gibberish Voices (Animalese / Undertale-style, throttled)
  // =========================================================================

  public playVoice(speaker: VoiceSpeaker): void {
    if (this._muted) return;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const prevGlobal = this.lastTriggered.get('voice:__any__') ?? -Infinity;
    const prevSpeaker = this.lastTriggered.get(`voice:${speaker}`) ?? -Infinity;
    if (nowMs - prevGlobal < 160 || nowMs - prevSpeaker < 320) return;
    this.lastTriggered.set('voice:__any__', nowMs);
    this.lastTriggered.set(`voice:${speaker}`, nowMs);

    const j = this.jitter(0.05);

    switch (speaker) {
      case 'theo_rage': {
        // Rapid-fire 5-syllable high-pitched cartoon ranting chirps with angry squeaky crack on syllable 4!
        const syllables: readonly [number, number, number, boolean][] = [
          [520, 660, 0.0, false],
          [640, 490, 0.062, false],
          [580, 740, 0.124, false],
          [1120, 1480, 0.186, true], // Syllable 4: angry squeaky voice-crack!
          [610, 440, 0.262, false],
        ];
        for (const [f1, f2, d, isCrack] of syllables) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: isCrack ? 0.068 : 0.054,
            type: isCrack ? 'square' : 'sawtooth',
            gain: isCrack ? 0.105 : 0.09,
            attack: 0.004,
            delay: d,
            filterFreq: isCrack ? 2400 : 1550,
            filterType: 'bandpass',
            q: isCrack ? 4.2 : 2.6,
          });
        }
        break;
      }

      case 'theo_vip': {
        // Smooth sycophantic low-mid warm hum + polite hotel desk bell "ding!"
        this.playTone({
          freq: 196 * j,
          endFreq: 248 * j,
          duration: 0.14,
          type: 'triangle',
          gain: 0.11,
          attack: 0.025,
          hold: 0.04,
          filterFreq: 850,
          vibratoHz: 5.5,
          vibratoDepth: 4,
        });
        this.playTone({
          freq: 248 * j,
          endFreq: 224 * j,
          duration: 0.13,
          type: 'sine',
          gain: 0.1,
          attack: 0.02,
          delay: 0.11,
        });
        // Polite golden hotel desk bell "ding!"
        const dingDelay = 0.2;
        this.playTone({ freq: 1567.98, duration: 0.25, type: 'sine', gain: 0.12, attack: 0.002, delay: dingDelay });
        this.playTone({ freq: 3840, duration: 0.16, type: 'sine', gain: 0.042, attack: 0.002, delay: dingDelay });
        this.playTone({ freq: 4698.6, duration: 0.11, type: 'sine', gain: 0.028, attack: 0.002, delay: dingDelay });
        break;
      }

      case 'dev': {
        // Earnest polite 3-note mid-range chatter (~280ms)
        const chatter: readonly [number, number, number][] = [
          [305, 345, 0.0],
          [365, 390, 0.085],
          [340, 315, 0.17],
        ];
        for (const [f1, f2, d] of chatter) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: 0.072,
            type: 'triangle',
            gain: 0.11,
            attack: 0.008,
            delay: d,
            filterFreq: 1180,
            filterType: 'bandpass',
            q: 2.0,
          });
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: 0.068,
            type: 'sine',
            gain: 0.06,
            attack: 0.008,
            delay: d,
          });
        }
        break;
      }

      case 'blogger': {
        // Rapid mechanical keyboard clacks + viral notification chime! (~400ms)
        const clacks = [0.0, 0.042, 0.08, 0.122, 0.165];
        clacks.forEach((d, idx) => {
          const kPitch = 1 + ((idx % 3) - 1) * 0.08;
          this.playNoise({
            duration: 0.015,
            gain: 0.13,
            attack: 0.002,
            filterFreq: 3600 * kPitch,
            filterType: 'bandpass',
            q: 2.2,
            delay: d,
          });
          this.playTone({
            freq: 420 * kPitch,
            endFreq: 160,
            duration: 0.02,
            type: 'triangle',
            gain: 0.075,
            attack: 0.002,
            delay: d,
          });
        });
        // Crisp viral social-media notification two-tone ping!
        this.playTone({ freq: 880, duration: 0.085, type: 'sine', gain: 0.11, attack: 0.003, delay: 0.22 });
        this.playTone({ freq: 1318.51, duration: 0.18, type: 'sine', gain: 0.12, attack: 0.003, delay: 0.285 });
        this.playTone({ freq: 2637.02, duration: 0.11, type: 'triangle', gain: 0.036, attack: 0.003, delay: 0.285 });
        break;
      }

      case 'sniffer': {
        // Retro modem / oscilloscope data chirp sweep (~340ms)
        const modemSteps: readonly [number, number, number][] = [
          [1180, 2360, 0.0],
          [2420, 1480, 0.055],
          [960, 2880, 0.11],
          [2140, 1320, 0.175],
          [1640, 3120, 0.235],
        ];
        for (const [f1, f2, d] of modemSteps) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: 0.052,
            type: 'square',
            gain: 0.068,
            attack: 0.003,
            delay: d,
            filterFreq: 2200,
            filterType: 'bandpass',
            q: 3.2,
          });
        }
        // Oscilloscope carrier chirp tail
        this.playTone({
          freq: 780,
          endFreq: 2650,
          duration: 0.11,
          type: 'sine',
          gain: 0.07,
          attack: 0.005,
          delay: 0.22,
        });
        break;
      }

      case 'gdpr': {
        // Heavy authoritative wooden courtroom gavel THUD-THUD! (~360ms)
        const strikes = [0.0, 0.165];
        for (const d of strikes) {
          // Deep hardwood bench body thud
          this.playTone({
            freq: 162 * j,
            endFreq: 56 * j,
            duration: 0.11,
            type: 'sine',
            gain: 0.24,
            attack: 0.002,
            delay: d,
          });
          // Resonant hardwood gavel knock formant
          this.playTone({
            freq: 780 * j,
            endFreq: 420 * j,
            duration: 0.045,
            type: 'triangle',
            gain: 0.14,
            attack: 0.002,
            delay: d,
            filterFreq: 920,
            filterType: 'bandpass',
            q: 3.2,
          });
          this.playNoise({
            duration: 0.036,
            gain: 0.17,
            attack: 0.002,
            filterFreq: 1650 * j,
            endFilterFreq: 640,
            filterType: 'bandpass',
            q: 2.6,
            delay: d,
          });
        }
        break;
      }

      case 'vip': {
        // Swanky jazz chord sparkle (~360ms)
        const notes = [329.63, 415.3, 493.88, 622.25, 739.99, 1108.73]; // Emaj13 lush gliss
        notes.forEach((n, idx) => {
          const d = idx * 0.032;
          this.playTone({
            freq: n,
            endFreq: n * 1.003,
            duration: 0.24,
            type: idx % 2 === 0 ? 'triangle' : 'sine',
            gain: 0.075,
            attack: 0.005,
            delay: d,
            filterFreq: 3200,
          });
        });
        this.playTone({ freq: 2217.46, duration: 0.18, type: 'sine', gain: 0.042, attack: 0.004, delay: 0.17 });
        break;
      }

      case 'streamer': {
        // Fast hyped YouTuber / livestreamer cadence ("YO CHAT! SMASH THAT LIKE!") + sub-alert ding! (~370ms)
        const hypeSyllables: readonly [number, number, number, boolean][] = [
          [430, 620, 0.0, false],
          [560, 740, 0.048, false],
          [490, 680, 0.094, false],
          [640, 860, 0.138, false],
          [780, 1180, 0.184, true], // Hyped upward "YO CHAT!!" peak
          [690, 520, 0.244, false],
        ];
        for (const [f1, f2, d, isHypePeak] of hypeSyllables) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: isHypePeak ? 0.056 : 0.044,
            type: isHypePeak ? 'square' : 'sawtooth',
            gain: isHypePeak ? 0.1 : 0.088,
            attack: 0.003,
            delay: d,
            filterFreq: isHypePeak ? 2350 : 1850,
            filterType: 'bandpass',
            q: isHypePeak ? 3.4 : 2.5,
          });
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: 0.042,
            type: 'triangle',
            gain: 0.052,
            attack: 0.003,
            delay: d,
          });
        }
        // Bright livestream donation / subscribe notification ding
        this.playTone({ freq: 1318.51, duration: 0.075, type: 'sine', gain: 0.085, attack: 0.002, delay: 0.29 });
        this.playTone({ freq: 1975.53, duration: 0.14, type: 'sine', gain: 0.095, attack: 0.002, delay: 0.34 });
        break;
      }

      case 'judge': {
        // Deep booming courtroom magistrate cadence ("ORDER IN THIS COURT!") with marble hall resonance (~440ms)
        const judgeSyllables: readonly [number, number, number, number][] = [
          [136, 168, 0.0, 0.095],
          [162, 132, 0.098, 0.082],
          [148, 182, 0.182, 0.088],
          [166, 108, 0.275, 0.145],
        ];
        for (const [f1, f2, d, dur] of judgeSyllables) {
          // Deep resonant baritone reed voice
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'sawtooth',
            gain: 0.12,
            attack: 0.008,
            hold: dur * 0.28,
            delay: d,
            filterFreq: 560,
            peakFilterFreq: 820,
            endFilterFreq: 420,
            filterType: 'bandpass',
            q: 2.1,
          });
          // Chesty bass authority fundamental
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'sine',
            gain: 0.135,
            attack: 0.006,
            delay: d,
          });
          // Subtle marble courtroom echo reflection (+52ms)
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur * 0.9,
            type: 'triangle',
            gain: 0.042,
            attack: 0.01,
            delay: d + 0.052,
            filterFreq: 480,
          });
        }
        break;
      }

      case 'pr_queen': {
        // Smooth, rapid, confident alto PR-director cadence ("Relax, darling—already spun!") (~360ms)
        const queenSyllables: readonly [number, number, number, number][] = [
          [295, 345, 0.0, 0.054],
          [340, 315, 0.056, 0.048],
          [325, 392, 0.106, 0.056],
          [380, 330, 0.164, 0.05],
          [345, 272, 0.218, 0.078],
        ];
        for (const [f1, f2, d, dur] of queenSyllables) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'triangle',
            gain: 0.115,
            attack: 0.006,
            hold: dur * 0.25,
            delay: d,
            filterFreq: 1320,
            filterType: 'bandpass',
            q: 1.9,
          });
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur * 0.92,
            type: 'sawtooth',
            gain: 0.058,
            attack: 0.006,
            delay: d,
            filterFreq: 1180,
            endFilterFreq: 860,
            filterType: 'bandpass',
            q: 2.2,
          });
        }
        // Polished red-carpet confidence sparkle at end of line
        this.playTone({ freq: 1567.98, duration: 0.12, type: 'sine', gain: 0.055, attack: 0.003, delay: 0.285 });
        this.playTone({ freq: 2093.0, duration: 0.1, type: 'sine', gain: 0.036, attack: 0.003, delay: 0.315 });
        break;
      }

      case 'intern': {
        // Fast, jittery, caffeinated high-energy squeak cadence ("YES-BOSS-ON-IT-RIGHT-NOW!!") (~340ms)
        const internSyllables: readonly [number, number, number, boolean][] = [
          [560, 740, 0.0, false],
          [690, 910, 0.04, false],
          [620, 840, 0.078, false],
          [820, 1140, 0.116, true], // Over-caffeinated panic squeak!
          [660, 920, 0.16, false],
          [760, 1060, 0.198, true], // Second jittery caffeine spike!
          [640, 520, 0.242, false],
        ];
        for (const [f1, f2, d, isSqueak] of internSyllables) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: isSqueak ? 0.044 : 0.036,
            type: isSqueak ? 'square' : 'triangle',
            gain: isSqueak ? 0.088 : 0.105,
            attack: 0.002,
            delay: d,
            filterFreq: isSqueak ? 2550 : 1950,
            filterType: 'bandpass',
            q: isSqueak ? 3.5 : 2.3,
            vibratoHz: 18,
            vibratoDepth: 22,
          });
        }
        // Tiny sloshing iced-coffee cup ice-cube clink
        this.playTone({ freq: 3180 * j, duration: 0.032, type: 'sine', gain: 0.038, attack: 0.002, delay: 0.285 });
        this.playTone({ freq: 4120 * j, duration: 0.026, type: 'sine', gain: 0.028, attack: 0.002, delay: 0.308 });
        break;
      }

      case 'shark': {
        // Low, predatory, gravelly Wall-Street growl + crisp stock-ticker clicks! (~420ms)
        const sharkGrowls: readonly [number, number, number, number][] = [
          [116, 138, 0.0, 0.095],
          [132, 98, 0.105, 0.095],
          [124, 86, 0.21, 0.135],
        ];
        for (const [f1, f2, d, dur] of sharkGrowls) {
          // Gravelly predatory throat rasp
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'sawtooth',
            gain: 0.135,
            attack: 0.006,
            hold: dur * 0.32,
            delay: d,
            filterFreq: 520,
            peakFilterFreq: 860,
            endFilterFreq: 340,
            filterType: 'bandpass',
            q: 2.3,
            vibratoHz: 24,
            vibratoDepth: 16,
          });
          // Deep predatory sub-growl
          this.playTone({
            freq: f1 * 0.85 * j,
            endFreq: f2 * 0.82 * j,
            duration: dur,
            type: 'sine',
            gain: 0.13,
            attack: 0.006,
            delay: d,
          });
        }
        // Crisp Wall-Street mechanical stock-ticker clicks punctuating the growl
        const tickerClicks = [0.09, 0.315, 0.355];
        tickerClicks.forEach((d, idx) => {
          this.playNoise({
            duration: 0.014,
            gain: 0.13,
            attack: 0.002,
            filterFreq: (3600 + idx * 350) * j,
            filterType: 'bandpass',
            q: 2.8,
            delay: d,
          });
          this.playTone({
            freq: (2150 + idx * 180) * j,
            endFreq: 880,
            duration: 0.016,
            type: 'triangle',
            gain: 0.075,
            attack: 0.002,
            delay: d,
          });
        });
        break;
      }

      case 'ai_bot': {
        // Cheerful vocoder-style pitch-quantized robotic boops + polite service chime! (~370ms)
        const rj = this.jitter(0.015);
        const botSteps: readonly [number, number, number][] = [
          [523.25, 0.0, 0.046],   // C5 "BEEP"
          [659.25, 0.052, 0.044], // E5 "BOOP"
          [783.99, 0.102, 0.048], // G5 "HI"
          [659.25, 0.156, 0.042], // E5 "HELP"
          [880.0, 0.204, 0.052],  // A5 "BOT!"
        ];
        for (const [f, d, dur] of botSteps) {
          // Pitch-quantized robotic vocoder square formant
          this.playTone({
            freq: f * rj,
            endFreq: f * rj,
            duration: dur,
            type: 'square',
            gain: 0.068,
            attack: 0.002,
            hold: dur * 0.52,
            delay: d,
            filterFreq: f * 2.4,
            filterType: 'bandpass',
            q: 3.4,
          });
          // Clean cheerful digital sine carrier
          this.playTone({
            freq: f * rj,
            endFreq: f * rj,
            duration: dur,
            type: 'sine',
            gain: 0.078,
            attack: 0.002,
            hold: dur * 0.48,
            delay: d,
          });
        }
        // Polite customer-support sparkling chime ("Ding-ding!")
        this.playTone({ freq: 1046.5 * rj, duration: 0.095, type: 'sine', gain: 0.09, attack: 0.002, delay: 0.268 });
        this.playTone({ freq: 1567.98 * rj, duration: 0.16, type: 'sine', gain: 0.098, attack: 0.002, delay: 0.315 });
        this.playTone({ freq: 3135.96 * rj, duration: 0.11, type: 'triangle', gain: 0.032, attack: 0.002, delay: 0.318 });
        break;
      }

      case 'orbital': {
        // Deep resonant sci-fi cosmic PA-announcement synth tone + metallic echo! (~490ms)
        // 1. Space-station PA loudspeaker alert chime ("BING-BONG" cosmic intercom cue)
        this.playTone({
          freq: 369.99 * j, // F#4 metallic intercom tone
          duration: 0.08,
          type: 'triangle',
          gain: 0.095,
          attack: 0.003,
          delay: 0.0,
          filterFreq: 1600,
          filterType: 'bandpass',
          q: 3.2,
        });
        this.playTone({
          freq: 554.37 * j, // C#5 resonant PA fifth chime
          duration: 0.12,
          type: 'sine',
          gain: 0.09,
          attack: 0.003,
          delay: 0.055,
        });
        // 2. Deep imposing cosmic PA-voice synth syllables with metallic orbital echo!
        const orbitalSyllables: readonly [number, number, number, number][] = [
          [112, 126, 0.105, 0.095],
          [120, 96, 0.21, 0.095],
          [102, 76, 0.315, 0.14],
        ];
        for (const [f1, f2, d, dur] of orbitalSyllables) {
          // Deep resonant cosmic synth voice core
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'sawtooth',
            gain: 0.125,
            attack: 0.008,
            hold: dur * 0.35,
            delay: d,
            filterFreq: 680,
            peakFilterFreq: 1220,
            endFilterFreq: 420,
            filterType: 'bandpass',
            q: 2.8,
          });
          // Sub-orbital bass authority foundation
          this.playTone({
            freq: f1 * 0.75 * j,
            endFreq: f2 * 0.75 * j,
            duration: dur,
            type: 'sine',
            gain: 0.135,
            attack: 0.007,
            delay: d,
          });
          // Metallic PA-speaker ring harmonic + delayed orbital hall echoes (+66ms & +132ms)
          this.playTone({
            freq: f1 * 2.5 * j,
            endFreq: f2 * 2.5 * j,
            duration: dur * 0.85,
            type: 'triangle',
            gain: 0.048,
            attack: 0.006,
            delay: d + 0.066,
            filterFreq: 1250,
            filterType: 'bandpass',
            q: 3.8,
          });
          this.playTone({
            freq: f1 * 2.5 * j,
            endFreq: f2 * 2.5 * j,
            duration: dur * 0.72,
            type: 'sine',
            gain: 0.026,
            attack: 0.008,
            delay: d + 0.132,
            filterFreq: 1450,
            filterType: 'bandpass',
            q: 4.2,
          });
        }
        break;
      }

      case 'algo': {
        // Ethereal dual-octave harmonized digital oracle synth voice with subtle crystalline shimmer! (~470ms)
        const aj = this.jitter(0.015);
        // 4 serene, hypnotic F#-Minor / Lydian digital oracle syllables
        const algoSyllables: readonly [number, number, number, number][] = [
          [369.99, 440.0, 0.0, 0.095],   // F#4 -> A4
          [440.0, 369.99, 0.102, 0.088], // A4 -> F#4
          [493.88, 554.37, 0.198, 0.095], // B4 -> C#5
          [440.0, 369.99, 0.302, 0.138], // A4 -> F#4 serene oracle cadence
        ];
        for (const [f1, f2, d, dur] of algoSyllables) {
          // Lower octave warm digital oracle bed
          this.playTone({
            freq: f1 * 0.5 * aj,
            endFreq: f2 * 0.5 * aj,
            duration: dur * 1.05,
            type: 'triangle',
            gain: 0.092,
            attack: 0.012,
            hold: dur * 0.25,
            delay: d,
            pan: -0.22,
            filterFreq: 960,
            peakFilterFreq: 1650,
            endFilterFreq: 720,
            filterType: 'bandpass',
            q: 2.2,
          });
          // Main octave ethereal chorus oracle voice (stereo detuned sine + soft reed)
          this.playTone({
            freq: f1 * aj,
            endFreq: f2 * aj,
            duration: dur,
            type: 'sine',
            gain: 0.095,
            attack: 0.01,
            hold: dur * 0.28,
            delay: d,
            detune: 6,
            pan: -0.28,
            vibratoHz: 6.4,
            vibratoDepth: 4.5,
          });
          this.playTone({
            freq: f1 * aj,
            endFreq: f2 * aj,
            duration: dur,
            type: 'triangle',
            gain: 0.056,
            attack: 0.01,
            delay: d,
            detune: -6,
            pan: 0.28,
            filterFreq: 2100,
          });
          // Upper octave angelic harmonized oracle sheen!
          this.playTone({
            freq: f1 * 2 * aj,
            endFreq: f2 * 2 * aj,
            duration: dur * 0.92,
            type: 'sine',
            gain: 0.052,
            attack: 0.014,
            delay: d + 0.008,
            pan: 0.36,
            vibratoHz: 7.4,
            vibratoDepth: 6.0,
          });
        }
        // Subtle crystalline shimmer dust trailing behind the oracle cadence
        const crystalDust: readonly [number, number, number][] = [
          [1479.98, 0.295, -0.42], // F#6
          [1760.0, 0.348, 0.42],   // A6
          [2217.46, 0.402, -0.26], // C#7
        ];
        for (const [f, d, pan] of crystalDust) {
          this.playTone({
            freq: f * aj,
            endFreq: f * aj * 1.005,
            duration: 0.145,
            type: 'sine',
            gain: 0.032,
            attack: 0.004,
            delay: d,
            pan,
          });
        }
        break;
      }

      case 'vc_whale': {
        // Smooth booming smug billionaire chuckle cadence ("Heh-heh-HA-ha-haa~") + crisp golden coin clink! (~460ms)
        const chuckles: readonly [number, number, number, number][] = [
          [164, 142, 0.0, 0.072],   // "Heh"
          [176, 148, 0.078, 0.072], // "heh"
          [198, 152, 0.156, 0.088], // "HA!"
          [168, 126, 0.252, 0.115], // "haa~" smug deep baritone exhale
        ];
        for (const [f1, f2, d, dur] of chuckles) {
          // Smooth velvety baritone chest voice
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'triangle',
            gain: 0.135,
            attack: 0.008,
            hold: dur * 0.28,
            delay: d,
            filterFreq: 720,
            peakFilterFreq: 1120,
            endFilterFreq: 480,
            filterType: 'bandpass',
            q: 1.8,
            vibratoHz: 5.5,
            vibratoDepth: 4,
          });
          // Rich booming billionaire bass fundamental
          this.playTone({
            freq: f1 * 0.75 * j,
            endFreq: f2 * 0.75 * j,
            duration: dur,
            type: 'sine',
            gain: 0.13,
            attack: 0.007,
            delay: d,
          });
          // Subtle smug warm reed harmonic
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur * 0.85,
            type: 'sawtooth',
            gain: 0.054,
            attack: 0.008,
            delay: d,
            filterFreq: 640,
            endFilterFreq: 380,
            filterType: 'bandpass',
            q: 2.2,
          });
        }
        // Crisp gleaming golden coin clink punctuating the billionaire chuckle
        this.playTone({
          freq: 2093.0 * j,
          endFreq: 2110 * j,
          duration: 0.13,
          type: 'sine',
          gain: 0.095,
          attack: 0.002,
          delay: 0.345,
          pan: 0.22,
        });
        this.playTone({
          freq: 3135.96 * j,
          duration: 0.11,
          type: 'sine',
          gain: 0.056,
          attack: 0.002,
          delay: 0.352,
          pan: -0.22,
        });
        this.playTone({
          freq: 4698.6 * j,
          duration: 0.075,
          type: 'triangle',
          gain: 0.026,
          attack: 0.002,
          delay: 0.355,
        });
        break;
      }

      case 'dealer': {
        // Slick fast-talking Vegas croupier cadence ("Place-your-bets-no-more-bets!") + crisp playing-card flick! (~410ms)
        const croupierSyllables: readonly [number, number, number, number][] = [
          [320, 390, 0.0, 0.044],
          [375, 340, 0.046, 0.04],
          [355, 435, 0.088, 0.044],
          [415, 360, 0.134, 0.04],
          [390, 470, 0.176, 0.048],
          [440, 310, 0.228, 0.068], // Slick downward Vegas croupier sign-off
        ];
        for (const [f1, f2, d, dur] of croupierSyllables) {
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'sawtooth',
            gain: 0.078,
            attack: 0.003,
            delay: d,
            filterFreq: 1480,
            peakFilterFreq: 2150,
            endFilterFreq: 1050,
            filterType: 'bandpass',
            q: 2.6,
          });
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur * 0.94,
            type: 'triangle',
            gain: 0.088,
            attack: 0.003,
            delay: d,
            filterFreq: 1650,
          });
        }
        // Crisp glossy playing-card flick / snap ("fthwip-SNAP!")
        this.playNoise({
          duration: 0.028,
          gain: 0.15,
          attack: 0.002,
          delay: 0.305,
          pan: -0.25,
          filterFreq: 2800 * j,
          peakFilterFreq: 5200,
          endFilterFreq: 1900,
          filterType: 'bandpass',
          q: 2.2,
        });
        this.playNoise({
          duration: 0.022,
          gain: 0.175,
          attack: 0.002,
          delay: 0.342,
          pan: 0.28,
          filterFreq: 4200 * j,
          endFilterFreq: 1600,
          filterType: 'bandpass',
          q: 2.4,
        });
        this.playTone({
          freq: 1450 * j,
          endFreq: 580 * j,
          duration: 0.024,
          type: 'triangle',
          gain: 0.085,
          attack: 0.002,
          delay: 0.342,
          pan: 0.28,
        });
        break;
      }

      case 'titan': {
        // Colossal echoing Thunder-God bass cadence ("BEHOLD... OLYMPUS!") with sky-hall echo & electric crackle! (~560ms)
        const tj = this.jitter(0.025);
        const titanSyllables: readonly [number, number, number, number][] = [
          [92, 108, 0.0, 0.125],
          [104, 82, 0.132, 0.118],
          [98, 66, 0.258, 0.175],
        ];
        for (const [f1, f2, d, dur] of titanSyllables) {
          // Monumental olympian thunder-god sub-bass core
          this.playTone({
            freq: f1 * tj,
            endFreq: f2 * tj,
            duration: dur,
            type: 'sine',
            gain: 0.175,
            attack: 0.008,
            hold: dur * 0.36,
            delay: d,
          });
          // Colossal resonant deity baritone reed
          this.playTone({
            freq: f1 * tj,
            endFreq: f2 * tj,
            duration: dur,
            type: 'sawtooth',
            gain: 0.135,
            attack: 0.01,
            hold: dur * 0.34,
            delay: d,
            detune: -5,
            filterFreq: 460,
            peakFilterFreq: 920,
            endFilterFreq: 300,
            filterType: 'bandpass',
            q: 2.2,
          });
          // Heavenly harmonic fifth deity chorus overtone
          this.playTone({
            freq: f1 * 1.5 * tj,
            endFreq: f2 * 1.5 * tj,
            duration: dur * 0.96,
            type: 'triangle',
            gain: 0.068,
            attack: 0.012,
            delay: d,
            detune: 6,
            filterFreq: 880,
          });
          // Wide stereo cathedral-cloud echoing tails (+72ms L, +144ms R)
          this.playTone({
            freq: f1 * tj,
            endFreq: f2 * tj,
            duration: dur * 0.92,
            type: 'triangle',
            gain: 0.06,
            attack: 0.012,
            delay: d + 0.072,
            pan: -0.45,
            filterFreq: 620,
          });
          this.playTone({
            freq: f1 * 1.5 * tj,
            endFreq: f2 * 1.5 * tj,
            duration: dur * 0.8,
            type: 'sine',
            gain: 0.036,
            attack: 0.014,
            delay: d + 0.144,
            pan: 0.45,
          });
        }
        // Subtle crackling thunder-cloud static aura beneath the divine voice
        this.playNoise({
          duration: 0.24,
          gain: 0.058,
          attack: 0.012,
          delay: 0.02,
          filterFreq: 2600,
          endFilterFreq: 480,
          filterType: 'bandpass',
          q: 2.0,
        });
        break;
      }

      case 'taxman': {
        // Frosty, clipped, stern Arctic Treasury authority cadence ("AU-DIT! PAY-NOW!") + metallic stamp click! (~420ms)
        const taxSyllables: readonly [number, number, number, number][] = [
          [214, 196, 0.0, 0.052],
          [242, 218, 0.068, 0.048],
          [206, 184, 0.132, 0.052],
          [252, 168, 0.2, 0.072], // Clipped downward stern fiscal verdict
        ];
        for (const [f1, f2, d, dur] of taxSyllables) {
          // Stern clipped cold baritone reed formant
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur,
            type: 'sawtooth',
            gain: 0.095,
            attack: 0.003,
            hold: dur * 0.25,
            delay: d,
            filterFreq: 1120,
            peakFilterFreq: 1480,
            endFilterFreq: 680,
            filterType: 'bandpass',
            q: 2.8,
          });
          // Tight authoritative fundamental body
          this.playTone({
            freq: f1 * j,
            endFreq: f2 * j,
            duration: dur * 0.9,
            type: 'triangle',
            gain: 0.092,
            attack: 0.003,
            delay: d,
            filterFreq: 960,
          });
          // Frosty metallic upper-harmonic chill sheen
          this.playTone({
            freq: f1 * 3 * j,
            endFreq: f2 * 3 * j,
            duration: dur * 0.65,
            type: 'sine',
            gain: 0.024,
            attack: 0.002,
            delay: d,
          });
        }
        // Crisp bureaucratic metallic treasury stamp-click ("KER-CHUNK!")
        const stampDelay = 0.295;
        this.playTone({
          freq: 185 * j,
          endFreq: 64 * j,
          duration: 0.065,
          type: 'sine',
          gain: 0.19,
          attack: 0.002,
          delay: stampDelay,
        });
        this.playNoise({
          duration: 0.024,
          gain: 0.175,
          attack: 0.002,
          delay: stampDelay,
          filterFreq: 3100 * j,
          endFilterFreq: 1100,
          filterType: 'bandpass',
          q: 2.4,
        });
        this.playTone({
          freq: 1480 * j,
          endFreq: 988 * j,
          duration: 0.048,
          type: 'triangle',
          gain: 0.082,
          attack: 0.002,
          delay: stampDelay + 0.006,
          pan: 0.2,
        });
        break;
      }

      case 'omega': {
        // Vast, resonant, multi-harmonic cosmic singularity oracle cadence! (~640ms)
        const oj = this.jitter(0.02);
        const omegaSyllables: readonly [number, number, number, number][] = [
          [78, 96, 0.0, 0.155],
          [94, 74, 0.165, 0.145],
          [86, 58, 0.32, 0.22],
        ];
        for (const [f1, f2, d, dur] of omegaSyllables) {
          // Abyssal singularity sub-octave gravity core
          this.playTone({
            freq: f1 * oj,
            endFreq: f2 * oj,
            duration: dur,
            type: 'sine',
            gain: 0.17,
            attack: 0.016,
            hold: dur * 0.38,
            delay: d,
          });
          // Resonant cosmic oracle vocal-formant sweep
          this.playTone({
            freq: f1 * oj,
            endFreq: f2 * oj,
            duration: dur,
            type: 'sawtooth',
            gain: 0.118,
            attack: 0.018,
            hold: dur * 0.34,
            delay: d,
            detune: -6,
            filterFreq: 480,
            peakFilterFreq: 1220,
            endFilterFreq: 340,
            filterType: 'bandpass',
            q: 2.4,
            vibratoHz: 4.5,
            vibratoDepth: 3.2,
          });
          // Multi-harmonic cosmic fifth + octave + crystalline twelfth oracle overtones
          this.playTone({
            freq: f1 * 1.5 * oj,
            endFreq: f2 * 1.5 * oj,
            duration: dur * 0.96,
            type: 'triangle',
            gain: 0.064,
            attack: 0.02,
            delay: d,
            detune: 7,
            pan: -0.35,
            filterFreq: 1180,
          });
          this.playTone({
            freq: f1 * 2 * oj,
            endFreq: f2 * 2 * oj,
            duration: dur * 0.92,
            type: 'sine',
            gain: 0.052,
            attack: 0.022,
            delay: d,
            pan: 0.35,
            vibratoHz: 5.2,
            vibratoDepth: 4.5,
          });
          this.playTone({
            freq: f1 * 3 * oj,
            endFreq: f2 * 3 * oj,
            duration: dur * 0.84,
            type: 'sine',
            gain: 0.028,
            attack: 0.026,
            delay: d,
            vibratoHz: 6.2,
            vibratoDepth: 6.0,
          });
          // Vast stereo event-horizon cathedral echoes (+88ms L, +176ms R)
          this.playTone({
            freq: f1 * 1.5 * oj,
            endFreq: f2 * 1.5 * oj,
            duration: dur * 0.88,
            type: 'sine',
            gain: 0.044,
            attack: 0.018,
            delay: d + 0.088,
            pan: -0.56,
          });
          this.playTone({
            freq: f1 * 2 * oj,
            endFreq: f2 * 2 * oj,
            duration: dur * 0.8,
            type: 'sine',
            gain: 0.032,
            attack: 0.022,
            delay: d + 0.176,
            pan: 0.56,
          });
        }
        // Shimmering cosmic event-horizon dust halo hovering above the oracle voice
        this.playNoise({
          duration: 0.38,
          gain: 0.046,
          attack: 0.045,
          delay: 0.03,
          filterFreq: 1400,
          peakFilterFreq: 3600,
          endFilterFreq: 720,
          filterType: 'bandpass',
          q: 2.6,
        });
        this.playTone({
          freq: 1760 * oj,
          endFreq: 1567.98 * oj,
          duration: 0.34,
          type: 'sine',
          gain: 0.024,
          attack: 0.04,
          delay: 0.24,
          pan: 0.32,
          vibratoHz: 6.0,
          vibratoDepth: 5.5,
        });
        break;
      }

      default:
        break;
    }
  }

  // =========================================================================
  // Tactile, Punchy & Iconic Comedy Life-SFX (100% backward-compatible API)
  // =========================================================================

  build(): void {
    if (!this.canTrigger('build', 40)) return;
    const j = this.jitter(0.035);
    // Warm wooden hammer thock + bright upgrade chime
    this.playTone({ freq: 165 * j, endFreq: 88 * j, duration: 0.075, type: 'triangle', gain: 0.19, attack: 0.004 });
    this.playNoise({ duration: 0.04, gain: 0.09, filterFreq: 1100 * j, filterType: 'bandpass', q: 1.8 });
    this.playTone({ freq: 330 * j, endFreq: 440 * j, duration: 0.09, type: 'triangle', gain: 0.14, delay: 0.04 });
    this.playTone({ freq: 523 * j, endFreq: 659 * j, duration: 0.13, type: 'sine', gain: 0.13, delay: 0.085 });
  }

  sell(): void {
    if (!this.canTrigger('sell', 40)) return;
    const j = this.jitter(0.035);
    // Dismantle pop + crisp double coin refund clink
    this.playTone({ freq: 420 * j, endFreq: 210 * j, duration: 0.08, type: 'triangle', gain: 0.13 });
    this.playTone({ freq: 988 * j, endFreq: 1046 * j, duration: 0.09, type: 'sine', gain: 0.12, delay: 0.045 });
    this.playTone({ freq: 1319 * j, endFreq: 1568 * j, duration: 0.13, type: 'sine', gain: 0.11, delay: 0.095 });
    this.playTone({ freq: 2637 * j, endFreq: 2637 * j, duration: 0.07, type: 'sine', gain: 0.035, delay: 0.095 });
  }

  arrow(): void {
    if (!this.canTrigger('arrow', 45)) return;
    const j = this.jitter(0.06);
    // Crisp bowstring snap + feathery air zip (safe under 4.0x Gatling fire)
    this.playTone({ freq: 680 * j, endFreq: 250 * j, duration: 0.055, type: 'triangle', gain: 0.068, attack: 0.003 });
    this.playNoise({
      duration: 0.042,
      gain: 0.042,
      filterFreq: 2600 * j,
      endFilterFreq: 1100 * j,
      filterType: 'bandpass',
      q: 1.5,
    });
  }

  sniper(): void {
    if (!this.canTrigger('sniper', 65)) return;
    const j = this.jitter(0.055);
    // Punchy trademark-stamp rifle crack + sub kick
    this.playNoise({
      duration: 0.065,
      gain: 0.11,
      filterFreq: 3400 * j,
      endFilterFreq: 1100 * j,
      filterType: 'highpass',
    });
    this.playTone({
      freq: 1320 * j,
      endFreq: 155 * j,
      duration: 0.13,
      type: 'sawtooth',
      gain: 0.1,
      attack: 0.003,
      filterFreq: 2800,
      endFilterFreq: 600,
    });
    this.playTone({ freq: 170 * j, endFreq: 52 * j, duration: 0.095, type: 'sine', gain: 0.15, attack: 0.004 });
  }

  magic(): void {
    if (!this.canTrigger('magic', 48)) return;
    const j = this.jitter(0.06);
    // Crystalline arcane sweep + harmonic shimmer
    this.playTone({ freq: 430 * j, endFreq: 960 * j, duration: 0.13, type: 'sine', gain: 0.072, attack: 0.008 });
    this.playTone({
      freq: 645 * j,
      endFreq: 1440 * j,
      duration: 0.11,
      type: 'triangle',
      gain: 0.048,
      detune: 7,
      delay: 0.012,
    });
    this.playTone({ freq: 1760 * j, endFreq: 1976 * j, duration: 0.06, type: 'sine', gain: 0.032, delay: 0.04 });
  }

  mortarBoom(): void {
    if (!this.canTrigger('mortarBoom', 75)) return;
    const j = this.jitter(0.06);
    // Warm sub-bass thump + initial shell crack + sweeping debris rumble
    this.playTone({ freq: 140 * j, endFreq: 32 * j, duration: 0.27, type: 'sine', gain: 0.24, attack: 0.004 });
    this.playTone({ freq: 230 * j, endFreq: 64 * j, duration: 0.06, type: 'triangle', gain: 0.13, attack: 0.003 });
    this.playNoise({
      duration: 0.29,
      gain: 0.2,
      filterFreq: 1150 * j,
      endFilterFreq: 180,
      filterType: 'lowpass',
    });
  }

  megaphone(): void {
    if (!this.canTrigger('megaphone', 90)) return;
    const j = this.jitter(0.055);
    // Satirical nasal bullhorn chirp
    this.playTone({
      freq: 470 * j,
      endFreq: 650 * j,
      duration: 0.085,
      type: 'sawtooth',
      gain: 0.095,
      filterFreq: 1200,
      filterType: 'bandpass',
      q: 2.4,
    });
    this.playTone({
      freq: 620 * j,
      endFreq: 390 * j,
      duration: 0.095,
      type: 'square',
      gain: 0.065,
      delay: 0.055,
      filterFreq: 1100,
      filterType: 'bandpass',
      q: 2.2,
    });
  }

  coin(): void {
    if (!this.canTrigger('coin', 45)) return;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowMs - this.lastCoinAt < 300) {
      this.coinStreak = Math.min(5, this.coinStreak + 1);
    } else {
      this.coinStreak = 0;
    }
    this.lastCoinAt = nowMs;

    const climb = Math.pow(1.05946, this.coinStreak);
    const j = this.jitter(0.03) * climb;
    this.playTone({ freq: 960 * j, endFreq: 1440 * j, duration: 0.085, type: 'sine', gain: 0.082, attack: 0.003 });
    this.playTone({ freq: 1920 * j, endFreq: 2400 * j, duration: 0.06, type: 'triangle', gain: 0.036, delay: 0.015 });
  }

  /** Upgraded VIP Success: Crisp Cash Register Ka-Ching! + contactless payment beep + champagne cork pop! */
  vipSuccess(): void {
    if (!this.canTrigger('vipSuccess', 60)) return;
    // 1. Crisp Cash Register Ka-Ching! (mechanical drawer snap + dual high metallic bell shimmer)
    this.playCashRegister(0, 1.0);

    // 2. Contactless tap-to-pay double beep (clean NFC happy chirp)
    this.playTone({ freq: 1318.51, duration: 0.065, type: 'sine', gain: 0.11, attack: 0.003, delay: 0.12 });
    this.playTone({ freq: 1760.0, duration: 0.095, type: 'sine', gain: 0.115, attack: 0.003, delay: 0.185 });

    // 3. Champagne cork POP! + bubbly fizz
    this.playTone({ freq: 210, endFreq: 820, duration: 0.048, type: 'sine', gain: 0.16, attack: 0.002, delay: 0.255 });
    this.playTone({ freq: 420, endFreq: 1240, duration: 0.032, type: 'triangle', gain: 0.08, attack: 0.002, delay: 0.258 });
    this.playNoise({
      duration: 0.14,
      gain: 0.065,
      attack: 0.005,
      filterFreq: 5200,
      endFilterFreq: 2400,
      filterType: 'highpass',
      delay: 0.275,
    });
  }

  /** Classic cartoon Slide Whistle downward swoop + crisp paper-flutter noise! */
  vipFlee(): void {
    if (!this.canTrigger('vipFlee', 80)) return;
    const j = this.jitter(0.03);
    // 1. Classic cartoon Slide Whistle: tiny cheeky peak then comical plummet downward!
    this.playTone({
      freq: 1320 * j,
      endFreq: 1580 * j,
      duration: 0.055,
      type: 'sine',
      gain: 0.13,
      attack: 0.008,
    });
    this.playTone({
      freq: 1580 * j,
      endFreq: 310 * j,
      duration: 0.34,
      type: 'sine',
      gain: 0.15,
      attack: 0.006,
      delay: 0.05,
    });
    // Soft breathy whistle harmonic + air chiff
    this.playTone({
      freq: 3160 * j,
      endFreq: 620 * j,
      duration: 0.31,
      type: 'triangle',
      gain: 0.032,
      attack: 0.008,
      delay: 0.05,
    });
    this.playNoise({
      duration: 0.3,
      gain: 0.035,
      attack: 0.015,
      filterFreq: 2800,
      endFilterFreq: 950,
      filterType: 'bandpass',
      q: 3.5,
      delay: 0.04,
    });

    // 2. Crisp paper-flutter noise (contracts/money fluttering away!)
    const flaps = [0.16, 0.24, 0.32];
    flaps.forEach((d, idx) => {
      this.playNoise({
        duration: 0.068,
        gain: 0.11 - idx * 0.018,
        attack: 0.005,
        filterFreq: 2100 - idx * 200,
        peakFilterFreq: 3100,
        endFilterFreq: 880,
        filterType: 'bandpass',
        q: 1.9,
        delay: d,
      });
    });
  }

  /** Backward-compatible VIP penalty (cartoon slide-whistle flee + comical muted horn wah-wah) */
  vipPenalty(): void {
    if (!this.canTrigger('vipPenalty', 80)) return;
    this.vipFlee();
    // Comical short muted-brass PR disaster punctuate
    this.playTromboneNote(277.18, 255, 0.15, 0.22, { gain: 0.12 });
    this.playTromboneNote(246.94, 178, 0.32, 0.36, {
      glideDelay: 0.05,
      vibratoHz: 6.2,
      vibratoDepth: 5,
      gain: 0.13,
    });
  }

  /** Upgraded Steal Telemetry: Sneaky tiptoe pizzicato plucks + bubble-tea straw glug-slurp! */
  stealTelemetry(): void {
    if (!this.canTrigger('stealTelemetry', 120)) return;
    // 1. Sneaky cartoon tiptoe pizzicato plucks (stepping stealthily upward)
    const tiptoe = [293.66, 349.23, 369.99, 440.0]; // D4 - F4 - F#4 - A4 sneaky chromatic tiptoe
    tiptoe.forEach((n, idx) => {
      const d = idx * 0.068;
      this.playTone({
        freq: n,
        endFreq: n * 0.985,
        duration: 0.062,
        type: 'triangle',
        gain: 0.135,
        attack: 0.003,
        delay: d,
        filterFreq: 2200,
        endFilterFreq: 680,
      });
      this.playTone({
        freq: n * 2,
        duration: 0.032,
        type: 'sine',
        gain: 0.048,
        attack: 0.002,
        delay: d,
      });
    });

    // 2. Straw slurping the bottom of an empty bubble-tea cup ("glug-glug-SHLLLRP!")
    // Resonant high-Q bandpass suction sweep
    this.playNoise({
      duration: 0.36,
      gain: 0.18,
      attack: 0.04,
      filterFreq: 420,
      peakFilterFreq: 1650,
      endFilterFreq: 3100,
      filterType: 'bandpass',
      q: 6.8,
      delay: 0.24,
    });
    // Wet bubble-gurgle "glug-glug-glug" resonant pops inside the straw
    const glugs: readonly [number, number, number][] = [
      [250, 590, 0.25],
      [330, 760, 0.315],
      [420, 960, 0.375],
      [560, 1420, 0.435],
    ];
    for (const [f1, f2, d] of glugs) {
      this.playTone({
        freq: f1,
        endFreq: f2,
        duration: 0.055,
        type: 'sine',
        gain: 0.115,
        attack: 0.004,
        delay: d,
      });
      this.playNoise({
        duration: 0.042,
        gain: 0.095,
        attack: 0.004,
        filterFreq: f1 * 2.1,
        endFilterFreq: f2 * 2.2,
        filterType: 'bandpass',
        q: 5.5,
        delay: d,
      });
    }
    // Crisp stolen-gold coin sparkle at the end of the slurp
    this.playTone({ freq: 1318.51, endFreq: 1567.98, duration: 0.09, type: 'sine', gain: 0.09, attack: 0.003, delay: 0.5 });
    this.playTone({ freq: 2093.0, duration: 0.11, type: 'sine', gain: 0.075, attack: 0.003, delay: 0.55 });
  }

  /** Upgraded Rug Sweep: Brisk broom swishes (swish-swish) + quick rug-pat thump */
  rugSweep(): void {
    if (!this.canTrigger('rugSweep', 90)) return;
    const j = this.jitter(0.04);
    // Brisk broom SWISH #1 (left-to-right bristle whoosh)
    this.playNoise({
      duration: 0.13,
      gain: 0.175,
      attack: 0.018,
      filterFreq: 820 * j,
      peakFilterFreq: 3250 * j,
      endFilterFreq: 950 * j,
      filterType: 'bandpass',
      q: 1.6,
      delay: 0,
    });
    // Brisk broom SWISH #2 (faster right-to-left sweep)
    this.playNoise({
      duration: 0.135,
      gain: 0.185,
      attack: 0.015,
      filterFreq: 940 * j,
      peakFilterFreq: 3650 * j,
      endFilterFreq: 860 * j,
      filterType: 'bandpass',
      q: 1.5,
      delay: 0.125,
    });
    // Quick furtive rug-pat thump sealing the mess underneath
    this.playTone({ freq: 155, endFreq: 52, duration: 0.12, type: 'sine', gain: 0.19, attack: 0.004, delay: 0.24 });
    this.playNoise({
      duration: 0.075,
      gain: 0.1,
      filterFreq: 480,
      endFilterFreq: 170,
      filterType: 'lowpass',
      delay: 0.24,
    });
  }

  /** Upgraded Rug Burst: Tight balloon stretch -> cartoon BOING-POP spring explosion! */
  rugBurst(): void {
    if (!this.canTrigger('rugBurst', 140)) return;
    this.duckBgm(0.32, 0.48, 0.52);
    // 1. Tight over-stuffed balloon stretch creak
    this.playTone({
      freq: 260,
      endFreq: 680,
      duration: 0.068,
      type: 'sawtooth',
      gain: 0.11,
      attack: 0.006,
      filterFreq: 1400,
      filterType: 'bandpass',
      q: 4.5,
    });
    // 2. Massive cartoon POP! (crisp transient snap + low chesty balloon boom + air burst)
    this.playTone({ freq: 210, endFreq: 34, duration: 0.22, type: 'sine', gain: 0.3, attack: 0.002, delay: 0.065 });
    this.playNoise({
      duration: 0.06,
      gain: 0.26,
      attack: 0.002,
      filterFreq: 3600,
      endFilterFreq: 600,
      filterType: 'bandpass',
      q: 1.1,
      delay: 0.065,
    });
    this.playNoise({
      duration: 0.3,
      gain: 0.18,
      filterFreq: 1400,
      endFilterFreq: 190,
      filterType: 'lowpass',
      delay: 0.07,
    });
    // 3. Unmistakable cartoon tight spring BOING! (wobbly pitch-bouncing coiled spring!)
    this.playTone({
      freq: 148,
      endFreq: 495,
      duration: 0.44,
      type: 'triangle',
      gain: 0.2,
      attack: 0.005,
      delay: 0.09,
      vibratoHz: 18.5,
      vibratoDepth: 62,
    });
    this.playTone({
      freq: 296,
      endFreq: 760,
      duration: 0.36,
      type: 'sawtooth',
      gain: 0.085,
      attack: 0.006,
      delay: 0.095,
      filterFreq: 1650,
      endFilterFreq: 580,
      vibratoHz: 18.5,
      vibratoDepth: 74,
    });
    // Comical flying-evidence splatter pops
    const pops = [560, 820, 440, 710];
    pops.forEach((f, idx) => {
      this.playTone({
        freq: f * 0.62,
        endFreq: f * 1.48,
        duration: 0.052,
        type: 'sine',
        gain: 0.075,
        delay: 0.16 + idx * 0.055,
      });
    });
  }

  /** New 4 AM Delete Cast: Rapid angry keyboard clicks -> 180ms later crisp Camera Shutter CLICK! */
  deleteCast(): void {
    if (!this.canTrigger('deleteCast', 120)) return;
    // 5 rapid angry mechanical keyboard clack-thocks (0ms..140ms)
    const keys = [0.0, 0.034, 0.068, 0.104, 0.138];
    keys.forEach((d, idx) => {
      const pitch = 1 + ((idx % 3) - 1) * 0.1;
      this.playNoise({
        duration: 0.014,
        gain: 0.17,
        attack: 0.002,
        filterFreq: 3900 * pitch,
        filterType: 'bandpass',
        q: 2.3,
        delay: d,
      });
      this.playTone({
        freq: 460 * pitch,
        endFreq: 165,
        duration: 0.022,
        type: 'triangle',
        gain: 0.11,
        attack: 0.002,
        delay: d,
      });
    });
    // 180ms later: crisp Camera Shutter CLICK! (screenshot caught!)
    this.playCameraShutter(0.18);
  }

  /** Massive resonant Delete-key slam (backward-compatible name) */
  deleteSlam(): void {
    if (!this.canTrigger('deleteSlam', 110)) return;
    this.duckBgm(0.3, 0.52, 0.55);
    // 1. Tactile mechanical switch snap
    this.playNoise({ duration: 0.018, gain: 0.2, filterFreq: 3900, filterType: 'bandpass', q: 2.0 });
    this.playTone({ freq: 2550, endFreq: 860, duration: 0.022, type: 'square', gain: 0.095, attack: 0.002 });
    // 2. Massive PBT Delete-key bottom-out THOCK + metallic stabilizer ring
    this.playTone({ freq: 360, endFreq: 96, duration: 0.07, type: 'triangle', gain: 0.26, attack: 0.002, delay: 0.008 });
    this.playNoise({ duration: 0.05, gain: 0.17, filterFreq: 700, filterType: 'bandpass', q: 1.6, delay: 0.008 });
    this.playTone({ freq: 1480, endFreq: 1410, duration: 0.11, type: 'sine', gain: 0.055, delay: 0.012 });
    // 3. Colossal 4 AM deletion sub bass drop + resonant digital shred
    this.playTone({ freq: 175, endFreq: 26, duration: 0.55, type: 'sine', gain: 0.32, attack: 0.004, delay: 0.04 });
    this.playTone({
      freq: 580,
      endFreq: 48,
      duration: 0.4,
      type: 'sawtooth',
      gain: 0.18,
      delay: 0.04,
      filterFreq: 1650,
      endFilterFreq: 170,
    });
    this.playNoise({
      duration: 0.46,
      gain: 0.24,
      filterFreq: 980,
      endFilterFreq: 135,
      filterType: 'lowpass',
      delay: 0.04,
    });
  }

  /** Massive resonant Delete-key slam on 4 AM Delete impact (alias of deleteSlam) */
  fourAmDelete(): void {
    this.deleteSlam();
  }

  /**
   * 3-Stage Comedic Progression Ring-Light Apology:
   * - castCount <= 1: Studio light switch CLICK + melodramatic sad solo piano chord + cheesy descending violin glissando!
   * - castCount === 2: Sad piano starts -> interrupted by two awkward dry coughs!
   * - castCount >= 3: Light clicks on -> DEAD SILENCE -> two unmistakable night Cricket chirps (chirp-chirp... chirp-chirp)!
   */
  ringLightApology(castCount = 1): void {
    if (!this.canTrigger('ringLightApology', 180)) return;

    // Every cast begins with the crisp studio ring-light plastic toggle switch CLICK!
    this.playNoise({
      duration: 0.014,
      gain: 0.2,
      attack: 0.002,
      filterFreq: 4600,
      filterType: 'bandpass',
      q: 2.2,
    });
    this.playTone({ freq: 2400, endFreq: 920, duration: 0.016, type: 'triangle', gain: 0.11, attack: 0.002 });

    // STAGE 3+: Dead silence -> two unmistakable night Cricket chirps (chirp-chirp... chirp-chirp)
    if (castCount >= 3) {
      this.duckBgm(0.08, 1.35, 0.55);
      // ~300ms of comedic dead silence after the ring light clicks on...
      this.playCricketChirp(0.32);
      this.playCricketChirp(0.49);
      this.playCricketChirp(0.88);
      this.playCricketChirp(1.05);
      return;
    }

    // STAGE 2: Sad piano starts -> interrupted by two awkward dry coughs!
    if (castCount === 2) {
      this.duckBgm(0.32, 0.78, 0.5);
      // Melodramatic Dm solo piano starts... then awkwardly stops short
      const abortedChord = [146.83, 220.0, 293.66, 349.23]; // D3, A3, D4, F4
      for (const f of abortedChord) {
        this.playPianoNote(f, 0.26, 0.075, 0.085);
      }
      // Two awkward dry throat-clearing coughs ("khh... khh!")
      const coughs = [0.29, 0.5];
      coughs.forEach((d, idx) => {
        const pitch = idx === 0 ? 1 : 0.92;
        this.playNoise({
          duration: 0.09,
          gain: 0.21,
          attack: 0.006,
          filterFreq: 1250 * pitch,
          peakFilterFreq: 1550 * pitch,
          endFilterFreq: 520 * pitch,
          filterType: 'bandpass',
          q: 2.8,
          delay: d,
        });
        // Dry vocal glottal rasp under the cough
        this.playTone({
          freq: 175 * pitch,
          endFreq: 112 * pitch,
          duration: 0.075,
          type: 'sawtooth',
          gain: 0.095,
          attack: 0.005,
          delay: d,
          filterFreq: 680,
          filterType: 'bandpass',
          q: 2.4,
        });
      });
      return;
    }

    // STAGE 1 (default, castCount <= 1): Sad solo piano chord + cheesy descending violin glissando!
    this.duckBgm(0.38, 0.85, 0.55);
    // Warm subtle studio lamp power-on hum
    this.playTone({ freq: 120, duration: 0.18, type: 'sine', gain: 0.035, attack: 0.02, delay: 0.015 });
    // Melodramatic sad Dm9 solo piano chord (slightly arpeggiated for soap-opera tears)
    const sadPiano = [146.83, 220.0, 293.66, 349.23, 440.0, 659.25]; // D3, A3, D4, F4, A4, E5
    sadPiano.forEach((f, idx) => {
      this.playPianoNote(f, 0.82, 0.07 + idx * 0.024, idx < 2 ? 0.09 : 0.078);
    });
    // Cheesy soap-opera weeping descending violin glissando (A5 -> D5 with lush vibrato!)
    this.playTone({
      freq: 880.0,
      endFreq: 587.33,
      glideDelay: 0.08,
      duration: 0.72,
      type: 'sawtooth',
      gain: 0.092,
      attack: 0.09,
      hold: 0.14,
      delay: 0.22,
      detune: 5,
      filterFreq: 1950,
      endFilterFreq: 920,
      vibratoHz: 5.8,
      vibratoDepth: 8.5,
      vibratoDelay: 0.08,
    });
    this.playTone({
      freq: 880.0,
      endFreq: 587.33,
      glideDelay: 0.08,
      duration: 0.72,
      type: 'triangle',
      gain: 0.065,
      attack: 0.09,
      hold: 0.14,
      delay: 0.22,
      detune: -5,
      vibratoHz: 5.8,
      vibratoDepth: 8.5,
      vibratoDelay: 0.08,
    });
  }

  /** Backward-compatible alias for ringLightApology */
  apology(castCount = 1): void {
    this.ringLightApology(castCount);
  }

  /** Ultra-crisp social-media block/kick POP-DING! */
  instaBan(): void {
    if (!this.canTrigger('instaBan', 80)) return;
    const j = this.jitter(0.03);
    // 1. Snappy UI kick-out POP!
    this.playTone({
      freq: 320 * j,
      endFreq: 960 * j,
      duration: 0.048,
      type: 'sine',
      gain: 0.165,
      attack: 0.002,
    });
    this.playNoise({
      duration: 0.022,
      gain: 0.08,
      attack: 0.002,
      filterFreq: 3800,
      filterType: 'highpass',
    });
    // 2. Ultra-crisp social-app confirmation DING! ("Blocked! Problem solved!")
    this.playTone({
      freq: 1174.66 * j,
      endFreq: 1180 * j,
      duration: 0.065,
      type: 'sine',
      gain: 0.13,
      attack: 0.002,
      delay: 0.052,
    });
    this.playTone({
      freq: 1567.98 * j,
      duration: 0.21,
      type: 'sine',
      gain: 0.145,
      attack: 0.002,
      delay: 0.095,
    });
    this.playTone({
      freq: 3135.96 * j,
      duration: 0.13,
      type: 'triangle',
      gain: 0.048,
      attack: 0.002,
      delay: 0.095,
    });
  }

  /** Iconic variety-show / opera Face-Change Gong/Cymbal (CLANG!) + sparkly upward coin arpeggio! */
  faceFlip(): void {
    if (!this.canTrigger('faceFlip', 140)) return;
    this.duckBgm(0.45, 0.35, 0.4);
    // 1. Sichuan opera / variety-show dramatic Face-Change Gong/Cymbal CLANG!
    this.playTone({ freq: 185, endFreq: 68, duration: 0.16, type: 'sine', gain: 0.22, attack: 0.002 });
    const clangPartials: readonly [number, number, number][] = [
      [587.33, 0.38, 0.12],
      [848.0, 0.34, 0.1],
      [1195.0, 0.28, 0.085],
      [1740.0, 0.24, 0.065],
      [2460.0, 0.19, 0.048],
    ];
    for (const [f, dur, g] of clangPartials) {
      this.playTone({
        freq: f,
        endFreq: f * 0.992,
        duration: dur,
        type: 'triangle',
        gain: g,
        attack: 0.002,
      });
    }
    this.playNoise({
      duration: 0.34,
      gain: 0.2,
      attack: 0.002,
      filterFreq: 3800,
      endFilterFreq: 1350,
      filterType: 'bandpass',
      q: 1.2,
    });

    // 2. Instant smug sparkly upward coin arpeggio!
    const coins = [1046.5, 1318.51, 1567.98, 2093.0, 2637.02];
    coins.forEach((n, idx) => {
      const d = 0.11 + idx * 0.048;
      this.playTone({
        freq: n,
        endFreq: n * 1.006,
        duration: idx === coins.length - 1 ? 0.26 : 0.12,
        type: 'sine',
        gain: idx === coins.length - 1 ? 0.135 : 0.1,
        attack: 0.003,
        delay: d,
      });
      this.playTone({
        freq: n * 2,
        duration: 0.08,
        type: 'triangle',
        gain: 0.036,
        attack: 0.002,
        delay: d + 0.006,
      });
    });
  }

  /** Heavy metal barricade CLANG + short traffic whistle trill! */
  roadblock(): void {
    if (!this.canTrigger('roadblock', 140)) return;
    // 1. Heavy steel barricade slamming down with metallic CLANG
    this.playTone({ freq: 148, endFreq: 46, duration: 0.18, type: 'sine', gain: 0.25, attack: 0.002 });
    const metalBars: readonly [number, number, number][] = [
      [418, 0.32, 0.12],
      [688, 0.28, 0.1],
      [1135, 0.23, 0.075],
      [1880, 0.17, 0.052],
    ];
    for (const [f, dur, g] of metalBars) {
      this.playTone({
        freq: f,
        endFreq: f * 0.985,
        duration: dur,
        type: 'sawtooth',
        gain: g,
        attack: 0.002,
        filterFreq: 2600,
        endFilterFreq: 900,
      });
    }
    this.playNoise({
      duration: 0.14,
      gain: 0.19,
      attack: 0.002,
      filterFreq: 2400,
      endFilterFreq: 750,
      filterType: 'bandpass',
      q: 1.8,
    });

    // 2. Classic short traffic-cop pea-whistle trill!
    this.playTone({
      freq: 2820,
      endFreq: 2940,
      duration: 0.24,
      type: 'sine',
      gain: 0.13,
      attack: 0.012,
      hold: 0.15,
      delay: 0.11,
      vibratoHz: 28,
      vibratoDepth: 115,
    });
    this.playNoise({
      duration: 0.22,
      gain: 0.042,
      attack: 0.012,
      filterFreq: 3100,
      filterType: 'bandpass',
      q: 4.5,
      delay: 0.11,
    });
  }

  /** Classic PC Power-Off downward whine (bwooooom-CLICK) -> friendly 3-note startup chime + cold steam hiss! */
  reboot(): void {
    if (!this.canTrigger('reboot', 180)) return;
    this.duckBgm(0.35, 0.65, 0.5);
    // 1. Classic PC/CRT downward power-down whine ("bwooooom...")
    this.playTone({
      freq: 560,
      endFreq: 58,
      duration: 0.28,
      type: 'sawtooth',
      gain: 0.135,
      attack: 0.008,
      filterFreq: 1850,
      endFilterFreq: 130,
    });
    this.playTone({
      freq: 280,
      endFreq: 42,
      duration: 0.28,
      type: 'sine',
      gain: 0.14,
      attack: 0.008,
    });
    // Mechanical power-relay CLICK at bottom of power-down
    this.playNoise({
      duration: 0.016,
      gain: 0.2,
      attack: 0.002,
      filterFreq: 3400,
      filterType: 'bandpass',
      q: 2.2,
      delay: 0.28,
    });
    this.playTone({ freq: 1650, endFreq: 520, duration: 0.02, type: 'triangle', gain: 0.11, attack: 0.002, delay: 0.28 });

    // 2. Friendly 3-note OS startup chime (C5 -> G5 -> D6 warm major-9th glow!)
    const chime: readonly [number, number][] = [
      [523.25, 0.37],
      [783.99, 0.47],
      [1174.66, 0.57],
    ];
    chime.forEach(([f, d], idx) => {
      const isLast = idx === chime.length - 1;
      this.playTone({
        freq: f,
        duration: isLast ? 0.42 : 0.26,
        type: 'triangle',
        gain: isLast ? 0.135 : 0.11,
        attack: 0.01,
        delay: d,
        filterFreq: 3400,
      });
      this.playTone({
        freq: f * 2,
        duration: isLast ? 0.3 : 0.16,
        type: 'sine',
        gain: 0.042,
        attack: 0.008,
        delay: d + 0.006,
      });
    });

    // 3. Cold server-rack pressurized steam hiss ("psssssshhh!")
    this.playNoise({
      duration: 0.46,
      gain: 0.125,
      attack: 0.035,
      filterFreq: 4200,
      peakFilterFreq: 5400,
      endFilterFreq: 1650,
      filterType: 'highpass',
      delay: 0.4,
    });
  }

  /** Day 4 Ring-Light Spotlight: Tactile heavy studio breaker switch CLACK + bright ascending harmonic shimmer chime! */
  spotlightFlash(): void {
    if (!this.canTrigger('spotlightFlash', 90)) return;
    const j = this.jitter(0.025);
    // 1. Tactile heavy studio breaker switch CLACK (metal toggle throw + chassis thock + relay latch)
    this.playNoise({
      duration: 0.022,
      gain: 0.22,
      attack: 0.002,
      filterFreq: 2800 * j,
      endFilterFreq: 900,
      filterType: 'bandpass',
      q: 2.2,
    });
    this.playTone({
      freq: 520 * j,
      endFreq: 145 * j,
      duration: 0.034,
      type: 'triangle',
      gain: 0.19,
      attack: 0.002,
    });
    this.playTone({
      freq: 175 * j,
      endFreq: 62 * j,
      duration: 0.058,
      type: 'sine',
      gain: 0.21,
      attack: 0.002,
    });
    // Crisp secondary breaker latch snap 28ms later
    this.playNoise({
      duration: 0.015,
      gain: 0.15,
      attack: 0.002,
      filterFreq: 4400 * j,
      filterType: 'bandpass',
      q: 2.6,
      delay: 0.028,
    });

    // 2. Warm studio ring-light ballast surge + bright air flash
    this.playTone({
      freq: 220,
      endFreq: 440,
      duration: 0.11,
      type: 'sine',
      gain: 0.065,
      attack: 0.01,
      delay: 0.034,
    });
    this.playNoise({
      duration: 0.14,
      gain: 0.052,
      attack: 0.008,
      filterFreq: 5800,
      endFilterFreq: 2600,
      filterType: 'highpass',
      delay: 0.038,
    });

    // 3. Bright ascending harmonic studio-glamour shimmer chime (G5 -> B5 -> D6 -> G6 -> B6)
    const shimmerNotes = [783.99, 987.77, 1174.66, 1567.98, 1975.53];
    shimmerNotes.forEach((n, idx) => {
      const d = 0.046 + idx * 0.034;
      const isTop = idx >= shimmerNotes.length - 2;
      this.playTone({
        freq: n * j,
        endFreq: n * j * 1.004,
        duration: isTop ? 0.34 : 0.17,
        type: 'triangle',
        gain: isTop ? 0.12 : 0.095,
        attack: 0.003,
        delay: d,
        filterFreq: 4600,
        vibratoHz: isTop ? 7.0 : 0,
        vibratoDepth: isTop ? 5.5 : 0,
      });
      this.playTone({
        freq: n * 2 * j,
        duration: isTop ? 0.26 : 0.11,
        type: 'sine',
        gain: isTop ? 0.052 : 0.034,
        attack: 0.002,
        delay: d + 0.005,
      });
    });
  }

  /** Day 5 Legal Filibuster: Deep heavy 10,000-page binder slamming onto marble + rapid fluttering paper-ruffle burst! */
  filibusterDump(): void {
    if (!this.canTrigger('filibusterDump', 150)) return;
    this.duckBgm(0.36, 0.56, 0.48);
    const j = this.jitter(0.03);

    // 1. Colossal 10,000-page binder slamming onto a solid marble bench
    this.playTone({
      freq: 140 * j,
      endFreq: 34 * j,
      duration: 0.29,
      type: 'sine',
      gain: 0.3,
      attack: 0.002,
    });
    this.playTone({
      freq: 265 * j,
      endFreq: 72 * j,
      duration: 0.095,
      type: 'triangle',
      gain: 0.21,
      attack: 0.002,
    });
    // Dense paper-brick + marble slab smack transient
    this.playNoise({
      duration: 0.068,
      gain: 0.24,
      attack: 0.002,
      filterFreq: 1450 * j,
      endFilterFreq: 360,
      filterType: 'bandpass',
      q: 1.5,
    });
    // Subtle marble stone resonance ring + 3-ring binder metal clasp clink
    this.playTone({
      freq: 465 * j,
      endFreq: 418 * j,
      duration: 0.13,
      type: 'triangle',
      gain: 0.068,
      attack: 0.003,
      filterFreq: 920,
      filterType: 'bandpass',
      q: 3.4,
    });
    this.playTone({
      freq: 2180 * j,
      duration: 0.085,
      type: 'sine',
      gain: 0.058,
      attack: 0.002,
      delay: 0.014,
    });
    this.playTone({
      freq: 3420 * j,
      duration: 0.065,
      type: 'sine',
      gain: 0.038,
      attack: 0.002,
      delay: 0.018,
    });

    // 2. Rapid fluttering paper-ruffle cascade (7 overlapping subpoena page-flips settling in air!)
    const ruffles = [0.068, 0.116, 0.162, 0.212, 0.268, 0.328, 0.394];
    ruffles.forEach((d, idx) => {
      const high = idx % 2 === 0;
      const fade = Math.max(0.45, 1 - idx * 0.09);
      this.playNoise({
        duration: 0.062 + idx * 0.004,
        gain: 0.145 * fade,
        attack: 0.004,
        filterFreq: (high ? 1850 : 2300) * j,
        peakFilterFreq: (high ? 3700 : 4250) * j,
        endFilterFreq: (high ? 1020 : 1220) * j,
        filterType: 'bandpass',
        q: 2.0,
        delay: d,
      });
    });
  }

  /** Day 5 Judge Gavel Slam: Resonant wooden courtroom gavel DOUBLE-BANG + marble hall reverb + crowd gasp/murmur! */
  gavelSlam(): void {
    if (!this.canTrigger('gavelSlam', 180)) return;
    this.duckBgm(0.34, 0.56, 0.48);
    const j = this.jitter(0.025);

    // 1. Authoritative wooden gavel DOUBLE-BANG ("BANG! BANG!" — second strike slightly firmer!)
    const bangs: readonly [number, number][] = [
      [0.0, 0.94],
      [0.178, 1.06],
    ];
    for (const [d, scale] of bangs) {
      // Deep hardwood sound-block thump
      this.playTone({
        freq: 174 * j,
        endFreq: 54 * j,
        duration: 0.125,
        type: 'sine',
        gain: 0.26 * scale,
        attack: 0.002,
        delay: d,
      });
      // Dual resonant hardwood gavel knock formants
      this.playTone({
        freq: 745 * j,
        endFreq: 425 * j,
        duration: 0.052,
        type: 'triangle',
        gain: 0.16 * scale,
        attack: 0.002,
        delay: d,
        filterFreq: 860,
        filterType: 'bandpass',
        q: 3.8,
      });
      this.playTone({
        freq: 1380 * j,
        endFreq: 960 * j,
        duration: 0.036,
        type: 'triangle',
        gain: 0.105 * scale,
        attack: 0.002,
        delay: d,
        filterFreq: 1450,
        filterType: 'bandpass',
        q: 4.4,
      });
      // Sharp wood-on-wood transient crack
      this.playNoise({
        duration: 0.034,
        gain: 0.21 * scale,
        attack: 0.002,
        filterFreq: 2150 * j,
        endFilterFreq: 720,
        filterType: 'bandpass',
        q: 2.2,
        delay: d,
      });

      // Subtle marble courtroom hall reverb reflections (cascading darkening echoes)
      const reflections: readonly [number, number, number][] = [
        [0.044, 0.068, 1480],
        [0.098, 0.038, 980],
        [0.168, 0.02, 660],
      ];
      for (const [rDelay, rGain, rCut] of reflections) {
        this.playNoise({
          duration: 0.055,
          gain: rGain * scale,
          attack: 0.005,
          filterFreq: rCut,
          endFilterFreq: rCut * 0.52,
          filterType: 'bandpass',
          q: 1.8,
          delay: d + rDelay,
        });
        this.playTone({
          freq: 710 * j,
          endFreq: 480 * j,
          duration: 0.042,
          type: 'triangle',
          gain: rGain * 0.55 * scale,
          attack: 0.004,
          delay: d + rDelay,
          filterFreq: rCut,
        });
      }
    }

    // 2. Brief courtroom gallery gasp & shocked murmur envelope right after the second slam
    this.playNoise({
      duration: 0.165,
      gain: 0.095,
      attack: 0.036,
      filterFreq: 920,
      peakFilterFreq: 2150,
      endFilterFreq: 1120,
      filterType: 'bandpass',
      q: 2.8,
      delay: 0.215,
    });
    this.playNoise({
      duration: 0.35,
      gain: 0.078,
      attack: 0.065,
      filterFreq: 460,
      peakFilterFreq: 760,
      endFilterFreq: 370,
      filterType: 'bandpass',
      q: 2.1,
      delay: 0.275,
    });
    // Subtle muffled vocal gallery hum beneath the murmur
    this.playTone({
      freq: 218,
      endFreq: 184,
      duration: 0.28,
      type: 'triangle',
      gain: 0.026,
      attack: 0.06,
      delay: 0.265,
      filterFreq: 520,
      filterType: 'bandpass',
      q: 2.5,
    });
    this.playTone({
      freq: 288,
      endFreq: 242,
      duration: 0.26,
      type: 'triangle',
      gain: 0.022,
      attack: 0.06,
      delay: 0.28,
      filterFreq: 620,
      filterType: 'bandpass',
      q: 2.5,
    });
  }

  /** Kingdom Rush–style sparkling 3-note ascending golden chime for Star Upgrades! */
  starUpgrade(): void {
    if (!this.canTrigger('starUpgrade', 90)) return;
    this.duckBgm(0.56, 0.3, 0.36);
    const j = this.jitter(0.015);

    // Tactile gilded socket lock-in click
    this.playTone({
      freq: 480 * j,
      endFreq: 240 * j,
      duration: 0.026,
      type: 'triangle',
      gain: 0.085,
      attack: 0.002,
    });

    // Crisp 3-note ascending golden chime (G5 -> B5 -> D6 with shimmering celesta/bell overtones!)
    const chimeNotes = [783.99, 987.77, 1174.66];
    chimeNotes.forEach((n, idx) => {
      const d = 0.012 + idx * 0.074;
      const isLast = idx === chimeNotes.length - 1;
      // Golden celesta/bell core
      this.playTone({
        freq: n * j,
        endFreq: n * j * 1.003,
        duration: isLast ? 0.44 : 0.17,
        type: 'triangle',
        gain: isLast ? 0.165 : 0.13,
        attack: 0.003,
        delay: d,
        filterFreq: 4400,
      });
      // Sparkling octave harmonic shimmer
      this.playTone({
        freq: n * 2 * j,
        duration: isLast ? 0.34 : 0.12,
        type: 'sine',
        gain: isLast ? 0.072 : 0.048,
        attack: 0.002,
        delay: d + 0.005,
        vibratoHz: isLast ? 7.2 : 0,
        vibratoDepth: isLast ? 5.5 : 0,
      });
      // Delicate 3rd-harmonic crystalline glint
      this.playTone({
        freq: n * 3 * j,
        duration: isLast ? 0.2 : 0.07,
        type: 'sine',
        gain: isLast ? 0.032 : 0.02,
        attack: 0.002,
        delay: d + 0.008,
      });
    });

    // Warm golden triad sustain + high twinkling fairy-dust sparkle crowning note 3
    this.playTone({
      freq: 392.0 * j, // G4 warm golden foundation
      duration: 0.36,
      type: 'sine',
      gain: 0.075,
      attack: 0.01,
      delay: 0.16,
    });
    this.playTone({
      freq: 1567.98 * j, // G6 upper star sparkle
      duration: 0.28,
      type: 'sine',
      gain: 0.048,
      attack: 0.006,
      delay: 0.195,
      vibratoHz: 8.0,
      vibratoDepth: 6.5,
    });
    this.playTone({
      freq: 2349.32 * j, // D7 high crystal ping
      duration: 0.22,
      type: 'sine',
      gain: 0.034,
      attack: 0.006,
      delay: 0.235,
    });
  }

  /** Day 6 Champagne Cannon: Tactile hollow cork-POP transient + rising effervescent fizz & sparkling bubble chimes! */
  champagnePop(): void {
    if (!this.canTrigger('champagnePop', 120)) return;
    this.duckBgm(0.42, 0.4, 0.44);
    const j = this.jitter(0.03);

    // 1. Unmistakable tactile champagne cork-POP transient (hollow neck pitch-sweep + air burst!)
    this.playTone({
      freq: 175 * j,
      endFreq: 910 * j,
      duration: 0.044,
      type: 'sine',
      gain: 0.27,
      attack: 0.002,
    });
    this.playTone({
      freq: 350 * j,
      endFreq: 1460 * j,
      duration: 0.032,
      type: 'triangle',
      gain: 0.15,
      attack: 0.002,
      delay: 0.003,
    });
    // Hollow wooden cork/bottle punch body
    this.playTone({
      freq: 215 * j,
      endFreq: 62 * j,
      duration: 0.068,
      type: 'sine',
      gain: 0.22,
      attack: 0.002,
    });
    // Compressed CO2 cork-pop air snap
    this.playNoise({
      duration: 0.03,
      gain: 0.23,
      attack: 0.002,
      filterFreq: 2950 * j,
      endFilterFreq: 980,
      filterType: 'bandpass',
      q: 1.7,
    });

    // 2. Rising celebratory effervescent champagne foam fizz
    this.playNoise({
      duration: 0.44,
      gain: 0.14,
      attack: 0.022,
      filterFreq: 3100,
      peakFilterFreq: 6500,
      endFilterFreq: 2500,
      filterType: 'highpass',
      delay: 0.034,
    });
    this.playNoise({
      duration: 0.36,
      gain: 0.082,
      attack: 0.018,
      filterFreq: 4600,
      endFilterFreq: 1850,
      filterType: 'bandpass',
      q: 1.6,
      delay: 0.042,
    });

    // 3. Sparkling rising bubble chimes (festive Fmaj7 champagne sparkle!)
    const bubbles = [698.46, 880.0, 1046.5, 1318.51, 1396.91, 1760.0]; // F5 A5 C6 E6 F6 A6
    bubbles.forEach((n, idx) => {
      const d = 0.052 + idx * 0.046;
      const isTop = idx >= bubbles.length - 2;
      this.playTone({
        freq: n * j,
        endFreq: n * j * 1.045, // tiny upward bubble-pop pitch bend!
        duration: isTop ? 0.24 : 0.11,
        type: 'sine',
        gain: isTop ? 0.105 : 0.082,
        attack: 0.003,
        delay: d,
      });
      this.playTone({
        freq: n * 2 * j,
        duration: isTop ? 0.18 : 0.075,
        type: 'triangle',
        gain: isTop ? 0.042 : 0.028,
        attack: 0.002,
        delay: d + 0.005,
      });
    });
  }

  /** PR Queen [4] PR Spin Storm: Sleek megaphone swirl + glamorous ascending shimmer chord + paparazzi shutters! */
  spinStorm(): void {
    if (!this.canTrigger('spinStorm', 180)) return;
    this.duckBgm(0.32, 0.62, 0.5);
    const j = this.jitter(0.025);

    // 1. Sleek swooshing PR megaphone swirl
    this.playNoise({
      duration: 0.38,
      gain: 0.185,
      attack: 0.03,
      filterFreq: 520,
      peakFilterFreq: 3900,
      endFilterFreq: 960,
      filterType: 'bandpass',
      q: 2.9,
    });
    this.playTone({
      freq: 480 * j,
      endFreq: 1220 * j,
      duration: 0.28,
      type: 'sawtooth',
      gain: 0.105,
      attack: 0.015,
      filterFreq: 1650,
      filterType: 'bandpass',
      q: 2.6,
      vibratoHz: 14,
      vibratoDepth: 48,
    });
    this.playTone({
      freq: 640 * j,
      endFreq: 1520 * j,
      duration: 0.25,
      type: 'triangle',
      gain: 0.078,
      attack: 0.015,
      delay: 0.02,
      vibratoHz: 14,
      vibratoDepth: 40,
    });

    // 2. Glamorous ascending red-carpet shimmer chord (D5 -> F#5 -> A5 -> C#6 -> E6 -> A6)
    const glamChord = [587.33, 739.99, 880.0, 1108.73, 1318.51, 1760.0];
    glamChord.forEach((n, idx) => {
      const d = 0.095 + idx * 0.038;
      const isTop = idx >= glamChord.length - 2;
      this.playTone({
        freq: n * j,
        endFreq: n * j * 1.005,
        duration: isTop ? 0.44 : 0.24,
        type: 'triangle',
        gain: isTop ? 0.12 : 0.092,
        attack: 0.005,
        delay: d,
        filterFreq: 4600,
        vibratoHz: isTop ? 6.8 : 0,
        vibratoDepth: isTop ? 5.5 : 0,
      });
      this.playTone({
        freq: n * 2 * j,
        duration: isTop ? 0.32 : 0.14,
        type: 'sine',
        gain: isTop ? 0.05 : 0.032,
        attack: 0.004,
        delay: d + 0.006,
      });
    });

    // 3. Staggered red-carpet paparazzi camera shutters!
    this.playCameraShutter(0.14);
    this.playCameraShutter(0.285);
    this.playCameraShutter(0.415);
  }

  /** Caffeine Intern [4] Take The Blame!: Frantic espresso steam hiss + heroic brass fanfare-meets-cup-clatter + shield thud! */
  internBlame(): void {
    if (!this.canTrigger('internBlame', 180)) return;
    this.duckBgm(0.32, 0.68, 0.52);
    const j = this.jitter(0.03);

    // 1. Frantic espresso-shot steam wand hiss ("PSSSSSHHH!")
    this.playNoise({
      duration: 0.22,
      gain: 0.165,
      attack: 0.012,
      filterFreq: 3700,
      peakFilterFreq: 6600,
      endFilterFreq: 2400,
      filterType: 'highpass',
    });
    this.playNoise({
      duration: 0.19,
      gain: 0.095,
      attack: 0.015,
      filterFreq: 2300,
      peakFilterFreq: 3500,
      endFilterFreq: 1800,
      filterType: 'bandpass',
      q: 4.2,
    });

    // 2. Booming heroic scapegoat shield thud ("I'LL TAKE THE FALL!")
    this.playTone({
      freq: 168 * j,
      endFreq: 38 * j,
      duration: 0.28,
      type: 'sine',
      gain: 0.29,
      attack: 0.002,
      delay: 0.135,
    });
    this.playTone({
      freq: 315 * j,
      endFreq: 84 * j,
      duration: 0.095,
      type: 'triangle',
      gain: 0.18,
      attack: 0.002,
      delay: 0.135,
    });
    // Metallic coffee-tray shield clang resonance
    const trayRings: readonly [number, number, number][] = [
      [518, 0.22, 0.085],
      [882, 0.18, 0.068],
      [1420, 0.14, 0.048],
    ];
    for (const [f, dur, g] of trayRings) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.988,
        duration: dur,
        type: 'triangle',
        gain: g,
        attack: 0.002,
        delay: 0.138,
      });
    }

    // 3. Comical heroic brass fanfare (F4 -> A4 -> C5 -> F5!)
    const heroBrass: readonly [number, number, number][] = [
      [349.23, 0.18, 0.095],
      [440.0, 0.275, 0.095],
      [523.25, 0.37, 0.105],
      [698.46, 0.48, 0.34],
    ];
    heroBrass.forEach(([f, d, dur], idx) => {
      const isLast = idx === heroBrass.length - 1;
      this.playTone({
        freq: f * j,
        endFreq: isLast ? f * j * 1.008 : f * j,
        duration: dur,
        type: 'sawtooth',
        gain: isLast ? 0.125 : 0.105,
        attack: 0.008,
        hold: isLast ? 0.14 : 0.03,
        delay: d,
        detune: 5,
        filterFreq: 760,
        peakFilterFreq: 2700,
        endFilterFreq: 1150,
        vibratoHz: isLast ? 7.2 : 0,
        vibratoDepth: isLast ? 7.5 : 0,
      });
      this.playTone({
        freq: f * j,
        duration: dur,
        type: 'triangle',
        gain: 0.088,
        attack: 0.007,
        delay: d,
        detune: -5,
      });
    });

    // 4. Comical ceramic coffee-cup & saucer clatter tumbling right alongside the fanfare!
    const clatters: readonly [number, number, number][] = [
      [2460, 3920, 0.175],
      [2890, 4560, 0.238],
      [2210, 3580, 0.31],
      [3140, 4840, 0.388],
    ];
    for (const [c1, c2, d] of clatters) {
      this.playTone({
        freq: c1 * j,
        endFreq: c1 * j * 0.99,
        duration: 0.052,
        type: 'sine',
        gain: 0.075,
        attack: 0.002,
        delay: d,
      });
      this.playTone({
        freq: c2 * j,
        duration: 0.038,
        type: 'triangle',
        gain: 0.048,
        attack: 0.002,
        delay: d + 0.003,
      });
      this.playNoise({
        duration: 0.018,
        gain: 0.085,
        attack: 0.002,
        filterFreq: 3400,
        filterType: 'bandpass',
        q: 2.5,
        delay: d,
      });
    }
  }

  /** Short-Seller Shark Cash-Drain Laser: Menacing Wall-Street stock-ticker alarm buzz + descending red-candle laser zzzap! */
  shortCrash(): void {
    if (!this.canTrigger('shortCrash', 120)) return;
    this.duckBgm(0.42, 0.44, 0.4);
    const j = this.jitter(0.025);

    // 1. Menacing Wall-Street stock-ticker alarm buzzes (3 sharp trading-floor warning ticks)
    const tickerAlarms: readonly [number, number][] = [
      [920, 0.0],
      [855, 0.068],
      [785, 0.136],
    ];
    for (const [f, d] of tickerAlarms) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.96,
        duration: 0.052,
        type: 'square',
        gain: 0.095,
        attack: 0.002,
        delay: d,
        filterFreq: 1750,
        filterType: 'bandpass',
        q: 2.6,
      });
      this.playNoise({
        duration: 0.015,
        gain: 0.125,
        attack: 0.002,
        filterFreq: 4500,
        filterType: 'highpass',
        delay: d,
      });
    }

    // 2. Descending red-candle market-crash laser ZZZAP!
    this.playTone({
      freq: 1620 * j,
      endFreq: 112 * j,
      duration: 0.35,
      type: 'sawtooth',
      gain: 0.165,
      attack: 0.004,
      delay: 0.16,
      filterFreq: 3600,
      endFilterFreq: 360,
      q: 3.4,
      vibratoHz: 34,
      vibratoDepth: 68,
    });
    this.playTone({
      freq: 810 * j,
      endFreq: 76 * j,
      duration: 0.32,
      type: 'square',
      gain: 0.105,
      attack: 0.004,
      delay: 0.165,
      filterFreq: 2200,
      endFilterFreq: 260,
      vibratoHz: 26,
      vibratoDepth: 42,
    });
    // Sub-bass cash-drain market crash thud + electric laser static crackle
    this.playTone({
      freq: 192 * j,
      endFreq: 44 * j,
      duration: 0.26,
      type: 'sine',
      gain: 0.21,
      attack: 0.004,
      delay: 0.18,
    });
    this.playNoise({
      duration: 0.28,
      gain: 0.125,
      attack: 0.005,
      filterFreq: 3500,
      endFilterFreq: 680,
      filterType: 'bandpass',
      q: 2.0,
      delay: 0.16,
    });
  }

  /** Tower Synergy Combo: Tiny, crisp, gentle electric harmonic sparkle chime (never noisy under rapid combat!) */
  synergyCombo(): void {
    if (!this.canTrigger('synergyCombo', 110)) return;
    const j = this.jitter(0.025);
    // Delicate electric micro-spark tick
    this.playNoise({
      duration: 0.012,
      gain: 0.022,
      attack: 0.002,
      filterFreq: 6400,
      filterType: 'highpass',
    });
    // Tiny ultra-crisp ascending electric harmonic fifth chime (E6 -> B6)
    this.playTone({
      freq: 1318.51 * j,
      endFreq: 1340 * j,
      duration: 0.062,
      type: 'sine',
      gain: 0.056,
      attack: 0.002,
    });
    this.playTone({
      freq: 1975.53 * j,
      endFreq: 2010 * j,
      duration: 0.105,
      type: 'sine',
      gain: 0.062,
      attack: 0.002,
      delay: 0.032,
    });
    this.playTone({
      freq: 2637.02 * j,
      duration: 0.075,
      type: 'triangle',
      gain: 0.024,
      attack: 0.002,
      delay: 0.036,
    });
  }

  /** Day 7 Rocket Thruster Test: Rumbling rocket ignition roar (filtered noise sweep + deep sub-bass ignition boom + sparkling plasma crackle!) */
  thrusterBlast(): void {
    if (!this.canTrigger('thrusterBlast', 180)) return;
    this.duckBgm(0.3, 0.72, 0.55);
    const j = this.jitter(0.03);

    // 1. Launch-clamp release clank + mission ignition relay click
    this.playTone({
      freq: 1480 * j,
      endFreq: 740 * j,
      duration: 0.034,
      type: 'triangle',
      gain: 0.11,
      attack: 0.002,
    });
    this.playNoise({
      duration: 0.032,
      gain: 0.18,
      attack: 0.002,
      filterFreq: 2600 * j,
      endFilterFreq: 900,
      filterType: 'bandpass',
      q: 2.2,
    });

    // 2. Deep colossal sub-bass rocket ignition BOOM!
    this.playTone({
      freq: 142 * j,
      endFreq: 30 * j,
      duration: 0.56,
      type: 'sine',
      gain: 0.31,
      attack: 0.004,
      hold: 0.08,
      delay: 0.024,
    });
    this.playTone({
      freq: 196 * j,
      endFreq: 46 * j,
      duration: 0.36,
      type: 'triangle',
      gain: 0.19,
      attack: 0.005,
      delay: 0.026,
      filterFreq: 360,
    });
    this.playTone({
      freq: 92 * j,
      endFreq: 38 * j,
      duration: 0.62,
      type: 'sawtooth',
      gain: 0.13,
      attack: 0.018,
      delay: 0.03,
      filterFreq: 220,
      peakFilterFreq: 540,
      endFilterFreq: 130,
    });

    // 3. Rumbling rocket exhaust roar (heavy lowpass rumble + screaming afterburner sweep!)
    this.playNoise({
      duration: 0.78,
      gain: 0.25,
      attack: 0.028,
      filterFreq: 190,
      peakFilterFreq: 960,
      endFilterFreq: 210,
      filterType: 'lowpass',
      q: 1.3,
      delay: 0.024,
    });
    this.playNoise({
      duration: 0.66,
      gain: 0.175,
      attack: 0.036,
      filterFreq: 680,
      peakFilterFreq: 3350,
      endFilterFreq: 760,
      filterType: 'bandpass',
      q: 1.6,
      delay: 0.036,
    });

    // 4. Sparkling plasma exhaust crackle (superheated ion snaps & fiery thruster sparks!)
    const plasmaSparks: readonly [number, number, number][] = [
      [3120, 0.09, 0.036],
      [4280, 0.16, 0.032],
      [2740, 0.23, 0.038],
      [4960, 0.31, 0.03],
      [3640, 0.39, 0.034],
      [5380, 0.47, 0.028],
      [3880, 0.56, 0.032],
    ];
    for (const [f, d, dur] of plasmaSparks) {
      this.playNoise({
        duration: 0.018,
        gain: 0.105,
        attack: 0.002,
        filterFreq: f * j,
        filterType: 'bandpass',
        q: 3.4,
        delay: d,
      });
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.72,
        duration: dur,
        type: 'sine',
        gain: 0.048,
        attack: 0.002,
        delay: d + 0.003,
      });
    }
  }

  /** AI Bot [4] Hallucination Swarm: Upbeat sci-fi holographic shimmer chime + rapid 4-tap digital hologram pop-in cascade + friendly robot beep-boop! */
  aiCloneSwarm(): void {
    if (!this.canTrigger('aiCloneSwarm', 180)) return;
    this.duckBgm(0.34, 0.6, 0.45);
    const j = this.jitter(0.02);

    // 1. Upbeat sci-fi holographic shimmer chime sweep
    this.playNoise({
      duration: 0.32,
      gain: 0.085,
      attack: 0.02,
      filterFreq: 1200,
      peakFilterFreq: 5400,
      endFilterFreq: 2200,
      filterType: 'bandpass',
      q: 3.2,
    });
    const shimmerChord = [523.25, 659.25, 783.99, 1174.66]; // C5 E5 G5 D6 sparkling Cadd9
    shimmerChord.forEach((n, idx) => {
      this.playTone({
        freq: n * j,
        endFreq: n * j * 1.01,
        duration: 0.28,
        type: 'sine',
        gain: 0.068,
        attack: 0.006,
        delay: idx * 0.022,
        vibratoHz: 8.5,
        vibratoDepth: 6,
      });
    });

    // 2. Rapid 4-tap digital hologram pop-in cascade (4 clones materializing!)
    const holoPops: readonly [number, number][] = [
      [523.25, 0.075],  // Clone 1: C5
      [659.25, 0.145],  // Clone 2: E5
      [783.99, 0.215],  // Clone 3: G5
      [1046.5, 0.285],  // Clone 4: C6
    ];
    for (const [f, d] of holoPops) {
      // Hologram materialize upward chirp pop
      this.playTone({
        freq: f * 0.68 * j,
        endFreq: f * j,
        duration: 0.068,
        type: 'triangle',
        gain: 0.125,
        attack: 0.002,
        delay: d,
        filterFreq: 3800,
      });
      // Crisp digital de-rez spark + high holographic bell ping
      this.playTone({
        freq: f * 2 * j,
        duration: 0.085,
        type: 'sine',
        gain: 0.056,
        attack: 0.002,
        delay: d + 0.008,
      });
      this.playNoise({
        duration: 0.016,
        gain: 0.075,
        attack: 0.002,
        filterFreq: 4800,
        filterType: 'highpass',
        delay: d,
      });
    }

    // 3. Friendly upbeat robot "beep-boop-ding!" sign-off
    const robotFinish: readonly [number, number, number][] = [
      [783.99, 0.37, 0.055],   // G5 "BEEP"
      [1046.5, 0.435, 0.058],  // C6 "BOOP"
      [1318.51, 0.505, 0.16],  // E6 friendly sparkle chime!
    ];
    robotFinish.forEach(([f, d, dur], idx) => {
      const isLast = idx === robotFinish.length - 1;
      this.playTone({
        freq: f * j,
        endFreq: f * j,
        duration: dur,
        type: isLast ? 'sine' : 'square',
        gain: isLast ? 0.115 : 0.072,
        attack: 0.002,
        hold: isLast ? 0.04 : dur * 0.5,
        delay: d,
        filterFreq: isLast ? undefined : 2400,
        filterType: isLast ? undefined : 'bandpass',
        q: isLast ? undefined : 2.8,
      });
      if (isLast) {
        this.playTone({
          freq: f * 2 * j,
          duration: 0.14,
          type: 'triangle',
          gain: 0.042,
          attack: 0.002,
          delay: d + 0.004,
        });
      }
    });
  }

  /** Orbital Regulator Freeze Ray: Descending crystalline sci-fi freeze ray beam (1400Hz -> 240Hz) + brittle ice-lock chime! */
  orbitalFreeze(): void {
    if (!this.canTrigger('orbitalFreeze', 120)) return;
    this.duckBgm(0.45, 0.38, 0.36);
    const j = this.jitter(0.02);

    // 1. Descending crystalline sci-fi freeze ray beam (1400Hz -> 240Hz)
    this.playTone({
      freq: 1400 * j,
      endFreq: 240 * j,
      duration: 0.3,
      type: 'sawtooth',
      gain: 0.135,
      attack: 0.004,
      filterFreq: 3400,
      endFilterFreq: 680,
      q: 2.8,
      vibratoHz: 28,
      vibratoDepth: 36,
    });
    // Crystalline upper-octave glassy laser sheen
    this.playTone({
      freq: 2800 * j,
      endFreq: 480 * j,
      duration: 0.28,
      type: 'sine',
      gain: 0.078,
      attack: 0.003,
      vibratoHz: 28,
      vibratoDepth: 48,
    });
    // Sub-zero cryogenic air hiss sweeping down
    this.playNoise({
      duration: 0.28,
      gain: 0.095,
      attack: 0.008,
      filterFreq: 5200,
      endFilterFreq: 1850,
      filterType: 'highpass',
    });

    // 2. Brittle ice-lock crystalline snap & frosted chimes!
    const lockDelay = 0.215;
    this.playNoise({
      duration: 0.026,
      gain: 0.16,
      attack: 0.002,
      filterFreq: 4600 * j,
      endFilterFreq: 2200,
      filterType: 'bandpass',
      q: 2.6,
      delay: lockDelay,
    });
    const icePartials: readonly [number, number, number, number][] = [
      [2349.32, 0.26, 0.095, 0.0],   // D7 crisp crystal chime
      [3135.96, 0.22, 0.078, 0.028], // G7 frosty lock harmonic
      [4186.01, 0.18, 0.052, 0.056], // C8 brittle icicle ring
      [5274.04, 0.14, 0.036, 0.078], // E8 high frozen sparkle
    ];
    for (const [f, dur, g, offset] of icePartials) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.994,
        duration: dur,
        type: 'sine',
        gain: g,
        attack: 0.002,
        delay: lockDelay + offset,
      });
    }
  }

  /** Paparazzi Drone: Brief whimsical high-pitched quadcopter rotor zip + crisp camera-shutter flash click! (lightweight & throttled) */
  droneBuzz(): void {
    if (!this.canTrigger('droneBuzz', 240)) return;
    const j = this.jitter(0.05);

    // 1. Brief whimsical high-pitched quadcopter rotor zip (lightweight, non-fatiguing)
    this.playTone({
      freq: 465 * j,
      endFreq: 710 * j,
      duration: 0.125,
      type: 'sawtooth',
      gain: 0.058,
      attack: 0.006,
      filterFreq: 1850,
      endFilterFreq: 2700,
      filterType: 'bandpass',
      q: 3.0,
      vibratoHz: 34,
      vibratoDepth: 32,
    });
    this.playTone({
      freq: 930 * j,
      endFreq: 1380 * j,
      duration: 0.11,
      type: 'triangle',
      gain: 0.036,
      attack: 0.005,
      delay: 0.006,
      vibratoHz: 34,
      vibratoDepth: 26,
    });

    // 2. Crisp miniature camera-shutter flash click!
    this.playNoise({
      duration: 0.018,
      gain: 0.125,
      attack: 0.002,
      filterFreq: 4200 * j,
      endFilterFreq: 1750,
      filterType: 'bandpass',
      q: 2.1,
      delay: 0.09,
    });
    this.playTone({
      freq: 3150 * j,
      endFreq: 3850 * j,
      duration: 0.032,
      type: 'sine',
      gain: 0.038,
      attack: 0.002,
      delay: 0.096,
    });
  }

  /** Boss Rush Start: Epic low brass war-horn + ascending gladiator drum-roll fanfare! */
  bossRushHorn(): void {
    if (!this.canTrigger('bossRushHorn', 350)) return;
    this.duckBgm(0.24, 1.08, 0.72);

    // 1. Ascending gladiator drum-roll fanfare (tightening snare + rising war-timpani crescendo!)
    const rollOffsets = [0.0, 0.068, 0.132, 0.19, 0.244, 0.292, 0.336, 0.376];
    rollOffsets.forEach((d, idx) => {
      const progress = idx / (rollOffsets.length - 1);
      const drumHz = 88 + progress * 64;
      this.playTone({
        freq: drumHz,
        endFreq: drumHz * 0.65,
        duration: 0.085,
        type: 'triangle',
        gain: 0.13 + progress * 0.09,
        attack: 0.003,
        delay: d,
        filterFreq: 420 + progress * 260,
      });
      this.playNoise({
        duration: 0.042,
        gain: 0.075 + progress * 0.065,
        attack: 0.002,
        filterFreq: 2100 + progress * 900,
        filterType: 'bandpass',
        q: 1.5,
        delay: d,
      });
    });

    // Colossal arena downbeat timpani crash + cymbal swell at 0.42s
    this.playTone({
      freq: 130.81,
      endFreq: 41.2,
      duration: 0.62,
      type: 'sine',
      gain: 0.31,
      attack: 0.004,
      delay: 0.42,
    });
    this.playNoise({
      duration: 0.54,
      gain: 0.145,
      attack: 0.006,
      filterFreq: 5200,
      endFilterFreq: 1900,
      filterType: 'highpass',
      delay: 0.42,
    });

    // 2. Epic low brass war-horn foundation (deep monumental C power-fifth drone)
    const warHorns: readonly {
      freq: number;
      gain: number;
      detune: number;
      delay: number;
      dur: number;
      fStart: number;
      fEnd: number;
    }[] = [
      { freq: 65.41, gain: 0.16, detune: -6, delay: 0.08, dur: 1.08, fStart: 220, fEnd: 780 },   // C2 thunder horn
      { freq: 98.0, gain: 0.135, detune: 5, delay: 0.1, dur: 1.06, fStart: 290, fEnd: 1120 },    // G2 fifth rumble
      { freq: 130.81, gain: 0.145, detune: -4, delay: 0.12, dur: 1.04, fStart: 360, fEnd: 1550 }, // C3 war-horn core
      { freq: 196.0, gain: 0.105, detune: 6, delay: 0.14, dur: 1.0, fStart: 480, fEnd: 1850 },   // G3 brass sheen
    ];
    for (const h of warHorns) {
      this.playTone({
        freq: h.freq,
        endFreq: h.freq * 1.003,
        duration: h.dur,
        type: 'sawtooth',
        gain: h.gain,
        attack: 0.065,
        hold: 0.32,
        delay: h.delay,
        detune: h.detune,
        filterFreq: h.fStart,
        peakFilterFreq: h.fEnd,
        endFilterFreq: h.fStart * 1.6,
        q: 1.5,
      });
    }

    // 3. Ascending gladiator brass trumpet fanfare call (C4 -> G4 -> Bb4 -> C5!)
    const fanfareNotes: readonly [number, number, number][] = [
      [261.63, 0.42, 0.14],  // C4
      [392.0, 0.545, 0.14],  // G4
      [466.16, 0.67, 0.14],  // Bb4 dramatic mixolydian gladiator lift
      [523.25, 0.8, 0.42],   // C5 triumphant war-horn climax!
    ];
    fanfareNotes.forEach(([f, d, dur], idx) => {
      const isLast = idx === fanfareNotes.length - 1;
      this.playTone({
        freq: f,
        endFreq: isLast ? f * 1.004 : f,
        duration: dur,
        type: 'sawtooth',
        gain: isLast ? 0.14 : 0.115,
        attack: 0.012,
        hold: isLast ? 0.18 : 0.04,
        delay: d,
        detune: 5,
        filterFreq: 760,
        peakFilterFreq: 2850,
        endFilterFreq: 1200,
        vibratoHz: isLast ? 5.8 : 0,
        vibratoDepth: isLast ? 5.5 : 0,
      });
      this.playTone({
        freq: f,
        duration: dur,
        type: 'triangle',
        gain: isLast ? 0.105 : 0.088,
        attack: 0.01,
        delay: d,
        detune: -5,
      });
    });
  }

  /** Lv.4 Tower Overclock: Exhilarating rising electric turbine charge-up + triumphant golden power-chord boom & electric sparkle! */
  overclockPower(): void {
    if (!this.canTrigger('overclockPower', 160)) return;
    this.duckBgm(0.32, 0.72, 0.52);
    const j = this.jitter(0.02);

    // 1. Exhilarating rising electric turbine charge-up (0.0s -> 0.27s)
    this.playTone({
      freq: 160 * j,
      endFreq: 1320 * j,
      duration: 0.27,
      type: 'sawtooth',
      gain: 0.125,
      attack: 0.012,
      filterFreq: 520,
      endFilterFreq: 4200,
      filterType: 'bandpass',
      q: 2.6,
      vibratoHz: 22,
      vibratoDepth: 34,
    });
    this.playTone({
      freq: 320 * j,
      endFreq: 2640 * j,
      duration: 0.26,
      type: 'triangle',
      gain: 0.072,
      attack: 0.015,
      delay: 0.008,
      vibratoHz: 26,
      vibratoDepth: 48,
    });
    this.playNoise({
      duration: 0.26,
      gain: 0.11,
      attack: 0.02,
      filterFreq: 480,
      endFilterFreq: 5200,
      filterType: 'bandpass',
      q: 2.2,
    });
    // Accelerating high-voltage relay charge clicks locking into overdrive
    const chargeClicks = [0.02, 0.095, 0.16, 0.215];
    chargeClicks.forEach((d, idx) => {
      this.playTone({
        freq: (620 + idx * 240) * j,
        endFreq: (960 + idx * 320) * j,
        duration: 0.024,
        type: 'square',
        gain: 0.055 + idx * 0.01,
        attack: 0.002,
        delay: d,
        filterFreq: 2400 + idx * 450,
        filterType: 'bandpass',
        q: 2.8,
      });
    });

    // 2. Triumphant golden power-chord boom! (at 0.27s)
    const drop = 0.27;
    this.playTone({
      freq: 155 * j,
      endFreq: 38 * j,
      duration: 0.42,
      type: 'sine',
      gain: 0.3,
      attack: 0.003,
      delay: drop,
    });
    this.playTone({
      freq: 340 * j,
      endFreq: 86 * j,
      duration: 0.11,
      type: 'triangle',
      gain: 0.175,
      attack: 0.002,
      delay: drop,
    });
    const powerChord: readonly [number, number, number][] = [
      [293.66, 0.105, -0.25], // D4
      [440.0, 0.095, 0.25],   // A4
      [587.33, 0.1, -0.35],   // D5
      [739.99, 0.088, 0.35],  // F#5 bright major third
      [880.0, 0.082, 0.0],    // A5 golden power crown
    ];
    for (const [f, g, pan] of powerChord) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.004,
        duration: 0.5,
        type: 'sawtooth',
        gain: g,
        attack: 0.008,
        hold: 0.16,
        delay: drop,
        detune: pan >= 0 ? 6 : -6,
        pan,
        filterFreq: 980,
        peakFilterFreq: 3800,
        endFilterFreq: 1350,
        q: 1.5,
      });
      this.playTone({
        freq: f * j,
        duration: 0.46,
        type: 'triangle',
        gain: g * 0.72,
        attack: 0.006,
        delay: drop,
        pan: -pan,
      });
    }

    // 3. Electric golden sparkle cascade & high-voltage plasma crackles!
    const sparkles: readonly [number, number, number][] = [
      [1174.66, 0.305, -0.45], // D6
      [1479.98, 0.358, 0.45],  // F#6
      [1760.0, 0.412, -0.35],  // A6
      [2349.32, 0.468, 0.35],  // D7
    ];
    for (const [f, d, pan] of sparkles) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.01,
        duration: 0.2,
        type: 'sine',
        gain: 0.068,
        attack: 0.002,
        delay: d,
        pan,
        vibratoHz: 8.5,
        vibratoDepth: 6,
      });
      this.playNoise({
        duration: 0.022,
        gain: 0.075,
        attack: 0.002,
        delay: d,
        pan: -pan,
        filterFreq: 5600,
        filterType: 'highpass',
      });
    }
  }

  /** Hype Beacon Lv.3A Aura Pulse: Warm resonant neon-broadcast chime + subtle upward shimmer sweep! */
  beaconPulse(): void {
    if (!this.canTrigger('beaconPulse', 220)) return;
    const j = this.jitter(0.015);

    // 1. Warm resonant neon-broadcast chime (lush A-Major broadcast bell triad)
    this.playTone({
      freq: 220.0 * j, // A3 warm neon tube sub-hum body
      duration: 0.34,
      type: 'sine',
      gain: 0.072,
      attack: 0.018,
    });
    const broadcastNotes: readonly [number, number, number, number][] = [
      [440.0, 0.0, 0.32, -0.22],   // A4 warm resonant fundamental
      [659.25, 0.024, 0.3, 0.22],  // E5 broadcast fifth
      [1108.73, 0.052, 0.28, 0.0], // C#6 glowing neon sheen
    ];
    for (const [f, d, dur, pan] of broadcastNotes) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.004,
        duration: dur,
        type: 'sine',
        gain: 0.078,
        attack: 0.006,
        delay: d,
        pan,
        vibratoHz: 6.2,
        vibratoDepth: 3.5,
      });
      this.playTone({
        freq: f * j,
        duration: dur * 0.72,
        type: 'triangle',
        gain: 0.036,
        attack: 0.005,
        delay: d,
        detune: 4,
        pan: -pan,
        filterFreq: 2400,
      });
    }

    // 2. Subtle upward neon shimmer sweep!
    this.playNoise({
      duration: 0.24,
      gain: 0.042,
      attack: 0.025,
      delay: 0.03,
      filterFreq: 1200,
      peakFilterFreq: 4800,
      endFilterFreq: 2200,
      filterType: 'bandpass',
      q: 3.2,
    });
    const shimmerPings: readonly [number, number, number][] = [
      [1318.51, 0.085, -0.34], // E6
      [1760.0, 0.132, 0.34],   // A6
      [2217.46, 0.18, 0.0],    // C#7
    ];
    for (const [f, d, pan] of shimmerPings) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.015,
        duration: 0.14,
        type: 'sine',
        gain: 0.034,
        attack: 0.004,
        delay: d,
        pan,
      });
    }
  }

  /** Day 8 Server Kill-Switch: Dramatic VHS tape-rewind warble + heavy electric breaker power-cut zap + glitchy digital scatter! */
  killswitchZap(): void {
    if (!this.canTrigger('killswitchZap', 200)) return;
    this.duckBgm(0.24, 0.78, 0.56);
    const j = this.jitter(0.025);

    // 1. Dramatic VHS tape-rewind warble (0.0s -> 0.22s)
    this.playTone({
      freq: 290 * j,
      endFreq: 1460 * j,
      duration: 0.145,
      type: 'sawtooth',
      gain: 0.12,
      attack: 0.008,
      filterFreq: 1650,
      endFilterFreq: 3200,
      filterType: 'bandpass',
      q: 2.8,
      vibratoHz: 26,
      vibratoDepth: 64,
    });
    this.playTone({
      freq: 1460 * j,
      endFreq: 780 * j,
      duration: 0.082,
      type: 'triangle',
      gain: 0.11,
      attack: 0.004,
      delay: 0.135,
      filterFreq: 2400,
      endFilterFreq: 1100,
      filterType: 'bandpass',
      q: 2.4,
      vibratoHz: 30,
      vibratoDepth: 72,
    });
    // Motorized VHS cassette tape-transport whir
    this.playNoise({
      duration: 0.21,
      gain: 0.09,
      attack: 0.012,
      filterFreq: 950,
      peakFilterFreq: 3600,
      endFilterFreq: 1400,
      filterType: 'bandpass',
      q: 2.5,
    });

    // 2. Heavy electric breaker power-cut ZAP! (at 0.215s)
    const cut = 0.215;
    // Heavy industrial breaker lever metallic CLUNK
    this.playTone({
      freq: 245 * j,
      endFreq: 54 * j,
      duration: 0.085,
      type: 'triangle',
      gain: 0.22,
      attack: 0.002,
      delay: cut,
    });
    this.playNoise({
      duration: 0.028,
      gain: 0.22,
      attack: 0.002,
      delay: cut,
      filterFreq: 3200 * j,
      endFilterFreq: 980,
      filterType: 'bandpass',
      q: 2.0,
    });
    // Colossal power-cut voltage drop & electric arc zap
    this.playTone({
      freq: 1320 * j,
      endFreq: 56 * j,
      duration: 0.34,
      type: 'sawtooth',
      gain: 0.165,
      attack: 0.003,
      delay: cut + 0.01,
      filterFreq: 3800,
      endFilterFreq: 260,
      q: 3.2,
      vibratoHz: 38,
      vibratoDepth: 74,
    });
    this.playTone({
      freq: 660 * j,
      endFreq: 38 * j,
      duration: 0.32,
      type: 'square',
      gain: 0.105,
      attack: 0.003,
      delay: cut + 0.014,
      filterFreq: 2200,
      endFilterFreq: 220,
    });
    this.playTone({
      freq: 142 * j,
      endFreq: 28 * j,
      duration: 0.38,
      type: 'sine',
      gain: 0.28,
      attack: 0.004,
      delay: cut + 0.008,
    });
    this.playNoise({
      duration: 0.26,
      gain: 0.145,
      attack: 0.004,
      delay: cut + 0.01,
      filterFreq: 4200,
      endFilterFreq: 520,
      filterType: 'bandpass',
      q: 1.8,
    });

    // 3. Glitchy stereo digital scatter shards! (0.29s -> 0.58s)
    const shards: readonly [number, number, number, number][] = [
      [2180, 0.295, 0.036, -0.58],
      [940, 0.342, 0.032, 0.54],
      [3120, 0.388, 0.034, -0.46],
      [1480, 0.435, 0.03, 0.6],
      [2640, 0.482, 0.028, -0.38],
      [680, 0.532, 0.044, 0.32],
    ];
    for (const [f, d, dur, pan] of shards) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.78,
        duration: dur,
        type: 'square',
        gain: 0.068,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: f * 1.4,
        filterType: 'bandpass',
        q: 4.2,
      });
      this.playNoise({
        duration: 0.014,
        gain: 0.062,
        attack: 0.002,
        delay: d,
        pan: -pan,
        filterFreq: 5800,
        filterType: 'highpass',
      });
    }
  }

  /** Day 8 Boss The Algorithm: Eerie iridescent sci-fi harmonic triad + robotic glitch-stutter pulse! */
  algoScramble(): void {
    if (!this.canTrigger('algoScramble', 160)) return;
    this.duckBgm(0.34, 0.58, 0.46);
    const j = this.jitter(0.02);

    // 1. Eerie iridescent sci-fi harmonic triad (unsettling shimmering F# augmented + tritone sheen!)
    const eerieTriad: readonly [number, number, number][] = [
      [369.99, 0.095, -0.42], // F#4
      [466.16, 0.088, 0.42],  // Bb4 eerie augmented third
      [587.33, 0.085, -0.24], // D5 eerie augmented fifth
      [739.99, 0.068, 0.32],  // F#5 glassy upper octave
      [1046.5, 0.048, 0.0],   // C6 iridescent tritone shimmer!
    ];
    eerieTriad.forEach(([f, g, pan], idx) => {
      this.playTone({
        freq: f * j,
        endFreq: f * j * (idx % 2 === 0 ? 1.012 : 0.988),
        duration: 0.44,
        type: idx < 3 ? 'triangle' : 'sine',
        gain: g,
        attack: 0.022,
        hold: 0.14,
        delay: idx * 0.016,
        detune: idx % 2 === 0 ? 8 : -8,
        pan,
        filterFreq: 950,
        peakFilterFreq: 3800,
        endFilterFreq: 1200,
        filterType: 'bandpass',
        q: 2.2,
        vibratoHz: 7.6,
        vibratoDepth: 7.5,
      });
    });

    // Iridescent phase-sweep data shimmer breath
    this.playNoise({
      duration: 0.36,
      gain: 0.078,
      attack: 0.02,
      filterFreq: 1100,
      peakFilterFreq: 4800,
      endFilterFreq: 1500,
      filterType: 'bandpass',
      q: 3.4,
    });

    // 2. Robotic glitch-stutter pulse (5 quantized vocoder-gate stutters + algorithmic lock-in sub!)
    const glitchStutters: readonly [number, number, number][] = [
      [880.0, 0.12, -0.5],
      [739.99, 0.178, 0.5],
      [1174.66, 0.236, -0.45],
      [622.25, 0.294, 0.45],
      [493.88, 0.352, 0.0],
    ];
    for (const [f, d, pan] of glitchStutters) {
      this.playTone({
        freq: f * j,
        endFreq: f * j,
        duration: 0.042,
        type: 'square',
        gain: 0.078,
        attack: 0.002,
        hold: 0.022,
        delay: d,
        pan,
        filterFreq: f * 2.2,
        filterType: 'bandpass',
        q: 4.0,
      });
      this.playNoise({
        duration: 0.016,
        gain: 0.068,
        attack: 0.002,
        delay: d,
        pan: -pan,
        filterFreq: 5200,
        filterType: 'highpass',
      });
    }
    // Ominous algorithmic lock-in sub-pulse
    this.playTone({
      freq: 124 * j,
      endFreq: 46 * j,
      duration: 0.24,
      type: 'sine',
      gain: 0.2,
      attack: 0.004,
      delay: 0.345,
    });
  }

  /** Hero Lv.3 / Lv.5 Milestone Talents: Uplifting heroic 4-note brass-bell level-up fanfare! */
  heroMilestone(): void {
    if (!this.canTrigger('heroMilestone', 150)) return;
    this.duckBgm(0.36, 0.72, 0.52);
    const j = this.jitter(0.015);

    // 1. Uplifting heroic 4-note brass-bell fanfare (A4 -> C#5 -> E5 -> A5 in triumphant A-Major!)
    const notes: readonly [number, number, number][] = [
      [440.0, 0.0, 0.12],    // A4
      [554.37, 0.088, 0.12], // C#5
      [659.25, 0.176, 0.13], // E5
      [880.0, 0.275, 0.48],  // A5 triumphant crowning peak!
    ];
    notes.forEach(([f, d, dur], idx) => {
      const isLast = idx === notes.length - 1;
      // Warm heroic detuned brass lead
      this.playTone({
        freq: f * j,
        endFreq: isLast ? f * j * 1.004 : f * j,
        duration: dur,
        type: 'sawtooth',
        gain: isLast ? 0.125 : 0.098,
        attack: 0.008,
        hold: isLast ? 0.18 : 0.03,
        delay: d,
        detune: 5,
        pan: -0.15,
        filterFreq: 780,
        peakFilterFreq: 3150,
        endFilterFreq: 1280,
        q: 1.4,
        vibratoHz: isLast ? 5.6 : 0,
        vibratoDepth: isLast ? 5.0 : 0,
        vibratoDelay: 0.08,
      });
      // Gleaming heroic bell body
      this.playTone({
        freq: f * j,
        duration: dur * 1.06,
        type: 'triangle',
        gain: isLast ? 0.12 : 0.095,
        attack: 0.004,
        delay: d,
        detune: -5,
        pan: 0.15,
        filterFreq: 4200,
      });
      // Crisp celebratory octave bell ring
      this.playTone({
        freq: f * 2 * j,
        duration: isLast ? 0.36 : 0.11,
        type: 'sine',
        gain: isLast ? 0.068 : 0.044,
        attack: 0.002,
        delay: d + 0.004,
      });
      // Crystalline 3rd-harmonic bell glint on crowning note
      if (isLast) {
        this.playTone({
          freq: f * 3 * j,
          duration: 0.24,
          type: 'sine',
          gain: 0.028,
          attack: 0.002,
          delay: d + 0.006,
        });
      }
    });

    // 2. Heroic A-Major brass-chime foundation & sparkling milestone shimmer tail on beat 4
    const peakDelay = 0.275;
    const triadBed: readonly [number, number, number][] = [
      [220.0, 0.11, 0.0],    // A3 warm heroic bass
      [329.63, 0.082, -0.3], // E4 brass fifth
      [554.37, 0.075, 0.3],  // C#5 radiant major third
    ];
    for (const [f, g, pan] of triadBed) {
      this.playTone({
        freq: f * j,
        duration: 0.44,
        type: 'triangle',
        gain: g,
        attack: 0.012,
        delay: peakDelay,
        pan,
      });
    }
    const milestoneSparkles: readonly [number, number, number][] = [
      [1318.51, 0.34, -0.4], // E6
      [1760.0, 0.4, 0.4],    // A6
      [2217.46, 0.46, 0.0],  // C#7
    ];
    for (const [f, d, pan] of milestoneSparkles) {
      this.playTone({
        freq: f * j,
        duration: 0.22,
        type: 'sine',
        gain: 0.04,
        attack: 0.004,
        delay: d,
        pan,
        vibratoHz: 7.5,
        vibratoDepth: 5.5,
      });
    }
  }

  /** Cartoon boing spring + tiny heroic kazoo/trumpet fanfare! */
  internSave(): void {
    if (!this.canTrigger('internSave', 200)) return;
    this.duckBgm(0.35, 0.65, 0.5);
    // 1. Bouncy cartoon boing spring (intern jumping into the line of fire!)
    this.playTone({
      freq: 165,
      endFreq: 530,
      duration: 0.28,
      type: 'triangle',
      gain: 0.19,
      attack: 0.005,
      vibratoHz: 18,
      vibratoDepth: 56,
    });
    this.playTone({
      freq: 330,
      endFreq: 780,
      duration: 0.22,
      type: 'sine',
      gain: 0.09,
      attack: 0.005,
      vibratoHz: 18,
      vibratoDepth: 64,
    });

    // 2. Tiny heroic kazoo / scrappy toy-trumpet fanfare (C5 - C5 - E5 - G5!)
    const fanfare: readonly [number, number, number][] = [
      [523.25, 0.19, 0.09],
      [523.25, 0.295, 0.09],
      [659.25, 0.4, 0.11],
      [783.99, 0.525, 0.34],
    ];
    fanfare.forEach(([f, d, dur], idx) => {
      const isLast = idx === fanfare.length - 1;
      // Nasal buzzing kazoo voice
      this.playTone({
        freq: f,
        endFreq: isLast ? f * 1.008 : f,
        duration: dur,
        type: 'sawtooth',
        gain: isLast ? 0.125 : 0.105,
        attack: 0.008,
        hold: isLast ? 0.14 : 0.03,
        delay: d,
        filterFreq: 1450,
        filterType: 'bandpass',
        q: 3.1,
        vibratoHz: isLast ? 7.5 : 0,
        vibratoDepth: isLast ? 9 : 0,
      });
      // Toy-trumpet bright harmonic sparkle
      this.playTone({
        freq: f,
        duration: dur,
        type: 'triangle',
        gain: 0.085,
        attack: 0.008,
        delay: d,
      });
    });
  }

  /** Cheeky rapid 3-coin shopping-app bargain chime! */
  temuDiscount(): void {
    if (!this.canTrigger('temuDiscount', 70)) return;
    const j = this.jitter(0.025);
    // Bargain sticker peel/pop + rapid 3-coin ascending shopping-app jingle!
    this.playNoise({
      duration: 0.018,
      gain: 0.075,
      attack: 0.002,
      filterFreq: 4200,
      filterType: 'highpass',
    });
    const pings = [1046.5, 1318.51, 1760.0]; // C6 -> E6 -> A6 cheeky deal chime
    pings.forEach((f, idx) => {
      const d = idx * 0.052;
      const isLast = idx === pings.length - 1;
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.015,
        duration: isLast ? 0.18 : 0.085,
        type: 'sine',
        gain: isLast ? 0.135 : 0.11,
        attack: 0.002,
        delay: d,
      });
      this.playTone({
        freq: f * 2 * j,
        duration: isLast ? 0.12 : 0.055,
        type: 'triangle',
        gain: 0.042,
        attack: 0.002,
        delay: d + 0.004,
      });
    });
  }

  alarmSiren(): void {
    if (!this.canTrigger('alarmSiren', 320)) return;
    for (let i = 0; i < 3; i++) {
      const delay = i * 0.19;
      this.playTone({
        freq: 590,
        endFreq: 960,
        duration: 0.15,
        type: 'sawtooth',
        gain: 0.14,
        delay,
        filterFreq: 1450,
        filterType: 'bandpass',
        q: 1.6,
      });
      this.playTone({
        freq: 295,
        endFreq: 480,
        duration: 0.15,
        type: 'triangle',
        gain: 0.08,
        delay,
      });
    }
  }

  waveHorn(): void {
    // Heroic medieval castle warhorn fifth
    const layers: readonly [number, number, number, number, number][] = [
      [146.83, 220.0, 0.24, 0.13, 0],
      [220.0, 293.66, 0.34, 0.14, 0.13],
      [293.66, 369.99, 0.36, 0.11, 0.15],
    ];
    for (const [f1, f2, dur, gain, delay] of layers) {
      this.playTone({
        freq: f1,
        endFreq: f2,
        duration: dur,
        type: 'sawtooth',
        gain,
        attack: 0.035,
        delay,
        detune: 4,
        filterFreq: 520,
        endFilterFreq: 1650,
      });
      this.playTone({
        freq: f1,
        endFreq: f2,
        duration: dur,
        type: 'triangle',
        gain: gain * 0.75,
        attack: 0.03,
        delay,
        detune: -4,
      });
    }
  }

  victory(): void {
    this.duckBgm(0.25, 0.9, 0.7);
    // Triumphant medieval castle brass & chime fanfare
    const lead = [523.25, 659.25, 783.99, 1046.5];
    const harmony = [392.0, 523.25, 659.25, 783.99];
    lead.forEach((n, idx) => {
      const delay = idx * 0.115;
      const dur = idx === lead.length - 1 ? 0.48 : 0.22;
      this.playTone({ freq: n, duration: dur, type: 'triangle', gain: 0.15, attack: 0.015, delay });
      this.playTone({
        freq: harmony[idx],
        duration: dur,
        type: 'sawtooth',
        gain: 0.075,
        attack: 0.02,
        delay,
        filterFreq: 1500,
      });
    });
    // Celebratory final timpani + bright sparkle
    this.playTone({ freq: 130.81, endFreq: 65.4, duration: 0.35, type: 'sine', gain: 0.22, delay: 0.345 });
    this.playTone({ freq: 2093.0, duration: 0.28, type: 'sine', gain: 0.06, delay: 0.36 });
  }

  defeat(): void {
    this.playEndingJingle('defeat');
  }

  achievement(): void {
    if (!this.canTrigger('achievement', 120)) return;
    this.duckBgm(0.55, 0.36, 0.42);
    // Bright celebratory 4-note sparkling trophy arpeggio (C5-E5-G5-C6) + shimmering harmonic tail
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      const delay = idx * 0.068;
      const isLast = idx === notes.length - 1;
      this.playTone({
        freq: n,
        endFreq: n * 1.004,
        duration: isLast ? 0.42 : 0.16,
        type: 'triangle',
        gain: isLast ? 0.16 : 0.125,
        attack: 0.005,
        delay,
        filterFreq: 3800,
      });
      this.playTone({
        freq: n * 2,
        duration: isLast ? 0.34 : 0.12,
        type: 'sine',
        gain: isLast ? 0.068 : 0.042,
        attack: 0.004,
        delay: delay + 0.008,
      });
    });
    this.playTone({
      freq: 783.99,
      duration: 0.36,
      type: 'triangle',
      gain: 0.065,
      attack: 0.012,
      delay: 0.204,
      detune: 4,
    });
    const sparkles = [1318.51, 1567.98, 2093.0];
    sparkles.forEach((n, idx) => {
      this.playTone({
        freq: n,
        duration: 0.24 + idx * 0.04,
        type: 'sine',
        gain: idx === 2 ? 0.042 : 0.036,
        attack: 0.01,
        delay: 0.248 + idx * 0.048,
        vibratoHz: 7.5,
        vibratoDepth: 6,
      });
    });
    this.playNoise({
      duration: 0.075,
      gain: 0.024,
      filterFreq: 6800,
      filterType: 'highpass',
      delay: 0.21,
    });
  }

  policyPick(): void {
    if (!this.canTrigger('policyPick', 80)) return;
    this.duckBgm(0.52, 0.28, 0.35);
    const j = this.jitter(0.025);
    // 1. Heavy boardroom wax-seal stamp thump + parchment press
    this.playTone({
      freq: 155 * j,
      endFreq: 48 * j,
      duration: 0.13,
      type: 'sine',
      gain: 0.25,
      attack: 0.003,
    });
    this.playTone({
      freq: 290 * j,
      endFreq: 112 * j,
      duration: 0.065,
      type: 'triangle',
      gain: 0.16,
      attack: 0.003,
    });
    this.playNoise({
      duration: 0.035,
      gain: 0.16,
      attack: 0.002,
      filterFreq: 1350 * j,
      endFilterFreq: 420,
      filterType: 'bandpass',
      q: 1.8,
    });
    this.playNoise({
      duration: 0.055,
      gain: 0.048,
      attack: 0.005,
      filterFreq: 2600,
      endFilterFreq: 900,
      filterType: 'bandpass',
      q: 1.3,
      delay: 0.015,
    });
    // 2. Crisp triumphant brass fifth chime (D4 -> A4 + bright D5/A5 chime crown)
    this.playTone({
      freq: 293.66,
      endFreq: 295.0,
      duration: 0.19,
      type: 'sawtooth',
      gain: 0.105,
      attack: 0.014,
      delay: 0.075,
      detune: 4,
      filterFreq: 720,
      endFilterFreq: 1900,
    });
    this.playTone({
      freq: 293.66,
      duration: 0.18,
      type: 'triangle',
      gain: 0.09,
      attack: 0.01,
      delay: 0.075,
      detune: -4,
    });
    this.playTone({
      freq: 440.0,
      endFreq: 442.0,
      duration: 0.34,
      type: 'sawtooth',
      gain: 0.125,
      attack: 0.015,
      delay: 0.155,
      detune: 5,
      filterFreq: 860,
      endFilterFreq: 2250,
    });
    this.playTone({
      freq: 440.0,
      duration: 0.34,
      type: 'triangle',
      gain: 0.1,
      attack: 0.012,
      delay: 0.155,
      detune: -5,
    });
    this.playTone({
      freq: 587.33,
      duration: 0.24,
      type: 'sine',
      gain: 0.062,
      attack: 0.006,
      delay: 0.155,
    });
    this.playTone({
      freq: 880.0,
      duration: 0.28,
      type: 'sine',
      gain: 0.07,
      attack: 0.005,
      delay: 0.165,
    });
  }

  inspect(): void {
    if (!this.canTrigger('inspect', 55)) return;
    const j = this.jitter(0.04);
    // Subtle, warm wooden parchment tap (gentle and never intrusive)
    this.playTone({
      freq: 410 * j,
      endFreq: 265 * j,
      duration: 0.042,
      type: 'triangle',
      gain: 0.068,
      attack: 0.003,
      filterFreq: 1200,
    });
    this.playTone({
      freq: 820 * j,
      endFreq: 690 * j,
      duration: 0.028,
      type: 'sine',
      gain: 0.032,
      attack: 0.002,
      delay: 0.004,
    });
    this.playNoise({
      duration: 0.034,
      gain: 0.03,
      attack: 0.004,
      filterFreq: 1950 * j,
      endFilterFreq: 950,
      filterType: 'bandpass',
      q: 1.6,
      delay: 0.005,
    });
  }

  error(): void {
    if (!this.canTrigger('error', 90)) return;
    const j = this.jitter(0.025);
    // Soft low double-buzz for unaffordable / locked actions
    this.playTone({
      freq: 185 * j,
      endFreq: 172 * j,
      duration: 0.07,
      type: 'sawtooth',
      gain: 0.085,
      attack: 0.006,
      filterFreq: 520,
      endFilterFreq: 320,
    });
    this.playTone({
      freq: 185 * j,
      endFreq: 172 * j,
      duration: 0.072,
      type: 'triangle',
      gain: 0.08,
      attack: 0.005,
    });
    this.playTone({
      freq: 152 * j,
      endFreq: 132 * j,
      duration: 0.105,
      type: 'sawtooth',
      gain: 0.095,
      attack: 0.006,
      delay: 0.088,
      filterFreq: 460,
      endFilterFreq: 260,
    });
    this.playTone({
      freq: 152 * j,
      endFreq: 132 * j,
      duration: 0.105,
      type: 'triangle',
      gain: 0.09,
      attack: 0.005,
      delay: 0.088,
    });
  }

  bossSpawn(): void {
    if (!this.canTrigger('bossSpawn', 400)) return;
    this.duckBgm(0.28, 0.95, 0.75);
    // 1. Ominous war timpani pickup & colossal rumble downbeat
    this.playTone({
      freq: 98,
      endFreq: 72,
      duration: 0.13,
      type: 'sine',
      gain: 0.19,
      attack: 0.005,
      delay: 0,
    });
    this.playTone({
      freq: 108,
      endFreq: 76,
      duration: 0.13,
      type: 'sine',
      gain: 0.22,
      attack: 0.005,
      delay: 0.095,
    });
    this.playTone({
      freq: 112,
      endFreq: 38,
      duration: 0.68,
      type: 'sine',
      gain: 0.3,
      attack: 0.006,
      delay: 0.19,
    });
    this.playTone({
      freq: 73.42,
      endFreq: 52,
      duration: 0.58,
      type: 'triangle',
      gain: 0.15,
      attack: 0.008,
      delay: 0.19,
      filterFreq: 240,
    });
    this.playNoise({
      duration: 0.45,
      gain: 0.16,
      attack: 0.01,
      filterFreq: 340,
      endFilterFreq: 95,
      filterType: 'lowpass',
      delay: 0.19,
    });
    this.playTone({
      freq: 96,
      endFreq: 42,
      duration: 0.55,
      type: 'sine',
      gain: 0.23,
      attack: 0.008,
      delay: 0.72,
    });

    // 2. Dramatic low brass EU regulatory horn chord (ominous D minor + regal fifth)
    const brassVoices: readonly {
      freq: number;
      gain: number;
      attack: number;
      delay: number;
      duration: number;
      detune: number;
      filterStart: number;
      filterEnd: number;
      vibrato?: boolean;
    }[] = [
      { freq: 73.42, gain: 0.15, attack: 0.07, delay: 0.18, duration: 1.05, detune: -6, filterStart: 260, filterEnd: 780 },
      { freq: 146.83, gain: 0.135, attack: 0.06, delay: 0.18, duration: 1.05, detune: 5, filterStart: 340, filterEnd: 1350 },
      { freq: 174.61, gain: 0.09, attack: 0.09, delay: 0.2, duration: 1.0, detune: 7, filterStart: 380, filterEnd: 1200, vibrato: true },
      { freq: 220.0, gain: 0.115, attack: 0.07, delay: 0.18, duration: 1.05, detune: -5, filterStart: 420, filterEnd: 1600 },
      { freq: 293.66, gain: 0.075, attack: 0.08, delay: 0.22, duration: 0.82, detune: 3, filterStart: 520, filterEnd: 1700, vibrato: true },
    ];
    for (const v of brassVoices) {
      this.playTone({
        freq: v.freq,
        endFreq: v.freq * 0.996,
        duration: v.duration,
        type: 'sawtooth',
        gain: v.gain,
        attack: v.attack,
        delay: v.delay,
        detune: v.detune,
        filterFreq: v.filterStart,
        endFilterFreq: v.filterEnd,
        vibratoHz: v.vibrato ? 4.2 : 0,
        vibratoDepth: v.vibrato ? 3.5 : 0,
      });
    }
    this.playTone({
      freq: 146.83,
      duration: 1.0,
      type: 'triangle',
      gain: 0.11,
      attack: 0.05,
      delay: 0.18,
    });
    this.playTone({
      freq: 220.0,
      duration: 0.96,
      type: 'triangle',
      gain: 0.08,
      attack: 0.06,
      delay: 0.19,
    });
  }

  /** Undercover Mole Reveal: Iconic dramatic spy-alert "!" stinger (sharp rising octave E5 -> E6 brass/square ping + crisp shimmer, 180ms throttle!) */
  moleReveal(): void {
    if (!this.canTrigger('moleReveal', 180)) return;
    this.duckBgm(0.48, 0.28, 0.34);
    const j = this.jitter(0.015);

    // 1. Razor-sharp spy-alert attack transient ("!")
    this.playNoise({
      duration: 0.015,
      gain: 0.105,
      attack: 0.002,
      filterFreq: 4800,
      filterType: 'highpass',
    });
    this.playTone({
      freq: 1975.53 * j,
      endFreq: 1318.51 * j,
      duration: 0.022,
      type: 'triangle',
      gain: 0.085,
      attack: 0.002,
    });

    // 2. Iconic rising octave brass/square ping: biting E5 (659.25 Hz) -> piercing E6 (1318.51 Hz)!
    // E5 staccato launch hit
    this.playTone({
      freq: 659.25 * j,
      endFreq: 659.25 * j * 1.015,
      duration: 0.062,
      type: 'square',
      gain: 0.105,
      attack: 0.002,
      hold: 0.024,
      pan: -0.14,
      filterFreq: 2600,
      peakFilterFreq: 4200,
      endFilterFreq: 1800,
      q: 1.8,
    });
    this.playTone({
      freq: 659.25 * j,
      endFreq: 1318.51 * j,
      duration: 0.056,
      type: 'sawtooth',
      gain: 0.115,
      attack: 0.002,
      detune: 5,
      pan: 0.14,
      filterFreq: 1650,
      endFilterFreq: 4200,
      q: 1.6,
    });

    // E6 dramatic crowning spy-alert ring
    const peakDelay = 0.048;
    this.playTone({
      freq: 1318.51 * j,
      endFreq: 1318.51 * j * 1.004,
      duration: 0.29,
      type: 'square',
      gain: 0.112,
      attack: 0.002,
      hold: 0.085,
      delay: peakDelay,
      pan: -0.12,
      filterFreq: 3400,
      peakFilterFreq: 5200,
      endFilterFreq: 1650,
      q: 1.9,
    });
    this.playTone({
      freq: 1318.51 * j,
      endFreq: 1318.51 * j * 1.003,
      duration: 0.31,
      type: 'sawtooth',
      gain: 0.122,
      attack: 0.003,
      hold: 0.09,
      delay: peakDelay,
      detune: 5,
      pan: 0.12,
      filterFreq: 1950,
      peakFilterFreq: 4500,
      endFilterFreq: 1450,
      q: 1.5,
      vibratoHz: 9.5,
      vibratoDepth: 7,
      vibratoDelay: 0.06,
    });
    // Punchy brass octave + fifth tension underneath (E5 + B5)
    this.playTone({
      freq: 659.25 * j,
      duration: 0.23,
      type: 'sawtooth',
      gain: 0.072,
      attack: 0.003,
      delay: peakDelay,
      detune: -5,
      filterFreq: 1550,
      endFilterFreq: 720,
    });
    this.playTone({
      freq: 987.77 * j,
      duration: 0.17,
      type: 'triangle',
      gain: 0.056,
      attack: 0.003,
      delay: peakDelay + 0.004,
      filterFreq: 2600,
    });

    // 3. Brief crisp spotlight-reveal shimmer tail (E7 + B7 crystalline glints)
    this.playTone({
      freq: 2637.02 * j,
      duration: 0.19,
      type: 'sine',
      gain: 0.048,
      attack: 0.002,
      delay: peakDelay + 0.01,
      pan: -0.34,
      vibratoHz: 8.5,
      vibratoDepth: 5.5,
    });
    this.playTone({
      freq: 3951.07 * j,
      duration: 0.14,
      type: 'sine',
      gain: 0.026,
      attack: 0.002,
      delay: peakDelay + 0.028,
      pan: 0.34,
    });
    this.playNoise({
      duration: 0.1,
      gain: 0.036,
      attack: 0.004,
      delay: peakDelay + 0.006,
      filterFreq: 6200,
      filterType: 'highpass',
    });
  }

  /** Scandal Billboard Truck Pop-Out: Crunchy armored-truck smash (low chassis impact boom + metallic rattle burst + comical brief double car-horn Bb4/D5 honk!) */
  truckCrash(): void {
    if (!this.canTrigger('truckCrash', 180)) return;
    this.duckBgm(0.32, 0.58, 0.48);
    const j = this.jitter(0.025);

    // 1. Low heavy armored-chassis impact BOOM + crumple punch
    this.playTone({
      freq: 128 * j,
      endFreq: 34 * j,
      duration: 0.42,
      type: 'sine',
      gain: 0.3,
      attack: 0.003,
    });
    this.playTone({
      freq: 215 * j,
      endFreq: 58 * j,
      duration: 0.26,
      type: 'triangle',
      gain: 0.19,
      attack: 0.003,
      filterFreq: 680,
      endFilterFreq: 160,
    });
    this.playNoise({
      duration: 0.24,
      gain: 0.24,
      attack: 0.002,
      filterFreq: 1850,
      endFilterFreq: 260,
      filterType: 'lowpass',
      q: 1.5,
    });

    // 2. Metallic sheet-metal / billboard-frame rattle burst
    const metalClangs: readonly [number, number, number, number, number][] = [
      [368, 0.26, 0.105, 0.0, -0.34],
      [612, 0.23, 0.09, 0.006, 0.36],
      [985, 0.2, 0.072, 0.012, -0.4],
      [1540, 0.16, 0.055, 0.018, 0.42],
      [2390, 0.12, 0.038, 0.024, -0.24],
    ];
    for (const [f, dur, g, d, pan] of metalClangs) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.96,
        duration: dur,
        type: 'sawtooth',
        gain: g,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: 2800,
        endFilterFreq: 680,
      });
    }
    // Bouncing hubcap & tailgate debris rattle ticks as 3 Copycat Devs spill out!
    const clatterTicks: readonly [number, number, number][] = [
      [2150, 0.052, -0.46],
      [1680, 0.092, 0.44],
      [2520, 0.128, -0.32],
      [1420, 0.162, 0.38],
      [1940, 0.205, -0.2],
    ];
    for (const [f, d, pan] of clatterTicks) {
      this.playNoise({
        duration: 0.028,
        gain: 0.125,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: f,
        endFilterFreq: f * 0.55,
        filterType: 'bandpass',
        q: 2.8,
      });
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.86,
        duration: 0.036,
        type: 'triangle',
        gain: 0.055,
        attack: 0.002,
        delay: d,
        pan: -pan,
      });
    }

    // 3. Comical brief double car-horn "BEEP-BEEP!" (dual-tone Bb4 466.16 Hz + D5 587.33 Hz)
    const honks: readonly { delay: number; duration: number; hold: number; droop: number }[] = [
      { delay: 0.165, duration: 0.105, hold: 0.062, droop: 0.996 },
      { delay: 0.305, duration: 0.165, hold: 0.095, droop: 0.984 },
    ];
    const hornNotes: readonly [number, number, number][] = [
      [466.16, -0.14, 5],  // Bb4
      [587.33, 0.14, -5],  // D5
    ];
    for (const h of honks) {
      for (const [f, pan, detune] of hornNotes) {
        // Nasal dual-klaxon brass horn core
        this.playTone({
          freq: f * j,
          endFreq: f * j * h.droop,
          glideDelay: h.hold,
          duration: h.duration,
          type: 'sawtooth',
          gain: 0.115,
          attack: 0.006,
          hold: h.hold,
          delay: h.delay,
          detune,
          pan,
          filterFreq: 1450,
          peakFilterFreq: 2150,
          endFilterFreq: 1150,
          filterType: 'bandpass',
          q: 2.0,
        });
        // Cheeky honking square-reed buzz layer
        this.playTone({
          freq: f * j,
          endFreq: f * j * h.droop,
          glideDelay: h.hold,
          duration: h.duration,
          type: 'square',
          gain: 0.058,
          attack: 0.005,
          hold: h.hold,
          delay: h.delay,
          detune: -detune,
          pan,
          filterFreq: 1900,
          endFilterFreq: 1100,
        });
      }
    }
  }

  /** 10x / 25x / 50x Hype Combo Milestone: Exhilarating rising pitch-stepped arcade combo jackpot fanfare (crisp marimba/gold-coin arpeggio + sparkle!) */
  comboMilestone(tier = 1): void {
    if (!this.canTrigger('comboMilestone', 140)) return;
    const safeTier = Number.isFinite(tier) ? Math.max(1, Math.min(5, Math.floor(tier))) : 1;
    const semitoneShift = Math.min(7, (safeTier - 1) * 2);
    const pitchScale = Math.pow(2, semitoneShift / 12);
    this.duckBgm(0.44, 0.46 + safeTier * 0.05, 0.42);
    const j = this.jitter(0.01);

    // 1. Crisp wooden-marimba + arcade gold-coin rising arpeggio (expands with tier!)
    const baseNotes: readonly number[] =
      safeTier === 1
        ? [523.25, 659.25, 783.99, 1046.5] // C5 -> E5 -> G5 -> C6
        : safeTier === 2
          ? [523.25, 659.25, 783.99, 1046.5, 1318.51] // +2st: D5 -> F#5 -> A5 -> D6 -> F#6
          : [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]; // +4st+: E5 -> G#5 -> B5 -> E6 -> G#6 -> B6

    const stepGap = 0.052;
    baseNotes.forEach((rawFreq, idx) => {
      const f = rawFreq * pitchScale * j;
      const d = idx * stepGap;
      const isLast = idx === baseNotes.length - 1;
      const pan = isLast ? 0 : idx % 2 === 0 ? -0.28 : 0.28;

      // Crisp marimba bar fundamental
      this.playTone({
        freq: f,
        endFreq: isLast ? f * 1.005 : f,
        duration: isLast ? 0.36 : 0.125,
        type: 'triangle',
        gain: isLast ? 0.145 : 0.125,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: 3600,
      });
      // Authentic marimba woody mallet 4th-harmonic knock
      this.playTone({
        freq: Math.min(8200, f * 4),
        duration: 0.018,
        type: 'sine',
        gain: 0.042,
        attack: 0.002,
        delay: d,
        pan,
      });
      // Bright arcade gold-coin octave ping
      this.playTone({
        freq: Math.min(6400, f * 2),
        endFreq: Math.min(6500, f * 2 * 1.008),
        duration: isLast ? 0.32 : 0.095,
        type: 'sine',
        gain: isLast ? 0.082 : 0.052,
        attack: 0.002,
        delay: d + 0.004,
        pan: -pan * 0.7,
      });
    });

    // 2. Crowning jackpot chord cushion + glittering sparkle cascade on the peak note
    const peakDelay = (baseNotes.length - 1) * stepGap;
    const triadBed: readonly [number, number, number][] = [
      [523.25 * 0.5, 0.095, 0.0],   // Warm tonic bass
      [659.25, 0.068, -0.28],       // Radiant major third
      [783.99, 0.068, 0.28],        // Bright fifth
    ];
    for (const [rawFreq, g, pan] of triadBed) {
      this.playTone({
        freq: rawFreq * pitchScale * j,
        duration: 0.36,
        type: 'triangle',
        gain: g,
        attack: 0.008,
        delay: peakDelay,
        pan,
      });
    }
    if (safeTier >= 2) {
      // Extra arcade jackpot bass pop for 25x / 50x+ tiers
      this.playTone({
        freq: 130.81 * pitchScale * j,
        endFreq: 65.4 * pitchScale * j,
        duration: 0.2,
        type: 'sine',
        gain: 0.16,
        attack: 0.003,
        delay: peakDelay,
      });
    }

    const sparkles: readonly [number, number, number][] =
      safeTier >= 2
        ? [
            [1567.98, 0.032, -0.42],
            [2093.0, 0.072, 0.42],
            [2637.02, 0.114, -0.3],
            [3135.96, 0.158, 0.26],
          ]
        : [
            [1567.98, 0.036, -0.38],
            [2093.0, 0.082, 0.38],
            [2637.02, 0.128, 0.0],
          ];
    for (const [rawFreq, offset, pan] of sparkles) {
      this.playTone({
        freq: Math.min(6200, rawFreq * pitchScale * j),
        duration: 0.21,
        type: 'sine',
        gain: 0.042,
        attack: 0.003,
        delay: peakDelay + offset,
        pan,
        vibratoHz: 8.5,
        vibratoDepth: 6,
      });
    }
    this.playNoise({
      duration: 0.085,
      gain: 0.03,
      attack: 0.004,
      delay: peakDelay + 0.01,
      filterFreq: 6800,
      filterType: 'highpass',
    });
  }

  /** PR Relic Equip: Tactile luxurious velvet-case clasp click + warm crystalline 2-note golden chime! */
  relicEquip(): void {
    if (!this.canTrigger('relicEquip', 90)) return;
    this.duckBgm(0.58, 0.32, 0.36);
    const j = this.jitter(0.015);

    // 1. Tactile velvet-case clasp click (damped plush thud + crisp two-stage brass latch "tik-CLACK!")
    // Soft plush velvet case body thump
    this.playTone({
      freq: 195 * j,
      endFreq: 86 * j,
      duration: 0.056,
      type: 'sine',
      gain: 0.145,
      attack: 0.002,
    });
    // Latch stage 1: delicate brass pin release tick (0.000s)
    this.playNoise({
      duration: 0.012,
      gain: 0.11,
      attack: 0.002,
      filterFreq: 3800,
      endFilterFreq: 1800,
      filterType: 'bandpass',
      q: 2.8,
      pan: -0.1,
    });
    this.playTone({
      freq: 2450 * j,
      endFreq: 1520 * j,
      duration: 0.016,
      type: 'triangle',
      gain: 0.072,
      attack: 0.002,
      pan: -0.1,
    });
    // Latch stage 2: solid luxury clasp snap shut (0.034s)
    this.playTone({
      freq: 340 * j,
      endFreq: 145 * j,
      duration: 0.034,
      type: 'triangle',
      gain: 0.13,
      attack: 0.002,
      delay: 0.034,
      filterFreq: 1450,
    });
    this.playNoise({
      duration: 0.018,
      gain: 0.145,
      attack: 0.002,
      delay: 0.034,
      filterFreq: 4600,
      endFilterFreq: 2100,
      filterType: 'bandpass',
      q: 2.4,
      pan: 0.1,
    });
    this.playTone({
      freq: 3120 * j,
      endFreq: 2680 * j,
      duration: 0.028,
      type: 'sine',
      gain: 0.058,
      attack: 0.002,
      delay: 0.034,
      pan: 0.12,
    });

    // 2. Warm crystalline 2-note golden chime (noble rising fifth: A5 880 Hz -> E6 1318.51 Hz!)
    const chime1 = 0.078;
    const chime2 = 0.168;

    // Golden Note 1 (A5)
    this.playTone({
      freq: 880.0 * j,
      duration: 0.28,
      type: 'sine',
      gain: 0.135,
      attack: 0.004,
      delay: chime1,
      pan: -0.18,
    });
    this.playTone({
      freq: 880.0 * j,
      duration: 0.22,
      type: 'triangle',
      gain: 0.062,
      attack: 0.004,
      delay: chime1,
      pan: 0.14,
      filterFreq: 2400,
      endFilterFreq: 1100,
    });
    this.playTone({
      freq: 1760.0 * j,
      duration: 0.22,
      type: 'sine',
      gain: 0.05,
      attack: 0.003,
      delay: chime1 + 0.004,
      pan: 0.24,
    });
    this.playTone({
      freq: 2640.0 * j,
      duration: 0.14,
      type: 'sine',
      gain: 0.022,
      attack: 0.002,
      delay: chime1 + 0.006,
      pan: -0.28,
    });

    // Golden Note 2 (E6) + warm velvety A-Major cushion & diamond crystal glints
    this.playTone({
      freq: 1318.51 * j,
      endFreq: 1318.51 * j * 1.002,
      duration: 0.5,
      type: 'sine',
      gain: 0.148,
      attack: 0.004,
      delay: chime2,
      pan: 0.16,
      vibratoHz: 6.2,
      vibratoDepth: 3.5,
      vibratoDelay: 0.1,
    });
    this.playTone({
      freq: 1318.51 * j,
      duration: 0.42,
      type: 'triangle',
      gain: 0.062,
      attack: 0.004,
      delay: chime2,
      pan: -0.14,
      filterFreq: 3000,
      endFilterFreq: 1200,
    });
    const warmBed: readonly [number, number, number][] = [
      [440.0, 0.054, -0.24],   // A4 velvety tonic warmth
      [554.37, 0.048, 0.24],   // C#5 golden major third glow
    ];
    for (const [f, g, pan] of warmBed) {
      this.playTone({
        freq: f * j,
        duration: 0.44,
        type: 'sine',
        gain: g,
        attack: 0.014,
        delay: chime2,
        pan,
      });
    }
    this.playTone({
      freq: 2637.02 * j,
      duration: 0.3,
      type: 'sine',
      gain: 0.042,
      attack: 0.003,
      delay: chime2 + 0.004,
      pan: -0.34,
      vibratoHz: 7.4,
      vibratoDepth: 4.5,
    });
    this.playTone({
      freq: 3520.0 * j,
      duration: 0.24,
      type: 'sine',
      gain: 0.026,
      attack: 0.003,
      delay: chime2 + 0.044,
      pan: 0.34,
    });
    this.playNoise({
      duration: 0.065,
      gain: 0.018,
      attack: 0.004,
      delay: chime2 + 0.004,
      filterFreq: 7200,
      filterType: 'highpass',
    });
  }

  /** Day 9 Jackpot Slot Machine: 5 rapid mechanical slot-reel ticks -> ecstatic ringing brass casino-jackpot bell + cascading coin shower! */
  slotJackpot(): void {
    if (!this.canTrigger('slotJackpot', 180)) return;
    this.duckBgm(0.28, 0.9, 0.56);
    const j = this.jitter(0.02);

    // 1. 5 rapid mechanical slot-reel spinning ticks (tactile ratchet teeth clicking into place!)
    const reelTicks: readonly [number, number, number][] = [
      [0.0, 920, -0.32],
      [0.056, 1020, 0.3],
      [0.114, 1140, -0.26],
      [0.174, 1280, 0.24],
      [0.238, 1480, 0.0], // 5th tick locks in the 7-7-7!
    ];
    reelTicks.forEach(([d, freq, pan], idx) => {
      const isFinalLock = idx === 4;
      this.playNoise({
        duration: isFinalLock ? 0.026 : 0.016,
        gain: isFinalLock ? 0.19 : 0.145,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: (3200 + idx * 320) * j,
        endFilterFreq: 1150,
        filterType: 'bandpass',
        q: 2.3,
      });
      this.playTone({
        freq: freq * j,
        endFreq: freq * 0.45 * j,
        duration: isFinalLock ? 0.042 : 0.024,
        type: 'triangle',
        gain: isFinalLock ? 0.16 : 0.115,
        attack: 0.002,
        delay: d,
        pan,
      });
    });

    // 2. Ecstatic ringing brass casino-jackpot alarm bell! (rapid 6-strike Vegas bell + triumphant brass triad!)
    const bellStart = 0.295;
    for (let strike = 0; strike < 6; strike++) {
      const d = bellStart + strike * 0.068;
      const pan = strike % 2 === 0 ? -0.24 : 0.24;
      const isLast = strike === 5;
      // Bright brass alarm bell core + authentic inharmonic metallic dome partials
      this.playTone({
        freq: 1760.0 * j, // A6 bright casino bell dome
        endFreq: 1768.0 * j,
        duration: isLast ? 0.34 : 0.11,
        type: 'sine',
        gain: isLast ? 0.145 : 0.125,
        attack: 0.002,
        delay: d,
        pan,
      });
      this.playTone({
        freq: 2637.02 * j, // E7 brilliant bell ring
        duration: isLast ? 0.28 : 0.088,
        type: 'sine',
        gain: 0.082,
        attack: 0.002,
        delay: d,
        pan: -pan,
      });
      this.playTone({
        freq: 4848.0 * j, // Metallic brass dome clapper ping (~2.755x)
        duration: isLast ? 0.16 : 0.052,
        type: 'triangle',
        gain: 0.046,
        attack: 0.002,
        delay: d,
        pan,
      });
    }
    // Triumphant Las Vegas big-band brass fanfare hit crowning the jackpot!
    const brassChord: readonly [number, number, number][] = [
      [440.0, 0.095, -0.32],  // A4
      [554.37, 0.085, 0.32],  // C#5
      [659.25, 0.085, -0.18], // E5
      [880.0, 0.092, 0.18],   // A5
    ];
    for (const [f, g, pan] of brassChord) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.004,
        duration: 0.44,
        type: 'sawtooth',
        gain: g,
        attack: 0.01,
        hold: 0.14,
        delay: bellStart + 0.02,
        detune: pan > 0 ? 5 : -5,
        pan,
        filterFreq: 860,
        peakFilterFreq: 3400,
        endFilterFreq: 1200,
        q: 1.5,
      });
    }

    // 3. Cascading stereo gold-coin shower clattering into the metal tray!
    const coins: readonly [number, number, number][] = [
      [1975.53, 0.38, -0.52],
      [2349.32, 0.435, 0.48],
      [2637.02, 0.482, -0.38],
      [2093.0, 0.532, 0.56],
      [3135.96, 0.578, -0.46],
      [2637.02, 0.625, 0.34],
      [3520.0, 0.674, -0.28],
      [2793.83, 0.725, 0.44],
      [3951.07, 0.778, -0.22],
      [3135.96, 0.835, 0.18],
    ];
    for (const [f, d, pan] of coins) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.012,
        duration: 0.11,
        type: 'sine',
        gain: 0.064,
        attack: 0.002,
        delay: d,
        pan,
      });
      this.playTone({
        freq: Math.min(7800, f * 2 * j),
        duration: 0.055,
        type: 'triangle',
        gain: 0.026,
        attack: 0.002,
        delay: d + 0.003,
        pan: -pan * 0.6,
      });
    }
  }

  /** Day 10 Zeus Cloud Strike: Monumental crack of celestial sky-lightning (high-voltage snap + rolling deep thunder rumble + shimmering golden chime)! */
  zeusThunder(): void {
    if (!this.canTrigger('zeusThunder', 200)) return;
    this.duckBgm(0.22, 0.96, 0.65);
    const j = this.jitter(0.025);

    // 1. Crisp High-Voltage Celestial Lightning Crack & Electric Arc Snap (0.00s -> 0.18s)
    this.playNoise({
      duration: 0.048,
      gain: 0.29,
      attack: 0.002,
      filterFreq: 5200,
      endFilterFreq: 1650,
      filterType: 'highpass',
    });
    this.playNoise({
      duration: 0.14,
      gain: 0.24,
      attack: 0.002,
      delay: 0.008,
      filterFreq: 3600,
      peakFilterFreq: 6400,
      endFilterFreq: 900,
      filterType: 'bandpass',
      q: 1.5,
    });
    // Jagged stereo sky-bolt electric arc snaps
    const arcs: readonly [number, number, number, number][] = [
      [3280, 620, 0.0, -0.45],
      [4420, 980, 0.032, 0.48],
      [2560, 440, 0.072, -0.35],
    ];
    for (const [f1, f2, d, pan] of arcs) {
      this.playTone({
        freq: f1 * j,
        endFreq: f2 * j,
        duration: 0.062,
        type: 'sawtooth',
        gain: 0.135,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: 4200,
        endFilterFreq: 680,
        vibratoHz: 42,
        vibratoDepth: 95,
      });
    }

    // 2. Monumental Rolling Deep Thunder Rumble (colossal sub-drop + stereo echoing cloud booms!)
    this.playTone({
      freq: 148 * j,
      endFreq: 24 * j,
      duration: 0.78,
      type: 'sine',
      gain: 0.32,
      attack: 0.004,
      delay: 0.015,
    });
    this.playTone({
      freq: 108 * j,
      endFreq: 32 * j,
      duration: 0.65,
      type: 'triangle',
      gain: 0.18,
      attack: 0.006,
      delay: 0.02,
      filterFreq: 260,
    });
    // Rolling stereo thunder waves echoing across Olympus!
    const thunderWaves: readonly [number, number, number, number, number][] = [
      [0.03, 0.68, 0.26, 620, 0.0],
      [0.19, 0.74, 0.21, 440, -0.52],
      [0.37, 0.76, 0.18, 360, 0.52],
      [0.58, 0.62, 0.13, 280, -0.28],
    ];
    for (const [d, dur, g, cutoff, pan] of thunderWaves) {
      this.playNoise({
        duration: dur,
        gain: g,
        attack: 0.025,
        delay: d,
        pan,
        filterFreq: cutoff,
        peakFilterFreq: cutoff * 1.45,
        endFilterFreq: 75,
        filterType: 'lowpass',
        q: 1.4,
      });
    }

    // 3. Shimmering Golden Celestial Chime (radiant E-Major / G-Major Olympian harp-chime bloom!)
    const divineChimes: readonly [number, number, number, number][] = [
      [659.25, 0.12, 0.52, -0.34],  // E5
      [987.77, 0.165, 0.5, 0.34],   // B5
      [1318.51, 0.215, 0.52, -0.22], // E6
      [1661.22, 0.268, 0.48, 0.26],  // G#6 radiant golden major third
      [1975.53, 0.325, 0.46, -0.14], // B6
      [2637.02, 0.388, 0.44, 0.0],   // E7 celestial halo crown!
    ];
    for (const [f, d, dur, pan] of divineChimes) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.003,
        duration: dur,
        type: 'sine',
        gain: 0.072,
        attack: 0.005,
        delay: d,
        pan,
        vibratoHz: 6.4,
        vibratoDepth: 4.5,
      });
      this.playTone({
        freq: f * j,
        duration: dur * 0.68,
        type: 'triangle',
        gain: 0.032,
        attack: 0.004,
        delay: d,
        pan: -pan * 0.7,
        filterFreq: 3800,
      });
    }
  }

  /** VC Whale [4] Hostile Buyout: Brisk cash-register Ka-Ching! + fluttering fanned hundred-dollar bills + triumphant golden chord! */
  buyoutCash(): void {
    if (!this.canTrigger('buyoutCash', 180)) return;
    this.duckBgm(0.32, 0.78, 0.5);
    const j = this.jitter(0.018);

    // 1. Brisk Cash-Register "Ka-Ching!"
    this.playCashRegister(0, 1.12);

    // 2. Fluttering cascade of fanned crisp hundred-dollar bills! (6 rapid stereo paper-riffle snaps)
    const billFlaps: readonly [number, number, number][] = [
      [0.115, 2400, -0.46],
      [0.162, 2750, -0.26],
      [0.208, 3050, -0.06],
      [0.252, 2850, 0.14],
      [0.296, 3250, 0.34],
      [0.342, 3550, 0.5],
    ];
    for (const [d, cutoff, pan] of billFlaps) {
      this.playNoise({
        duration: 0.044,
        gain: 0.145,
        attack: 0.004,
        delay: d,
        pan,
        filterFreq: cutoff * j,
        peakFilterFreq: cutoff * 1.45 * j,
        endFilterFreq: 960,
        filterType: 'bandpass',
        q: 2.1,
      });
      this.playTone({
        freq: 360 * j,
        endFreq: 195 * j,
        duration: 0.022,
        type: 'triangle',
        gain: 0.045,
        attack: 0.002,
        delay: d,
        pan,
      });
    }

    // 3. Triumphant Golden Billionaire Chord (lush brass + shimmering major-9th golden chime!)
    const chordDelay = 0.24;
    const goldenBrass: readonly [number, number, number][] = [
      [261.63, 0.105, 0.0],   // C4 rich tonic anchor
      [329.63, 0.088, -0.32], // E4
      [392.0, 0.09, 0.32],    // G4
      [493.88, 0.072, -0.2],  // B4 plush major-7th wealth
      [587.33, 0.082, 0.2],   // D5 golden major-9th brilliance
    ];
    for (const [f, g, pan] of goldenBrass) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.003,
        duration: 0.56,
        type: 'sawtooth',
        gain: g,
        attack: 0.016,
        hold: 0.18,
        delay: chordDelay,
        detune: pan >= 0 ? 5 : -5,
        pan,
        filterFreq: 760,
        peakFilterFreq: 3150,
        endFilterFreq: 1180,
        q: 1.4,
      });
      this.playTone({
        freq: f * j,
        duration: 0.52,
        type: 'triangle',
        gain: g * 0.65,
        attack: 0.012,
        delay: chordDelay,
        pan: -pan * 0.6,
      });
    }
    // Diamond-trimmed golden sparkle arpeggio on top of the chord
    const goldSparkles: readonly [number, number, number][] = [
      [1046.5, 0.26, -0.38],  // C6
      [1318.51, 0.315, 0.38], // E6
      [1567.98, 0.37, -0.26], // G6
      [2093.0, 0.425, 0.26],  // C7
      [2349.32, 0.48, 0.0],   // D7
    ];
    for (const [f, d, pan] of goldSparkles) {
      this.playTone({
        freq: f * j,
        duration: 0.26,
        type: 'sine',
        gain: 0.056,
        attack: 0.003,
        delay: d,
        pan,
        vibratoHz: 7.2,
        vibratoDepth: 4.5,
      });
    }
  }

  /** Day 9 Boss Loaded Dice: Tactile rattling wooden/ivory dice shake + double casino-table bounce clatter + cheeky jazz brass hit! */
  dealerDice(): void {
    if (!this.canTrigger('dealerDice', 160)) return;
    this.duckBgm(0.38, 0.58, 0.45);
    const j = this.jitter(0.03);

    // 1. Tactile rattling wooden/ivory dice shake in leather cup (5 brisk hollow clicks!)
    const shakeClicks: readonly [number, number, number][] = [
      [0.0, 2180, -0.34],
      [0.034, 2640, 0.28],
      [0.066, 1980, -0.22],
      [0.098, 2890, 0.32],
      [0.132, 2360, -0.16],
    ];
    for (const [d, f, pan] of shakeClicks) {
      this.playTone({
        freq: f * j,
        endFreq: f * 0.62 * j,
        duration: 0.018,
        type: 'triangle',
        gain: 0.115,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: f * 1.1,
        filterType: 'bandpass',
        q: 3.4,
      });
      this.playNoise({
        duration: 0.014,
        gain: 0.12,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: f * 1.45,
        endFilterFreq: f * 0.7,
        filterType: 'bandpass',
        q: 2.8,
      });
    }

    // 2. Double casino-table bounce clatter (green-felt mahogany table thump + crisp ivory bounce clicks!)
    const bounces: readonly { delay: number; gain: number; pitch: number; pan: number }[] = [
      { delay: 0.178, gain: 1.0, pitch: 1.0, pan: -0.2 },
      { delay: 0.264, gain: 0.78, pitch: 1.12, pan: 0.24 },
      { delay: 0.326, gain: 0.48, pitch: 1.24, pan: 0.12 }, // tiny final loaded-die settle!
    ];
    for (const b of bounces) {
      // Mahogany felt-table warm body thud
      this.playTone({
        freq: 210 * b.pitch * j,
        endFreq: 78 * j,
        duration: 0.048,
        type: 'sine',
        gain: 0.155 * b.gain,
        attack: 0.002,
        delay: b.delay,
        pan: b.pan,
      });
      // Pair of ivory dice clacking together on impact
      this.playTone({
        freq: 2740 * b.pitch * j,
        endFreq: 1840 * b.pitch * j,
        duration: 0.022,
        type: 'triangle',
        gain: 0.13 * b.gain,
        attack: 0.002,
        delay: b.delay,
        pan: b.pan,
        filterFreq: 2600,
        filterType: 'bandpass',
        q: 3.6,
      });
      this.playNoise({
        duration: 0.02,
        gain: 0.14 * b.gain,
        attack: 0.002,
        delay: b.delay + 0.005,
        pan: -b.pan * 0.5,
        filterFreq: 3900 * b.pitch,
        endFilterFreq: 1500,
        filterType: 'bandpass',
        q: 2.5,
      });
    }

    // 3. Cheeky Vegas Jazz Brass Hit! ("ba-DWAH!" sassy A7#9 muted big-band sting!)
    const pickupDelay = 0.355;
    const stabDelay = 0.425;
    // Quick sassy jazz pickup blip (A4)
    this.playTone({
      freq: 440.0 * j,
      endFreq: 466.16 * j,
      duration: 0.058,
      type: 'sawtooth',
      gain: 0.095,
      attack: 0.004,
      delay: pickupDelay,
      filterFreq: 950,
      peakFilterFreq: 2550,
      endFilterFreq: 1100,
    });
    // Punchy sassy Vegas A7#9 brass section stab with cheeky swagger droop!
    const jazzStab: readonly [number, number, number][] = [
      [220.0, 0.115, 0.0],    // A3 root
      [277.18, 0.095, -0.34], // C#4 major third
      [392.0, 0.092, 0.34],   // G4 dominant seventh
      [523.25, 0.1, -0.18],   // C5 spicy #9 jazz bite!
      [659.25, 0.088, 0.22],  // E5 brass top sheen
    ];
    for (const [f, g, pan] of jazzStab) {
      this.playTone({
        freq: f * 0.985 * j,
        endFreq: f * 0.972 * j,
        glideDelay: 0.09,
        duration: 0.24,
        type: 'sawtooth',
        gain: g,
        attack: 0.006,
        hold: 0.08,
        delay: stabDelay,
        detune: pan >= 0 ? 5 : -5,
        pan,
        filterFreq: 640,
        peakFilterFreq: 3250,
        endFilterFreq: 860,
        q: 2.0,
      });
    }
  }

  /** Day 11 Asset Freeze: Crystalline frost-wave crackle + sharp glassy freeze-lock chord (B5-D6-F#6-B6) + sub-bass ice slam! */
  cryoFreeze(): void {
    if (!this.canTrigger('cryoFreeze', 160)) return;
    this.duckBgm(0.32, 0.72, 0.48);
    const j = this.jitter(0.018);

    // 1. Crystalline Frost-Wave Crackle sweeping rapidly outward in stereo (0.00s -> 0.22s)
    this.playNoise({
      duration: 0.22,
      gain: 0.165,
      attack: 0.004,
      filterFreq: 3600,
      peakFilterFreq: 7600,
      endFilterFreq: 2100,
      filterType: 'bandpass',
      q: 1.9,
    });
    this.playNoise({
      duration: 0.16,
      gain: 0.12,
      attack: 0.003,
      delay: 0.02,
      filterFreq: 6800,
      endFilterFreq: 3400,
      filterType: 'highpass',
    });
    // Rapid crystalline frost-fracture crackle pops racing across the frozen vault
    const crackles: readonly [number, number, number][] = [
      [0.0, 3420, -0.52],
      [0.028, 4180, 0.46],
      [0.056, 3760, -0.34],
      [0.084, 4920, 0.36],
      [0.112, 4460, -0.22],
      [0.138, 5380, 0.24],
    ];
    for (const [d, f, pan] of crackles) {
      this.playTone({
        freq: f * j,
        endFreq: f * 0.72 * j,
        duration: 0.026,
        type: 'triangle',
        gain: 0.072,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: f * 1.15,
        filterType: 'bandpass',
        q: 3.4,
      });
      this.playNoise({
        duration: 0.018,
        gain: 0.11,
        attack: 0.002,
        delay: d,
        pan,
        filterFreq: 5600 * j,
        endFilterFreq: 2400,
        filterType: 'bandpass',
        q: 2.5,
      });
    }

    // 2. Sub-Bass Glacier Ice Slam! (0.075s heavy cryogenic impact lock)
    const slamDelay = 0.075;
    this.playTone({
      freq: 142 * j,
      endFreq: 28 * j,
      duration: 0.46,
      type: 'sine',
      gain: 0.29,
      attack: 0.003,
      delay: slamDelay,
    });
    this.playTone({
      freq: 98 * j,
      endFreq: 34 * j,
      duration: 0.36,
      type: 'triangle',
      gain: 0.165,
      attack: 0.004,
      delay: slamDelay,
      filterFreq: 320,
    });
    this.playNoise({
      duration: 0.14,
      gain: 0.2,
      attack: 0.002,
      delay: slamDelay,
      filterFreq: 1450,
      endFilterFreq: 180,
      filterType: 'lowpass',
    });

    // 3. Sharp Glassy Freeze-Lock Chord (B5 - D6 - F#6 - B6) with sparkling icicle halo!
    const freezeChord: readonly [number, number, number, number][] = [
      [987.77, 0.082, 0.56, -0.4],  // B5
      [1174.66, 0.106, 0.54, 0.4],  // D6
      [1479.98, 0.132, 0.52, -0.24], // F#6
      [1975.53, 0.158, 0.54, 0.24],  // B6 sharp glassy freeze-lock crown!
    ];
    for (const [f, d, dur, pan] of freezeChord) {
      // Pure ringing crystal glass fundamental
      this.playTone({
        freq: f * j,
        endFreq: f * j * 0.996,
        duration: dur,
        type: 'sine',
        gain: 0.105,
        attack: 0.002,
        delay: d,
        pan,
        vibratoHz: 6.2,
        vibratoDepth: 3.5,
      });
      // Brittle glassy transient attack
      this.playTone({
        freq: f * j,
        duration: dur * 0.42,
        type: 'triangle',
        gain: 0.056,
        attack: 0.002,
        delay: d,
        pan: -pan * 0.7,
        filterFreq: 5200,
        endFilterFreq: 2100,
      });
      // Sparkling upper-octave icicle shimmer partial
      this.playTone({
        freq: Math.min(7800, f * 2 * j),
        duration: dur * 0.36,
        type: 'sine',
        gain: 0.032,
        attack: 0.002,
        delay: d + 0.005,
        pan: -pan,
      });
    }
  }

  /** Day 12 Gravity Singularity: Dramatic downward gravitational pitch-suction sweep (900Hz -> 55Hz) -> resonant cosmic implosion boom & stardust shimmer! */
  vortexCollapse(): void {
    if (!this.canTrigger('vortexCollapse', 200)) return;
    this.duckBgm(0.22, 0.92, 0.62);
    const j = this.jitter(0.018);

    // 1. Dramatic Downward Gravitational Pitch-Suction Sweep (900Hz -> 55Hz, 0.00s -> 0.35s)
    this.playTone({
      freq: 900 * j,
      endFreq: 55 * j,
      duration: 0.35,
      type: 'sawtooth',
      gain: 0.16,
      attack: 0.014,
      filterFreq: 3200,
      endFilterFreq: 160,
      q: 3.4,
      vibratoHz: 18,
      vibratoDepth: 26,
    });
    // Sub-harmonic event-horizon warp pull
    this.playTone({
      freq: 450 * j,
      endFreq: 38 * j,
      duration: 0.35,
      type: 'sine',
      gain: 0.175,
      attack: 0.016,
    });
    // Stereo spiraling gravitational shear harmonic
    this.playTone({
      freq: 1800 * j,
      endFreq: 110 * j,
      duration: 0.33,
      type: 'triangle',
      gain: 0.072,
      attack: 0.012,
      pan: -0.45,
      filterFreq: 3800,
      endFilterFreq: 320,
      vibratoHz: 24,
      vibratoDepth: 34,
    });
    this.playTone({
      freq: 1350 * j,
      endFreq: 82.5 * j,
      duration: 0.33,
      type: 'triangle',
      gain: 0.068,
      attack: 0.012,
      pan: 0.45,
      filterFreq: 3400,
      endFilterFreq: 280,
      vibratoHz: 22,
      vibratoDepth: 30,
    });
    // Vacuum air-suction vortex wind collapsing inward
    this.playNoise({
      duration: 0.34,
      gain: 0.165,
      attack: 0.08,
      filterFreq: 4800,
      endFilterFreq: 240,
      filterType: 'bandpass',
      q: 2.2,
    });

    // 2. Resonant Cosmic Implosion Boom! (at 0.36s after a razor-thin singularity pinch!)
    const boomDelay = 0.36;
    this.playTone({
      freq: 168 * j,
      endFreq: 24 * j,
      duration: 0.74,
      type: 'sine',
      gain: 0.33,
      attack: 0.004,
      delay: boomDelay,
    });
    // Dark resonant singularity gong body
    this.playTone({
      freq: 110 * j,
      endFreq: 42 * j,
      duration: 0.62,
      type: 'triangle',
      gain: 0.185,
      attack: 0.005,
      delay: boomDelay,
      filterFreq: 340,
      q: 2.2,
    });
    this.playTone({
      freq: 146.83 * j, // D3 resonant cosmic bell overtone
      endFreq: 73.42 * j,
      duration: 0.56,
      type: 'sawtooth',
      gain: 0.088,
      attack: 0.008,
      delay: boomDelay + 0.01,
      detune: -7,
      pan: -0.35,
      filterFreq: 680,
      endFilterFreq: 180,
      q: 2.6,
    });
    this.playTone({
      freq: 220.0 * j, // A3 resonant fifth shock-ring
      endFreq: 110.0 * j,
      duration: 0.52,
      type: 'sawtooth',
      gain: 0.072,
      attack: 0.008,
      delay: boomDelay + 0.014,
      detune: 7,
      pan: 0.35,
      filterFreq: 820,
      endFilterFreq: 210,
      q: 2.4,
    });
    // Deep shockwave explosion noise bloom
    this.playNoise({
      duration: 0.54,
      gain: 0.24,
      attack: 0.006,
      delay: boomDelay,
      filterFreq: 680,
      peakFilterFreq: 1120,
      endFilterFreq: 70,
      filterType: 'lowpass',
      q: 1.6,
    });

    // 3. Ethereal Stardust Shimmer escaping the event horizon! (0.43s -> 0.96s)
    const stardust: readonly [number, number, number, number][] = [
      [1174.66, 0.43, 0.44, -0.52], // D6
      [1396.91, 0.48, 0.42, 0.48],  // F6
      [1760.0, 0.53, 0.44, -0.38],  // A6
      [2093.0, 0.585, 0.4, 0.42],   // C7
      [2349.32, 0.64, 0.42, -0.26], // D7
      [2793.83, 0.7, 0.38, 0.3],    // F7
      [3520.0, 0.76, 0.36, 0.0],    // A7 cosmic halo peak!
    ];
    for (const [f, d, dur, pan] of stardust) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.006,
        duration: dur,
        type: 'sine',
        gain: 0.056,
        attack: 0.006,
        delay: d,
        pan,
        vibratoHz: 7.4,
        vibratoDepth: 5.5,
      });
      this.playTone({
        freq: Math.min(7600, f * 2 * j),
        duration: dur * 0.45,
        type: 'triangle',
        gain: 0.02,
        attack: 0.004,
        delay: d + 0.006,
        pan: -pan * 0.75,
      });
    }
  }

  /** Blame Mirror Relic: Crisp reflective glass ping + high-energy electric counter-bolt snap! */
  mirrorZap(): void {
    if (!this.canTrigger('mirrorZap', 90)) return;
    const j = this.jitter(0.028);

    // 1. Crisp Reflective Glass Mirror Ping (0.00s -> 0.16s)
    const glassPartials: readonly [number, number, number, number][] = [
      [1975.53, 0.17, 0.115, -0.24], // B6 crystalline mirror fundamental
      [3135.96, 0.14, 0.082, 0.28],  // G7 bright glass shimmer
      [4978.03, 0.095, 0.046, -0.18], // High specular glass ring
    ];
    for (const [f, dur, g, pan] of glassPartials) {
      this.playTone({
        freq: f * j,
        endFreq: f * j * 1.008,
        duration: dur,
        type: 'sine',
        gain: g,
        attack: 0.002,
        pan,
      });
    }
    // Brief upward refractive light-deflection glint
    this.playTone({
      freq: 1560 * j,
      endFreq: 3520 * j,
      duration: 0.055,
      type: 'triangle',
      gain: 0.088,
      attack: 0.002,
      filterFreq: 4800,
    });

    // 2. High-Energy Electric Counter-Bolt Snap! (0.042s -> 0.23s)
    const zapDelay = 0.042;
    this.playNoise({
      duration: 0.038,
      gain: 0.21,
      attack: 0.002,
      delay: zapDelay,
      filterFreq: 5600 * j,
      endFilterFreq: 1850,
      filterType: 'highpass',
    });
    this.playNoise({
      duration: 0.092,
      gain: 0.17,
      attack: 0.002,
      delay: zapDelay + 0.006,
      filterFreq: 4200 * j,
      peakFilterFreq: 6800,
      endFilterFreq: 1100,
      filterType: 'bandpass',
      q: 1.9,
    });
    // Jagged stereo electric counter-bolt arcs
    this.playTone({
      freq: 2820 * j,
      endFreq: 520 * j,
      duration: 0.105,
      type: 'sawtooth',
      gain: 0.135,
      attack: 0.002,
      delay: zapDelay,
      pan: -0.36,
      filterFreq: 4600,
      endFilterFreq: 860,
      q: 2.2,
      vibratoHz: 48,
      vibratoDepth: 110,
    });
    this.playTone({
      freq: 3940 * j,
      endFreq: 880 * j,
      duration: 0.09,
      type: 'square',
      gain: 0.082,
      attack: 0.002,
      delay: zapDelay + 0.018,
      pan: 0.36,
      filterFreq: 5200,
      endFilterFreq: 1150,
      vibratoHz: 54,
      vibratoDepth: 120,
    });
    // Punchy electric rebound body pop
    this.playTone({
      freq: 410 * j,
      endFreq: 118 * j,
      duration: 0.075,
      type: 'triangle',
      gain: 0.145,
      attack: 0.002,
      delay: zapDelay,
    });
  }

  /** Day 11 Tax Marshal: Stern metallic treasury stamp-thunk + frosty laser drain tone! */
  taxZap(): void {
    if (!this.canTrigger('taxZap', 110)) return;
    const j = this.jitter(0.024);

    // 1. Stern Metallic Treasury Stamp-Thunk! (0.00s -> 0.11s)
    this.playTone({
      freq: 198 * j,
      endFreq: 58 * j,
      duration: 0.095,
      type: 'sine',
      gain: 0.24,
      attack: 0.002,
    });
    this.playNoise({
      duration: 0.028,
      gain: 0.2,
      attack: 0.002,
      filterFreq: 2950 * j,
      endFilterFreq: 960,
      filterType: 'bandpass',
      q: 2.3,
    });
    // Heavy steel vault-stamp metallic ring partials
    this.playTone({
      freq: 622.25 * j, // Eb5 stern metallic stamp clang
      endFreq: 587.33 * j,
      duration: 0.088,
      type: 'triangle',
      gain: 0.115,
      attack: 0.002,
      pan: -0.22,
      filterFreq: 1900,
      filterType: 'bandpass',
      q: 3.0,
    });
    this.playTone({
      freq: 1318.51 * j, // Steel latch overtone click
      endFreq: 987.77 * j,
      duration: 0.055,
      type: 'sine',
      gain: 0.072,
      attack: 0.002,
      pan: 0.22,
    });

    // 2. Frosty Laser Drain Tone! (0.052s -> 0.34s)
    const drainDelay = 0.052;
    this.playTone({
      freq: 1180 * j,
      endFreq: 290 * j,
      duration: 0.26,
      type: 'sawtooth',
      gain: 0.12,
      attack: 0.005,
      delay: drainDelay,
      filterFreq: 3100,
      endFilterFreq: 580,
      q: 2.8,
      vibratoHz: 24,
      vibratoDepth: 28,
    });
    // Crystalline upper-octave glacial siphon beam
    this.playTone({
      freq: 2360 * j,
      endFreq: 580 * j,
      duration: 0.24,
      type: 'sine',
      gain: 0.074,
      attack: 0.004,
      delay: drainDelay,
      pan: 0.28,
      vibratoHz: 24,
      vibratoDepth: 36,
    });
    // Cold frosty laser-drain hiss
    this.playNoise({
      duration: 0.22,
      gain: 0.088,
      attack: 0.006,
      delay: drainDelay,
      pan: -0.24,
      filterFreq: 4600,
      endFilterFreq: 1250,
      filterType: 'bandpass',
      q: 2.2,
    });
    // Subtle metallic treasury deduction blip at tail ("account docked!")
    this.playTone({
      freq: 1760 * j,
      endFreq: 1318.51 * j,
      duration: 0.078,
      type: 'sine',
      gain: 0.064,
      attack: 0.002,
      delay: 0.255,
    });
  }
}

export const sfx = new SoundEngine();
