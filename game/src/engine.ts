import { sfx } from './audio';
import {
  ACHIEVEMENTS,
  BOSS_RUSH_START_GOLD,
  BOSS_RUSH_WAVES,
  CAREER_STORAGE_KEY,
  closestStageRoadSample,
  DIFFICULTY_CONFIG,
  ENEMY_ARCHETYPES,
  FUN_MUTATORS,
  generateEndlessWave,
  getLocalDateKey,
  getStageConfig,
  getTowerStat,
  HERO_CONFIGS,
  HERO_ORDER,
  INITIAL_GOLD,
  INITIAL_LIVES,
  IRON_KILL_GOLD_MULT,
  IRON_START_GOLD_BONUS,
  OVERCLOCK_BASE_COST,
  POLICY_POOL,
  RELICS,
  RELIC_STORAGE_KEY,
  sampleStagePathAt,
  SKILL_CDS,
  STAGE_ORDER,
  STAR_UPGRADES,
  STAR_UPGRADE_STORAGE_KEY,
  type StageConfig,
  VIP_ESCORT_PAYOUT,
  VIP_PAYOUT,
  VIP_PENALTY,
} from './config';
import { getHeroBubbles, t } from './i18n';
import type {
  AchievementId,
  ActiveHeadline,
  CareerStats,
  ComedyEffect,
  DailyChallengeConfig,
  DailySaveState,
  Difficulty,
  EliteAffix,
  EndingId,
  Enemy,
  EnemyKind,
  EngineCallbacks,
  FakeRug,
  FallingDeleteKey,
  FloatingText,
  FlyingCoin,
  FunMutatorId,
  Guard,
  HeadlineEventId,
  Hero,
  HeroId,
  Lang,
  LeakPuddle,
  LightningArc,
  Particle,
  PolicyChoice,
  PolicyId,
  Projectile,
  RelicId,
  RunStats,
  ScorchCrater,
  SpawnEvent,
  StageGadgetState,
  StageId,
  StarUpgradeId,
  StarUpgradeState,
  SuctionBeam,
  TargetPriority,
  Tower,
  TowerBaseType,
  TowerBranch,
  TowerMvpSummary,
  VipUnit,
  WaveBanner,
  WaveDef,
} from './types';

export type { CareerStats, EngineCallbacks } from './types';

const STORAGE_KEY = 'temu3_kingdom_best_v1';
const ACHIEVEMENTS_STORAGE_KEY = 'temu3_kingdom_achievements_v1';
const IRON_STORAGE_KEY = 'temu3_kingdom_iron_v1';
const HERO_WINS_STORAGE_KEY = 'temu3_kingdom_hero_wins_v1';
const BOSSRUSH_STORAGE_KEY = 'temu3_kingdom_bossrush_v1';
const DAILY_STORAGE_KEY = 'temu3_kingdom_daily_v1';
const GOLD_HUD_TARGET_X = 135;
const GOLD_HUD_TARGET_Y = 32;
const MAX_FLYING_COINS = 35;
const MAX_SCORCH_CRATERS = 10;
const MAX_PARTICLES = 220;
const MAX_FLOATING_TEXTS = 48;
const MAX_COMEDY_EFFECTS = 120;

const VALID_ACHIEVEMENT_IDS = new Set<AchievementId>(ACHIEVEMENTS.map((a) => a.id));
const VALID_HERO_IDS = new Set<HeroId>(HERO_ORDER);
const VALID_RELIC_IDS = new Set<RelicId>(RELICS.map((r) => r.id));
const VALID_MUTATOR_IDS = new Set<FunMutatorId>(FUN_MUTATORS.map((m) => m.id));
const ACT_II_STAGES = new Set<StageId>([
  'court',
  'yacht',
  'moon',
  'meta',
  'casino',
  'olympus',
  'arctic',
  'blackhole',
]);
const ENDGAME_PERFECT_STAGES = new Set<StageId>([
  'meta',
  'casino',
  'olympus',
  'arctic',
  'blackhole',
]);
const ELITE_AFFIXES: readonly EliteAffix[] = ['swift', 'armored', 'vampiric'];

const SAVE_CODE_PREFIX = 'T3K1:';
const PROGRESS_STORAGE_KEYS: readonly string[] = [
  STORAGE_KEY,
  'temu3_kingdom_best_bridge_v1',
  'temu3_kingdom_best_furnace_v1',
  'temu3_kingdom_best_studio_v1',
  'temu3_kingdom_best_court_v1',
  'temu3_kingdom_best_yacht_v1',
  'temu3_kingdom_best_moon_v1',
  'temu3_kingdom_best_meta_v1',
  'temu3_kingdom_best_casino_v1',
  'temu3_kingdom_best_olympus_v1',
  'temu3_kingdom_best_arctic_v1',
  'temu3_kingdom_best_blackhole_v1',
  STAR_UPGRADE_STORAGE_KEY,
  RELIC_STORAGE_KEY,
  ACHIEVEMENTS_STORAGE_KEY,
  CAREER_STORAGE_KEY,
  IRON_STORAGE_KEY,
  HERO_WINS_STORAGE_KEY,
  BOSSRUSH_STORAGE_KEY,
  DAILY_STORAGE_KEY,
];
const PREF_STORAGE_KEYS: readonly string[] = [
  'temu3_kingdom_lang',
  'temu3_kingdom_tutorial_v1',
  'temu3_kingdom_prologue_v1',
  'temu3_kingdom_difficulty',
  'temu3_kingdom_stage_v1',
  'temu3_kingdom_hero_v1',
  'temu3_kingdom_iron_mode_v1',
  'temu3_kingdom_boss_rush_v1',
  'temu3_kingdom_audio_v1',
];
const SAVE_WHITELIST_KEYS: readonly string[] = [
  ...PROGRESS_STORAGE_KEYS,
  ...PREF_STORAGE_KEYS,
];
const SAVE_WHITELIST_SET = new Set<string>(SAVE_WHITELIST_KEYS);
const SAVE_JSON_KEYS = new Set<string>([
  ...PROGRESS_STORAGE_KEYS.filter((k) => k !== RELIC_STORAGE_KEY),
  'temu3_kingdom_audio_v1',
]);

export function loadUnlockedAchievements(): AchievementId[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const out: AchievementId[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && VALID_ACHIEVEMENT_IDS.has(item as AchievementId)) {
        const id = item as AchievementId;
        if (!out.includes(id)) out.push(id);
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function saveUnlockedAchievement(id: AchievementId): boolean {
  if (!VALID_ACHIEVEMENT_IDS.has(id)) return false;
  try {
    if (typeof localStorage === 'undefined') return false;
    const list = loadUnlockedAchievements();
    if (list.includes(id)) return false;
    list.push(id);
    localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export interface BestRecord {
  wave: number;
  stars: number;
}

function getStageBestStorageKey(stageId: StageId): string {
  return stageId === 'meadow' ? STORAGE_KEY : `temu3_kingdom_best_${stageId}_v1`;
}

export function loadStageBestRecord(stageId: StageId): BestRecord | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(getStageBestStorageKey(stageId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BestRecord>;
    if (typeof parsed.wave === 'number' && typeof parsed.stars === 'number') {
      return { wave: parsed.wave, stars: parsed.stars };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function saveStageBestRecord(stageId: StageId, wave: number, stars: number): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const prev = loadStageBestRecord(stageId);
    if (!prev || wave > prev.wave || (wave === prev.wave && stars > prev.stars)) {
      localStorage.setItem(getStageBestStorageKey(stageId), JSON.stringify({ wave, stars }));
    }
  } catch {
    // ignore
  }
}

export function loadBestRecord(): BestRecord | null {
  return loadStageBestRecord('meadow');
}

export function saveBestRecord(wave: number, stars: number): void {
  saveStageBestRecord('meadow', wave, stars);
}

export function loadSelectedRelic(): RelicId {
  try {
    if (typeof localStorage === 'undefined') return 'golden_mic';
    const raw = localStorage.getItem(RELIC_STORAGE_KEY);
    if (raw && VALID_RELIC_IDS.has(raw as RelicId)) {
      return raw as RelicId;
    }
  } catch {
    // ignore storage errors
  }
  return 'golden_mic';
}

export function saveSelectedRelic(id: RelicId): void {
  if (!VALID_RELIC_IDS.has(id)) return;
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(RELIC_STORAGE_KEY, id);
  } catch {
    // ignore storage errors
  }
}

function createEmptyCareerStats(): CareerStats {
  return {
    totalRuns: 0,
    totalWins: 0,
    totalKills: 0,
    totalVips: 0,
    totalCash: 0,
    totalOverclocks: 0,
    maxEndlessWave: 0,
    maxCombo: 0,
    heroPlays: {},
    relicsWon: [],
    molesRevealed: 0,
    trucksDestroyed: 0,
    runsFinished: 0,
    victories: 0,
    totalBlocked: 0,
    totalVipsEscorted: 0,
    totalGoldStolen: 0,
    bestEndlessWave: 0,
  };
}

function sanitizeNonNegInt(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function normalizeCareerStats(parsed: Partial<CareerStats> | null | undefined): CareerStats {
  if (!parsed || typeof parsed !== 'object') return createEmptyCareerStats();
  const totalRuns = sanitizeNonNegInt(parsed.totalRuns ?? parsed.runsFinished);
  const totalWins = sanitizeNonNegInt(parsed.totalWins ?? parsed.victories);
  const totalKills = sanitizeNonNegInt(parsed.totalKills ?? parsed.totalBlocked);
  const totalVips = sanitizeNonNegInt(parsed.totalVips ?? parsed.totalVipsEscorted);
  const totalGoldStolen = sanitizeNonNegInt(parsed.totalGoldStolen);
  const totalCash = Math.max(totalGoldStolen, sanitizeNonNegInt(parsed.totalCash ?? parsed.totalGoldStolen));
  const maxEndlessWave = sanitizeNonNegInt(parsed.maxEndlessWave ?? parsed.bestEndlessWave);

  const heroPlays: Partial<Record<HeroId, number>> = {};
  if (parsed.heroPlays && typeof parsed.heroPlays === 'object') {
    for (const heroId of HERO_ORDER) {
      const cnt = sanitizeNonNegInt((parsed.heroPlays as Partial<Record<HeroId, unknown>>)[heroId]);
      if (cnt > 0) heroPlays[heroId] = cnt;
    }
  }

  const relicsWon: RelicId[] = [];
  if (Array.isArray(parsed.relicsWon)) {
    for (const item of parsed.relicsWon) {
      if (typeof item === 'string' && VALID_RELIC_IDS.has(item as RelicId)) {
        const rid = item as RelicId;
        if (!relicsWon.includes(rid)) relicsWon.push(rid);
      }
    }
  }

  return {
    totalRuns,
    totalWins,
    totalKills,
    totalVips,
    totalCash,
    totalOverclocks: sanitizeNonNegInt(parsed.totalOverclocks),
    maxEndlessWave,
    maxCombo: sanitizeNonNegInt(parsed.maxCombo),
    heroPlays,
    relicsWon,
    molesRevealed: sanitizeNonNegInt(parsed.molesRevealed),
    trucksDestroyed: sanitizeNonNegInt(parsed.trucksDestroyed),
    runsFinished: totalRuns,
    victories: totalWins,
    totalBlocked: totalKills,
    totalVipsEscorted: totalVips,
    totalGoldStolen,
    bestEndlessWave: maxEndlessWave,
  };
}

export function loadCareerStats(): CareerStats {
  try {
    if (typeof localStorage === 'undefined') return createEmptyCareerStats();
    const raw = localStorage.getItem(CAREER_STORAGE_KEY);
    if (!raw) return createEmptyCareerStats();
    const parsed = JSON.parse(raw) as Partial<CareerStats> | null;
    return normalizeCareerStats(parsed);
  } catch {
    return createEmptyCareerStats();
  }
}

export function saveCareerStats(stats: CareerStats): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const clean = normalizeCareerStats(stats);
    localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore storage errors
  }
}

export interface CareerRunRecord {
  won: boolean;
  kills: number;
  vips: number;
  cash: number;
  goldStolen?: number;
  overclocks?: number;
  endlessWave?: number;
  maxCombo?: number;
  heroId?: HeroId;
  relicId?: RelicId;
  molesRevealed?: number;
  trucksDestroyed?: number;
  countRun?: boolean;
  countWin?: boolean;
  countHeroPlay?: boolean;
}

export function recordCareerRun(rec: CareerRunRecord): CareerStats {
  const career = loadCareerStats();
  if (rec.countRun !== false) {
    career.totalRuns += 1;
  }
  if (rec.won && rec.countWin !== false) {
    career.totalWins += 1;
  }
  career.totalKills += sanitizeNonNegInt(rec.kills);
  career.totalVips += sanitizeNonNegInt(rec.vips);
  career.totalCash += sanitizeNonNegInt(rec.cash);
  career.totalGoldStolen += sanitizeNonNegInt(rec.goldStolen ?? 0);
  career.totalOverclocks += sanitizeNonNegInt(rec.overclocks ?? 0);
  career.maxEndlessWave = Math.max(career.maxEndlessWave, sanitizeNonNegInt(rec.endlessWave ?? 0));
  career.maxCombo = Math.max(career.maxCombo, sanitizeNonNegInt(rec.maxCombo ?? 0));
  career.molesRevealed += sanitizeNonNegInt(rec.molesRevealed ?? 0);
  career.trucksDestroyed += sanitizeNonNegInt(rec.trucksDestroyed ?? 0);

  if (rec.heroId && VALID_HERO_IDS.has(rec.heroId) && rec.countHeroPlay !== false) {
    career.heroPlays[rec.heroId] = sanitizeNonNegInt(career.heroPlays[rec.heroId]) + 1;
  }
  if (rec.won && rec.relicId && VALID_RELIC_IDS.has(rec.relicId)) {
    if (!career.relicsWon.includes(rec.relicId)) {
      career.relicsWon.push(rec.relicId);
    }
  }

  career.runsFinished = career.totalRuns;
  career.victories = career.totalWins;
  career.totalBlocked = career.totalKills;
  career.totalVipsEscorted = career.totalVips;
  career.bestEndlessWave = career.maxEndlessWave;

  saveCareerStats(career);
  return career;
}

function createEmptyStarUpgrades(): StarUpgradeState {
  return {
    seed_cash: 0,
    fan_gym: 0,
    algo_boost: 0,
    vip_carpet: 0,
    thick_rug: 0,
    media_school: 0,
    anti_air: 0,
    beacon_mastery: 0,
  };
}

function sanitizeUpgradeLevel(value: unknown): 0 | 1 | 2 {
  if (value === 2) return 2;
  if (value === 1) return 1;
  return 0;
}

export function loadStarUpgrades(): StarUpgradeState {
  const base = createEmptyStarUpgrades();
  try {
    if (typeof localStorage === 'undefined') return base;
    const raw = localStorage.getItem(STAR_UPGRADE_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<Record<StarUpgradeId, unknown>> | null;
    if (!parsed || typeof parsed !== 'object') return base;
    for (const def of STAR_UPGRADES) {
      base[def.id] = sanitizeUpgradeLevel(parsed[def.id]);
    }
    return base;
  } catch {
    return base;
  }
}

export function saveStarUpgrades(state: StarUpgradeState): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const clean = createEmptyStarUpgrades();
    for (const def of STAR_UPGRADES) {
      clean[def.id] = sanitizeUpgradeLevel(state[def.id]);
    }
    localStorage.setItem(STAR_UPGRADE_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore storage errors
  }
}

export function getTotalEarnedStars(): number {
  let total = 0;
  for (const stageId of STAGE_ORDER) {
    const rec = loadStageBestRecord(stageId);
    if (rec && Number.isFinite(rec.stars)) {
      total += Math.max(0, Math.min(3, Math.floor(rec.stars)));
    }
  }
  return total;
}

export function getApexStars(): number {
  return Math.min(12, Math.max(0, getTotalEarnedStars() - 24));
}

export function getSpentStars(state?: StarUpgradeState): number {
  const s = state ?? loadStarUpgrades();
  let spent = 0;
  for (const def of STAR_UPGRADES) {
    const lv = sanitizeUpgradeLevel(s[def.id]);
    if (lv >= 1) spent += def.costs[0];
    if (lv >= 2) spent += def.costs[1];
  }
  return spent;
}

export function getTotalUpgradeLevels(state?: StarUpgradeState): number {
  const s = state ?? loadStarUpgrades();
  let levels = 0;
  for (const def of STAR_UPGRADES) {
    levels += sanitizeUpgradeLevel(s[def.id]);
  }
  return levels;
}

export function getAvailableStars(state?: StarUpgradeState): number {
  return Math.max(0, getTotalEarnedStars() - getSpentStars(state));
}

export function buyStarUpgrade(id: StarUpgradeId): { ok: boolean; state: StarUpgradeState } {
  const state = loadStarUpgrades();
  const def = STAR_UPGRADES.find((u) => u.id === id);
  if (!def) return { ok: false, state };
  const cur = sanitizeUpgradeLevel(state[id]);
  if (cur === 2) return { ok: false, state };
  const cost = def.costs[cur];
  if (getAvailableStars(state) < cost) return { ok: false, state };
  const next: StarUpgradeState = { ...state, [id]: (cur + 1) as 0 | 1 | 2 };
  saveStarUpgrades(next);
  return { ok: true, state: next };
}

export function resetStarUpgrades(): StarUpgradeState {
  const empty = createEmptyStarUpgrades();
  saveStarUpgrades(empty);
  return empty;
}

export function loadStageIronCleared(stageId: StageId): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    const raw = localStorage.getItem(IRON_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<Record<StageId, unknown>> | null;
    if (!parsed || typeof parsed !== 'object') return false;
    return parsed[stageId] === true;
  } catch {
    return false;
  }
}

export function saveStageIronCleared(stageId: StageId): void {
  try {
    if (typeof localStorage === 'undefined') return;
    let map: Partial<Record<StageId, boolean>> = {};
    const raw = localStorage.getItem(IRON_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<StageId, unknown>> | null;
      if (parsed && typeof parsed === 'object') {
        for (const id of STAGE_ORDER) {
          if (parsed[id] === true) map[id] = true;
        }
      }
    }
    map[stageId] = true;
    localStorage.setItem(IRON_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function loadHeroWins(): HeroId[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(HERO_WINS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const out: HeroId[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && VALID_HERO_IDS.has(item as HeroId)) {
        const id = item as HeroId;
        if (!out.includes(id)) out.push(id);
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function saveHeroWin(heroId: HeroId): void {
  if (!VALID_HERO_IDS.has(heroId)) return;
  try {
    if (typeof localStorage === 'undefined') return;
    const wins = loadHeroWins();
    if (!wins.includes(heroId)) {
      wins.push(heroId);
      localStorage.setItem(HERO_WINS_STORAGE_KEY, JSON.stringify(wins));
    }
  } catch {
    // ignore storage errors
  }
}

export function loadStageBossRushCleared(stageId: StageId): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    const raw = localStorage.getItem(BOSSRUSH_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<Record<StageId, unknown>> | null;
    if (!parsed || typeof parsed !== 'object') return false;
    return parsed[stageId] === true;
  } catch {
    return false;
  }
}

export function saveStageBossRushCleared(stageId: StageId): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const map: Partial<Record<StageId, boolean>> = {};
    const raw = localStorage.getItem(BOSSRUSH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<StageId, unknown>> | null;
      if (parsed && typeof parsed === 'object') {
        for (const id of STAGE_ORDER) {
          if (parsed[id] === true) map[id] = true;
        }
      }
    }
    map[stageId] = true;
    localStorage.setItem(BOSSRUSH_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function createEmptyDailyState(): DailySaveState {
  return {
    lastClearedDate: null,
    streak: 0,
    totalCleared: 0,
  };
}

export function loadDailyState(): DailySaveState {
  try {
    if (typeof localStorage === 'undefined') return createEmptyDailyState();
    const raw = localStorage.getItem(DAILY_STORAGE_KEY);
    if (!raw) return createEmptyDailyState();
    const parsed = JSON.parse(raw) as Partial<DailySaveState> | null;
    if (!parsed || typeof parsed !== 'object') return createEmptyDailyState();
    return {
      lastClearedDate:
        typeof parsed.lastClearedDate === 'string' && parsed.lastClearedDate.length > 0
          ? parsed.lastClearedDate
          : null,
      streak: sanitizeNonNegInt(parsed.streak),
      totalCleared: sanitizeNonNegInt(parsed.totalCleared),
    };
  } catch {
    return createEmptyDailyState();
  }
}

export function isTodayDailyCleared(): boolean {
  const state = loadDailyState();
  return state.lastClearedDate === getLocalDateKey();
}

export function markTodayDailyCleared(): DailySaveState {
  const today = getLocalDateKey();
  const cur = loadDailyState();
  if (cur.lastClearedDate === today) {
    return cur;
  }
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getLocalDateKey(yesterdayDate);
  const next: DailySaveState = {
    lastClearedDate: today,
    streak: cur.lastClearedDate === yesterday ? cur.streak + 1 : 1,
    totalCleared: cur.totalCleared + 1,
  };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // ignore storage errors
  }
  return next;
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  if (typeof btoa === 'function') {
    return btoa(bin);
  }
  const nodeBuf = (
    globalThis as unknown as {
      Buffer?: { from: (b: Uint8Array) => { toString: (enc: string) => string } };
    }
  ).Buffer;
  if (nodeBuf) {
    return nodeBuf.from(bytes).toString('base64');
  }
  throw new Error('Base64 encoder unavailable');
}

function base64ToUtf8(b64: string): string {
  let bytes: Uint8Array;
  if (typeof atob === 'function') {
    const bin = atob(b64);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
  } else {
    const nodeBuf = (
      globalThis as unknown as {
        Buffer?: { from: (s: string, enc: string) => Uint8Array };
      }
    ).Buffer;
    if (!nodeBuf) {
      throw new Error('Base64 decoder unavailable');
    }
    bytes = new Uint8Array(nodeBuf.from(b64, 'base64'));
  }
  return new TextDecoder().decode(bytes);
}

export function exportSaveCode(): string {
  const data: Record<string, string> = {};
  try {
    if (typeof localStorage !== 'undefined') {
      for (const key of SAVE_WHITELIST_KEYS) {
        const val = localStorage.getItem(key);
        if (typeof val === 'string') {
          data[key] = val;
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  const payload = JSON.stringify({ v: 1, d: data });
  return `${SAVE_CODE_PREFIX}${utf8ToBase64(payload)}`;
}

export function importSaveCode(raw: string): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    if (typeof raw !== 'string') return false;
    const trimmed = raw.trim();
    if (!trimmed.startsWith(SAVE_CODE_PREFIX) || trimmed.length > 200_000) {
      return false;
    }
    const encoded = trimmed.slice(SAVE_CODE_PREFIX.length).replace(/\s+/g, '');
    if (encoded.length === 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) {
      return false;
    }
    const decoded = base64ToUtf8(encoded);
    const parsed: unknown = JSON.parse(decoded);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return false;
    }
    const obj = parsed as { v?: unknown; d?: unknown };
    if (obj.v !== 1 || !obj.d || typeof obj.d !== 'object' || Array.isArray(obj.d)) {
      return false;
    }
    const entries = Object.entries(obj.d as Record<string, unknown>);
    const validated: Array<[string, string]> = [];
    for (const [k, v] of entries) {
      if (!SAVE_WHITELIST_SET.has(k)) {
        return false;
      }
      if (typeof v !== 'string' || v.length > 65_536) {
        return false;
      }
      if (SAVE_JSON_KEYS.has(k)) {
        JSON.parse(v);
      } else if (k === RELIC_STORAGE_KEY && !VALID_RELIC_IDS.has(v as RelicId)) {
        return false;
      }
      validated.push([k, v]);
    }
    for (const key of PROGRESS_STORAGE_KEYS) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore per-key storage errors
      }
    }
    for (const [k, v] of validated) {
      localStorage.setItem(k, v);
    }
    return true;
  } catch {
    return false;
  }
}

export function resetAllLocalProgress(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    for (const key of PROGRESS_STORAGE_KEYS) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore per-key storage errors
      }
    }
  } catch {
    // ignore storage errors
  }
}

export class GameEngine {
  public lang: Lang = 'en';
  public stageId: StageId = 'meadow';
  public heroId: HeroId = 'theo';
  public relicId: RelicId = 'golden_mic';
  public funMutators = new Set<FunMutatorId>();
  public difficulty: Difficulty = 'normal';
  public ironMode = false;
  public bossRushMode = false;
  public activeDaily: DailyChallengeConfig | null = null;
  public activeHeadline: ActiveHeadline | null = null;
  public activePolicies: PolicyId[] = [];
  public pendingPolicies: PolicyChoice[] | null = null;
  public starUpgrades: StarUpgradeState = createEmptyStarUpgrades();
  public gold = INITIAL_GOLD;
  public lives = INITIAL_LIVES;
  public maxLives = INITIAL_LIVES;
  public leakAlarm = 0; // 0..100
  public comboCount = 0;
  public comboTimer = 0;

  public waveIndex = 0; // 0 = prep before wave 1, 1..10 campaign, 11+ endless
  public endlessMode = false;
  public waveActive = false;
  public betweenWaveTimer = 0;
  public victoryShown = false;
  public gameOver = false;
  public paused = false;
  public autoWave = false;
  public speedMultiplier: 1 | 2 | 3 = 1;

  public time = 0;
  public screenShake = 0;
  public signFlipTimer = 0; // castle roof "No Telemetry" trapdoor animation
  public leakFlashTimer = 0;
  public redCarpetTimer = 0;
  public movePing: { x: number; y: number; timer: number } | null = null;
  public stageGadget: StageGadgetState | null = null;
  public internShieldUsed = false;
  public parachuteUsed = false;

  public towers: Tower[] = [];
  public guards: Guard[] = [];
  public enemies: Enemy[] = [];
  public vips: VipUnit[] = [];
  public projectiles: Projectile[] = [];
  public lightningArcs: LightningArc[] = [];
  public leakPuddles: LeakPuddle[] = [];
  public fakeRugs: FakeRug[] = [];
  public scorchCraters: ScorchCrater[] = [];
  public fallingDeletes: FallingDeleteKey[] = [];
  public suctionBeams: SuctionBeam[] = [];
  public particles: Particle[] = [];
  public floatingTexts: FloatingText[] = [];
  public comedyEffects: ComedyEffect[] = [];
  public unlockedAchievements: AchievementId[] = [];
  public flyingCoins: FlyingCoin[] = [];
  public waveBanner: WaveBanner | null = null;

  public skillCds = {
    steal: 0,
    rug: 0,
    delete: 0,
    apology: 0,
  };

  public hero: Hero;
  public stats: RunStats;

  private nextId = 1;
  private spawnQueue: SpawnEvent[] = [];
  private spawnTimer = 0;
  private heroRegenIdle = 0;
  private auditorPuddleCooldown = new Map<number, number>();
  private auditorInspectedPuddles = new Map<number, Set<number>>();
  private forkBoostTriggered = new Set<number>();
  private forkBoostTimers = new Map<number, number>();
  private bossPhaseTriggered = new Set<number>();
  private bossRallyTimers = new Map<number, number>();
  private armorShredTimers = new Map<number, number>();
  private heroChaseVipId: number | null = null;
  private heroIgnoreVipTimer = 0;
  private draftedWaves = new Set<number>();
  private builtBaseTypes = new Set<TowerBaseType>();
  private lv3TowersReached = new Set<number>();
  private beaconBranchesBuilt = new Set<'a' | 'b'>();
  private lastRugBurstTime = -Infinity;
  private lastHeroRageAt = -99;
  private lastSlash99At = -99;
  private lastSynergyTextAt = -99;
  private lastSynergySparkAt = -99;
  private lastInternAuraFloatAt = -99;
  private deleteCastTimes = new WeakMap<FallingDeleteKey, number>();
  private aiBotChainProjs = new WeakSet<Projectile>();
  private whaleHeroProjs = new WeakSet<Projectile>();
  private autoWaveDelay = 0;
  private slotJackpotIndex = 0;
  private lastBgmIntensity: -1 | 0 | 1 | 2 = -1;
  private eliteSpawnCounter = 0;
  private runCashEarned = 0;
  private careerRunCounted = false;
  private careerVictoryCounted = false;
  private careerHeroPlayCounted = false;
  private careerRecordedBlocked = 0;
  private careerRecordedVips = 0;
  private careerRecordedCash = 0;
  private careerRecordedGoldStolen = 0;
  private careerRecordedOverclocks = 0;
  private careerRecordedMoles = 0;
  private careerRecordedTrucks = 0;
  private proBonoVipCounter = 0;
  private waveDamageTaken = 0;
  private totalDamageTaken = 0;
  private callbacks: EngineCallbacks;

  constructor(callbacks: EngineCallbacks) {
    this.callbacks = callbacks;
    this.unlockedAchievements = loadUnlockedAchievements();
    this.starUpgrades = loadStarUpgrades();
    this.relicId = loadSelectedRelic();
    this.maxLives = this.getInitialMaxLives();
    this.lives = this.maxLives;
    this.gold = this.getStartingGold();
    this.stageGadget = this.createInitialStageGadget();
    this.hero = this.createInitialHero();
    this.stats = this.createInitialStats();
    (sfx as unknown as { setStageTheme?: (s: StageId) => void }).setStageTheme?.(this.stageId);
  }

  private createInitialStageGadget(): StageGadgetState | null {
    const gp = this.getStage().gadgetPos;
    if (this.stageId === 'bridge') {
      return {
        kind: 'roadblock',
        x: gp?.x ?? 645,
        y: gp?.y ?? 190,
        cost: 45,
        cd: 0,
        maxCd: 24,
        activeTimer: 0,
        maxActive: 4.8,
        radius: 130,
      };
    }
    if (this.stageId === 'furnace') {
      return {
        kind: 'reboot',
        x: gp?.x ?? 645,
        y: gp?.y ?? 352,
        cost: 30,
        cd: 0,
        maxCd: 26,
        activeTimer: 0,
        maxActive: 2.4,
        radius: 255,
      };
    }
    if (this.stageId === 'studio') {
      return {
        kind: 'spotlight',
        x: gp?.x ?? 640,
        y: gp?.y ?? 505,
        cost: 40,
        cd: 0,
        maxCd: 22,
        activeTimer: 0,
        maxActive: 7.0,
        radius: 245,
      };
    }
    if (this.stageId === 'court') {
      return {
        kind: 'filibuster',
        x: gp?.x ?? 655,
        y: gp?.y ?? 310,
        cost: 50,
        cd: 0,
        maxCd: 26,
        activeTimer: 0,
        maxActive: 4.8,
        radius: 205,
      };
    }
    if (this.stageId === 'yacht') {
      return {
        kind: 'champagne',
        x: gp?.x ?? 520,
        y: gp?.y ?? 360,
        cost: 45,
        cd: 0,
        maxCd: 23,
        activeTimer: 0,
        maxActive: 4.0,
        radius: 225,
      };
    }
    if (this.stageId === 'moon') {
      return {
        kind: 'thruster',
        x: gp?.x ?? 640,
        y: gp?.y ?? 352,
        cost: 55,
        cd: 0,
        maxCd: 25,
        activeTimer: 0,
        maxActive: 3.8,
        radius: 240,
      };
    }
    if (this.stageId === 'meta') {
      return {
        kind: 'killswitch',
        x: gp?.x ?? 640,
        y: gp?.y ?? 345,
        cost: 55,
        cd: 0,
        maxCd: 25,
        activeTimer: 0,
        maxActive: 4.2,
        radius: 230,
      };
    }
    if (this.stageId === 'casino') {
      return {
        kind: 'slot',
        x: gp?.x ?? 575,
        y: gp?.y ?? 385,
        cost: 40,
        cd: 0,
        maxCd: 22,
        activeTimer: 0,
        maxActive: 5.0,
        radius: 235,
      };
    }
    if (this.stageId === 'olympus') {
      return {
        kind: 'zeus',
        x: gp?.x ?? 575,
        y: gp?.y ?? 352,
        cost: 60,
        cd: 0,
        maxCd: 26,
        activeTimer: 0,
        maxActive: 3.5,
        radius: 245,
      };
    }
    if (this.stageId === 'arctic') {
      return {
        kind: 'freeze',
        x: gp?.x ?? 645,
        y: gp?.y ?? 355,
        cost: 50,
        cd: 0,
        maxCd: 24,
        activeTimer: 0,
        maxActive: 4.2,
        radius: 245,
      };
    }
    if (this.stageId === 'blackhole') {
      return {
        kind: 'vortex',
        x: gp?.x ?? 640,
        y: gp?.y ?? 495,
        cost: 65,
        cd: 0,
        maxCd: 27,
        activeTimer: 0,
        maxActive: 4.5,
        radius: 260,
      };
    }
    return null;
  }

  public getStage(): StageConfig {
    return getStageConfig(this.stageId);
  }

  public getTotalCampaignWaves(): number {
    return this.bossRushMode ? BOSS_RUSH_WAVES.length : this.getStage().waves.length;
  }

  public setStage(id: StageId): void {
    const nextStage = getStageConfig(id).id;
    if (this.activeDaily && this.activeDaily.stageId !== nextStage) {
      this.activeDaily = null;
    }
    this.stageId = nextStage;
    this.reset();
  }

  public setHero(id: HeroId): void {
    this.heroId = HERO_CONFIGS[id] ? id : 'theo';
    if (this.waveIndex === 0 && !this.waveActive) {
      this.hero = this.createInitialHero();
      this.skillCds.apology = 0;
    }
    this.callbacks.onHudDirty();
  }

  public setRelic(id: RelicId): void {
    this.relicId = VALID_RELIC_IDS.has(id) ? id : 'golden_mic';
    saveSelectedRelic(this.relicId);
    this.stats.relicId = this.relicId;
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
      this.maxLives = this.getInitialMaxLives();
      this.lives = this.maxLives;
      this.hero = this.createInitialHero();
    } else {
      const cfg = HERO_CONFIGS[this.hero.heroId] ?? HERO_CONFIGS.theo;
      this.hero.damage = Math.round((cfg.damage + (this.hero.level - 1) * 7) * this.getHeroDamageMult());
      for (const tw of this.towers) {
        if (tw.type === 'barracks') {
          this.syncBarracksGuards(tw);
        }
      }
    }
    this.callbacks.onHudDirty();
  }

  public isSandboxRun(): boolean {
    return this.funMutators.size > 0;
  }

  public setFunMutators(ids: FunMutatorId[]): void {
    this.funMutators.clear();
    for (const id of ids) {
      if (VALID_MUTATOR_IDS.has(id)) {
        this.funMutators.add(id);
      }
    }
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
    } else {
      for (const tw of this.towers) {
        if (tw.type === 'barracks') {
          this.syncBarracksGuards(tw);
        }
      }
    }
    this.callbacks.onHudDirty();
  }

  public setIronMode(on: boolean): void {
    this.ironMode = Boolean(on);
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
      this.maxLives = this.getInitialMaxLives();
      this.lives = this.maxLives;
    }
    this.callbacks.onHudDirty();
  }

  public setAutoWave(on: boolean): void {
    this.autoWave = Boolean(on);
    if (!this.autoWave) {
      this.autoWaveDelay = 0;
    } else if (
      !this.waveActive &&
      this.waveIndex > 0 &&
      !this.gameOver &&
      !this.paused &&
      this.pendingPolicies === null &&
      this.canCallNextWave()
    ) {
      this.autoWaveDelay = this.autoWaveDelay > 0 ? Math.min(this.autoWaveDelay, 1.4) : 1.4;
    }
    this.callbacks.onHudDirty();
  }

  public setBossRushMode(on: boolean): void {
    this.bossRushMode = Boolean(on);
    if (this.bossRushMode && this.activeDaily) {
      this.activeDaily = null;
    }
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
      this.maxLives = this.getInitialMaxLives();
      this.lives = this.maxLives;
    }
    this.callbacks.onHudDirty();
  }

  public setDailyChallenge(cfg: DailyChallengeConfig | null): void {
    if (!cfg) {
      this.activeDaily = null;
      if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
        this.gold = this.getStartingGold();
      }
      this.callbacks.onHudDirty();
      return;
    }
    this.activeDaily = { ...cfg };
    this.stageId = getStageConfig(cfg.stageId).id;
    this.heroId = HERO_CONFIGS[cfg.heroId] ? cfg.heroId : 'theo';
    this.difficulty = cfg.difficulty;
    this.bossRushMode = false;
    this.ironMode = false;
    this.reset();
  }

  private getInitialMaxLives(): number {
    if (this.ironMode) return 1;
    const lv = this.starUpgrades.media_school;
    const base = INITIAL_LIVES + (lv === 2 ? 4 : lv === 1 ? 2 : 0);
    return this.relicId === 'glass_cannon' ? Math.min(base, 8) : base;
  }

  public getStartingGold(): number {
    const baseGold = this.bossRushMode ? BOSS_RUSH_START_GOLD : this.getStage().startingGold;
    const diffDelta = DIFFICULTY_CONFIG[this.difficulty].startGold - INITIAL_GOLD;
    const cashLv = this.starUpgrades.seed_cash;
    const cashBonus = cashLv === 2 ? 65 : cashLv === 1 ? 30 : 0;
    const apexGoldBonus = getApexStars() * 15;
    const ironBonus = this.ironMode ? IRON_START_GOLD_BONUS : 0;
    const relicBonus = this.relicId === 'black_card' ? 95 : 0;
    const rawStart = Math.max(
      100,
      baseGold + diffDelta + cashBonus + apexGoldBonus + ironBonus + relicBonus
    );
    return this.funMutators.has('double_gold') ? rawStart * 2 : rawStart;
  }

  public getSellRefundRate(): number {
    return this.relicId === 'black_card' ? 0.9 : 0.72;
  }

  private getApexDamageMult(): number {
    return 1 + getApexStars() * 0.03;
  }

  private getHeroDamageMult(): number {
    return (
      (this.relicId === 'golden_mic' || this.relicId === 'glass_cannon' ? 1.25 : 1) *
      this.getApexDamageMult()
    );
  }

  private getOverclockSurgeMult(): number {
    if (!this.hasPolicy('overclock_surge')) return 1;
    let count = 0;
    for (const tw of this.towers) {
      if (tw.overclocked) count++;
    }
    return 1 + count * 0.06;
  }

  private getTowerDamageMult(): number {
    return (
      (this.relicId === 'glass_cannon' ? 1.25 : 1) *
      this.getApexDamageMult() *
      this.getOverclockSurgeMult()
    );
  }

  private getTowerDebuffDuration(baseSeconds: number): number {
    return this.relicId === 'mirror_shield' ? baseSeconds * 0.5 : baseSeconds;
  }

  private getTowerCdMult(): number {
    return (
      (this.relicId === 'overtime_coffee' ? 0.89 : 1) *
      (this.funMutators.has('hyper_speed') ? 0.77 : 1)
    );
  }

  private getSkillCdMult(): number {
    return this.relicId === 'burner_phone' ? 0.82 : 1;
  }

  private addEarnedGold(amount: number): void {
    if (amount <= 0) return;
    this.gold += amount;
    this.runCashEarned += amount;
  }

  private getGuardHpMult(): number {
    const policyMult = this.hasPolicy('astroturf_bots') ? 1.25 : 1;
    const lv = this.starUpgrades.fan_gym;
    const upgradeMult = lv === 2 ? 1.32 : lv === 1 ? 1.15 : 1;
    return policyMult * upgradeMult;
  }

  private getGuardRespawnMult(): number {
    const lv = this.starUpgrades.fan_gym;
    return lv === 2 ? 0.75 : lv === 1 ? 0.85 : 1;
  }

  private getAlgoDamageMult(): number {
    const lv = this.starUpgrades.algo_boost;
    return lv === 2 ? 1.2 : lv === 1 ? 1.1 : 1;
  }

  private getVipPayoutUpgradeBonus(): number {
    const lv = this.starUpgrades.vip_carpet;
    return lv === 2 ? 45 : lv === 1 ? 20 : 0;
  }

  private getVipEscortRadius(): number {
    const base = (HERO_CONFIGS[this.heroId] ?? HERO_CONFIGS.theo).escortRadius;
    const lv = this.starUpgrades.vip_carpet;
    return base + (lv === 2 ? 31 : lv === 1 ? 21 : 0);
  }

  private getRugDeleteCdMult(): number {
    const lv = this.starUpgrades.thick_rug;
    return lv === 2 ? 0.76 : lv === 1 ? 0.88 : 1;
  }

  private getMediaAlarmMult(): number {
    const lv = this.starUpgrades.media_school;
    return lv === 2 ? 0.76 : lv === 1 ? 0.88 : 1;
  }

  private getAntiAirDamageMult(): number {
    const lv = this.starUpgrades.anti_air;
    return lv === 2 ? 1.32 : lv === 1 ? 1.15 : 1;
  }

  private getHeroRespawnMult(): number {
    const lv = this.starUpgrades.anti_air;
    return lv === 2 ? 0.65 : lv === 1 ? 0.8 : 1;
  }

  private getBeaconMasteryMult(): number {
    const lv = this.starUpgrades.beacon_mastery;
    return lv === 2 ? 1.5 : lv === 1 ? 1.25 : 1;
  }

  private getOverclockMasteryDiscount(): number {
    const lv = this.starUpgrades.beacon_mastery;
    return lv === 2 ? 0.7 : lv === 1 ? 0.85 : 1;
  }

  public getHeroSkillMaxCd(): number {
    const cfg = HERO_CONFIGS[this.heroId] ?? HERO_CONFIGS.theo;
    const base = Math.max(8, cfg.skillCd - (this.hero.level >= 3 ? 4 : 0));
    return Math.max(6, Math.round(base * this.getSkillCdMult() * 10) / 10);
  }

  public reloadStarUpgrades(): void {
    this.starUpgrades = loadStarUpgrades();
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
      this.maxLives = this.getInitialMaxLives();
      this.lives = this.maxLives;
      this.hero = this.createInitialHero();
    } else {
      for (const tw of this.towers) {
        if (tw.type === 'barracks') {
          this.syncBarracksGuards(tw);
        }
      }
      this.refreshBeaconAuras();
    }
    this.checkStarCollectorAchievement();
    this.callbacks.onHudDirty();
  }

  private createInitialHero(): Hero {
    const start = this.getStage().heroStart;
    const cfg = HERO_CONFIGS[this.heroId] ?? HERO_CONFIGS.theo;
    const startLv2 = this.starUpgrades.anti_air >= 2;
    const startHp = cfg.hp + (startLv2 ? 50 : 0);
    const startDmg = Math.round((cfg.damage + (startLv2 ? 7 : 0)) * this.getHeroDamageMult());
    return {
      heroId: cfg.id,
      x: start.x,
      y: start.y,
      targetX: start.x,
      targetY: start.y,
      hp: startHp,
      maxHp: startHp,
      level: startLv2 ? 2 : 1,
      xp: 0,
      nextXp: startLv2 ? Math.round(80 * 1.55) : 80,
      speed: cfg.speed,
      damage: startDmg,
      attackTimer: 0,
      stance: 'idle',
      escortingVipId: null,
      engagedEnemyId: null,
      alive: true,
      respawnTimer: 0,
      facing: -1,
      walkPhase: 0,
      hitFlash: 0,
      lungeTimer: 0,
      apologyAuraTimer: 0,
      apologyCasts: 0,
      invulnTimer: 0,
      tauntTimer: 0,
      vipTipTimer: 0,
      bubbleText: null,
      bubbleTimer: 0,
    };
  }

  private createInitialStats(): RunStats {
    return {
      enemiesBlocked: 0,
      vipsEscorted: 0,
      vipsScared: 0,
      stealCasts: 0,
      goldStolen: 0,
      rugsBurst: 0,
      deletesDropped: 0,
      apologiesCasted: 0,
      leakRaidsTriggered: 0,
      faceFlips: 0,
      overclocksBought: 0,
      beaconGoldEarned: 0,
      mvpTower: null,
      maxCombo: 0,
      molesRevealed: 0,
      trucksDestroyed: 0,
      relicId: this.relicId,
    };
  }

  public setDifficulty(d: Difficulty): void {
    this.difficulty = d;
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
    }
    this.callbacks.onHudDirty();
  }

  public hasPolicy(id: PolicyId): boolean {
    return this.activePolicies.includes(id);
  }

  public selectPolicy(id: PolicyId): boolean {
    if (!this.pendingPolicies) return false;
    const chosen = this.pendingPolicies.find((p) => p.id === id);
    if (!chosen || this.activePolicies.includes(id)) return false;

    this.activePolicies.push(id);
    this.pendingPolicies = null;
    this.paused = false;

    if (id === 'pr_insurance') {
      const prevLives = this.lives;
      this.lives = Math.min(this.maxLives, this.lives + 4);
      const restored = this.lives - prevLives;
      this.hero.maxHp += 80;
      this.hero.alive = true;
      this.hero.respawnTimer = 0;
      this.hero.hp = this.hero.maxHp;
      const castle = this.getStage().castlePos;
      this.spawnBurst(castle.x - 24, castle.y - 16, '#4ade80', 18, 100);
      this.addFloatText(
        castle.x - 32,
        castle.y - 44,
        restored > 0
          ? t(this.lang, 'float.prInsured', { n: restored })
          : t(this.lang, 'float.prMaxHp'),
        '#4ade80',
        1.22
      );
      this.spawnBurst(this.hero.x, this.hero.y - 16, '#4ade80', 16, 95);
      this.addFloatText(this.hero.x, this.hero.y - 44, t(this.lang, 'float.heroMaxHp'), '#4ade80', 1.2);
    } else if (id === 'vacuum_carpet') {
      if (this.skillCds.rug > 0) {
        this.skillCds.rug = Math.max(0, this.skillCds.rug - 8);
      }
    } else if (id === 'vip_first_class') {
      for (const v of this.vips) {
        if (!v.fleeing) {
          v.baseSpeed *= 1.25;
          v.payout += 45;
        }
      }
    } else if (id === 'astroturf_bots') {
      for (const tw of this.towers) {
        if (tw.type === 'barracks') {
          this.syncBarracksGuards(tw);
        }
      }
    } else if (id === 'tiny_grey_tos') {
      for (const v of this.vips) {
        if (!v.fleeing) {
          v.baseSpeed *= 0.88;
          v.payout += 20;
        }
      }
    } else if (id === 'overclock_surge') {
      for (const tw of this.towers) {
        if (tw.type === 'barracks') {
          this.syncBarracksGuards(tw);
        }
      }
    } else if (id === 'combo_banker') {
      if (this.comboTimer > 0) {
        this.comboTimer = Math.min(6.7, this.comboTimer + 2.5);
      }
    } else if (id === 'zero_day_patch') {
      if (this.stageGadget) {
        this.stageGadget.cost = Math.max(5, Math.round(this.stageGadget.cost * 0.7));
        this.stageGadget.maxCd = Math.max(4, this.stageGadget.maxCd * 0.75);
        if (this.stageGadget.cd > 0) {
          this.stageGadget.cd = Math.min(this.stageGadget.maxCd, this.stageGadget.cd * 0.75);
        }
      }
    }
    this.checkPolicyMogulAchievement();

    const label = t(this.lang, `policy.${chosen.id}.title`);
    this.callbacks.onToast(
      t(this.lang, 'toast.policyActive', { name: label }),
      'good'
    );
    const extSfx = sfx as unknown as { policyPick?: () => void };
    if (extSfx.policyPick) extSfx.policyPick();
    else sfx.vipSuccess();
    if (
      this.autoWave &&
      !this.waveActive &&
      this.waveIndex > 0 &&
      !this.gameOver &&
      this.canCallNextWave()
    ) {
      this.autoWaveDelay = 1.4;
    }
    this.callbacks.onHudDirty();
    return true;
  }

  public getActiveBoss(): Enemy | null {
    let boss: Enemy | null = null;
    for (const e of this.enemies) {
      if (e.isBoss && e.hp > 0 && (!boss || e.dist > boss.dist)) {
        boss = e;
      }
    }
    return boss;
  }

  public findInspectableAt(
    x: number,
    y: number
  ): { kind: 'enemy'; enemy: Enemy } | { kind: 'vip'; vip: VipUnit } | null {
    // Hit-test VIPs first so players can inspect VIPs even when walking in a dense pack
    let bestVip: VipUnit | null = null;
    let bestVipDist = Infinity;
    const vipHitRadius = 20 + 16;
    for (const v of this.vips) {
      const d = Math.min(Math.hypot(x - v.x, y - v.y), Math.hypot(x - v.x, y - (v.y - 16)));
      if (d <= vipHitRadius && d < bestVipDist) {
        bestVipDist = d;
        bestVip = v;
      }
    }
    if (bestVip) return { kind: 'vip', vip: bestVip };

    let bestEnemy: Enemy | null = null;
    let bestEnemyDist = Infinity;
    for (const e of this.enemies) {
      const yOff = e.isFlying ? 26 : e.isBoss ? 22 : 12;
      const d = Math.min(Math.hypot(x - e.x, y - e.y), Math.hypot(x - e.x, y - (e.y - yOff)));
      if (d <= e.radius + 16 && d < bestEnemyDist) {
        bestEnemyDist = d;
        bestEnemy = e;
      }
    }
    if (bestEnemy) return { kind: 'enemy', enemy: bestEnemy };

    return null;
  }

  public isTrueMitSaint(): boolean {
    return this.stats.stealCasts === 0 && this.stats.vipsScared === 0 && !this.gameOver;
  }

  public getVictoryEnding(): EndingId {
    if (this.stats.goldStolen === 0 && this.stats.vipsScared === 0) {
      return 'saint';
    }
    if (
      this.stats.apologiesCasted >= 3 ||
      (this.stats.deletesDropped >= 2 && this.stats.goldStolen >= 180)
    ) {
      return 'unhinged';
    }
    return 'spin';
  }

  private getPendingDraftMilestone(completedWave: number): number | null {
    const milestones = this.bossRushMode ? [1, 3, 5, 8, 10] : [3, 6, 9];
    const endlessStart = this.bossRushMode ? 13 : 14;
    for (let w = endlessStart; w <= completedWave; w += 4) {
      milestones.push(w);
    }
    for (const m of milestones) {
      if (m <= completedWave && !this.draftedWaves.has(m)) {
        return m;
      }
    }
    return null;
  }

  private triggerPolicyDraft(): void {
    const pool = POLICY_POOL.filter(
      (p) => !this.activePolicies.includes(p.id) && (!this.ironMode || p.id !== 'blame_intern')
    );
    if (pool.length === 0) return;

    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const choices = shuffled.slice(0, Math.min(3, shuffled.length));
    this.pendingPolicies = choices;
    this.callbacks.onPolicyDraft?.(choices);
  }

  public reset(): void {
    this.starUpgrades = loadStarUpgrades();
    this.gold = this.getStartingGold();
    this.maxLives = this.getInitialMaxLives();
    this.lives = this.maxLives;
    this.leakAlarm = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.activePolicies = [];
    this.pendingPolicies = null;
    this.draftedWaves.clear();
    this.waveIndex = 0;
    this.endlessMode = false;
    this.waveActive = false;
    this.betweenWaveTimer = 0;
    this.victoryShown = false;
    this.gameOver = false;
    this.paused = false;
    this.speedMultiplier = 1;
    this.time = 0;
    this.screenShake = 0;
    this.signFlipTimer = 0;
    this.leakFlashTimer = 0;
    this.redCarpetTimer = 0;
    this.movePing = null;
    this.stageGadget = this.createInitialStageGadget();
    this.internShieldUsed = false;
    this.parachuteUsed = false;

    this.towers = [];
    this.guards = [];
    this.enemies = [];
    this.vips = [];
    this.projectiles = [];
    this.lightningArcs = [];
    this.leakPuddles = [];
    this.fakeRugs = [];
    this.scorchCraters = [];
    this.fallingDeletes = [];
    this.suctionBeams = [];
    this.particles = [];
    this.floatingTexts = [];
    this.comedyEffects = [];
    this.flyingCoins = [];
    this.waveBanner = null;
    this.spawnQueue = [];
    this.spawnTimer = 0;
    this.heroRegenIdle = 0;
    this.auditorPuddleCooldown.clear();
    this.auditorInspectedPuddles.clear();
    this.forkBoostTriggered.clear();
    this.forkBoostTimers.clear();
    this.bossPhaseTriggered.clear();
    this.bossRallyTimers.clear();
    this.armorShredTimers.clear();
    this.builtBaseTypes.clear();
    this.lv3TowersReached.clear();
    this.beaconBranchesBuilt.clear();
    this.lastRugBurstTime = -Infinity;
    this.lastHeroRageAt = -99;
    this.lastSlash99At = -99;
    this.lastSynergyTextAt = -99;
    this.lastSynergySparkAt = -99;
    this.lastInternAuraFloatAt = -99;
    if (this.activeHeadline !== null) {
      this.activeHeadline = null;
      this.callbacks.onHeadline?.(null);
    }
    this.deleteCastTimes = new WeakMap<FallingDeleteKey, number>();
    this.aiBotChainProjs = new WeakSet<Projectile>();
    this.whaleHeroProjs = new WeakSet<Projectile>();
    this.autoWaveDelay = 0;
    this.slotJackpotIndex = 0;
    this.heroChaseVipId = null;
    this.heroIgnoreVipTimer = 0;
    this.lastBgmIntensity = -1;
    this.eliteSpawnCounter = 0;
    this.runCashEarned = 0;
    this.careerRunCounted = false;
    this.careerVictoryCounted = false;
    this.careerHeroPlayCounted = false;
    this.careerRecordedBlocked = 0;
    this.careerRecordedVips = 0;
    this.careerRecordedCash = 0;
    this.careerRecordedGoldStolen = 0;
    this.careerRecordedOverclocks = 0;
    this.careerRecordedMoles = 0;
    this.careerRecordedTrucks = 0;
    this.proBonoVipCounter = 0;
    this.waveDamageTaken = 0;
    this.totalDamageTaken = 0;

    this.skillCds = { steal: 0, rug: 0, delete: 0, apology: 0 };
    this.hero = this.createInitialHero();
    this.stats = this.createInitialStats();
    (sfx as unknown as { setStageTheme?: (s: StageId) => void }).setStageTheme?.(this.stageId);
    this.syncBgmIntensity();
    this.callbacks.onHudDirty();
  }

  public reloadLocalState(): void {
    this.unlockedAchievements = loadUnlockedAchievements();
    this.starUpgrades = loadStarUpgrades();
    this.relicId = loadSelectedRelic();
    if (this.waveIndex === 0 && this.towers.length === 0 && this.time === 0) {
      this.gold = this.getStartingGold();
      this.maxLives = this.getInitialMaxLives();
      this.lives = this.maxLives;
      this.hero = this.createInitialHero();
      this.stats.relicId = this.relicId;
    }
    if (this.careerRunCounted) {
      this.careerRunCounted = false;
      this.careerVictoryCounted = false;
      this.careerHeroPlayCounted = false;
    }
    this.callbacks.onHudDirty();
  }

  private recordCareerOutcome(kind: 'victory' | 'defeat' | 'endless_over'): void {
    const countRun = !this.careerRunCounted;
    const countWin = kind === 'victory' && !this.careerVictoryCounted;
    const countHeroPlay = !this.careerHeroPlayCounted;

    this.careerRunCounted = true;
    if (kind === 'victory') this.careerVictoryCounted = true;
    this.careerHeroPlayCounted = true;

    const deltaBlocked = Math.max(0, this.stats.enemiesBlocked - this.careerRecordedBlocked);
    const deltaVips = Math.max(0, this.stats.vipsEscorted - this.careerRecordedVips);
    const deltaCash = Math.max(0, this.runCashEarned - this.careerRecordedCash);
    const deltaGoldStolen = Math.max(0, this.stats.goldStolen - this.careerRecordedGoldStolen);
    const curOverclocks = this.stats.overclocksBought ?? 0;
    const curMoles = this.stats.molesRevealed ?? 0;
    const curTrucks = this.stats.trucksDestroyed ?? 0;
    const deltaOverclocks = Math.max(0, curOverclocks - this.careerRecordedOverclocks);
    const deltaMoles = Math.max(0, curMoles - this.careerRecordedMoles);
    const deltaTrucks = Math.max(0, curTrucks - this.careerRecordedTrucks);

    this.careerRecordedBlocked = this.stats.enemiesBlocked;
    this.careerRecordedVips = this.stats.vipsEscorted;
    this.careerRecordedCash = this.runCashEarned;
    this.careerRecordedGoldStolen = this.stats.goldStolen;
    this.careerRecordedOverclocks = curOverclocks;
    this.careerRecordedMoles = curMoles;
    this.careerRecordedTrucks = curTrucks;

    const endlessWave =
      this.endlessMode && this.waveIndex > this.getTotalCampaignWaves() ? this.waveIndex : 0;

    const career = recordCareerRun({
      won: kind === 'victory',
      kills: deltaBlocked,
      vips: deltaVips,
      cash: deltaCash,
      goldStolen: deltaGoldStolen,
      overclocks: deltaOverclocks,
      endlessWave,
      maxCombo: this.stats.maxCombo ?? 0,
      heroId: this.heroId,
      relicId: this.relicId,
      molesRevealed: deltaMoles,
      trucksDestroyed: deltaTrucks,
      countRun,
      countWin,
      countHeroPlay,
    });

    if (career.relicsWon.length >= 3) {
      this.unlockAchievement('relic_master');
    }
    if (career.molesRevealed >= 5) {
      this.unlockAchievement('mole_catcher');
    }
    if (career.trucksDestroyed >= 3) {
      this.unlockAchievement('truck_wrecker');
    }
  }

  private unlockAchievement(id: AchievementId): boolean {
    if (this.unlockedAchievements.includes(id)) return false;
    this.unlockedAchievements.push(id);
    saveUnlockedAchievement(id);
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (def) {
      (sfx as unknown as { achievement?: () => void }).achievement?.();
      this.callbacks.onAchievement?.(def);
      this.callbacks.onHudDirty();
    }
    return true;
  }

  private checkAllBranchesAchievement(): void {
    const types = new Set<TowerBaseType>(this.builtBaseTypes);
    const lv3Ids = new Set<number>(this.lv3TowersReached);
    for (const tw of this.towers) {
      types.add(tw.type);
      if (tw.level === 3) lv3Ids.add(tw.id);
    }
    if (types.size >= 4 && lv3Ids.size >= 2) {
      this.unlockAchievement('all_branches');
    }
  }

  private checkTrilogyLordAchievement(): void {
    const trilogyIds: StageId[] = ['meadow', 'bridge', 'furnace'];
    const trilogyCleared = trilogyIds.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (trilogyCleared) {
      this.unlockAchievement('trilogy_lord');
    }
    const fiveDayIds: StageId[] = ['meadow', 'bridge', 'furnace', 'studio', 'court'];
    const fiveDayCleared = fiveDayIds.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (fiveDayCleared) {
      this.unlockAchievement('series_grandmaster');
    }
    const sixDayIds: StageId[] = ['meadow', 'bridge', 'furnace', 'studio', 'court', 'yacht'];
    const sixDayCleared = sixDayIds.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (sixDayCleared) {
      this.unlockAchievement('six_day_mogul');
    }
    const sevenDayIds: StageId[] = [
      'meadow',
      'bridge',
      'furnace',
      'studio',
      'court',
      'yacht',
      'moon',
    ];
    const sevenDayCleared = sevenDayIds.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (sevenDayCleared) {
      this.unlockAchievement('seven_day_emperor');
    }
    const eightDayIds: StageId[] = [
      'meadow',
      'bridge',
      'furnace',
      'studio',
      'court',
      'yacht',
      'moon',
      'meta',
    ];
    const eightDayCleared = eightDayIds.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (eightDayCleared) {
      this.unlockAchievement('eight_day_god');
    }
    const tenDayIds: StageId[] = [
      'meadow',
      'bridge',
      'furnace',
      'studio',
      'court',
      'yacht',
      'moon',
      'meta',
      'casino',
      'olympus',
    ];
    const tenDayCleared = tenDayIds.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (tenDayCleared) {
      this.unlockAchievement('ten_day_legend');
    }
    const twelveDayCleared = STAGE_ORDER.every((id) => {
      const rec = loadStageBestRecord(id);
      return rec !== null && rec.wave >= 10 && rec.stars >= 1;
    });
    if (twelveDayCleared) {
      this.unlockAchievement('twelve_day_complete');
    }
  }

  private checkPolicyMogulAchievement(): void {
    const policyCount = this.activePolicies.length;
    const ocCount = this.stats.overclocksBought ?? 0;
    if (policyCount >= 6 || (policyCount >= 4 && ocCount >= 3)) {
      this.unlockAchievement('policy_mogul');
    }
  }

  private checkHypeTycoonAchievement(): void {
    if (
      (this.beaconBranchesBuilt.has('a') && this.beaconBranchesBuilt.has('b')) ||
      (this.stats.beaconGoldEarned ?? 0) >= 150
    ) {
      this.unlockAchievement('hype_tycoon');
    }
  }

  public getMvpTower(): TowerMvpSummary | null {
    let best: Tower | null = null;
    let bestScore = 0;
    for (const tw of this.towers) {
      const dmg = tw.totalDamage ?? 0;
      const gold = tw.goldEarned ?? 0;
      const kills = tw.kills ?? 0;
      const score = dmg + gold * 8 + kills * 45;
      if (score > bestScore) {
        bestScore = score;
        best = tw;
      }
    }
    if (!best) return null;
    return {
      type: best.type,
      branch: best.branch,
      level: best.level,
      overclocked: Boolean(best.overclocked),
      kills: best.kills ?? 0,
      totalDamage: Math.round(best.totalDamage ?? 0),
      goldEarned: Math.round(best.goldEarned ?? 0),
    };
  }

  public checkStarCollectorAchievement(): void {
    const totalStars = getTotalEarnedStars();
    if (totalStars >= 10 && getTotalUpgradeLevels(this.starUpgrades) >= 3) {
      this.unlockAchievement('star_collector');
    }
    if (totalStars >= 36) {
      this.unlockAchievement('apex_36');
    }
  }

  private recordTowerDamage(towerId: number | null | undefined, amount: number, killed: boolean): void {
    if (towerId == null || amount <= 0) return;
    const tw = this.towers.find((t0) => t0.id === towerId);
    if (!tw) return;
    tw.totalDamage = (tw.totalDamage ?? 0) + amount;
    if (killed) {
      tw.kills = (tw.kills ?? 0) + 1;
    }
  }

  private recordTowerGold(towerId: number | null | undefined, amount: number): void {
    if (towerId == null || amount <= 0) return;
    const tw = this.towers.find((t0) => t0.id === towerId);
    if (!tw) return;
    tw.goldEarned = (tw.goldEarned ?? 0) + amount;
  }

  public spawnFlyingCoins(startX: number, startY: number, amount: number, count = 1): void {
    const total = Math.max(1, count);
    const perCoin = Math.max(1, Math.round(amount / total));
    for (let i = 0; i < total; i++) {
      if (this.flyingCoins.length >= MAX_FLYING_COINS) break;
      const jitterX = total > 1 ? (Math.random() - 0.5) * 28 : 0;
      const jitterY = total > 1 ? (Math.random() - 0.5) * 20 : 0;
      const sx = startX + jitterX;
      const sy = startY + jitterY;
      const dist = Math.hypot(GOLD_HUD_TARGET_X - sx, GOLD_HUD_TARGET_Y - sy);
      const duration = Math.min(0.86, Math.max(0.46, dist / 1050)) + i * 0.045;
      this.flyingCoins.push({
        x: sx,
        y: sy,
        startX: sx,
        startY: sy,
        targetX: GOLD_HUD_TARGET_X,
        targetY: GOLD_HUD_TARGET_Y,
        progress: 0,
        duration,
        amount: perCoin,
      });
    }
  }

  private syncBgmIntensity(): void {
    let level: 0 | 1 | 2 = 0;
    if (!this.gameOver && !this.victoryShown) {
      if (this.leakAlarm >= 70 || this.leakFlashTimer > 0 || this.enemies.some((e) => e.isBoss)) {
        level = 2;
      } else if (this.waveActive) {
        level = 1;
      }
    }
    if (level !== this.lastBgmIntensity) {
      this.lastBgmIntensity = level;
      (sfx as unknown as { setIntensity?: (lvl: 0 | 1 | 2) => void }).setIntensity?.(level);
    }
  }

  private cleanupEnemyTracking(enemyId: number): void {
    this.auditorPuddleCooldown.delete(enemyId);
    this.auditorInspectedPuddles.delete(enemyId);
    this.forkBoostTriggered.delete(enemyId);
    this.forkBoostTimers.delete(enemyId);
    this.bossPhaseTriggered.delete(enemyId);
    this.bossRallyTimers.delete(enemyId);
    this.armorShredTimers.delete(enemyId);
  }

  public getStars(): number {
    if (this.ironMode) return this.lives >= 1 ? 3 : 0;
    if (this.lives >= 18) return 3;
    if (this.lives >= 11) return 2;
    return 1;
  }

  private applyWaveMutators(def: WaveDef): WaveDef {
    const dailyBonus = this.activeDaily?.mutator === 'drone_swarm' ? (def.waveNumber >= 5 ? 3 : 2) : 0;
    const funAirBonus = this.funMutators.has('all_air') ? 3 : 0;
    const bonusCount = dailyBonus + funAirBonus;
    if (bonusCount === 0) return def;
    const lowerUnlock = this.getStage().entryMarkers[1].unlockWave;
    const dualActive = this.bossRushMode || def.waveNumber >= lowerUnlock || lowerUnlock <= 1;
    const absEvents: Array<{ t: number; lane: 0 | 1; entityType: EnemyKind | 'vip' }> = [];
    let acc = 0;
    for (const ev of def.events) {
      acc += ev.delay;
      absEvents.push({ t: acc, lane: ev.lane, entityType: ev.entityType });
    }
    for (let i = 0; i < bonusCount; i++) {
      const tSpawn = 2.4 + i * 3.2;
      const lane = (dualActive ? i % 2 : 0) as 0 | 1;
      absEvents.push({ t: tSpawn, lane, entityType: 'drone' });
    }
    absEvents.sort((a, b) => a.t - b.t);
    let prev = 0;
    const merged: SpawnEvent[] = absEvents.map((r) => {
      const delay = Math.max(0, r.t - prev);
      prev = r.t;
      return { delay, lane: r.lane, entityType: r.entityType };
    });
    return { ...def, events: merged };
  }

  public getNextWaveDef(): WaveDef {
    const nextNum = this.waveIndex + 1;
    const waves = this.bossRushMode ? BOSS_RUSH_WAVES : this.getStage().waves;
    const baseDef = nextNum <= waves.length ? waves[nextNum - 1] : generateEndlessWave(nextNum);
    return this.applyWaveMutators(baseDef);
  }

  public canCallNextWave(): boolean {
    if (this.gameOver || this.pendingPolicies !== null) return false;
    if (this.victoryShown && !this.endlessMode) return false;
    if (!this.endlessMode && this.waveIndex >= this.getTotalCampaignWaves()) return false;
    if (this.waveIndex === 0) return true;
    // Allow early call once current wave's spawns are done
    return this.spawnQueue.length === 0;
  }

  public getEarlyCallBonus(): number {
    if (this.waveIndex === 0 || !this.canCallNextWave()) return 0;
    const waveScale = Math.min(20, Math.max(0, this.waveIndex - 1) * 2);
    const base = this.waveActive
      ? 32 + waveScale
      : Math.max(12, Math.round(this.betweenWaveTimer * 3.0) + Math.floor(waveScale * 0.5));
    return this.funMutators.has('double_gold') ? base * 2 : base;
  }

  public callNextWave(): void {
    if (!this.canCallNextWave()) return;
    const stage = this.getStage();
    const totalCampaignWaves = this.getTotalCampaignWaves();
    const badge0 = stage.entryBadges[0];
    const bonusFxX = badge0.x + 72;
    const bonusFxY = badge0.y - 10;
    const wasActive = this.waveActive;
    const bonus = this.getEarlyCallBonus();
    if (bonus > 0) {
      this.addEarnedGold(bonus);
      this.spawnFlyingCoins(bonusFxX, bonusFxY, bonus, 2);
      this.addFloatText(bonusFxX, bonusFxY, `+$${bonus}`, '#facc15', 1.2);
      // Generous Kingdom Rush cooldown shave on early wave call
      const cdShave = wasActive ? 4 : Math.max(2, Math.round(this.betweenWaveTimer * 0.35));
      const hadCd =
        this.skillCds.steal > 0 ||
        this.skillCds.rug > 0 ||
        this.skillCds.delete > 0 ||
        this.skillCds.apology > 0;
      this.skillCds.steal = Math.max(0, this.skillCds.steal - cdShave);
      this.skillCds.rug = Math.max(0, this.skillCds.rug - cdShave);
      this.skillCds.delete = Math.max(0, this.skillCds.delete - cdShave);
      this.skillCds.apology = Math.max(0, this.skillCds.apology - cdShave);
      if (hadCd) {
        this.addFloatText(bonusFxX, bonusFxY + 26, t(this.lang, 'float.cdShave', { s: cdShave }), '#38bdf8', 0.98);
      }
    }

    const def = this.getNextWaveDef();
    this.waveIndex = def.waveNumber;
    this.waveActive = true;
    this.waveDamageTaken = 0;
    this.betweenWaveTimer = 0;
    this.autoWaveDelay = 0;
    this.spawnQueue = def.events.map((e) => ({ ...e }));
    this.spawnTimer = 0;

    const bannerDuration = 2.2;
    const tone: WaveBanner['tone'] =
      def.waveNumber === totalCampaignWaves
        ? 'boss'
        : def.waveNumber > totalCampaignWaves
          ? 'endless'
          : 'normal';
    let localizedDesc: string;
    if (def.waveNumber > totalCampaignWaves) {
      localizedDesc = t(this.lang, 'wave.endless', { n: def.waveNumber });
    } else if (this.bossRushMode) {
      const bossEv = def.events.find(
        (ev) => ev.entityType !== 'vip' && ENEMY_ARCHETYPES[ev.entityType].isBoss
      );
      const bossKind = bossEv && bossEv.entityType !== 'vip' ? bossEv.entityType : 'algo';
      const bossName = t(this.lang, `enemy.${bossKind}.name`);
      localizedDesc = t(this.lang, 'bossRush.waveTitle', { n: def.waveNumber, boss: bossName });
    } else {
      localizedDesc = t(this.lang, `wave.${stage.id}.${def.waveNumber}`);
    }
    let bannerTitle: string;
    let bannerSubtitle: string;
    if (tone === 'boss') {
      bannerTitle = t(this.lang, 'wave.bannerBoss', { total: totalCampaignWaves });
      bannerSubtitle = localizedDesc;
    } else if (tone === 'endless') {
      bannerTitle = t(this.lang, 'wave.bannerEndless', { n: def.waveNumber });
      bannerSubtitle =
        def.waveNumber % 3 === 0
          ? t(this.lang, 'wave.endlessSubBoss')
          : t(this.lang, 'wave.endlessSubNormal');
    } else {
      bannerTitle = t(this.lang, 'wave.bannerNormal', {
        n: def.waveNumber,
        total: totalCampaignWaves,
      });
      bannerSubtitle = localizedDesc;
    }
    this.waveBanner = {
      title: bannerTitle,
      subtitle: bannerSubtitle,
      timer: bannerDuration,
      maxTimer: bannerDuration,
      tone,
    };

    if (this.bossRushMode && def.waveNumber === 1) {
      const extRushSfx = sfx as unknown as { bossRushHorn?: () => void };
      if (extRushSfx.bossRushHorn) extRushSfx.bossRushHorn();
      else sfx.waveHorn();
    } else {
      sfx.waveHorn();
    }
    if (def.waveNumber === totalCampaignWaves) {
      const bossToastKey = def.events.some((ev) => ev.entityType === 'blogger')
        ? 'toast.bossIncomingBlogger'
        : def.events.some((ev) => ev.entityType === 'sniffer')
          ? 'toast.bossIncomingSniffer'
          : def.events.some((ev) => ev.entityType === 'streamer')
            ? 'toast.bossIncomingStreamer'
            : def.events.some((ev) => ev.entityType === 'judge')
              ? 'toast.bossIncomingJudge'
              : def.events.some((ev) => ev.entityType === 'shark')
                ? 'toast.bossIncomingShark'
                : def.events.some((ev) => ev.entityType === 'orbital')
                  ? 'toast.bossIncomingOrbital'
                  : def.events.some((ev) => ev.entityType === 'algo')
                    ? 'toast.bossIncomingAlgo'
                    : def.events.some((ev) => ev.entityType === 'dealer')
                      ? 'toast.bossIncomingDealer'
                      : def.events.some((ev) => ev.entityType === 'titan')
                        ? 'toast.bossIncomingTitan'
                        : def.events.some((ev) => ev.entityType === 'taxman')
                          ? 'toast.bossIncomingTaxman'
                          : def.events.some((ev) => ev.entityType === 'omega')
                            ? 'toast.bossIncomingOmega'
                            : 'toast.bossIncoming';
      this.callbacks.onToast(t(this.lang, bossToastKey), 'warn');
    } else {
      this.callbacks.onToast(
        t(this.lang, 'wave.toastFmt', { n: def.waveNumber, title: localizedDesc }),
        'info'
      );
    }
    if (def.waveNumber === 4 || def.waveNumber === 7) {
      const headlines: HeadlineEventId[] = ['vip_bonus', 'bot_sale', 'viral_surge'];
      const stageIdx = Math.max(0, STAGE_ORDER.indexOf(stage.id));
      const pickIdx = (stageIdx + (def.waveNumber === 7 ? 1 : 0)) % headlines.length;
      this.activeHeadline = {
        id: headlines[pickIdx],
        timer: 14,
        maxTimer: 14,
      };
      this.callbacks.onHeadline?.({ ...this.activeHeadline });
    }
    if (this.endlessMode && this.waveIndex >= 15) {
      this.unlockAchievement('endless_15');
    }
    this.syncBgmIntensity();
    this.callbacks.onWaveStart?.(stage.id, def.waveNumber);
    this.callbacks.onHudDirty();
  }

  public enterEndlessMode(): void {
    this.endlessMode = true;
    this.victoryShown = false;
    this.paused = false;
    this.betweenWaveTimer = 8;
    if (this.autoWave) {
      this.autoWaveDelay = 1.4;
    }
    this.callbacks.onToast(t(this.lang, 'toast.endlessStart'), 'purple');
    this.syncBgmIntensity();
    this.callbacks.onHudDirty();
  }

  // ---- Tower CRUD ----

  public getTowerAtPad(padId: string): Tower | undefined {
    return this.towers.find((tw) => tw.padId === padId);
  }

  public getTowerCost(baseCost: number): number {
    let mult = 1;
    if (this.hasPolicy('temu_flash_sale')) mult *= 0.8;
    if (this.activeDaily?.mutator === 'turbo_economy') mult *= 0.85;
    return mult === 1 ? baseCost : Math.max(10, Math.round(baseCost * mult));
  }

  public getOverclockCost(): number {
    let mult = this.getOverclockMasteryDiscount();
    if (this.hasPolicy('temu_flash_sale')) mult *= 0.8;
    if (this.activeDaily?.mutator === 'turbo_economy') mult *= 0.85;
    const base = Math.round(OVERCLOCK_BASE_COST * mult);
    if (this.relicId === 'overtime_coffee') {
      return Math.max(60, base - 50);
    }
    return Math.max(50, base);
  }

  public getEffectiveTowerRange(tw: Tower): number {
    const stat = getTowerStat(tw.type, tw.level, tw.branch);
    const ndaMult = this.hasPolicy('nda_blanket') ? 1.12 : 1;
    const ocMult = tw.overclocked ? 1.1 : 1;
    const beaconMult = tw.type === 'beacon' ? 1 : (tw.beaconRangeMult ?? 1);
    const diceRangeMult = (tw.diceDebuffTimer ?? 0) > 0 ? 0.65 : 1;
    return stat.range * ndaMult * ocMult * beaconMult * diceRangeMult;
  }

  private refreshBeaconAuras(): void {
    for (const tw of this.towers) {
      tw.beaconSpeedMult = 1;
      tw.beaconRangeMult = 1;
      tw.beaconCritBonus = 0;
    }
    const masteryMult = this.getBeaconMasteryMult();
    const activeBeacons = this.towers.filter(
      (b) => b.type === 'beacon' && (b.jamTimer ?? 0) <= 0 && (b.frozenTimer ?? 0) <= 0
    );
    if (activeBeacons.length === 0) return;

    for (const b of activeBeacons) {
      const bRange = this.getEffectiveTowerRange(b);
      const isLv3A = b.level === 3 && b.branch === 'a';
      const baseSpeedBonus = b.level === 1 ? 0.16 : isLv3A ? 0.32 : 0.22;
      const effectiveSpeedBonus = baseSpeedBonus * masteryMult + (b.overclocked ? 0.1 : 0);
      const bSpeedMult = 1 / (1 + effectiveSpeedBonus);
      const bRangeMult = b.level === 1 ? 1.12 : isLv3A ? 1.2 : 1.16;
      const bCritBonus = isLv3A ? 0.15 : 0;

      for (const tw of this.towers) {
        if (tw.type === 'beacon') continue;
        if (Math.hypot(tw.x - b.x, tw.y - b.y) > bRange) continue;
        if (bSpeedMult < (tw.beaconSpeedMult ?? 1)) {
          tw.beaconSpeedMult = bSpeedMult;
        }
        if (bRangeMult > (tw.beaconRangeMult ?? 1)) {
          tw.beaconRangeMult = bRangeMult;
        }
        if (bCritBonus > (tw.beaconCritBonus ?? 0)) {
          tw.beaconCritBonus = bCritBonus;
        }
      }
    }
  }

  public buildTower(padId: string, type: TowerBaseType): boolean {
    const pad = this.getStage().pads.find((p) => p.id === padId);
    if (!pad || this.getTowerAtPad(padId)) return false;
    const stat = getTowerStat(type, 1, 'none');
    const cost = this.getTowerCost(stat.cost);
    if (this.gold < cost) return false;

    this.gold -= cost;
    const tower: Tower = {
      id: this.nextId++,
      padId: pad.id,
      x: pad.x,
      y: pad.y,
      type,
      level: 1,
      branch: 'none',
      totalSpent: cost,
      cooldownTimer: 0.2,
      shotsFired: 0,
      rampStacks: 0,
      rampDecay: 0,
      recoil: 0,
      rallyPoint: { ...pad.defaultRally },
      guardIds: [],
      targetPriority: 'first',
      kills: 0,
      totalDamage: 0,
      goldEarned: 0,
      jamTimer: 0,
      frozenTimer: 0,
      overclocked: false,
      auraPulseTimer: type === 'beacon' ? 1.2 : undefined,
      beaconSpeedMult: 1,
      beaconRangeMult: 1,
      beaconCritBonus: 0,
      slotFeverTimer: 0,
      diceDebuffTimer: 0,
    };
    this.towers.push(tower);
    this.builtBaseTypes.add(type);
    if (type === 'barracks') {
      this.syncBarracksGuards(tower);
    }
    this.refreshBeaconAuras();
    this.spawnBurst(pad.x, pad.y, '#fde047', 12, 85);
    sfx.build();
    if (this.hasPolicy('temu_flash_sale')) {
      (sfx as unknown as { temuDiscount?: () => void }).temuDiscount?.();
    }
    this.checkAllBranchesAchievement();
    this.callbacks.onHudDirty();
    return true;
  }

  public cycleTowerTargetPriority(towerId: number): TargetPriority | null {
    const tw = this.towers.find((x) => x.id === towerId);
    if (!tw || tw.type === 'barracks' || tw.type === 'beacon') return null;
    const current: TargetPriority = tw.targetPriority ?? 'first';
    const next: TargetPriority =
      current === 'first' ? 'strong' : current === 'strong' ? 'weak' : 'first';
    tw.targetPriority = next;
    sfx.inspect?.();
    this.callbacks.onHudDirty();
    return next;
  }

  public upgradeTower(towerId: number, branch: TowerBranch = 'none'): boolean {
    const tw = this.towers.find((x) => x.id === towerId);
    if (!tw || tw.level >= 3) return false;
    const nextLevel = (tw.level + 1) as 2 | 3;
    const targetBranch: TowerBranch = nextLevel === 3 ? (branch === 'b' ? 'b' : 'a') : 'none';
    const stat = getTowerStat(tw.type, nextLevel, targetBranch);
    const cost = this.getTowerCost(stat.cost);
    if (this.gold < cost) return false;

    this.gold -= cost;
    tw.level = nextLevel;
    tw.branch = targetBranch;
    tw.totalSpent += cost;
    tw.recoil = 1;
    if (tw.type === 'barracks') {
      this.syncBarracksGuards(tw);
    }
    if (nextLevel === 3) {
      this.lv3TowersReached.add(tw.id);
      if (tw.type === 'beacon' && (targetBranch === 'a' || targetBranch === 'b')) {
        this.beaconBranchesBuilt.add(targetBranch);
        if (targetBranch === 'a') {
          tw.auraPulseTimer = 1.0;
        }
        this.checkHypeTycoonAchievement();
      }
    }
    this.refreshBeaconAuras();
    this.spawnBurst(tw.x, tw.y - 16, nextLevel === 3 ? '#c084fc' : '#38bdf8', 18, 110);
    sfx.build();
    if (this.hasPolicy('temu_flash_sale')) {
      (sfx as unknown as { temuDiscount?: () => void }).temuDiscount?.();
    }
    this.checkAllBranchesAchievement();
    this.callbacks.onHudDirty();
    return true;
  }

  public overclockTower(towerId: number): boolean {
    const tw = this.towers.find((x) => x.id === towerId);
    if (!tw || tw.level < 3 || tw.overclocked) return false;
    const cost = this.getOverclockCost();
    if (this.gold < cost) return false;

    this.gold -= cost;
    tw.overclocked = true;
    tw.totalSpent += cost;
    tw.recoil = 1;
    if (tw.type === 'barracks') {
      this.syncBarracksGuards(tw);
    }
    if (this.hasPolicy('overclock_surge')) {
      for (const other of this.towers) {
        if (other.type === 'barracks' && other.id !== tw.id) {
          this.syncBarracksGuards(other);
        }
      }
    }
    this.refreshBeaconAuras();
    this.stats.overclocksBought = (this.stats.overclocksBought ?? 0) + 1;
    this.pushComedyEffect({
      kind: 'overclockBurst',
      x: tw.x,
      y: tw.y - 20,
      radius: 78,
      life: 0.95,
      maxLife: 0.95,
    });
    this.spawnBurst(tw.x, tw.y - 20, '#facc15', 22, 130);
    this.spawnBurst(tw.x, tw.y - 20, '#38bdf8', 12, 100);
    this.addFloatText(tw.x, tw.y - 46, t(this.lang, 'float.overclocked'), '#fde047', 1.24);
    const extOcSfx = sfx as unknown as { overclockPower?: () => void };
    if (extOcSfx.overclockPower) extOcSfx.overclockPower();
    else sfx.build();
    if ((this.stats.overclocksBought ?? 0) >= 2) {
      this.unlockAchievement('overclock_lord');
    }
    this.checkPolicyMogulAchievement();
    this.callbacks.onHudDirty();
    return true;
  }

  public sellTower(towerId: number): boolean {
    const idx = this.towers.findIndex((x) => x.id === towerId);
    if (idx === -1) return false;
    const tw = this.towers[idx];
    const refund = Math.round(tw.totalSpent * this.getSellRefundRate());
    this.gold += refund;
    // Despawn all guards belonging to this tower and release every engaged enemy cleanly
    const removedGuardIds = new Set<number>();
    for (const g of this.guards) {
      if (g.towerId === tw.id) {
        removedGuardIds.add(g.id);
        if (g.engagedEnemyId !== null) {
          this.releaseEnemyFromGuard(g.engagedEnemyId, g.id);
        }
        if (g.alive) {
          this.spawnBurst(g.x, g.y - 6, '#cbd5e1', 5, 45);
        }
      }
    }
    if (removedGuardIds.size > 0) {
      for (const e of this.enemies) {
        if (e.engagedByGuardId !== null && removedGuardIds.has(e.engagedByGuardId)) {
          e.engagedByGuardId = null;
        }
      }
      this.guards = this.guards.filter((g) => !removedGuardIds.has(g.id));
    }
    tw.guardIds = [];
    this.towers.splice(idx, 1);
    if (tw.overclocked && this.hasPolicy('overclock_surge')) {
      for (const other of this.towers) {
        if (other.type === 'barracks') {
          this.syncBarracksGuards(other);
        }
      }
    }
    this.refreshBeaconAuras();
    this.addFloatText(tw.x, tw.y - 24, `+$${refund}`, '#facc15', 1.1);
    this.spawnBurst(tw.x, tw.y, '#94a3b8', 10, 70);
    sfx.sell();
    this.callbacks.onHudDirty();
    return true;
  }

  public setBarracksRally(towerId: number, x: number, y: number): boolean {
    const tw = this.towers.find((t0) => t0.id === towerId);
    if (!tw || tw.type !== 'barracks') return false;
    const effectiveRange = this.getEffectiveTowerRange(tw);
    let rx = x;
    let ry = y;
    const clampToRange = (px: number, py: number) => {
      const d = Math.hypot(px - tw.x, py - tw.y);
      if (d > effectiveRange && d > 0.001) {
        const ratio = effectiveRange / d;
        return { x: tw.x + (px - tw.x) * ratio, y: tw.y + (py - tw.y) * ratio };
      }
      return { x: px, y: py };
    };
    ({ x: rx, y: ry } = clampToRange(rx, ry));
    // Snap gently onto nearest road centerline if close so guards form a tight roadblock
    const road = closestStageRoadSample(this.stageId, rx, ry);
    if (road.distToRoad <= 46) {
      ({ x: rx, y: ry } = clampToRange(road.x, road.y));
    }
    tw.rallyPoint = { x: rx, y: ry };
    this.syncBarracksGuards(tw);
    // Disengage guards from faraway fights so they reposition immediately to the new flag
    for (const g of this.guards) {
      if (g.towerId === tw.id && g.engagedEnemyId !== null) {
        const en = this.enemies.find((e) => e.id === g.engagedEnemyId);
        if (!en || Math.hypot(en.x - g.homeX, en.y - g.homeY) > 95) {
          this.releaseEnemyFromGuard(g.engagedEnemyId, g.id);
          g.engagedEnemyId = null;
        }
      }
    }
    this.movePing = { x: rx, y: ry, timer: 0.7 };
    sfx.build();
    return true;
  }

  private syncBarracksGuards(tw: Tower): void {
    const stat = getTowerStat(tw.type, tw.level, tw.branch);
    // Orient 3-guard chevron cleanly across and along the road at rallyPoint
    const road = closestStageRoadSample(this.stageId, tw.rallyPoint.x, tw.rallyPoint.y);
    const tx = road.tx;
    const ty = road.ty;
    const nx = road.nx;
    const ny = road.ny;
    const offsets = [
      { x: tx * 11 + nx * 13, y: ty * 11 + ny * 13 },
      { x: tx * 11 - nx * 13, y: ty * 11 - ny * 13 },
      { x: -tx * 13, y: -ty * 13 },
    ];
    const variant: Guard['variant'] =
      tw.level === 3 ? (tw.branch === 'a' ? 'vouched' : 'bot') : 'normal';
    const hasAstroturf = this.hasPolicy('astroturf_bots');
    const ocHpMult = tw.overclocked ? 1.35 : 1;
    const ocDmgMult = tw.overclocked ? 1.25 : 1;
    const ocCdMult = tw.overclocked ? 0.85 : 1;
    const guardMaxHp = Math.round((stat.guardHp ?? 90) * this.getGuardHpMult() * ocHpMult);
    const guardDamage = Math.round((stat.guardDamage ?? 8) * ocDmgMult * this.getTowerDamageMult());
    const guardCooldown =
      (hasAstroturf ? stat.cooldown / 1.15 : stat.cooldown) * ocCdMult * this.getTowerCdMult();

    const existing = this.guards.filter((g) => g.towerId === tw.id);
    while (existing.length < 3) {
      const i = existing.length;
      const g: Guard = {
        id: this.nextId++,
        towerId: tw.id,
        x: tw.x,
        y: tw.y + 8,
        homeX: tw.rallyPoint.x + offsets[i].x,
        homeY: tw.rallyPoint.y + offsets[i].y,
        hp: guardMaxHp,
        maxHp: guardMaxHp,
        damage: guardDamage,
        armor: stat.guardArmor ?? 0.08,
        attackTimer: 0,
        attackCooldown: guardCooldown,
        engagedEnemyId: null,
        respawnTimer: 0,
        alive: true,
        facing: -1,
        walkPhase: Math.random() * 6,
        hitFlash: 0,
        lungeTimer: 0,
        variant,
        salutingVip: false,
      };
      this.guards.push(g);
      existing.push(g);
    }

    existing.forEach((g, idx) => {
      const off = offsets[idx % 3];
      g.homeX = tw.rallyPoint.x + off.x;
      g.homeY = tw.rallyPoint.y + off.y;
      if (guardMaxHp > g.maxHp && g.alive) {
        g.hp += guardMaxHp - g.maxHp;
      }
      g.maxHp = guardMaxHp;
      g.damage = guardDamage;
      g.armor = stat.guardArmor ?? 0.08;
      g.attackCooldown = guardCooldown;
      g.variant = variant;
    });
    tw.guardIds = existing.map((g) => g.id);
  }

  // ---- Hero & Ultimates ----

  public moveHeroTo(x: number, y: number): void {
    if (!this.hero.alive) return;
    const clampedX = Math.max(42, Math.min(1238, x));
    const clampedY = Math.max(70, Math.min(642, y));
    this.hero.targetX = clampedX;
    this.hero.targetY = clampedY;

    // Immediately disengage Lord Theo cleanly from any melee combat
    if (this.hero.engagedEnemyId !== null) {
      this.hero.engagedEnemyId = null;
    }
    for (const e of this.enemies) {
      if (e.engagedByHero) e.engagedByHero = false;
    }

    // If user clicked directly on/near an active VIP, auto-intercept & escort that VIP!
    let targetVip: VipUnit | null = null;
    let bestVipDist = this.starUpgrades.vip_carpet > 0 ? 72 : 58;
    for (const v of this.vips) {
      if (v.fleeing) continue;
      const d = Math.hypot(v.x - clampedX, v.y - clampedY);
      if (d < bestVipDist) {
        bestVipDist = d;
        targetVip = v;
      }
    }

    if (targetVip) {
      this.heroChaseVipId = targetVip.id;
      this.heroIgnoreVipTimer = 0;
    } else {
      this.heroChaseVipId = null;
      // Clicking away from an escorted VIP immediately breaks escort stance without snapping back
      if (this.hero.escortingVipId !== null || this.hero.stance === 'vip') {
        this.hero.escortingVipId = null;
        this.hero.stance = 'idle';
        this.heroIgnoreVipTimer = 0.85;
      } else {
        this.hero.stance = 'idle';
      }
    }

    // Keep attack timer primed so he responds snappily on reaching a fight
    this.hero.attackTimer = Math.min(this.hero.attackTimer, 0.18);
    this.movePing = { x: this.hero.targetX, y: this.hero.targetY, timer: 0.7 };
  }

  public castStealTelemetry(): boolean {
    if (this.gameOver || this.pendingPolicies !== null || this.skillCds.steal > 0) return false;
    this.skillCds.steal = Math.max(4, Math.round(SKILL_CDS.steal * this.getSkillCdMult() * 10) / 10);
    this.signFlipTimer = 2.6;
    this.stats.stealCasts++;

    const hasStealth = this.hasPolicy('stealth_pipes');
    const goldMult = hasStealth ? 1.35 : 1;
    const perEnemy = Math.round(18 * goldMult);
    const perVip = Math.round(25 * goldMult);
    const minEarn = Math.round(45 * goldMult);

    let earned = 0;
    const targets: Array<{ x: number; y: number; isVip: boolean }> = [];

    for (const e of this.enemies) {
      earned += perEnemy;
      targets.push({ x: e.x, y: e.y - 12, isVip: false });
      this.addFloatText(e.x, e.y - 28, `+$${perEnemy}`, '#d8b4fe', 0.95);
    }
    for (const v of this.vips) {
      if (!v.fleeing) {
        earned += perVip;
        targets.push({ x: v.x, y: v.y - 16, isVip: true });
        this.addFloatText(v.x, v.y - 30, t(this.lang, 'float.stealth', { g: perVip }), '#fde047', 0.95);
      }
    }
    if (earned < minEarn) earned = minEarn;
    this.addEarnedGold(earned);
    this.stats.goldStolen += earned;

    for (const tgt of targets) {
      this.suctionBeams.push({
        targetX: tgt.x,
        targetY: tgt.y,
        isVip: tgt.isVip,
        life: 1.4,
        maxLife: 1.4,
      });
    }

    // Drop 2–3 leaked data puddles on the road
    const puddleCount = Math.min(3, Math.max(2, Math.floor(targets.length / 3)));
    for (let i = 0; i < puddleCount; i++) {
      let px: number;
      let py: number;
      if (targets.length > 0) {
        const pick = targets[Math.floor(Math.random() * targets.length)];
        px = pick.x + (Math.random() - 0.5) * 28;
        py = pick.y + (Math.random() - 0.5) * 18;
      } else {
        const lowerUnlockWave = this.getStage().entryMarkers[1].unlockWave;
        const dualActive = this.bossRushMode || this.waveIndex >= lowerUnlockWave || lowerUnlockWave <= 1;
        const lane = (dualActive ? i % 2 : 0) as 0 | 1;
        const pt = sampleStagePathAt(this.stageId, lane, 320 + Math.random() * 520, 0);
        px = pt.x;
        py = pt.y;
      }
      this.leakPuddles.push({
        id: this.nextId++,
        x: px,
        y: py,
        radius: 34,
        pulse: Math.random() * 6,
      });
    }
    while (this.leakPuddles.length > 5) {
      this.leakPuddles.shift();
    }

    const castle = this.getStage().castlePos;
    this.addFloatText(castle.x - 10, castle.y - 165, t(this.lang, 'float.telemetry', { g: earned }), '#e879f9', 1.3);
    this.spawnBurst(castle.x, castle.y - 95, '#c084fc', 18, 110);
    if (targets.length > 0) {
      const coinSamples = Math.min(6, targets.length);
      const perCoinAmt = Math.max(1, Math.round(earned / coinSamples));
      for (let i = 0; i < coinSamples; i++) {
        const idx = Math.floor((i * targets.length) / coinSamples);
        const tgt = targets[idx];
        this.spawnFlyingCoins(tgt.x, tgt.y, perCoinAmt, 1);
      }
    } else {
      this.spawnFlyingCoins(castle.x, castle.y - 95, earned, 3);
    }
    sfx.stealTelemetry();
    this.callbacks.onToast(t(this.lang, 'toast.stealOk', { g: earned }), 'purple');

    const baseAlarm = hasStealth ? 28 : 34;
    const astroturfPenalty = this.hasPolicy('astroturf_bots') ? 5 : 0;
    const burnerMult = this.relicId === 'burner_phone' ? 0.7 : 1;
    this.addLeakAlarm((baseAlarm + astroturfPenalty) * burnerMult);
    this.callbacks.onHudDirty();
    return true;
  }

  public castFakeDeleteRug(x: number, y: number): boolean {
    if (this.gameOver || this.pendingPolicies !== null || this.skillCds.rug > 0) return false;
    const baseRugCd = Math.max(8, SKILL_CDS.rug - (this.hasPolicy('vacuum_carpet') ? 8 : 0));
    this.skillCds.rug = Math.max(
      5,
      Math.round(baseRugCd * this.getRugDeleteCdMult() * this.getSkillCdMult() * 10) / 10
    );
    const radius = 92;

    const trapped: Enemy[] = [];
    const remainingEnemies: Enemy[] = [];
    for (const e of this.enemies) {
      if (!e.isBoss && !e.isFlying && trapped.length < 8 && Math.hypot(e.x - x, e.y - y) <= radius) {
        if (e.camouflaged) {
          this.revealStealthEnemy(e);
        }
        if (e.engagedByGuardId !== null) {
          this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
          e.engagedByGuardId = null;
        }
        if (e.engagedByHero) {
          e.engagedByHero = false;
          if (this.hero.engagedEnemyId === e.id) this.hero.engagedEnemyId = null;
        }
        trapped.push(e);
      } else {
        remainingEnemies.push(e);
      }
    }
    this.enemies = remainingEnemies;

    // Clean nearby leak puddles!
    const beforePuddles = this.leakPuddles.length;
    this.leakPuddles = this.leakPuddles.filter((p) => Math.hypot(p.x - x, p.y - y) > radius + 24);
    const cleaned = beforePuddles - this.leakPuddles.length;

    const alarmDrop = 25 + cleaned * 6;
    this.leakAlarm = Math.max(0, this.leakAlarm - alarmDrop);

    this.fakeRugs.push({
      id: this.nextId++,
      x,
      y,
      radius: 56,
      elapsed: 0,
      duration: 25,
      trapped,
      cleanedPuddles: cleaned,
    });

    this.spawnBurst(x, y, '#fbbf24', 18, 100);
    this.addFloatText(
      x,
      y - 26,
      trapped.length > 0
        ? t(this.lang, 'float.swept', { n: trapped.length, p: alarmDrop })
        : t(this.lang, 'float.cleaned', { p: alarmDrop }),
      '#fde047',
      1.15
    );
    sfx.rugSweep();
    if (trapped.length >= 4 || cleaned >= 2) {
      this.unlockAchievement('carpet_combo');
    }
    this.callbacks.onHudDirty();
    return true;
  }

  public castFourAmDelete(x: number, y: number): boolean {
    if (this.gameOver || this.pendingPolicies !== null || this.skillCds.delete > 0) return false;
    this.skillCds.delete = Math.max(
      8,
      Math.round(SKILL_CDS.delete * this.getRugDeleteCdMult() * this.getSkillCdMult() * 10) / 10
    );
    this.stats.deletesDropped++;

    const del: FallingDeleteKey = {
      x,
      y,
      radius: 108,
      elapsed: 0,
      impactTime: 0.52,
      impacted: false,
      fadeTime: 1.5,
    };
    this.deleteCastTimes.set(del, this.time);
    this.fallingDeletes.push(del);
    this.pushComedyEffect({
      kind: 'cameraFlash',
      x,
      y,
      radius: 96,
      life: 0.45,
      maxLife: 0.45,
    });
    this.addFloatText(x, y - 34, t(this.lang, 'float.screenshot'), '#e2e8f0', 1.0);
    (sfx as unknown as { deleteCast?: () => void }).deleteCast?.();
    this.callbacks.onHudDirty();
    return true;
  }

  public castApology(): boolean {
    return this.castRingLightApology();
  }

  public castRingLightApology(): boolean {
    if (this.gameOver || this.pendingPolicies !== null || this.skillCds.apology > 0 || !this.hero.alive) return false;
    this.skillCds.apology = this.getHeroSkillMaxCd();
    this.hero.apologyCasts++;
    this.stats.apologiesCasted++;

    if (this.heroId === 'pr_queen') {
      this.hero.apologyAuraTimer = 3.0;
      for (const e of this.enemies) {
        if (e.camouflaged) {
          this.revealStealthEnemy(e);
        }
        e.confusedTimer = Math.max(e.confusedTimer ?? 0, 2.8);
      }
      if (this.leakPuddles.length > 0) {
        for (const p of this.leakPuddles) {
          this.spawnBurst(p.x, p.y, '#38bdf8', 8, 75);
        }
        this.leakPuddles = [];
      }
      this.leakAlarm = Math.max(0, this.leakAlarm - 22);
      this.pushComedyEffect({
        kind: 'spinStorm',
        x: this.hero.x,
        y: this.hero.y - 16,
        radius: 260,
        life: 1.5,
        maxLife: 1.5,
      });
      this.pushParticle({
        x: this.hero.x,
        y: this.hero.y - 12,
        vx: 0,
        vy: 0,
        size: 220,
        color: '#22d3ee',
        life: 0.55,
        maxLife: 0.55,
        ring: true,
      });
      this.spawnBurst(this.hero.x, this.hero.y - 16, '#38bdf8', 24, 145);
      const extSpinSfx = sfx as unknown as {
        spinStorm?: () => void;
        playVoice?: (s: string) => void;
      };
      if (extSpinSfx.spinStorm) extSpinSfx.spinStorm();
      else sfx.apology();
      extSpinSfx.playVoice?.('pr_queen');
      this.callbacks.onToast(t(this.lang, 'toast.spinStorm'), 'good');
      this.callbacks.onHudDirty();
      return true;
    }

    if (this.heroId === 'intern') {
      this.hero.hp = this.hero.maxHp;
      this.hero.invulnTimer = 4.5;
      this.hero.tauntTimer = 4.5;
      this.hero.apologyAuraTimer = 4.5;
      this.leakAlarm = Math.max(0, this.leakAlarm - 26);
      this.screenShake = Math.max(this.screenShake, 9);

      const internUltDmg = Math.round(140 * this.getHeroDamageMult());
      for (const e of [...this.enemies]) {
        if (!e.isFlying && Math.hypot(e.x - this.hero.x, e.y - this.hero.y) <= 170) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          this.damageEnemy(e, internUltDmg, 'true');
        }
      }
      for (const e of this.enemies) {
        if (!e.isFlying && Math.hypot(e.x - this.hero.x, e.y - this.hero.y) <= 230) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          if (e.engagedByGuardId !== null) {
            this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
            e.engagedByGuardId = null;
          }
          e.engagedByHero = true;
        }
      }

      this.pushComedyEffect({
        kind: 'internTaunt',
        x: this.hero.x,
        y: this.hero.y - 14,
        radius: 170,
        life: 1.2,
        maxLife: 1.2,
      });
      this.pushParticle({
        x: this.hero.x,
        y: this.hero.y - 14,
        vx: 0,
        vy: 0,
        size: 170,
        color: '#facc15',
        life: 0.52,
        maxLife: 0.52,
        ring: true,
      });
      this.spawnBurst(this.hero.x, this.hero.y - 14, '#f59e0b', 28, 155);
      const extInternSfx = sfx as unknown as {
        internBlame?: () => void;
        playVoice?: (s: string) => void;
      };
      if (extInternSfx.internBlame) extInternSfx.internBlame();
      else sfx.apology();
      extInternSfx.playVoice?.('intern');
      this.callbacks.onToast(t(this.lang, 'toast.internBlame'), 'good');
      this.callbacks.onHudDirty();
      return true;
    }

    if (this.heroId === 'ai_bot') {
      this.hero.apologyAuraTimer = 3.2;
      this.leakAlarm = Math.max(0, this.leakAlarm - 20);
      this.screenShake = Math.max(this.screenShake, 7);

      const holoOffsets = [
        { x: -32, y: -16 },
        { x: 32, y: -16 },
        { x: -28, y: 22 },
        { x: 28, y: 22 },
      ];
      const holoDmg = Math.round(18 * this.getHeroDamageMult());
      for (const off of holoOffsets) {
        const gx = Math.max(40, Math.min(1180, this.hero.x + off.x));
        const gy = Math.max(75, Math.min(660, this.hero.y + off.y));
        this.guards.push({
          id: this.nextId++,
          towerId: null,
          x: gx,
          y: gy,
          homeX: gx,
          homeY: gy,
          hp: 150,
          maxHp: 150,
          damage: holoDmg,
          armor: 0.2,
          attackTimer: 0,
          attackCooldown: 0.78,
          engagedEnemyId: null,
          respawnTimer: 0,
          alive: true,
          facing: -1,
          walkPhase: Math.random() * 6,
          hitFlash: 0,
          lungeTimer: 0,
          tempLife: 9.0,
          variant: 'holo',
          zapTimer: 0.25,
          salutingVip: false,
        });
      }

      const aiUltDmg = Math.round(90 * this.getHeroDamageMult());
      for (const e of [...this.enemies]) {
        if (Math.hypot(e.x - this.hero.x, e.y - this.hero.y) <= 165) {
          this.damageEnemy(e, aiUltDmg, 'true');
        }
      }

      this.pushComedyEffect({
        kind: 'aiSwarm',
        x: this.hero.x,
        y: this.hero.y - 14,
        radius: 165,
        life: 1.35,
        maxLife: 1.35,
      });
      this.pushParticle({
        x: this.hero.x,
        y: this.hero.y - 14,
        vx: 0,
        vy: 0,
        size: 165,
        color: '#22d3ee',
        life: 0.5,
        maxLife: 0.5,
        ring: true,
      });
      this.spawnBurst(this.hero.x, this.hero.y - 14, '#22d3ee', 26, 150);
      const extAiSfx = sfx as unknown as {
        aiCloneSwarm?: () => void;
        playVoice?: (s: string) => void;
      };
      if (extAiSfx.aiCloneSwarm) extAiSfx.aiCloneSwarm();
      else sfx.apology();
      extAiSfx.playVoice?.('ai_bot');
      this.callbacks.onToast(t(this.lang, 'toast.aiSwarm'), 'good');
      this.callbacks.onHudDirty();
      return true;
    }

    if (this.heroId === 'vc_whale') {
      this.hero.apologyAuraTimer = 3.2;
      this.leakAlarm = Math.max(0, this.leakAlarm - 24);
      this.screenShake = Math.max(this.screenShake, 8);

      const buyoutTargets = this.enemies
        .filter((e) => !e.isBoss && e.hp > 0)
        .sort((a, b) => a.hp - b.hp || b.dist - a.dist)
        .slice(0, 2);

      for (const target of buyoutTargets) {
        if (!this.enemies.includes(target)) continue;
        if (target.camouflaged) {
          this.revealStealthEnemy(target);
        }
        const tx = target.x;
        const ty = target.y;
        this.damageEnemy(target, target.hp + 99999, 'true');
        this.addEarnedGold(35);
        this.spawnFlyingCoins(tx, ty - 18, 35, 4);
        this.addFloatText(tx, ty - 42, t(this.lang, 'float.buyoutCash'), '#fde047', 1.24);
        this.spawnBurst(tx, ty - 14, '#fde047', 16, 125);
        this.pushComedyEffect({
          kind: 'buyoutRain',
          x: tx,
          y: ty - 16,
          radius: 74,
          life: 1.15,
          maxLife: 1.15,
        });
      }

      for (const e of this.enemies) {
        if (Math.hypot(e.x - this.hero.x, e.y - this.hero.y) <= 220) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          e.stunTimer = Math.max(e.stunTimer, 2.8);
        }
      }

      if (this.leakPuddles.length > 0) {
        const keptPuddles: LeakPuddle[] = [];
        for (const p of this.leakPuddles) {
          if (Math.hypot(p.x - this.hero.x, p.y - this.hero.y) <= 220) {
            this.spawnBurst(p.x, p.y, '#fde047', 8, 80);
          } else {
            keptPuddles.push(p);
          }
        }
        this.leakPuddles = keptPuddles;
      }

      this.pushComedyEffect({
        kind: 'buyoutRain',
        x: this.hero.x,
        y: this.hero.y - 16,
        radius: 220,
        life: 1.45,
        maxLife: 1.45,
      });
      this.pushParticle({
        x: this.hero.x,
        y: this.hero.y - 14,
        vx: 0,
        vy: 0,
        size: 220,
        color: '#facc15',
        life: 0.55,
        maxLife: 0.55,
        ring: true,
      });
      this.spawnBurst(this.hero.x, this.hero.y - 16, '#fde047', 26, 155);
      const extWhaleSfx = sfx as unknown as {
        buyoutCash?: () => void;
        playVoice?: (s: string) => void;
      };
      if (extWhaleSfx.buyoutCash) extWhaleSfx.buyoutCash();
      else sfx.vipSuccess();
      extWhaleSfx.playVoice?.('vc_whale');
      this.callbacks.onToast(t(this.lang, 'toast.buyout'), 'good');
      this.callbacks.onHudDirty();
      return true;
    }

    this.hero.apologyAuraTimer = 3.6;

    const casts = this.hero.apologyCasts;
    const duration = casts === 1 ? 5.5 : casts === 2 ? 2.8 : 1.0;
    const slowAmt = casts === 1 ? 0.65 : casts === 2 ? 0.48 : 0.25;

    for (const e of this.enemies) {
      e.slowTimer = Math.max(e.slowTimer, duration);
      e.slowFactor = Math.max(e.slowFactor, slowAmt);
      if (casts === 1 && !e.isBoss) {
        e.stunTimer = Math.max(e.stunTimer, 1.1);
      } else if (casts >= 3) {
        e.bubbleText = t(this.lang, 'bubble.apologyLoop');
        e.bubbleTimer = 2.6;
      } else if (casts === 2 && Math.random() < 0.5) {
        e.bubbleText = t(this.lang, 'bubble.apologyAgain');
        e.bubbleTimer = 2.2;
      }
    }

    // Spawn 2 temporary fan guards next to Lord Theo
    const offsets = [
      { x: -24, y: 12 },
      { x: 24, y: 12 },
    ];
    for (const off of offsets) {
      this.guards.push({
        id: this.nextId++,
        towerId: null,
        x: this.hero.x + off.x,
        y: this.hero.y + off.y,
        homeX: this.hero.x + off.x,
        homeY: this.hero.y + off.y,
        hp: 110 + this.hero.level * 15,
        maxHp: 110 + this.hero.level * 15,
        damage: 11 + this.hero.level * 2,
        armor: 0.15,
        attackTimer: 0,
        attackCooldown: 0.85,
        engagedEnemyId: null,
        respawnTimer: 0,
        alive: true,
        facing: -1,
        walkPhase: 0,
        hitFlash: 0,
        lungeTimer: 0,
        tempLife: 16,
        variant: 'fan',
        salutingVip: false,
      });
    }

    this.leakAlarm = Math.max(0, this.leakAlarm - 22);
    if (casts >= 3) {
      this.hero.bubbleText = t(this.lang, 'bubble.apologyCrickets');
      this.hero.bubbleTimer = 2.8;
      this.pushComedyEffect({
        kind: 'crickets',
        x: this.hero.x,
        y: this.hero.y - 46,
        life: 2.8,
        maxLife: 2.8,
      });
    } else {
      const pool = getHeroBubbles(this.lang).apology;
      this.hero.bubbleText = pool[Math.floor(Math.random() * pool.length)];
      this.hero.bubbleTimer = 2.8;
    }

    this.spawnBurst(this.hero.x, this.hero.y - 18, '#fef08a', 22, 130);
    const extApologySfx = sfx as unknown as { ringLightApology?: (c?: number) => void };
    if (extApologySfx.ringLightApology) extApologySfx.ringLightApology(casts);
    else sfx.apology();

    const toastKey = casts === 1 ? 'toast.apology1' : casts === 2 ? 'toast.apology2' : 'toast.apology3';
    this.callbacks.onToast(t(this.lang, toastKey), casts === 1 ? 'good' : 'warn');
    this.callbacks.onHudDirty();
    return true;
  }

  public triggerStageGadget(): boolean {
    const g = this.stageGadget;
    if (!g || this.gameOver || this.pendingPolicies !== null || g.cd > 0) return false;
    if (this.gold < g.cost) {
      this.callbacks.onToast(
        t(this.lang, 'hud.notEnoughGold', { g: g.cost - this.gold }),
        'warn'
      );
      (sfx as unknown as { error?: () => void }).error?.();
      return false;
    }

    this.gold -= g.cost;
    g.cd = g.maxCd;
    const activeDur =
      g.kind === 'spotlight' && this.hasPolicy('ring_light_filter')
        ? g.maxActive * 1.4
        : g.maxActive;
    g.activeTimer = activeDur;

    if (g.kind === 'roadblock') {
      this.screenShake = Math.max(this.screenShake, 7);
      for (const e of this.enemies) {
        if (!e.isFlying && Math.hypot(e.x - g.x, e.y - g.y) <= g.radius) {
          e.stunTimer = Math.max(e.stunTimer, 0.7);
        }
      }
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#f59e0b',
        life: 0.45,
        maxLife: 0.45,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fbbf24', 18, 115);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.roadblockOn'), '#fbbf24', 1.24);
      const extRoadblockSfx = sfx as unknown as { roadblock?: () => void };
      if (extRoadblockSfx.roadblock) extRoadblockSfx.roadblock();
      else sfx.rugSweep();
      this.callbacks.onToast(t(this.lang, 'toast.roadblockOn'), 'good');
    } else if (g.kind === 'reboot') {
      this.screenShake = Math.max(this.screenShake, 9);
      this.leakAlarm = Math.max(0, this.leakAlarm - 20);
      for (const e of this.enemies) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius) {
          e.stunTimer = Math.max(e.stunTimer, 1.7);
        }
      }
      this.pushComedyEffect({
        kind: 'coolantBurst',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.0,
        maxLife: 1.0,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#38bdf8',
        life: 0.52,
        maxLife: 0.52,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#38bdf8', 24, 145);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.rebootOn'), '#38bdf8', 1.26);
      const extRebootSfx = sfx as unknown as { reboot?: () => void };
      if (extRebootSfx.reboot) extRebootSfx.reboot();
      else sfx.apology();
      this.callbacks.onToast(t(this.lang, 'toast.rebootOn'), 'good');
    } else if (g.kind === 'spotlight') {
      this.screenShake = Math.max(this.screenShake, 5);
      this.pushComedyEffect({
        kind: 'spotlightBeam',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: activeDur,
        maxLife: activeDur,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#fef08a',
        life: 0.52,
        maxLife: 0.52,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fef08a', 22, 130);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'gadget.spotlight.active'), '#fde047', 1.22);
      const extSpotSfx = sfx as unknown as { spotlightFlash?: () => void };
      if (extSpotSfx.spotlightFlash) extSpotSfx.spotlightFlash();
      else sfx.apology();
      this.callbacks.onToast(t(this.lang, 'gadget.spotlight.toast'), 'good');
    } else if (g.kind === 'filibuster') {
      // 'filibuster' (Day 5 Courthouse 10,000-Page Legal Fine Print)
      this.screenShake = Math.max(this.screenShake, 10);
      this.leakAlarm = Math.max(0, this.leakAlarm - 15);
      for (const e of this.enemies) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius) {
          if (!e.isBoss) {
            e.stunTimer = Math.max(e.stunTimer, 4.5);
          } else {
            e.slowTimer = Math.max(e.slowTimer, 4.5);
            e.slowFactor = Math.max(e.slowFactor, 0.55);
          }
        }
      }
      this.pushComedyEffect({
        kind: 'paperStorm',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: g.maxActive,
        maxLife: g.maxActive,
      });
      for (let i = 0; i < 12; i++) {
        const life = 1.1 + Math.random() * 0.7;
        this.pushComedyEffect({
          kind: 'paper',
          x: g.x + (Math.random() - 0.5) * g.radius * 1.1,
          y: g.y + (Math.random() - 0.5) * g.radius * 0.7,
          vx: (Math.random() - 0.5) * 140,
          vy: -(70 + Math.random() * 90),
          rot: (Math.random() - 0.5) * Math.PI,
          vrot: (Math.random() - 0.5) * 9,
          life,
          maxLife: life,
        });
      }
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#facc15',
        life: 0.52,
        maxLife: 0.52,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fef3c7', 26, 150);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.filibusterStall'), '#fef08a', 1.26);
      const extFiliSfx = sfx as unknown as { filibusterDump?: () => void };
      if (extFiliSfx.filibusterDump) extFiliSfx.filibusterDump();
      else sfx.rugSweep();
      this.callbacks.onToast(t(this.lang, 'gadget.filibuster.toast'), 'good');
    } else if (g.kind === 'champagne') {
      // 'champagne' (Day 6 IPO Yacht Champagne Cannon)
      this.screenShake = Math.max(this.screenShake, 8);
      for (const e of this.enemies) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius) {
          const pushDist = e.isBoss ? 36 : 88;
          e.dist = Math.max(10, e.dist - pushDist);
          const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
          e.x = pos.x;
          e.y = pos.y;
          if (e.engagedByGuardId !== null) {
            this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
            e.engagedByGuardId = null;
          }
          if (e.engagedByHero) {
            e.engagedByHero = false;
            if (this.hero.engagedEnemyId === e.id) this.hero.engagedEnemyId = null;
          }
          e.soakedTimer = Math.max(e.soakedTimer ?? 0, 5.5);
          e.slowFactor = Math.max(e.slowFactor, 0.35);
          e.slowTimer = Math.max(e.slowTimer, 3.5);
        }
      }
      for (const v of this.vips) {
        if (
          !v.fleeing &&
          !v.champagneToasted &&
          Math.hypot(v.x - g.x, v.y - g.y) <= g.radius
        ) {
          v.champagneToasted = true;
          this.addEarnedGold(30);
          this.spawnFlyingCoins(v.x, v.y - 18, 30, 3);
          this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.champagneToast'), '#fde047', 1.2);
          this.spawnBurst(v.x, v.y - 14, '#fef08a', 10, 85);
        }
      }
      this.pushComedyEffect({
        kind: 'champagneWave',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.15,
        maxLife: 1.15,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#fde047',
        life: 0.55,
        maxLife: 0.55,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fef9c3', 28, 160);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.champagnePush'), '#fef08a', 1.26);
      const extChampSfx = sfx as unknown as { champagnePop?: () => void };
      if (extChampSfx.champagnePop) extChampSfx.champagnePop();
      else sfx.vipSuccess();
      this.callbacks.onToast(t(this.lang, 'gadget.champagne.toast'), 'good');
    } else if (g.kind === 'thruster') {
      // 'thruster' (Day 7 Launchpad Rocket Thruster Test)
      this.screenShake = Math.max(this.screenShake, 12);
      for (const e of [...this.enemies]) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius + e.radius * 0.4) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          e.burnTimer = Math.max(e.burnTimer ?? 0, 3.5);
          e.burnDps = Math.max(e.burnDps ?? 0, 24);
          e.thrusterToasted = true;
          this.damageEnemy(e, 165, 'true');
        }
      }
      if (this.leakPuddles.length > 0) {
        const keptPuddles: LeakPuddle[] = [];
        for (const lp of this.leakPuddles) {
          if (Math.hypot(lp.x - g.x, lp.y - g.y) <= g.radius + lp.radius) {
            this.spawnBurst(lp.x, lp.y, '#fb923c', 7, 70);
          } else {
            keptPuddles.push(lp);
          }
        }
        this.leakPuddles = keptPuddles;
      }
      for (const v of this.vips) {
        if (
          !v.fleeing &&
          !v.thrusterToasted &&
          Math.hypot(v.x - g.x, v.y - g.y) <= g.radius
        ) {
          v.thrusterToasted = true;
          this.addEarnedGold(35);
          this.spawnFlyingCoins(v.x, v.y - 18, 35, 3);
          this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.thrusterVip'), '#fde047', 1.2);
          this.spawnBurst(v.x, v.y - 14, '#fb923c', 10, 85);
        }
      }
      this.pushComedyEffect({
        kind: 'thrusterBlast',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.4,
        maxLife: 1.4,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#fb923c',
        life: 0.56,
        maxLife: 0.56,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fb923c', 32, 175);
      this.spawnBurst(g.x, g.y, '#38bdf8', 16, 130);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.thrusterBlast'), '#fb923c', 1.28);
      const extThrusterSfx = sfx as unknown as { thrusterBlast?: () => void };
      if (extThrusterSfx.thrusterBlast) extThrusterSfx.thrusterBlast();
      else sfx.mortarBoom();
      this.callbacks.onToast(t(this.lang, 'gadget.thruster.toast'), 'good');
    } else if (g.kind === 'killswitch') {
      // 'killswitch' (Day 8 Metaverse Server Kill-Switch)
      this.screenShake = Math.max(this.screenShake, 11);
      this.leakAlarm = Math.max(0, this.leakAlarm - 16);
      for (const e of [...this.enemies]) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius + e.radius * 0.4) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          const rewind = e.isBoss ? 30 : 72;
          e.dist = Math.max(10, e.dist - rewind);
          const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
          e.x = pos.x;
          e.y = pos.y;
          if (e.engagedByGuardId !== null) {
            this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
            e.engagedByGuardId = null;
          }
          if (e.engagedByHero) {
            e.engagedByHero = false;
            if (this.hero.engagedEnemyId === e.id) this.hero.engagedEnemyId = null;
          }
          e.killswitchToasted = true;
          this.damageEnemy(e, 125, 'true');
          if (this.enemies.includes(e)) {
            e.glitchedTimer = Math.max(e.glitchedTimer ?? 0, 3.2);
          }
        }
      }
      for (const v of this.vips) {
        if (
          !v.fleeing &&
          !v.killswitchToasted &&
          Math.hypot(v.x - g.x, v.y - g.y) <= g.radius
        ) {
          v.killswitchToasted = true;
          this.addEarnedGold(35);
          this.spawnFlyingCoins(v.x, v.y - 18, 35, 3);
          this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.killswitchVip'), '#fde047', 1.2);
          this.spawnBurst(v.x, v.y - 14, '#22d3ee', 10, 85);
        }
      }
      this.pushComedyEffect({
        kind: 'killswitchGlitch',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.4,
        maxLife: 1.4,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#22d3ee',
        life: 0.55,
        maxLife: 0.55,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#22d3ee', 24, 165);
      this.spawnBurst(g.x, g.y, '#e879f9', 20, 145);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.killswitchGlitch'), '#22d3ee', 1.28);
      const extKsSfx = sfx as unknown as { killswitchZap?: () => void; reboot?: () => void };
      if (extKsSfx.killswitchZap) extKsSfx.killswitchZap();
      else if (extKsSfx.reboot) extKsSfx.reboot();
      else sfx.apology();
      this.callbacks.onToast(t(this.lang, 'gadget.killswitch.toast'), 'good');
    } else if (g.kind === 'slot') {
      // 'slot' (Day 9 Vegas IPO 7-7-7 Jackpot Slot Machine)
      this.screenShake = Math.max(this.screenShake, 9);
      const roll = this.slotJackpotIndex % 3;
      this.slotJackpotIndex++;
      this.pushComedyEffect({
        kind: 'slotJackpot',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.5,
        maxLife: 1.5,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#facc15',
        life: 0.56,
        maxLife: 0.56,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fde047', 28, 165);
      const extSlotSfx = sfx as unknown as { slotJackpot?: () => void };
      if (extSlotSfx.slotJackpot) extSlotSfx.slotJackpot();
      else sfx.vipSuccess();

      if (roll === 0) {
        // 7-7-7 Cash Jackpot (+$115 cash + VIPs on map +$40 each)
        this.addEarnedGold(115);
        this.spawnFlyingCoins(g.x, g.y - 20, 115, 6);
        for (const v of this.vips) {
          if (!v.fleeing) {
            this.addEarnedGold(40);
            this.spawnFlyingCoins(v.x, v.y - 18, 40, 3);
            this.addFloatText(v.x, v.y - 36, '+$40', '#fde047', 1.18);
            this.spawnBurst(v.x, v.y - 14, '#fde047', 10, 85);
          }
        }
        this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.slotCash'), '#fde047', 1.32);
        this.callbacks.onToast(t(this.lang, 'gadget.slot.toastCash'), 'good');
      } else if (roll === 1) {
        // Mega Stun Bell (stuns all ground & flying in 240px for 3.8s, reveals stealth, 110 true dmg)
        for (const e of [...this.enemies]) {
          if (Math.hypot(e.x - g.x, e.y - g.y) <= 240 + e.radius * 0.4) {
            if (e.camouflaged) {
              this.revealStealthEnemy(e);
            }
            e.stunTimer = Math.max(e.stunTimer, 3.8);
            this.damageEnemy(e, 110, 'true');
          }
        }
        this.spawnBurst(g.x, g.y, '#38bdf8', 18, 145);
        this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.slotStun'), '#38bdf8', 1.32);
        this.callbacks.onToast(t(this.lang, 'gadget.slot.toastStun'), 'good');
      } else {
        // Overclock Fever (slotFeverTimer = 7.5 on ALL towers on map for * 0.71 cooldown = +40% atk speed!)
        for (const tw of this.towers) {
          tw.slotFeverTimer = Math.max(tw.slotFeverTimer ?? 0, 7.5);
          this.spawnBurst(tw.x, tw.y - 20, '#fde047', 8, 80);
        }
        this.addFloatText(g.x, g.y - 68, t(this.lang, 'float.slotFever'), '#fbbf24', 1.32);
        this.callbacks.onToast(t(this.lang, 'gadget.slot.toastFever'), 'good');
      }
    } else if (g.kind === 'zeus') {
      // 'zeus' (Day 10 Cloud Olympus Celestial Zeus Cloud Strike)
      this.screenShake = Math.max(this.screenShake, 13);
      this.leakAlarm = Math.max(0, this.leakAlarm - 18);
      const extZeusSfx = sfx as unknown as { zeusThunder?: () => void };
      if (extZeusSfx.zeusThunder) extZeusSfx.zeusThunder();
      else sfx.deleteSlam();

      const targets = this.enemies
        .filter((e) => e.hp > 0)
        .sort((a, b) => b.hp - a.hp || b.dist - a.dist)
        .slice(0, 5);

      for (const target of targets) {
        if (!this.enemies.includes(target)) continue;
        if (target.camouflaged) {
          this.revealStealthEnemy(target);
        }
        const tx = target.x;
        const ty = target.y - (target.isFlying ? 28 : 12);
        this.pushComedyEffect({
          kind: 'zeusBolt',
          x: tx,
          y: ty,
          radius: 58,
          life: 0.95,
          maxLife: 0.95,
        });
        this.spawnBurst(tx, ty, '#38bdf8', 14, 130);
        this.spawnBurst(tx, ty, '#fde047', 10, 110);
        target.stunTimer = Math.max(target.stunTimer, 2.2);
        this.damageEnemy(target, 240, 'true');
      }

      if (targets.length === 0) {
        this.pushComedyEffect({
          kind: 'zeusBolt',
          x: g.x,
          y: g.y,
          radius: 90,
          life: 0.95,
          maxLife: 0.95,
        });
      }

      for (const v of this.vips) {
        if (!v.fleeing && !v.zeusBlessed) {
          v.zeusBlessed = true;
          this.addEarnedGold(40);
          this.spawnFlyingCoins(v.x, v.y - 18, 40, 4);
          this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.zeusVip'), '#fde047', 1.24);
          this.spawnBurst(v.x, v.y - 14, '#fde047', 12, 90);
          this.spawnBurst(v.x, v.y - 14, '#38bdf8', 8, 80);
        }
      }

      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#38bdf8',
        life: 0.58,
        maxLife: 0.58,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#fde047', 24, 155);
      this.spawnBurst(g.x, g.y, '#38bdf8', 22, 165);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'gadget.zeus.active'), '#38bdf8', 1.28);
      this.callbacks.onToast(t(this.lang, 'gadget.zeus.toast'), 'good');
    } else if (g.kind === 'freeze') {
      // 'freeze' (Day 11 Tax Glacier Cryo-Asset Freeze)
      this.screenShake = Math.max(this.screenShake, 10);
      this.leakAlarm = Math.max(0, this.leakAlarm - 15);
      const extFreezeSfx = sfx as unknown as { cryoFreeze?: () => void };
      if (extFreezeSfx.cryoFreeze) extFreezeSfx.cryoFreeze();
      else sfx.apology();

      for (const e of this.enemies) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius + e.radius * 0.4) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          if (!e.isBoss) {
            e.stunTimer = Math.max(e.stunTimer, 3.6);
          } else {
            e.slowTimer = Math.max(e.slowTimer, 4.0);
            e.slowFactor = Math.max(e.slowFactor, 0.6);
          }
          e.brittleTimer = Math.max(e.brittleTimer ?? 0, 5.0);
          e.arcticToasted = true;
          this.spawnBurst(e.x, e.y - (e.isFlying ? 24 : 12), '#67e8f9', 6, 70);
        }
      }

      for (const v of this.vips) {
        if (
          !v.fleeing &&
          !v.arcticToasted &&
          Math.hypot(v.x - g.x, v.y - g.y) <= g.radius
        ) {
          v.arcticToasted = true;
          this.addEarnedGold(45);
          this.spawnFlyingCoins(v.x, v.y - 18, 45, 4);
          this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.freezeVip'), '#fde047', 1.24);
          this.spawnBurst(v.x, v.y - 14, '#67e8f9', 10, 85);
        }
      }

      this.pushComedyEffect({
        kind: 'cryoNova',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.45,
        maxLife: 1.45,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#67e8f9',
        life: 0.56,
        maxLife: 0.56,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#67e8f9', 28, 160);
      this.spawnBurst(g.x, g.y, '#e0f2fe', 16, 125);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'gadget.freeze.active'), '#67e8f9', 1.28);
      this.callbacks.onToast(t(this.lang, 'gadget.freeze.toast'), 'good');
    } else if (g.kind === 'vortex') {
      // 'vortex' (Day 12 Singularity Gravity Vortex)
      this.screenShake = Math.max(this.screenShake, 14);
      const extVortexSfx = sfx as unknown as { vortexCollapse?: () => void };
      if (extVortexSfx.vortexCollapse) extVortexSfx.vortexCollapse();
      else sfx.deleteSlam();

      for (const e of [...this.enemies]) {
        if (Math.hypot(e.x - g.x, e.y - g.y) <= g.radius + e.radius * 0.4) {
          if (e.camouflaged) {
            this.revealStealthEnemy(e);
          }
          const rewind = e.isBoss ? 40 : 105;
          e.dist = Math.max(10, e.dist - rewind);
          const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
          e.x = pos.x;
          e.y = pos.y;
          if (e.engagedByGuardId !== null) {
            this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
            e.engagedByGuardId = null;
          }
          if (e.engagedByHero) {
            e.engagedByHero = false;
            if (this.hero.engagedEnemyId === e.id) this.hero.engagedEnemyId = null;
          }
          e.vortexToasted = true;
          this.damageEnemy(e, 210, 'true');
        }
      }

      if (this.leakPuddles.length > 0) {
        for (const lp of this.leakPuddles) {
          this.spawnBurst(lp.x, lp.y, '#e879f9', 8, 85);
        }
        this.leakPuddles = [];
      }
      this.leakAlarm = Math.max(0, this.leakAlarm - 20);

      for (const v of this.vips) {
        if (!v.fleeing && !v.vortexToasted) {
          v.vortexToasted = true;
          this.addEarnedGold(50);
          this.spawnFlyingCoins(v.x, v.y - 18, 50, 5);
          this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.vortexVip'), '#fde047', 1.24);
          this.spawnBurst(v.x, v.y - 14, '#e879f9', 10, 90);
          this.spawnBurst(v.x, v.y - 14, '#fde047', 8, 80);
        }
      }

      this.pushComedyEffect({
        kind: 'vortexPull',
        x: g.x,
        y: g.y,
        radius: g.radius,
        life: 1.55,
        maxLife: 1.55,
      });
      this.pushParticle({
        x: g.x,
        y: g.y,
        vx: 0,
        vy: 0,
        size: g.radius,
        color: '#e879f9',
        life: 0.6,
        maxLife: 0.6,
        ring: true,
      });
      this.spawnBurst(g.x, g.y, '#e879f9', 26, 170);
      this.spawnBurst(g.x, g.y, '#facc15', 20, 150);
      this.addFloatText(g.x, g.y - 68, t(this.lang, 'gadget.vortex.active'), '#e879f9', 1.3);
      this.callbacks.onToast(t(this.lang, 'gadget.vortex.toast'), 'good');
    }

    this.callbacks.onHudDirty();
    return true;
  }

  private addLeakAlarm(amount: number): void {
    const tosMult = this.hasPolicy('tiny_grey_tos') ? 0.7 : 1;
    const mediaMult = this.getMediaAlarmMult();
    const relicAlarmMult = this.relicId === 'glass_cannon' ? 1.15 : 1;
    const scaled =
      amount * DIFFICULTY_CONFIG[this.difficulty].alarmMult * tosMult * mediaMult * relicAlarmMult;
    this.leakAlarm = Math.min(100, this.leakAlarm + scaled);
    if (this.leakAlarm >= 100) {
      this.triggerLeakRaid();
    }
  }

  private triggerLeakRaid(): void {
    this.leakAlarm = 25;
    this.leakFlashTimer = 2.4;
    this.screenShake = Math.max(this.screenShake, 10);
    this.stats.leakRaidsTriggered++;
    // Consume exposed leak puddles as evidence when the raid triggers so they don't loop raids
    if (this.leakPuddles.length > 0) {
      for (const p of this.leakPuddles) {
        this.spawnBurst(p.x, p.y, '#e879f9', 6, 55);
      }
      this.leakPuddles = [];
    }
    sfx.alarmSiren();
    this.callbacks.onToast(t(this.lang, 'toast.leakRaid'), 'warn');

    // Spawn 3–6 armored auditors rushing from left entrances (scales in Endless)
    const stage = this.getStage();
    const totalCampaignWaves = this.getTotalCampaignWaves();
    const lowerUnlockWave = stage.entryMarkers[1].unlockWave;
    const count =
      this.waveIndex > totalCampaignWaves
        ? 4 + Math.min(2, Math.floor((this.waveIndex - totalCampaignWaves) / 3))
        : this.waveIndex >= 6
          ? 4
          : 3;
    for (let i = 0; i < count; i++) {
      const dualActive = this.bossRushMode || this.waveIndex >= lowerUnlockWave || lowerUnlockWave <= 1;
      const lane = (dualActive ? i % 2 : 0) as 0 | 1;
      const e = this.spawnEnemy('auditor', lane);
      e.enraged = true;
      e.dist = Math.max(0, i * 28);
      const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
      e.x = pos.x;
      e.y = pos.y;
      e.bubbleText = t(this.lang, 'bubble.auditorLeak');
      e.bubbleTimer = 3.0;
    }
    this.syncBgmIntensity();
  }

  // ---- Spawning ----

  public revealStealthEnemy(e: Enemy): boolean {
    if (!e.camouflaged) return false;
    e.camouflaged = false;
    this.pushComedyEffect({
      kind: 'moleReveal',
      x: e.x,
      y: e.y - 22,
      radius: 56,
      life: 0.9,
      maxLife: 0.9,
    });
    (sfx as unknown as { moleReveal?: () => void }).moleReveal?.();
    this.addFloatText(e.x, e.y - 38, t(this.lang, 'float.revealed'), '#22d3ee', 1.12);
    this.spawnBurst(e.x, e.y - 14, '#22d3ee', 10, 80);
    this.stats.molesRevealed = (this.stats.molesRevealed ?? 0) + 1;
    const career = loadCareerStats();
    const unsavedMoles = Math.max(0, (this.stats.molesRevealed ?? 0) - this.careerRecordedMoles);
    if (career.molesRevealed + unsavedMoles >= 5) {
      this.unlockAchievement('mole_catcher');
    }
    this.callbacks.onHudDirty();
    return true;
  }

  private rollEliteAffix(kind: EnemyKind): EliteAffix | undefined {
    if (kind !== 'auditor' && kind !== 'veteran' && kind !== 'lawyer') return undefined;
    const eligible =
      (ACT_II_STAGES.has(this.stageId) && this.waveIndex >= 6) ||
      this.difficulty === 'crunch' ||
      this.difficulty === 'gdpr' ||
      this.endlessMode;
    if (!eligible) return undefined;
    this.eliteSpawnCounter++;
    const cadence = this.difficulty === 'gdpr' || this.endlessMode ? 3 : 4;
    if (this.eliteSpawnCounter % cadence !== 0) return undefined;
    const idx = Math.floor((this.eliteSpawnCounter - 1) / cadence) % ELITE_AFFIXES.length;
    return ELITE_AFFIXES[idx];
  }

  private createEnemyInstance(kind: EnemyKind, lane: 0 | 1): Enemy {
    const arch = ENEMY_ARCHETYPES[kind];
    const diff = DIFFICULTY_CONFIG[this.difficulty];
    const endlessTier = Math.max(0, this.waveIndex - this.getTotalCampaignWaves());
    const endlessHpScale =
      endlessTier > 0 ? 1 + endlessTier * 0.16 + endlessTier * endlessTier * 0.015 : 1;
    const endlessDmgScale = endlessTier > 0 ? 1 + endlessTier * 0.08 : 1;
    const mutatorHpScale = this.funMutators.has('double_gold') ? 1.5 : 1;
    const mutatorSpeedScale = this.funMutators.has('hyper_speed') ? 1.3 : 1;
    const laneOffset = (Math.random() - 0.5) * 22;
    const pos = sampleStagePathAt(this.stageId, lane, 0, laneOffset);

    let scaledHp = Math.round(arch.hp * endlessHpScale * diff.hpMult * mutatorHpScale);
    let baseSpeed = arch.speed * diff.speedMult * mutatorSpeedScale;
    let armor = arch.armor;
    let magicResist = arch.magicResist;
    let reward = arch.reward;

    const eliteAffix = this.rollEliteAffix(kind);
    if (eliteAffix) {
      scaledHp = Math.round(scaledHp * 1.45);
      reward = Math.round(reward * 1.6);
      if (eliteAffix === 'swift') {
        baseSpeed *= 1.28;
      } else if (eliteAffix === 'armored') {
        armor = Math.min(0.78, armor + 0.22);
        magicResist = Math.min(0.78, magicResist + 0.22);
      }
    }

    return {
      id: this.nextId++,
      kind,
      lane,
      dist: 0,
      x: pos.x,
      y: pos.y,
      laneOffset,
      hp: scaledHp,
      maxHp: scaledHp,
      baseSpeed,
      armor,
      magicResist,
      reward,
      lifeCost: arch.lifeCost,
      radius: arch.radius,
      isBoss: arch.isBoss,
      isFlying: Boolean(arch.isFlying),
      engagedByGuardId: null,
      engagedByHero: false,
      attackTimer: 0.4,
      attackDamage: Math.round(arch.attackDamage * endlessDmgScale),
      slowTimer: 0,
      slowFactor: 0,
      stunTimer: 0,
      hasteTimer: 0,
      enraged: false,
      hitFlash: 0,
      lungeTimer: 0,
      walkPhase: Math.random() * 6,
      bubbleText: null,
      bubbleTimer: 0,
      bossAuraTimer:
        kind === 'blogger'
          ? 4.0
          : kind === 'sniffer'
            ? 3.8
            : kind === 'streamer'
              ? 4.2
              : kind === 'judge'
                ? 4.4
                : kind === 'shark'
                  ? 4.5
                  : kind === 'orbital'
                    ? 4.6
                    : kind === 'algo'
                      ? 4.4
                      : kind === 'dealer'
                        ? 4.2
                        : kind === 'titan'
                          ? 4.4
                          : kind === 'taxman'
                            ? 4.2
                            : kind === 'omega'
                              ? 4.2
                              : 4.5,
      spotlightDebuffTimer: 0,
      clipTimer: kind === 'troll' ? 3.8 : undefined,
      healAuraTimer: kind === 'lawyer' ? 3.6 : undefined,
      bossShieldTimer: 0,
      soakedTimer: 0,
      confusedTimer: 0,
      champagneToasted: false,
      burnTimer: 0,
      burnDps: 0,
      droneFlashed: false,
      thrusterToasted: false,
      markedTimer: 0,
      markedBonus: 0,
      glitchedTimer: 0,
      killswitchToasted: false,
      camouflaged: kind === 'stealth' ? true : undefined,
      eliteAffix,
      vampTimer: eliteAffix === 'vampiric' ? 5.5 : undefined,
      brittleTimer: 0,
      arcticToasted: false,
      vortexToasted: false,
    };
  }

  private spawnEnemy(kind: EnemyKind, lane: 0 | 1): Enemy {
    const e = this.createEnemyInstance(kind, lane);
    this.enemies.push(e);
    if (e.isBoss) {
      (sfx as unknown as { bossSpawn?: () => void }).bossSpawn?.();
      if (
        kind === 'blogger' ||
        kind === 'sniffer' ||
        kind === 'gdpr' ||
        kind === 'streamer' ||
        kind === 'judge' ||
        kind === 'shark' ||
        kind === 'orbital' ||
        kind === 'algo' ||
        kind === 'dealer' ||
        kind === 'titan' ||
        kind === 'taxman' ||
        kind === 'omega'
      ) {
        (sfx as unknown as { playVoice?: (s: string) => void }).playVoice?.(kind);
      }
    }
    return e;
  }

  private spawnVip(lane: 0 | 1): VipUnit {
    const stage = this.getStage();
    const laneOffset = (Math.random() - 0.5) * 14;
    const pos = sampleStagePathAt(this.stageId, lane, 0, laneOffset);
    const hasFirstClass = this.hasPolicy('vip_first_class');
    const hasTinyTos = this.hasPolicy('tiny_grey_tos');
    const vipSpeedMult = (hasFirstClass ? 1.25 : 1) * (hasTinyTos ? 0.88 : 1);
    const vipBonus =
      (hasFirstClass ? 45 : 0) +
      (hasTinyTos ? 20 : 0) +
      this.getVipPayoutUpgradeBonus() +
      (this.relicId === 'kevlar_suit' ? 25 : 0);
    const dailyVipMult = this.activeDaily?.mutator === 'double_vip' ? 2 : 1;
    const v: VipUnit = {
      id: this.nextId++,
      lane,
      dist: 0,
      x: pos.x,
      y: pos.y,
      laneOffset,
      baseSpeed: 54 * vipSpeedMult,
      payout: (VIP_PAYOUT + vipBonus) * dailyVipMult,
      escortedByHero: false,
      escortTime: 0,
      aoeShieldUsed: false,
      extraShield: this.relicId === 'kevlar_suit',
      faceFlipped: false,
      spotlightTipped: false,
      champagneToasted: false,
      thrusterToasted: false,
      beaconBoostedIds: [],
      killswitchToasted: false,
      zeusBlessed: false,
      arcticToasted: false,
      vortexToasted: false,
      fleeing: false,
      fleeTimer: 0,
      walkPhase: Math.random() * 6,
      bubbleText: t(this.lang, 'bubble.vipArrive'),
      bubbleTimer: 3.8,
    };
    this.vips.push(v);

    // Clear early heads-up so players can send Lord Theo & hold mortar/delete fire
    const entryY = stage.entryBadges[lane].y;
    this.addFloatText(
      98,
      entryY - 22,
      t(this.lang, 'float.vipIncoming'),
      '#fde047',
      1.22
    );
    this.pushParticle({
      x: 64,
      y: entryY,
      vx: 0,
      vy: 0,
      size: 46,
      color: '#fde047',
      life: 0.55,
      maxLife: 0.55,
      ring: true,
    });
    this.spawnBurst(64, entryY, '#fde047', 10, 80);
    sfx.coin();

    this.callbacks.onToast(
      t(this.lang, lane === 0 ? 'toast.vipIncoming0' : 'toast.vipIncoming1'),
      'good'
    );
    return v;
  }

  // ---- Main Simulation Tick ----

  public update(rawDt: number): void {
    if (this.paused || this.gameOver || this.pendingPolicies !== null) return;
    if (!Number.isFinite(rawDt) || rawDt <= 0) return;
    const scaledDt = Math.min(0.05, rawDt) * this.speedMultiplier;
    // Sub-step cleanly when scaledDt > 0.04 (e.g. 3x speed) so fast MIT Fork runners,
    // projectiles, and melee collisions remain deterministic and never tunnel.
    const steps = scaledDt > 0.04 ? Math.min(6, Math.ceil(scaledDt / 0.035)) : 1;
    const stepDt = scaledDt / steps;
    for (let i = 0; i < steps; i++) {
      if (this.paused || this.gameOver || this.pendingPolicies !== null) break;
      this.stepSimulation(stepDt);
    }
    this.syncBgmIntensity();
  }

  private stepSimulation(dt: number): void {
    this.time += dt;

    if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - dt * 28);
    if (this.signFlipTimer > 0) this.signFlipTimer = Math.max(0, this.signFlipTimer - dt);
    if (this.leakFlashTimer > 0) this.leakFlashTimer = Math.max(0, this.leakFlashTimer - dt);
    if (this.redCarpetTimer > 0) this.redCarpetTimer = Math.max(0, this.redCarpetTimer - dt);
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0) {
        this.comboCount = 0;
      }
    }
    if (this.stageGadget) {
      if (this.stageGadget.activeTimer > 0) {
        this.stageGadget.activeTimer = Math.max(0, this.stageGadget.activeTimer - dt);
      }
      if (this.stageGadget.cd > 0) {
        this.stageGadget.cd = Math.max(0, this.stageGadget.cd - dt);
      }
    }
    if (this.heroIgnoreVipTimer > 0) {
      this.heroIgnoreVipTimer = Math.max(0, this.heroIgnoreVipTimer - dt);
    }
    if (this.movePing) {
      this.movePing.timer -= dt;
      if (this.movePing.timer <= 0) this.movePing = null;
    }
    if (this.waveBanner) {
      this.waveBanner.timer -= dt;
      if (this.waveBanner.timer <= 0) this.waveBanner = null;
    }
    if (this.activeHeadline) {
      this.activeHeadline.timer -= dt;
      if (this.activeHeadline.timer <= 0) {
        this.activeHeadline = null;
        this.callbacks.onHeadline?.(null);
      }
    }

    // Tick down temporary per-enemy buff/debuff timers
    this.tickTimerMap(this.forkBoostTimers, dt);
    this.tickTimerMap(this.bossRallyTimers, dt);
    this.tickTimerMap(this.armorShredTimers, dt);

    // Skill cooldowns recharge once wave 1 has started (prevents pre-wave AFK gold farming)
    if (this.waveIndex > 0) {
      this.skillCds.steal = Math.max(0, this.skillCds.steal - dt);
      this.skillCds.rug = Math.max(0, this.skillCds.rug - dt);
      this.skillCds.delete = Math.max(0, this.skillCds.delete - dt);
      this.skillCds.apology = Math.max(0, this.skillCds.apology - dt);
    }

    // Uncleaned leak puddles slowly tick leak alarm up (capped to prevent runaway loops)
    if (this.leakPuddles.length > 0 && this.waveActive) {
      this.addLeakAlarm(Math.min(3.2, this.leakPuddles.length * 0.9) * dt);
    }
    if (this.waveActive && this.hasPolicy('rage_overclock')) {
      this.addLeakAlarm(0.35 * dt);
    }
    if (this.stageId === 'furnace' && this.waveActive && !this.gameOver) {
      this.addLeakAlarm(0.35 * dt);
    }
    for (const p of this.leakPuddles) p.pulse += dt * 3.5;

    // Spawn queue
    if (this.spawnQueue.length > 0) {
      this.spawnTimer += dt;
      while (this.spawnQueue.length > 0 && this.spawnTimer >= this.spawnQueue[0].delay) {
        const ev = this.spawnQueue.shift()!;
        this.spawnTimer -= ev.delay;
        if (ev.entityType === 'vip') {
          this.spawnVip(ev.lane);
        } else {
          this.spawnEnemy(ev.entityType, ev.lane);
        }
      }
    }

    this.updateFakeRugs(dt);
    this.updateFallingDeletes(dt);
    this.updateVips(dt);
    this.updateHero(dt);
    this.updateGuards(dt);
    this.updateEnemies(dt);
    this.updateTowers(dt);
    this.updateProjectiles(dt);
    this.updateEffects(dt);
    this.checkWaveCompletion(dt);
  }

  private tickTimerMap(map: Map<number, number>, dt: number): void {
    if (map.size === 0) return;
    for (const [id, remain] of map) {
      const next = remain - dt;
      if (next <= 0) map.delete(id);
      else map.set(id, next);
    }
  }

  private updateFakeRugs(dt: number): void {
    const remaining: FakeRug[] = [];
    for (const rug of this.fakeRugs) {
      rug.elapsed += dt;
      if (rug.elapsed >= rug.duration) {
        // 41.6 GB EXPLOSION!
        this.stats.rugsBurst++;
        this.lastRugBurstTime = this.time;
        this.screenShake = Math.max(this.screenShake, 11);
        sfx.rugBurst();
        this.spawnBurst(rug.x, rug.y, '#ef4444', 28, 160);
        this.spawnBurst(rug.x, rug.y, '#facc15', 16, 120);
        this.addFloatText(rug.x, rug.y - 36, t(this.lang, 'float.burst'), '#f87171', 1.35);

        if (rug.trapped.length > 0) {
          this.callbacks.onToast(t(this.lang, 'toast.rugBurst'), 'warn');
          const stagePaths = this.getStage().sampledPaths;
          rug.trapped.forEach((e, idx) => {
            const path = stagePaths[e.lane];
            // Prevent unfair instant-breach if rug erupted right next to the castle gate
            const maxSafeDist = Math.max(40, path.totalLength - 135);
            e.dist = Math.max(10, Math.min(e.dist, maxSafeDist) - idx * 8);
            const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
            e.x = pos.x;
            e.y = pos.y;
            e.maxHp = Math.round(e.maxHp * 1.25);
            e.hp = Math.max(1, Math.min(e.maxHp, Math.round(e.hp * 1.25)));
            e.enraged = true;
            e.stunTimer = this.hasPolicy('vacuum_carpet') ? 1.8 : 1.15; // crisp landing window for the 4AM Delete combo!
            e.slowTimer = 0;
            e.slowFactor = 0;
            e.engagedByGuardId = null;
            e.engagedByHero = false;
            e.bubbleText = t(this.lang, 'bubble.rugNotDeleted');
            e.bubbleTimer = 2.4;
            this.enemies.push(e);
          });
        }
      } else {
        remaining.push(rug);
      }
    }
    this.fakeRugs = remaining;
  }

  private updateFallingDeletes(dt: number): void {
    const remaining: FallingDeleteKey[] = [];
    for (const d of this.fallingDeletes) {
      d.elapsed += dt;
      if (!d.impacted && d.elapsed >= d.impactTime) {
        d.impacted = true;
        this.screenShake = Math.max(this.screenShake, 15);
        const extDelSfx = sfx as unknown as { fourAmDelete?: () => void };
        if (extDelSfx.fourAmDelete) extDelSfx.fourAmDelete();
        else sfx.deleteSlam();
        this.spawnBurst(d.x, d.y, '#ef4444', 32, 185);
        this.pushParticle({
          x: d.x,
          y: d.y,
          vx: 0,
          vy: 0,
          size: d.radius,
          color: '#f87171',
          life: 0.4,
          maxLife: 0.4,
          ring: true,
        });

        // True damage to all enemies in blast
        let damagedCount = 0;
        for (const e of [...this.enemies]) {
          if (Math.hypot(e.x - d.x, e.y - d.y) <= d.radius + e.radius * 0.5) {
            if (e.camouflaged) {
              this.revealStealthEnemy(e);
            }
            if (this.damageEnemy(e, 240, 'true')) {
              damagedCount++;
            }
          }
        }
        const castTime = this.deleteCastTimes.get(d) ?? this.time;
        const withinBurstWindow =
          this.lastRugBurstTime >= 0 &&
          this.time >= this.lastRugBurstTime &&
          (this.time - this.lastRugBurstTime <= 4.5 ||
            (castTime >= this.lastRugBurstTime && castTime - this.lastRugBurstTime <= 4.5));
        if (withinBurstWindow && damagedCount >= 2) {
          this.unlockAchievement('carpet_nuke');
        }
        // Check VIP friendly fire!
        this.checkVipSplash(d.x, d.y, d.radius);

        // Leave permanent ARCHIVED scorch crater (capped FIFO at 10 for Endless stability)
        this.scorchCraters.push({
          id: this.nextId++,
          x: d.x,
          y: d.y,
          radius: 54,
        });
        while (this.scorchCraters.length > MAX_SCORCH_CRATERS) {
          this.scorchCraters.shift();
        }
      }
      if (d.elapsed < d.fadeTime) {
        remaining.push(d);
      }
    }
    this.fallingDeletes = remaining;
  }

  private checkVipSplash(x: number, y: number, radius: number): void {
    for (const vip of this.vips) {
      if (vip.fleeing) continue;
      if (Math.hypot(vip.x - x, vip.y - y) <= radius + 12) {
        if (vip.extraShield) {
          vip.extraShield = false;
          this.spawnBurst(vip.x, vip.y - 16, '#fbbf24', 12, 85);
          this.callbacks.onToast(t(this.lang, 'toast.vipShielded'), 'info');
          continue;
        }
        if (vip.escortedByHero && !vip.aoeShieldUsed) {
          vip.aoeShieldUsed = true;
          this.spawnBurst(vip.x, vip.y - 16, '#fde047', 12, 80);
          this.callbacks.onToast(t(this.lang, 'toast.vipShielded'), 'info');
          continue;
        }
        // VIP scared off!
        vip.fleeing = true;
        vip.fleeTimer = 2.4;
        vip.bubbleText = t(this.lang, 'bubble.vipFlee');
        vip.bubbleTimer = 2.4;
        for (let i = 0; i < 7; i++) {
          const life = 1.05 + Math.random() * 0.5;
          this.pushComedyEffect({
            kind: 'paper',
            x: vip.x + (Math.random() - 0.5) * 18,
            y: vip.y - 14 + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 120,
            vy: -(75 + Math.random() * 80),
            rot: (Math.random() - 0.5) * Math.PI,
            vrot: (Math.random() - 0.5) * 8.5,
            life,
            maxLife: life,
          });
        }
        const penalty = VIP_PENALTY + (this.hasPolicy('vip_first_class') ? 25 : 0);
        const fine = Math.min(this.gold, penalty);
        this.gold -= fine;
        this.stats.vipsScared++;
        this.addFloatText(vip.x, vip.y - 34, t(this.lang, 'float.vipMad', { g: penalty }), '#ef4444', 1.3);
        const extFleeSfx = sfx as unknown as { vipFlee?: () => void };
        if (extFleeSfx.vipFlee) extFleeSfx.vipFlee();
        else sfx.vipPenalty();
        this.callbacks.onToast(t(this.lang, 'toast.vipHit', { g: penalty }), 'warn');
        this.callbacks.onHudDirty();
      }
    }
  }

  private updateVips(dt: number): void {
    const stage = this.getStage();
    const alive: VipUnit[] = [];
    for (const v of this.vips) {
      if (v.bubbleTimer > 0) {
        v.bubbleTimer -= dt;
        if (v.bubbleTimer <= 0) v.bubbleText = null;
      }

      if (v.fleeing) {
        v.fleeTimer -= dt;
        v.dist = Math.max(0, v.dist - 165 * dt);
        const pos = sampleStagePathAt(this.stageId, v.lane, v.dist, v.laneOffset);
        const dxFlee = pos.x - v.x;
        if (Math.abs(dxFlee) > 0.15) v.facing = dxFlee >= 0 ? 1 : -1;
        v.x = pos.x;
        v.y = pos.y;
        v.walkPhase += dt * 16;
        if (v.fleeTimer > 0 && v.dist > 5) alive.push(v);
        continue;
      }

      // Check if actively escorted by Lord Theo (clears cleanly if Theo dies or walks away!)
      const escortRadius = this.getVipEscortRadius();
      const heroNear =
        this.hero.alive &&
        this.heroIgnoreVipTimer <= 0 &&
        Math.hypot(this.hero.x - v.x, this.hero.y - v.y) <= escortRadius;
      v.escortedByHero = heroNear;
      if (heroNear) {
        v.escortTime += dt;
      }

      const speed = v.baseSpeed * (heroNear ? 1.38 : 1);
      v.dist += speed * dt;
      v.walkPhase += dt * (heroNear ? 10 : 7);

      const path = stage.sampledPaths[v.lane];
      const pos = sampleStagePathAt(this.stageId, v.lane, v.dist, v.laneOffset);
      const dxVip = pos.x - v.x;
      if (Math.abs(dxVip) > 0.15) v.facing = dxVip >= 0 ? 1 : -1;
      v.x = pos.x;
      v.y = pos.y;

      // Day 4 Studio Spotlight sponsor tip: each VIP entering active spotlight pays +$25 once!
      if (
        this.stageGadget &&
        this.stageGadget.kind === 'spotlight' &&
        this.stageGadget.activeTimer > 0 &&
        !v.spotlightTipped &&
        Math.hypot(v.x - this.stageGadget.x, v.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        v.spotlightTipped = true;
        this.addEarnedGold(25);
        this.spawnFlyingCoins(v.x, v.y - 18, 25, 2);
        this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.spotlightTip'), '#fde047', 1.18);
        this.spawnBurst(v.x, v.y - 14, '#fef08a', 10, 80);
        (sfx as unknown as { spotlightFlash?: () => void }).spotlightFlash?.();
        this.callbacks.onHudDirty();
      }

      // Day 6 Yacht Champagne Cannon toast: each VIP entering active foam pays +$30 once!
      if (
        this.stageGadget &&
        this.stageGadget.kind === 'champagne' &&
        this.stageGadget.activeTimer > 0 &&
        !v.champagneToasted &&
        Math.hypot(v.x - this.stageGadget.x, v.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        v.champagneToasted = true;
        this.addEarnedGold(30);
        this.spawnFlyingCoins(v.x, v.y - 18, 30, 3);
        this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.champagneToast'), '#fde047', 1.2);
        this.spawnBurst(v.x, v.y - 14, '#fef08a', 10, 85);
        sfx.coin();
        this.callbacks.onHudDirty();
      }

      // Day 7 Launchpad Rocket Thruster fireworks bonus: each VIP inside pays +$35 once!
      if (
        this.stageGadget &&
        this.stageGadget.kind === 'thruster' &&
        this.stageGadget.activeTimer > 0 &&
        !v.thrusterToasted &&
        Math.hypot(v.x - this.stageGadget.x, v.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        v.thrusterToasted = true;
        this.addEarnedGold(35);
        this.spawnFlyingCoins(v.x, v.y - 18, 35, 3);
        this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.thrusterVip'), '#fde047', 1.2);
        this.spawnBurst(v.x, v.y - 14, '#fb923c', 10, 85);
        sfx.coin();
        this.callbacks.onHudDirty();
      }

      // Day 8 Metaverse Kill-Switch VR airdrop bonus: each VIP inside pays +$35 once!
      if (
        this.stageGadget &&
        this.stageGadget.kind === 'killswitch' &&
        this.stageGadget.activeTimer > 0 &&
        !v.killswitchToasted &&
        Math.hypot(v.x - this.stageGadget.x, v.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        v.killswitchToasted = true;
        this.addEarnedGold(35);
        this.spawnFlyingCoins(v.x, v.y - 18, 35, 3);
        this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.killswitchVip'), '#fde047', 1.2);
        this.spawnBurst(v.x, v.y - 14, '#22d3ee', 10, 85);
        sfx.coin();
        this.callbacks.onHudDirty();
      }

      // Day 11 Tax Glacier Cryo-Freeze tax-free tip: each VIP inside pays +$45 once!
      if (
        this.stageGadget &&
        this.stageGadget.kind === 'freeze' &&
        this.stageGadget.activeTimer > 0 &&
        !v.arcticToasted &&
        Math.hypot(v.x - this.stageGadget.x, v.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        v.arcticToasted = true;
        this.addEarnedGold(45);
        this.spawnFlyingCoins(v.x, v.y - 18, 45, 4);
        this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.freezeVip'), '#fde047', 1.24);
        this.spawnBurst(v.x, v.y - 14, '#67e8f9', 10, 85);
        sfx.coin();
        this.callbacks.onHudDirty();
      }

      // Day 12 Singularity Gravity Vortex cosmic dividend: each VIP pays +$50 once!
      if (
        this.stageGadget &&
        this.stageGadget.kind === 'vortex' &&
        this.stageGadget.activeTimer > 0 &&
        !v.vortexToasted
      ) {
        v.vortexToasted = true;
        this.addEarnedGold(50);
        this.spawnFlyingCoins(v.x, v.y - 18, 50, 5);
        this.addFloatText(v.x, v.y - 36, t(this.lang, 'float.vortexVip'), '#fde047', 1.24);
        this.spawnBurst(v.x, v.y - 14, '#e879f9', 10, 85);
        sfx.coin();
        this.callbacks.onHudDirty();
      }

      // Hype Beacon Lv.3B (Venture Vault): +$25 Valuation Multiplier once per VIP per Vault!
      for (const tw of this.towers) {
        if (
          tw.type === 'beacon' &&
          tw.level === 3 &&
          tw.branch === 'b' &&
          (tw.jamTimer ?? 0) <= 0 &&
          (tw.frozenTimer ?? 0) <= 0 &&
          Math.hypot(v.x - tw.x, v.y - tw.y) <= this.getEffectiveTowerRange(tw)
        ) {
          const boosted = v.beaconBoostedIds ?? (v.beaconBoostedIds = []);
          if (!boosted.includes(tw.id)) {
            boosted.push(tw.id);
            this.addEarnedGold(25);
            this.recordTowerGold(tw.id, 25);
            this.stats.beaconGoldEarned = (this.stats.beaconGoldEarned ?? 0) + 25;
            this.spawnFlyingCoins(v.x, v.y - 18, 25, 3);
            this.addFloatText(v.x, v.y - 38, t(this.lang, 'float.vaultVip'), '#fde047', 1.18);
            this.spawnBurst(tw.x, tw.y - 24, '#fde047', 10, 80);
            sfx.coin();
            this.checkHypeTycoonAchievement();
            this.callbacks.onHudDirty();
          }
        }
      }

      if (v.dist >= path.totalLength - 8) {
        // Reached Castle!
        const doubled = v.escortTime >= 1.2 || heroNear;
        const policyBonus =
          (this.hasPolicy('vip_first_class') ? 45 : 0) +
          (this.hasPolicy('tiny_grey_tos') ? 20 : 0) +
          this.getVipPayoutUpgradeBonus() +
          (this.relicId === 'kevlar_suit' ? 25 : 0);
        const escortPay =
          this.heroId === 'vc_whale' ? Math.round(VIP_PAYOUT * 2.5) : VIP_ESCORT_PAYOUT;
        const basePay = (doubled ? escortPay : VIP_PAYOUT) + policyBonus;
        const headlineMult = this.activeHeadline?.id === 'vip_bonus' ? 1.5 : 1;
        const dailyVipMult = this.activeDaily?.mutator === 'double_vip' ? 2 : 1;
        const pay = Math.round(basePay * headlineMult * dailyVipMult);
        this.addEarnedGold(pay);
        this.stats.vipsEscorted++;
        if (doubled) {
          this.grantHeroXp(35);
          this.callbacks.onToast(t(this.lang, 'toast.vipEscorted', { g: pay }), 'good');
          this.unlockAchievement('first_vip');
        } else {
          this.callbacks.onToast(t(this.lang, 'toast.vipEntered', { g: pay }), 'good');
        }
        const castle = stage.castlePos;
        if (this.hasPolicy('pro_bono_stunt')) {
          this.proBonoVipCounter++;
          if (this.proBonoVipCounter % 2 === 0) {
            if (this.lives < this.maxLives) {
              this.lives = Math.min(this.maxLives, this.lives + 1);
              this.addFloatText(
                castle.x - 32,
                castle.y - 68,
                `+1 ${t(this.lang, 'stat.hp')}`,
                '#4ade80',
                1.18
              );
            }
            if (this.hero.alive) {
              this.hero.hp = this.hero.maxHp;
              this.spawnBurst(this.hero.x, this.hero.y - 16, '#4ade80', 14, 90);
            }
          }
        }
        if (this.hasPolicy('vip_bodyguards')) {
          const frontGround = this.enemies
            .filter((en) => !en.isFlying && en.hp > 0)
            .sort((a, b) => b.dist - a.dist)[0];
          const spawnLane: 0 | 1 = frontGround ? frontGround.lane : v.lane;
          const lanePath = stage.sampledPaths[spawnLane];
          const anchorDist = frontGround
            ? Math.max(40, Math.min(lanePath.totalLength - 60, frontGround.dist + 44))
            : Math.max(120, lanePath.totalLength - 180);
          const anchor = sampleStagePathAt(this.stageId, spawnLane, anchorDist, 0);
          const bgHp = Math.round((125 + this.hero.level * 16) * this.getGuardHpMult());
          const bgDmg = Math.round((13 + this.hero.level * 2) * this.getTowerDamageMult());
          const bgOffsets = [
            { x: -18, y: -12 },
            { x: 18, y: 12 },
          ];
          for (const off of bgOffsets) {
            const gx = Math.max(40, Math.min(castle.x - 50, anchor.x + off.x));
            const gy = Math.max(75, Math.min(660, anchor.y + off.y));
            this.guards.push({
              id: this.nextId++,
              towerId: null,
              x: gx,
              y: gy,
              homeX: gx,
              homeY: gy,
              hp: bgHp,
              maxHp: bgHp,
              damage: bgDmg,
              armor: 0.2,
              attackTimer: 0,
              attackCooldown: 0.82,
              engagedEnemyId: null,
              respawnTimer: 0,
              alive: true,
              facing: -1,
              walkPhase: Math.random() * 6,
              hitFlash: 0,
              lungeTimer: 0,
              tempLife: 14,
              variant: 'fan',
              salutingVip: false,
            });
            this.spawnBurst(gx, gy - 10, '#fde047', 8, 70);
          }
        }
        this.redCarpetTimer = 3.8;
        for (let i = 0; i < 10; i++) {
          const life = 1.15 + Math.random() * 0.55;
          this.pushComedyEffect({
            kind: 'bill',
            x: castle.x - 42 + (Math.random() - 0.5) * 34,
            y: castle.y - 18 + (Math.random() - 0.5) * 16,
            vx: (Math.random() - 0.5) * 135 - 24,
            vy: -(95 + Math.random() * 95),
            rot: (Math.random() - 0.5) * Math.PI,
            vrot: (Math.random() - 0.5) * 7.5,
            life,
            maxLife: life,
          });
        }
        this.spawnFlyingCoins(castle.x - 32, castle.y - 24, pay, doubled ? 6 : 4);
        this.addFloatText(castle.x - 36, castle.y - 40, `+$${pay} ${t(this.lang, 'canvas.vip')}`, '#fde047', 1.3);
        this.spawnBurst(castle.x - 30, castle.y, '#fde047', 16, 95);
        sfx.vipSuccess();
        this.callbacks.onHudDirty();
      } else {
        alive.push(v);
      }
    }
    this.vips = alive;
  }

  private updateHero(dt: number): void {
    const h = this.hero;
    const cfg = HERO_CONFIGS[h.heroId] ?? HERO_CONFIGS.theo;
    if (h.hitFlash > 0) h.hitFlash = Math.max(0, h.hitFlash - dt * 5);
    if (h.lungeTimer && h.lungeTimer > 0) h.lungeTimer = Math.max(0, h.lungeTimer - dt);
    if (h.apologyAuraTimer > 0) h.apologyAuraTimer = Math.max(0, h.apologyAuraTimer - dt);
    if (h.invulnTimer && h.invulnTimer > 0) h.invulnTimer = Math.max(0, h.invulnTimer - dt);
    if (h.tauntTimer && h.tauntTimer > 0) h.tauntTimer = Math.max(0, h.tauntTimer - dt);
    if (h.bubbleTimer > 0) {
      h.bubbleTimer -= dt;
      if (h.bubbleTimer <= 0) h.bubbleText = null;
    }

    if (!h.alive) {
      h.respawnTimer -= dt;
      if (h.respawnTimer <= 0) {
        const castle = this.getStage().castlePos;
        h.alive = true;
        h.hp = h.maxHp;
        h.x = castle.x - 125;
        h.y = castle.y + 6;
        h.targetX = castle.x - 205;
        h.targetY = castle.y + 6;
        h.stance = 'idle';
        h.escortingVipId = null;
        h.engagedEnemyId = null;
        h.invulnTimer = 0;
        h.tauntTimer = 0;
        h.vipTipTimer = 0;
        this.spawnBurst(h.x, h.y, '#38bdf8', 16, 90);
        const returnLabel =
          h.heroId === 'theo'
            ? t(this.lang, 'float.theoReturns')
            : `${t(this.lang, `hero.${h.heroId}.name`)}!`;
        this.addFloatText(h.x, h.y - 40, returnLabel, '#38bdf8', 1.15);
        this.callbacks.onHudDirty();
      }
      return;
    }

    // Intern passive visual pulse when buffing nearby towers during active wave
    if (
      h.heroId === 'intern' &&
      this.waveActive &&
      this.time - this.lastInternAuraFloatAt >= 12
    ) {
      const auraR = cfg.auraRadius ?? 155;
      const buffedTower = this.towers.find(
        (tw) =>
          (tw.jamTimer ?? 0) <= 0 &&
          (tw.frozenTimer ?? 0) <= 0 &&
          Math.hypot(tw.x - h.x, tw.y - h.y) <= auraR
      );
      if (buffedTower) {
        this.lastInternAuraFloatAt = this.time;
        this.addFloatText(
          buffedTower.x,
          buffedTower.y - 46,
          t(this.lang, 'float.internAura'),
          '#fbbf24',
          0.95
        );
      }
    }

    // If user clicked directly on a VIP, dynamically intercept them until within escort range
    if (this.heroChaseVipId !== null) {
      const chased = this.vips.find((v) => v.id === this.heroChaseVipId && !v.fleeing);
      if (chased) {
        const d = Math.hypot(chased.x - h.x, chased.y - h.y);
        if (d <= 52) {
          this.heroChaseVipId = null;
          h.targetX = h.x;
          h.targetY = h.y;
        } else {
          h.targetX = Math.max(42, Math.min(1238, chased.x));
          h.targetY = Math.max(70, Math.min(642, chased.y + 8));
        }
      } else {
        this.heroChaseVipId = null;
      }
    }

    // Move toward target if user commanded hero
    const dx = h.targetX - h.x;
    const dy = h.targetY - h.y;
    const moveDist = Math.hypot(dx, dy);

    // Check nearby VIP for auto-bowing escort stance (unless player just pulled hero away)
    let nearVip: VipUnit | null = null;
    if (this.heroIgnoreVipTimer <= 0) {
      let bestVipDist = this.getVipEscortRadius();
      for (const v of this.vips) {
        if (v.fleeing) continue;
        const d = Math.hypot(v.x - h.x, v.y - h.y);
        if (d < bestVipDist) {
          bestVipDist = d;
          nearVip = v;
        }
      }
    }

    // PR Queen passive: while escorting a VIP, earns +$4 tip every 2.0s!
    if (h.heroId === 'pr_queen' && nearVip) {
      h.vipTipTimer = (h.vipTipTimer ?? 0) + dt;
      if (h.vipTipTimer >= 2.0) {
        h.vipTipTimer -= 2.0;
        this.addEarnedGold(4);
        this.spawnFlyingCoins(nearVip.x, nearVip.y - 18, 4, 1);
        this.addFloatText(
          nearVip.x,
          nearVip.y - 36,
          t(this.lang, 'float.queenVipTip'),
          '#38bdf8',
          1.02
        );
        sfx.coin();
        this.callbacks.onHudDirty();
      }
    } else if (h.heroId === 'pr_queen') {
      h.vipTipTimer = 0;
    }

    if (moveDist > 6) {
      const step = Math.min(moveDist, h.speed * dt);
      h.x += (dx / moveDist) * step;
      h.y += (dy / moveDist) * step;
      h.facing = dx >= 0 ? 1 : -1;
      h.walkPhase += dt * 13;
      h.stance = nearVip ? 'vip' : 'idle';
      h.escortingVipId = nearVip ? nearVip.id : null;
      if (nearVip) {
        this.tryTriggerFaceFlip(nearVip);
      }
      this.heroRegenIdle += dt;
    } else if (nearVip) {
      // Escort VIP automatically!
      h.stance = 'vip';
      h.escortingVipId = nearVip.id;
      this.tryTriggerFaceFlip(nearVip);
      // Gently jog alongside VIP
      const ex = nearVip.x - 24;
      const ey = nearVip.y + 12;
      const edx = ex - h.x;
      const edy = ey - h.y;
      const ed = Math.hypot(edx, edy);
      if (ed > 4) {
        const step = Math.min(ed, h.speed * 0.92 * dt);
        h.x += (edx / ed) * step;
        h.y += (edy / ed) * step;
        h.targetX = h.x;
        h.targetY = h.y;
        h.walkPhase += dt * 10;
      }
      h.facing = 1;
      if (!h.bubbleText && Math.random() < dt * 0.65) {
        const list = getHeroBubbles(this.lang).vip;
        h.bubbleText = list[Math.floor(Math.random() * list.length)];
        h.bubbleTimer = 2.4;
        const vipVoice =
          h.heroId === 'pr_queen'
            ? 'pr_queen'
            : h.heroId === 'intern'
              ? 'intern'
              : h.heroId === 'ai_bot'
                ? 'ai_bot'
                : h.heroId === 'vc_whale'
                  ? 'vc_whale'
                  : 'theo_vip';
        (sfx as unknown as { playVoice?: (s: string) => void }).playVoice?.(vipVoice);
      }
      this.heroRegenIdle += dt;
      // Release any enemy while busy sucking up to VIP!
      if (h.engagedEnemyId !== null) {
        const en = this.enemies.find((e) => e.id === h.engagedEnemyId);
        if (en) en.engagedByHero = false;
        h.engagedEnemyId = null;
      }
    } else {
      h.escortingVipId = null;
      if (h.heroId === 'pr_queen' || h.heroId === 'ai_bot' || h.heroId === 'vc_whale') {
        // Ranged anti-air & ground hero ('pr_queen' Spin Memo, 'ai_bot' Plasma Bolt, or 'vc_whale' Money Stack — never hurts VIPs!)
        const isAiBot = h.heroId === 'ai_bot';
        const isWhale = h.heroId === 'vc_whale';
        let target: Enemy | null = null;
        for (const e of this.enemies) {
          if (e.camouflaged) continue;
          if (Math.hypot(e.x - h.x, e.y - h.y) > cfg.attackRange) continue;
          if (!target || e.dist > target.dist) {
            target = e;
          }
        }
        if (target) {
          h.stance = 'rage';
          this.lastHeroRageAt = this.time;
          h.facing = target.x >= h.x ? 1 : -1;
          this.heroRegenIdle = 0;
          h.engagedEnemyId = null;

          h.attackTimer -= dt;
          if (h.attackTimer <= 0) {
            this.lastHeroRageAt = this.time;
            h.attackTimer = cfg.attackCooldown;
            h.lungeTimer = 0.2;
            const tgtYOff = target.isFlying ? 32 : 14;
            const whaleGoldMult = isWhale
              ? 1 + Math.min(0.4, Math.floor(this.gold / 25) * 0.01)
              : 1;
            const shotDmg = isWhale ? Math.max(1, Math.round(h.damage * whaleGoldMult)) : h.damage;
            const mainProj: Projectile = {
              id: this.nextId++,
              kind: 'magic',
              x: h.x + h.facing * 12,
              y: h.y - 24,
              startX: h.x + h.facing * 12,
              startY: h.y - 24,
              targetX: target.x,
              targetY: target.y - tgtYOff,
              targetEnemyId: target.id,
              progress: 0,
              duration: isAiBot ? 0.2 : isWhale ? 0.22 : 0.24,
              arcHeight: isAiBot ? 10 : isWhale ? 18 : 16,
              damage: shotDmg,
              damageType: isWhale ? 'physical' : 'magic',
              splashRadius: 0,
              slowAmount: !isAiBot && !isWhale ? 0.25 : undefined,
              slowDuration: !isAiBot && !isWhale ? 1.8 : undefined,
              hitsVip: false,
              invoiceChance: isAiBot ? 0.25 : undefined,
            };
            this.projectiles.push(mainProj);
            if (isAiBot && h.level >= 5) {
              this.aiBotChainProjs.add(mainProj);
            }
            if (isWhale) {
              this.whaleHeroProjs.add(mainProj);
            }
            if (!isAiBot && !isWhale && h.level >= 5) {
              // PR Queen Lv.5 Milestone: Spin Memo splits to hit 1 extra nearby enemy (65% dmg)!
              let splitTarget: Enemy | null = null;
              let bestSplitDist = 155;
              for (const other of this.enemies) {
                if (other.id === target.id || other.camouflaged) continue;
                const d = Math.hypot(other.x - target.x, other.y - target.y);
                if (d <= bestSplitDist) {
                  bestSplitDist = d;
                  splitTarget = other;
                }
              }
              if (splitTarget) {
                const splitYOff = splitTarget.isFlying ? 32 : 14;
                this.projectiles.push({
                  id: this.nextId++,
                  kind: 'magic',
                  x: h.x + h.facing * 12,
                  y: h.y - 24,
                  startX: h.x + h.facing * 12,
                  startY: h.y - 24,
                  targetX: splitTarget.x,
                  targetY: splitTarget.y - splitYOff,
                  targetEnemyId: splitTarget.id,
                  progress: 0,
                  duration: 0.26,
                  arcHeight: 24,
                  damage: Math.max(1, Math.round(h.damage * 0.65)),
                  damageType: 'magic',
                  splashRadius: 0,
                  slowAmount: 0.25,
                  slowDuration: 1.8,
                  hitsVip: false,
                });
              }
            }
            this.spawnBurst(
              h.x + h.facing * 14,
              h.y - 22,
              isWhale ? '#fde047' : isAiBot ? '#38bdf8' : '#22d3ee',
              5,
              65
            );
            if (isWhale) sfx.arrow();
            else sfx.magic();
            if (!h.bubbleText && Math.random() < 0.24) {
              const list = getHeroBubbles(this.lang).rage;
              h.bubbleText = list[Math.floor(Math.random() * list.length)];
              h.bubbleTimer = 2.0;
              (sfx as unknown as { playVoice?: (s: string) => void }).playVoice?.(
                isAiBot ? 'ai_bot' : isWhale ? 'vc_whale' : 'pr_queen'
              );
            }
          }
        } else {
          h.stance = 'idle';
          h.engagedEnemyId = null;
          this.heroRegenIdle += dt;
        }
      } else {
        // Melee ground hero ('theo' or 'intern') — cannot engage or hit flying enemies!
        let target: Enemy | null = null;
        let bestDist = Math.max(78, cfg.attackRange + 34);
        for (const e of this.enemies) {
          if (e.isFlying) continue;
          const d = Math.hypot(e.x - h.x, e.y - h.y);
          if (d < bestDist) {
            bestDist = d;
            target = e;
          }
        }
        if (target) {
          h.stance = 'rage';
          this.lastHeroRageAt = this.time;
          h.facing = target.x >= h.x ? 1 : -1;
          this.heroRegenIdle = 0;
          // Engage enemy if free
          if (!target.engagedByGuardId && !target.engagedByHero && h.engagedEnemyId === null) {
            target.engagedByHero = true;
            h.engagedEnemyId = target.id;
            if (target.camouflaged) {
              this.revealStealthEnemy(target);
            }
          } else if (target.camouflaged) {
            this.revealStealthEnemy(target);
          }

          h.attackTimer -= dt;
          if (h.attackTimer <= 0) {
            this.lastHeroRageAt = this.time;
            h.attackTimer = cfg.attackCooldown;
            h.lungeTimer = 0.24;
            sfx.megaphone();

            if (h.heroId === 'intern') {
              // Coffee Splash melee + 65% AoE in 50px radius (skips flying enemies & never hurts VIPs!)
              const splashX = target.x;
              const splashY = target.y;
              const splashR = cfg.splashRadius ?? 50;
              const splashDmg = Math.max(1, Math.round(h.damage * 0.65));
              this.damageEnemy(target, h.damage, 'physical');
              for (const other of [...this.enemies]) {
                if (other.id === target.id || other.isFlying) continue;
                if (Math.hypot(other.x - splashX, other.y - splashY) <= splashR) {
                  if (other.camouflaged) this.revealStealthEnemy(other);
                  this.damageEnemy(other, splashDmg, 'physical');
                }
              }
              this.pushComedyEffect({
                kind: 'coffeeSplash',
                x: splashX,
                y: splashY - 10,
                radius: splashR,
                life: 0.48,
                maxLife: 0.48,
              });
              this.spawnBurst(splashX, splashY - 10, '#d97706', 8, 80);
              if (!h.bubbleText && Math.random() < 0.26) {
                const list = getHeroBubbles(this.lang).rage;
                h.bubbleText = list[Math.floor(Math.random() * list.length)];
                h.bubbleTimer = 2.0;
                (sfx as unknown as { playVoice?: (s: string) => void }).playVoice?.('intern');
              }
            } else {
              // Theo Megaphone sonic cone hits up to 3 nearby ground enemies with instant knockback!
              const hitTargets = this.enemies
                .filter((e) => !e.isFlying && Math.hypot(e.x - h.x, e.y - h.y) <= 86)
                .slice(0, 3);
              for (const ht of hitTargets) {
                if (ht.camouflaged) this.revealStealthEnemy(ht);
                this.damageEnemy(ht, h.damage, 'physical');
                if (!ht.isBoss && this.enemies.includes(ht)) {
                  ht.dist = Math.max(0, ht.dist - 10);
                  const pos = sampleStagePathAt(this.stageId, ht.lane, ht.dist, ht.laneOffset);
                  ht.x = pos.x;
                  ht.y = pos.y;
                  // Theo Lv.5 Milestone: melee hits stun non-bosses 0.65s!
                  if (h.level >= 5) {
                    ht.stunTimer = Math.max(ht.stunTimer, 0.65);
                  }
                }
              }
              this.pushParticle({
                x: h.x + h.facing * 20,
                y: h.y - 16,
                vx: h.facing * 40,
                vy: 0,
                size: 38,
                color: '#f87171',
                life: 0.24,
                maxLife: 0.24,
                ring: true,
              });
              if (!h.bubbleText && Math.random() < 0.28) {
                const list = getHeroBubbles(this.lang).rage;
                h.bubbleText = list[Math.floor(Math.random() * list.length)];
                h.bubbleTimer = 2.0;
                (sfx as unknown as { playVoice?: (s: string) => void }).playVoice?.('theo_rage');
              }
            }
          }
        } else {
          h.stance = 'idle';
          h.engagedEnemyId = null;
          this.heroRegenIdle += dt;
        }
      }
    }

    // Out-of-combat HP regen
    if (this.heroRegenIdle > 2.4 && h.hp < h.maxHp) {
      h.hp = Math.min(h.maxHp, h.hp + 26 * dt);
    }
  }

  private tryTriggerFaceFlip(v: VipUnit): void {
    if (v.faceFlipped) return;
    if (this.time - this.lastHeroRageAt > 4.0) return;
    v.faceFlipped = true;
    this.stats.faceFlips = (this.stats.faceFlips ?? 0) + 1;
    this.addEarnedGold(35);
    this.spawnFlyingCoins(this.hero.x, this.hero.y - 20, 35, 3);
    this.pushComedyEffect({
      kind: 'faceFlip',
      x: this.hero.x,
      y: this.hero.y - 24,
      radius: 68,
      life: 1.25,
      maxLife: 1.25,
    });
    this.addFloatText(
      this.hero.x,
      this.hero.y - 46,
      t(this.lang, 'float.faceFlip', { g: 35 }),
      '#facc15',
      1.22
    );
    this.callbacks.onToast(t(this.lang, 'toast.faceFlip', { g: 35 }), 'good');
    (sfx as unknown as { faceFlip?: () => void }).faceFlip?.();
    this.callbacks.onHudDirty();
  }

  private grantHeroXp(amount: number): void {
    const h = this.hero;
    if (h.level >= 8) return;
    const scaledAmount =
      this.relicId === 'golden_mic' ? Math.max(1, Math.round(amount * 1.3)) : amount;
    h.xp += scaledAmount;
    const cfg = HERO_CONFIGS[h.heroId] ?? HERO_CONFIGS.theo;
    while (h.xp >= h.nextXp && h.level < 8) {
      h.xp -= h.nextXp;
      h.level++;
      h.nextXp = Math.round(h.nextXp * (h.level >= 5 ? 1.38 : 1.5));
      h.maxHp += 50;
      h.hp = h.maxHp;
      h.damage = Math.round((cfg.damage + (h.level - 1) * 7) * this.getHeroDamageMult());
      this.addFloatText(h.x, h.y - 44, t(this.lang, 'float.levelUp', { lv: h.level }), '#fde047', 1.25);
      this.spawnBurst(h.x, h.y - 16, '#fde047', 18, 100);
      if (h.level === 3) {
        this.skillCds.apology = Math.max(0, this.skillCds.apology - 4);
        this.pushComedyEffect({
          kind: 'heroMilestone',
          x: h.x,
          y: h.y - 16,
          radius: 68,
          life: 1.1,
          maxLife: 1.1,
        });
        this.addFloatText(h.x, h.y - 68, t(this.lang, 'float.heroLv3'), '#38bdf8', 1.22);
        const extMsSfx = sfx as unknown as { heroMilestone?: () => void };
        if (extMsSfx.heroMilestone) extMsSfx.heroMilestone();
        else sfx.vipSuccess();
      } else if (h.level === 5) {
        this.pushComedyEffect({
          kind: 'heroMilestone',
          x: h.x,
          y: h.y - 16,
          radius: 82,
          life: 1.25,
          maxLife: 1.25,
        });
        this.addFloatText(h.x, h.y - 68, t(this.lang, 'float.heroLv5'), '#fde047', 1.26);
        const extMsSfx = sfx as unknown as { heroMilestone?: () => void };
        if (extMsSfx.heroMilestone) extMsSfx.heroMilestone();
        else sfx.vipSuccess();
      } else {
        sfx.vipSuccess();
      }
    }
  }

  private updateGuards(dt: number): void {
    const baseGuardRate = this.hasPolicy('rage_overclock') ? 1.16 : 1;
    const internAuraActive = this.hero.alive && this.hero.heroId === 'intern';
    const internAuraR = HERO_CONFIGS.intern.auraRadius ?? 155;
    const botSaleActive = this.activeHeadline?.id === 'bot_sale';
    const keep: Guard[] = [];
    for (const g of this.guards) {
      if (g.hitFlash > 0) g.hitFlash = Math.max(0, g.hitFlash - dt * 5);
      if (g.lungeTimer && g.lungeTimer > 0) g.lungeTimer = Math.max(0, g.lungeTimer - dt);

      if (g.tempLife !== undefined) {
        g.tempLife -= dt;
        if (g.tempLife <= 0) {
          if (g.engagedEnemyId !== null) this.releaseEnemyFromGuard(g.engagedEnemyId, g.id);
          for (const e of this.enemies) {
            if (e.engagedByGuardId === g.id) e.engagedByGuardId = null;
          }
          continue;
        }
      }

      if (!g.alive) {
        if (g.tempLife !== undefined) continue;
        const tw = this.towers.find((t0) => t0.id === g.towerId);
        if (!tw || ((tw.jamTimer ?? 0) <= 0 && (tw.frozenTimer ?? 0) <= 0)) {
          g.respawnTimer -= dt;
          if (g.respawnTimer <= 0) {
            g.alive = true;
            g.hp = g.maxHp;
            g.stunTimer = 0;
            g.x = tw ? tw.x : g.homeX;
            g.y = tw ? tw.y + 8 : g.homeY;
          }
        }
        keep.push(g);
        continue;
      }

      if (g.stunTimer && g.stunTimer > 0) {
        g.stunTimer = Math.max(0, g.stunTimer - dt);
        keep.push(g);
        continue;
      }

      // Holo AI clones ALSO fire ranged anti-air/ground zaps every 0.95s within 115px!
      if (g.variant === 'holo') {
        g.zapTimer = Math.max(0, (g.zapTimer ?? 0) - dt * baseGuardRate);
        if (g.zapTimer <= 0) {
          let zapTarget: Enemy | null = null;
          for (const e of this.enemies) {
            if (e.camouflaged) continue;
            if (Math.hypot(e.x - g.x, e.y - g.y) > 115) continue;
            if (
              !zapTarget ||
              (e.isFlying && !zapTarget.isFlying) ||
              (Boolean(e.isFlying) === Boolean(zapTarget.isFlying) && e.dist > zapTarget.dist)
            ) {
              zapTarget = e;
            }
          }
          if (zapTarget) {
            g.zapTimer = 0.95;
            g.facing = zapTarget.x >= g.x ? 1 : -1;
            g.lungeTimer = 0.2;
            const targetY = zapTarget.y - (zapTarget.isFlying ? 34 : 14);
            this.lightningArcs.push({
              points: [
                { x: g.x, y: g.y - 16 },
                { x: zapTarget.x, y: targetY },
              ],
              life: 0.22,
              maxLife: 0.22,
              color: '#22d3ee',
            });
            this.spawnBurst(zapTarget.x, targetY, '#22d3ee', 5, 60);
            this.damageEnemy(zapTarget, g.damage, 'magic');
          }
        }
      }

      // Check if a VIP is walking right by — auto-salute!
      g.salutingVip = this.vips.some(
        (v) => !v.fleeing && Math.hypot(v.x - g.x, v.y - g.y) <= 56
      );

      // Validate currently engaged enemy & leash back if knockback sent it far away
      let engaged: Enemy | undefined;
      if (g.engagedEnemyId !== null) {
        engaged = this.enemies.find((e) => e.id === g.engagedEnemyId);
        if (!engaged || engaged.isFlying || Math.hypot(engaged.x - g.homeX, engaged.y - g.homeY) > 155) {
          if (engaged && engaged.engagedByGuardId === g.id) engaged.engagedByGuardId = null;
          g.engagedEnemyId = null;
          engaged = undefined;
        }
      }

      // Look for an unengaged ground enemy near rally point (never engages flying drones!)
      if (!engaged) {
        let bestDist = 82;
        for (const e of this.enemies) {
          if (e.isFlying || e.engagedByGuardId !== null || e.engagedByHero) continue;
          const d = Math.hypot(e.x - g.homeX, e.y - g.homeY);
          if (d < bestDist) {
            bestDist = d;
            engaged = e;
          }
        }
        if (engaged) {
          g.engagedEnemyId = engaged.id;
          engaged.engagedByGuardId = g.id;
          if (engaged.camouflaged) {
            this.revealStealthEnemy(engaged);
          }
        }
      }

      if (engaged) {
        if (engaged.camouflaged) {
          this.revealStealthEnemy(engaged);
        }
        const tx = engaged.x + 16;
        const ty = engaged.y;
        const dx = tx - g.x;
        const dy = ty - g.y;
        const dist = Math.hypot(dx, dy);
        g.facing = engaged.x >= g.x ? 1 : -1;
        if (dist > 14) {
          const step = Math.min(dist, 118 * dt);
          g.x += (dx / dist) * step;
          g.y += (dy / dist) * step;
          g.walkPhase += dt * 11;
        } else {
          let guardRate = baseGuardRate;
          const parentTw =
            g.towerId !== null ? this.towers.find((t0) => t0.id === g.towerId) : undefined;
          if (botSaleActive && g.towerId !== null) {
            guardRate /= 0.83;
          }
          if (parentTw && (parentTw.beaconSpeedMult ?? 1) < 1) {
            guardRate /= parentTw.beaconSpeedMult ?? 1;
          }
          if (parentTw && (parentTw.slotFeverTimer ?? 0) > 0) {
            guardRate /= 0.71;
          }
          if (parentTw && (parentTw.diceDebuffTimer ?? 0) > 0) {
            guardRate *= 0.65;
          }
          if (internAuraActive) {
            const internCdMult = this.hero.level >= 5 ? 0.77 : 0.82;
            if (
              Math.hypot(this.hero.x - g.x, this.hero.y - g.y) <= internAuraR ||
              (parentTw && Math.hypot(this.hero.x - parentTw.x, this.hero.y - parentTw.y) <= internAuraR)
            ) {
              guardRate /= internCdMult;
            }
          }
          g.attackTimer -= dt * guardRate;
          if (g.attackTimer <= 0) {
            g.attackTimer = g.attackCooldown;
            g.lungeTimer = 0.22;
            // Branch A: VOUCHED Knights 18% ban-instakill non-boss!
            if (g.variant === 'vouched' && !engaged.isBoss && Math.random() < 0.18) {
              this.addFloatText(
                engaged.x,
                engaged.y - 32,
                t(this.lang, 'float.problemSolved'),
                '#ef4444',
                1.18
              );
              this.spawnBurst(engaged.x, engaged.y - 12, '#ef4444', 12, 100);
              const extBanSfx = sfx as unknown as { instaBan?: () => void };
              if (extBanSfx.instaBan) extBanSfx.instaBan();
              else sfx.megaphone();
              this.damageEnemy(engaged, 9999, 'true', 0, g.towerId ?? undefined);
            } else {
              const critBonus = parentTw?.beaconCritBonus ?? 0;
              const isCrit = critBonus > 0 && Math.random() < critBonus;
              const hitDmg = isCrit ? g.damage * 2 : g.damage;
              this.damageEnemy(engaged, hitDmg, 'physical', 0, g.towerId ?? undefined, isCrit);
              if (isCrit) {
                this.addFloatText(
                  engaged.x,
                  engaged.y - 34,
                  t(this.lang, 'float.crit', { dmg: hitDmg }),
                  '#fde047',
                  1.12
                );
                this.spawnBurst(engaged.x, engaged.y - 14, '#fde047', 6, 70);
              }
              if (g.variant === 'bot') {
                this.addEarnedGold(5);
                this.recordTowerGold(g.towerId, 5);
                this.spawnFlyingCoins(g.x, g.y - 16, 5, 1);
                this.addFloatText(g.x, g.y - 24, '+$5 @bot', '#38bdf8', 0.9);
                this.callbacks.onHudDirty();
              }
            }
          }
        }
      } else {
        // Walk back to home rally offset & regen slowly
        const dx = g.homeX - g.x;
        const dy = g.homeY - g.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 3) {
          const step = Math.min(dist, 106 * dt);
          g.x += (dx / dist) * step;
          g.y += (dy / dist) * step;
          g.facing = dx >= 0 ? 1 : -1;
          g.walkPhase += dt * 10;
        } else if (g.hp < g.maxHp) {
          g.hp = Math.min(g.maxHp, g.hp + 12 * dt);
        }
      }

      keep.push(g);
    }
    this.guards = keep;
  }

  private updateEnemies(dt: number): void {
    const alive: Enemy[] = [];
    const summonedDuringTick: Enemy[] = [];
    const burnKilled: Enemy[] = [];
    const bossPhasesFromBurn: Enemy[] = [];
    const pendingMirrorZapTargets: Array<Enemy | null> = [];
    let pendingParachuteRug = false;
    let pendingLeakAlarm = 0;
    const spotlightActive =
      this.stageGadget !== null &&
      this.stageGadget.kind === 'spotlight' &&
      this.stageGadget.activeTimer > 0;
    const thrusterActive =
      this.stageGadget !== null &&
      this.stageGadget.kind === 'thruster' &&
      this.stageGadget.activeTimer > 0;
    const killswitchActive =
      this.stageGadget !== null &&
      this.stageGadget.kind === 'killswitch' &&
      this.stageGadget.activeTimer > 0;
    const freezeActive =
      this.stageGadget !== null &&
      this.stageGadget.kind === 'freeze' &&
      this.stageGadget.activeTimer > 0;
    const vortexActive =
      this.stageGadget !== null &&
      this.stageGadget.kind === 'vortex' &&
      this.stageGadget.activeTimer > 0;
    const spotlightDebuffDuration = this.hasPolicy('ring_light_filter') ? 2.8 : 2.0;

    for (const e of this.enemies) {
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 5);
      if (e.lungeTimer && e.lungeTimer > 0) e.lungeTimer = Math.max(0, e.lungeTimer - dt);
      if (e.spotlightDebuffTimer && e.spotlightDebuffTimer > 0) {
        e.spotlightDebuffTimer = Math.max(0, e.spotlightDebuffTimer - dt);
      }
      if (e.markedTimer && e.markedTimer > 0) {
        e.markedTimer = Math.max(0, e.markedTimer - dt);
        if (e.markedTimer <= 0) {
          e.markedBonus = 0;
        }
      }
      if (e.glitchedTimer && e.glitchedTimer > 0) {
        e.glitchedTimer = Math.max(0, e.glitchedTimer - dt);
      }
      if (e.brittleTimer && e.brittleTimer > 0) {
        e.brittleTimer = Math.max(0, e.brittleTimer - dt);
      }
      if (
        freezeActive &&
        this.stageGadget &&
        !e.arcticToasted &&
        Math.hypot(e.x - this.stageGadget.x, e.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        e.arcticToasted = true;
        e.brittleTimer = Math.max(e.brittleTimer ?? 0, 3.5);
        e.slowFactor = Math.max(e.slowFactor, 0.45);
        e.slowTimer = Math.max(e.slowTimer, 2.0);
        if (e.camouflaged) this.revealStealthEnemy(e);
      }
      if (
        vortexActive &&
        this.stageGadget &&
        !e.vortexToasted &&
        Math.hypot(e.x - this.stageGadget.x, e.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        e.vortexToasted = true;
        e.slowFactor = Math.max(e.slowFactor, 0.45);
        e.slowTimer = Math.max(e.slowTimer, 2.0);
        if (e.camouflaged) this.revealStealthEnemy(e);
      }
      if (
        killswitchActive &&
        this.stageGadget &&
        !e.killswitchToasted &&
        Math.hypot(e.x - this.stageGadget.x, e.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        e.killswitchToasted = true;
        e.glitchedTimer = Math.max(e.glitchedTimer ?? 0, 2.0);
        if (e.camouflaged) this.revealStealthEnemy(e);
      }
      if (e.bossShieldTimer && e.bossShieldTimer > 0) {
        e.bossShieldTimer = Math.max(0, e.bossShieldTimer - dt);
      }
      if (e.bubbleTimer > 0) {
        e.bubbleTimer -= dt;
        if (e.bubbleTimer <= 0) e.bubbleText = null;
      }
      if (e.slowTimer > 0) {
        e.slowTimer -= dt;
        if (e.slowTimer <= 0) e.slowFactor = 0;
      }
      if (e.hasteTimer && e.hasteTimer > 0) {
        e.hasteTimer = Math.max(0, e.hasteTimer - dt);
      }
      if (e.soakedTimer && e.soakedTimer > 0) {
        e.soakedTimer = Math.max(0, e.soakedTimer - dt);
      }
      if (
        thrusterActive &&
        this.stageGadget &&
        !e.thrusterToasted &&
        Math.hypot(e.x - this.stageGadget.x, e.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        e.thrusterToasted = true;
        e.burnTimer = Math.max(e.burnTimer ?? 0, 2.5);
        e.burnDps = Math.max(e.burnDps ?? 0, 24);
        if (e.camouflaged) this.revealStealthEnemy(e);
      }
      if (e.burnTimer && e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        const shieldMult = (e.bossShieldTimer ?? 0) > 0 ? 0.55 : 1;
        const burnDmg = (e.burnDps ?? 24) * dt * shieldMult;
        if (burnDmg > 0) {
          if (e.hp - burnDmg <= 0) {
            e.hp = 0.01;
            burnKilled.push(e);
            alive.push(e);
            continue;
          }
          e.hp -= burnDmg;
          if (e.kind === 'fork' && e.hp <= e.maxHp * 0.5 && !this.forkBoostTriggered.has(e.id)) {
            this.forkBoostTriggered.add(e.id);
            this.forkBoostTimers.set(e.id, 2.2);
            e.bubbleText = t(this.lang, 'bubble.forkBurst');
            e.bubbleTimer = 2.1;
            this.addFloatText(e.x, e.y - 26, t(this.lang, 'float.forked'), '#38bdf8', 0.96);
            this.spawnBurst(e.x, e.y - 10, '#38bdf8', 8, 80);
          }
          if (e.isBoss && e.hp <= e.maxHp * 0.5 && !this.bossPhaseTriggered.has(e.id)) {
            this.bossPhaseTriggered.add(e.id);
            bossPhasesFromBurn.push(e);
          }
        }
      }
      if (
        spotlightActive &&
        this.stageGadget &&
        Math.hypot(e.x - this.stageGadget.x, e.y - this.stageGadget.y) <= this.stageGadget.radius
      ) {
        // Slows critics to 0.55x speed (0.45 slow reduction) and refreshes +30% damage debuff
        e.slowFactor = Math.max(e.slowFactor, 0.45);
        e.slowTimer = Math.max(e.slowTimer, 0.4);
        e.spotlightDebuffTimer = Math.max(e.spotlightDebuffTimer ?? 0, spotlightDebuffDuration);
        if (e.camouflaged) this.revealStealthEnemy(e);
      }
      if (e.stunTimer > 0) {
        e.stunTimer -= dt;
        alive.push(e);
        continue;
      }
      if (e.confusedTimer && e.confusedTimer > 0) {
        e.confusedTimer = Math.max(0, e.confusedTimer - dt);
        alive.push(e);
        continue;
      }

      // Clip Chaser ('troll'): films viral clips raising Leak Alarm (faster near exposed puddles!)
      if (e.kind === 'troll') {
        const nearPuddle = this.leakPuddles.some(
          (p) => Math.hypot(e.x - p.x, e.y - p.y) <= 75
        );
        e.clipTimer = (e.clipTimer ?? 3.8) - dt * (nearPuddle ? 1.75 : 1);
        if (e.clipTimer <= 0) {
          e.clipTimer = 5.5;
          const clipAlarm = 3.5 * (this.hasPolicy('nda_blanket') ? 0.5 : 1);
          pendingLeakAlarm += clipAlarm;
          this.pushComedyEffect({
            kind: 'cameraFlash',
            x: e.x,
            y: e.y - 16,
            radius: 46,
            life: 0.42,
            maxLife: 0.42,
          });
          e.bubbleText = t(this.lang, 'bubble.trollClip');
          e.bubbleTimer = 2.2;
          this.addFloatText(e.x, e.y - 34, t(this.lang, 'float.trollClip'), '#38bdf8', 0.96);
          this.spawnBurst(e.x, e.y - 14, '#38bdf8', 6, 65);
        }
      }

      // Class-Action Lawyer ('lawyer'): heals nearby critics within 110px for 14% maxHP (bosses capped at +90 HP)
      if (e.kind === 'lawyer') {
        e.healAuraTimer = (e.healAuraTimer ?? 3.6) - dt;
        if (e.healAuraTimer <= 0) {
          let healedAny = false;
          for (const ally of this.enemies) {
            if (
              ally.hp > 0 &&
              ally.hp < ally.maxHp &&
              Math.hypot(ally.x - e.x, ally.y - e.y) <= 110
            ) {
              const rawHeal = Math.round(ally.maxHp * 0.14);
              const healAmt = ally.isBoss ? Math.min(90, rawHeal) : rawHeal;
              ally.hp = Math.min(ally.maxHp, ally.hp + healAmt);
              healedAny = true;
            }
          }
          if (healedAny) {
            e.healAuraTimer = 4.5;
            this.pushComedyEffect({
              kind: 'legalHeal',
              x: e.x,
              y: e.y - 12,
              radius: 110,
              life: 0.78,
              maxLife: 0.78,
            });
            e.bubbleText = t(this.lang, 'bubble.lawyerHeal');
            e.bubbleTimer = 2.3;
            this.addFloatText(e.x, e.y - 34, t(this.lang, 'float.lawyerHeal'), '#4ade80', 0.98);
            this.spawnBurst(e.x, e.y - 12, '#4ade80', 8, 70);
          } else {
            e.healAuraTimer = 0.8;
          }
        }
      }

      // Bespoke Boss active skills: all 12 Series Bosses
      if (e.isBoss) {
        e.bossAuraTimer -= dt;
        if (e.bossAuraTimer <= 0) {
          let bossCastAura = true;
          if (e.kind === 'blogger') {
            e.bossAuraTimer = 6.5;
            this.pushComedyEffect({
              kind: 'receiptPulse',
              x: e.x,
              y: e.y - 12,
              radius: 155,
              life: 0.72,
              maxLife: 0.72,
            });
            this.pushParticle({
              x: e.x,
              y: e.y - 12,
              vx: 0,
              vy: 0,
              size: 155,
              color: '#f59e0b',
              life: 0.48,
              maxLife: 0.48,
              ring: true,
            });
            for (const ally of this.enemies) {
              if (ally.id !== e.id && Math.hypot(ally.x - e.x, ally.y - e.y) <= 155) {
                ally.hasteTimer = Math.max(ally.hasteTimer ?? 0, 3.2);
              }
            }
            e.bubbleText = t(this.lang, 'bubble.bloggerReceipt');
            e.bubbleTimer = 2.6;
          } else if (e.kind === 'sniffer') {
            let bestTower: Tower | null = null;
            let bestDist = 320;
            for (const tw of this.towers) {
              if ((tw.jamTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d <= bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (bestTower) {
              e.bossAuraTimer = 6.0;
              bestTower.jamTimer = this.getTowerDebuffDuration(3.2);
              this.pushComedyEffect({
                kind: 'jamBeam',
                x: e.x,
                y: e.y - 26,
                toX: bestTower.x,
                toY: bestTower.y - 24,
                life: 0.75,
                maxLife: 0.75,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#22d3ee', 10, 75);
              e.bubbleText = t(this.lang, 'bubble.snifferJam');
              e.bubbleTimer = 2.6;
              this.addFloatText(
                bestTower.x,
                bestTower.y - 42,
                t(this.lang, 'float.towerJammed'),
                '#22d3ee',
                1.12
              );
            } else {
              e.bossAuraTimer = 0.6;
              bossCastAura = false;
            }
          } else if (e.kind === 'streamer') {
            e.bossAuraTimer = 6.2;
            for (const ally of this.enemies) {
              if (
                ally.id !== e.id &&
                ally.hp > 0 &&
                Math.hypot(ally.x - e.x, ally.y - e.y) <= 165
              ) {
                const rawHeal = Math.round(ally.maxHp * 0.12);
                const healAmt = ally.isBoss ? Math.min(120, rawHeal) : rawHeal;
                ally.hp = Math.min(ally.maxHp, ally.hp + healAmt);
              }
            }
            this.pushComedyEffect({
              kind: 'legalHeal',
              x: e.x,
              y: e.y - 14,
              radius: 165,
              life: 0.82,
              maxLife: 0.82,
            });
            this.pushComedyEffect({
              kind: 'cameraFlash',
              x: e.x,
              y: e.y - 20,
              radius: 84,
              life: 0.45,
              maxLife: 0.45,
            });
            this.pushParticle({
              x: e.x,
              y: e.y - 14,
              vx: 0,
              vy: 0,
              size: 165,
              color: '#ec4899',
              life: 0.5,
              maxLife: 0.5,
              ring: true,
            });
            const minionOffsets = [
              { back: 34, side: -14 },
              { back: 54, side: 14 },
            ];
            for (const off of minionOffsets) {
              const m = this.createEnemyInstance('troll', e.lane);
              m.dist = Math.max(10, e.dist - off.back);
              m.laneOffset = off.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              m.bubbleText = t(this.lang, 'bubble.trollClip');
              m.bubbleTimer = 2.0;
              summonedDuringTick.push(m);
              this.spawnBurst(m.x, m.y - 10, '#ec4899', 8, 75);
            }
            e.bubbleText = t(this.lang, 'bubble.trollClip');
            e.bubbleTimer = 2.5;
          } else if (e.kind === 'judge') {
            e.bossAuraTimer = 6.0;
            this.screenShake = Math.max(this.screenShake, 8);
            (sfx as unknown as { gavelSlam?: () => void }).gavelSlam?.();
            this.pushComedyEffect({
              kind: 'gavelWave',
              x: e.x,
              y: e.y - 14,
              radius: 175,
              life: 0.85,
              maxLife: 0.85,
            });
            this.pushParticle({
              x: e.x,
              y: e.y - 14,
              vx: 0,
              vy: 0,
              size: 175,
              color: '#facc15',
              life: 0.5,
              maxLife: 0.5,
              ring: true,
            });
            for (const g of this.guards) {
              if (g.alive && Math.hypot(g.x - e.x, g.y - e.y) <= 175) {
                g.stunTimer = Math.max(g.stunTimer ?? 0, 1.8);
                g.hitFlash = 1;
              }
            }
            const gavelAlarm = 7 * (this.hasPolicy('nda_blanket') ? 0.5 : 1);
            pendingLeakAlarm += gavelAlarm;
            e.bubbleText = t(this.lang, 'bubble.judgePhase2');
            e.bubbleTimer = 2.6;
          } else if (e.kind === 'shark') {
            e.bossAuraTimer = 6.2;
            const castle = this.getStage().castlePos;
            this.pushComedyEffect({
              kind: 'shortLaser',
              x: e.x,
              y: e.y - 26,
              toX: castle.x - 18,
              toY: castle.y - 34,
              life: 0.78,
              maxLife: 0.78,
            });
            (sfx as unknown as { shortCrash?: () => void }).shortCrash?.();
            this.gold = Math.max(0, this.gold - 15);
            for (const ally of this.enemies) {
              if (ally.id !== e.id && Math.hypot(ally.x - e.x, ally.y - e.y) <= 175) {
                this.bossRallyTimers.set(
                  ally.id,
                  Math.max(this.bossRallyTimers.get(ally.id) ?? 0, 2.5)
                );
              }
            }
            this.spawnBurst(e.x, e.y - 20, '#ef4444', 12, 95);
            e.bubbleText = t(this.lang, 'bubble.sharkShort');
            e.bubbleTimer = 2.6;
            this.addFloatText(e.x, e.y - 46, t(this.lang, 'float.sharkShort'), '#f87171', 1.18);
            this.callbacks.onHudDirty();
          } else if (e.kind === 'orbital') {
            e.bossAuraTimer = 6.2;
            let bestTower: Tower | null = null;
            let bestDist = Infinity;
            for (const tw of this.towers) {
              if ((tw.frozenTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d < bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (bestTower) {
              bestTower.frozenTimer = this.getTowerDebuffDuration(3.5);
              this.pushComedyEffect({
                kind: 'orbitalFreeze',
                x: e.x,
                y: e.y - 30,
                toX: bestTower.x,
                toY: bestTower.y - 24,
                radius: 46,
                life: 0.9,
                maxLife: 0.9,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#38bdf8', 14, 90);
              this.addFloatText(
                bestTower.x,
                bestTower.y - 44,
                t(this.lang, 'float.orbitalFreeze'),
                '#38bdf8',
                1.15
              );
            }
            (sfx as unknown as { orbitalFreeze?: () => void }).orbitalFreeze?.();
            const droneOffsets = [
              { back: 30, side: -16 },
              { back: 52, side: 16 },
            ];
            for (const off of droneOffsets) {
              const m = this.createEnemyInstance('drone', e.lane);
              m.dist = Math.max(10, e.dist - off.back);
              m.laneOffset = off.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              summonedDuringTick.push(m);
              this.spawnBurst(m.x, m.y - 26, '#38bdf8', 7, 70);
            }
            e.bubbleText = t(this.lang, 'bubble.orbitalFreeze');
            e.bubbleTimer = 2.6;
          } else if (e.kind === 'algo') {
            e.bossAuraTimer = 6.0;
            let bestTower: Tower | null = null;
            let bestDist = Infinity;
            for (const tw of this.towers) {
              if ((tw.jamTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d < bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (!bestTower) {
              for (const tw of this.towers) {
                const d = Math.hypot(tw.x - e.x, tw.y - e.y);
                if (d < bestDist) {
                  bestDist = d;
                  bestTower = tw;
                }
              }
            }
            if (bestTower) {
              bestTower.jamTimer = Math.max(
                bestTower.jamTimer ?? 0,
                this.getTowerDebuffDuration(2.8)
              );
              this.pushComedyEffect({
                kind: 'algoScramble',
                x: e.x,
                y: e.y - 30,
                toX: bestTower.x,
                toY: bestTower.y - 24,
                radius: 48,
                life: 0.9,
                maxLife: 0.9,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#e879f9', 12, 85);
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#22d3ee', 8, 75);
              this.addFloatText(
                bestTower.x,
                bestTower.y - 44,
                t(this.lang, 'float.algoScramble'),
                '#e879f9',
                1.16
              );
            } else {
              this.pushComedyEffect({
                kind: 'algoScramble',
                x: e.x,
                y: e.y - 26,
                radius: 120,
                life: 0.85,
                maxLife: 0.85,
              });
            }
            (sfx as unknown as { algoScramble?: () => void }).algoScramble?.();
            const stagePaths = this.getStage().sampledPaths;
            const pathLen = stagePaths[e.lane].totalLength;
            const warpSpecs: Array<{ kind: EnemyKind; fwd: number; side: number }> = [
              { kind: 'troll', fwd: 44, side: -16 },
              { kind: 'drone', fwd: 26, side: 16 },
            ];
            for (const spec of warpSpecs) {
              const m = this.createEnemyInstance(spec.kind, e.lane);
              m.dist = Math.max(10, Math.min(pathLen - 110, e.dist + spec.fwd));
              m.laneOffset = spec.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              summonedDuringTick.push(m);
              this.pushComedyEffect({
                kind: 'portalWarp',
                x: m.x,
                y: m.y - (m.isFlying ? 24 : 12),
                radius: 44,
                life: 0.85,
                maxLife: 0.85,
              });
              this.spawnBurst(m.x, m.y - (m.isFlying ? 24 : 12), '#e879f9', 8, 75);
            }
            e.bubbleText = t(this.lang, 'bubble.algoScramble');
            e.bubbleTimer = 2.6;
          } else if (e.kind === 'dealer') {
            e.bossAuraTimer = 6.0;
            let bestTower: Tower | null = null;
            let bestDist = Infinity;
            for (const tw of this.towers) {
              if ((tw.diceDebuffTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d < bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (!bestTower) {
              for (const tw of this.towers) {
                const d = Math.hypot(tw.x - e.x, tw.y - e.y);
                if (d < bestDist) {
                  bestDist = d;
                  bestTower = tw;
                }
              }
            }
            if (bestTower) {
              bestTower.diceDebuffTimer = Math.max(
                bestTower.diceDebuffTimer ?? 0,
                this.getTowerDebuffDuration(4.0)
              );
              this.pushComedyEffect({
                kind: 'dealerDice',
                x: e.x,
                y: e.y - 28,
                toX: bestTower.x,
                toY: bestTower.y - 22,
                radius: 46,
                life: 0.9,
                maxLife: 0.9,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#ef4444', 12, 85);
              this.addFloatText(
                bestTower.x,
                bestTower.y - 44,
                t(this.lang, 'float.dealerDice'),
                '#f87171',
                1.15
              );
            } else {
              this.pushComedyEffect({
                kind: 'dealerDice',
                x: e.x,
                y: e.y - 24,
                radius: 110,
                life: 0.85,
                maxLife: 0.85,
              });
            }
            (sfx as unknown as { dealerDice?: () => void }).dealerDice?.();
            const moleOffsets = [
              { back: 30, side: -16 },
              { back: 52, side: 16 },
            ];
            for (const off of moleOffsets) {
              const m = this.createEnemyInstance('stealth', e.lane);
              m.dist = Math.max(10, e.dist - off.back);
              m.laneOffset = off.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              summonedDuringTick.push(m);
              this.spawnBurst(m.x, m.y - 12, '#f59e0b', 7, 70);
            }
            e.bubbleText = t(this.lang, 'bubble.dealerDice');
            e.bubbleTimer = 2.6;
          } else if (e.kind === 'titan') {
            e.bossAuraTimer = 6.0;
            this.screenShake = Math.max(this.screenShake, 9);
            const extTitanSfx = sfx as unknown as { zeusThunder?: () => void };
            if (extTitanSfx.zeusThunder) extTitanSfx.zeusThunder();
            else sfx.alarmSiren();

            let bestTower: Tower | null = null;
            let bestDist = Infinity;
            for (const tw of this.towers) {
              if ((tw.frozenTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d < bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (!bestTower) {
              for (const tw of this.towers) {
                const d = Math.hypot(tw.x - e.x, tw.y - e.y);
                if (d < bestDist) {
                  bestDist = d;
                  bestTower = tw;
                }
              }
            }
            if (bestTower) {
              bestTower.frozenTimer = Math.max(
                bestTower.frozenTimer ?? 0,
                this.getTowerDebuffDuration(3.0)
              );
              this.pushComedyEffect({
                kind: 'zeusBolt',
                x: bestTower.x,
                y: bestTower.y - 20,
                radius: 54,
                life: 0.95,
                maxLife: 0.95,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#38bdf8', 14, 95);
              this.addFloatText(
                bestTower.x,
                bestTower.y - 44,
                t(this.lang, 'float.orbitalFreeze'),
                '#38bdf8',
                1.15
              );
            } else {
              this.pushComedyEffect({
                kind: 'zeusBolt',
                x: e.x,
                y: e.y - 20,
                radius: 110,
                life: 0.9,
                maxLife: 0.9,
              });
            }

            for (const g of this.guards) {
              if (g.alive && Math.hypot(g.x - e.x, g.y - e.y) <= 170) {
                g.stunTimer = Math.max(g.stunTimer ?? 0, 1.8);
                g.hitFlash = 1;
              }
            }

            const divineSummons: Array<{ kind: EnemyKind; back: number; side: number }> = [
              { kind: 'drone', back: 28, side: -16 },
              { kind: 'drone', back: 48, side: 16 },
              { kind: 'lawyer', back: 66, side: 0 },
            ];
            for (const spec of divineSummons) {
              const m = this.createEnemyInstance(spec.kind, e.lane);
              m.dist = Math.max(10, e.dist - spec.back);
              m.laneOffset = spec.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              summonedDuringTick.push(m);
              this.spawnBurst(m.x, m.y - (m.isFlying ? 24 : 12), '#38bdf8', 8, 75);
            }
            e.bubbleText = t(this.lang, 'bubble.titanPhase2');
            e.bubbleTimer = 2.6;
          } else if (e.kind === 'taxman') {
            e.bossAuraTimer = 6.0;
            this.screenShake = Math.max(this.screenShake, 8);
            const extTaxSfx = sfx as unknown as { taxZap?: () => void };
            if (extTaxSfx.taxZap) extTaxSfx.taxZap();
            else sfx.alarmSiren();

            let bestTower: Tower | null = null;
            let bestDist = Infinity;
            for (const tw of this.towers) {
              if ((tw.frozenTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d < bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (!bestTower) {
              for (const tw of this.towers) {
                const d = Math.hypot(tw.x - e.x, tw.y - e.y);
                if (d < bestDist) {
                  bestDist = d;
                  bestTower = tw;
                }
              }
            }
            const castle = this.getStage().castlePos;
            if (bestTower) {
              bestTower.frozenTimer = Math.max(
                bestTower.frozenTimer ?? 0,
                this.getTowerDebuffDuration(3.2)
              );
              this.pushComedyEffect({
                kind: 'taxBeam',
                x: e.x,
                y: e.y - 28,
                toX: bestTower.x,
                toY: bestTower.y - 22,
                radius: 48,
                life: 0.9,
                maxLife: 0.9,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#67e8f9', 14, 90);
              this.addFloatText(
                bestTower.x,
                bestTower.y - 44,
                t(this.lang, 'float.orbitalFreeze'),
                '#67e8f9',
                1.15
              );
            } else {
              this.pushComedyEffect({
                kind: 'taxBeam',
                x: e.x,
                y: e.y - 28,
                toX: castle.x - 18,
                toY: castle.y - 34,
                radius: 48,
                life: 0.9,
                maxLife: 0.9,
              });
            }
            this.gold = Math.max(0, this.gold - 20);
            this.addFloatText(e.x, e.y - 46, t(this.lang, 'float.taxmanTax'), '#67e8f9', 1.18);
            const taxSummons: Array<{ kind: EnemyKind; back: number; side: number }> = [
              { kind: 'tanker', back: 36, side: -14 },
              { kind: 'stealth', back: 56, side: 14 },
            ];
            for (const spec of taxSummons) {
              const m = this.createEnemyInstance(spec.kind, e.lane);
              m.dist = Math.max(10, e.dist - spec.back);
              m.laneOffset = spec.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              summonedDuringTick.push(m);
              this.spawnBurst(m.x, m.y - 12, '#67e8f9', 8, 75);
            }
            e.bubbleText = t(this.lang, 'bubble.taxmanTax');
            e.bubbleTimer = 2.6;
            this.callbacks.onHudDirty();
          } else if (e.kind === 'omega') {
            e.bossAuraTimer = 6.0;
            this.screenShake = Math.max(this.screenShake, 10);
            const extOmegaSfx = sfx as unknown as { vortexCollapse?: () => void };
            if (extOmegaSfx.vortexCollapse) extOmegaSfx.vortexCollapse();
            else sfx.alarmSiren();

            this.pushComedyEffect({
              kind: 'vortexPull',
              x: e.x,
              y: e.y - 18,
              radius: 180,
              life: 1.0,
              maxLife: 1.0,
            });
            for (const g of this.guards) {
              if (g.alive && Math.hypot(g.x - e.x, g.y - e.y) <= 180) {
                g.stunTimer = Math.max(g.stunTimer ?? 0, 1.8);
                g.hitFlash = 1;
              }
            }
            let bestTower: Tower | null = null;
            let bestDist = Infinity;
            for (const tw of this.towers) {
              if ((tw.jamTimer ?? 0) > 0) continue;
              const d = Math.hypot(tw.x - e.x, tw.y - e.y);
              if (d < bestDist) {
                bestDist = d;
                bestTower = tw;
              }
            }
            if (!bestTower) {
              for (const tw of this.towers) {
                const d = Math.hypot(tw.x - e.x, tw.y - e.y);
                if (d < bestDist) {
                  bestDist = d;
                  bestTower = tw;
                }
              }
            }
            if (bestTower) {
              bestTower.jamTimer = Math.max(
                bestTower.jamTimer ?? 0,
                this.getTowerDebuffDuration(3.0)
              );
              this.pushComedyEffect({
                kind: 'algoScramble',
                x: e.x,
                y: e.y - 30,
                toX: bestTower.x,
                toY: bestTower.y - 24,
                radius: 48,
                life: 0.9,
                maxLife: 0.9,
              });
              this.spawnBurst(bestTower.x, bestTower.y - 22, '#e879f9', 14, 90);
              this.addFloatText(
                bestTower.x,
                bestTower.y - 44,
                t(this.lang, 'float.algoScramble'),
                '#e879f9',
                1.16
              );
            }
            const omegaSummons: Array<{ kind: EnemyKind; back: number; side: number }> = [
              { kind: 'drone', back: 28, side: -16 },
              { kind: 'drone', back: 48, side: 16 },
              { kind: 'stealth', back: 62, side: -14 },
              { kind: 'lawyer', back: 76, side: 14 },
            ];
            for (const spec of omegaSummons) {
              const m = this.createEnemyInstance(spec.kind, e.lane);
              m.dist = Math.max(10, e.dist - spec.back);
              m.laneOffset = spec.side;
              const pos = sampleStagePathAt(this.stageId, m.lane, m.dist, m.laneOffset);
              m.x = pos.x;
              m.y = pos.y;
              summonedDuringTick.push(m);
              this.spawnBurst(m.x, m.y - (m.isFlying ? 24 : 12), '#e879f9', 8, 75);
            }
            e.bubbleText = t(this.lang, 'bubble.omegaPhase2');
            e.bubbleTimer = 2.6;
          } else {
            e.bossAuraTimer = 6.0;
            this.pushParticle({
              x: e.x,
              y: e.y - 14,
              vx: 0,
              vy: 0,
              size: 135,
              color: '#60a5fa',
              life: 0.48,
              maxLife: 0.48,
              ring: true,
            });
            for (const ally of this.enemies) {
              if (ally.id !== e.id && Math.hypot(ally.x - e.x, ally.y - e.y) <= 145) {
                this.bossRallyTimers.set(ally.id, 2.5);
                ally.slowFactor *= 0.5;
              }
            }
            e.bubbleText = t(this.lang, 'bubble.gdprArticle83');
            e.bubbleTimer = 2.6;
          }
          if (bossCastAura && this.relicId === 'mirror_shield') {
            pendingMirrorZapTargets.push(e);
          }
        }
      }

      // If engaged in melee with guard or hero, fight instead of moving
      if (e.engagedByGuardId !== null) {
        const guard = this.guards.find((g) => g.id === e.engagedByGuardId && g.alive);
        if (!guard) {
          e.engagedByGuardId = null;
        } else {
          this.tickVampiricHeal(e, dt);
          e.attackTimer -= dt;
          if (e.attackTimer <= 0) {
            e.attackTimer = 1.05;
            e.lungeTimer = 0.22;
            const dmg = Math.max(1, Math.round(e.attackDamage * (1 - guard.armor)));
            guard.hp -= dmg;
            guard.hitFlash = 1;
            if (guard.hp <= 0) {
              guard.alive = false;
              guard.lungeTimer = 0;
              guard.engagedEnemyId = null;
              const tw = this.towers.find((t0) => t0.id === guard.towerId);
              const st = tw ? getTowerStat(tw.type, tw.level, tw.branch) : null;
              guard.respawnTimer = (st?.guardRespawn ?? 8) * this.getGuardRespawnMult();
              e.engagedByGuardId = null;
              this.spawnBurst(guard.x, guard.y, '#94a3b8', 8, 60);
              if (e.eliteAffix === 'vampiric') {
                this.triggerVampiricHeal(e);
              }
            }
          }
          alive.push(e);
          continue;
        }
      }

      // Intern's active Take The Blame taunt pulls nearby ground critics within 230px to focus Intern!
      if (
        this.hero.alive &&
        (this.hero.tauntTimer ?? 0) > 0 &&
        this.hero.stance !== 'vip' &&
        !e.isFlying &&
        !e.engagedByHero &&
        Math.hypot(e.x - this.hero.x, e.y - this.hero.y) <= 230
      ) {
        if (e.engagedByGuardId !== null) {
          this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
          e.engagedByGuardId = null;
        }
        e.engagedByHero = true;
        if (e.camouflaged) this.revealStealthEnemy(e);
      }

      if (e.engagedByHero) {
        const heldByTaunt =
          (this.hero.tauntTimer ?? 0) > 0 &&
          Math.hypot(e.x - this.hero.x, e.y - this.hero.y) <= 245;
        if (
          !this.hero.alive ||
          this.hero.stance === 'vip' ||
          (this.hero.engagedEnemyId !== e.id && !heldByTaunt)
        ) {
          e.engagedByHero = false;
        } else {
          this.tickVampiricHeal(e, dt);
          e.attackTimer -= dt;
          if (e.attackTimer <= 0) {
            e.attackTimer = 1.0;
            e.lungeTimer = 0.22;
            if ((this.hero.invulnTimer ?? 0) <= 0) {
              const heroArmor = Math.min(0.3, 0.15 + (this.hero.level - 1) * 0.03);
              const dmg = Math.max(1, Math.round(e.attackDamage * (1 - heroArmor)));
              this.hero.hp -= dmg;
              this.hero.hitFlash = 1;
              this.heroRegenIdle = 0;
              if (this.hero.hp <= 0) {
                if (e.eliteAffix === 'vampiric') {
                  this.triggerVampiricHeal(e);
                }
                this.handleHeroDefeated();
              }
            }
          }
          alive.push(e);
          continue;
        }
      }

      // Check ARCHIVED crater boost for Auditors & Boss!
      let craterBoost = 1;
      if (e.kind === 'auditor' || e.isBoss) {
        for (const c of this.scorchCraters) {
          if (Math.hypot(e.x - c.x, e.y - c.y) <= c.radius) {
            craterBoost = 1.38;
            break;
          }
        }
      }

      const forkBoost = this.forkBoostTimers.has(e.id) ? 1.48 : 1;
      const bossRallyBoost = this.bossRallyTimers.has(e.id) ? 1.25 : 1;
      const hasteBoost = (e.hasteTimer ?? 0) > 0 ? 1.28 : 1;
      const trademarkBoost = this.hasPolicy('fake_trademark') ? 1.1 : 1;
      const headlineSpeedBoost = this.activeHeadline?.id === 'viral_surge' ? 1.15 : 1;
      const dailySpeedBoost = this.activeDaily?.mutator === 'turbo_economy' ? 1.1 : 1;
      const roadblockSlow =
        !e.isFlying &&
        this.stageGadget &&
        this.stageGadget.kind === 'roadblock' &&
        this.stageGadget.activeTimer > 0 &&
        Math.hypot(e.x - this.stageGadget.x, e.y - this.stageGadget.y) <= this.stageGadget.radius
          ? 0.58
          : 0;
      const maxSlow = e.kind === 'tanker' ? 0.28 : 0.85;
      const effectiveSlow = Math.min(maxSlow, Math.max(e.slowFactor, roadblockSlow));
      const glitchMult = (e.glitchedTimer ?? 0) > 0 ? 0.55 : 1;

      const speed =
        e.baseSpeed *
        (e.enraged ? 1.28 : 1) *
        craterBoost *
        forkBoost *
        bossRallyBoost *
        hasteBoost *
        trademarkBoost *
        headlineSpeedBoost *
        dailySpeedBoost *
        (1 - effectiveSlow) *
        glitchMult;

      e.dist += speed * dt;
      e.walkPhase += dt * (speed * 0.17);
      const stage = this.getStage();
      const path = stage.sampledPaths[e.lane];
      const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
      const dxMove = pos.x - e.x;
      if (Math.abs(dxMove) > 0.15) {
        e.facing = dxMove >= 0 ? 1 : -1;
      }
      e.x = pos.x;
      e.y = pos.y;

      // Paparazzi Drone mid-path aerial flash (once per drone at >= 48% path length!)
      if (e.kind === 'drone' && !e.droneFlashed && e.dist >= path.totalLength * 0.48) {
        e.droneFlashed = true;
        const droneAlarm = 3 * (this.hasPolicy('nda_blanket') ? 0.5 : 1);
        pendingLeakAlarm += droneAlarm;
        this.pushComedyEffect({
          kind: 'droneFlash',
          x: e.x,
          y: e.y - 26,
          radius: 56,
          life: 0.45,
          maxLife: 0.45,
        });
        this.addFloatText(e.x, e.y - 48, t(this.lang, 'float.droneFlash'), '#38bdf8', 1.0);
        this.spawnBurst(e.x, e.y - 26, '#38bdf8', 7, 70);
        (sfx as unknown as { droneBuzz?: () => void }).droneBuzz?.();
      }

      // Normal Armored Code Auditors walking over uncleaned IP LOG puddles inspect each puddle once (+7% alarm, 3s CD)!
      // Already-enraged raid/boss/rug auditors are excluded to prevent exponential leak-raid loops.
      if (e.kind === 'auditor' && !e.enraged && this.leakPuddles.length > 0) {
        const nextAllowed = this.auditorPuddleCooldown.get(e.id) ?? 0;
        if (this.time >= nextAllowed) {
          const seen = this.auditorInspectedPuddles.get(e.id);
          const puddle = this.leakPuddles.find(
            (p) =>
              (!seen || !seen.has(p.id)) &&
              Math.hypot(e.x - p.x, e.y - p.y) <= p.radius + e.radius * 0.5
          );
          if (puddle) {
            if (seen) seen.add(puddle.id);
            else this.auditorInspectedPuddles.set(e.id, new Set([puddle.id]));
            this.auditorPuddleCooldown.set(e.id, this.time + 3.0);
            const puddleAlarm = 7 * (this.hasPolicy('nda_blanket') ? 0.5 : 1);
            pendingLeakAlarm += puddleAlarm;
            e.bubbleText = t(this.lang, 'bubble.auditorLogFound');
            e.bubbleTimer = 2.4;
            const shownAlarm = Math.max(
              1,
              Math.round(
                puddleAlarm *
                  (this.hasPolicy('tiny_grey_tos') ? 0.7 : 1) *
                  this.getMediaAlarmMult()
              )
            );
            this.addFloatText(
              e.x,
              e.y - 34,
              t(this.lang, 'float.alarmUp', { p: shownAlarm }),
              '#e879f9',
              1.05
            );
            this.spawnBurst(puddle.x, puddle.y, '#e879f9', 8, 70);
          }
        }
      }

      if (e.dist >= path.totalLength - 8) {
        // Breached the Castle!
        this.cleanupEnemyTracking(e.id);
        this.lives = Math.max(0, this.lives - e.lifeCost);
        this.waveDamageTaken += e.lifeCost;
        this.totalDamageTaken += e.lifeCost;
        if (this.relicId === 'mirror_shield') {
          pendingMirrorZapTargets.push(null);
        }
        this.screenShake = Math.max(this.screenShake, e.isBoss ? 16 : 8);
        const castle = stage.castlePos;
        this.addFloatText(castle.x - 30, castle.y - 24, `-${e.lifeCost} ${t(this.lang, 'stat.hp')}`, '#ef4444', 1.3);
        if (
          !this.ironMode &&
          this.lives <= 0 &&
          this.relicId === 'golden_parachute' &&
          !this.parachuteUsed
        ) {
          this.parachuteUsed = true;
          this.lives = Math.min(this.maxLives, 6);
          this.screenShake = Math.max(this.screenShake, 12);
          pendingParachuteRug = true;
          this.spawnBurst(castle.x - 24, castle.y - 16, '#fde047', 22, 130);
          this.addFloatText(
            castle.x - 40,
            castle.y - 56,
            t(this.lang, 'float.parachuteSave'),
            '#fde047',
            1.32
          );
          this.callbacks.onToast(t(this.lang, 'float.parachuteSave'), 'good');
          sfx.vipSuccess();
          this.callbacks.onHudDirty();
        } else if (!this.ironMode && this.lives <= 0 && this.hasPolicy('blame_intern') && !this.internShieldUsed) {
          this.internShieldUsed = true;
          this.lives = 5;
          this.screenShake = Math.max(this.screenShake, 12);
          for (const other of this.enemies) {
            if (other.id === e.id) continue;
            if (Math.hypot(other.x - castle.x, other.y - castle.y) <= 260) {
              other.stunTimer = Math.max(other.stunTimer, 2.2);
              other.dist = Math.max(0, other.dist - 90);
              const pushedPos = sampleStagePathAt(this.stageId, other.lane, other.dist, other.laneOffset);
              other.x = pushedPos.x;
              other.y = pushedPos.y;
            }
          }
          for (let i = 0; i < 8; i++) {
            const life = 1.05 + Math.random() * 0.55;
            this.pushComedyEffect({
              kind: 'paper',
              x: castle.x - 28 + (Math.random() - 0.5) * 44,
              y: castle.y - 18 + (Math.random() - 0.5) * 24,
              vx: (Math.random() - 0.5) * 150 - 30,
              vy: -(85 + Math.random() * 90),
              rot: (Math.random() - 0.5) * Math.PI,
              vrot: (Math.random() - 0.5) * 8.5,
              life,
              maxLife: life,
            });
          }
          this.spawnBurst(castle.x - 24, castle.y - 16, '#4ade80', 18, 120);
          this.addFloatText(
            castle.x - 36,
            castle.y - 54,
            t(this.lang, 'float.internSave'),
            '#4ade80',
            1.3
          );
          this.callbacks.onToast(t(this.lang, 'toast.internSave'), 'good');
          (sfx as unknown as { internSave?: () => void }).internSave?.();
          this.callbacks.onHudDirty();
        } else {
          sfx.vipPenalty();
          this.callbacks.onHudDirty();
          if (this.lives <= 0) {
            this.triggerDefeat();
          }
        }
      } else {
        alive.push(e);
      }
    }
    if (summonedDuringTick.length > 0) {
      alive.push(...summonedDuringTick);
    }
    this.enemies = alive;

    if (pendingParachuteRug && !this.gameOver) {
      this.triggerParachuteRugSweep();
    }

    for (const bk of burnKilled) {
      this.damageEnemy(bk, 999, 'true');
    }
    for (const bp of bossPhasesFromBurn) {
      if (this.enemies.includes(bp)) {
        this.triggerBossEnforcement(bp);
      }
    }

    if (pendingMirrorZapTargets.length > 0 && !this.gameOver) {
      for (const preferred of pendingMirrorZapTargets) {
        this.fireMirrorShieldZap(preferred);
      }
    }

    // Apply puddle-inspection alarm AFTER finalizing `this.enemies` so any triggered raid appends safely
    if (pendingLeakAlarm > 0) {
      this.addLeakAlarm(pendingLeakAlarm);
      this.callbacks.onHudDirty();
    }
  }

  private triggerParachuteRugSweep(): void {
    const castle = this.getStage().castlePos;
    const rugSpot = closestStageRoadSample(this.stageId, castle.x - 115, castle.y);
    const rx = rugSpot.x;
    const ry = rugSpot.y;
    const sweepRadius = 135;

    const trapped: Enemy[] = [];
    const remaining: Enemy[] = [];
    for (const en of this.enemies) {
      if (!en.isBoss && !en.isFlying && trapped.length < 8 && Math.hypot(en.x - rx, en.y - ry) <= sweepRadius) {
        if (en.camouflaged) {
          this.revealStealthEnemy(en);
        }
        if (en.engagedByGuardId !== null) {
          this.releaseGuardFromEnemy(en.engagedByGuardId, en.id);
          en.engagedByGuardId = null;
        }
        if (en.engagedByHero) {
          en.engagedByHero = false;
          if (this.hero.engagedEnemyId === en.id) this.hero.engagedEnemyId = null;
        }
        trapped.push(en);
      } else {
        if (Math.hypot(en.x - castle.x, en.y - castle.y) <= 240) {
          en.stunTimer = Math.max(en.stunTimer, 1.8);
          en.dist = Math.max(10, en.dist - (en.isBoss ? 45 : 95));
          const pos = sampleStagePathAt(this.stageId, en.lane, en.dist, en.laneOffset);
          en.x = pos.x;
          en.y = pos.y;
        }
        remaining.push(en);
      }
    }
    this.enemies = remaining;

    const beforePuddles = this.leakPuddles.length;
    this.leakPuddles = this.leakPuddles.filter((p) => Math.hypot(p.x - rx, p.y - ry) > sweepRadius + 24);
    const cleaned = beforePuddles - this.leakPuddles.length;
    this.leakAlarm = Math.max(0, this.leakAlarm - (25 + cleaned * 6));

    this.fakeRugs.push({
      id: this.nextId++,
      x: rx,
      y: ry,
      radius: 56,
      elapsed: 0,
      duration: 25,
      trapped,
      cleanedPuddles: cleaned,
    });
    this.spawnBurst(rx, ry, '#fbbf24', 18, 110);
    sfx.rugSweep();
    this.callbacks.onHudDirty();
  }

  private fireMirrorShieldZap(preferredTarget: Enemy | null): void {
    if (this.enemies.length === 0) return;
    let target: Enemy | null = null;
    if (preferredTarget && preferredTarget.hp > 0 && this.enemies.includes(preferredTarget)) {
      target = preferredTarget;
    } else {
      for (const cand of this.enemies) {
        if (cand.hp <= 0) continue;
        if (!target) {
          target = cand;
          continue;
        }
        if (cand.isBoss !== target.isBoss) {
          if (cand.isBoss) target = cand;
          continue;
        }
        if (cand.hp > target.hp || (cand.hp === target.hp && cand.dist > target.dist)) {
          target = cand;
        }
      }
    }
    if (!target) return;
    if (target.camouflaged) {
      this.revealStealthEnemy(target);
    }
    const castle = this.getStage().castlePos;
    const tx = target.x;
    const ty = target.y - (target.isFlying ? 28 : 16);
    this.pushComedyEffect({
      kind: 'mirrorZap',
      x: castle.x - 24,
      y: castle.y - 46,
      toX: tx,
      toY: ty,
      radius: 44,
      life: 0.72,
      maxLife: 0.72,
    });
    const extMirrorSfx = sfx as unknown as { mirrorZap?: () => void };
    if (extMirrorSfx.mirrorZap) extMirrorSfx.mirrorZap();
    else sfx.magic();
    this.spawnBurst(tx, ty, '#67e8f9', 12, 95);
    this.addFloatText(tx, target.y - 44, t(this.lang, 'float.mirrorZap'), '#67e8f9', 1.18);
    this.damageEnemy(target, 180, 'true');
  }

  private triggerVampiricHeal(e: Enemy): void {
    if (e.hp <= 0 || e.hp >= e.maxHp) return;
    const vampHeal = Math.max(1, Math.round(e.maxHp * 0.18));
    e.hp = Math.min(e.maxHp, e.hp + vampHeal);
    this.spawnBurst(e.x, e.y - 14, '#e879f9', 8, 70);
    this.addFloatText(e.x, e.y - 34, `+${vampHeal}`, '#e879f9', 0.98);
  }

  private tickVampiricHeal(e: Enemy, dt: number): void {
    if (e.eliteAffix !== 'vampiric') return;
    e.vampTimer = (e.vampTimer ?? 5.5) - dt;
    if (e.vampTimer <= 0) {
      e.vampTimer = 5.5;
      this.triggerVampiricHeal(e);
    }
  }

  private handleHeroDefeated(): void {
    const h = this.hero;
    const respawnSecs = Math.max(4, Math.round(12 * this.getHeroRespawnMult() * 10) / 10);
    h.hp = 0;
    h.alive = false;
    h.respawnTimer = respawnSecs;
    h.engagedEnemyId = null;
    h.escortingVipId = null;
    h.stance = 'idle';
    h.lungeTimer = 0;
    h.apologyAuraTimer = 0;
    h.invulnTimer = 0;
    h.tauntTimer = 0;
    h.vipTipTimer = 0;
    h.bubbleText = null;
    h.bubbleTimer = 0;
    this.heroChaseVipId = null;
    this.heroIgnoreVipTimer = 0;
    for (const en of this.enemies) {
      if (en.engagedByHero) en.engagedByHero = false;
    }
    for (const v of this.vips) {
      v.escortedByHero = false;
    }
    this.spawnBurst(h.x, h.y - 16, '#f87171', 16, 95);
    this.addFloatText(
      h.x,
      h.y - 32,
      t(this.lang, 'float.ko', { s: Math.round(respawnSecs) }),
      '#f87171',
      1.25
    );
    this.callbacks.onHudDirty();
  }

  private updateTowers(dt: number): void {
    this.refreshBeaconAuras();
    // Precompute active (unjammed & unfrozen) @bot scraper speed aura sources
    const botAuras = this.towers.filter(
      (tw) =>
        tw.type === 'barracks' &&
        tw.level === 3 &&
        tw.branch === 'b' &&
        (tw.jamTimer ?? 0) <= 0 &&
        (tw.frozenTimer ?? 0) <= 0
    );
    const internAuraActive = this.hero.alive && this.hero.heroId === 'intern';
    const internAuraRadius = HERO_CONFIGS.intern.auraRadius ?? 155;
    const internCdMult = this.hero.level >= 5 ? 0.77 : 0.82;
    const botSaleActive = this.activeHeadline?.id === 'bot_sale';

    for (const tw of this.towers) {
      if (tw.recoil > 0) tw.recoil = Math.max(0, tw.recoil - dt * 5);
      if (tw.slotFeverTimer && tw.slotFeverTimer > 0) {
        tw.slotFeverTimer = Math.max(0, tw.slotFeverTimer - dt);
      }
      if (tw.diceDebuffTimer && tw.diceDebuffTimer > 0) {
        tw.diceDebuffTimer = Math.max(0, tw.diceDebuffTimer - dt);
      }
      if (tw.jamTimer && tw.jamTimer > 0) {
        tw.jamTimer = Math.max(0, tw.jamTimer - dt);
        continue;
      }
      if (tw.frozenTimer && tw.frozenTimer > 0) {
        tw.frozenTimer = Math.max(0, tw.frozenTimer - dt);
        continue;
      }
      if (tw.type === 'barracks') continue;

      if (
        this.hasPolicy('stealth_floodlight') &&
        (tw.type === 'archer' || tw.type === 'mage')
      ) {
        for (const en of this.enemies) {
          if (en.camouflaged && Math.hypot(en.x - tw.x, en.y - tw.y) <= 120) {
            this.revealStealthEnemy(en);
          }
        }
      }

      const policyRate = this.hasPolicy('rage_overclock') ? 1.16 : 1;
      const internRate =
        internAuraActive && Math.hypot(this.hero.x - tw.x, this.hero.y - tw.y) <= internAuraRadius
          ? 1 / internCdMult
          : 1;
      const slotFeverRate = (tw.slotFeverTimer ?? 0) > 0 ? 1 / 0.71 : 1;
      const diceRate = (tw.diceDebuffTimer ?? 0) > 0 ? 0.65 : 1;
      const stat = getTowerStat(tw.type, tw.level, tw.branch);
      const effectiveRange = this.getEffectiveTowerRange(tw);
      const ocDmgMult = tw.overclocked ? 1.35 : 1;
      const towerRelicDmgMult = this.getTowerDamageMult();
      const towerCdMult = this.getTowerCdMult();

      if (tw.type === 'beacon') {
        // Lv1 marks drones (+15%); Lv2+ marks ALL enemies (+15%); Lv3A pulses AoE slow & +25% mark!
        // Any active Beacon also exposes Undercover Moles inside its range!
        const inRange: Enemy[] = [];
        for (const en of this.enemies) {
          if (Math.hypot(en.x - tw.x, en.y - tw.y) <= effectiveRange) {
            if (en.camouflaged) {
              this.revealStealthEnemy(en);
            }
            inRange.push(en);
            if (tw.level === 1) {
              if (en.kind === 'drone' || en.isFlying) {
                en.markedTimer = Math.max(en.markedTimer ?? 0, 0.45);
                en.markedBonus = Math.max(en.markedBonus ?? 0, 0.15);
              }
            } else {
              en.markedTimer = Math.max(en.markedTimer ?? 0, 0.45);
              en.markedBonus = Math.max(en.markedBonus ?? 0, 0.15);
            }
          }
        }
        if (tw.level === 3 && tw.branch === 'a') {
          const pulseRate =
            policyRate * internRate * (tw.overclocked ? 1 / 0.85 : 1) * slotFeverRate * diceRate;
          tw.auraPulseTimer = Math.max(0, (tw.auraPulseTimer ?? 1.2) - dt * pulseRate);
          if (tw.auraPulseTimer <= 0 && inRange.length > 0) {
            tw.auraPulseTimer = stat.cooldown * towerCdMult;
            tw.recoil = 1;
            tw.shotsFired++;
            const pulseDmg = Math.max(
              1,
              Math.round(stat.damage * this.getAlgoDamageMult() * ocDmgMult * towerRelicDmgMult)
            );
            for (const en of [...inRange]) {
              en.slowFactor = Math.max(en.slowFactor, 0.25);
              en.slowTimer = Math.max(en.slowTimer, 2.5);
              en.markedTimer = Math.max(en.markedTimer ?? 0, 4.0);
              en.markedBonus = Math.max(en.markedBonus ?? 0, 0.25);
              this.damageEnemy(en, pulseDmg, 'magic', 0, tw.id);
            }
            this.pushComedyEffect({
              kind: 'beaconPulse',
              x: tw.x,
              y: tw.y - 24,
              radius: effectiveRange,
              life: 0.72,
              maxLife: 0.72,
            });
            this.spawnBurst(tw.x, tw.y - 28, '#e879f9', 10, 85);
            (sfx as unknown as { beaconPulse?: () => void }).beaconPulse?.();
          }
        }
        continue;
      }

      if (tw.rampDecay > 0) {
        tw.rampDecay -= dt;
        if (tw.rampDecay <= 0) tw.rampStacks = 0;
      }

      const auraBoost = botAuras.some((b) => Math.hypot(b.x - tw.x, b.y - tw.y) <= 255) ? 1.15 : 1;
      const beaconRate = 1 / (tw.beaconSpeedMult ?? 1);
      const overclockRate = tw.overclocked ? 1 / 0.85 : 1;
      tw.cooldownTimer -=
        dt * auraBoost * policyRate * internRate * beaconRate * overclockRate * slotFeverRate * diceRate;
      if (tw.cooldownTimer > 0) continue;

      const algoMult = this.getAlgoDamageMult();
      const critBonus = tw.beaconCritBonus ?? 0;
      const priority: TargetPriority = tw.targetPriority ?? 'first';
      // Honor tower targetPriority ('first' | 'strong' | 'weak') — NEVER targets Golden VIPs!
      // Artillery cannot target flying enemies; ranged towers skip camouflaged Undercover Moles!
      let best: Enemy | null = null;
      for (const e of this.enemies) {
        if (e.camouflaged) continue;
        if (tw.type === 'artillery' && e.isFlying) continue;
        if (Math.hypot(e.x - tw.x, e.y - tw.y) > effectiveRange) continue;
        if (!best) {
          best = e;
          continue;
        }
        if (priority === 'strong') {
          if (e.hp > best.hp || (e.hp === best.hp && e.dist > best.dist)) {
            best = e;
          }
        } else if (priority === 'weak') {
          if (e.hp < best.hp || (e.hp === best.hp && e.dist > best.dist)) {
            best = e;
          }
        } else if (e.dist > best.dist) {
          best = e;
        }
      }
      if (!best) continue;

      tw.recoil = 1;
      tw.shotsFired++;

      if (tw.type === 'archer') {
        const isGatling = tw.level === 3 && tw.branch === 'a';
        const isSniper = tw.level === 3 && tw.branch === 'b';
        if (isGatling) {
          tw.rampStacks = Math.min(8, tw.rampStacks + 1);
          tw.rampDecay = 2.2;
          if (tw.rampStacks >= 6 && tw.shotsFired % 4 === 0) {
            this.spawnBurst(tw.x, tw.y - 36, '#fb923c', 4, 55);
          }
        }
        const cdFactor = isGatling ? Math.max(0.52, 1 - tw.rampStacks * 0.06) : 1;
        tw.cooldownTimer = stat.cooldown * cdFactor * (botSaleActive ? 0.83 : 1) * towerCdMult;

        const baseDmg = Math.round(
          stat.damage *
            algoMult *
            ocDmgMult *
            towerRelicDmgMult *
            (this.hasPolicy('fake_trademark') ? 1.3 : 1)
        );
        const critChance = (isSniper ? 0.32 : 0) + critBonus;
        const crit = critChance > 0 && Math.random() < critChance;
        this.projectiles.push({
          id: this.nextId++,
          kind: isSniper ? 'sniper' : 'arrow',
          x: tw.x,
          y: tw.y - 34,
          startX: tw.x,
          startY: tw.y - 34,
          targetX: best.x,
          targetY: best.y - (best.isFlying ? 32 : 12),
          targetEnemyId: best.id,
          progress: 0,
          duration: isSniper ? 0.16 : 0.23,
          arcHeight: isSniper ? 10 : 32,
          damage: crit ? baseDmg * 2 : baseDmg,
          damageType: 'physical',
          splashRadius: 0,
          slowAmount: stat.slowAmount,
          slowDuration: stat.slowDuration,
          crit,
          sourceTowerId: tw.id,
        });
        if (isSniper) sfx.sniper();
        else sfx.arrow();
      } else if (tw.type === 'mage') {
        tw.cooldownTimer = stat.cooldown * towerCdMult;
        const isStarFunnel = tw.level === 3 && tw.branch === 'a';
        const isArc = tw.level === 3 && tw.branch === 'b';
        const mageDmg = Math.round(stat.damage * algoMult * ocDmgMult * towerRelicDmgMult);
        const mageSlowDur = stat.slowDuration
          ? stat.slowDuration * (this.hasPolicy('ring_light_filter') ? 1.4 : 1)
          : undefined;
        const crit = critBonus > 0 && Math.random() < critBonus;

        if (isArc) {
          // Instant Plaintext Chain Lightning (up to 3 enemies + armor shred, +1 on Super Conduct!)
          const hit: Enemy[] = [best];
          let cur = best;
          for (let bounce = 0; bounce < 2; bounce++) {
            let next: Enemy | null = null;
            let bestJump = 145;
            for (const cand of this.enemies) {
              if (hit.includes(cand) || cand.camouflaged) continue;
              const d = Math.hypot(cand.x - cur.x, cand.y - cur.y);
              if (d < bestJump) {
                bestJump = d;
                next = cand;
              }
            }
            if (!next) break;
            hit.push(next);
            cur = next;
          }
          const conductive =
            (best.soakedTimer ?? 0) > 0 ||
            this.leakPuddles.some((lp) => Math.hypot(best.x - lp.x, best.y - lp.y) <= 80);
          let extraConduct: Enemy | null = null;
          if (conductive) {
            let bestExtraDist = 125;
            for (const cand of this.enemies) {
              if (hit.includes(cand) || cand.camouflaged) continue;
              const d = Math.hypot(cand.x - cur.x, cand.y - cur.y);
              if (d <= bestExtraDist) {
                bestExtraDist = d;
                extraConduct = cand;
              }
            }
            if (extraConduct) {
              hit.push(extraConduct);
            }
          }
          const pts = [
            { x: tw.x, y: tw.y - 38 },
            ...hit.map((h0) => ({ x: h0.x, y: h0.y - (h0.isFlying ? 32 : 14) })),
          ];
          this.lightningArcs.push({
            points: pts,
            life: 0.28,
            maxLife: 0.28,
            color: extraConduct ? '#38bdf8' : '#c084fc',
          });
          const mults = [1, 0.78, 0.58, 0.6];
          const critMult = crit ? 2 : 1;
          hit.forEach((en, idx) => {
            this.armorShredTimers.set(en.id, 3.5);
            this.spawnBurst(en.x, en.y - 14, en === extraConduct ? '#38bdf8' : '#c084fc', 4, 55);
            const hitDmg = Math.round(mageDmg * (mults[idx] ?? 0.6) * critMult);
            this.damageEnemy(en, hitDmg, 'magic', 0, tw.id, crit && idx === 0);
            if (crit && idx === 0) {
              this.addFloatText(en.x, en.y - 34, t(this.lang, 'float.crit', { dmg: hitDmg }), '#fde047', 1.15);
              this.spawnBurst(en.x, en.y - 14, '#fde047', 7, 75);
            }
          });
          if (extraConduct) {
            this.triggerSynergyFx(extraConduct.x, extraConduct.y, 'float.synConduct', '#38bdf8');
          }
          sfx.magic();
        } else {
          const triggerStun = isStarFunnel && tw.shotsFired % 3 === 0;
          this.projectiles.push({
            id: this.nextId++,
            kind: 'magic',
            x: tw.x,
            y: tw.y - 38,
            startX: tw.x,
            startY: tw.y - 38,
            targetX: best.x,
            targetY: best.y - (best.isFlying ? 32 : 14),
            targetEnemyId: best.id,
            progress: 0,
            duration: 0.25,
            arcHeight: 20,
            damage: crit ? mageDmg * 2 : mageDmg,
            damageType: 'magic',
            splashRadius: 0,
            slowAmount: stat.slowAmount,
            slowDuration: mageSlowDur,
            stunDuration: triggerStun ? 1.4 : undefined,
            siphonGold: triggerStun ? 8 : undefined,
            crit,
            sourceTowerId: tw.id,
          });
          sfx.magic();
        }
      } else if (tw.type === 'artillery') {
        tw.cooldownTimer = stat.cooldown * towerCdMult;
        const isYolo = tw.level === 3 && tw.branch === 'a';
        const isShock = tw.level === 3 && tw.branch === 'b';
        const shells = isYolo ? 3 : 1;
        const artBaseDmg = Math.round(stat.damage * ocDmgMult * towerRelicDmgMult);
        const crit = critBonus > 0 && Math.random() < critBonus;

        // Gather extra nearby ground targets in range so YOLO 3-shell volley blankets the pack
        const packTargets = isYolo
          ? this.enemies.filter(
              (e) =>
                !e.isFlying &&
                !e.camouflaged &&
                e.id !== best.id &&
                Math.hypot(e.x - tw.x, e.y - tw.y) <= effectiveRange + 20
            )
          : [];

        for (let s = 0; s < shells; s++) {
          const anchor = s > 0 && packTargets.length >= s ? packTargets[s - 1] : best;
          const jitterX =
            isYolo && s > 0 ? (Math.random() - 0.5) * 60 : (Math.random() - 0.5) * 14;
          const jitterY =
            isYolo && s > 0 ? (Math.random() - 0.5) * 36 : (Math.random() - 0.5) * 10;
          this.projectiles.push({
            id: this.nextId++,
            kind: isYolo ? 'yolo' : 'mortar',
            x: tw.x,
            y: tw.y - 30,
            startX: tw.x,
            startY: tw.y - 30,
            targetX: anchor.x + jitterX,
            targetY: anchor.y + jitterY,
            targetEnemyId: null,
            progress: -s * 0.14,
            duration: 0.54,
            arcHeight: 112,
            damage: crit ? artBaseDmg * 2 : artBaseDmg,
            damageType: 'physical',
            splashRadius: stat.splashRadius ?? 70,
            stunDuration: isShock ? 1.25 : undefined,
            pushback: isShock ? 46 : undefined,
            crit,
            hitsVip: true,
            sourceTowerId: tw.id,
          });
        }
      }
    }
  }

  private updateProjectiles(dt: number): void {
    const active: Projectile[] = [];
    for (const p of this.projectiles) {
      p.progress += dt / p.duration;
      if (p.progress < 0) {
        active.push(p);
        continue;
      }

      if (p.targetEnemyId !== null) {
        const tgt = this.enemies.find((e) => e.id === p.targetEnemyId);
        if (tgt) {
          p.targetX = tgt.x;
          p.targetY = tgt.y - (tgt.isFlying ? 32 : 14);
        }
      }

      const tNorm = Math.min(1, p.progress);
      p.x = p.startX + (p.targetX - p.startX) * tNorm;
      p.y =
        p.startY +
        (p.targetY - p.startY) * tNorm -
        Math.sin(tNorm * Math.PI) * p.arcHeight;

      if (p.progress >= 1) {
        this.resolveProjectileImpact(p);
      } else {
        active.push(p);
      }
    }
    this.projectiles = active;
  }

  private triggerSynergyFx(x: number, y: number, textKey: string, color: string): void {
    if (this.time - this.lastSynergySparkAt >= 0.22) {
      this.lastSynergySparkAt = this.time;
      this.pushComedyEffect({
        kind: 'synergySpark',
        x,
        y: y - 16,
        radius: 38,
        life: 0.45,
        maxLife: 0.45,
      });
    }
    if (this.time - this.lastSynergyTextAt >= 0.8) {
      this.lastSynergyTextAt = this.time;
      this.addFloatText(x, y - 42, t(this.lang, textKey), color, 1.08);
      (sfx as unknown as { synergyCombo?: () => void }).synergyCombo?.();
    }
  }

  private resolveProjectileImpact(p: Projectile): void {
    if (p.splashRadius > 0) {
      sfx.mortarBoom();
      this.screenShake = Math.max(this.screenShake, p.pushback ? 7.5 : 4);
      this.spawnBurst(p.targetX, p.targetY, p.kind === 'yolo' ? '#fb923c' : '#f97316', 16, 120);
      this.pushParticle({
        x: p.targetX,
        y: p.targetY,
        vx: 0,
        vy: 0,
        size: p.splashRadius,
        color: '#fb923c',
        life: 0.28,
        maxLife: 0.28,
        ring: true,
      });
      if (p.pushback) {
        this.pushParticle({
          x: p.targetX,
          y: p.targetY,
          vx: 0,
          vy: 0,
          size: p.splashRadius * 0.72,
          color: '#fde047',
          life: 0.34,
          maxLife: 0.34,
          ring: true,
        });
      }

      let dunkTriggered = false;
      for (const e of [...this.enemies]) {
        if (e.isFlying) continue;
        const dist = Math.hypot(e.x - p.targetX, e.y - p.targetY);
        if (dist <= p.splashRadius + e.radius * 0.5) {
          const falloff = dist < p.splashRadius * 0.5 ? 1 : 0.72;
          // Tower Synergy: Blame Dunk (+20% artillery splash vs engaged enemy!)
          const isBlameDunk = e.engagedByGuardId !== null || e.engagedByHero;
          const splashDmg = Math.max(
            1,
            Math.round(p.damage * falloff * (isBlameDunk ? 1.2 : 1))
          );
          if (isBlameDunk && !dunkTriggered) {
            dunkTriggered = true;
            this.triggerSynergyFx(e.x, e.y, 'float.synDunk', '#fb923c');
          }
          this.damageEnemy(e, splashDmg, p.damageType, 0, p.sourceTowerId, Boolean(p.crit));
          if (!this.enemies.includes(e)) continue;
          if (p.stunDuration) {
            if (!e.isBoss) {
              e.stunTimer = Math.max(e.stunTimer, p.stunDuration);
            } else {
              e.slowTimer = Math.max(e.slowTimer, 0.55);
              e.slowFactor = Math.max(e.slowFactor, 0.35);
            }
          }
          if (p.pushback) {
            const kb = e.isBoss ? 10 : p.pushback;
            e.dist = Math.max(0, e.dist - kb);
            const pos = sampleStagePathAt(this.stageId, e.lane, e.dist, e.laneOffset);
            e.x = pos.x;
            e.y = pos.y;
          }
        }
      }

      if (p.crit) {
        this.addFloatText(p.targetX, p.targetY - 34, t(this.lang, 'float.crit', { dmg: p.damage }), '#fde047', 1.18);
        this.spawnBurst(p.targetX, p.targetY - 12, '#fde047', 8, 85);
      }

      if (p.hitsVip) {
        this.checkVipSplash(p.targetX, p.targetY, p.splashRadius);
      }
      return;
    }

    // Single target impact (retarget nearby enemy if original died in flight for Star Funnel/magic)
    let tgt = this.enemies.find((e) => e.id === p.targetEnemyId);
    if (!tgt && p.kind === 'magic') {
      let bestD = 65;
      for (const cand of this.enemies) {
        if (cand.camouflaged) continue;
        const d = Math.hypot(cand.x - p.targetX, cand.y - p.targetY);
        if (d < bestD) {
          bestD = d;
          tgt = cand;
        }
      }
    }
    if (!tgt) return;

    const armorPierce = p.kind === 'sniper' ? 0.35 : 0;
    let finalDmg = p.damage;

    // Tower Synergy 1: Viral Pile-On (Archer vs slowed / spotlighted / soaked enemy -> +25% damage!)
    if (
      (p.kind === 'arrow' || p.kind === 'sniper') &&
      (tgt.slowTimer > 0 || (tgt.spotlightDebuffTimer ?? 0) > 0 || (tgt.soakedTimer ?? 0) > 0)
    ) {
      finalDmg = Math.max(1, Math.round(finalDmg * 1.25));
      this.triggerSynergyFx(tgt.x, tgt.y, 'float.synViral', '#fbbf24');
    }

    // Tower Synergy 3: Super Conduct (Mage vs soaked enemy or within 80px of a LeakPuddle -> chain +1 enemy in 125px for 60% damage!)
    const tgtX = tgt.x;
    const tgtY = tgt.y;
    const tgtId = tgt.id;
    const isWhaleProj = this.whaleHeroProjs.has(p);
    const tgtAliveBefore = this.enemies.includes(tgt);
    const triggerSuperConduct =
      p.kind === 'magic' &&
      p.sourceTowerId !== undefined &&
      ((tgt.soakedTimer ?? 0) > 0 ||
        this.leakPuddles.some((lp) => Math.hypot(tgtX - lp.x, tgtY - lp.y) <= 80));

    this.damageEnemy(tgt, finalDmg, p.damageType, armorPierce, p.sourceTowerId, Boolean(p.crit));
    if (isWhaleProj && tgtAliveBefore && !this.enemies.includes(tgt)) {
      this.addEarnedGold(6);
      this.spawnFlyingCoins(tgtX, tgtY - 18, 6, 2);
      this.addFloatText(tgtX, tgtY - 38, t(this.lang, 'float.whaleKickback'), '#fde047', 1.02);
      sfx.coin();
      this.callbacks.onHudDirty();
    }
    if (p.crit) {
      this.addFloatText(tgtX, tgtY - 34, t(this.lang, 'float.crit', { dmg: finalDmg }), '#fde047', 1.15);
      this.spawnBurst(tgtX, tgtY - 14, '#fde047', 7, 75);
    }

    if (triggerSuperConduct) {
      let extra: Enemy | null = null;
      let bestDist = 125;
      for (const cand of this.enemies) {
        if (cand.id === tgtId || cand.hp <= 0 || cand.camouflaged) continue;
        const d = Math.hypot(cand.x - tgtX, cand.y - tgtY);
        if (d <= bestDist) {
          bestDist = d;
          extra = cand;
        }
      }
      if (extra) {
        this.lightningArcs.push({
          points: [
            { x: tgtX, y: tgtY - 14 },
            { x: extra.x, y: extra.y - 14 },
          ],
          life: 0.28,
          maxLife: 0.28,
          color: '#38bdf8',
        });
        this.spawnBurst(extra.x, extra.y - 14, '#38bdf8', 5, 65);
        this.damageEnemy(
          extra,
          Math.max(1, Math.round(p.damage * 0.6)),
          'magic',
          0,
          p.sourceTowerId
        );
        this.triggerSynergyFx(extra.x, extra.y, 'float.synConduct', '#38bdf8');
      }
    }

    if (this.enemies.includes(tgt)) {
      if (p.slowAmount && p.slowDuration) {
        tgt.slowTimer = Math.max(tgt.slowTimer, p.slowDuration);
        tgt.slowFactor = Math.max(tgt.slowFactor, p.slowAmount);
      }
      if (p.stunDuration) {
        if (!tgt.isBoss) {
          tgt.stunTimer = Math.max(tgt.stunTimer, p.stunDuration);
        } else {
          tgt.slowTimer = Math.max(tgt.slowTimer, 1.3);
          tgt.slowFactor = Math.max(tgt.slowFactor, 0.45);
        }
      }
    }
    if (p.siphonGold) {
      this.addEarnedGold(p.siphonGold);
      this.recordTowerGold(p.sourceTowerId, p.siphonGold);
      this.spawnFlyingCoins(tgtX, tgtY - 18, p.siphonGold, 1);
      this.addFloatText(tgtX, tgtY - 30, t(this.lang, 'float.starGold', { g: p.siphonGold }), '#facc15', 1.0);
      sfx.coin();
      this.callbacks.onHudDirty();
    }
    if (p.invoiceChance && Math.random() < p.invoiceChance) {
      this.addEarnedGold(3);
      this.spawnFlyingCoins(tgtX, tgtY - 18, 3, 1);
      this.addFloatText(tgtX, tgtY - 34, t(this.lang, 'float.aiInvoice'), '#22d3ee', 0.96);
      sfx.coin();
      this.callbacks.onHudDirty();
    }
    if (this.aiBotChainProjs.has(p)) {
      // AI Bot Lv.5 Milestone: Plasma Bolts chain to 1 extra nearby enemy (65% dmg, hits air too!)
      let chainTarget: Enemy | null = null;
      let bestChainDist = 145;
      for (const cand of this.enemies) {
        if (cand.id === tgtId || cand.hp <= 0 || cand.camouflaged) continue;
        const d = Math.hypot(cand.x - tgtX, cand.y - tgtY);
        if (d <= bestChainDist) {
          bestChainDist = d;
          chainTarget = cand;
        }
      }
      if (chainTarget) {
        const tgtIsFlying = tgt.isFlying;
        this.lightningArcs.push({
          points: [
            { x: tgtX, y: tgtY - (tgtIsFlying ? 32 : 14) },
            { x: chainTarget.x, y: chainTarget.y - (chainTarget.isFlying ? 32 : 14) },
          ],
          life: 0.24,
          maxLife: 0.24,
          color: '#22d3ee',
        });
        this.spawnBurst(
          chainTarget.x,
          chainTarget.y - (chainTarget.isFlying ? 30 : 14),
          '#38bdf8',
          6,
          70
        );
        this.damageEnemy(chainTarget, Math.max(1, Math.round(p.damage * 0.65)), 'magic');
      }
    }
    if (isWhaleProj && this.hero.heroId === 'vc_whale' && this.hero.level >= 5) {
      // VC Whale Lv.5 Milestone: Money stacks burst in a 55px golden coin AoE splash (60% dmg, hits ground & air, never hurts VIPs!)
      const splashDmg = Math.max(1, Math.round(p.damage * 0.6));
      const burstY = tgtY - (tgt.isFlying ? 28 : 12);
      this.pushParticle({
        x: tgtX,
        y: burstY,
        vx: 0,
        vy: 0,
        size: 55,
        color: '#fde047',
        life: 0.3,
        maxLife: 0.3,
        ring: true,
      });
      this.spawnBurst(tgtX, burstY, '#fde047', 12, 95);
      for (const cand of [...this.enemies]) {
        if (cand.id === tgtId || cand.hp <= 0 || cand.camouflaged) continue;
        if (Math.hypot(cand.x - tgtX, cand.y - tgtY) <= 55 + cand.radius * 0.4) {
          const candAliveBefore = this.enemies.includes(cand);
          const cx = cand.x;
          const cy = cand.y;
          this.damageEnemy(cand, splashDmg, 'physical');
          if (candAliveBefore && !this.enemies.includes(cand)) {
            this.addEarnedGold(6);
            this.spawnFlyingCoins(cx, cy - 18, 6, 2);
            this.addFloatText(cx, cy - 38, t(this.lang, 'float.whaleKickback'), '#fde047', 1.02);
            sfx.coin();
            this.callbacks.onHudDirty();
          }
        }
      }
    }
  }

  private maybePopSlash99(x: number, y: number, isCrit = false): void {
    if (!this.hasPolicy('temu_flash_sale')) return;
    if (this.time - this.lastSlash99At < 2.4) return;
    if (!isCrit && Math.random() >= 0.07) return;
    this.lastSlash99At = this.time;
    this.addFloatText(
      x,
      isCrit ? y - 52 : y - 34,
      t(this.lang, 'float.slash99'),
      '#facc15',
      0.95
    );
  }

  private damageEnemy(
    e: Enemy,
    rawDamage: number,
    type: 'physical' | 'magic' | 'true',
    armorPierce = 0,
    sourceTowerId?: number,
    isCrit = false
  ): boolean {
    const idx = this.enemies.findIndex((x) => x.id === e.id);
    if (idx === -1) return false;

    let dmg = rawDamage;
    if (type === 'physical') {
      const shredded = this.armorShredTimers.has(e.id) ? 0.18 : 0;
      const effectiveArmor = Math.max(0, (e.armor - shredded) * (1 - armorPierce));
      dmg = Math.max(1, Math.round(rawDamage * (1 - effectiveArmor)));
    } else if (type === 'magic') {
      dmg = Math.max(1, Math.round(rawDamage * (1 - e.magicResist)));
    }

    const srcTw =
      sourceTowerId !== undefined ? this.towers.find((t0) => t0.id === sourceTowerId) : undefined;

    if ((e.spotlightDebuffTimer ?? 0) > 0) {
      dmg = Math.max(1, Math.round(dmg * 1.3));
    }
    if ((e.markedTimer ?? 0) > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 + (e.markedBonus ?? 0.15))));
      // 4th Tower Synergy — Viral Echo: beacon-buffed tower hitting marked enemy -> +15% bonus dmg!
      if (srcTw && srcTw.type !== 'beacon' && (srcTw.beaconSpeedMult ?? 1) < 0.999) {
        dmg = Math.max(1, Math.round(dmg * 1.15));
        this.triggerSynergyFx(e.x, e.y, 'float.synEcho', '#e879f9');
      }
    }
    if ((e.glitchedTimer ?? 0) > 0) {
      dmg = Math.max(1, Math.round(dmg * 1.25));
    }
    if ((e.brittleTimer ?? 0) > 0) {
      dmg = Math.max(1, Math.round(dmg * 1.35));
    }
    if (this.hasPolicy('ring_light_filter') && e.slowTimer > 0 && e.slowFactor > 0) {
      dmg = Math.max(1, Math.round(dmg * 1.15));
    }
    if (
      this.hasPolicy('stealth_floodlight') &&
      e.kind === 'stealth' &&
      !e.camouflaged &&
      srcTw &&
      (srcTw.type === 'archer' || srcTw.type === 'mage')
    ) {
      dmg = Math.max(1, Math.round(dmg * 1.2));
    }
    if (srcTw && (e.isFlying || e.isBoss) && this.starUpgrades.anti_air > 0) {
      if (srcTw.type === 'archer' || srcTw.type === 'mage') {
        dmg = Math.max(1, Math.round(dmg * this.getAntiAirDamageMult()));
      }
    }
    if ((e.bossShieldTimer ?? 0) > 0) {
      dmg = Math.max(1, Math.round(dmg * 0.55));
    }

    const prevHp = Math.max(0, e.hp);
    const effectiveDamage = Math.min(prevHp, dmg);
    e.hp -= dmg;
    e.hitFlash = 1;
    const killed = e.hp <= 0;
    this.recordTowerDamage(sourceTowerId, effectiveDamage, killed);
    if (sourceTowerId !== undefined) {
      this.maybePopSlash99(e.x, e.y, isCrit);
    }

    if (killed) {
      if (e.engagedByGuardId !== null) {
        this.releaseGuardFromEnemy(e.engagedByGuardId, e.id);
      }
      if (e.engagedByHero && this.hero.engagedEnemyId === e.id) {
        this.hero.engagedEnemyId = null;
      }
      this.cleanupEnemyTracking(e.id);
      this.enemies.splice(idx, 1);
      const baseReward = e.reward + (this.hasPolicy('star_patch') ? 4 : 0);
      const ironMult = this.ironMode ? IRON_KILL_GOLD_MULT : 1;
      const headlineGoldMult = this.activeHeadline?.id === 'viral_surge' ? 1.35 : 1;
      const dailyDroneGoldMult =
        this.activeDaily?.mutator === 'drone_swarm' && e.kind === 'drone' ? 1.4 : 1;
      const relicGoldMult = this.relicId === 'glass_cannon' ? 1.2 : 1;
      const mutatorGoldMult = this.funMutators.has('double_gold') ? 2 : 1;
      const mutatorDroneGoldMult =
        this.funMutators.has('all_air') && e.kind === 'drone' ? 1.3 : 1;
      const reward = Math.max(
        1,
        Math.round(
          baseReward *
            ironMult *
            headlineGoldMult *
            dailyDroneGoldMult *
            relicGoldMult *
            mutatorGoldMult *
            mutatorDroneGoldMult
        )
      );
      this.addEarnedGold(reward);
      this.stats.enemiesBlocked++;

      // Live Hype Combo Counter (4.2s decay window, 6.7s with Combo Banker; milestones at 10 / 25 / 50 / +25)
      this.comboCount++;
      const hasComboBanker = this.hasPolicy('combo_banker');
      this.comboTimer = hasComboBanker ? 6.7 : 4.2;
      if (this.comboCount > (this.stats.maxCombo ?? 0)) {
        this.stats.maxCombo = this.comboCount;
      }
      if (this.comboCount >= 25) {
        this.unlockAchievement('combo_king');
      }
      let comboBonus = 0;
      let comboTier = 0;
      if (this.comboCount === 10) {
        comboBonus = 15;
        comboTier = 1;
      } else if (this.comboCount === 25) {
        comboBonus = 35;
        comboTier = 2;
      } else if (this.comboCount >= 50 && this.comboCount % 25 === 0) {
        comboBonus = 60;
        comboTier = 3 + Math.floor((this.comboCount - 50) / 25);
      }
      if (comboBonus > 0) {
        if (hasComboBanker) {
          comboBonus *= 2;
        }
        this.addEarnedGold(comboBonus);
        this.pushComedyEffect({
          kind: 'comboMilestone',
          x: e.x,
          y: e.y - 24,
          radius: 76,
          life: 1.0,
          maxLife: 1.0,
        });
        this.spawnFlyingCoins(e.x, e.y - 18, comboBonus, comboTier >= 2 ? 5 : 3);
        this.addFloatText(
          e.x,
          e.y - 46,
          t(this.lang, 'float.comboBonus', { n: this.comboCount, g: comboBonus }),
          comboTier >= 2 ? '#e879f9' : '#fde047',
          1.26
        );
        this.spawnBurst(e.x, e.y - 18, comboTier >= 2 ? '#e879f9' : '#fde047', 16, 120);
        (sfx as unknown as { comboMilestone?: (tier?: number) => void }).comboMilestone?.(comboTier);
      }

      if (e.kind === 'drone' && this.hasPolicy('drone_bounty')) {
        const bounty = this.funMutators.has('double_gold') ? 36 : 18;
        this.addEarnedGold(bounty);
        this.spawnFlyingCoins(e.x, e.y - 26, bounty, 2);
        this.addFloatText(e.x, e.y - 44, `+$${bounty}`, '#38bdf8', 1.08);
        for (const other of this.enemies) {
          if (Math.hypot(other.x - e.x, other.y - e.y) <= 95) {
            other.slowTimer = Math.max(other.slowTimer, 2.2);
            other.slowFactor = Math.max(other.slowFactor, 0.38);
          }
        }
        this.pushParticle({
          x: e.x,
          y: e.y - 12,
          vx: 0,
          vy: 0,
          size: 95,
          color: '#38bdf8',
          life: 0.36,
          maxLife: 0.36,
          ring: true,
        });
      }

      // Scandal Billboard Truck ('tanker') pop-out: bursts open and spills 3 fast Copycat Devs!
      if (e.kind === 'tanker') {
        this.screenShake = Math.max(this.screenShake, 7);
        this.pushComedyEffect({
          kind: 'truckBurst',
          x: e.x,
          y: e.y - 14,
          radius: 86,
          life: 1.0,
          maxLife: 1.0,
        });
        this.spawnBurst(e.x, e.y - 14, '#fb923c', 22, 145);
        (sfx as unknown as { truckCrash?: () => void }).truckCrash?.();
        this.addFloatText(e.x, e.y - 42, t(this.lang, 'float.truckPop'), '#fb923c', 1.22);
        this.stats.trucksDestroyed = (this.stats.trucksDestroyed ?? 0) + 1;
        const career = loadCareerStats();
        const unsavedTrucks = Math.max(
          0,
          (this.stats.trucksDestroyed ?? 0) - this.careerRecordedTrucks
        );
        if (career.trucksDestroyed + unsavedTrucks >= 3) {
          this.unlockAchievement('truck_wrecker');
        }
        const stagePath = this.getStage().sampledPaths[e.lane];
        const maxSpawnDist = Math.max(20, stagePath.totalLength - 18);
        const popOffsets = [
          { d: -12, side: -14 },
          { d: 0, side: 0 },
          { d: 8, side: 14 },
        ];
        for (const po of popOffsets) {
          const runner = this.createEnemyInstance('fork', e.lane);
          runner.dist = Math.max(10, Math.min(maxSpawnDist, e.dist + po.d));
          runner.laneOffset = po.side;
          const rPos = sampleStagePathAt(this.stageId, runner.lane, runner.dist, runner.laneOffset);
          runner.x = rPos.x;
          runner.y = rPos.y;
          this.enemies.push(runner);
          this.spawnBurst(runner.x, runner.y - 10, '#facc15', 6, 70);
        }
      }

      // Hype Beacon Lv.3B (Venture Vault): +$4 dividend whenever an enemy dies inside its radius!
      let vaultTriggered = false;
      for (const b of this.towers) {
        if (
          b.type === 'beacon' &&
          b.level === 3 &&
          b.branch === 'b' &&
          (b.jamTimer ?? 0) <= 0 &&
          (b.frozenTimer ?? 0) <= 0 &&
          Math.hypot(e.x - b.x, e.y - b.y) <= this.getEffectiveTowerRange(b)
        ) {
          this.addEarnedGold(4);
          this.recordTowerGold(b.id, 4);
          this.stats.beaconGoldEarned = (this.stats.beaconGoldEarned ?? 0) + 4;
          this.spawnFlyingCoins(b.x, b.y - 26, 4, 1);
          this.addFloatText(b.x, b.y - 38, '+$4', '#fde047', 0.9);
          vaultTriggered = true;
        }
      }
      if (vaultTriggered) {
        this.checkHypeTycoonAchievement();
      }
      if (Math.hypot(this.hero.x - e.x, this.hero.y - e.y) <= 135) {
        this.grantHeroXp(e.isBoss ? 120 : 16);
      }
      const coinCount = e.isBoss ? 8 : e.kind === 'auditor' || e.kind === 'veteran' ? 2 : 1;
      this.spawnFlyingCoins(e.x, e.y - 14, reward, coinCount);
      this.addFloatText(e.x, e.y - 24, `+$${reward}`, '#fde047', e.isBoss ? 1.4 : 0.92);
      this.spawnBurst(e.x, e.y - 12, e.isBoss ? '#60a5fa' : '#f8fafc', e.isBoss ? 34 : 10, e.isBoss ? 160 : 75);
      sfx.coin();
      if (
        e.isBoss ||
        e.kind === 'blogger' ||
        e.kind === 'sniffer' ||
        e.kind === 'gdpr'
      ) {
        this.unlockAchievement('gdpr_slayer');
      }
      this.callbacks.onHudDirty();
      return true;
    }

    // MIT Fork Runner: brief speed burst when first dropping below 50% HP!
    if (e.kind === 'fork' && e.hp <= e.maxHp * 0.5 && !this.forkBoostTriggered.has(e.id)) {
      this.forkBoostTriggered.add(e.id);
      this.forkBoostTimers.set(e.id, 2.2);
      e.bubbleText = t(this.lang, 'bubble.forkBurst');
      e.bubbleTimer = 2.1;
      this.addFloatText(e.x, e.y - 26, t(this.lang, 'float.forked'), '#38bdf8', 0.96);
      this.spawnBurst(e.x, e.y - 10, '#38bdf8', 8, 80);
    }

    // EU GDPR Boss: at 50% HP triggers dramatic enforcement wave summoning 2 Armored Auditors!
    if (e.isBoss && e.hp <= e.maxHp * 0.5 && !this.bossPhaseTriggered.has(e.id)) {
      this.bossPhaseTriggered.add(e.id);
      this.triggerBossEnforcement(e);
    }
    return true;
  }

  private triggerBossEnforcement(boss: Enemy): void {
    this.screenShake = Math.max(this.screenShake, 12);
    sfx.alarmSiren();

    const accentColor =
      boss.kind === 'blogger'
        ? '#f59e0b'
        : boss.kind === 'sniffer'
          ? '#22d3ee'
          : boss.kind === 'streamer'
            ? '#ec4899'
            : boss.kind === 'judge'
              ? '#facc15'
              : boss.kind === 'shark'
                ? '#ef4444'
                : boss.kind === 'orbital'
                  ? '#38bdf8'
                  : boss.kind === 'algo'
                    ? '#e879f9'
                    : boss.kind === 'dealer'
                      ? '#f59e0b'
                      : boss.kind === 'titan'
                        ? '#38bdf8'
                        : boss.kind === 'taxman'
                          ? '#67e8f9'
                          : boss.kind === 'omega'
                            ? '#f59e0b'
                            : '#60a5fa';
    this.spawnBurst(boss.x, boss.y - 16, accentColor, 26, 155);
    this.spawnBurst(boss.x, boss.y - 16, '#fde047', 16, 120);
    this.pushParticle({
      x: boss.x,
      y: boss.y - 12,
      vx: 0,
      vy: 0,
      size: 130,
      color: accentColor,
      life: 0.52,
      maxLife: 0.52,
      ring: true,
    });
    this.pushParticle({
      x: boss.x,
      y: boss.y - 12,
      vx: 0,
      vy: 0,
      size: 92,
      color: '#fde047',
      life: 0.42,
      maxLife: 0.42,
      ring: true,
    });

    const escortsToSpawn: Array<{ kind: EnemyKind; bubbleKey: string; back: number; side: number }> = [];

    if (boss.kind === 'blogger') {
      this.pushComedyEffect({
        kind: 'receiptPulse',
        x: boss.x,
        y: boss.y - 12,
        radius: 155,
        life: 0.78,
        maxLife: 0.78,
      });
      boss.bubbleText = t(this.lang, 'bubble.bloggerPhase2');
      boss.bubbleTimer = 3.2;
      this.addFloatText(
        boss.x,
        boss.y - 50,
        t(this.lang, 'float.bloggerEnforce'),
        '#f59e0b',
        1.32
      );
      this.callbacks.onToast(t(this.lang, 'toast.bloggerReinforce'), 'warn');
      escortsToSpawn.push(
        { kind: 'fork', bubbleKey: 'bubble.forkBurst', back: 36, side: -14 },
        { kind: 'fork', bubbleKey: 'bubble.forkBurst', back: 62, side: 14 }
      );
    } else if (boss.kind === 'sniffer') {
      boss.bubbleText = t(this.lang, 'bubble.snifferPhase2');
      boss.bubbleTimer = 3.2;
      this.addFloatText(
        boss.x,
        boss.y - 50,
        t(this.lang, 'float.snifferEnforce'),
        '#22d3ee',
        1.32
      );
      this.callbacks.onToast(t(this.lang, 'toast.snifferReinforce'), 'warn');
      escortsToSpawn.push(
        { kind: 'auditor', bubbleKey: 'bubble.auditorLeak', back: 36, side: -14 },
        { kind: 'auditor', bubbleKey: 'bubble.auditorLeak', back: 62, side: 14 }
      );
    } else if (boss.kind === 'streamer') {
      boss.bubbleText = t(this.lang, 'bubble.streamerPhase2');
      boss.bubbleTimer = 3.2;
      this.pushComedyEffect({
        kind: 'cameraFlash',
        x: boss.x,
        y: boss.y - 16,
        radius: 140,
        life: 0.55,
        maxLife: 0.55,
      });
      this.addFloatText(
        boss.x,
        boss.y - 50,
        t(this.lang, 'float.streamerPhase2'),
        '#ec4899',
        1.32
      );
      this.callbacks.onToast(t(this.lang, 'float.streamerPhase2'), 'warn');
      this.addLeakAlarm(10 * (this.hasPolicy('nda_blanket') ? 0.5 : 1));
      for (const ally of this.enemies) {
        if (ally.id !== boss.id && Math.hypot(ally.x - boss.x, ally.y - boss.y) <= 200) {
          this.bossRallyTimers.set(ally.id, 3.5);
          ally.hasteTimer = Math.max(ally.hasteTimer ?? 0, 3.5);
        }
      }
      escortsToSpawn.push(
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 30, side: -16 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 50, side: 16 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 72, side: 0 }
      );
    } else if (boss.kind === 'judge') {
      (sfx as unknown as { gavelSlam?: () => void }).gavelSlam?.();
      this.pushComedyEffect({
        kind: 'gavelWave',
        x: boss.x,
        y: boss.y - 14,
        radius: 210,
        life: 0.95,
        maxLife: 0.95,
      });
      boss.bubbleText = t(this.lang, 'bubble.judgePhase2');
      boss.bubbleTimer = 3.4;
      boss.bossShieldTimer = 4.2;
      this.addFloatText(
        boss.x,
        boss.y - 50,
        t(this.lang, 'float.judgePhase2'),
        '#facc15',
        1.35
      );
      this.callbacks.onToast(t(this.lang, 'float.judgePhase2'), 'warn');
      escortsToSpawn.push(
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 34, side: -16 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 54, side: 16 },
        { kind: 'auditor', bubbleKey: 'bubble.auditEscort', back: 74, side: -14 },
        { kind: 'auditor', bubbleKey: 'bubble.auditEscort', back: 94, side: 14 }
      );
    } else if (boss.kind === 'shark') {
      const castle = this.getStage().castlePos;
      (sfx as unknown as { shortCrash?: () => void }).shortCrash?.();
      this.pushComedyEffect({
        kind: 'shortLaser',
        x: boss.x,
        y: boss.y - 26,
        toX: castle.x - 18,
        toY: castle.y - 34,
        life: 0.95,
        maxLife: 0.95,
      });
      boss.bossShieldTimer = 3.5;
      boss.bubbleText = t(this.lang, 'bubble.sharkPhase2');
      boss.bubbleTimer = 3.4;
      this.addLeakAlarm(10);
      this.addFloatText(
        boss.x,
        boss.y - 52,
        t(this.lang, 'float.sharkPhase2'),
        '#ef4444',
        1.38
      );
      this.callbacks.onToast(t(this.lang, 'float.sharkPhase2'), 'warn');
      escortsToSpawn.push(
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 30, side: -16 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 52, side: 16 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 68, side: -14 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 84, side: 14 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 100, side: 0 }
      );
    } else if (boss.kind === 'orbital') {
      (sfx as unknown as { orbitalFreeze?: () => void }).orbitalFreeze?.();
      this.pushComedyEffect({
        kind: 'orbitalFreeze',
        x: boss.x,
        y: boss.y - 24,
        toX: boss.x,
        toY: boss.y - 24,
        radius: 170,
        life: 0.95,
        maxLife: 0.95,
      });
      boss.bossShieldTimer = 4.0;
      boss.bubbleText = t(this.lang, 'bubble.orbitalPhase2');
      boss.bubbleTimer = 3.4;
      this.addLeakAlarm(10);
      this.addFloatText(
        boss.x,
        boss.y - 54,
        t(this.lang, 'float.orbitalPhase2'),
        '#38bdf8',
        1.38
      );
      this.callbacks.onToast(t(this.lang, 'float.orbitalPhase2'), 'warn');
      escortsToSpawn.push(
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 28, side: -16 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 48, side: 16 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 68, side: -14 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 88, side: 14 }
      );
    } else if (boss.kind === 'algo') {
      (sfx as unknown as { algoScramble?: () => void }).algoScramble?.();
      this.pushComedyEffect({
        kind: 'algoScramble',
        x: boss.x,
        y: boss.y - 24,
        radius: 185,
        life: 1.0,
        maxLife: 1.0,
      });
      this.pushComedyEffect({
        kind: 'portalWarp',
        x: boss.x,
        y: boss.y - 20,
        radius: 95,
        life: 0.9,
        maxLife: 0.9,
      });
      boss.bossShieldTimer = 4.5;
      boss.bubbleText = t(this.lang, 'bubble.algoPhase2');
      boss.bubbleTimer = 3.6;
      this.addLeakAlarm(12);
      this.addFloatText(
        boss.x,
        boss.y - 54,
        t(this.lang, 'float.algoPhase2'),
        '#e879f9',
        1.4
      );
      this.callbacks.onToast(t(this.lang, 'toast.bossIncomingAlgo'), 'warn');
      escortsToSpawn.push(
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 24, side: -16 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 44, side: 16 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 64, side: -14 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 84, side: 14 },
        { kind: 'auditor', bubbleKey: 'bubble.auditEscort', back: 104, side: 0 }
      );
    } else if (boss.kind === 'dealer') {
      (sfx as unknown as { dealerDice?: () => void }).dealerDice?.();
      this.pushComedyEffect({
        kind: 'dealerDice',
        x: boss.x,
        y: boss.y - 24,
        radius: 175,
        life: 0.95,
        maxLife: 0.95,
      });
      boss.bossShieldTimer = 4.0;
      boss.bubbleText = t(this.lang, 'bubble.dealerPhase2');
      boss.bubbleTimer = 3.5;
      this.addLeakAlarm(10);
      this.addFloatText(
        boss.x,
        boss.y - 54,
        t(this.lang, 'float.dealerPhase2'),
        '#facc15',
        1.38
      );
      this.callbacks.onToast(t(this.lang, 'toast.bossIncomingDealer'), 'warn');
      escortsToSpawn.push(
        { kind: 'tanker', bubbleKey: 'bubble.auditEscort', back: 36, side: 0 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 62, side: -16 },
        { kind: 'troll', bubbleKey: 'bubble.trollClip', back: 82, side: 16 }
      );
    } else if (boss.kind === 'titan') {
      (sfx as unknown as { zeusThunder?: () => void }).zeusThunder?.();
      this.pushComedyEffect({
        kind: 'zeusBolt',
        x: boss.x,
        y: boss.y - 20,
        radius: 195,
        life: 1.0,
        maxLife: 1.0,
      });
      boss.bossShieldTimer = 4.5;
      boss.bubbleText = t(this.lang, 'bubble.titanPhase2');
      boss.bubbleTimer = 3.6;
      this.addLeakAlarm(12);
      this.addFloatText(
        boss.x,
        boss.y - 54,
        t(this.lang, 'float.titanPhase2'),
        '#fde047',
        1.42
      );
      this.callbacks.onToast(t(this.lang, 'toast.bossIncomingTitan'), 'warn');
      escortsToSpawn.push(
        { kind: 'tanker', bubbleKey: 'bubble.auditEscort', back: 34, side: 0 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 52, side: -16 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 72, side: 16 },
        { kind: 'stealth', bubbleKey: 'bubble.auditorLeak', back: 92, side: 0 }
      );
    } else if (boss.kind === 'taxman') {
      const castle = this.getStage().castlePos;
      (sfx as unknown as { taxZap?: () => void }).taxZap?.();
      this.pushComedyEffect({
        kind: 'taxBeam',
        x: boss.x,
        y: boss.y - 26,
        toX: castle.x - 18,
        toY: castle.y - 34,
        radius: 185,
        life: 1.0,
        maxLife: 1.0,
      });
      boss.bossShieldTimer = 4.2;
      boss.bubbleText = t(this.lang, 'bubble.taxmanPhase2');
      boss.bubbleTimer = 3.6;
      this.addLeakAlarm(10);
      this.addFloatText(
        boss.x,
        boss.y - 54,
        t(this.lang, 'float.taxmanPhase2'),
        '#67e8f9',
        1.4
      );
      this.callbacks.onToast(t(this.lang, 'toast.bossIncomingTaxman'), 'warn');
      escortsToSpawn.push(
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 28, side: -16 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 48, side: 16 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 64, side: -14 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 82, side: 14 },
        { kind: 'stealth', bubbleKey: 'bubble.auditorLeak', back: 100, side: 0 }
      );
    } else if (boss.kind === 'omega') {
      (sfx as unknown as { vortexCollapse?: () => void }).vortexCollapse?.();
      this.pushComedyEffect({
        kind: 'vortexPull',
        x: boss.x,
        y: boss.y - 20,
        radius: 210,
        life: 1.15,
        maxLife: 1.15,
      });
      boss.bossShieldTimer = 5.0;
      boss.bubbleText = t(this.lang, 'bubble.omegaPhase2');
      boss.bubbleTimer = 3.8;
      this.addLeakAlarm(14);
      this.addFloatText(
        boss.x,
        boss.y - 56,
        t(this.lang, 'float.omegaPhase2'),
        '#fde047',
        1.44
      );
      this.callbacks.onToast(t(this.lang, 'toast.bossIncomingOmega'), 'warn');
      escortsToSpawn.push(
        { kind: 'tanker', bubbleKey: 'bubble.auditEscort', back: 30, side: 0 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 48, side: -16 },
        { kind: 'drone', bubbleKey: 'float.droneFlash', back: 68, side: 16 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 86, side: -14 },
        { kind: 'lawyer', bubbleKey: 'bubble.lawyerHeal', back: 104, side: 14 }
      );
    } else {
      boss.bubbleText = t(this.lang, 'bubble.gdprPhase2');
      boss.bubbleTimer = 3.2;
      this.addFloatText(
        boss.x,
        boss.y - 50,
        t(this.lang, 'float.gdprEnforce'),
        '#60a5fa',
        1.32
      );
      this.callbacks.onToast(t(this.lang, 'toast.gdprReinforce'), 'warn');
      escortsToSpawn.push(
        { kind: 'auditor', bubbleKey: 'bubble.auditEscort', back: 36, side: -14 },
        { kind: 'auditor', bubbleKey: 'bubble.auditEscort', back: 62, side: 14 }
      );
    }

    for (const spec of escortsToSpawn) {
      const escort = this.spawnEnemy(spec.kind, boss.lane);
      escort.dist = Math.max(10, boss.dist - spec.back);
      escort.laneOffset = spec.side;
      const pos = sampleStagePathAt(this.stageId, escort.lane, escort.dist, escort.laneOffset);
      escort.x = pos.x;
      escort.y = pos.y;
      escort.enraged = true;
      escort.bubbleText = t(this.lang, spec.bubbleKey);
      escort.bubbleTimer = 2.4;
      this.spawnBurst(escort.x, escort.y - 10, accentColor, 10, 85);
      if (boss.kind === 'algo') {
        this.pushComedyEffect({
          kind: 'portalWarp',
          x: escort.x,
          y: escort.y - (escort.isFlying ? 24 : 12),
          radius: 42,
          life: 0.8,
          maxLife: 0.8,
        });
      }
    }
  }

  private releaseEnemyFromGuard(enemyId: number, guardId: number): void {
    const e = this.enemies.find((x) => x.id === enemyId);
    if (e && e.engagedByGuardId === guardId) e.engagedByGuardId = null;
  }

  private releaseGuardFromEnemy(guardId: number, enemyId: number): void {
    const g = this.guards.find((x) => x.id === guardId);
    if (g && g.engagedEnemyId === enemyId) g.engagedEnemyId = null;
  }

  private updateEffects(dt: number): void {
    this.lightningArcs = this.lightningArcs.filter((a) => {
      a.life -= dt;
      return a.life > 0;
    });
    this.suctionBeams = this.suctionBeams.filter((b) => {
      b.life -= dt;
      return b.life > 0;
    });
    this.particles = this.particles.filter((p) => {
      p.life -= dt;
      if (!p.ring) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.gravity) p.vy += p.gravity * dt;
      }
      return p.life > 0;
    });
    this.floatingTexts = this.floatingTexts.filter((f) => {
      f.life -= dt;
      f.y += f.vy * dt;
      return f.life > 0;
    });
    if (this.comedyEffects.length > 0) {
      const nextFx: ComedyEffect[] = [];
      for (const fx of this.comedyEffects) {
        fx.life -= dt;
        if (fx.life <= 0) continue;
        if (fx.kind === 'bill' || fx.kind === 'paper') {
          if (fx.vx !== undefined) {
            fx.x += fx.vx * dt;
            fx.vx *= Math.max(0, 1 - dt * 1.4);
          }
          if (fx.vy !== undefined) {
            fx.y += fx.vy * dt;
            fx.vy += (fx.kind === 'bill' ? 115 : 95) * dt;
          }
          if (fx.rot !== undefined && fx.vrot !== undefined) {
            fx.rot += fx.vrot * dt;
          }
        }
        nextFx.push(fx);
      }
      this.comedyEffects = nextFx;
    }
    if (this.flyingCoins.length > 0) {
      const nextCoins: FlyingCoin[] = [];
      for (const c of this.flyingCoins) {
        c.progress += dt / c.duration;
        if (c.progress >= 1) continue;
        const tNorm = Math.max(0, Math.min(1, c.progress));
        const ease = 1 - Math.pow(1 - tNorm, 2.2);
        const arcLift = Math.sin(tNorm * Math.PI) * 58;
        c.x = c.startX + (c.targetX - c.startX) * ease;
        c.y = c.startY + (c.targetY - c.startY) * ease - arcLift;
        nextCoins.push(c);
      }
      this.flyingCoins = nextCoins;
    }
  }

  private checkWaveCompletion(dt: number): void {
    if (this.gameOver) return;

    if (!this.waveActive) {
      if (
        this.autoWave &&
        this.waveIndex > 0 &&
        !this.paused &&
        this.pendingPolicies === null &&
        (!this.victoryShown || this.endlessMode) &&
        this.canCallNextWave()
      ) {
        if (this.autoWaveDelay <= 0) {
          this.autoWaveDelay = 1.4;
        }
        this.autoWaveDelay -= dt;
        if (this.autoWaveDelay <= 0) {
          this.autoWaveDelay = 0;
          this.callNextWave();
          return;
        }
      } else {
        this.autoWaveDelay = 0;
      }
      if (this.betweenWaveTimer > 0 && this.waveIndex > 0 && (!this.victoryShown || this.endlessMode)) {
        this.betweenWaveTimer -= dt;
        if (this.betweenWaveTimer <= 0 && this.canCallNextWave()) {
          this.callNextWave();
        }
      }
      return;
    }

    const anyTrapped = this.fakeRugs.some((r) => r.trapped.length > 0);
    if (this.spawnQueue.length === 0 && this.enemies.length === 0 && this.vips.length === 0 && !anyTrapped) {
      this.waveActive = false;
      const totalCampaignWaves = this.getTotalCampaignWaves();
      if (!this.bossRushMode) {
        saveStageBestRecord(this.stageId, this.waveIndex, this.getStars());
      }
      if (this.hasPolicy('shell_company')) {
        const shellGold = this.funMutators.has('double_gold') ? 36 : 18;
        this.addEarnedGold(shellGold);
        this.leakAlarm = Math.max(0, this.leakAlarm - 4);
        const castle = this.getStage().castlePos;
        this.spawnFlyingCoins(castle.x - 36, castle.y - 36, shellGold, 2);
        this.addFloatText(castle.x - 36, castle.y - 56, `+$${shellGold}`, '#fde047', 1.12);
      }
      if (this.relicId === 'golden_parachute' && this.waveDamageTaken === 0) {
        const perfectGold = this.funMutators.has('double_gold') ? 56 : 28;
        this.addEarnedGold(perfectGold);
        this.leakAlarm = Math.max(0, this.leakAlarm - 6);
        const castle = this.getStage().castlePos;
        this.spawnFlyingCoins(castle.x - 42, castle.y - 44, perfectGold, 3);
        this.addFloatText(
          castle.x - 42,
          castle.y - 72,
          t(this.lang, 'float.perfectWave'),
          '#fde047',
          1.2
        );
        this.spawnBurst(castle.x - 32, castle.y - 24, '#fde047', 12, 95);
        sfx.coin();
      }

      // Hype Beacon wave-end dividend ($12 Lv1, $20 Lv2/Lv3A, $42 Lv3B * mastery * overclock)
      let beaconPaidAny = false;
      const beaconMastery = this.getBeaconMasteryMult();
      const waveCashMult = this.funMutators.has('double_gold') ? 2 : 1;
      for (const tw of this.towers) {
        if (tw.type === 'beacon') {
          const baseCash = tw.level === 1 ? 12 : tw.level === 3 && tw.branch === 'b' ? 42 : 20;
          const payout = Math.round(
            baseCash * beaconMastery * (tw.overclocked ? 1.5 : 1) * waveCashMult
          );
          this.addEarnedGold(payout);
          this.recordTowerGold(tw.id, payout);
          this.stats.beaconGoldEarned = (this.stats.beaconGoldEarned ?? 0) + payout;
          this.spawnFlyingCoins(tw.x, tw.y - 28, payout, payout >= 40 ? 4 : 2);
          this.addFloatText(
            tw.x,
            tw.y - 46,
            t(this.lang, 'float.beaconIncome', { g: payout }),
            '#fde047',
            1.12
          );
          beaconPaidAny = true;
        }
      }
      if (beaconPaidAny) {
        sfx.coin();
        this.checkHypeTycoonAchievement();
      }

      if (!this.endlessMode && this.waveIndex >= totalCampaignWaves) {
        this.victoryShown = true;
        saveHeroWin(this.heroId);
        if (!this.isSandboxRun()) {
          if (this.ironMode) {
            saveStageIronCleared(this.stageId);
            this.unlockAchievement('iron_mogul');
          }
          if (this.bossRushMode) {
            saveStageBossRushCleared(this.stageId);
            this.unlockAchievement('boss_rush_king');
          }
          if (this.activeDaily) {
            markTodayDailyCleared();
            this.unlockAchievement('daily_streak');
          }
        }
        if (this.stats.vipsScared === 0) {
          this.unlockAchievement('zero_vip_harm');
        }
        if (this.isTrueMitSaint()) {
          this.unlockAchievement('true_mit_saint');
        }
        if (this.stageId === 'bridge') {
          this.unlockAchievement('canyon_master');
        }
        if (this.stageId === 'studio') {
          this.unlockAchievement('studio_star');
        }
        if (this.stageId === 'court') {
          this.unlockAchievement('court_acquitted');
        }
        if (this.stageId === 'yacht') {
          this.unlockAchievement('yacht_ipo');
        }
        if (this.stageId === 'moon') {
          this.unlockAchievement('moon_liftoff');
        }
        if (this.stageId === 'meta') {
          this.unlockAchievement('meta_ascended');
        }
        if (this.stageId === 'casino') {
          this.unlockAchievement('vegas_highroller');
        }
        if (this.stageId === 'olympus') {
          this.unlockAchievement('olympus_god');
        }
        if (this.stageId === 'arctic') {
          this.unlockAchievement('arctic_vault');
        }
        if (this.stageId === 'blackhole') {
          this.unlockAchievement('singularity_lord');
        }
        if (
          ENDGAME_PERFECT_STAGES.has(this.stageId) &&
          this.lives >= this.maxLives &&
          this.totalDamageTaken === 0
        ) {
          this.unlockAchievement('perfect_wave_streak');
        }
        if (this.heroId === 'vc_whale') {
          this.unlockAchievement('whale_tycoon');
        }
        if (loadHeroWins().length >= 3) {
          this.unlockAchievement('hero_trio');
        }
        this.checkPolicyMogulAchievement();
        this.checkTrilogyLordAchievement();
        this.checkStarCollectorAchievement();
        this.stats.mvpTower = this.getMvpTower();
        this.recordCareerOutcome('victory');
        const extWinSfx = sfx as unknown as {
          playEndingJingle?: (kind: 'saint' | 'spin' | 'unhinged' | 'defeat') => void;
        };
        if (extWinSfx.playEndingJingle) extWinSfx.playEndingJingle(this.getVictoryEnding());
        else sfx.victory();
        this.syncBgmIntensity();
        this.callbacks.onGameEnd('victory');
      } else {
        if (this.endlessMode && this.waveIndex > totalCampaignWaves) {
          const career = loadCareerStats();
          if (this.waveIndex > career.maxEndlessWave) {
            career.maxEndlessWave = this.waveIndex;
            career.bestEndlessWave = this.waveIndex;
            saveCareerStats(career);
          }
        }
        this.betweenWaveTimer = 11;
        this.syncBgmIntensity();
        this.callbacks.onToast(t(this.lang, 'hud.waveComplete', { n: this.waveIndex }), 'good');
        const milestone = this.getPendingDraftMilestone(this.waveIndex);
        if (milestone !== null) {
          this.draftedWaves.add(milestone);
          this.triggerPolicyDraft();
        } else if (this.autoWave && this.canCallNextWave()) {
          this.autoWaveDelay = 1.4;
        }
      }
      this.callbacks.onHudDirty();
    }
  }

  private triggerDefeat(): void {
    if (this.gameOver) return;
    this.gameOver = true;
    if (!this.bossRushMode) {
      saveStageBestRecord(this.stageId, Math.max(1, this.waveIndex), 0);
    }
    this.stats.mvpTower = this.getMvpTower();
    const kind: 'defeat' | 'endless_over' = this.endlessMode ? 'endless_over' : 'defeat';
    this.recordCareerOutcome(kind);
    const extLoseSfx = sfx as unknown as {
      playEndingJingle?: (k: 'saint' | 'spin' | 'unhinged' | 'defeat') => void;
    };
    if (extLoseSfx.playEndingJingle) extLoseSfx.playEndingJingle('defeat');
    else sfx.defeat();
    this.syncBgmIntensity();
    this.callbacks.onGameEnd(kind);
  }

  private pushParticle(p: Particle): void {
    this.particles.push(p);
    if (this.particles.length > MAX_PARTICLES) {
      this.particles.splice(0, this.particles.length - MAX_PARTICLES);
    }
  }

  private pushComedyEffect(fx: ComedyEffect): void {
    this.comedyEffects.push(fx);
    if (this.comedyEffects.length > MAX_COMEDY_EFFECTS) {
      this.comedyEffects.splice(0, this.comedyEffects.length - MAX_COMEDY_EFFECTS);
    }
  }

  public spawnBurst(x: number, y: number, color: string, count: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.75);
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 24,
        size: 3 + Math.random() * 4,
        color,
        life: 0.35 + Math.random() * 0.3,
        maxLife: 0.65,
        gravity: 210,
      });
    }
    if (this.particles.length > MAX_PARTICLES) {
      this.particles.splice(0, this.particles.length - MAX_PARTICLES);
    }
  }

  public addFloatText(x: number, y: number, text: string, color: string, scale = 1): void {
    this.floatingTexts.push({
      x,
      y,
      vy: -34,
      text,
      color,
      life: 1.15,
      maxLife: 1.15,
      scale,
    });
    if (this.floatingTexts.length > MAX_FLOATING_TEXTS) {
      this.floatingTexts.splice(0, this.floatingTexts.length - MAX_FLOATING_TEXTS);
    }
  }
}
