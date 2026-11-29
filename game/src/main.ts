import { assets } from './assets';
import { sfx } from './audio';
import {
  ACHIEVEMENTS,
  BOSS_RUSH_START_GOLD,
  closestPointOnStageRoads,
  DIFFICULTY_CONFIG,
  ENEMY_ARCHETYPES,
  FUN_MUTATORS,
  getStageConfig,
  getTodayDailyChallenge,
  getTowerStat,
  HERO_CONFIGS,
  HERO_ORDER,
  IRON_START_GOLD_BONUS,
  LOGICAL_H,
  LOGICAL_W,
  POLICY_POOL,
  RELICS,
  RELIC_STORAGE_KEY,
  STAGE_ORDER,
  STAR_UPGRADES,
  TOWER_STATS,
  VIP_ESCORT_PAYOUT,
  VIP_PAYOUT,
} from './config';
import {
  buyStarUpgrade,
  exportSaveCode,
  GameEngine,
  getApexStars,
  getAvailableStars,
  getSpentStars,
  getTotalEarnedStars,
  importSaveCode,
  isTodayDailyCleared,
  loadCareerStats,
  loadDailyState,
  loadStageBestRecord,
  loadStageBossRushCleared,
  loadStageIronCleared,
  loadStarUpgrades,
  resetAllLocalProgress,
  resetStarUpgrades,
} from './engine';
import {
  getHeroBubbles,
  getLangMeta,
  getTowerDesc,
  getTowerTag,
  getTowerTitle,
  LANGUAGES,
  loadLocale,
  normalizeLang,
  t,
} from './i18n';
import { iconSvg, isIconName, type IconName } from './icons';
import { exportSharePosterPng, type SharePosterData } from './poster';
import { GameRenderer, type RenderUIState } from './renderer';
import type {
  AchievementDef,
  AchievementId,
  ActiveHeadline,
  CareerStats,
  DailyChallengeConfig,
  Difficulty,
  EndingId,
  Enemy,
  EnemyKind,
  FunMutatorId,
  HeroId,
  Lang,
  PolicyChoice,
  PolicyId,
  RelicDef,
  RelicId,
  StageId,
  StarUpgradeId,
  StarUpgradeState,
  TargetPriority,
  Tower,
  TowerBaseType,
  TowerBranch,
  TowerMvpSummary,
  TowerStat,
  VipUnit,
  WaveDef,
} from './types';

// Defensive contract for Audio BGM & Gold Master SFX API (coordinated with audio worker)
interface ExtendedSfx {
  muted: boolean;
  bgmMuted?: boolean;
  setMuted?: (muted: boolean) => void;
  startBgm?: () => void;
  stopBgm?: () => void;
  setBgmMuted?: (muted: boolean) => void;
  setIntensity?: (level: 0 | 1 | 2) => void;
  setStageTheme?: (stage: StageId) => void;
  playVoice?: (speaker: string) => void;
  playEndingJingle?: (kind: 'saint' | 'spin' | 'unhinged' | 'defeat') => void;
  achievement?: () => void;
  policyPick?: () => void;
  inspect?: () => void;
  error?: () => void;
  bossSpawn?: () => void;
  starUpgrade?: () => void;
  spotlightFlash?: () => void;
  filibusterDump?: () => void;
  gavelSlam?: () => void;
  champagnePop?: () => void;
  spinStorm?: () => void;
  internBlame?: () => void;
  shortCrash?: () => void;
  synergyCombo?: () => void;
  thrusterBlast?: () => void;
  aiCloneSwarm?: () => void;
  orbitalFreeze?: () => void;
  droneBuzz?: () => void;
  bossRushHorn?: () => void;
  overclockPower?: () => void;
  beaconPulse?: () => void;
  killswitchZap?: () => void;
  algoScramble?: () => void;
  heroMilestone?: () => void;
  relicEquip?: () => void;
  moleReveal?: () => void;
  truckCrash?: () => void;
  comboMilestone?: (tier?: number) => void;
  slotJackpot?: () => void;
  zeusThunder?: () => void;
  buyoutCash?: () => void;
  dealerDice?: () => void;
  cryoFreeze?: () => void;
  vortexCollapse?: () => void;
  mirrorZap?: () => void;
  taxZap?: () => void;
}
const audioExt = sfx as unknown as ExtendedSfx;

const portraitTip = document.getElementById('portrait-tip') as HTMLDivElement;
const btnDismissPortrait = document.getElementById('btn-dismiss-portrait') as HTMLButtonElement;

const stageWrap = document.getElementById('stage-wrap') as HTMLDivElement;
const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const hudTop = document.getElementById('hud-top') as HTMLElement;
const hudBottom = document.getElementById('hud-bottom') as HTMLElement;
const hudPolicies = document.getElementById('hud-policies') as HTMLDivElement;
const radialMenu = document.getElementById('radial-menu') as HTMLDivElement;
const inspectorCard = document.getElementById('inspector-card') as HTMLDivElement;
const hudTooltip = document.getElementById('hud-tooltip') as HTMLDivElement;
const headlineBanner = document.getElementById('headline-banner') as HTMLDivElement;
const headlineIco = document.getElementById('headline-ico') as HTMLSpanElement;
const headlineKicker = document.getElementById('headline-kicker') as HTMLSpanElement;
const headlineText = document.getElementById('headline-text') as HTMLSpanElement;
const headlineTimer = document.getElementById('headline-timer') as HTMLSpanElement;
const bannerToast = document.getElementById('banner-toast') as HTMLDivElement;
const achievementToast = document.getElementById('achievement-toast') as HTMLDivElement;
const achToastIcon = document.getElementById('ach-toast-icon') as HTMLDivElement;
const achToastKicker = document.getElementById('ach-toast-kicker') as HTMLDivElement;
const achToastTitle = document.getElementById('ach-toast-title') as HTMLDivElement;
const achToastDesc = document.getElementById('ach-toast-desc') as HTMLDivElement;
const targetingHint = document.getElementById('targeting-hint') as HTMLDivElement;
const skillsBar = document.querySelector('.skills-bar') as HTMLDivElement;

const statHpWrap = document.getElementById('stat-hp-wrap') as HTMLDivElement;
const statGoldWrap = document.getElementById('stat-gold-wrap') as HTMLDivElement;
const statWaveWrap = document.getElementById('stat-wave-wrap') as HTMLDivElement;
const statHp = document.getElementById('stat-hp') as HTMLSpanElement;
const statGold = document.getElementById('stat-gold') as HTMLSpanElement;
const statWave = document.getElementById('stat-wave') as HTMLSpanElement;
const alarmWrap = document.getElementById('alarm-wrap') as HTMLDivElement;
const alarmLabel = document.getElementById('alarm-label') as HTMLSpanElement;
const alarmPct = document.getElementById('alarm-pct') as HTMLSpanElement;
const alarmFill = document.getElementById('alarm-fill') as HTMLDivElement;

const btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
const btnAutoWave = document.getElementById('btn-auto-wave') as HTMLButtonElement;
const btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
const btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;
const btnMusic = document.getElementById('btn-music') as HTMLButtonElement;
const btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
const btnLangHud = document.getElementById('btn-lang-hud') as HTMLButtonElement;
const hudLangCode = document.getElementById('hud-lang-code') as HTMLSpanElement;
const langPopover = document.getElementById('lang-popover') as HTMLDivElement;
const relicPopover = document.getElementById('relic-popover') as HTMLDivElement;
const btnHelp = document.getElementById('btn-help') as HTMLButtonElement;
const tutorialCard = document.getElementById('tutorial-card') as HTMLElement;
const tutStepBadge = document.getElementById('tut-step-badge') as HTMLSpanElement;
const tutTitle = document.getElementById('tut-title') as HTMLSpanElement;
const tutBody = document.getElementById('tut-body') as HTMLParagraphElement;
const tutDots = document.getElementById('tut-dots') as HTMLDivElement;
const btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;
const btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;
const btnReplayTutorial = document.getElementById('btn-replay-tutorial') as HTMLButtonElement;

const heroPill = document.getElementById('hero-pill') as HTMLButtonElement;
const heroAvatar = document.getElementById('hero-avatar') as HTMLImageElement;
const heroNameEl = document.getElementById('hero-name') as HTMLSpanElement;
const heroLv = document.getElementById('hero-lv') as HTMLSpanElement;
const heroRespawnOverlay = document.getElementById('hero-respawn-overlay') as HTMLSpanElement;
const heroStance = document.getElementById('hero-stance') as HTMLSpanElement;
const heroHpFill = document.getElementById('hero-hp-fill') as HTMLDivElement;
const heroXpFill = document.getElementById('hero-xp-fill') as HTMLDivElement;

const waveCallWrap = document.getElementById('wave-call-wrap') as HTMLDivElement;
const wavePreviewPill = document.getElementById('wave-preview-pill') as HTMLDivElement;
const wavePreviewTooltip = document.getElementById('wave-preview-tooltip') as HTMLDivElement;
const btnCallWave = document.getElementById('btn-call-wave') as HTMLButtonElement;
const waveCallText = document.getElementById('wave-call-text') as HTMLSpanElement;

const btnSkillSteal = document.getElementById('skill-steal') as HTMLButtonElement;
const btnSkillRug = document.getElementById('skill-rug') as HTMLButtonElement;
const btnSkillDelete = document.getElementById('skill-delete') as HTMLButtonElement;
const btnSkillHero = document.getElementById('skill-hero') as HTMLButtonElement;
const skillHeroIco = document.getElementById('skill-hero-ico') as HTMLSpanElement;
const skillHeroName = document.getElementById('skill-hero-name') as HTMLSpanElement;
const cdSteal = document.getElementById('cd-steal') as HTMLSpanElement;
const cdRug = document.getElementById('cd-rug') as HTMLSpanElement;
const cdDelete = document.getElementById('cd-delete') as HTMLSpanElement;
const cdHero = document.getElementById('cd-hero') as HTMLSpanElement;

const overlayTitle = document.getElementById('overlay-title') as HTMLDivElement;
const overlayLoadout = document.getElementById('overlay-loadout') as HTMLDivElement;
const btnOpenLoadout = document.getElementById('btn-open-loadout') as HTMLButtonElement;
const btnCloseLoadout = document.getElementById('btn-close-loadout') as HTMLButtonElement;
const btnLoadoutDone = document.getElementById('btn-loadout-done') as HTMLButtonElement;
const btnLoadoutPlay = document.getElementById('btn-loadout-play') as HTMLButtonElement;
const summaryStageIco = document.getElementById('summary-stage-ico') as HTMLSpanElement;
const summaryStageName = document.getElementById('summary-stage-name') as HTMLSpanElement;
const summaryHeroAvatar = document.getElementById('summary-hero-avatar') as HTMLImageElement;
const summaryHeroName = document.getElementById('summary-hero-name') as HTMLSpanElement;
const summaryDiffName = document.getElementById('summary-diff-name') as HTMLSpanElement;
const summaryModeFlags = document.getElementById('summary-mode-flags') as HTMLSpanElement;
const overlayPrologue = document.getElementById('overlay-prologue') as HTMLDivElement;
const overlayChapter = document.getElementById('overlay-chapter') as HTMLDivElement;
const overlayPause = document.getElementById('overlay-pause') as HTMLDivElement;
const overlayHelp = document.getElementById('overlay-help') as HTMLDivElement;
const overlayPolicy = document.getElementById('overlay-policy') as HTMLDivElement;
const overlayResult = document.getElementById('overlay-result') as HTMLDivElement;
const storyDialogue = document.getElementById('story-dialogue') as HTMLElement;
const storyDlgAvatar = document.getElementById('story-dlg-avatar') as HTMLImageElement;
const storyDlgSpeaker = document.getElementById('story-dlg-speaker') as HTMLSpanElement;
const storyDlgTag = document.getElementById('story-dlg-tag') as HTMLSpanElement;
const storyDlgLine = document.getElementById('story-dlg-line') as HTMLParagraphElement;
const btnStoryDlgClose = document.getElementById('btn-story-dlg-close') as HTMLButtonElement;
const btnTitleStory = document.getElementById('btn-title-story') as HTMLButtonElement;
const btnPrologueSkip = document.getElementById('btn-prologue-skip') as HTMLButtonElement;
const btnPrologueGo = document.getElementById('btn-prologue-go') as HTMLButtonElement;
const chapterCard = document.getElementById('chapter-card') as HTMLDivElement;
const chapterTimePill = document.getElementById('chapter-time-pill') as HTMLDivElement;
const chapterCastRow = document.getElementById('chapter-cast-row') as HTMLDivElement;
const chapterTitle = document.getElementById('chapter-title') as HTMLHeadingElement;
const chapterDailyMeta = document.getElementById('chapter-daily-meta') as HTMLDivElement;
const chapterBrief = document.getElementById('chapter-brief') as HTMLParagraphElement;
const chapterDailyMutator = document.getElementById('chapter-daily-mutator') as HTMLDivElement;
const btnChapterGo = document.getElementById('btn-chapter-go') as HTMLButtonElement;
const btnChapterStory = document.getElementById('btn-chapter-story') as HTMLButtonElement;
const btnChapterBack = document.getElementById('btn-chapter-back') as HTMLButtonElement;
const btnPauseStory = document.getElementById('btn-pause-story') as HTMLButtonElement;
const btnReplayStory = document.getElementById('btn-replay-story') as HTMLButtonElement;
const resultEpilogue = document.getElementById('result-epilogue') as HTMLDivElement;
const stagePicker = document.getElementById('stage-picker') as HTMLDivElement;
const stageTeaser = document.getElementById('stage-teaser') as HTMLDivElement;
const heroPicker = document.getElementById('hero-picker') as HTMLDivElement;
const btnRelicPick = document.getElementById('btn-relic-pick') as HTMLButtonElement;
const relicChipIco = document.getElementById('relic-chip-ico') as HTMLSpanElement;
const relicChipName = document.getElementById('relic-chip-name') as HTMLSpanElement;
const heroPickTip = document.getElementById('hero-pick-tip') as HTMLDivElement;
const heroPickBtns = Array.from(heroPicker.querySelectorAll<HTMLButtonElement>('.hero-pick-btn'));
const difficultyPicker = document.getElementById('difficulty-picker') as HTMLDivElement;
const diffTip = document.getElementById('diff-tip') as HTMLDivElement;
const diffPillBtns = Array.from(difficultyPicker.querySelectorAll<HTMLButtonElement>('.diff-pill'));
const btnIronMode = document.getElementById('btn-iron-mode') as HTMLButtonElement;
const btnBossRush = document.getElementById('btn-boss-rush') as HTMLButtonElement;
const btnDailyChallenge = document.getElementById('btn-daily-challenge') as HTMLButtonElement;
const dailyStatusBadge = document.getElementById('daily-status-badge') as HTMLSpanElement;
const btnTitleHelp = document.getElementById('btn-title-help') as HTMLButtonElement;
const btnPauseResume = document.getElementById('btn-pause-resume') as HTMLButtonElement;
const btnPauseRestart = document.getElementById('btn-pause-restart') as HTMLButtonElement;
const btnPauseStages = document.getElementById('btn-pause-stages') as HTMLButtonElement;
const btnPauseTutorial = document.getElementById('btn-pause-tutorial') as HTMLButtonElement;
const tabHelpGuide = document.getElementById('tab-help-guide') as HTMLButtonElement;
const tabHelpCodex = document.getElementById('tab-help-codex') as HTMLButtonElement;
const tabHelpAchievements = document.getElementById('tab-help-achievements') as HTMLButtonElement;
const tabHelpUpgrades = document.getElementById('tab-help-upgrades') as HTMLButtonElement;
const tabHelpCareer = document.getElementById('tab-help-career') as HTMLButtonElement;
const tabAchLabel = document.getElementById('tab-ach-label') as HTMLSpanElement;
const tabUpgradesBadge = document.getElementById('tab-upgrades-badge') as HTMLSpanElement;
const tabCareerSandboxDot = document.getElementById('tab-career-sandbox-dot') as HTMLSpanElement;
const helpPanelGuide = document.getElementById('help-panel-guide') as HTMLDivElement;
const helpPanelCodex = document.getElementById('help-panel-codex') as HTMLDivElement;
const helpPanelAchievements = document.getElementById('help-panel-achievements') as HTMLDivElement;
const helpPanelUpgrades = document.getElementById('tab-upgrades') as HTMLDivElement;
const helpPanelCareer = document.getElementById('tab-career') as HTMLDivElement;
const helpContent = document.getElementById('help-content') as HTMLDivElement;
const helpHotkeys = document.getElementById('help-hotkeys') as HTMLDivElement;
const codexContent = document.getElementById('codex-content') as HTMLDivElement;
const achievementsContent = document.getElementById('achievements-content') as HTMLDivElement;
const upgradesContent = document.getElementById('upgrades-content') as HTMLDivElement;
const careerContent = document.getElementById('career-content') as HTMLDivElement;
const policyChoicesEl = document.getElementById('policy-choices') as HTMLDivElement;
const btnTitleUpgrades = document.getElementById('btn-title-upgrades') as HTMLButtonElement;
const titleStarCount = document.getElementById('title-star-count') as HTMLSpanElement;
const btnTitleAchievements = document.getElementById('btn-title-achievements') as HTMLButtonElement;
const titleAchCount = document.getElementById('title-ach-count') as HTMLSpanElement;
const btnLangTitle = document.getElementById('btn-lang-title') as HTMLButtonElement;
const titleLangName = document.getElementById('title-lang-name') as HTMLSpanElement;

const resultStars = document.getElementById('result-stars') as HTMLDivElement;
const resultRank = document.getElementById('result-rank') as HTMLDivElement;
const resultTrilogyBanner = document.getElementById('result-trilogy-banner') as HTMLDivElement;
const resultTitle = document.getElementById('result-title') as HTMLHeadingElement;
const resultSubtitle = document.getElementById('result-subtitle') as HTMLParagraphElement;
const resultMetrics = document.getElementById('result-metrics') as HTMLDivElement;
const resultMvp = document.getElementById('result-mvp') as HTMLDivElement;
const resultPolicies = document.getElementById('result-policies') as HTMLDivElement;
const resultRecap = document.getElementById('result-recap') as HTMLDivElement;
const btnCopyReport = document.getElementById('btn-copy-report') as HTMLButtonElement;
const copyReportIco = document.getElementById('copy-report-ico') as HTMLSpanElement;
const copyReportLabel = document.getElementById('copy-report-label') as HTMLSpanElement;
const btnSavePoster = document.getElementById('btn-save-poster') as HTMLButtonElement;
const savePosterIco = document.getElementById('save-poster-ico') as HTMLSpanElement;
const savePosterLabel = document.getElementById('save-poster-label') as HTMLSpanElement;
const btnNextStage = document.getElementById('btn-next-stage') as HTMLButtonElement;
const btnEndless = document.getElementById('btn-endless') as HTMLButtonElement;
const btnStageSelect = document.getElementById('btn-stage-select') as HTMLButtonElement;
const btnBackSite = document.getElementById('btn-back-site') as HTMLAnchorElement;

const RTL_TEXT_CONTAINERS: HTMLElement[] = [
  overlayTitle,
  overlayLoadout,
  overlayPrologue,
  overlayChapter,
  overlayPause,
  overlayPolicy,
  overlayHelp,
  overlayResult,
  storyDialogue,
  inspectorCard,
  hudTooltip,
  headlineBanner,
  bannerToast,
  achievementToast,
  tutorialCard,
  langPopover,
  relicPopover,
];

const SITE_LANG_STORAGE_KEY = 'temu3-lang';
const LANG_STORAGE_KEY = 'temu3_kingdom_lang';
const TUTORIAL_STORAGE_KEY = 'temu3_kingdom_tutorial_v1';
const PROLOGUE_STORAGE_KEY = 'temu3_kingdom_prologue_v1';
const DIFFICULTY_STORAGE_KEY = 'temu3_kingdom_difficulty';
const STAGE_STORAGE_KEY = 'temu3_kingdom_stage_v1';
const HERO_STORAGE_KEY = 'temu3_kingdom_hero_v1';
const IRON_MODE_STORAGE_KEY = 'temu3_kingdom_iron_mode_v1';
const BOSS_RUSH_STORAGE_KEY = 'temu3_kingdom_boss_rush_v1';
type StageAct = 1 | 2 | 3;
const STAGE_ACTS: Record<StageAct, StageId[]> = {
  1: ['meadow', 'bridge', 'furnace', 'studio'],
  2: ['court', 'yacht', 'moon', 'meta'],
  3: ['casino', 'olympus', 'arctic', 'blackhole'],
};
function getActForStage(stageId: StageId): StageAct {
  if (STAGE_ACTS[3].includes(stageId)) return 3;
  if (STAGE_ACTS[2].includes(stageId)) return 2;
  return 1;
}
const STAGE_ICONS: Record<StageId, IconName> = {
  meadow: 'sun',
  bridge: 'flame',
  furnace: 'clock',
  studio: 'radio',
  court: 'scale',
  yacht: 'anchor',
  moon: 'rocket',
  meta: 'cpu',
  casino: 'dices',
  olympus: 'cloudLightning',
  arctic: 'snowflake',
  blackhole: 'orbit',
};
const STAGE_ICON_COLORS: Record<StageId, string> = {
  meadow: 'ico-emerald',
  bridge: 'ico-amber',
  furnace: 'ico-cyan',
  studio: 'ico-purple',
  court: 'ico-gold',
  yacht: 'ico-gold',
  moon: 'ico-cyan',
  meta: 'ico-purple',
  casino: 'ico-gold',
  olympus: 'ico-cyan',
  arctic: 'ico-cyan',
  blackhole: 'ico-purple',
};
interface HeroUiMeta {
  id: HeroId;
  avatar: string;
  vipAvatar: string;
  skillKey: 'apology' | 'pr_queen' | 'intern' | 'ai_bot' | 'vc_whale';
  skillIcon: IconName;
  skillIconCls: string;
  skillAccent: 'cyan' | 'purple' | 'gold' | 'crimson';
  tipStoryKeys: string[];
  codexDescKey: string;
}
const HERO_UI_META: Record<HeroId, HeroUiMeta> = {
  theo: {
    id: 'theo',
    avatar: './assets/hero-rage.webp',
    vipAvatar: './assets/hero-vip.webp',
    skillKey: 'apology',
    skillIcon: 'sun',
    skillIconCls: 'ico-cyan',
    skillAccent: 'cyan',
    tipStoryKeys: ['hero.heroTipStory', 'hud.heroTipStory'],
    codexDescKey: 'codex.hero.desc',
  },
  pr_queen: {
    id: 'pr_queen',
    avatar: './assets/hero-queen.webp',
    vipAvatar: './assets/hero-queen.webp',
    skillKey: 'pr_queen',
    skillIcon: 'sparkles',
    skillIconCls: 'ico-purple',
    skillAccent: 'purple',
    tipStoryKeys: ['hero.queenTipStory', 'hud.heroTipStory'],
    codexDescKey: 'codex.queen.desc',
  },
  intern: {
    id: 'intern',
    avatar: './assets/hero-intern.webp',
    vipAvatar: './assets/hero-intern.webp',
    skillKey: 'intern',
    skillIcon: 'shieldCheck',
    skillIconCls: 'ico-emerald',
    skillAccent: 'gold',
    tipStoryKeys: ['hero.internTipStory', 'hud.heroTipStory'],
    codexDescKey: 'codex.intern.desc',
  },
  ai_bot: {
    id: 'ai_bot',
    avatar: './assets/hero-bot.webp',
    vipAvatar: './assets/hero-bot.webp',
    skillKey: 'ai_bot',
    skillIcon: 'bot',
    skillIconCls: 'ico-cyan',
    skillAccent: 'cyan',
    tipStoryKeys: ['hero.botTipStory', 'hud.heroTipStory'],
    codexDescKey: 'codex.bot.desc',
  },
  vc_whale: {
    id: 'vc_whale',
    avatar: './assets/hero-whale.webp',
    vipAvatar: './assets/hero-whale.webp',
    skillKey: 'vc_whale',
    skillIcon: 'coins',
    skillIconCls: 'ico-gold',
    skillAccent: 'gold',
    tipStoryKeys: ['hero.whaleTipStory', 'hud.heroTipStory'],
    codexDescKey: 'codex.whale.desc',
  },
};
const UPGRADE_ACCENTS: Record<StarUpgradeId, string> = {
  seed_cash: 'ico-gold',
  fan_gym: 'ico-emerald',
  algo_boost: 'ico-cyan',
  vip_carpet: 'ico-amber',
  thick_rug: 'ico-purple',
  media_school: 'ico-crimson',
  anti_air: 'ico-cyan',
  beacon_mastery: 'ico-purple',
};
const BRANCH_ICONS: Record<TowerBaseType, { a: { ico: IconName; cls: string }; b: { ico: IconName; cls: string } }> = {
  barracks: {
    a: { ico: 'shieldBan', cls: 'ico-crimson' },
    b: { ico: 'bot', cls: 'ico-gold' },
  },
  archer: {
    a: { ico: 'flame', cls: 'ico-amber' },
    b: { ico: 'scale', cls: 'ico-cyan' },
  },
  mage: {
    a: { ico: 'star', cls: 'ico-gold' },
    b: { ico: 'zap', cls: 'ico-purple' },
  },
  artillery: {
    a: { ico: 'bomb', cls: 'ico-amber' },
    b: { ico: 'wind', cls: 'ico-crimson' },
  },
  beacon: {
    a: { ico: 'sparkles', cls: 'ico-purple' },
    b: { ico: 'coins', cls: 'ico-gold' },
  },
};

let langPopoverAnchor: HTMLButtonElement | null = null;

function renderLangPopover(): void {
  const current = engine.lang;
  langPopover.innerHTML = LANGUAGES.map((meta) => {
    const active = meta.code === current;
    const metaRight = active
      ? iconSvg('check', { size: 13, strokeWidth: 2.5 })
      : escapeHtml(meta.short);
    return `<button type="button" class="lang-opt${active ? ' is-active' : ''}" role="option" aria-selected="${active ? 'true' : 'false'}" data-lang="${meta.code}" lang="${meta.code}">
      <span class="lang-opt-name">${escapeHtml(meta.name)}</span>
      <span class="lang-opt-meta">${metaRight}</span>
    </button>`;
  }).join('');
}

function positionLangPopover(anchor: HTMLButtonElement): void {
  const stageRect = stageWrap.getBoundingClientRect();
  const aRect = anchor.getBoundingClientRect();
  const compactMob = stageRect.height <= 460;
  const popW = Math.min(compactMob ? 440 : 326, Math.max(220, stageRect.width - 20));
  langPopover.style.width = `${Math.round(popW)}px`;
  const popH = Math.min(langPopover.scrollHeight || 310, Math.round(stageRect.height * (compactMob ? 0.92 : 0.72)), 360);

  const relLeft = aRect.left - stageRect.left;
  const relRight = aRect.right - stageRect.left;
  const relTop = aRect.top - stageRect.top;
  const relBottom = aRect.bottom - stageRect.top;

  // Prefer right-aligned under HUD button, centered/start-aligned near Title button, clamped cleanly
  let left = anchor === btnLangHud ? relRight - popW : relLeft + (aRect.width - popW) / 2;
  left = Math.max(10, Math.min(left, stageRect.width - popW - 10));

  const spaceBelow = stageRect.height - relBottom - 10;
  const spaceAbove = relTop - 10;
  let top = relBottom + 8;
  if (spaceBelow < Math.min(popH, 200) && spaceAbove > spaceBelow) {
    top = Math.max(10, relTop - popH - 8);
  }
  top = Math.max(10, Math.min(top, stageRect.height - Math.min(popH, stageRect.height - 20) - 10));

  langPopover.style.left = `${Math.round(left)}px`;
  langPopover.style.top = `${Math.round(top)}px`;
}

function closeLangPopover(returnFocus = false): void {
  if (langPopover.classList.contains('hidden')) return;
  const prevAnchor = langPopoverAnchor;
  langPopover.classList.add('hidden');
  btnLangHud.classList.remove('is-open');
  btnLangTitle.classList.remove('is-open');
  btnLangHud.setAttribute('aria-expanded', 'false');
  btnLangTitle.setAttribute('aria-expanded', 'false');
  langPopoverAnchor = null;
  if (returnFocus && prevAnchor) prevAnchor.focus();
}

function toggleLangPopover(anchor: HTMLButtonElement): void {
  if (!langPopover.classList.contains('hidden') && langPopoverAnchor === anchor) {
    closeLangPopover(false);
    return;
  }
  closeRelicPopover(false);
  hideHudTooltip();
  renderLangPopover();
  langPopoverAnchor = anchor;
  langPopover.classList.remove('hidden');
  btnLangHud.classList.toggle('is-open', anchor === btnLangHud);
  btnLangTitle.classList.toggle('is-open', anchor === btnLangTitle);
  btnLangHud.setAttribute('aria-expanded', anchor === btnLangHud ? 'true' : 'false');
  btnLangTitle.setAttribute('aria-expanded', anchor === btnLangTitle ? 'true' : 'false');
  positionLangPopover(anchor);
}

// ---- Floating Dark-Glass PR Relic Picker Popover (#relic-popover) ----

function getRelicDef(id: RelicId): RelicDef {
  return RELICS.find((r) => r.id === id) ?? RELICS[0];
}

function updateRelicChip(): void {
  const lang = engine.lang;
  const def = getRelicDef(selectedRelicId);
  const name = t(lang, `relic.${def.id}.name`);
  const desc = t(lang, `relic.${def.id}.desc`);
  btnRelicPick.dataset.accent = def.accent;
  relicChipIco.innerHTML = safeIconSvg(def.icon, { size: 12 });
  relicChipName.textContent = name;
  btnRelicPick.title = `${t(lang, 'relic.label')}: ${name} · ${desc}`;
  btnRelicPick.setAttribute('aria-label', `${t(lang, 'relic.label')}: ${name}`);
}

function renderRelicPopover(): void {
  const lang = engine.lang;
  const cardsHtml = RELICS.map((def) => {
    const active = def.id === selectedRelicId;
    const name = t(lang, `relic.${def.id}.name`);
    const desc = t(lang, `relic.${def.id}.desc`);
    const checkHtml = active
      ? `<span class="relic-card-check" aria-hidden="true">${iconSvg('check', { size: 11, strokeWidth: 2.8 })}</span>`
      : '';
    return `
      <button
        type="button"
        class="relic-card${active ? ' is-active' : ''}"
        data-relic="${def.id}"
        data-accent="${def.accent}"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <div class="relic-card-top">
          <span class="relic-card-badge accent-${def.accent}">${safeIconSvg(def.icon, { size: 15, strokeWidth: 2.2 })}</span>
          <span class="relic-card-name">${escapeHtml(name)}</span>
          ${checkHtml}
        </div>
        <p class="relic-card-desc">${escapeHtml(desc)}</p>
      </button>`;
  }).join('');

  relicPopover.innerHTML = `
    <div class="relic-pop-head">
      <div class="relic-pop-title-group">
        ${iconSvg('gem', { size: 14, className: 'ico-gold' })}
        <span class="relic-pop-title">${escapeHtml(t(lang, 'relic.pickerTitle'))}</span>
      </div>
      <button type="button" class="relic-pop-close" id="btn-close-relic-pop" aria-label="Close">
        ${iconSvg('x', { size: 13, strokeWidth: 2.4 })}
      </button>
    </div>
    <div class="relic-pop-grid">${cardsHtml}</div>
  `;
}

function positionRelicPopover(): void {
  const stageRect = stageWrap.getBoundingClientRect();
  const aRect = btnRelicPick.getBoundingClientRect();
  if (stageRect.width <= 0 || stageRect.height <= 0) return;

  const compactMob = stageRect.height <= 460;
  const maxPopW = Math.min(stageRect.width - 20, Math.floor(stageRect.width * 0.95));
  const popW = Math.min(compactMob ? 640 : 740, Math.max(260, maxPopW));
  relicPopover.style.width = `${Math.round(popW)}px`;

  // Measure actual height cleanly after unhiding
  const popH = Math.min(relicPopover.scrollHeight || 260, Math.max(180, stageRect.height - 20));

  const relLeft = aRect.left - stageRect.left;
  const relRight = aRect.right - stageRect.left;
  const relTop = aRect.top - stageRect.top;
  const relBottom = aRect.bottom - stageRect.top;

  const isRtl = getLangMeta(engine.lang).dir === 'rtl';
  let left = isRtl ? relRight - popW : relLeft;
  left = Math.max(10, Math.min(left, stageRect.width - popW - 10));

  const spaceBelow = stageRect.height - relBottom - 10;
  const spaceAbove = relTop - 10;
  let top = relTop - popH - 8;
  if (spaceAbove < popH && spaceBelow > spaceAbove) {
    top = relBottom + 8;
  }
  top = Math.max(10, Math.min(top, stageRect.height - popH - 10));

  relicPopover.style.left = `${Math.round(left)}px`;
  relicPopover.style.top = `${Math.round(top)}px`;
}

function closeRelicPopover(returnFocus = false): void {
  if (relicPopover.classList.contains('hidden')) return;
  relicPopover.classList.add('hidden');
  btnRelicPick.classList.remove('is-open');
  btnRelicPick.setAttribute('aria-expanded', 'false');
  if (returnFocus) btnRelicPick.focus();
}

function toggleRelicPopover(): void {
  if (!relicPopover.classList.contains('hidden')) {
    closeRelicPopover(false);
    return;
  }
  closeLangPopover(false);
  hideHudTooltip();
  renderRelicPopover();
  relicPopover.classList.remove('hidden');
  btnRelicPick.classList.add('is-open');
  btnRelicPick.setAttribute('aria-expanded', 'true');
  positionRelicPopover();
}

// ---- Instant Rich Dark-Glass HUD Hover/Focus Tooltip (#hud-tooltip) ----

type HudTooltipPlacement = 'above' | 'below';
type HudTooltipAccent = 'gold' | 'cyan' | 'purple' | 'crimson';

interface HudTooltipSource {
  anchor: HTMLElement;
  placement: HudTooltipPlacement;
  accent: () => HudTooltipAccent;
  render: () => string;
}

let activeHudTooltipSource: HudTooltipSource | null = null;
let lastHudTooltipAnchor: HTMLElement | null = null;
let lastHudTooltipHtml = '';

function isAnyModalOverlayOpen(): boolean {
  return (
    !overlayTitle.classList.contains('hidden') ||
    !overlayLoadout.classList.contains('hidden') ||
    !overlayPrologue.classList.contains('hidden') ||
    !overlayChapter.classList.contains('hidden') ||
    !overlayPause.classList.contains('hidden') ||
    !overlayHelp.classList.contains('hidden') ||
    !overlayPolicy.classList.contains('hidden') ||
    !overlayResult.classList.contains('hidden')
  );
}

function setTitleVisible(visible: boolean): void {
  overlayTitle.classList.toggle('hidden', !visible);
  stageWrap.classList.toggle('is-title-open', visible);
  if (!visible) {
    closeLoadoutDrawer(false);
  }
}

function openLoadoutDrawer(): void {
  closeLangPopover(false);
  closeRelicPopover(false);
  hideHudTooltip();
  renderStagePicker();
  updateHeroPickTip(selectedHeroId);
  updateRelicChip();
  updateDifficultyTip(selectedDifficulty);
  overlayLoadout.classList.remove('hidden');
  btnOpenLoadout.setAttribute('aria-expanded', 'true');
}

function closeLoadoutDrawer(returnFocus = false): void {
  if (overlayLoadout.classList.contains('hidden')) return;
  closeRelicPopover(false);
  overlayLoadout.classList.add('hidden');
  btnOpenLoadout.setAttribute('aria-expanded', 'false');
  if (returnFocus && !overlayTitle.classList.contains('hidden')) {
    btnOpenLoadout.focus();
  }
}

function positionHudTooltip(anchor: HTMLElement, placement: HudTooltipPlacement): void {
  const stageRect = stageWrap.getBoundingClientRect();
  const aRect = anchor.getBoundingClientRect();
  if (stageRect.width <= 0 || stageRect.height <= 0 || aRect.width <= 0 || aRect.height <= 0) {
    return;
  }

  const pad = 10;
  const gap = 10;
  const availW = Math.max(160, stageRect.width - pad * 2);
  const compactMob = stageRect.height <= 460 || stageRect.width <= 640;
  hudTooltip.style.maxWidth = `${Math.round(Math.min(compactMob ? 248 : 300, availW))}px`;

  // Reset to start edge before reading offsetWidth so right-edge anchors never cause narrow wrap bias
  hudTooltip.style.left = `${pad}px`;
  hudTooltip.style.top = `${pad}px`;
  const ttW = hudTooltip.offsetWidth || Math.min(260, availW);
  const ttH = hudTooltip.offsetHeight || 76;

  const relCenterX = aRect.left - stageRect.left + aRect.width / 2;
  const relTop = aRect.top - stageRect.top;
  const relBottom = aRect.bottom - stageRect.top;

  const maxLeft = Math.max(pad, stageRect.width - ttW - pad);
  const left = Math.max(pad, Math.min(relCenterX - ttW / 2, maxLeft));

  let actualPlacement: HudTooltipPlacement = placement;
  let top = placement === 'above' ? relTop - ttH - gap : relBottom + gap;
  if (placement === 'above' && top < pad && relBottom + gap + ttH <= stageRect.height - pad) {
    top = relBottom + gap;
    actualPlacement = 'below';
  } else if (placement === 'below' && top + ttH > stageRect.height - pad && relTop - gap - ttH >= pad) {
    top = relTop - ttH - gap;
    actualPlacement = 'above';
  }
  const maxTop = Math.max(pad, stageRect.height - ttH - pad);
  top = Math.max(pad, Math.min(top, maxTop));

  hudTooltip.dataset.placement = actualPlacement;
  hudTooltip.style.left = `${Math.round(left)}px`;
  hudTooltip.style.top = `${Math.round(top)}px`;
}

function showHudTooltip(
  anchor: HTMLElement,
  html: string,
  placement: HudTooltipPlacement,
  accent: HudTooltipAccent = 'gold'
): void {
  if (isAnyModalOverlayOpen()) {
    hideHudTooltip();
    return;
  }
  const wasHidden = hudTooltip.classList.contains('hidden');
  const anchorChanged = lastHudTooltipAnchor !== anchor;
  const htmlChanged = lastHudTooltipHtml !== html;

  hudTooltip.dataset.accent = accent;
  if (htmlChanged || wasHidden) {
    hudTooltip.innerHTML = html;
    lastHudTooltipHtml = html;
  }
  lastHudTooltipAnchor = anchor;

  if (wasHidden) {
    hudTooltip.classList.remove('hidden', 'is-visible');
    positionHudTooltip(anchor, placement);
    void hudTooltip.offsetWidth;
    hudTooltip.classList.add('is-visible');
  } else if (anchorChanged || htmlChanged) {
    positionHudTooltip(anchor, placement);
    if (anchorChanged) {
      hudTooltip.classList.remove('is-visible');
      void hudTooltip.offsetWidth;
      hudTooltip.classList.add('is-visible');
    }
  }
}

function hideHudTooltip(): void {
  activeHudTooltipSource = null;
  lastHudTooltipAnchor = null;
  lastHudTooltipHtml = '';
  if (hudTooltip.classList.contains('hidden')) return;
  hudTooltip.classList.remove('is-visible');
  hudTooltip.classList.add('hidden');
}

function openHudTooltipSource(source: HudTooltipSource): void {
  activeHudTooltipSource = source;
  showHudTooltip(source.anchor, source.render(), source.placement, source.accent());
}

function refreshActiveHudTooltip(): void {
  if (!activeHudTooltipSource || hudTooltip.classList.contains('hidden')) return;
  if (isAnyModalOverlayOpen()) {
    hideHudTooltip();
    return;
  }
  showHudTooltip(
    activeHudTooltipSource.anchor,
    activeHudTooltipSource.render(),
    activeHudTooltipSource.placement,
    activeHudTooltipSource.accent()
  );
}

function repositionActiveHudTooltip(): void {
  if (!activeHudTooltipSource || hudTooltip.classList.contains('hidden')) return;
  positionHudTooltip(activeHudTooltipSource.anchor, activeHudTooltipSource.placement);
}

// ---- Story Engine: 3-Panel Prologue, Chapter Briefings & Wave Story Cut-Ins ----

type StoryTone = 'info' | 'gold' | 'warn' | 'purple';

interface WaveCutInDef {
  avatar: string;
  speakerKey: string;
  tone: StoryTone;
}

const WAVE_STORY_CUTINS: Record<StageId, Partial<Record<number, WaveCutInDef>>> = {
  meadow: {
    1: { avatar: './assets/enemy-dev.webp', speakerKey: 'story.speaker.dev', tone: 'info' },
    3: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    5: { avatar: './assets/hero-vip.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    8: { avatar: './assets/enemy-auditor.webp', speakerKey: 'story.speaker.auditor', tone: 'warn' },
    10: { avatar: './assets/enemy-blogger.webp', speakerKey: 'story.speaker.blogger', tone: 'warn' },
  },
  bridge: {
    1: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    3: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-sniffer.webp', speakerKey: 'story.speaker.sniffer', tone: 'purple' },
  },
  furnace: {
    1: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'purple' },
    3: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'purple' },
    5: { avatar: './assets/enemy-auditor.webp', speakerKey: 'story.speaker.auditor', tone: 'warn' },
    8: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-gdpr.webp', speakerKey: 'story.speaker.gdpr', tone: 'warn' },
  },
  studio: {
    1: { avatar: './assets/hero-vip.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    3: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'purple' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-streamer.webp', speakerKey: 'story.speaker.streamer', tone: 'purple' },
  },
  court: {
    1: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    3: { avatar: './assets/hero-vip.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-judge.webp', speakerKey: 'story.speaker.judge', tone: 'gold' },
  },
  yacht: {
    1: { avatar: './assets/hero-vip.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    3: { avatar: './assets/hero-queen.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-shark.webp', speakerKey: 'story.speaker.shark', tone: 'warn' },
  },
  moon: {
    1: { avatar: './assets/hero-bot.webp', speakerKey: 'story.speaker.theo', tone: 'info' },
    3: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/hero-bot.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-orbital.webp', speakerKey: 'story.speaker.orbital', tone: 'purple' },
  },
  meta: {
    1: { avatar: './assets/hero-bot.webp', speakerKey: 'story.speaker.theo', tone: 'purple' },
    3: { avatar: './assets/hero-rage.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/hero-bot.webp', speakerKey: 'story.speaker.theo', tone: 'warn' },
    10: { avatar: './assets/enemy-algo.webp', speakerKey: 'story.speaker.algo', tone: 'purple' },
  },
  casino: {
    1: { avatar: './assets/hero-whale.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    3: { avatar: './assets/hero-whale.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/enemy-dealer.webp', speakerKey: 'story.speaker.dealer', tone: 'warn' },
    10: { avatar: './assets/enemy-dealer.webp', speakerKey: 'story.speaker.dealer', tone: 'warn' },
  },
  olympus: {
    1: { avatar: './assets/hero-whale.webp', speakerKey: 'story.speaker.theo', tone: 'info' },
    3: { avatar: './assets/hero-whale.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/enemy-titan.webp', speakerKey: 'story.speaker.titan', tone: 'purple' },
    10: { avatar: './assets/enemy-titan.webp', speakerKey: 'story.speaker.titan', tone: 'gold' },
  },
  arctic: {
    1: { avatar: './assets/hero-whale.webp', speakerKey: 'story.speaker.theo', tone: 'info' },
    3: { avatar: './assets/hero-whale.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/enemy-taxman.webp', speakerKey: 'story.speaker.taxman', tone: 'info' },
    10: { avatar: './assets/enemy-taxman.webp', speakerKey: 'story.speaker.taxman', tone: 'warn' },
  },
  blackhole: {
    1: { avatar: './assets/hero-bot.webp', speakerKey: 'story.speaker.theo', tone: 'purple' },
    3: { avatar: './assets/hero-bot.webp', speakerKey: 'story.speaker.theo', tone: 'gold' },
    5: { avatar: './assets/vip-exec.webp', speakerKey: 'story.speaker.vip', tone: 'gold' },
    8: { avatar: './assets/enemy-omega.webp', speakerKey: 'story.speaker.omega', tone: 'purple' },
    10: { avatar: './assets/enemy-omega.webp', speakerKey: 'story.speaker.omega', tone: 'warn' },
  },
};

const CHAPTER_CAST_AVATARS: Record<StageId, string[]> = {
  meadow: ['./assets/hero-rage.webp', './assets/enemy-fork.webp', './assets/vip-exec.webp'],
  bridge: ['./assets/enemy-auditor.webp', './assets/enemy-veteran.webp', './assets/vip-exec.webp'],
  furnace: ['./assets/hero-rage.webp', './assets/enemy-gdpr.webp', './assets/castle-t3.webp'],
  studio: ['./assets/hero-vip.webp', './assets/enemy-streamer.webp', './assets/enemy-troll.webp'],
  court: ['./assets/hero-rage.webp', './assets/enemy-judge.webp', './assets/enemy-lawyer.webp'],
  yacht: ['./assets/hero-queen.webp', './assets/enemy-shark.webp', './assets/vip-exec.webp'],
  moon: ['./assets/hero-bot.webp', './assets/enemy-orbital.webp', './assets/enemy-drone.webp'],
  meta: ['./assets/hero-bot.webp', './assets/enemy-algo.webp', './assets/vip-exec.webp'],
  casino: ['./assets/hero-whale.webp', './assets/enemy-dealer.webp', './assets/vip-exec.webp'],
  olympus: ['./assets/hero-whale.webp', './assets/enemy-titan.webp', './assets/castle-t3.webp'],
  arctic: ['./assets/hero-whale.webp', './assets/enemy-taxman.webp', './assets/enemy-stealth.webp'],
  blackhole: ['./assets/hero-bot.webp', './assets/enemy-omega.webp', './assets/castle-t3.webp'],
};

let prologueReturnTarget: 'launch' | 'title' | 'resume' | 'chapter' = 'title';
let pausedBeforePrologue = false;
let activeChapterStageId: StageId | null = null;
let pendingDailyConfig: DailyChallengeConfig | null = null;
let activeRunDaily: DailyChallengeConfig | null = null;
let activeStoryCutIn: { stageId: StageId; waveNumber: number } | null = null;
let storyDialogueTimer: number | null = null;

function isPrologueSeen(): boolean {
  try {
    return localStorage.getItem(PROLOGUE_STORAGE_KEY) === 'done';
  } catch {
    return false;
  }
}

function markPrologueSeen(): void {
  try {
    localStorage.setItem(PROLOGUE_STORAGE_KEY, 'done');
  } catch {
    // ignore storage restrictions
  }
}

function renderPrologueActionText(): void {
  const lang = engine.lang;
  if (prologueReturnTarget === 'launch') {
    btnPrologueGo.textContent =
      selectedStageId === 'meadow' ? t(lang, 'prologue.start') : t(lang, 'chapter.startBtn');
  } else {
    btnPrologueGo.textContent = t(lang, 'tut.done');
  }
}

function openPrologueModal(returnTarget: 'launch' | 'title' | 'resume' | 'chapter'): void {
  closeLangPopover(false);
  closeRelicPopover(false);
  hideHudTooltip();
  prologueReturnTarget = returnTarget;
  if (returnTarget === 'resume' && started) {
    pausedBeforePrologue = engine.paused;
    engine.paused = true;
    refreshHud();
  }
  setTitleVisible(false);
  overlayChapter.classList.add('hidden');
  overlayPause.classList.add('hidden');
  renderPrologueActionText();
  overlayPrologue.classList.remove('hidden');
}

function closePrologueModal(): void {
  if (overlayPrologue.classList.contains('hidden')) return;
  markPrologueSeen();
  overlayPrologue.classList.add('hidden');
  const target = prologueReturnTarget;
  if (target === 'launch') {
    launchSelectedStage();
  } else if (target === 'chapter') {
    openChapterBriefing(activeChapterStageId ?? selectedStageId);
  } else if (target === 'resume') {
    if (started && overlayPolicy.classList.contains('hidden')) {
      engine.paused = pausedBeforePrologue;
    }
    refreshHud();
  } else {
    setTitleVisible(true);
  }
}

function renderChapterBriefingContent(stageId: StageId): void {
  const lang = engine.lang;
  if (pendingDailyConfig) {
    const daily = pendingDailyConfig;
    const dailyState = loadDailyState();
    const clearedToday = isTodayDailyCleared();
    const heroMeta = HERO_UI_META[daily.heroId];
    const diffIco: IconName =
      daily.difficulty === 'gdpr' ? 'alertTriangle' : daily.difficulty === 'crunch' ? 'flame' : 'wind';
    const diffIcoCls =
      daily.difficulty === 'gdpr' ? 'ico-crimson' : daily.difficulty === 'crunch' ? 'ico-amber' : 'ico-cyan';
    const clearedPill = clearedToday
      ? `<span class="daily-cleared-chip">${iconSvg('check', { size: 11, strokeWidth: 2.8 })}<span>${escapeHtml(t(lang, 'daily.clearedBadge'))}</span></span>`
      : '';

    chapterCard.classList.add('is-daily-briefing');
    chapterCard.dataset.stage = daily.stageId;
    chapterTimePill.innerHTML = `${iconSvg('calendar', { size: 13, className: 'ico-gold' })}<span>${escapeHtml(
      t(lang, 'daily.kicker', { date: daily.dateKey })
    )}</span>${clearedPill}`;

    const stageAvatars = CHAPTER_CAST_AVATARS[daily.stageId] ?? [];
    const castAvatars = [
      heroMeta.avatar,
      stageAvatars[1] ?? './assets/enemy-orbital.webp',
      stageAvatars[2] ?? './assets/vip-exec.webp',
    ];
    chapterCastRow.innerHTML = castAvatars
      .map(
        (src, idx) =>
          `<div class="chapter-cast-chip${idx === 1 ? ' is-center' : ''}"><img src="${src}" alt="" draggable="false" /></div>`
      )
      .join('');

    chapterTitle.textContent = t(lang, `stage.${daily.stageId}.name`);
    chapterDailyMeta.classList.remove('hidden');
    chapterDailyMeta.innerHTML = `
      <span class="daily-meta-pill is-hero">
        <img class="daily-meta-avatar" src="${heroMeta.avatar}" alt="" draggable="false" />
        <span>${escapeHtml(t(lang, `hero.${daily.heroId}.name`))}</span>
      </span>
      <span class="daily-meta-pill is-diff">
        ${iconSvg(diffIco, { size: 12, className: diffIcoCls })}
        <span>${escapeHtml(t(lang, `diff.${daily.difficulty}`))}</span>
      </span>
      <span class="daily-meta-pill is-streak">
        ${iconSvg('flame', { size: 12, className: 'ico-amber' })}
        <span>${escapeHtml(t(lang, 'daily.streak', { n: dailyState.streak }))}</span>
      </span>
    `;
    chapterBrief.textContent = t(lang, `stage.${daily.stageId}.teaser`);
    chapterDailyMutator.classList.remove('hidden');
    chapterDailyMutator.innerHTML = `
      <div class="daily-mutator-kicker">${iconSvg('sparkles', { size: 12, className: 'ico-gold' })}<span>${escapeHtml(
        t(lang, 'daily.mutatorLabel')
      )}</span></div>
      <div class="daily-mutator-text">${escapeHtml(t(lang, `daily.mutator.${daily.mutator}`))}</div>
    `;
    btnChapterGo.textContent = t(lang, 'daily.startBtn');
    btnChapterStory.classList.add('hidden');
    btnChapterBack.classList.remove('hidden');
    return;
  }

  const icoName = STAGE_ICONS[stageId] ?? 'sun';
  const icoCls = STAGE_ICON_COLORS[stageId] ?? 'ico-gold';
  chapterCard.classList.remove('is-daily-briefing');
  chapterCard.dataset.stage = stageId;
  chapterTimePill.innerHTML = `${iconSvg(icoName, { size: 13, className: icoCls })}<span>${escapeHtml(t(lang, `chapter.${stageId}.time`))}</span>`;
  const avatars = CHAPTER_CAST_AVATARS[stageId] ?? [];
  chapterCastRow.innerHTML = avatars
    .map(
      (src, idx) =>
        `<div class="chapter-cast-chip${idx === 1 ? ' is-center' : ''}"><img src="${src}" alt="" draggable="false" /></div>`
    )
    .join('');
  chapterTitle.textContent = t(lang, `stage.${stageId}.name`);
  if (selectedBossRush || selectedIronMode) {
    const modePills: string[] = [];
    if (selectedBossRush) {
      const startGold = getStageStartGold(stageId, selectedDifficulty, selectedIronMode, true);
      modePills.push(
        `<span class="daily-meta-pill is-rush">${iconSvg('crown', { size: 12, className: 'ico-gold' })}<span>${escapeHtml(t(lang, 'bossRush.badge'))} · <bdi dir="ltr">$${startGold}</bdi></span></span>`
      );
    }
    if (selectedIronMode) {
      modePills.push(
        `<span class="daily-meta-pill is-iron">${iconSvg('shieldAlert', { size: 12, className: 'ico-crimson' })}<span>${escapeHtml(t(lang, 'iron.badge'))}</span></span>`
      );
    }
    chapterDailyMeta.innerHTML = modePills.join('');
    chapterDailyMeta.classList.remove('hidden');
  } else {
    chapterDailyMeta.classList.add('hidden');
    chapterDailyMeta.innerHTML = '';
  }
  chapterBrief.textContent = selectedBossRush
    ? t(lang, 'bossRush.tip').replace('$780', `$${getStageStartGold(stageId, selectedDifficulty, selectedIronMode, true)}`)
    : t(lang, `chapter.${stageId}.brief`);
  chapterDailyMutator.classList.add('hidden');
  chapterDailyMutator.innerHTML = '';
  btnChapterGo.textContent = t(lang, 'chapter.startBtn');
  btnChapterStory.classList.remove('hidden');
  btnChapterBack.classList.add('hidden');
}

function openChapterBriefing(stageId: StageId): void {
  closeLangPopover(false);
  closeRelicPopover(false);
  hideHudTooltip();
  pendingDailyConfig = null;
  activeChapterStageId = stageId;
  setTitleVisible(false);
  overlayResult.classList.add('hidden');
  overlayPrologue.classList.add('hidden');
  renderChapterBriefingContent(stageId);
  overlayChapter.classList.remove('hidden');
}

function openDailyChallengeBriefing(): void {
  closeLangPopover(false);
  closeRelicPopover(false);
  hideHudTooltip();
  const today = getTodayDailyChallenge();
  pendingDailyConfig = today;
  activeChapterStageId = today.stageId;
  setTitleVisible(false);
  overlayResult.classList.add('hidden');
  overlayPrologue.classList.add('hidden');
  renderChapterBriefingContent(today.stageId);
  overlayChapter.classList.remove('hidden');
}

function hideStoryDialogue(): void {
  activeStoryCutIn = null;
  if (storyDialogueTimer !== null) {
    window.clearTimeout(storyDialogueTimer);
    storyDialogueTimer = null;
  }
  storyDialogue.classList.remove('is-visible');
  storyDialogue.classList.add('hidden');
}

function renderActiveStoryDialogue(): void {
  if (!activeStoryCutIn) return;
  const { stageId, waveNumber } = activeStoryCutIn;
  const def = WAVE_STORY_CUTINS[stageId]?.[waveNumber];
  if (!def) {
    hideStoryDialogue();
    return;
  }
  const lang = engine.lang;
  storyDlgAvatar.src = def.avatar;
  storyDlgSpeaker.textContent = t(lang, def.speakerKey);
  storyDlgTag.textContent = t(lang, 'canvas.waveFmt', { n: waveNumber });
  storyDlgLine.textContent = t(lang, `story.${stageId}.w${waveNumber}`);
  storyDialogue.className = `story-dialogue tone-${def.tone} is-visible`;
}

function handleWaveStoryDialogue(stageId: StageId, waveNumber: number): void {
  if (engine.bossRushMode) return;
  const def = WAVE_STORY_CUTINS[stageId]?.[waveNumber];
  if (!def) return;
  activeStoryCutIn = { stageId, waveNumber };
  renderActiveStoryDialogue();
  const voiceSpeaker =
    def.speakerKey === 'story.speaker.theo'
      ? def.avatar.includes('hero-vip')
        ? 'theo_vip'
        : def.avatar.includes('hero-bot')
          ? 'ai_bot'
          : def.avatar.includes('hero-whale')
            ? 'vc_whale'
            : 'theo_rage'
      : def.speakerKey === 'story.speaker.dev' || def.speakerKey === 'story.speaker.auditor'
        ? 'dev'
        : def.speakerKey === 'story.speaker.vip'
          ? 'vip'
          : def.speakerKey === 'story.speaker.blogger'
            ? 'blogger'
            : def.speakerKey === 'story.speaker.sniffer'
              ? 'sniffer'
              : def.speakerKey === 'story.speaker.gdpr'
                ? 'gdpr'
                : def.speakerKey === 'story.speaker.streamer'
                  ? 'streamer'
                  : def.speakerKey === 'story.speaker.judge'
                    ? 'judge'
                    : def.speakerKey === 'story.speaker.shark'
                      ? 'shark'
                      : def.speakerKey === 'story.speaker.orbital'
                        ? 'orbital'
                        : def.speakerKey === 'story.speaker.algo'
                          ? 'algo'
                          : def.speakerKey === 'story.speaker.dealer'
                            ? 'dealer'
                            : def.speakerKey === 'story.speaker.titan'
                              ? 'titan'
                              : def.speakerKey === 'story.speaker.taxman'
                                ? 'taxman'
                                : def.speakerKey === 'story.speaker.omega'
                                  ? 'omega'
                                  : 'dev';
  audioExt.playVoice?.(voiceSpeaker);
  if (storyDialogueTimer !== null) window.clearTimeout(storyDialogueTimer);
  storyDialogueTimer = window.setTimeout(() => {
    hideStoryDialogue();
  }, 6400);
}

// ---- Interactive 4-Step First-Run Tutorial ----
let tutorialStep = -1; // -1 = inactive, 0 = build, 1 = wave, 2 = hero, 3 = skill

function isTutorialCompleted(): boolean {
  try {
    return localStorage.getItem(TUTORIAL_STORAGE_KEY) === 'done';
  } catch {
    return false;
  }
}

function markTutorialCompleted(): void {
  try {
    localStorage.setItem(TUTORIAL_STORAGE_KEY, 'done');
  } catch {
    // ignore storage errors
  }
}

function clearTutorialHighlights(): void {
  ui.tutorialPadId = null;
  btnCallWave.classList.remove('tut-highlight');
  heroPill.classList.remove('tut-highlight');
  btnSkillSteal.classList.remove('tut-highlight');
}

function pickTutorialPadId(): string | null {
  const pads = engine.getStage().pads;
  const preferred = pads.find((p) => p.id === 'p2' && !engine.towers.some((tw) => tw.padId === p.id));
  if (preferred) return preferred.id;
  const anyEmpty = pads.find((p) => !engine.towers.some((tw) => tw.padId === p.id));
  return anyEmpty ? anyEmpty.id : null;
}

function renderTutorialCard(): void {
  clearTutorialHighlights();
  if (tutorialStep < 0 || !started || engine.gameOver || !overlayTitle.classList.contains('hidden')) {
    tutorialCard.classList.add('hidden');
    return;
  }

  const lang = engine.lang;
  const stepNum = tutorialStep + 1;
  tutStepBadge.textContent = `${stepNum} / 4`;
  tutTitle.textContent = t(lang, `tut.s${stepNum}t`);
  tutBody.textContent = t(lang, `tut.s${stepNum}b`);
  tutDots.innerHTML = [0, 1, 2, 3]
    .map((i) => `<span class="tut-dot${i < tutorialStep ? ' is-done' : i === tutorialStep ? ' is-current' : ''}"></span>`)
    .join('');

  if (tutorialStep === 0) {
    ui.tutorialPadId = pickTutorialPadId();
    btnTutNext.classList.add('hidden');
  } else if (tutorialStep === 1) {
    btnCallWave.classList.add('tut-highlight');
    btnTutNext.classList.add('hidden');
  } else if (tutorialStep === 2) {
    heroPill.classList.add('tut-highlight');
    btnTutNext.textContent = t(lang, 'tut.next');
    btnTutNext.classList.remove('hidden');
  } else {
    btnSkillSteal.classList.add('tut-highlight');
    btnTutNext.textContent = t(lang, 'tut.done');
    btnTutNext.classList.remove('hidden');
  }

  tutorialCard.classList.remove('hidden');
}

function startTutorial(force = false): void {
  if (!force && isTutorialCompleted()) {
    tutorialStep = -1;
    renderTutorialCard();
    return;
  }
  if (engine.towers.length === 0) tutorialStep = 0;
  else if (engine.waveIndex < 0) tutorialStep = 1;
  else tutorialStep = 2;
  renderTutorialCard();
}

function finishTutorial(showCompleteToast: boolean): void {
  tutorialStep = -1;
  markTutorialCompleted();
  clearTutorialHighlights();
  tutorialCard.classList.add('hidden');
  if (showCompleteToast) {
    showToast(t(engine.lang, 'tut.completeToast'), 'good', 'sparkles');
  }
}

function notifyTutorialEvent(event: 'build' | 'wave' | 'hero' | 'skill'): void {
  if (tutorialStep < 0) return;
  if (tutorialStep === 0 && event === 'build') {
    tutorialStep = 1;
    renderTutorialCard();
  } else if (tutorialStep === 1 && event === 'wave') {
    tutorialStep = 2;
    renderTutorialCard();
  } else if (tutorialStep === 2 && event === 'hero') {
    tutorialStep = 3;
    renderTutorialCard();
  } else if (tutorialStep === 3 && event === 'skill') {
    finishTutorial(true);
  }
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function tAny(lang: Lang, keys: string[], vars?: Record<string, string | number>): string {
  for (const key of keys) {
    const val = t(lang, key, vars);
    if (val !== key) return val;
  }
  return t(lang, keys[0], vars);
}

function resolveTowerTitle(lang: Lang, type: TowerBaseType, branch: TowerBranch, level?: 1 | 2 | 3): string {
  if (type === 'beacon') {
    if (branch === 'a') return tAny(lang, ['tower.beacon.lv3a.name', 'tower.beacon.a.name', 'tower.beacon.name']);
    if (branch === 'b') return tAny(lang, ['tower.beacon.lv3b.name', 'tower.beacon.b.name', 'tower.beacon.name']);
    if (level === 2) return tAny(lang, ['tower.beacon.lv2.name', 'tower.beacon.name']);
    if (level === 1) return tAny(lang, ['tower.beacon.lv1.name', 'tower.beacon.name']);
    return tAny(lang, ['tower.beacon.name', 'tower.beacon.lv1.name']);
  }
  return getTowerTitle(lang, type, branch);
}

function resolveTowerDesc(lang: Lang, type: TowerBaseType, branch: TowerBranch, level?: 1 | 2 | 3): string {
  if (type === 'beacon') {
    if (branch === 'a') return tAny(lang, ['tower.beacon.lv3a.desc', 'tower.beacon.a.desc', 'codex.beacon.desc', 'tower.beacon.lv1.desc']);
    if (branch === 'b') return tAny(lang, ['tower.beacon.lv3b.desc', 'tower.beacon.b.desc', 'codex.beacon.desc', 'tower.beacon.lv1.desc']);
    if (level === 2) return tAny(lang, ['tower.beacon.lv2.desc', 'tower.beacon.desc', 'tower.beacon.lv1.desc']);
    if (level === 1) return tAny(lang, ['tower.beacon.lv1.desc', 'tower.beacon.desc', 'codex.beacon.desc']);
    return tAny(lang, ['codex.beacon.desc', 'tower.beacon.lv1.desc', 'tower.beacon.desc']);
  }
  return getTowerDesc(lang, type, branch);
}

function resolveTowerTag(lang: Lang, type: TowerBaseType, branch: TowerBranch): string {
  if (type === 'beacon') {
    if (branch === 'a') return tAny(lang, ['tower.beacon.a.tag', 'canvas.badge.beacon.a', 'tower.beacon.role']);
    if (branch === 'b') return tAny(lang, ['tower.beacon.b.tag', 'canvas.badge.beacon.b', 'tower.beacon.role']);
    return tAny(lang, ['tower.beacon.role', 'tower.beacon.tag', 'tower.beacon.short']);
  }
  return getTowerTag(lang, type, branch);
}

function formatShortStageCardTitle(fullName: string): string {
  const m = fullName.match(/^([^:：]{1,20})[:：]\s*(.+)$/);
  if (m && m[1] && m[2] && !/^\d{1,2}$/.test(m[1].trim())) {
    return m[2].trim();
  }
  return fullName;
}

function safeIconSvg(
  name: IconName | string,
  opts?: { size?: number; className?: string; strokeWidth?: number; fill?: string },
  fallback: IconName = 'award'
): string {
  return iconSvg(isIconName(name) ? name : fallback, opts);
}

function hydrateStaticIcons(): void {
  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon;
    if (!name || !isIconName(name)) return;
    const size = Number(el.dataset.iconSize) || 16;
    const strokeWidth = el.dataset.iconStroke ? Number(el.dataset.iconStroke) : undefined;
    const className = el.dataset.iconClass || undefined;
    const fill = el.dataset.iconFill || undefined;
    el.innerHTML = iconSvg(name, { size, strokeWidth, className, fill });
  });
}

function renderStarsSvg(earned: number, total = 3, size = 12): string {
  const clamped = Math.max(0, Math.min(total, Math.round(earned)));
  let html = '';
  for (let i = 0; i < total; i++) {
    html +=
      i < clamped
        ? iconSvg('star', { size, className: 'ico-star-filled', fill: 'currentColor', strokeWidth: 2 })
        : iconSvg('star', { size, className: 'ico-star-empty', strokeWidth: 2 });
  }
  return `<span class="stars-row" aria-label="${clamped}/${total}">${html}</span>`;
}

let toastTimeout: number | null = null;
let copyResetTimeout: number | null = null;
let posterResetTimeout: number | null = null;
let posterSaving = false;
let gadgetInspectorActive = false;
let gadgetInspectorKey = '';
let restartArmed = false;
let restartArmTimer: number | null = null;
let resetSaveArmed = false;
let resetSaveArmTimer: number | null = null;
let saveImportBarOpen = false;
let started = false;
let bgmMutedFallback = typeof audioExt.bgmMuted === 'boolean' ? audioExt.bgmMuted : false;
let lastAudioIntensity: 0 | 1 | 2 | -1 = -1;
let lastHeroPortraitKey = '';
let lastHeroStaticKey = '';
let lastHeroStanceKey = '';
let activeHeadlineState: ActiveHeadline | null = null;
let lastHeadlineRenderKey = '';
let lastWaveRenderKey = '';
let lastPausedIconState: boolean | null = null;
let lastMutedIconState: boolean | null = null;
let lastPreviewCacheKey = '';
let lastPoliciesCacheKey = '';
let waveTooltipPinned = false;
let lastUiPointerTs = 0;
let lastResultKind: 'victory' | 'defeat' | 'endless_over' | null = null;
let openPolicyChoices: PolicyChoice[] | null = null;
let pinnedPolicyBadgeId: PolicyId | null = null;
let entityInspectorCacheKey = '';
let entityInspectorChipsHtml = '';
let entityInspectorBadgeHtml = '';
let inspectedTowerId: number | null = null;
let inspectedTowerRenderKey = '';
let radialHoveringBtn = false;
let radialHoveringPriorityBtn = false;
let radialMenuRenderKey = '';
let pausedBeforeHelp = false;
let achievementToastQueue: AchievementDef[] = [];
let activeAchievementToastDef: AchievementDef | null = null;
let achToastHideTimer: number | null = null;
let achToastCleanupTimer: number | null = null;

const knownPolicies = new Map<PolicyId, PolicyChoice>();
for (const p of POLICY_POOL) {
  knownPolicies.set(p.id, p);
}

const ui: RenderUIState = {
  selectedPadId: null,
  hoveredPadId: null,
  targetingMode: 'none',
  mouseX: 640,
  mouseY: 360,
  rallyTowerId: null,
  selectedEntity: null,
  previewRange: null,
};

function setHoveredGadget(val: boolean): void {
  (ui as RenderUIState & { hoveredGadget?: boolean }).hoveredGadget = val;
}

function hideGadgetInspector(): void {
  gadgetInspectorActive = false;
  gadgetInspectorKey = '';
  if (!ui.selectedPadId && !ui.selectedEntity) {
    inspectorCard.classList.add('hidden');
  }
}

function showGadgetInspector(g: NonNullable<GameEngine['stageGadget']>): void {
  const lang = engine.lang;
  const dock: 'left' | 'right' = g.x > LOGICAL_W * 0.52 ? 'left' : 'right';
  const cdSecs = g.cd > 0 ? Math.ceil(g.cd) : 0;
  const activeSecs = g.activeTimer > 0 ? Math.ceil(g.activeTimer) : 0;
  const key = `${g.kind}:${g.cost}:${cdSecs}:${activeSecs}:${dock}:${lang}`;
  if (gadgetInspectorActive && gadgetInspectorKey === key && !inspectorCard.classList.contains('hidden')) {
    inspectorCard.classList.toggle('dock-right-high', dock === 'right' && !waveCallWrap.classList.contains('hidden'));
    return;
  }
  const chips: Array<{ text: string; cls?: string }> = [];
  if (activeSecs > 0) {
    const activeLabel = t(lang, `gadget.${g.kind}.active`);
    const activeText = activeLabel !== `gadget.${g.kind}.active` ? `${escapeHtml(activeLabel)} ` : '';
    const activeIco: IconName =
      g.kind === 'thruster'
        ? 'flame'
        : g.kind === 'killswitch'
          ? 'power'
          : g.kind === 'slot'
            ? 'dices'
            : g.kind === 'zeus'
              ? 'cloudLightning'
              : g.kind === 'freeze'
                ? 'snowflake'
                : g.kind === 'vortex'
                  ? 'orbit'
                  : 'sparkles';
    const activeIcoCls =
      g.kind === 'thruster'
        ? 'ico-amber'
        : g.kind === 'killswitch' || g.kind === 'vortex'
          ? 'ico-purple'
          : g.kind === 'zeus' || g.kind === 'freeze'
            ? 'ico-cyan'
            : 'ico-gold';
    chips.push({
      text: `${iconSvg(activeIco, { size: 12, className: activeIcoCls })} ${activeText}<bdi dir="ltr">${activeSecs}s</bdi>`,
      cls: 'chip-special',
    });
  } else if (cdSecs > 0) {
    chips.push({
      text: `${iconSvg('clock', { size: 12, className: 'ico-amber' })} <bdi dir="ltr">${cdSecs}s</bdi>`,
      cls: 'chip-status',
    });
  } else {
    const readyLabel = t(lang, `gadget.${g.kind}.ready`);
    if (readyLabel !== `gadget.${g.kind}.ready`) {
      const readyIco: IconName =
        g.kind === 'thruster'
          ? 'rocket'
          : g.kind === 'killswitch'
            ? 'power'
            : g.kind === 'slot'
              ? 'dices'
              : g.kind === 'zeus'
                ? 'cloudLightning'
                : g.kind === 'freeze'
                  ? 'snowflake'
                  : g.kind === 'vortex'
                    ? 'orbit'
                    : g.kind === 'champagne'
                      ? 'sparkles'
                      : 'zap';
      const readyIcoCls =
        g.kind === 'thruster' || g.kind === 'zeus' || g.kind === 'freeze'
          ? 'ico-cyan'
          : g.kind === 'killswitch' || g.kind === 'vortex'
            ? 'ico-purple'
            : g.kind === 'champagne' || g.kind === 'slot'
              ? 'ico-gold'
              : 'ico-emerald';
      chips.push({
        text: `${iconSvg(readyIco, { size: 12, className: readyIcoCls })} ${escapeHtml(readyLabel)}`,
        cls: 'chip-vip-safe',
      });
    }
  }
  showInspector(
    escapeHtml(t(lang, `gadget.${g.kind}.name`)),
    escapeHtml(t(lang, `gadget.${g.kind}.desc`)),
    chips,
    `$${g.cost}`,
    dock
  );
  gadgetInspectorActive = true;
  gadgetInspectorKey = key;
}

// ---- HiDPI Canvas Buffer Sync (Contract with visuals worker) ----
function syncCanvasHiDpi(): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(LOGICAL_W * dpr);
  const targetH = Math.round(LOGICAL_H * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
}

function isBgmMuted(): boolean {
  return typeof audioExt.bgmMuted === 'boolean' ? audioExt.bgmMuted : bgmMutedFallback;
}

function setBgmMutedState(muted: boolean): void {
  bgmMutedFallback = muted;
  if (typeof audioExt.setBgmMuted === 'function') {
    audioExt.setBgmMuted(muted);
  } else {
    audioExt.bgmMuted = muted;
  }
}

function syncAudioIntensity(): void {
  if (!started || engine.gameOver) {
    if (lastAudioIntensity !== 0) {
      lastAudioIntensity = 0;
      audioExt.setIntensity?.(0);
    }
    return;
  }
  const hasBoss = engine.enemies.some((e) => e.isBoss);
  const level: 0 | 1 | 2 =
    !engine.waveActive ? 0 : hasBoss || engine.leakAlarm >= 70 ? 2 : 1;
  if (level !== lastAudioIntensity) {
    lastAudioIntensity = level;
    audioExt.setIntensity?.(level);
  }
}

function detectInitialLang(): Lang {
  try {
    const qp = new URLSearchParams(window.location.search).get('lang');
    if (qp && qp.trim()) {
      return normalizeLang(qp);
    }
  } catch {
    // ignore URL parsing errors
  }
  try {
    const siteSaved = localStorage.getItem(SITE_LANG_STORAGE_KEY);
    if (siteSaved && siteSaved.trim()) {
      return normalizeLang(siteSaved);
    }
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && saved.trim()) {
      return normalizeLang(saved);
    }
  } catch {
    // ignore storage restrictions
  }
  // Always default to English unless explicit ?lang= or saved user preference exists
  return 'en';
}

function detectInitialDifficulty(): Difficulty {
  try {
    const saved = localStorage.getItem(DIFFICULTY_STORAGE_KEY);
    if (saved === 'normal' || saved === 'crunch' || saved === 'gdpr') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'normal';
}

function detectInitialStage(): StageId {
  try {
    const saved = localStorage.getItem(STAGE_STORAGE_KEY);
    if (saved && STAGE_ORDER.includes(saved as StageId)) return saved as StageId;
  } catch {
    // ignore storage restrictions
  }
  return STAGE_ORDER[0] ?? 'meadow';
}

function detectInitialHero(): HeroId {
  try {
    const saved = localStorage.getItem(HERO_STORAGE_KEY);
    if (saved && HERO_ORDER.includes(saved as HeroId)) return saved as HeroId;
  } catch {
    // ignore storage restrictions
  }
  return 'theo';
}

function detectInitialIronMode(): boolean {
  try {
    return localStorage.getItem(IRON_MODE_STORAGE_KEY) === '1';
  } catch {
    // ignore storage restrictions
  }
  return false;
}

function detectInitialBossRush(): boolean {
  try {
    return localStorage.getItem(BOSS_RUSH_STORAGE_KEY) === '1';
  } catch {
    // ignore storage restrictions
  }
  return false;
}

function detectInitialRelic(): RelicId {
  try {
    const saved = localStorage.getItem(RELIC_STORAGE_KEY);
    if (saved && RELICS.some((r) => r.id === saved)) return saved as RelicId;
  } catch {
    // ignore storage restrictions
  }
  return RELICS[0]?.id ?? 'golden_mic';
}

let selectedDifficulty: Difficulty = detectInitialDifficulty();
let selectedStageId: StageId = detectInitialStage();
let activeStageAct: StageAct = getActForStage(selectedStageId);
let selectedHeroId: HeroId = detectInitialHero();
let selectedIronMode: boolean = detectInitialIronMode();
let selectedBossRush: boolean = detectInitialBossRush();
let selectedRelicId: RelicId = detectInitialRelic();
let selectedFunMutators: FunMutatorId[] = [];

syncCanvasHiDpi();

function renderHeadlineBanner(headline: ActiveHeadline | null): void {
  activeHeadlineState = headline && headline.timer > 0 ? headline : null;
  if (!activeHeadlineState || !started || engine.gameOver) {
    if (!headlineBanner.classList.contains('hidden')) {
      headlineBanner.classList.add('hidden');
    }
    lastHeadlineRenderKey = '';
    return;
  }
  const lang = engine.lang;
  const secs = Math.max(1, Math.ceil(activeHeadlineState.timer));
  const key = `${activeHeadlineState.id}:${secs}:${lang}`;
  if (key === lastHeadlineRenderKey && !headlineBanner.classList.contains('hidden')) return;
  lastHeadlineRenderKey = key;

  const icoName: IconName =
    activeHeadlineState.id === 'vip_bonus'
      ? 'coins'
      : activeHeadlineState.id === 'bot_sale'
        ? 'zap'
        : 'flame';
  headlineBanner.className = `headline-banner tone-${activeHeadlineState.id}`;
  headlineIco.innerHTML = iconSvg(icoName, { size: 13 });
  headlineKicker.textContent = t(lang, 'headline.kicker');
  headlineText.textContent = t(lang, `headline.${activeHeadlineState.id}`);
  headlineTimer.textContent = `${secs}s`;
}

const engine = new GameEngine({
  onToast: (msg, tone = 'info') => showToast(msg, tone),
  onGameEnd: (kind) => {
    hideStoryDialogue();
    renderHeadlineBanner(null);
    showResultModal(kind);
  },
  onHudDirty: () => {
    refreshHud();
    if (ui.selectedPadId) syncOpenRadialMenu();
  },
  onPolicyDraft: (choices) => openPolicyDraft(choices),
  onAchievement: (def) => handleAchievementUnlocked(def),
  onWaveStart: (stageId, waveNumber) => handleWaveStoryDialogue(stageId, waveNumber),
  onHeadline: (headline) => renderHeadlineBanner(headline),
});

engine.lang = 'en';
engine.setHero(selectedHeroId);
engine.setRelic(selectedRelicId);
engine.setFunMutators(selectedFunMutators);
engine.setIronMode(selectedIronMode);
engine.setBossRushMode(selectedBossRush);
engine.setDailyChallenge(null);
engine.setDifficulty(selectedDifficulty);
engine.setStage(selectedStageId);
const renderer = new GameRenderer(canvas);

function getStageStartGold(
  stageId: StageId,
  diff: Difficulty,
  iron = selectedIronMode,
  bossRush = selectedBossRush
): number {
  const upgrades = loadStarUpgrades();
  const seedBonus = upgrades.seed_cash === 2 ? 65 : upgrades.seed_cash === 1 ? 30 : 0;
  const apexBonus = Math.max(0, getTotalEarnedStars() - 24) * 15;
  const ironBonus = iron ? IRON_START_GOLD_BONUS : 0;
  const relicBonus = selectedRelicId === 'black_card' ? 95 : 0;
  const baseGold = bossRush ? BOSS_RUSH_START_GOLD : getStageConfig(stageId).startingGold;
  const delta = DIFFICULTY_CONFIG[diff].startGold - DIFFICULTY_CONFIG.normal.startGold;
  const rawStart = Math.max(100, baseGold + delta + seedBonus + apexBonus + ironBonus + relicBonus);
  return selectedFunMutators.includes('double_gold') ? rawStart * 2 : rawStart;
}

function updateHeroPickTip(heroId: HeroId = selectedHeroId): void {
  const lang = engine.lang;
  const role = t(lang, `hero.${heroId}.role`);
  const passive = t(lang, `hero.${heroId}.passive`);
  heroPickTip.dataset.hero = heroId;
  heroPickTip.innerHTML = `<span class="hero-tip-role">${escapeHtml(role)}</span><span class="hero-tip-passive">${escapeHtml(passive)}</span>`;
  heroPickTip.title = `${t(lang, `hero.${heroId}.name`)} · ${role} · ${passive}`;
  for (const btn of heroPickBtns) {
    const h = btn.dataset.hero as HeroId | undefined;
    if (!h) continue;
    btn.title = `${t(lang, `hero.${h}.name`)} · ${t(lang, `hero.${h}.role`)} · ${t(lang, `hero.${h}.passive`)}`;
  }
}

function updateDifficultyTip(
  diff: Difficulty = selectedDifficulty,
  preview?: { iron?: boolean; bossRush?: boolean }
): void {
  const lang = engine.lang;
  const showIron = preview?.iron ?? selectedIronMode;
  const showBossRush = preview?.bossRush ?? selectedBossRush;
  const startGold = getStageStartGold(selectedStageId, diff, showIron, showBossRush);
  let text = '';
  if (showBossRush) {
    diffTip.dataset.diff = 'boss_rush';
    const rawRushTip = t(lang, 'bossRush.tip').replace('$780', `$${startGold}`);
    text = showIron ? `${t(lang, 'iron.toggle')} · ${rawRushTip}` : rawRushTip;
  } else if (showIron) {
    diffTip.dataset.diff = 'iron';
    text = `$${startGold} · ${t(lang, 'iron.tip')}`;
  } else {
    diffTip.dataset.diff = diff;
    text = t(lang, `diff.${diff}Tip`, { g: startGold });
  }
  if (selectedFunMutators.length > 0) {
    const sandboxLabel = t(lang, 'mutator.sandboxBadge');
    diffTip.innerHTML = `<span class="diff-sandbox-pill">${iconSvg('flaskConical', { size: 10 })}<span>${escapeHtml(sandboxLabel)}</span></span><span>${escapeHtml(text)}</span>`;
    diffTip.title = `${sandboxLabel} · ${text}`;
  } else {
    diffTip.textContent = text;
    diffTip.title = text;
  }
  btnIronMode.title = t(lang, 'iron.tip');
  btnBossRush.title = t(lang, 'bossRush.tip');
  for (const btn of diffPillBtns) {
    const d = btn.dataset.diff as Difficulty | undefined;
    if (!d) continue;
    btn.title = t(lang, `diff.${d}Tip`, { g: getStageStartGold(selectedStageId, d, selectedIronMode, selectedBossRush) });
  }
}

function updateDailyChallengeButton(): void {
  const lang = engine.lang;
  const cleared = isTodayDailyCleared();
  const dailyState = loadDailyState();
  const today = getTodayDailyChallenge();
  btnDailyChallenge.classList.toggle('is-cleared', cleared);
  if (cleared) {
    dailyStatusBadge.className = 'daily-status-badge is-cleared';
    dailyStatusBadge.innerHTML = iconSvg('check', { size: 11, strokeWidth: 2.8 });
    dailyStatusBadge.setAttribute('aria-label', t(lang, 'daily.clearedBadge'));
  } else {
    dailyStatusBadge.className = 'daily-status-badge is-live';
    dailyStatusBadge.innerHTML = '<span class="daily-flame-dot" aria-hidden="true"></span>';
    dailyStatusBadge.removeAttribute('aria-label');
  }
  btnDailyChallenge.title = `${t(lang, 'daily.kicker', { date: today.dateKey })} · ${t(lang, 'daily.streak', { n: dailyState.streak })}`;
}

function renderStageTeaser(stageId: StageId = selectedStageId): void {
  const lang = engine.lang;
  const icoName = STAGE_ICONS[stageId] ?? 'sun';
  const icoCls = STAGE_ICON_COLORS[stageId] ?? 'ico-gold';
  const tagText = t(lang, `stage.${stageId}.tag`);
  const teaserText = t(lang, `stage.${stageId}.teaser`);
  stageTeaser.dataset.stage = stageId;
  stageTeaser.innerHTML = `<span class="stage-teaser-tag">${iconSvg(icoName, { size: 12, className: icoCls })}<span>${escapeHtml(tagText)}</span></span><span class="stage-teaser-hook">${escapeHtml(teaserText)}</span>`;
}

function isStageCleared(id: StageId): boolean {
  const cfg = getStageConfig(id);
  const best = loadStageBestRecord(id);
  return Boolean(best && best.wave >= cfg.waves.length && best.stars >= 1);
}

function getTrilogyClearedCount(): number {
  return STAGE_ORDER.reduce((acc, id) => acc + (isStageCleared(id) ? 1 : 0), 0);
}

function isTrilogyComplete(): boolean {
  return STAGE_ORDER.length > 0 && STAGE_ORDER.every((id) => isStageCleared(id));
}

function updateLoadoutSummary(): void {
  const lang = engine.lang;
  const stageIco = STAGE_ICONS[selectedStageId] ?? 'sun';
  const stageCls = STAGE_ICON_COLORS[selectedStageId] ?? 'ico-gold';
  const stageName = t(lang, `stage.${selectedStageId}.name`);
  const heroMeta = HERO_UI_META[selectedHeroId];
  const heroName = t(lang, `hero.${selectedHeroId}.name`);
  const diffName = t(lang, `diff.${selectedDifficulty}`);
  const relicName = t(lang, `relic.${selectedRelicId}.name`);

  summaryStageIco.innerHTML = iconSvg(stageIco, { size: 13, className: stageCls });
  summaryStageName.textContent = stageName;
  summaryHeroAvatar.src = heroMeta.avatar;
  summaryHeroName.textContent = heroName;
  summaryDiffName.textContent = diffName;

  const flags: string[] = [];
  if (selectedIronMode) {
    flags.push(
      `<span class="loadout-sum-flag is-iron">${iconSvg('shieldAlert', { size: 10 })}<span>${escapeHtml(t(lang, 'iron.toggle'))}</span></span>`
    );
  }
  if (selectedBossRush) {
    flags.push(
      `<span class="loadout-sum-flag is-rush">${iconSvg('crown', { size: 10 })}<span>${escapeHtml(t(lang, 'bossRush.toggle'))}</span></span>`
    );
  }
  if (selectedFunMutators.length > 0) {
    flags.push(
      `<span class="loadout-sum-flag is-sandbox">${iconSvg('flaskConical', { size: 10 })}<span>${escapeHtml(t(lang, 'mutator.sandboxBadge'))}</span></span>`
    );
  }
  summaryModeFlags.innerHTML = flags.join('');
  summaryModeFlags.classList.toggle('hidden', flags.length === 0);
  btnOpenLoadout.title = `${stageName} · ${heroName} · ${relicName} · ${diffName}`;
}

function updateTitleBestRecord(): void {
  updateLoadoutSummary();
}

function getActStarProgress(act: StageAct): { earned: number; max: number } {
  const list = STAGE_ACTS[act];
  let earned = 0;
  for (const id of list) {
    const best = loadStageBestRecord(id);
    if (best && best.stars > 0) {
      earned += Math.min(3, Math.max(0, best.stars));
    }
  }
  return { earned, max: list.length * 3 };
}

function renderStagePicker(): void {
  const lang = engine.lang;
  const selectedAct = getActForStage(selectedStageId);
  const actTabsHtml = ([1, 2, 3] as const)
    .map((act) => {
      const isActive = activeStageAct === act;
      const hasSelected = selectedAct === act;
      const prog = getActStarProgress(act);
      const actLabel = t(lang, `act.${act}`);
      const actDays = t(lang, `act.days${act}`);
      return `
        <button
          class="act-tab${isActive ? ' active' : ''}${hasSelected ? ' has-selected' : ''}"
          type="button"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          data-act="${act}"
        >
          <span class="act-tab-label">${escapeHtml(actLabel)}</span>
          <span class="act-tab-days">${escapeHtml(actDays)}</span>
          <span class="act-tab-stars" dir="ltr">${iconSvg('star', { size: 10, className: prog.earned > 0 ? 'ico-star-filled' : 'ico-star-empty', fill: prog.earned > 0 ? 'currentColor' : 'none', strokeWidth: 2.2 })}<span>${prog.earned}/${prog.max}</span></span>
        </button>`;
    })
    .join('');

  const actStages = STAGE_ACTS[activeStageAct];
  const cardsHtml = actStages.map((id) => {
    const idx = STAGE_ORDER.indexOf(id);
    const cfg = getStageConfig(id);
    const isActive = id === selectedStageId;
    const icoName = STAGE_ICONS[id] ?? 'map';
    const icoCls = STAGE_ICON_COLORS[id] ?? 'ico-gold';
    const name = t(lang, `stage.${id}.name`);
    const shortName = formatShortStageCardTitle(name);
    const dayLabel = t(lang, 'stage.num', { n: idx >= 0 ? idx + 1 : 1 });
    const tag = t(lang, `stage.${id}.tag`);
    const best = loadStageBestRecord(id);
    const totalWaves = cfg.waves.length;

    let recordHtml = '';
    let recordCls = 'is-empty';
    if (best && best.wave >= totalWaves && best.stars > 0) {
      const starsHtml = renderStarsSvg(best.stars, 3, 10);
      recordHtml =
        best.wave > totalWaves
          ? `${starsHtml}<span class="stage-endless-pip" dir="ltr">${iconSvg('infinity', { size: 10, className: 'ico-cyan' })}${best.wave}</span>`
          : starsHtml;
      recordCls = 'is-cleared';
    } else if (best && best.wave > 0) {
      recordHtml = `<span dir="ltr">${escapeHtml(t(lang, 'canvas.waveFmt', { n: best.wave }))}</span>`;
      recordCls = 'is-progress';
    } else {
      recordHtml = renderStarsSvg(0, 3, 9);
      recordCls = 'is-empty';
    }

    const goldVal = getStageStartGold(id, selectedDifficulty, selectedIronMode, selectedBossRush);
    const ironCleared = loadStageIronCleared(id);
    const bossRushCleared = loadStageBossRushCleared(id);
    const ironCrestHtml = ironCleared
      ? `<span class="stage-iron-crest" title="${escapeHtml(t(lang, 'iron.clearedTag'))}" aria-label="${escapeHtml(t(lang, 'iron.clearedTag'))}">${iconSvg('shieldAlert', { size: 10, strokeWidth: 2.3 })}</span>`
      : '';
    const bossRushCrestHtml = bossRushCleared
      ? `<span class="stage-rush-crest" title="${escapeHtml(t(lang, 'bossRush.clearedTag'))}" aria-label="${escapeHtml(t(lang, 'bossRush.clearedTag'))}">${iconSvg('crown', { size: 10, strokeWidth: 2.3 })}</span>`
      : '';

    return `
      <button
        class="stage-card stage-card-minimal${isActive ? ' active' : ''}${ironCleared ? ' is-iron-cleared' : ''}${bossRushCleared ? ' is-rush-cleared' : ''}"
        type="button"
        role="radio"
        aria-checked="${isActive ? 'true' : 'false'}"
        aria-label="${escapeHtml(name)}"
        data-stage="${id}"
        title="${escapeHtml(name)} (${escapeHtml(tag)}, $${goldVal})"
      >
        <div class="stage-card-top">
          <span class="stage-num-pill">${escapeHtml(dayLabel)}</span>
          <span class="stage-card-top-right">
            ${ironCrestHtml}
            ${bossRushCrestHtml}
            <span class="stage-card-ico ${icoCls}">${iconSvg(icoName, { size: 13 })}</span>
          </span>
        </div>
        <div class="stage-card-title">
          <span class="stage-card-title-name">${escapeHtml(shortName)}</span>
        </div>
        <span class="stage-record ${recordCls}">${recordHtml}</span>
      </button>`;
  }).join('');

  stagePicker.innerHTML = `<div class="act-switcher" role="tablist" aria-label="Campaign Acts">${actTabsHtml}</div><div class="stage-grid">${cardsHtml}</div>`;
  renderStageTeaser(selectedStageId);
}

function applyStage(id: StageId, persist = true): void {
  selectedStageId = id;
  activeStageAct = getActForStage(id);
  if (persist) {
    try {
      localStorage.setItem(STAGE_STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }
  hideHudTooltip();
  closeRadialMenu();
  cancelTargeting();
  clearSelectedEntity();
  disarmRestart();
  lastPreviewCacheKey = '';
  lastPoliciesCacheKey = '';
  engine.setDailyChallenge(null);
  engine.setHero(selectedHeroId);
  engine.setRelic(selectedRelicId);
  engine.setFunMutators(selectedFunMutators);
  engine.setIronMode(selectedIronMode);
  engine.setBossRushMode(selectedBossRush);
  engine.setDifficulty(selectedDifficulty);
  audioExt.setStageTheme?.(id);
  engine.setStage(id);
  renderStagePicker();
  updateTitleBestRecord();
  updateHeroPickTip(selectedHeroId);
  updateRelicChip();
  updateDifficultyTip(selectedDifficulty);
  refreshHud();
}

function applyRelic(id: RelicId, persist = true): void {
  selectedRelicId = id;
  engine.setRelic(id);
  if (persist) {
    try {
      localStorage.setItem(RELIC_STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }
  updateRelicChip();
  renderStagePicker();
  updateDifficultyTip(selectedDifficulty);
  updateLoadoutSummary();
  if (!relicPopover.classList.contains('hidden')) {
    renderRelicPopover();
  }
  refreshHud();
}

function updateSandboxIndicators(): void {
  tabCareerSandboxDot.classList.toggle('hidden', selectedFunMutators.length === 0);
}

function toggleFunMutator(id: FunMutatorId): void {
  if (selectedFunMutators.includes(id)) {
    selectedFunMutators = selectedFunMutators.filter((m) => m !== id);
  } else {
    selectedFunMutators = [...selectedFunMutators, id];
  }
  engine.setFunMutators(selectedFunMutators);
  updateSandboxIndicators();
  renderCareerLabPanel();
  renderStagePicker();
  updateDifficultyTip(selectedDifficulty);
  updateLoadoutSummary();
  refreshHud();
}

function applyHero(id: HeroId, persist = true): void {
  selectedHeroId = id;
  engine.setHero(id);
  if (persist) {
    try {
      localStorage.setItem(HERO_STORAGE_KEY, id);
    } catch {
      // ignore storage errors
    }
  }
  for (const btn of heroPickBtns) {
    const isActive = btn.dataset.hero === id;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
  }
  updateHeroPickTip(id);
  updateLoadoutSummary();
  syncHeroHudStatic(true);
  refreshHud();
}

function applyIronMode(on: boolean, persist = true): void {
  selectedIronMode = on;
  engine.setIronMode(on);
  if (persist) {
    try {
      localStorage.setItem(IRON_MODE_STORAGE_KEY, on ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }
  btnIronMode.classList.toggle('active', on);
  btnIronMode.setAttribute('aria-pressed', on ? 'true' : 'false');
  difficultyPicker.classList.toggle('is-iron', on);
  renderStagePicker();
  updateDifficultyTip(selectedDifficulty);
  updateLoadoutSummary();
  refreshHud();
}

function applyBossRushMode(on: boolean, persist = true): void {
  selectedBossRush = on;
  engine.setBossRushMode(on);
  if (persist) {
    try {
      localStorage.setItem(BOSS_RUSH_STORAGE_KEY, on ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }
  btnBossRush.classList.toggle('active', on);
  btnBossRush.setAttribute('aria-pressed', on ? 'true' : 'false');
  difficultyPicker.classList.toggle('is-boss-rush', on);
  renderStagePicker();
  updateDifficultyTip(selectedDifficulty);
  updateLoadoutSummary();
  refreshHud();
}

function applyDifficulty(diff: Difficulty, persist = true): void {
  selectedDifficulty = diff;
  engine.setDifficulty(diff);
  if (persist) {
    try {
      localStorage.setItem(DIFFICULTY_STORAGE_KEY, diff);
    } catch {
      // ignore storage errors
    }
  }
  for (const btn of diffPillBtns) {
    const isActive = btn.dataset.diff === diff;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
  }
  renderStagePicker();
  updateDifficultyTip(diff);
  updateLoadoutSummary();
}

function disarmRestart(): void {
  restartArmed = false;
  if (restartArmTimer !== null) {
    window.clearTimeout(restartArmTimer);
    restartArmTimer = null;
  }
  btnRestart.classList.remove('is-armed');
}

function disarmResetSave(): void {
  resetSaveArmed = false;
  if (resetSaveArmTimer !== null) {
    window.clearTimeout(resetSaveArmTimer);
    resetSaveArmTimer = null;
  }
  const resetBtn = achievementsContent.querySelector<HTMLButtonElement>('#btn-reset-save');
  if (resetBtn) {
    resetBtn.classList.remove('is-armed');
    resetBtn.innerHTML = `${iconSvg('trash2', { size: 13 })}<span>${escapeHtml(t(engine.lang, 'career.resetBtn'))}</span>`;
  }
}

function restartCurrentStage(showRestartToast = true): void {
  disarmRestart();
  hideHudTooltip();
  hideStoryDialogue();
  renderHeadlineBanner(null);
  lastResultKind = null;
  overlayResult.classList.add('hidden');
  closeHelpModal();
  closePolicyDraft();
  closeRadialMenu();
  cancelTargeting();
  clearSelectedEntity();
  waveTooltipPinned = false;
  wavePreviewTooltip.classList.add('hidden');
  lastPreviewCacheKey = '';
  lastPoliciesCacheKey = '';
  if (activeRunDaily) {
    engine.setBossRushMode(false);
    engine.setIronMode(false);
    engine.setFunMutators([]);
    engine.setRelic(selectedRelicId);
    engine.setDailyChallenge(activeRunDaily);
    engine.setHero(activeRunDaily.heroId);
    engine.setDifficulty(activeRunDaily.difficulty);
    engine.setStage(activeRunDaily.stageId);
  } else {
    engine.setDailyChallenge(null);
    engine.setHero(selectedHeroId);
    engine.setRelic(selectedRelicId);
    engine.setFunMutators(selectedFunMutators);
    engine.setIronMode(selectedIronMode);
    engine.setBossRushMode(selectedBossRush);
    engine.setDifficulty(selectedDifficulty);
    engine.reset();
  }
  audioExt.setStageTheme?.(engine.stageId);
  audioExt.startBgm?.();
  lastAudioIntensity = -1;
  applyLanguage();
  if (showRestartToast) {
    const stage = engine.getStage();
    const stageName = t(engine.lang, `stage.${stage.id}.name`);
    showToast(t(engine.lang, 'hud.restarted', { name: stageName }), 'info', 'rotateCcw');
  }
}

window.addEventListener('resize', () => {
  syncCanvasHiDpi();
  if (ui.selectedPadId) renderRadialMenu(ui.selectedPadId);
});

function showToast(
  msg: string,
  tone: 'info' | 'warn' | 'good' | 'purple' = 'info',
  iconOverride?: IconName
): void {
  const icoName: IconName =
    iconOverride ??
    (tone === 'warn'
      ? 'alertTriangle'
      : tone === 'good'
        ? 'sparkles'
        : tone === 'purple'
          ? 'database'
          : 'megaphone');
  const icoCls =
    tone === 'warn'
      ? 'ico-crimson'
      : tone === 'good'
        ? 'ico-gold'
        : tone === 'purple'
          ? 'ico-purple'
          : 'ico-cyan';
  bannerToast.innerHTML = `${iconSvg(icoName, { size: 15, className: icoCls })}<span class="toast-msg">${escapeHtml(msg)}</span>`;
  bannerToast.className = `tone-${tone}`;
  if (toastTimeout !== null) window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    bannerToast.classList.add('hidden');
  }, 3200);
}

let langSwitchSeq = 0;

async function setLanguage(
  rawCode: string,
  opts: { persist?: boolean; syncUrl?: boolean } = {}
): Promise<void> {
  const { persist = true, syncUrl = true } = opts;
  const code = normalizeLang(rawCode);
  const seq = ++langSwitchSeq;
  await loadLocale(code);
  if (seq !== langSwitchSeq) return;
  engine.lang = code;
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, code);
      localStorage.setItem(SITE_LANG_STORAGE_KEY, code);
    } catch {
      // ignore storage restrictions
    }
  }
  if (syncUrl) {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('lang') !== code) {
        url.searchParams.set('lang', code);
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // ignore restricted history environments
    }
  }
  applyLanguage();
}

function applyLanguage(): void {
  const lang = engine.lang;
  const meta = getLangMeta(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = 'ltr';
  stageWrap.dir = 'ltr';
  canvas.dir = 'ltr';

  for (const el of RTL_TEXT_CONTAINERS) {
    el.dir = meta.dir;
  }

  hudLangCode.textContent = meta.short;
  titleLangName.textContent = meta.name;
  const langLabel = t(lang, 'title.langLabel');
  btnLangHud.title = `${langLabel}: ${meta.name}`;
  btnLangHud.setAttribute('aria-label', `${langLabel}: ${meta.name}`);
  btnLangTitle.title = langLabel;
  btnLangTitle.setAttribute('aria-label', `${langLabel}: ${meta.name}`);
  if (!langPopover.classList.contains('hidden')) {
    renderLangPopover();
  }
  updateRelicChip();
  if (!relicPopover.classList.contains('hidden')) {
    renderRelicPopover();
    positionRelicPopover();
  }
  btnBackSite.href = `../?lang=${encodeURIComponent(lang)}`;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(lang, key);
  });

  statHpWrap.title = t(lang, 'hud.hpTip');
  statGoldWrap.title = t(lang, 'hud.goldTip');
  statWaveWrap.title = t(lang, 'hud.waveTip');
  alarmLabel.textContent = t(lang, 'hud.alarm');
  btnSpeed.title = t(lang, 'hud.speedTip');
  btnAutoWave.title = t(lang, 'hud.autoWaveTip');
  btnAutoWave.setAttribute('aria-label', t(lang, 'hud.autoWaveTip'));
  btnPause.title = t(lang, 'hud.pauseTip');
  btnRestart.title = t(lang, 'hud.restartTip');
  btnMusic.title = t(lang, 'hud.musicTip');
  btnMute.title = t(lang, 'hud.muteTip');
  btnHelp.title = t(lang, 'hud.helpTip');
  btnTitleHelp.title = t(lang, 'hud.helpTip');
  btnTitleHelp.setAttribute('aria-label', t(lang, 'hud.helpTip'));

  renderStagePicker();
  updateTitleBestRecord();

  const guideIcons: Array<{ ico: IconName; cls: string }> = [
    { ico: 'briefcase', cls: 'ico-gold' },
    { ico: 'sparkles', cls: 'ico-purple' },
    { ico: 'swords', cls: 'ico-cyan' },
  ];
  helpContent.innerHTML = [1, 2, 3]
    .map((i) => {
      const g = guideIcons[i - 1];
      return `
      <div class="help-box">
        <h3><span class="help-box-ico ${g.cls}">${iconSvg(g.ico, { size: 15 })}</span><span>${escapeHtml(t(lang, `help.sec${i}t`))}</span></h3>
        <p>${escapeHtml(t(lang, `help.sec${i}b`))}</p>
      </div>`;
    })
    .join('') + `
      <div class="help-box help-box-synergy">
        <h3><span class="help-box-ico ico-gold">${iconSvg('zap', { size: 15 })}</span><span>${escapeHtml(t(lang, 'help.synergyTitle'))}</span></h3>
        <p>${escapeHtml(t(lang, 'help.synergyBody'))}</p>
      </div>`;

  const autoWaveShortLabel = t(lang, 'hud.autoWaveTip').replace(/\s*\[A\]\s*$/i, '');
  const hotkeysList: Array<[string, string]> = [
    ['1-4', t(lang, 'hotkey.skills')],
    ['Q-T', t(lang, 'help.keyBuild')],
    ['Space', t(lang, 'hotkey.pause')],
    ['F', t(lang, 'hotkey.speed')],
    ['A', autoWaveShortLabel],
    ['N', t(lang, 'hotkey.wave')],
    ['R', t(lang, 'hotkey.restart')],
    ['M', t(lang, 'hotkey.mute')],
    ['Esc', t(lang, 'hotkey.cancel')],
  ];
  helpHotkeys.innerHTML = `
    <span class="hotkey-strip-label">${iconSvg('keyboard', { size: 14, className: 'ico-gold' })}<span>${escapeHtml(t(lang, 'hotkey.title'))}</span></span>
    <div class="hotkey-list">
      ${hotkeysList
        .map(
          ([k, lbl]) =>
            `<span class="hotkey-item"><kbd class="hotkey-kbd">${k}</kbd><span>${escapeHtml(lbl)}</span></span>`
        )
        .join('')}
    </div>
  `;

  renderFieldCodex();
  updateAchievementIndicators();
  renderAchievementsWall();
  updateStarUpgradeIndicators();
  renderStarUpgradesPanel();
  updateSandboxIndicators();
  renderCareerLabPanel();
  refreshActiveAchievementToastLang();
  updateHeroPickTip(selectedHeroId);
  updateDifficultyTip(selectedDifficulty);
  updateDailyChallengeButton();
  syncHeroHudStatic(true);
  if (activeHeadlineState) {
    lastHeadlineRenderKey = '';
    renderHeadlineBanner(activeHeadlineState);
  }

  lastPreviewCacheKey = '';
  lastPoliciesCacheKey = '';
  refreshHud();
  if (openPolicyChoices && !overlayPolicy.classList.contains('hidden')) {
    renderPolicyChoices(openPolicyChoices);
  }
  if (ui.selectedPadId) renderRadialMenu(ui.selectedPadId);
  else if (ui.selectedEntity) refreshSelectedEntityInspector();
  if (!overlayResult.classList.contains('hidden') && lastResultKind) {
    renderResultModalContent(lastResultKind);
  }
  if (!overlayPrologue.classList.contains('hidden')) {
    renderPrologueActionText();
  }
  if (!overlayChapter.classList.contains('hidden') && activeChapterStageId) {
    renderChapterBriefingContent(activeChapterStageId);
  }
  if (activeStoryCutIn && !storyDialogue.classList.contains('hidden')) {
    renderActiveStoryDialogue();
  }
  updateTargetingHint();
  renderTutorialCard();
  refreshActiveHudTooltip();
}

// ---- Visual Field Codex, Satirical Achievements Wall & Star Upgrades inside Help Modal ----

type HelpModalTab = 'guide' | 'codex' | 'achievements' | 'upgrades' | 'career';

function setHelpTab(tab: HelpModalTab): void {
  const isGuide = tab === 'guide';
  const isCodex = tab === 'codex';
  const isAch = tab === 'achievements';
  const isUpg = tab === 'upgrades';
  const isCareer = tab === 'career';
  tabHelpGuide.classList.toggle('active', isGuide);
  tabHelpGuide.setAttribute('aria-selected', isGuide ? 'true' : 'false');
  tabHelpCodex.classList.toggle('active', isCodex);
  tabHelpCodex.setAttribute('aria-selected', isCodex ? 'true' : 'false');
  tabHelpAchievements.classList.toggle('active', isAch);
  tabHelpAchievements.setAttribute('aria-selected', isAch ? 'true' : 'false');
  tabHelpUpgrades.classList.toggle('active', isUpg);
  tabHelpUpgrades.setAttribute('aria-selected', isUpg ? 'true' : 'false');
  tabHelpCareer.classList.toggle('active', isCareer);
  tabHelpCareer.setAttribute('aria-selected', isCareer ? 'true' : 'false');
  helpPanelGuide.classList.toggle('hidden', !isGuide);
  helpPanelCodex.classList.toggle('hidden', !isCodex);
  helpPanelAchievements.classList.toggle('hidden', !isAch);
  helpPanelUpgrades.classList.toggle('hidden', !isUpg);
  helpPanelCareer.classList.toggle('hidden', !isCareer);
  if (isAch) {
    updateAchievementIndicators();
    renderAchievementsWall();
  } else {
    disarmResetSave();
  }
  if (isUpg) {
    updateStarUpgradeIndicators();
    renderStarUpgradesPanel();
  }
  if (isCareer) {
    updateSandboxIndicators();
    renderCareerLabPanel();
  } else {
    saveImportBarOpen = false;
  }
}

function openHelpModal(tab?: HelpModalTab): void {
  disarmRestart();
  closeRelicPopover(false);
  hideHudTooltip();
  if (overlayHelp.classList.contains('hidden')) {
    pausedBeforeHelp = engine.paused;
  }
  if (started) {
    engine.paused = true;
  }
  if (tab) {
    setHelpTab(tab);
  } else {
    updateAchievementIndicators();
    renderAchievementsWall();
    updateStarUpgradeIndicators();
    renderStarUpgradesPanel();
    updateSandboxIndicators();
    renderCareerLabPanel();
  }
  overlayHelp.classList.remove('hidden');
  refreshHud();
}

function updateStarUpgradeIndicators(): void {
  const lang = engine.lang;
  const state: StarUpgradeState = loadStarUpgrades();
  const earned = getTotalEarnedStars();
  const maxStars = STAGE_ORDER.length * 3;
  const avail = getAvailableStars(state);

  titleStarCount.textContent = `${earned} / ${maxStars}`;
  btnTitleUpgrades.title = t(lang, 'upgrades.starsAvail', { avail, total: earned });
  btnTitleUpgrades.classList.toggle('has-unspent', avail > 0);
  btnTitleUpgrades.classList.toggle('is-complete', maxStars > 0 && earned >= maxStars);

  tabUpgradesBadge.textContent = avail > 0 ? `+${avail}` : '';
  tabUpgradesBadge.classList.toggle('hidden', avail <= 0);
}

function renderStarUpgradesPanel(): void {
  const lang = engine.lang;
  const state: StarUpgradeState = loadStarUpgrades();
  const earned = getTotalEarnedStars();
  const spent = getSpentStars(state);
  const avail = getAvailableStars(state);
  const maxStars = STAGE_ORDER.length * 3;

  const cardsHtml = STAR_UPGRADES.map((def) => {
    const lv = state[def.id] ?? 0;
    const maxed = lv >= def.maxLevel;
    const nextCost: number = lv === 0 ? def.costs[0] : lv === 1 ? def.costs[1] : 0;
    const canBuy = !maxed && avail >= nextCost;
    const accentCls = UPGRADE_ACCENTS[def.id] ?? 'ico-gold';
    const title = t(lang, `upgrade.${def.id}.title`);
    const desc = t(lang, `upgrade.${def.id}.desc`);
    const lvText = t(lang, 'upgrades.lv', { cur: lv, max: def.maxLevel });

    const pipsHtml = Array.from({ length: def.maxLevel }, (_, idx) => {
      const filled = idx < lv;
      return `<span class="upgrade-pip${filled ? ' is-filled' : ''}" aria-hidden="true">${iconSvg('star', {
        size: 11,
        fill: filled ? 'currentColor' : 'none',
        strokeWidth: 2.2,
      })}</span>`;
    }).join('');

    let btnHtml = '';
    if (maxed) {
      btnHtml = `<button type="button" class="upgrade-buy-btn is-maxed" disabled>${iconSvg('check', {
        size: 13,
        strokeWidth: 2.6,
      })}<span>${escapeHtml(t(lang, 'upgrades.maxed'))}</span></button>`;
    } else if (canBuy) {
      btnHtml = `<button type="button" class="upgrade-buy-btn is-buyable" data-upgrade-id="${def.id}">${iconSvg('star', {
        size: 13,
        fill: 'currentColor',
        strokeWidth: 2,
      })}<span>${escapeHtml(t(lang, 'upgrades.buy', { cost: nextCost }))}</span></button>`;
    } else {
      const need = Math.max(1, nextCost - avail);
      btnHtml = `<button type="button" class="upgrade-buy-btn is-locked" data-upgrade-id="${def.id}" disabled>${iconSvg('lock', {
        size: 12,
        strokeWidth: 2.3,
      })}<span>${escapeHtml(t(lang, 'upgrades.needStars', { n: need }))}</span></button>`;
    }

    const cardStateCls = maxed ? 'is-maxed' : lv > 0 ? 'is-lv1' : '';
    return `
      <article class="upgrade-card ${cardStateCls}${canBuy ? ' is-affordable' : ''}" data-upgrade-id="${def.id}">
        <div class="upgrade-card-top">
          <div class="upgrade-icon-badge ${accentCls}">${safeIconSvg(def.icon, { size: 21, strokeWidth: 2.1 })}</div>
          <div class="upgrade-head">
            <div class="upgrade-title-row">
              <span class="upgrade-title">${escapeHtml(title)}</span>
              <span class="upgrade-lv-badge" dir="ltr">${escapeHtml(lvText)}</span>
            </div>
            <div class="upgrade-pips">${pipsHtml}</div>
          </div>
        </div>
        <p class="upgrade-desc">${escapeHtml(desc)}</p>
        <div class="upgrade-foot">${btnHtml}</div>
      </article>`;
  }).join('');

  const apexStars = typeof getApexStars === 'function' ? getApexStars() : Math.max(0, earned - 24);
  const apexMax = Math.max(1, maxStars - 24);
  const apexDmg = apexStars * 3;
  const apexGold = apexStars * 15;
  const apexHintText = t(lang, 'upgrades.apexHint');
  const apexPillHtml =
    earned >= 24
      ? `<span class="upgrades-apex-pill is-active" title="${escapeHtml(apexHintText)}">${iconSvg('crown', { size: 11, className: 'ico-gold' })}<span>${escapeHtml(
          tAny(lang, ['upgrades.apexBadge', 'upgrades.apexFmt'], { n: apexStars, max: apexMax, dmg: apexDmg, g: apexGold })
        )}</span></span>`
      : `<span class="upgrades-apex-pill is-preview" title="${escapeHtml(apexHintText)}">${iconSvg('crown', { size: 11, className: 'ico-gold' })}<span>${escapeHtml(apexHintText)}</span></span>`;

  upgradesContent.innerHTML = `
    <div class="upgrades-header">
      <div class="upgrades-header-top">
        <div class="upgrades-title-group">
          <span class="upgrades-header-title">${iconSvg('star', { size: 16, className: 'ico-star-filled', fill: 'currentColor' })}<span>${escapeHtml(t(lang, 'upgrades.title'))}</span></span>
          <span class="upgrades-star-pill" dir="ltr">
            ${iconSvg('star', { size: 13, className: 'ico-star-filled', fill: 'currentColor' })}
            <span>${escapeHtml(t(lang, 'upgrades.starsAvail', { avail, total: earned }))}</span>
            <span class="upgrades-series-cap">(${earned}/${maxStars})</span>
          </span>
          ${apexPillHtml}
        </div>
        <button type="button" class="upgrades-reset-btn" id="btn-reset-stars"${spent === 0 ? ' disabled' : ''}>
          ${iconSvg('rotateCcw', { size: 13 })}
          <span>${escapeHtml(t(lang, 'upgrades.reset'))}</span>
        </button>
      </div>
      <p class="upgrades-hint">${escapeHtml(t(lang, 'upgrades.hint'))}</p>
    </div>
    <div class="upgrades-grid">${cardsHtml}</div>
  `;
}

function closeHelpModal(): void {
  if (overlayHelp.classList.contains('hidden')) return;
  disarmResetSave();
  saveImportBarOpen = false;
  overlayHelp.classList.add('hidden');
  if (started && overlayPolicy.classList.contains('hidden')) {
    engine.paused = pausedBeforeHelp;
  }
  refreshHud();
}

function getUnlockedAchievementSet(): Set<AchievementId> {
  const list = Array.isArray(engine.unlockedAchievements) ? engine.unlockedAchievements : [];
  return new Set<AchievementId>(list);
}

function updateAchievementIndicators(): void {
  const lang = engine.lang;
  const unlocked = getUnlockedAchievementSet();
  const total = ACHIEVEMENTS.length;
  const count = ACHIEVEMENTS.reduce((acc, def) => acc + (unlocked.has(def.id) ? 1 : 0), 0);

  titleAchCount.textContent = `${count} / ${total}`;
  btnTitleAchievements.title = t(lang, 'ach.titlePillTip', { n: count, total });
  btnTitleAchievements.classList.toggle('is-complete', total > 0 && count >= total);
  tabAchLabel.textContent = t(lang, 'help.tabAchievements', { n: count, total });
}

function renderCareerLabPanel(): void {
  const lang = engine.lang;
  const raw = loadCareerStats() as Partial<CareerStats>;
  const totalRuns = raw.totalRuns ?? raw.runsFinished ?? 0;
  const totalWins = raw.totalWins ?? raw.victories ?? 0;
  const totalKills = raw.totalKills ?? raw.totalBlocked ?? 0;
  const totalVips = raw.totalVips ?? raw.totalVipsEscorted ?? 0;
  const totalCash = raw.totalCash ?? raw.totalGoldStolen ?? 0;
  const maxEndlessWave = raw.maxEndlessWave ?? raw.bestEndlessWave ?? 0;
  const maxCombo = raw.maxCombo ?? 0;
  const heroPlays = raw.heroPlays ?? {};

  const totalStages = STAGE_ORDER.length;
  const ironClears = STAGE_ORDER.reduce((acc, id) => acc + (loadStageIronCleared(id) ? 1 : 0), 0);
  const rushClears = STAGE_ORDER.reduce((acc, id) => acc + (loadStageBossRushCleared(id) ? 1 : 0), 0);

  let favHero: HeroId = selectedHeroId;
  let favCount = -1;
  for (const hid of HERO_ORDER) {
    const plays = heroPlays[hid] ?? 0;
    if (plays > favCount && plays > 0) {
      favCount = plays;
      favHero = hid;
    }
  }
  const favHeroMeta = HERO_UI_META[favHero] ?? HERO_UI_META.theo;
  const favHeroName = t(lang, `hero.${favHero}.name`);

  const endlessDisplay = maxEndlessWave > 0 ? t(lang, 'canvas.waveFmt', { n: maxEndlessWave }) : '-';
  const comboDisplay = maxCombo > 0 ? `x${maxCombo}` : '-';

  const statTiles: Array<{ val: string; lbl: string; tone: string; ico: IconName; icoCls: string }> = [
    { val: `${totalWins} / ${totalRuns}`, lbl: t(lang, 'career.wins'), tone: 'tone-gold', ico: 'trophy', icoCls: 'ico-gold' },
    { val: totalKills.toLocaleString(), lbl: t(lang, 'career.kills'), tone: 'tone-cyan', ico: 'swords', icoCls: 'ico-cyan' },
    { val: totalVips.toLocaleString(), lbl: t(lang, 'career.vips'), tone: 'tone-gold', ico: 'briefcase', icoCls: 'ico-gold' },
    { val: `$${totalCash.toLocaleString()}`, lbl: t(lang, 'career.cash'), tone: 'tone-emerald', ico: 'coins', icoCls: 'ico-emerald' },
    { val: endlessDisplay, lbl: t(lang, 'career.endless'), tone: 'tone-purple', ico: 'infinity', icoCls: 'ico-purple' },
    { val: comboDisplay, lbl: t(lang, 'career.combo'), tone: 'tone-amber', ico: 'zap', icoCls: 'ico-amber' },
    { val: `${ironClears} / ${totalStages}`, lbl: t(lang, 'career.ironClears'), tone: 'tone-crimson', ico: 'shieldAlert', icoCls: 'ico-crimson' },
    { val: `${rushClears} / ${totalStages}`, lbl: t(lang, 'career.rushClears'), tone: 'tone-gold', ico: 'crown', icoCls: 'ico-gold' },
  ];

  const tilesHtml = statTiles
    .map(
      (tile) => `
      <div class="career-hall-tile ${tile.tone}">
        <span class="career-hall-val" dir="ltr">${iconSvg(tile.ico, { size: 13, className: tile.icoCls })}<span>${escapeHtml(tile.val)}</span></span>
        <span class="career-hall-lbl">${escapeHtml(tile.lbl)}</span>
      </div>`
    )
    .join('');

  const mutatorAccentCls: Record<FunMutatorId, string> = {
    double_gold: 'ico-gold',
    hyper_speed: 'ico-amber',
    all_air: 'ico-cyan',
  };

  const mutatorsHtml = FUN_MUTATORS.map((def) => {
    const isOn = selectedFunMutators.includes(def.id);
    const name = t(lang, `mutator.${def.id}.name`);
    const desc = t(lang, `mutator.${def.id}.desc`);
    return `
      <button
        type="button"
        class="mutator-card${isOn ? ' is-on' : ''}"
        role="switch"
        aria-checked="${isOn ? 'true' : 'false'}"
        data-mutator="${def.id}"
      >
        <div class="mutator-card-top">
          <div class="mutator-card-head">
            <span class="mutator-card-ico ${mutatorAccentCls[def.id]}">${safeIconSvg(def.icon, { size: 14, strokeWidth: 2.2 })}</span>
            <span class="mutator-card-name">${escapeHtml(name)}</span>
          </div>
          <span class="mutator-switch" aria-hidden="true"><span class="mutator-switch-thumb"></span></span>
        </div>
        <p class="mutator-card-desc">${escapeHtml(desc)}</p>
      </button>`;
  }).join('');

  const sandboxBadgeHtml =
    selectedFunMutators.length > 0
      ? `<span class="mutator-sandbox-pill">${iconSvg('sparkles', { size: 11 })}<span>${escapeHtml(t(lang, 'mutator.sandboxBadge'))} (<bdi dir="ltr">${selectedFunMutators.length}/${FUN_MUTATORS.length}</bdi>)</span></span>`
      : '';

  const exportLabel = t(lang, 'save.exportBtn');
  const importLabel = t(lang, 'save.importBtn');
  const importPlaceholder = t(lang, 'save.placeholder');
  const applyLabel = t(lang, 'save.applyBtn');
  const cancelLabel = t(lang, 'save.cancelBtn');

  careerContent.innerHTML = `
    <section class="career-hall-section">
      <div class="career-hall-head">
        <span class="career-hall-title">${iconSvg('barChart3', { size: 15, className: 'ico-cyan' })}<span>${escapeHtml(t(lang, 'career.title'))}</span></span>
        <div class="career-hall-actions">
          <span class="career-fav-hero-pill">
            <img class="career-fav-hero-avatar" src="${favHeroMeta.avatar}" alt="" draggable="false" />
            <span>${escapeHtml(t(lang, 'career.favHero', { name: favHeroName }))}</span>
          </span>
          <button
            type="button"
            class="career-save-btn is-export"
            id="btn-export-save"
            title="${escapeHtml(exportLabel)}"
            aria-label="${escapeHtml(exportLabel)}"
          >
            ${iconSvg('download', { size: 12, strokeWidth: 2.3 })}
            <span>${escapeHtml(exportLabel)}</span>
          </button>
          <button
            type="button"
            class="career-save-btn is-import${saveImportBarOpen ? ' is-active' : ''}"
            id="btn-import-save"
            aria-expanded="${saveImportBarOpen ? 'true' : 'false'}"
            title="${escapeHtml(importLabel)}"
            aria-label="${escapeHtml(importLabel)}"
          >
            ${iconSvg('upload', { size: 12, strokeWidth: 2.3 })}
            <span>${escapeHtml(importLabel)}</span>
          </button>
        </div>
      </div>
      <div class="save-import-bar${saveImportBarOpen ? '' : ' hidden'}" id="save-import-bar">
        <input
          type="text"
          class="save-import-input"
          id="input-import-save"
          dir="ltr"
          autocomplete="off"
          spellcheck="false"
          placeholder="${escapeHtml(importPlaceholder)}"
          aria-label="${escapeHtml(importPlaceholder)}"
        />
        <button type="button" class="save-import-action is-apply" id="btn-apply-import-save">
          ${iconSvg('check', { size: 12, strokeWidth: 2.6 })}
          <span>${escapeHtml(applyLabel)}</span>
        </button>
        <button type="button" class="save-import-action is-cancel" id="btn-cancel-import-save">
          ${iconSvg('x', { size: 12, strokeWidth: 2.4 })}
          <span>${escapeHtml(cancelLabel)}</span>
        </button>
      </div>
      <div class="career-hall-grid">${tilesHtml}</div>
    </section>
    <section class="mutator-lab-section">
      <div class="mutator-lab-head-top">
        <span class="mutator-lab-title">${iconSvg('flaskConical', { size: 15, className: 'ico-amber' })}<span>${escapeHtml(t(lang, 'mutator.title'))}</span></span>
        ${sandboxBadgeHtml}
      </div>
      <p class="mutator-lab-hint">${escapeHtml(t(lang, 'mutator.hint'))}</p>
      <div class="mutator-grid">${mutatorsHtml}</div>
    </section>
  `;
}

function renderAchievementsWall(): void {
  const lang = engine.lang;
  const unlocked = getUnlockedAchievementSet();
  const total = ACHIEVEMENTS.length;
  const count = ACHIEVEMENTS.reduce((acc, def) => acc + (unlocked.has(def.id) ? 1 : 0), 0);
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;

  const summarySubHtml =
    total > 0 && count >= total
      ? `${iconSvg('crown', { size: 13, className: 'ico-gold' })} ${escapeHtml(t(lang, 'ach.allDone', { total }))}`
      : escapeHtml(t(lang, 'ach.wallSub', { total }));

  const cardsHtml = ACHIEVEMENTS.map((def) => {
    const isUnlocked = unlocked.has(def.id);
    const title = t(lang, `ach.${def.id}.title`);
    const desc = t(lang, `ach.${def.id}.desc`);
    const statusHtml = isUnlocked
      ? `${iconSvg('check', { size: 10, strokeWidth: 2.6 })}<span>${escapeHtml(t(lang, 'ach.statusUnlocked'))}</span>`
      : `${iconSvg('lock', { size: 10, strokeWidth: 2.3 })}<span>${escapeHtml(t(lang, 'ach.statusLocked'))}</span>`;
    return `
      <div class="ach-card ${isUnlocked ? 'is-unlocked' : 'is-locked'}" data-ach-id="${def.id}">
        <div class="ach-medal">
          <span class="ach-medal-ico">${safeIconSvg(def.icon, { size: 22, strokeWidth: 2.1 })}</span>
          ${isUnlocked ? '' : `<span class="ach-lock-dot" aria-hidden="true">${iconSvg('lock', { size: 10, strokeWidth: 2.4 })}</span>`}
        </div>
        <div class="ach-info">
          <div class="ach-head">
            <span class="ach-title">${escapeHtml(title)}</span>
            <span class="ach-badge">${statusHtml}</span>
          </div>
          <div class="ach-desc">${escapeHtml(desc)}</div>
        </div>
      </div>`;
  }).join('');

  achievementsContent.innerHTML = `
    <div class="ach-summary">
      <div class="ach-summary-top">
        <span class="ach-summary-title">${iconSvg('trophy', { size: 15, className: 'ico-gold' })}<span>${t(lang, 'ach.wallTitle')}</span></span>
        <span class="ach-summary-count" dir="ltr">${count} / ${total}</span>
      </div>
      <div class="ach-summary-sub">${summarySubHtml}</div>
      <div class="ach-progress-bar">
        <div class="ach-progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
    <div class="ach-grid">${cardsHtml}</div>
    <div class="ach-reset-row">
      <span class="ach-reset-note">${t(lang, 'career.resetNote')}</span>
      <button class="reset-save-btn${resetSaveArmed ? ' is-armed' : ''}" id="btn-reset-save" type="button">
        ${
          resetSaveArmed
            ? `${iconSvg('alertTriangle', { size: 13 })}<span>${t(lang, 'career.resetConfirm')}</span>`
            : `${iconSvg('trash2', { size: 13 })}<span>${t(lang, 'career.resetBtn')}</span>`
        }
      </button>
    </div>
  `;
}

function populateAchievementToast(def: AchievementDef): void {
  const lang = engine.lang;
  achToastIcon.innerHTML = safeIconSvg(def.icon, { size: 22, strokeWidth: 2.2 });
  achToastKicker.innerHTML = `${iconSvg('trophy', { size: 11, className: 'ico-gold' })}<span>${escapeHtml(t(lang, 'ach.unlockedKicker'))}</span>`;
  achToastTitle.textContent = t(lang, `ach.${def.id}.title`);
  achToastDesc.textContent = t(lang, `ach.${def.id}.desc`);
}

function refreshActiveAchievementToastLang(): void {
  if (activeAchievementToastDef && !achievementToast.classList.contains('hidden')) {
    populateAchievementToast(activeAchievementToastDef);
  }
}

function pumpAchievementToastQueue(): void {
  if (activeAchievementToastDef || achievementToastQueue.length === 0) return;
  const next = achievementToastQueue.shift();
  if (!next) return;

  activeAchievementToastDef = next;
  populateAchievementToast(next);
  achievementToast.classList.remove('hidden', 'is-visible');
  void achievementToast.offsetWidth;
  achievementToast.classList.add('is-visible');

  if (achToastHideTimer !== null) window.clearTimeout(achToastHideTimer);
  if (achToastCleanupTimer !== null) window.clearTimeout(achToastCleanupTimer);

  achToastHideTimer = window.setTimeout(() => {
    achievementToast.classList.remove('is-visible');
    achToastCleanupTimer = window.setTimeout(() => {
      achievementToast.classList.add('hidden');
      activeAchievementToastDef = null;
      pumpAchievementToastQueue();
    }, 360);
  }, 3800);
}

function handleAchievementUnlocked(def: AchievementDef): void {
  updateAchievementIndicators();
  renderAchievementsWall();
  const alreadyQueued =
    activeAchievementToastDef?.id === def.id ||
    achievementToastQueue.some((item) => item.id === def.id);
  if (!alreadyQueued) {
    achievementToastQueue.push(def);
    pumpAchievementToastQueue();
  }
}

function renderFieldCodex(): void {
  const lang = engine.lang;
  const qLang = encodeURIComponent(lang);
  const receiptLabel = escapeHtml(t(lang, 'codex.receiptLink'));
  const renderReceiptLink = (href: string): string =>
    `<div class="codex-card-foot"><a class="codex-receipt-link" href="${href}" target="_blank" rel="noopener">${receiptLabel} ↗</a></div>`;

  const coreCards: Array<{
    img: string;
    name: string;
    badge: string;
    warnPill?: string;
    desc: string;
    extra?: string;
    receiptHref?: string;
  }> = [
    {
      img: './assets/castle-t3.webp',
      name: t(lang, 'codex.castle.name'),
      badge: `${iconSvg('castle', { size: 12, className: 'ico-gold' })} 20 HP`,
      desc: t(lang, 'codex.castle.desc'),
      extra: 'is-gold',
      receiptHref: `../?lang=${qLang}#facts`,
    },
    {
      img: './assets/vip-exec.webp',
      name: t(lang, 'codex.vip.name'),
      badge: `${iconSvg('coins', { size: 12, className: 'ico-gold' })} +$${VIP_PAYOUT} / 2x`,
      warnPill: `${iconSvg('alertTriangle', { size: 11, className: 'ico-crimson' })} ${escapeHtml(t(lang, 'hud.vipWarnShort'))}`,
      desc: t(lang, 'codex.vip.desc'),
      extra: 'is-gold',
      receiptHref: `../mail/?lang=${qLang}`,
    },
  ];

  const coreHtml = `<div class="codex-grid codex-fortress-grid">${coreCards
    .map(
      (c) => `
      <article class="codex-card codex-core-card ${c.extra ?? ''}">
        <div class="codex-core-top">
          <div class="codex-thumb">
            <img src="${c.img}" alt="${escapeHtml(c.name)}" loading="eager" decoding="async" draggable="false" />
          </div>
          <div class="codex-core-head">
            <span class="codex-name">${escapeHtml(c.name)}</span>
            <div class="codex-core-badges">
              <span class="codex-badge" dir="ltr">${c.badge}</span>
              ${c.warnPill ? `<span class="codex-pill is-warn">${c.warnPill}</span>` : ''}
            </div>
          </div>
        </div>
        <p class="codex-desc">${escapeHtml(c.desc)}</p>
        ${c.receiptHref ? renderReceiptLink(c.receiptHref) : ''}
      </article>`
    )
    .join('')}</div>`;

  const heroesHtml = `<div class="codex-grid codex-heroes-grid">${HERO_ORDER.map((hid) => {
    const uiMeta = HERO_UI_META[hid];
    const cfg = HERO_CONFIGS[hid];
    const hName = t(lang, `hero.${hid}.name`);
    const hRole = t(lang, `hero.${hid}.role`);
    const hPassive = t(lang, `hero.${hid}.passive`);
    const hDesc = t(lang, uiMeta.codexDescKey);
    const hUlt = t(lang, `skill.${uiMeta.skillKey}`);
    const receipt = hid === 'theo' ? renderReceiptLink(`../story/?lang=${qLang}`) : '';
    return `
      <article class="codex-card codex-core-card codex-hero-card is-hero-${hid}">
        <div class="codex-core-top">
          <div class="codex-thumb">
            <img src="${uiMeta.avatar}" alt="${escapeHtml(hName)}" loading="eager" decoding="async" draggable="false" />
          </div>
          <div class="codex-core-head">
            <span class="codex-name">${escapeHtml(hName)}</span>
            <div class="codex-core-badges">
              <span class="codex-badge">${escapeHtml(hRole)}</span>
              <span class="codex-pill is-hp" dir="ltr">${iconSvg('heart', { size: 10, className: 'ico-crimson' })} ${cfg.hp}</span>
            </div>
          </div>
        </div>
        <div class="codex-hero-passive">${escapeHtml(hPassive)}</div>
        <p class="codex-desc">${escapeHtml(hDesc)}</p>
        <div class="codex-hero-ult">${iconSvg(uiMeta.skillIcon, { size: 12, className: uiMeta.skillIconCls })}<span>[4] ${escapeHtml(hUlt)}</span></div>
        ${receipt}
      </article>`;
  }).join('')}</div>`;

  const towerOrder: TowerBaseType[] = ['barracks', 'archer', 'mage', 'artillery', 'beacon'];
  const towersHtml = `<div class="codex-grid">${towerOrder
    .map((type) => {
      const lv1 = TOWER_STATS[type].lv1;
      const isArt = type === 'artillery';
      const isBeacon = type === 'beacon';
      const name = resolveTowerTitle(lang, type, 'none');
      const desc = isBeacon ? resolveTowerDesc(lang, 'beacon', 'none') : resolveTowerDesc(lang, type, 'none', 1);
      const brIcons = BRANCH_ICONS[type];
      const nameA = resolveTowerTitle(lang, type, 'a', 3);
      const nameB = resolveTowerTitle(lang, type, 'b', 3);

      const keyStatPill =
        type === 'barracks'
          ? `<span class="codex-pill">${iconSvg('shield', { size: 11, className: 'ico-cyan' })} ${escapeHtml(resolveTowerTag(lang, type, 'none'))}</span>`
          : isBeacon
            ? `<span class="codex-pill is-beacon-role">${iconSvg('radio', { size: 11, className: 'ico-purple' })} ${escapeHtml(resolveTowerTag(lang, 'beacon', 'none'))}</span>`
            : `<span class="codex-pill">${iconSvg('swords', { size: 11, className: 'ico-amber' })} ${escapeHtml(t(lang, 'stat.dmg'))} <bdi dir="ltr">${lv1.damage}</bdi></span>`;
      const vipPill = isArt
        ? `<span class="codex-pill is-warn">${iconSvg('alertTriangle', { size: 11, className: 'ico-crimson' })} ${escapeHtml(t(lang, 'stat.vipAoe'))}</span>`
        : `<span class="codex-pill is-safe">${iconSvg('briefcase', { size: 11, className: 'ico-gold' })} ${escapeHtml(t(lang, 'stat.safeVip'))}</span>`;

      return `
      <article class="codex-card codex-tower-card ${isArt ? 'is-boss' : isBeacon ? 'is-beacon' : ''}">
        <div class="codex-thumb">
          <img src="./assets/tower-${type}.webp" alt="${escapeHtml(name)}" loading="eager" decoding="async" draggable="false" />
        </div>
        <div class="codex-info">
          <div class="codex-head">
            <span class="codex-name">${escapeHtml(name)}</span>
            <span class="codex-badge is-price" dir="ltr">$${lv1.cost}</span>
          </div>
          <div class="codex-pills">
            ${keyStatPill}
            ${vipPill}
          </div>
          <p class="codex-desc">${escapeHtml(desc)}</p>
          <div class="codex-branches">
            <span class="codex-branch-kicker" dir="ltr">Lv.3</span>
            <span class="codex-branch-tag">${iconSvg(brIcons.a.ico, { size: 11, className: brIcons.a.cls })}<span>${escapeHtml(nameA)}</span></span>
            <span class="codex-branch-tag">${iconSvg(brIcons.b.ico, { size: 11, className: brIcons.b.cls })}<span>${escapeHtml(nameB)}</span></span>
          </div>
        </div>
      </article>`;
    })
    .join('')}</div>`;

  const enemyOrder: EnemyKind[] = ['dev', 'fork', 'auditor', 'veteran', 'troll', 'lawyer', 'drone', 'stealth', 'tanker'];
  const enemyReceiptHref: Partial<Record<EnemyKind, string>> = {
    fork: `../story/?lang=${qLang}`,
  };
  const enemiesHtml = `<div class="codex-grid">${enemyOrder
    .map((kind) => {
      const arch = ENEMY_ARCHETYPES[kind];
      const name = tAny(lang, [`enemy.${kind}.name`, `enemy.${kind}`]);
      const desc = tAny(lang, [`codex.${kind}.desc`, `enemy.hint.${kind}`, `enemy.${kind}.counter`]);
      const armPct = Math.round(arch.armor * 100);
      const mrPct = Math.round(arch.magicResist * 100);

      const pills: string[] = [];
      if (arch.isFlying) {
        pills.push(
          `<span class="codex-pill is-flying">${iconSvg('plane', { size: 11, className: 'ico-cyan' })} ${escapeHtml(t(lang, 'codex.flyingTag'))}</span>`
        );
      }
      if (kind === 'stealth') {
        pills.push(
          `<span class="codex-pill is-stealth">${iconSvg('eyeOff', { size: 11, className: 'ico-cyan' })} ${escapeHtml(t(lang, 'codex.stealthTag'))}</span>`
        );
      }
      pills.push(
        `<span class="codex-pill is-hp">${iconSvg('heart', { size: 11, className: 'ico-crimson' })} <bdi dir="ltr">${arch.hp}</bdi></span>`
      );
      if (arch.speed >= 70) {
        pills.push(
          `<span class="codex-pill is-speed">${iconSvg('gauge', { size: 11, className: 'ico-cyan' })} <bdi dir="ltr">${arch.speed}</bdi></span>`
        );
      }
      if (arch.armor >= 0.25) {
        pills.push(
          `<span class="codex-pill is-armor">${iconSvg('shield', { size: 11, className: 'ico-slate' })} ${escapeHtml(t(lang, 'inspect.armor'))} <bdi dir="ltr">${armPct}%</bdi></span>`
        );
      }
      if (arch.magicResist >= 0.25) {
        pills.push(
          `<span class="codex-pill is-mr">${iconSvg('sparkles', { size: 11, className: 'ico-emerald' })} ${escapeHtml(t(lang, 'inspect.mr'))} <bdi dir="ltr">${mrPct}%</bdi></span>`
        );
      }

      const receiptHref = enemyReceiptHref[kind];
      const cardModCls = arch.isFlying
        ? ' is-flying-card'
        : kind === 'stealth'
          ? ' is-stealth-card'
          : kind === 'tanker'
            ? ' is-tanker-card'
            : '';
      return `
      <article class="codex-card codex-enemy-card${cardModCls}">
        <div class="codex-thumb">
          <img src="./assets/enemy-${kind}.webp" alt="${escapeHtml(name)}" loading="eager" decoding="async" draggable="false" />
        </div>
        <div class="codex-info">
          <div class="codex-head">
            <span class="codex-name">${escapeHtml(name)}</span>
            <span class="codex-badge is-price" dir="ltr">+$${arch.reward}</span>
          </div>
          <div class="codex-pills">${pills.join('')}</div>
          <p class="codex-desc">${escapeHtml(desc)}</p>
          ${receiptHref ? renderReceiptLink(receiptHref) : ''}
        </div>
      </article>`;
    })
    .join('')}</div>`;

  const bossSpecs: Array<{
    kind:
      | 'blogger'
      | 'sniffer'
      | 'gdpr'
      | 'streamer'
      | 'judge'
      | 'shark'
      | 'orbital'
      | 'algo'
      | 'dealer'
      | 'titan'
      | 'taxman'
      | 'omega';
    day: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    toneCls: string;
    receiptHref: string;
  }> = [
    { kind: 'blogger', day: 1, toneCls: 'is-boss-blogger', receiptHref: `../story/?lang=${qLang}` },
    { kind: 'sniffer', day: 2, toneCls: 'is-boss-sniffer', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'gdpr', day: 3, toneCls: 'is-boss-gdpr', receiptHref: `../mail/?lang=${qLang}` },
    { kind: 'streamer', day: 4, toneCls: 'is-boss-streamer', receiptHref: `../story/?lang=${qLang}` },
    { kind: 'judge', day: 5, toneCls: 'is-boss-judge', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'shark', day: 6, toneCls: 'is-boss-shark', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'orbital', day: 7, toneCls: 'is-boss-orbital', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'algo', day: 8, toneCls: 'is-boss-algo', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'dealer', day: 9, toneCls: 'is-boss-dealer', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'titan', day: 10, toneCls: 'is-boss-titan', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'taxman', day: 11, toneCls: 'is-boss-taxman', receiptHref: `../?lang=${qLang}#facts` },
    { kind: 'omega', day: 12, toneCls: 'is-boss-omega', receiptHref: `../?lang=${qLang}#facts` },
  ];

  const bossesHtml = `<div class="codex-grid codex-boss-grid">${bossSpecs
    .map((b) => {
      const arch = ENEMY_ARCHETYPES[b.kind];
      const name = tAny(lang, [`enemy.${b.kind}.name`, `enemy.${b.kind}`]);
      const desc = tAny(lang, [`codex.${b.kind}.desc`, `enemy.${b.kind}.counter`]);
      const dayLabel = t(lang, 'stage.num', { n: b.day });
      const armPct = Math.round(arch.armor * 100);
      const mrPct = Math.round(arch.magicResist * 100);

      const pills: string[] = [
        `<span class="codex-pill is-hp">${iconSvg('heart', { size: 11, className: 'ico-crimson' })} <bdi dir="ltr">${arch.hp}</bdi></span>`,
      ];
      if (arch.armor >= 0.25) {
        pills.push(
          `<span class="codex-pill is-armor">${iconSvg('shield', { size: 11, className: 'ico-slate' })} ${escapeHtml(t(lang, 'inspect.armor'))} <bdi dir="ltr">${armPct}%</bdi></span>`
        );
      }
      if (arch.magicResist >= 0.25) {
        pills.push(
          `<span class="codex-pill is-mr">${iconSvg('sparkles', { size: 11, className: 'ico-emerald' })} ${escapeHtml(t(lang, 'inspect.mr'))} <bdi dir="ltr">${mrPct}%</bdi></span>`
        );
      }

      return `
      <article class="codex-card codex-boss-card is-boss ${b.toneCls}">
        <div class="codex-core-top">
          <div class="codex-thumb">
            <img src="./assets/enemy-${b.kind}.webp" alt="${escapeHtml(name)}" loading="eager" decoding="async" draggable="false" />
          </div>
          <div class="codex-core-head">
            <div class="codex-boss-kicker-row">
              <span class="codex-day-pill">${escapeHtml(dayLabel)}</span>
              <span class="codex-badge is-boss-badge" dir="ltr">${iconSvg('crown', { size: 11, className: 'ico-gold' })} +$${arch.reward}</span>
            </div>
            <span class="codex-name">${escapeHtml(name)}</span>
          </div>
        </div>
        <div class="codex-pills">${pills.join('')}</div>
        <p class="codex-desc">${escapeHtml(desc)}</p>
        ${renderReceiptLink(b.receiptHref)}
      </article>`;
    })
    .join('')}</div>`;

  codexContent.innerHTML = `
    <section class="codex-section">
      <h3>${iconSvg('castle', { size: 15, className: 'ico-gold' })}<span>${escapeHtml(t(lang, 'codex.secFortress'))}</span></h3>
      ${coreHtml}
    </section>
    <section class="codex-section">
      <h3>${iconSvg('userCheck', { size: 15, className: 'ico-purple' })}<span>${escapeHtml(t(lang, 'codex.secHeroes'))}</span></h3>
      ${heroesHtml}
    </section>
    <section class="codex-section">
      <h3>${iconSvg('swords', { size: 15, className: 'ico-cyan' })}<span>${escapeHtml(t(lang, 'codex.secTowers'))}</span></h3>
      ${towersHtml}
    </section>
    <section class="codex-section">
      <h3>${iconSvg('bug', { size: 15, className: 'ico-crimson' })}<span>${escapeHtml(t(lang, 'codex.secEnemies'))}</span></h3>
      ${enemiesHtml}
    </section>
    <section class="codex-section">
      <h3>${iconSvg('crown', { size: 15, className: 'ico-gold' })}<span>${escapeHtml(t(lang, 'codex.secBosses'))}</span></h3>
      ${bossesHtml}
    </section>
  `;
}

// ---- Boardroom Policy 3-Choice Draft Modal & HUD Badges ----

function getPolicyDef(id: PolicyId): PolicyChoice | undefined {
  return knownPolicies.get(id) ?? POLICY_POOL.find((p) => p.id === id);
}

function getPolicyTitle(p: PolicyChoice, lang: Lang): string {
  return t(lang, `policy.${p.id}.title`);
}

function getPolicyDesc(p: PolicyChoice, lang: Lang): string {
  return t(lang, `policy.${p.id}.desc`);
}

function renderPolicyChoices(choices: PolicyChoice[]): void {
  const lang = engine.lang;
  policyChoicesEl.innerHTML = '';
  choices.forEach((choice, idx) => {
    knownPolicies.set(choice.id, choice);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'policy-card';
    card.dataset.policyId = choice.id;
    card.style.animationDelay = `${idx * 65}ms`;
    card.innerHTML = `
      <div class="policy-icon-ring">${safeIconSvg(choice.icon, { size: 26, strokeWidth: 2 })}</div>
      <div class="policy-title">${getPolicyTitle(choice, lang)}</div>
      <div class="policy-desc">${getPolicyDesc(choice, lang)}</div>
      <div class="policy-cta">
        <span class="policy-key">${idx + 1}</span>
        <span>${t(lang, 'policy.signBtn')}</span>
      </div>
    `;
    card.addEventListener('click', (ev) => {
      ev.stopPropagation();
      pickPolicyChoice(choice);
    });
    policyChoicesEl.appendChild(card);
  });
}

function openPolicyDraft(choices: PolicyChoice[]): void {
  if (!choices || choices.length === 0) return;
  disarmRestart();
  hideHudTooltip();
  openPolicyChoices = choices;
  // Unhide & render BEFORE clearing targeting/menus so any nested refreshHud() sees the modal open and never recurses!
  renderPolicyChoices(choices);
  overlayPolicy.classList.remove('hidden');
  closeRadialMenu();
  ui.targetingMode = 'none';
  ui.rallyTowerId = null;
  updateTargetingHint();
  clearSelectedEntity();
  waveTooltipPinned = false;
  wavePreviewTooltip.classList.add('hidden');
  pinnedPolicyBadgeId = null;
  refreshHud();
}

function closePolicyDraft(): void {
  openPolicyChoices = null;
  overlayPolicy.classList.add('hidden');
  policyChoicesEl.innerHTML = '';
}

function pickPolicyChoice(choice: PolicyChoice): void {
  if (!openPolicyChoices) return;
  const ok = engine.selectPolicy(choice.id);
  if (ok || !engine.pendingPolicies) {
    closePolicyDraft();
    lastPoliciesCacheKey = '';
    showToast(
      t(engine.lang, 'policy.signedToast', { name: getPolicyTitle(choice, engine.lang) }),
      'good',
      isIconName(choice.icon) ? choice.icon : 'scrollText'
    );
    refreshHud();
  }
}

function refreshActivePolicyBadges(): void {
  const ids = engine.activePolicies;
  const key = `${ids.join(',')}:${engine.lang}:${pinnedPolicyBadgeId ?? ''}`;
  if (key === lastPoliciesCacheKey) return;
  lastPoliciesCacheKey = key;

  if (!started || ids.length === 0) {
    hudPolicies.classList.add('hidden');
    hudPolicies.innerHTML = '';
    return;
  }

  const lang = engine.lang;
  hudPolicies.classList.remove('hidden');
  hudPolicies.innerHTML = '';

  for (const id of ids) {
    const def = getPolicyDef(id);
    if (!def) continue;
    const title = getPolicyTitle(def, lang);
    const desc = getPolicyDesc(def, lang);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `policy-badge ${pinnedPolicyBadgeId === id ? 'is-open' : ''}`.trim();
    btn.dataset.policyId = id;
    btn.title = `${title} — ${desc}`;
    btn.setAttribute('aria-label', `${title}: ${desc}`);
    btn.innerHTML = `
      <span class="policy-badge-ico">${safeIconSvg(def.icon, { size: 15, strokeWidth: 2.1 })}</span>
      <div class="policy-tooltip">
        <div class="policy-tt-head">${safeIconSvg(def.icon, { size: 13, className: 'ico-gold' })}<span>${title}</span></div>
        <div class="policy-tt-desc">${desc}</div>
      </div>
    `;
    btn.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      lastUiPointerTs = performance.now();
    });
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      lastUiPointerTs = performance.now();
      pinnedPolicyBadgeId = pinnedPolicyBadgeId === id ? null : id;
      lastPoliciesCacheKey = '';
      refreshActivePolicyBadges();
    });
    hudPolicies.appendChild(btn);
  }
}

// ---- Next-Wave Composition Preview ----

const ENTITY_META: Record<EnemyKind | 'vip', { ico: IconName; icoCls: string; order: number }> = {
  blogger: { ico: 'megaphone', icoCls: 'ico-amber', order: 0 },
  sniffer: { ico: 'radio', icoCls: 'ico-cyan', order: 0 },
  gdpr: { ico: 'scale', icoCls: 'ico-crimson', order: 0 },
  streamer: { ico: 'radio', icoCls: 'ico-purple', order: 0 },
  judge: { ico: 'hammer', icoCls: 'ico-gold', order: 0 },
  shark: { ico: 'crown', icoCls: 'ico-crimson', order: 0 },
  orbital: { ico: 'rocket', icoCls: 'ico-cyan', order: 0 },
  algo: { ico: 'cpu', icoCls: 'ico-purple', order: 0 },
  dealer: { ico: 'dices', icoCls: 'ico-gold', order: 0 },
  titan: { ico: 'cloudLightning', icoCls: 'ico-cyan', order: 0 },
  taxman: { ico: 'snowflake', icoCls: 'ico-cyan', order: 0 },
  omega: { ico: 'orbit', icoCls: 'ico-purple', order: 0 },
  vip: { ico: 'briefcase', icoCls: 'ico-gold', order: 1 },
  tanker: { ico: 'truck', icoCls: 'ico-crimson', order: 2 },
  lawyer: { ico: 'scrollText', icoCls: 'ico-gold', order: 3 },
  stealth: { ico: 'eyeOff', icoCls: 'ico-purple', order: 4 },
  drone: { ico: 'plane', icoCls: 'ico-cyan', order: 5 },
  auditor: { ico: 'search', icoCls: 'ico-slate', order: 6 },
  veteran: { ico: 'terminal', icoCls: 'ico-emerald', order: 7 },
  troll: { ico: 'smartphone', icoCls: 'ico-cyan', order: 8 },
  fork: { ico: 'gitFork', icoCls: 'ico-cyan', order: 9 },
  dev: { ico: 'bug', icoCls: 'ico-amber', order: 10 },
};

function summarizeWave(def: WaveDef): {
  counts: Array<{ kind: EnemyKind | 'vip'; count: number }>;
  laneMask: number;
} {
  const map = new Map<EnemyKind | 'vip', number>();
  let laneMask = 0;
  for (const ev of def.events) {
    map.set(ev.entityType, (map.get(ev.entityType) ?? 0) + 1);
    laneMask |= ev.lane === 0 ? 1 : 2;
  }
  const counts = Array.from(map.entries())
    .map(([kind, count]) => ({ kind, count }))
    .sort((a, b) => ENTITY_META[a.kind].order - ENTITY_META[b.kind].order);
  return { counts, laneMask };
}

function refreshWavePreview(): void {
  const def = engine.getNextWaveDef();
  const stage = engine.getStage();
  const cacheKey = `${engine.stageId}:${engine.bossRushMode ? 'BR' : 'C'}:${engine.activeDaily?.dateKey ?? ''}:${def.waveNumber}:${engine.lang}`;
  if (cacheKey === lastPreviewCacheKey) return;
  lastPreviewCacheKey = cacheKey;

  const { counts, laneMask } = summarizeWave(def);
  const lang = engine.lang;

  wavePreviewPill.innerHTML = counts
    .map(({ kind, count }) => {
      const meta = ENTITY_META[kind];
      const ico = iconSvg(meta.ico, { size: 12, className: meta.icoCls });
      const isBossKind = kind !== 'vip' && ENEMY_ARCHETYPES[kind].isBoss;
      const cls = kind === 'vip' ? 'wp-chip wp-vip' : isBossKind ? 'wp-chip wp-boss' : 'wp-chip';
      const label = kind === 'vip' ? `VIP×${count}` : isBossKind ? `BOSS×${count}` : `×${count}`;
      return `<span class="${cls}">${ico}<span>${label}</span></span>`;
    })
    .join('');

  const laneText =
    laneMask === 3
      ? t(lang, 'hud.laneDual')
      : laneMask === 2
        ? `↓ ${t(lang, `stage.${stage.id}.entry1`)}`
        : `↑ ${t(lang, `stage.${stage.id}.entry0`)}`;
  const totalCampaignWaves = engine.getTotalCampaignWaves();
  let waveTitle: string;
  if (def.waveNumber > totalCampaignWaves) {
    waveTitle = t(lang, 'wave.endless', { n: def.waveNumber });
  } else if (engine.bossRushMode) {
    const bossEntry = counts.find((c) => c.kind !== 'vip' && ENEMY_ARCHETYPES[c.kind].isBoss);
    const bossName = bossEntry
      ? tAny(lang, [`enemy.${bossEntry.kind}.name`, `enemy.${bossEntry.kind}`])
      : def.titleEn;
    waveTitle = t(lang, 'bossRush.waveTitle', { n: def.waveNumber, boss: bossName });
  } else {
    waveTitle = t(lang, `wave.${stage.id}.${def.waveNumber}`);
  }

  const rowsHtml = counts
    .map(({ kind, count }) => {
      const meta = ENTITY_META[kind];
      const ico = iconSvg(meta.ico, { size: 13, className: meta.icoCls });
      const name = tAny(lang, [`enemy.${kind}.name`, `enemy.${kind}`]);
      const hint = tAny(lang, [`enemy.hint.${kind}`, `codex.${kind}.desc`, `enemy.${kind}.counter`]);
      const isBossKind = kind !== 'vip' && ENEMY_ARCHETYPES[kind].isBoss;
      const rowCls =
        kind === 'vip' ? 'wpt-row wpt-row-vip' : isBossKind ? 'wpt-row wpt-row-boss' : 'wpt-row';
      return `<div class="${rowCls}"><span class="wpt-name">${ico}<span>${escapeHtml(name)} ×${count}</span></span><span class="wpt-hint">${escapeHtml(hint)}</span></div>`;
    })
    .join('');

  wavePreviewTooltip.innerHTML = `
    <div class="wpt-head">
      <span class="wpt-title">${escapeHtml(t(lang, 'hud.callWave', { n: def.waveNumber }))} · ${escapeHtml(t(lang, 'hud.nextWaveLabel'))}</span>
      <span class="wpt-lane">${escapeHtml(laneText)}</span>
    </div>
    <div class="wpt-sub">${escapeHtml(waveTitle)}</div>
    <div class="wpt-list">${rowsHtml}</div>
  `;
}

// ---- Live Hero Status Pill ----

function syncHeroHudStatic(force = false): void {
  const heroId: HeroId = engine.heroId ?? selectedHeroId;
  const lang = engine.lang;
  const key = `${heroId}:${lang}`;
  if (!force && key === lastHeroStaticKey) return;
  lastHeroStaticKey = key;

  const meta = HERO_UI_META[heroId];
  const heroDisplayName = t(lang, `hero.${heroId}.name`);
  heroNameEl.textContent = heroDisplayName;
  heroPill.setAttribute('aria-label', heroDisplayName);
  heroAvatar.alt = heroDisplayName;

  btnSkillHero.dataset.hero = heroId;
  skillHeroIco.className = `skill-ico ${meta.skillIconCls}`;
  skillHeroIco.innerHTML = iconSvg(meta.skillIcon, { size: 18 });
  skillHeroName.textContent = t(lang, `skill.${meta.skillKey}`);
}

function refreshHeroPill(): void {
  const h = engine.hero;
  const heroId: HeroId = engine.heroId ?? selectedHeroId;
  const meta = HERO_UI_META[heroId];
  const lang = engine.lang;
  syncHeroHudStatic(false);
  heroLv.textContent = `Lv.${h.level}`;

  const portraitKey = `${heroId}:${h.stance === 'vip' ? 'vip' : 'base'}`;
  if (portraitKey !== lastHeroPortraitKey) {
    lastHeroPortraitKey = portraitKey;
    heroAvatar.src = h.stance === 'vip' ? meta.vipAvatar : meta.avatar;
  }

  heroPill.classList.toggle('is-vip', h.alive && h.stance === 'vip');
  heroPill.classList.toggle('is-rage', h.alive && h.stance === 'rage');
  heroPill.classList.toggle('is-dead', !h.alive);

  if (!h.alive) {
    const secs = Math.max(1, Math.ceil(h.respawnTimer));
    heroRespawnOverlay.textContent = `${secs}s`;
    heroRespawnOverlay.classList.remove('hidden');
    const key = `dead:${secs}:${lang}`;
    if (key !== lastHeroStanceKey) {
      lastHeroStanceKey = key;
      heroStance.innerHTML = `${iconSvg('clock', { size: 11 })}<span>${escapeHtml(t(lang, 'hero.stanceDead', { s: secs }))}</span>`;
      heroStance.className = 'hero-stance stance-dead';
    }
  } else {
    heroRespawnOverlay.classList.add('hidden');
    const mode = h.stance === 'vip' ? 'vip' : h.stance === 'rage' ? 'rage' : 'idle';
    const key = `${mode}:${lang}`;
    if (key !== lastHeroStanceKey) {
      lastHeroStanceKey = key;
      if (mode === 'vip') {
        heroStance.innerHTML = `${iconSvg('briefcase', { size: 11 })}<span>${escapeHtml(t(lang, 'hero.stanceVip'))}</span>`;
        heroStance.className = 'hero-stance stance-vip';
      } else if (mode === 'rage') {
        heroStance.innerHTML = `${iconSvg('megaphone', { size: 11 })}<span>${escapeHtml(t(lang, 'hero.stanceRage'))}</span>`;
        heroStance.className = 'hero-stance stance-rage';
      } else {
        heroStance.innerHTML = `${iconSvg('zap', { size: 11 })}<span>${escapeHtml(t(lang, 'hero.stanceIdle'))}</span>`;
        heroStance.className = 'hero-stance stance-idle';
      }
    }
  }

  const hpPct = h.alive ? Math.max(0, Math.min(100, (h.hp / Math.max(1, h.maxHp)) * 100)) : 0;
  heroHpFill.style.width = `${hpPct}%`;
  heroHpFill.classList.toggle('hp-mid', hpPct > 30 && hpPct <= 60);
  heroHpFill.classList.toggle('hp-low', hpPct <= 30);

  const xpPct = h.level >= 8 ? 100 : Math.max(0, Math.min(100, (h.xp / Math.max(1, h.nextXp)) * 100));
  heroXpFill.style.width = `${xpPct}%`;
}

function showHeroInspector(): void {
  const h = engine.hero;
  const lang = engine.lang;
  const stateKey = !h.alive
    ? 'ui.heroDead'
    : h.stance === 'vip'
      ? 'ui.heroEscort'
      : h.stance === 'rage'
        ? 'ui.heroRage'
        : 'ui.heroIdle';
  const chips: Array<{ text: string; cls?: string }> = [
    { text: `${iconSvg('heart', { size: 12, className: 'ico-crimson' })} <bdi dir="ltr">${Math.max(0, Math.round(h.hp))}/${h.maxHp}</bdi>` },
    { text: `${iconSvg('megaphone', { size: 12, className: 'ico-amber' })} ${t(lang, 'stat.dmg')} <bdi dir="ltr">${h.damage}</bdi>` },
    {
      text:
        h.level >= 8
          ? `${iconSvg('star', { size: 12, className: 'ico-star-filled', fill: 'currentColor' })} ${escapeHtml(t(lang, 'ui.max'))}`
          : `${iconSvg('star', { size: 12, className: 'ico-gold' })} <bdi dir="ltr">XP ${Math.round(h.xp)}/${h.nextXp}</bdi>`,
      cls: 'chip-special',
    },
    {
      text: `${iconSvg('briefcase', { size: 12, className: 'ico-gold' })} ${h.stance === 'vip' ? t(lang, 'hero.stanceVip') : t(lang, 'stat.safeVip')}`,
      cls: 'chip-vip-safe',
    },
  ];
  const activeRelic = getRelicDef(engine.relicId ?? selectedRelicId);
  chips.push({
    text: `${safeIconSvg(activeRelic.icon, { size: 12, className: 'ico-gold' })} ${escapeHtml(t(lang, `relic.${activeRelic.id}.name`))}`,
    cls: 'chip-relic',
  });
  const heroId: HeroId = engine.heroId ?? selectedHeroId;
  const heroLine =
    h.alive && h.stance === 'idle'
      ? heroId === 'theo'
        ? t(lang, 'hero.clickHint')
        : t(lang, `hero.${heroId}.passive`)
      : t(lang, stateKey, { s: Math.ceil(h.respawnTimer) });
  const heroTitle =
    heroId === 'theo'
      ? t(lang, 'ui.heroTitle', { lv: h.level })
      : `${t(lang, `hero.${heroId}.name`)} · Lv.${h.level}`;
  showInspector(
    heroTitle,
    heroLine,
    chips,
    '',
    'left'
  );
}

// ---- HUD Refresh ----

function refreshHud(): void {
  statHp.textContent = String(engine.lives);
  statHpWrap.classList.toggle('is-iron', engine.ironMode);
  statGold.textContent = String(engine.gold);
  renderHeadlineBanner(engine.activeHeadline);
  const totalCampaignWaves = engine.getTotalCampaignWaves();
  statWaveWrap.classList.toggle('is-boss-rush', engine.bossRushMode);
  statWaveWrap.classList.toggle('is-daily', Boolean(engine.activeDaily));
  const waveKey = engine.endlessMode
    ? `E:${engine.waveIndex}`
    : `${engine.bossRushMode ? 'BR' : 'N'}:${engine.waveIndex}/${totalCampaignWaves}`;
  if (waveKey !== lastWaveRenderKey) {
    lastWaveRenderKey = waveKey;
    if (engine.endlessMode) {
      statWave.innerHTML = `${iconSvg('infinity', { size: 14, className: 'ico-cyan' })}<span>${engine.waveIndex}</span>`;
    } else {
      statWave.textContent = `${engine.waveIndex} / ${totalCampaignWaves}`;
    }
  }

  const pct = Math.round(engine.leakAlarm);
  alarmPct.textContent = `${pct}%`;
  alarmFill.style.width = `${pct}%`;
  alarmWrap.classList.toggle('danger', pct >= 70);

  refreshHeroPill();

  // Sync Boardroom Policy Draft modal defensively with engine.pendingPolicies
  if (started && !engine.gameOver && engine.pendingPolicies && engine.pendingPolicies.length > 0) {
    if (overlayPolicy.classList.contains('hidden')) {
      openPolicyDraft(engine.pendingPolicies);
    }
  } else if (!overlayPolicy.classList.contains('hidden')) {
    closePolicyDraft();
  }

  refreshActivePolicyBadges();

  if (ui.selectedEntity && !ui.selectedPadId && overlayPolicy.classList.contains('hidden')) {
    refreshSelectedEntityInspector();
  } else if (ui.selectedPadId && !radialHoveringBtn && overlayPolicy.classList.contains('hidden')) {
    refreshSelectedTowerCombatStats();
  } else if (
    gadgetInspectorActive &&
    engine.stageGadget &&
    !ui.selectedPadId &&
    !ui.selectedEntity &&
    ui.targetingMode === 'none' &&
    started &&
    !engine.gameOver &&
    overlayPolicy.classList.contains('hidden')
  ) {
    showGadgetInspector(engine.stageGadget);
  }

  // Wave Call button + Next-Wave Preview
  const policyOpen = !overlayPolicy.classList.contains('hidden');
  const canCall = started && !policyOpen && engine.canCallNextWave();
  waveCallWrap.classList.toggle('hidden', !canCall);
  if (canCall) {
    refreshWavePreview();
    const nextW = engine.waveIndex + 1;
    const bonus = engine.getEarlyCallBonus();
    if (engine.waveIndex === 0) {
      waveCallText.textContent = t(engine.lang, 'hud.startWave');
    } else if (bonus > 0) {
      const cdSuffix = !engine.waveActive && engine.betweenWaveTimer > 0 ? `${Math.ceil(engine.betweenWaveTimer)}s · ` : '';
      waveCallText.textContent = `${t(engine.lang, 'hud.callWave', { n: nextW })} (${cdSuffix}${t(engine.lang, 'hud.earlyBonus', { g: bonus })})`;
    } else {
      waveCallText.textContent = t(engine.lang, 'hud.callWave', { n: nextW });
    }
    btnCallWave.classList.toggle('pulse', !engine.waveActive);
  } else {
    waveTooltipPinned = false;
    wavePreviewTooltip.classList.add('hidden');
  }

  // Skills CDs
  const setCd = (btn: HTMLButtonElement, cdEl: HTMLSpanElement, val: number, active = false) => {
    btn.disabled = !started || engine.gameOver || policyOpen || val > 0;
    btn.classList.toggle('active', active);
    cdEl.textContent = val > 0 ? `${Math.ceil(val)}s` : '';
  };
  setCd(btnSkillSteal, cdSteal, engine.skillCds.steal);
  setCd(btnSkillRug, cdRug, engine.skillCds.rug, ui.targetingMode === 'rug');
  setCd(btnSkillDelete, cdDelete, engine.skillCds.delete, ui.targetingMode === 'delete');
  setCd(btnSkillHero, cdHero, !engine.hero.alive ? engine.hero.respawnTimer : engine.skillCds.apology);
  refreshActiveHudTooltip();

  // Speed, auto-wave, pause, restart, music & mute UI
  btnSpeed.textContent = `${engine.speedMultiplier}x`;
  btnSpeed.classList.toggle('active', engine.speedMultiplier === 2);
  btnSpeed.classList.toggle('speed-3x', engine.speedMultiplier === 3);
  const autoWaveOn = Boolean(engine.autoWave);
  btnAutoWave.classList.toggle('is-on', autoWaveOn);
  btnAutoWave.setAttribute('aria-pressed', autoWaveOn ? 'true' : 'false');
  if (lastPausedIconState !== engine.paused) {
    lastPausedIconState = engine.paused;
    btnPause.innerHTML = iconSvg(engine.paused ? 'play' : 'pause', { size: 15 });
  }
  btnPause.classList.toggle('active', engine.paused);
  btnRestart.disabled = !started;
  if (!started && restartArmed) disarmRestart();

  const musicOff = sfx.muted || isBgmMuted();
  btnMusic.classList.toggle('is-off', musicOff);
  btnMusic.classList.toggle('is-on', !musicOff && started);
  btnMusic.setAttribute('aria-pressed', musicOff ? 'true' : 'false');
  if (lastMutedIconState !== sfx.muted) {
    lastMutedIconState = sfx.muted;
    btnMute.innerHTML = iconSvg(sfx.muted ? 'volumeX' : 'volume2', { size: 15 });
  }
  btnMute.classList.toggle('is-muted', sfx.muted);
  btnMute.setAttribute('aria-pressed', sfx.muted ? 'true' : 'false');

  syncAudioIntensity();
}

function updateTargetingHint(): void {
  if (ui.targetingMode === 'none') {
    targetingHint.classList.add('hidden');
  } else {
    targetingHint.textContent = t(engine.lang, `hint.${ui.targetingMode}`);
    targetingHint.classList.remove('hidden');
  }
}

function cancelTargeting(): void {
  ui.targetingMode = 'none';
  ui.rallyTowerId = null;
  updateTargetingHint();
  refreshHud();
}

function clearSelectedEntity(): void {
  ui.selectedEntity = null;
  setHoveredGadget(false);
  gadgetInspectorActive = false;
  gadgetInspectorKey = '';
  entityInspectorCacheKey = '';
  entityInspectorChipsHtml = '';
  inspectorCard.classList.remove('insp-mode-enemy', 'insp-mode-vip');
  if (!ui.selectedPadId) {
    inspectedTowerId = null;
    inspectedTowerRenderKey = '';
    inspectorCard.classList.add('hidden');
  }
}

function closeRadialMenu(): void {
  ui.selectedPadId = null;
  ui.previewRange = null;
  radialHoveringBtn = false;
  radialHoveringPriorityBtn = false;
  radialMenuRenderKey = '';
  inspectedTowerId = null;
  inspectedTowerRenderKey = '';
  radialMenu.classList.add('hidden');
  radialMenu.innerHTML = '';
  if (!ui.selectedEntity) {
    inspectorCard.classList.remove('insp-mode-enemy', 'insp-mode-vip');
    inspectorCard.classList.add('hidden');
  }
}

function getBeaconProfile(
  level: 1 | 2 | 3,
  branch: TowerBranch,
  overclocked = false
): { speedPct: number; rangePct: number; waveCash: number } {
  const upgrades = loadStarUpgrades();
  const masteryLv = upgrades.beacon_mastery ?? 0;
  const masteryMult = masteryLv === 2 ? 1.5 : masteryLv === 1 ? 1.25 : 1;
  const baseSpd = level === 1 ? 16 : level === 2 ? 22 : branch === 'a' ? 32 : 22;
  const baseRngPct = level === 1 ? 12 : level === 2 ? 16 : branch === 'a' ? 20 : 16;
  const baseCash = level === 1 ? 12 : level === 2 ? 20 : branch === 'b' ? 42 : 20;
  return {
    speedPct: Math.round(baseSpd * masteryMult + (overclocked ? 10 : 0)),
    rangePct: baseRngPct,
    waveCash: Math.round(baseCash * masteryMult * (overclocked ? 1.5 : 1)),
  };
}

function buildTowerChips(
  type: TowerBaseType,
  stat: TowerStat,
  branch: TowerBranch,
  prevStat?: TowerStat,
  opts?: { level?: 1 | 2 | 3; prevLevel?: 1 | 2 | 3; overclocked?: boolean; prevOverclocked?: boolean }
): Array<{ text: string; cls?: string }> {
  const lang = engine.lang;
  const chips: Array<{ text: string; cls?: string }> = [];
  const level = opts?.level ?? (branch !== 'none' ? 3 : 1);
  const oc = Boolean(opts?.overclocked);
  const prevOc = Boolean(opts?.prevOverclocked);

  if (type === 'barracks') {
    const rawDmg = stat.guardDamage ?? stat.damage;
    const dmg = oc ? Math.round(rawDmg * 1.25) : rawDmg;
    const prevRawDmg = prevStat ? (prevStat.guardDamage ?? prevStat.damage) : null;
    const prevDmg = prevRawDmg !== null ? (prevOc ? Math.round(prevRawDmg * 1.25) : prevRawDmg) : null;
    const rawHp = stat.guardHp ?? 85;
    const hp = oc ? Math.round(rawHp * 1.35) : rawHp;
    const prevRawHp = prevStat?.guardHp ?? null;
    const prevHp = prevRawHp !== null ? (prevOc ? Math.round(prevRawHp * 1.35) : prevRawHp) : null;
    chips.push({
      text: `${iconSvg('swords', { size: 12, className: 'ico-amber' })} ${t(lang, 'stat.dmg')} <bdi dir="ltr">${prevDmg && prevDmg !== dmg ? `${prevDmg}→${dmg}` : dmg}</bdi>`,
    });
    chips.push({
      text: `${iconSvg('heart', { size: 12, className: 'ico-crimson' })} ${t(lang, 'stat.hp')} <bdi dir="ltr">${prevHp && prevHp !== hp ? `${prevHp}→${hp}` : hp}</bdi>`,
    });
    if ((stat.guardArmor ?? 0) > 0) {
      chips.push({ text: `${iconSvg('shield', { size: 12, className: 'ico-slate' })} <bdi dir="ltr">${Math.round((stat.guardArmor ?? 0) * 100)}%</bdi>` });
    }
  } else if (type === 'beacon') {
    const curProf = getBeaconProfile(level, branch, oc);
    const prevLevel = opts?.prevLevel ?? (level === 2 ? 1 : level === 3 ? (prevStat === stat ? 3 : 2) : 1);
    const prevProf = prevStat ? getBeaconProfile(prevLevel, prevStat === stat ? branch : 'none', prevOc) : null;
    const rng = oc ? Math.round(stat.range * 1.1) : stat.range;
    const prevRng = prevStat ? (prevOc ? Math.round(prevStat.range * 1.1) : prevStat.range) : null;
    chips.push({
      text: `${iconSvg('zap', { size: 12, className: 'ico-gold' })} <bdi dir="ltr">${prevProf && prevProf.speedPct !== curProf.speedPct ? `+${prevProf.speedPct}%→+${curProf.speedPct}%` : `+${curProf.speedPct}%`}</bdi>`,
      cls: 'chip-beacon-buff',
    });
    chips.push({
      text: `${iconSvg('coins', { size: 12, className: 'ico-gold' })} <bdi dir="ltr">${prevProf && prevProf.waveCash !== curProf.waveCash ? `+$${prevProf.waveCash}→+$${curProf.waveCash}` : `+$${curProf.waveCash}`}</bdi>`,
      cls: 'chip-vip-safe',
    });
    chips.push({
      text: `${iconSvg('crosshair', { size: 12, className: 'ico-cyan' })} ${t(lang, 'stat.range')} <bdi dir="ltr">${prevRng && prevRng !== rng ? `${prevRng}→${rng}` : rng}</bdi>`,
    });
    if (branch === 'a' && stat.damage > 0) {
      const pulseDmg = oc ? Math.round(stat.damage * 1.35) : stat.damage;
      const prevPulse = prevStat && prevStat.damage > 0 ? (prevOc ? Math.round(prevStat.damage * 1.35) : prevStat.damage) : null;
      chips.push({
        text: `${iconSvg('swords', { size: 12, className: 'ico-amber' })} ${t(lang, 'stat.dmg')} <bdi dir="ltr">${prevPulse && prevPulse !== pulseDmg ? `${prevPulse}→${pulseDmg}` : pulseDmg}</bdi>`,
      });
    }
  } else {
    const dmg = oc ? Math.round(stat.damage * 1.35) : stat.damage;
    const prevDmg = prevStat ? (prevOc ? Math.round(prevStat.damage * 1.35) : prevStat.damage) : null;
    const rng = oc ? Math.round(stat.range * 1.1) : stat.range;
    const prevRng = prevStat ? (prevOc ? Math.round(prevStat.range * 1.1) : prevStat.range) : null;
    chips.push({
      text: `${iconSvg('swords', { size: 12, className: 'ico-amber' })} ${t(lang, 'stat.dmg')} <bdi dir="ltr">${prevDmg && prevDmg !== dmg ? `${prevDmg}→${dmg}` : dmg}</bdi>`,
    });
    chips.push({
      text: `${iconSvg('crosshair', { size: 12, className: 'ico-cyan' })} ${t(lang, 'stat.range')} <bdi dir="ltr">${prevRng && prevRng !== rng ? `${prevRng}→${rng}` : rng}</bdi>`,
    });
    if (stat.splashRadius) {
      chips.push({ text: `${iconSvg('bomb', { size: 12, className: 'ico-amber' })} ${t(lang, 'stat.splash')} <bdi dir="ltr">${stat.splashRadius}</bdi>` });
    }
  }

  chips.push({ text: `${iconSvg('sparkles', { size: 12, className: 'ico-purple' })} ${resolveTowerTag(lang, type, branch)}`, cls: 'chip-special' });

  if (type === 'artillery') {
    chips.push({
      text: `${iconSvg('alertTriangle', { size: 12, className: 'ico-crimson' })} ${t(lang, 'stat.vipAoe')}`,
      cls: 'chip-vip-warn',
    });
  } else {
    chips.push({
      text: `${iconSvg('briefcase', { size: 12, className: 'ico-gold' })} ${t(lang, 'stat.safeVip')}`,
      cls: 'chip-vip-safe',
    });
  }

  return chips;
}

function showInspector(
  title: string,
  desc: string,
  chips: Array<{ text: string; cls?: string }> = [],
  costBadge = '',
  dock: 'left' | 'right' = 'right'
): void {
  gadgetInspectorActive = false;
  gadgetInspectorKey = '';
  entityInspectorCacheKey = '';
  entityInspectorChipsHtml = '';
  entityInspectorBadgeHtml = '';
  inspectedTowerId = null;
  inspectedTowerRenderKey = '';
  const chipsHtml =
    chips.length > 0
      ? `<div class="inspector-chips">${chips
          .map((c) => `<span class="stat-chip ${c.cls ?? ''}">${c.text}</span>`)
          .join('')}</div>`
      : '';
  const costHtml = costBadge ? `<span class="insp-cost" dir="ltr">${costBadge}</span>` : '';
  inspectorCard.classList.remove('insp-mode-enemy', 'insp-mode-vip');
  inspectorCard.innerHTML = `<div class="insp-head"><h4>${title}</h4>${costHtml}</div>${chipsHtml}<p>${desc}</p>`;
  inspectorCard.classList.toggle('dock-left', dock === 'left');
  inspectorCard.classList.toggle('dock-right-high', dock === 'right' && !waveCallWrap.classList.contains('hidden'));
  inspectorCard.classList.remove('hidden');
}

function getPriorityMeta(
  prio: TargetPriority | undefined,
  lang: Lang
): { prio: TargetPriority; icoHtml: string; icoSmallHtml: string; label: string; desc: string; cls: string } {
  const mode: TargetPriority = prio === 'strong' || prio === 'weak' ? prio : 'first';
  if (mode === 'strong') {
    return {
      prio: 'strong',
      icoHtml: iconSvg('dumbbell', { size: 17, className: 'ico-amber' }),
      icoSmallHtml: iconSvg('dumbbell', { size: 13, className: 'ico-amber' }),
      label: t(lang, 'prio.strong'),
      desc: t(lang, 'prio.strongDesc'),
      cls: 'prio-strong',
    };
  }
  if (mode === 'weak') {
    return {
      prio: 'weak',
      icoHtml: iconSvg('droplet', { size: 17, className: 'ico-crimson' }),
      icoSmallHtml: iconSvg('droplet', { size: 13, className: 'ico-crimson' }),
      label: t(lang, 'prio.weak'),
      desc: t(lang, 'prio.weakDesc'),
      cls: 'prio-weak',
    };
  }
  return {
    prio: 'first',
    icoHtml: iconSvg('target', { size: 17, className: 'ico-cyan' }),
    icoSmallHtml: iconSvg('target', { size: 13, className: 'ico-cyan' }),
    label: t(lang, 'prio.first'),
    desc: t(lang, 'prio.firstDesc'),
    cls: 'prio-first',
  };
}

function syncPriorityUiInPlace(tower: Tower, animateRadial = false): void {
  if (tower.type === 'barracks' || tower.type === 'beacon') return;
  const lang = engine.lang;
  const pm = getPriorityMeta(tower.targetPriority, lang);

  // Update open radial Target Priority button in-place (zero DOM clobber)
  const radBtn = radialMenu.querySelector<HTMLButtonElement>(`.priority-btn[data-tower-id="${tower.id}"]`);
  if (radBtn) {
    radBtn.classList.remove('prio-first', 'prio-strong', 'prio-weak');
    radBtn.classList.add(pm.cls);
    const icoEl = radBtn.querySelector<HTMLElement>('.radial-ico');
    const lblEl = radBtn.querySelector<HTMLElement>('.radial-lbl');
    const costEl = radBtn.querySelector<HTMLElement>('.radial-cost');
    if (icoEl) icoEl.innerHTML = pm.icoHtml;
    if (lblEl) lblEl.textContent = t(lang, 'prio.label');
    if (costEl) costEl.textContent = pm.label;
    if (animateRadial) {
      radBtn.classList.remove('is-pop');
      void radBtn.offsetWidth;
      radBtn.classList.add('is-pop');
    }
  }

  // Update Inspector Priority pill in-place if currently viewing this tower
  const inspBtn = inspectorCard.querySelector<HTMLButtonElement>(`.insp-prio-btn[data-tower-id="${tower.id}"]`);
  if (inspBtn) {
    inspBtn.classList.remove('prio-first', 'prio-strong', 'prio-weak');
    inspBtn.classList.add(pm.cls);
    const leftEl = inspBtn.querySelector<HTMLElement>('.insp-prio-left');
    if (leftEl) {
      leftEl.innerHTML = `${pm.icoSmallHtml} <span>${t(lang, 'prio.label')}:</span> <strong>${pm.label}</strong>`;
    }
  }
}

function cycleSelectedTowerPriority(towerId: number, dock?: 'left' | 'right'): void {
  const next = engine.cycleTowerTargetPriority(towerId);
  if (!next) return;
  const tower = engine.towers.find((tw) => tw.id === towerId);
  if (!tower) return;
  syncPriorityUiInPlace(tower, true);
  if (radialHoveringPriorityBtn && dock) {
    const pm = getPriorityMeta(tower.targetPriority, engine.lang);
    showInspector(
      `${pm.icoSmallHtml} ${t(engine.lang, 'prio.label')} · ${pm.label}`,
      pm.desc,
      [],
      pm.label,
      dock
    );
  }
}

function renderTowerInspector(tower: Tower, dock: 'left' | 'right', costBadge = ''): void {
  const lang = engine.lang;
  const isOverclocked = Boolean(tower.overclocked);
  const expectedKey = `${tower.id}:${tower.level}:${tower.branch}:${isOverclocked ? 'oc' : 'std'}:${costBadge}:${dock}:${lang}`;
  if (
    inspectedTowerId === tower.id &&
    inspectedTowerRenderKey === expectedKey &&
    !inspectorCard.classList.contains('hidden')
  ) {
    // Update live stats & priority pill in-place so interactive buttons (e.g. .insp-prio-btn) are NEVER destroyed mid-click
    inspectorCard.classList.toggle('dock-left', dock === 'left');
    inspectorCard.classList.toggle('dock-right-high', dock === 'right' && !waveCallWrap.classList.contains('hidden'));
    refreshSelectedTowerCombatStats();
    return;
  }

  const curStat = getTowerStat(tower.type, tower.level, tower.branch);
  const lvLabel = isOverclocked ? 'Lv.4' : `Lv.${tower.level}`;
  const title = `${resolveTowerTitle(lang, tower.type, tower.branch, tower.level)} · ${lvLabel}`;
  const desc = resolveTowerDesc(lang, tower.type, tower.branch, tower.level);
  const chips = buildTowerChips(tower.type, curStat, tower.branch, undefined, {
    level: tower.level,
    overclocked: isOverclocked,
  });
  const kills = Math.max(0, Math.round(tower.kills ?? 0));
  const totalDmg = Math.max(0, Math.round(tower.totalDamage ?? 0));
  const goldEarned = Math.max(0, Math.round(tower.goldEarned ?? 0));

  gadgetInspectorActive = false;
  gadgetInspectorKey = '';
  entityInspectorCacheKey = '';
  entityInspectorChipsHtml = '';
  entityInspectorBadgeHtml = '';
  inspectedTowerId = tower.id;
  inspectedTowerRenderKey = expectedKey;

  const isJammed = (tower.jamTimer ?? 0) > 0;
  const isFrozen = (tower.frozenTimer ?? 0) > 0;
  const isBeaconBuffed = tower.type !== 'beacon' && (tower.beaconSpeedMult ?? 1) < 0.99;
  const overclockChipHtml = isOverclocked
    ? `<span class="stat-chip chip-overclock" data-field="overclocked">${iconSvg('zap', { size: 12, className: 'ico-gold', fill: 'currentColor' })} ${escapeHtml(t(lang, 'overclock.badge'))}</span>`
    : '';
  const beaconBuffChipHtml = `<span class="stat-chip chip-beacon-buff${isBeaconBuffed ? '' : ' hidden'}" data-field="beaconBuff">${iconSvg('radio', { size: 12, className: 'ico-purple' })} ${escapeHtml(t(lang, 'beacon.buffedTag'))}</span>`;
  const jammedChipHtml = `<span class="stat-chip chip-jammed${isJammed ? '' : ' hidden'}" data-field="jammed">${iconSvg('radio', { size: 12, className: 'ico-cyan' })} ${escapeHtml(t(lang, 'inspect.statusJammed'))}</span>`;
  const frozenChipHtml = `<span class="stat-chip chip-frozen${isFrozen ? '' : ' hidden'}" data-field="frozen">${iconSvg('snowflake', { size: 12, className: 'ico-cyan' })} ${escapeHtml(t(lang, 'float.orbitalFreeze'))}</span>`;
  const chipsHtml = `<div class="inspector-chips">${overclockChipHtml}${beaconBuffChipHtml}${chips
    .map((c) => `<span class="stat-chip ${c.cls ?? ''}">${c.text}</span>`)
    .join('')}${jammedChipHtml}${frozenChipHtml}</div>`;
  const costHtml = costBadge ? `<span class="insp-cost" dir="ltr">${costBadge}</span>` : '';

  let prioHtml = '';
  if (tower.type !== 'barracks' && tower.type !== 'beacon') {
    const pm = getPriorityMeta(tower.targetPriority, lang);
    prioHtml = `
      <div class="insp-prio-bar">
        <button
          type="button"
          class="insp-prio-btn ${pm.cls}"
          data-tower-id="${tower.id}"
          title="${t(lang, 'prio.btnTip')}"
        >
          <span class="insp-prio-left">${pm.icoSmallHtml} <span>${t(lang, 'prio.label')}:</span> <strong>${pm.label}</strong></span>
          <span class="insp-prio-cycle">${iconSvg('rotateCcw', { size: 11 })}</span>
        </button>
      </div>
    `;
  }

  const statsHtml = `
    <div class="insp-combat-stats" data-tower-id="${tower.id}">
      <span class="insp-cs-item insp-cs-kills">${iconSvg('swords', { size: 12, className: 'ico-crimson' })} <span class="insp-cs-lbl">${t(lang, 'inspect.kills')}</span> <strong class="insp-cs-val" data-field="kills">${kills}</strong></span>
      <span class="insp-cs-sep" aria-hidden="true">·</span>
      <span class="insp-cs-item insp-cs-dmg">${iconSvg('zap', { size: 12, className: 'ico-cyan' })} <span class="insp-cs-lbl">${t(lang, 'inspect.totalDmg')}</span> <strong class="insp-cs-val" data-field="dmg">${totalDmg}</strong></span>
      <span class="insp-cs-gold-wrap${goldEarned > 0 || tower.type === 'beacon' ? '' : ' hidden'}"><span class="insp-cs-sep" aria-hidden="true">·</span><span class="insp-cs-item insp-cs-gold">${iconSvg('coins', { size: 12, className: 'ico-gold' })} <span class="insp-cs-lbl">${t(lang, 'inspect.goldEarned')}</span> <strong class="insp-cs-val" data-field="gold">+$${goldEarned}</strong></span></span>
    </div>
  `;

  inspectorCard.classList.remove('insp-mode-enemy', 'insp-mode-vip');
  inspectorCard.innerHTML = `<div class="insp-head"><h4>${title}</h4>${costHtml}</div>${chipsHtml}<p>${desc}</p>${prioHtml}${statsHtml}`;
  inspectorCard.classList.toggle('dock-left', dock === 'left');
  inspectorCard.classList.toggle('dock-right-high', dock === 'right' && !waveCallWrap.classList.contains('hidden'));
  inspectorCard.classList.remove('hidden');
}

function refreshSelectedTowerCombatStats(): void {
  if (!ui.selectedPadId || inspectedTowerId === null || inspectorCard.classList.contains('hidden')) return;
  const tower = engine.getTowerAtPad(ui.selectedPadId);
  if (!tower || tower.id !== inspectedTowerId) return;

  syncPriorityUiInPlace(tower, false);

  const beaconBuffEl = inspectorCard.querySelector<HTMLElement>('[data-field="beaconBuff"]');
  if (beaconBuffEl) {
    beaconBuffEl.classList.toggle('hidden', tower.type === 'beacon' || (tower.beaconSpeedMult ?? 1) >= 0.99);
  }
  const jammedEl = inspectorCard.querySelector<HTMLElement>('[data-field="jammed"]');
  if (jammedEl) {
    jammedEl.classList.toggle('hidden', (tower.jamTimer ?? 0) <= 0);
  }
  const frozenEl = inspectorCard.querySelector<HTMLElement>('[data-field="frozen"]');
  if (frozenEl) {
    frozenEl.classList.toggle('hidden', (tower.frozenTimer ?? 0) <= 0);
  }

  const statsEl = inspectorCard.querySelector<HTMLDivElement>('.insp-combat-stats');
  if (!statsEl) return;

  const killsStr = String(Math.max(0, Math.round(tower.kills ?? 0)));
  const dmgStr = String(Math.max(0, Math.round(tower.totalDamage ?? 0)));
  const goldEarned = Math.max(0, Math.round(tower.goldEarned ?? 0));

  const killsEl = statsEl.querySelector<HTMLElement>('[data-field="kills"]');
  if (killsEl && killsEl.textContent !== killsStr) killsEl.textContent = killsStr;

  const dmgEl = statsEl.querySelector<HTMLElement>('[data-field="dmg"]');
  if (dmgEl && dmgEl.textContent !== dmgStr) dmgEl.textContent = dmgStr;

  const goldWrap = statsEl.querySelector<HTMLElement>('.insp-cs-gold-wrap');
  const goldEl = statsEl.querySelector<HTMLElement>('[data-field="gold"]');
  if (goldWrap) {
    goldWrap.classList.toggle('hidden', goldEarned <= 0 && tower.type !== 'beacon');
  }
  if (goldEl && (goldEarned > 0 || tower.type === 'beacon')) {
    const goldStr = `+$${goldEarned}`;
    if (goldEl.textContent !== goldStr) goldEl.textContent = goldStr;
  }
}

// Delegated handlers for inspector interactive buttons (never destroyed by 120ms live refreshes)
inspectorCard.addEventListener('pointerdown', (ev) => {
  if (ev.target instanceof Element && ev.target.closest('.insp-close, .insp-prio-btn')) {
    ev.stopPropagation();
    lastUiPointerTs = performance.now();
  }
});

inspectorCard.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  if (ev.target.closest('.insp-close')) {
    ev.stopPropagation();
    lastUiPointerTs = performance.now();
    clearSelectedEntity();
    return;
  }
  const prioBtn = ev.target.closest<HTMLButtonElement>('.insp-prio-btn');
  if (prioBtn) {
    ev.stopPropagation();
    lastUiPointerTs = performance.now();
    const towerId = Number(prioBtn.dataset.towerId);
    if (Number.isFinite(towerId)) {
      cycleSelectedTowerPriority(towerId);
    }
  }
});

// ---- Tap-to-Inspect Live Enemy & Golden VIP Encyclopedia Card ----

function renderEntityInspectorCard(
  mode: 'enemy' | 'vip',
  entityId: number,
  imgSrc: string,
  title: string,
  badge: string,
  barPct: number,
  barLabel: string,
  chips: Array<{ text: string; cls?: string }>,
  tipText: string,
  dock: 'left' | 'right'
): void {
  const clampedPct = Math.max(0, Math.min(100, barPct));
  const chipsHtml = chips
    .map((c) => `<span class="stat-chip ${c.cls ?? ''}">${c.text}</span>`)
    .join('');

  inspectorCard.classList.toggle('insp-mode-enemy', mode === 'enemy');
  inspectorCard.classList.toggle('insp-mode-vip', mode === 'vip');
  inspectorCard.classList.toggle('dock-left', dock === 'left');
  inspectorCard.classList.toggle('dock-right-high', dock === 'right' && !waveCallWrap.classList.contains('hidden'));

  const cacheKey = `${mode}:${entityId}:${engine.lang}`;
  if (entityInspectorCacheKey === cacheKey && !inspectorCard.classList.contains('hidden')) {
    // Update live stats in-place so .insp-close button DOM node stays intact during mouse hold/clicks!
    if (entityInspectorBadgeHtml !== badge) {
      const badgeEl = inspectorCard.querySelector<HTMLSpanElement>('.insp-cost');
      if (badgeEl) badgeEl.innerHTML = badge;
      entityInspectorBadgeHtml = badge;
    }
    const hpFillEl = inspectorCard.querySelector<HTMLDivElement>('.insp-hp-fill');
    if (hpFillEl) hpFillEl.style.width = `${clampedPct}%`;
    const hpTextEl = inspectorCard.querySelector<HTMLSpanElement>('.insp-hp-text');
    if (hpTextEl && hpTextEl.textContent !== barLabel) hpTextEl.textContent = barLabel;
    if (chipsHtml !== entityInspectorChipsHtml) {
      const chipsEl = inspectorCard.querySelector<HTMLDivElement>('.inspector-chips');
      if (chipsEl) chipsEl.innerHTML = chipsHtml;
      entityInspectorChipsHtml = chipsHtml;
    }
    return;
  }

  gadgetInspectorActive = false;
  gadgetInspectorKey = '';
  entityInspectorCacheKey = cacheKey;
  entityInspectorChipsHtml = chipsHtml;
  entityInspectorBadgeHtml = badge;
  inspectedTowerId = null;
  inspectedTowerRenderKey = '';
  inspectorCard.innerHTML = `
    <div class="insp-entity-row">
      <div class="insp-thumb">
        <img src="${imgSrc}" alt="${title}" draggable="false" />
      </div>
      <div class="insp-entity-main">
        <div class="insp-head">
          <h4>${title}</h4>
          <span class="insp-cost" dir="ltr">${badge}</span>
          <button class="insp-close" type="button" aria-label="Close">${iconSvg('x', { size: 12, strokeWidth: 2.5 })}</button>
        </div>
        <div class="insp-hp-wrap">
          <div class="insp-hp-fill ${mode === 'vip' ? 'is-vip-bar' : ''}" style="width:${clampedPct}%"></div>
          <span class="insp-hp-text${mode === 'enemy' ? ' is-ltr-num' : ''}"${mode === 'enemy' ? ' dir="ltr"' : ''}>${barLabel}</span>
        </div>
      </div>
    </div>
    <div class="inspector-chips">${chipsHtml}</div>
    <div class="insp-tip-box">${tipText}</div>
  `;
  inspectorCard.classList.remove('hidden');
}

function renderEnemyInspector(enemy: Enemy): void {
  const lang = engine.lang;
  const name = tAny(lang, [`enemy.${enemy.kind}.name`, `enemy.${enemy.kind}`]);
  const hpCur = Math.max(0, Math.ceil(enemy.hp));
  const hpMax = Math.max(1, Math.ceil(enemy.maxHp));
  const hpPct = (hpCur / hpMax) * 100;
  const armorPct = Math.round(enemy.armor * 100);
  const mrPct = Math.round(enemy.magicResist * 100);

  const chips: Array<{ text: string; cls?: string }> = [];
  if (enemy.eliteAffix) {
    chips.push({
      text: `${iconSvg('crown', { size: 12, className: 'ico-gold' })} ${escapeHtml(t(lang, `elite.${enemy.eliteAffix}`))}`,
      cls: `chip-elite-${enemy.eliteAffix}`,
    });
  }
  if (enemy.isFlying) {
    chips.push({ text: `${iconSvg('plane', { size: 12, className: 'ico-cyan' })} ${escapeHtml(t(lang, 'codex.flyingTag'))}`, cls: 'chip-flying' });
  }
  if (enemy.camouflaged || enemy.kind === 'stealth') {
    chips.push({ text: `${iconSvg('eyeOff', { size: 12, className: 'ico-cyan' })} ${escapeHtml(t(lang, 'codex.stealthTag'))}`, cls: 'chip-stealth' });
  }
  if (armorPct >= 25) {
    chips.push({ text: `${iconSvg('shield', { size: 12 })} ${t(lang, 'inspect.armor')} <bdi dir="ltr">${armorPct}%</bdi>`, cls: 'chip-armor' });
  }
  if (mrPct >= 25) {
    chips.push({ text: `${iconSvg('sparkles', { size: 12 })} ${t(lang, 'inspect.mr')} <bdi dir="ltr">${mrPct}%</bdi>`, cls: 'chip-mr' });
  }
  chips.push(
    { text: `${iconSvg('gauge', { size: 12 })} ${t(lang, 'inspect.speed')} <bdi dir="ltr">${Math.round(enemy.baseSpeed)}</bdi>`, cls: enemy.baseSpeed >= 70 ? 'chip-speed' : '' },
    { text: `${iconSvg('heart', { size: 12, className: 'ico-crimson' })} ${t(lang, 'inspect.lifeCost')} <bdi dir="ltr">-${enemy.lifeCost}</bdi>` }
  );

  if (enemy.enraged) chips.push({ text: `${iconSvg('flame', { size: 12, className: 'ico-amber' })} ${t(lang, 'inspect.statusEnraged')}`, cls: 'chip-status' });
  if (enemy.stunTimer > 0) chips.push({ text: `${iconSvg('zap', { size: 12, className: 'ico-purple' })} ${t(lang, 'inspect.statusStunned')}`, cls: 'chip-special' });
  if (enemy.slowTimer > 0) chips.push({ text: `${iconSvg('snowflake', { size: 12, className: 'ico-cyan' })} ${t(lang, 'inspect.statusSlowed')}`, cls: 'chip-speed' });

  const badge = enemy.isBoss
    ? `${iconSvg('crown', { size: 12, className: 'ico-gold' })} +$${enemy.reward}`
    : `+$${enemy.reward}`;
  const dock: 'left' | 'right' = enemy.x > LOGICAL_W * 0.52 ? 'left' : 'right';

  renderEntityInspectorCard(
    'enemy',
    enemy.id,
    `./assets/enemy-${enemy.kind}.webp`,
    name,
    badge,
    hpPct,
    `HP ${hpCur} / ${hpMax}`,
    chips,
    tAny(lang, [`codex.${enemy.kind}.desc`, `enemy.${enemy.kind}.counter`]),
    dock
  );
}

function renderVipInspector(vip: VipUnit): void {
  const lang = engine.lang;
  const totalLen = Math.max(1, engine.getStage().sampledPaths[vip.lane].totalLength);
  const progressPct = Math.max(0, Math.min(100, Math.round((vip.dist / totalLen) * 100)));
  const isEscorted = vip.escortedByHero || vip.escortTime >= 1.2;
  const escortBonus = VIP_ESCORT_PAYOUT - VIP_PAYOUT;
  const livePayout = isEscorted ? vip.payout + escortBonus : vip.payout;

  const chips: Array<{ text: string; cls?: string }> = [
    isEscorted
      ? { text: `${iconSvg('briefcase', { size: 12, className: 'ico-gold' })} ${t(lang, 'inspect.vipEscorted', { g: livePayout })}`, cls: 'chip-vip-safe' }
      : { text: `${iconSvg('briefcase', { size: 12, className: 'ico-gold' })} ${t(lang, 'inspect.vipSolo', { g: livePayout })}`, cls: 'chip-vip-safe' },
    { text: `${iconSvg('gauge', { size: 12 })} ${t(lang, 'inspect.speed')} <bdi dir="ltr">${Math.round(vip.baseSpeed)}</bdi>`, cls: 'chip-speed' },
    { text: `${iconSvg('alertTriangle', { size: 12, className: 'ico-crimson' })} ${t(lang, 'stat.vipAoe')}`, cls: 'chip-vip-warn' },
  ];
  if (vip.fleeing) {
    chips.unshift({ text: `${iconSvg('wind', { size: 12, className: 'ico-crimson' })} ${t(lang, 'inspect.fleeing')}`, cls: 'chip-vip-warn' });
  } else if (isEscorted) {
    chips.push({
      text: vip.aoeShieldUsed
        ? `${iconSvg('alertTriangle', { size: 12, className: 'ico-amber' })} ${t(lang, 'inspect.shieldUsed')}`
        : `${iconSvg('shieldCheck', { size: 12, className: 'ico-purple' })} ${t(lang, 'inspect.shieldReady')}`,
      cls: vip.aoeShieldUsed ? 'chip-status' : 'chip-special',
    });
  }

  const dock: 'left' | 'right' = vip.x > LOGICAL_W * 0.52 ? 'left' : 'right';

  renderEntityInspectorCard(
    'vip',
    vip.id,
    './assets/vip-exec.webp',
    t(lang, 'enemy.vip.name'),
    `+$${livePayout}`,
    progressPct,
    t(lang, 'inspect.progress', { p: progressPct }),
    chips,
    t(lang, 'enemy.vip.counter'),
    dock
  );
}

function refreshSelectedEntityInspector(): void {
  const sel = ui.selectedEntity;
  if (!sel) return;
  if (sel.kind === 'enemy') {
    const enemy = engine.enemies.find((e) => e.id === sel.id && e.hp > 0);
    if (!enemy) {
      clearSelectedEntity();
      return;
    }
    renderEnemyInspector(enemy);
  } else {
    const vip = engine.vips.find((v) => v.id === sel.id);
    if (!vip) {
      clearSelectedEntity();
      return;
    }
    renderVipInspector(vip);
  }
}

// ---- Smarter Edge-Clamped Kingdom Rush Radial Tower Menu ----

interface RadialBtnDef {
  dx: number;
  dy: number;
  ico: string;
  label: string;
  costText: string;
  keycap?: string;
  cost?: number;
  baseCost?: number;
  isOverclockBtn?: boolean;
  towerId?: number;
  isPriorityBtn?: boolean;
  unaffordable: boolean;
  isMax?: boolean;
  extraClass: string;
  previewRange?: RenderUIState['previewRange'];
  onInspect: () => void;
  onClick: (btnEl: HTMLButtonElement) => void;
}

function triggerUnaffordableFeedback(btnEl: HTMLButtonElement, missingGold: number): void {
  audioExt.error?.();
  btnEl.classList.remove('is-shake');
  void btnEl.offsetWidth;
  btnEl.classList.add('is-shake');
  showToast(t(engine.lang, 'hud.notEnoughGold', { g: Math.max(1, missingGold) }), 'warn');
}

function buildRadialRenderKey(padId: string, existing: Tower | undefined, stageW: number, stageH: number): string {
  const towerSig = existing
    ? `${existing.id}:${existing.level}:${existing.branch}:${existing.overclocked ? 'oc' : 'std'}`
    : 'empty';
  const masteryLv = loadStarUpgrades().beacon_mastery ?? 0;
  const discountSig = `${engine.hasPolicy('temu_flash_sale') ? 'sale' : 'std'}:${engine.activeDaily?.mutator === 'turbo_economy' ? 'turbo' : 'std'}:m${masteryLv}:r${engine.relicId ?? selectedRelicId}`;
  return `${engine.stageId}:${padId}:${towerSig}:${discountSig}:${engine.lang}:${Math.round(stageW)}x${Math.round(stageH)}`;
}

function syncOpenRadialMenu(): void {
  if (!ui.selectedPadId) return;
  const pad = engine.getStage().pads.find((p) => p.id === ui.selectedPadId);
  if (!pad) {
    closeRadialMenu();
    return;
  }
  const existing = engine.getTowerAtPad(ui.selectedPadId);
  const stageRect = stageWrap.getBoundingClientRect();
  const stageW = stageRect.width || LOGICAL_W;
  const stageH = stageRect.height || LOGICAL_H;
  const expectedKey = buildRadialRenderKey(ui.selectedPadId, existing, stageW, stageH);

  if (expectedKey !== radialMenuRenderKey) {
    renderRadialMenu(ui.selectedPadId);
    return;
  }

  // Update button affordability & priority badge in-place so hover / previewRange / active clicks are NEVER clobbered!
  radialMenu.querySelectorAll<HTMLButtonElement>('.radial-btn[data-cost]').forEach((btn) => {
    const isOverclock = btn.dataset.overclock === '1';
    const baseCost = Number(btn.dataset.baseCost);
    const rawCost = Number(btn.dataset.cost);
    const cost = isOverclock
      ? engine.getOverclockCost()
      : Number.isFinite(baseCost)
        ? engine.getTowerCost(baseCost)
        : rawCost;
    if (!Number.isFinite(cost)) return;
    btn.dataset.cost = String(cost);
    const costEl = btn.querySelector<HTMLSpanElement>('.radial-cost');
    if (costEl && costEl.textContent !== `$${cost}`) {
      costEl.textContent = `$${cost}`;
    }
    const isUnaffordable = engine.gold < cost;
    btn.classList.toggle('unaffordable', isUnaffordable);
    if (isUnaffordable) btn.setAttribute('aria-disabled', 'true');
    else btn.removeAttribute('aria-disabled');
  });

  if (existing) {
    syncPriorityUiInPlace(existing, false);
    if (!radialHoveringBtn) {
      refreshSelectedTowerCombatStats();
    }
  }
}

function renderRadialMenu(padId: string): void {
  const pad = engine.getStage().pads.find((p) => p.id === padId);
  if (!pad) return closeRadialMenu();

  ui.selectedPadId = padId;
  ui.previewRange = null;
  radialHoveringBtn = false;
  radialHoveringPriorityBtn = false;

  const stageRect = stageWrap.getBoundingClientRect();
  const stageW = stageRect.width || LOGICAL_W;
  const stageH = stageRect.height || LOGICAL_H;
  const scale = Math.max(0.66, Math.min(1.0, stageW / 1060));

  const padX = (pad.x / LOGICAL_W) * stageW;
  const padY = (pad.y / LOGICAL_H) * stageH;

  // Compute live HUD-safe clamping rectangle inside #stage-wrap
  const hudTopRect = hudTop.getBoundingClientRect();
  const hudBottomRect = hudBottom.getBoundingClientRect();
  const minY = Math.max(46 * scale, (hudTopRect.bottom > stageRect.top ? hudTopRect.bottom - stageRect.top : 52) + 8);
  const maxY = Math.min(stageH - 56 * scale, (hudBottomRect.top > stageRect.top ? hudBottomRect.top - stageRect.top : stageH - 72) - 8);
  const minX = 8;
  const maxX = stageW - 8;

  const nearTop = padY - 94 * scale < minY;
  const nearBottom = padY + 94 * scale > maxY;
  const dock: 'left' | 'right' = pad.x > LOGICAL_W * 0.52 ? 'left' : 'right';

  const existing: Tower | undefined = engine.getTowerAtPad(padId);
  radialMenuRenderKey = buildRadialRenderKey(padId, existing, stageW, stageH);

  radialMenu.style.setProperty('--radial-scale', scale.toFixed(3));
  radialMenu.style.left = `${padX}px`;
  radialMenu.style.top = `${padY}px`;
  radialMenu.innerHTML = '<div class="radial-ring"></div>';
  radialMenu.classList.remove('hidden');

  const defs: RadialBtnDef[] = [];

  const showDefaultPadInspector = () => {
    if (!existing) {
      showInspector(
        t(engine.lang, 'ui.chooseTower'),
        t(engine.lang, 'ui.chooseTowerDesc'),
        [],
        '',
        dock
      );
    } else {
      renderTowerInspector(existing, dock);
    }
  };

  if (!existing) {
    // 5-Petal Pentagon Build Menu (-90°, -18°, 54°, 126°, 198°) with zero overlap & clean edge clamping
    const pentagonRadius = 78;
    const pentagonSpec: Array<{ type: TowerBaseType; ico: string; deg: number; keycap: string; extraClass: string }> = [
      { type: 'barracks', ico: iconSvg('shield', { size: 17, className: 'ico-cyan' }), deg: -90, keycap: 'Q', extraClass: 'build-petal' },
      { type: 'archer', ico: iconSvg('crosshair', { size: 17, className: 'ico-amber' }), deg: -18, keycap: 'W', extraClass: 'build-petal' },
      { type: 'mage', ico: iconSvg('wand2', { size: 17, className: 'ico-purple' }), deg: 54, keycap: 'E', extraClass: 'build-petal' },
      { type: 'artillery', ico: iconSvg('bomb', { size: 17, className: 'ico-crimson' }), deg: 126, keycap: 'R', extraClass: 'build-petal artillery-warn' },
      { type: 'beacon', ico: iconSvg('radio', { size: 17, className: 'ico-gold' }), deg: 198, keycap: 'T', extraClass: 'build-petal beacon-petal' },
    ];

    for (const sp of pentagonSpec) {
      const rad = (sp.deg * Math.PI) / 180;
      const dx = Math.cos(rad) * pentagonRadius;
      const dy = Math.sin(rad) * pentagonRadius;
      const stat = getTowerStat(sp.type, 1, 'none');
      const buildCost = engine.getTowerCost(stat.cost);
      const title = resolveTowerTitle(engine.lang, sp.type, 'none');
      const desc = resolveTowerDesc(engine.lang, sp.type, 'none', 1);
      const chips = buildTowerChips(sp.type, stat, 'none', undefined, { level: 1 });
      const previewRange: RenderUIState['previewRange'] = {
        x: pad.x,
        y: pad.y,
        range: stat.range,
        splashRadius: stat.splashRadius,
        isArtillery: sp.type === 'artillery',
      };
      defs.push({
        dx: dx * scale,
        dy: dy * scale,
        ico: sp.ico,
        label: title,
        costText: `$${buildCost}`,
        keycap: sp.keycap,
        cost: buildCost,
        baseCost: stat.cost,
        unaffordable: engine.gold < buildCost,
        extraClass: sp.extraClass,
        previewRange,
        onInspect: () => showInspector(title, desc, chips, `$${buildCost}`, dock),
        onClick: (btnEl) => {
          if (engine.gold < buildCost) {
            showInspector(title, desc, chips, `$${buildCost}`, dock);
            triggerUnaffordableFeedback(btnEl, buildCost - engine.gold);
            return;
          }
          if (engine.buildTower(padId, sp.type)) {
            closeRadialMenu();
            notifyTutorialEvent('build');
          }
        },
      });
    }

    showDefaultPadInspector();
  } else {
    const curStat = getTowerStat(existing.type, existing.level, existing.branch);
    const title = `${resolveTowerTitle(engine.lang, existing.type, existing.branch, existing.level)} · Lv.${existing.level}`;
    showDefaultPadInspector();

    const isBarracks = existing.type === 'barracks';
    const isBeacon = existing.type === 'beacon';

    if (existing.level === 1) {
      const st = getTowerStat(existing.type, 2, 'none');
      const upgCost = engine.getTowerCost(st.cost);
      const upgTitle = isBeacon
        ? `${resolveTowerTitle(engine.lang, 'beacon', 'none', 2)} · Lv.2`
        : `${title} → Lv.2`;
      const upgDesc = resolveTowerDesc(engine.lang, existing.type, 'none', 2);
      const upgChips = buildTowerChips(existing.type, st, 'none', curStat, { level: 2, prevLevel: 1 });
      const pos = nearTop
        ? { dx: -68, dy: 14 }
        : nearBottom
          ? { dx: 0, dy: -76 }
          : { dx: 0, dy: -68 };
      defs.push({
        dx: pos.dx * scale,
        dy: pos.dy * scale,
        ico: iconSvg('arrowUp', { size: 17, className: 'ico-gold', strokeWidth: 2.4 }),
        label: `${t(engine.lang, 'ui.upgrade')} Lv.2`,
        costText: `$${upgCost}`,
        keycap: 'U',
        cost: upgCost,
        baseCost: st.cost,
        unaffordable: engine.gold < upgCost,
        extraClass: existing.type === 'artillery' ? 'artillery-warn' : isBeacon ? 'beacon-petal' : '',
        previewRange: {
          x: pad.x,
          y: pad.y,
          range: st.range,
          splashRadius: st.splashRadius,
          isArtillery: existing.type === 'artillery',
        },
        onInspect: () => showInspector(upgTitle, upgDesc, upgChips, `$${upgCost}`, dock),
        onClick: (btnEl) => {
          if (engine.gold < upgCost) {
            showInspector(upgTitle, upgDesc, upgChips, `$${upgCost}`, dock);
            triggerUnaffordableFeedback(btnEl, upgCost - engine.gold);
            return;
          }
          if (engine.upgradeTower(existing.id, 'none')) closeRadialMenu();
        },
      });
    } else if (existing.level === 2) {
      const stA = getTowerStat(existing.type, 3, 'a');
      const stB = getTowerStat(existing.type, 3, 'b');
      const costA = engine.getTowerCost(stA.cost);
      const costB = engine.getTowerCost(stB.cost);
      const nameA = resolveTowerTitle(engine.lang, existing.type, 'a', 3);
      const descA = resolveTowerDesc(engine.lang, existing.type, 'a', 3);
      const nameB = resolveTowerTitle(engine.lang, existing.type, 'b', 3);
      const descB = resolveTowerDesc(engine.lang, existing.type, 'b', 3);
      const chipsA = buildTowerChips(existing.type, stA, 'a', curStat, { level: 3, prevLevel: 2 });
      const chipsB = buildTowerChips(existing.type, stB, 'b', curStat, { level: 3, prevLevel: 2 });
      const posA = nearTop ? { dx: -74, dy: 8 } : nearBottom ? { dx: -74, dy: -70 } : { dx: -70, dy: -54 };
      const posB = nearTop ? { dx: 74, dy: 8 } : nearBottom ? { dx: 74, dy: -70 } : { dx: 70, dy: -54 };
      const brIcons = BRANCH_ICONS[existing.type];

      defs.push({
        dx: posA.dx * scale,
        dy: posA.dy * scale,
        ico: iconSvg(brIcons.a.ico, { size: 17, className: brIcons.a.cls }),
        label: nameA,
        costText: `$${costA}`,
        cost: costA,
        baseCost: stA.cost,
        unaffordable: engine.gold < costA,
        extraClass: existing.type === 'artillery' ? 'artillery-warn' : isBeacon ? 'beacon-petal' : '',
        previewRange: {
          x: pad.x,
          y: pad.y,
          range: stA.range,
          splashRadius: stA.splashRadius,
          isArtillery: existing.type === 'artillery',
        },
        onInspect: () => showInspector(nameA, descA, chipsA, `$${costA}`, dock),
        onClick: (btnEl) => {
          if (engine.gold < costA) {
            showInspector(nameA, descA, chipsA, `$${costA}`, dock);
            triggerUnaffordableFeedback(btnEl, costA - engine.gold);
            return;
          }
          if (engine.upgradeTower(existing.id, 'a')) closeRadialMenu();
        },
      });
      defs.push({
        dx: posB.dx * scale,
        dy: posB.dy * scale,
        ico: iconSvg(brIcons.b.ico, { size: 17, className: brIcons.b.cls }),
        label: nameB,
        costText: `$${costB}`,
        cost: costB,
        baseCost: stB.cost,
        unaffordable: engine.gold < costB,
        extraClass: existing.type === 'artillery' ? 'artillery-warn' : isBeacon ? 'beacon-petal' : '',
        previewRange: {
          x: pad.x,
          y: pad.y,
          range: stB.range,
          splashRadius: stB.splashRadius,
          isArtillery: existing.type === 'artillery',
        },
        onInspect: () => showInspector(nameB, descB, chipsB, `$${costB}`, dock),
        onClick: (btnEl) => {
          if (engine.gold < costB) {
            showInspector(nameB, descB, chipsB, `$${costB}`, dock);
            triggerUnaffordableFeedback(btnEl, costB - engine.gold);
            return;
          }
          if (engine.upgradeTower(existing.id, 'b')) closeRadialMenu();
        },
      });
    } else if (!existing.overclocked) {
      const posOverclock = nearTop
        ? { dx: -68, dy: 14 }
        : nearBottom
          ? { dx: 0, dy: -76 }
          : { dx: 0, dy: -70 };
      const ocCost = engine.getOverclockCost();
      const ocLabel = t(engine.lang, 'overclock.btn');
      const ocTip = t(engine.lang, 'overclock.tip');
      const ocChips = buildTowerChips(existing.type, curStat, existing.branch, curStat, {
        level: 3,
        prevLevel: 3,
        overclocked: true,
        prevOverclocked: false,
      });
      defs.push({
        dx: posOverclock.dx * scale,
        dy: posOverclock.dy * scale,
        ico: iconSvg('zap', { size: 17, className: 'ico-gold', fill: 'currentColor' }),
        label: ocLabel,
        costText: `$${ocCost}`,
        keycap: 'U',
        cost: ocCost,
        isOverclockBtn: true,
        unaffordable: engine.gold < ocCost,
        extraClass: 'overclock-btn',
        previewRange: {
          x: pad.x,
          y: pad.y,
          range: Math.round(curStat.range * 1.1),
          splashRadius: curStat.splashRadius,
          isArtillery: existing.type === 'artillery',
        },
        onInspect: () =>
          showInspector(
            `${iconSvg('zap', { size: 13, className: 'ico-gold', fill: 'currentColor' })} ${escapeHtml(ocLabel)}`,
            escapeHtml(ocTip),
            ocChips,
            `$${engine.getOverclockCost()}`,
            dock
          ),
        onClick: (btnEl) => {
          const liveCost = engine.getOverclockCost();
          if (engine.gold < liveCost) {
            showInspector(
              `${iconSvg('zap', { size: 13, className: 'ico-gold', fill: 'currentColor' })} ${escapeHtml(ocLabel)}`,
              escapeHtml(ocTip),
              ocChips,
              `$${liveCost}`,
              dock
            );
            triggerUnaffordableFeedback(btnEl, liveCost - engine.gold);
            return;
          }
          if (engine.overclockTower(existing.id)) {
            renderRadialMenu(padId);
            refreshHud();
          }
        },
      });
    } else {
      const posMax = nearTop
        ? { dx: -68, dy: 14 }
        : nearBottom
          ? { dx: 0, dy: -76 }
          : { dx: 0, dy: -68 };
      const ocBadge = t(engine.lang, 'overclock.badge');
      const maxLabel = t(engine.lang, 'ui.max');
      defs.push({
        dx: posMax.dx * scale,
        dy: posMax.dy * scale,
        ico: iconSvg('zap', { size: 17, className: 'ico-gold', fill: 'currentColor' }),
        label: ocBadge,
        costText: maxLabel,
        unaffordable: false,
        isMax: true,
        extraClass: 'is-max is-overclocked',
        previewRange: null,
        onInspect: () => renderTowerInspector(existing, dock, ocBadge),
        onClick: () => renderTowerInspector(existing, dock, ocBadge),
      });
    }

    const posLeftAction = nearTop
      ? existing.level === 2
        ? { dx: -52, dy: 76 }
        : { dx: 0, dy: 76 }
      : nearBottom
        ? { dx: -68, dy: -6 }
        : { dx: -68, dy: 56 };

    if (isBarracks) {
      defs.push({
        dx: posLeftAction.dx * scale,
        dy: posLeftAction.dy * scale,
        ico: iconSvg('flag', { size: 17, className: 'ico-cyan' }),
        label: t(engine.lang, 'ui.rally'),
        costText: '',
        unaffordable: false,
        extraClass: 'rally-btn',
        previewRange: null,
        onInspect: () => showInspector(t(engine.lang, 'ui.rally'), t(engine.lang, 'hint.rally'), [], '', dock),
        onClick: () => {
          ui.targetingMode = 'rally';
          ui.rallyTowerId = existing.id;
          closeRadialMenu();
          updateTargetingHint();
        },
      });
    } else if (!isBeacon) {
      const pm = getPriorityMeta(existing.targetPriority, engine.lang);
      defs.push({
        dx: posLeftAction.dx * scale,
        dy: posLeftAction.dy * scale,
        ico: pm.icoHtml,
        label: t(engine.lang, 'prio.label'),
        costText: pm.label,
        towerId: existing.id,
        isPriorityBtn: true,
        unaffordable: false,
        extraClass: `priority-btn ${pm.cls}`,
        previewRange: null,
        onInspect: () => {
          const curPm = getPriorityMeta(existing.targetPriority, engine.lang);
          showInspector(
            `${curPm.icoSmallHtml} ${t(engine.lang, 'prio.label')} · ${curPm.label}`,
            curPm.desc,
            [],
            curPm.label,
            dock
          );
        },
        onClick: () => {
          cycleSelectedTowerPriority(existing.id, dock);
        },
      });
    }

    const refundRate = engine.relicId === 'black_card' ? 0.9 : 0.72;
    const refund = Math.round(existing.totalSpent * refundRate);
    const posSell = isBeacon
      ? nearTop
        ? existing.level === 2
          ? { dx: 0, dy: 78 }
          : { dx: 68, dy: 14 }
        : nearBottom
          ? { dx: 0, dy: -6 }
          : { dx: 0, dy: 68 }
      : nearTop
        ? existing.level === 2
          ? { dx: 52, dy: 76 }
          : { dx: 68, dy: 14 }
        : nearBottom
          ? { dx: 68, dy: -6 }
          : { dx: 68, dy: 56 };

    defs.push({
      dx: posSell.dx * scale,
      dy: posSell.dy * scale,
      ico: iconSvg('coins', { size: 17, className: 'ico-gold' }),
      label: t(engine.lang, 'ui.sell'),
      costText: `+$${refund}`,
      keycap: 'S',
      unaffordable: false,
      extraClass: 'sell-btn',
      previewRange: null,
      onInspect: () => showInspector(`${t(engine.lang, 'ui.sell')} (+$${refund})`, title, [], `+$${refund}`, dock),
      onClick: () => {
        if (engine.sellTower(existing.id)) closeRadialMenu();
      },
    });
  }

  // Create elements, then strictly clamp every button inside HUD-safe stage bounds!
  const entries: Array<{ el: HTMLButtonElement; dx: number; dy: number }> = [];
  for (const def of defs) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `radial-btn ${def.extraClass} ${def.unaffordable ? 'unaffordable' : ''}`.trim();
    b.title = def.label;
    if (def.cost !== undefined) b.dataset.cost = String(def.cost);
    if (def.baseCost !== undefined) b.dataset.baseCost = String(def.baseCost);
    if (def.keycap) b.dataset.hotkey = def.keycap.toLowerCase();
    if (def.isOverclockBtn) b.dataset.overclock = '1';
    if (def.towerId !== undefined) b.dataset.towerId = String(def.towerId);
    if (def.unaffordable) b.setAttribute('aria-disabled', 'true');
    b.style.left = `${def.dx}px`;
    b.style.top = `${def.dy}px`;
    const keycapHtml = def.keycap
      ? `<span class="radial-keycap" aria-hidden="true">${escapeHtml(def.keycap)}</span>`
      : '';
    const warnBadgeHtml = def.extraClass.includes('artillery-warn')
      ? `<span class="radial-warn-badge" aria-hidden="true">${iconSvg('alertTriangle', { size: 11, strokeWidth: 2.5 })}</span>`
      : '';
    b.innerHTML = `${keycapHtml}${warnBadgeHtml}<span class="radial-ico">${def.ico}</span><span class="radial-lbl">${def.label}</span><span class="radial-cost">${def.costText}</span>`;

    const activatePreview = () => {
      radialHoveringBtn = true;
      radialHoveringPriorityBtn = Boolean(def.isPriorityBtn);
      ui.previewRange = def.previewRange ?? null;
      def.onInspect();
    };
    const clearPreview = () => {
      ui.previewRange = null;
      radialHoveringBtn = false;
      radialHoveringPriorityBtn = false;
      if (ui.selectedPadId === padId) {
        showDefaultPadInspector();
      }
    };

    b.addEventListener('pointerenter', activatePreview);
    b.addEventListener('focus', activatePreview);
    b.addEventListener('pointerleave', clearPreview);
    b.addEventListener('blur', (ev) => {
      // Skip redundant blur teardown after pointerleave or when focus moves into inspectorCard (prevents clobbering .insp-prio-btn mid-click)
      if (!radialHoveringBtn && !ui.previewRange) return;
      if (ev.relatedTarget instanceof Node && inspectorCard.contains(ev.relatedTarget)) {
        ui.previewRange = null;
        radialHoveringBtn = false;
        radialHoveringPriorityBtn = false;
        return;
      }
      clearPreview();
    });
    b.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      lastUiPointerTs = performance.now();
    });
    b.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (ev.detail > 0) lastUiPointerTs = performance.now();
      def.onClick(b);
    });
    radialMenu.appendChild(b);
    entries.push({ el: b, dx: def.dx, dy: def.dy });
  }

  // Measure actual rendered button sizes, guarantee non-overlap, and group-shift inside HUD-safe bounds
  const boxes = entries.map((entry) => ({
    el: entry.el,
    cx: padX + entry.dx,
    cy: padY + entry.dy,
    bw: entry.el.offsetWidth || 84 * scale,
    bh: entry.el.offsetHeight || 52 * scale,
  }));

  // 1) Pairwise separation pass to guarantee >= 7px gap between any two buttons
  const minGap = 7;
  for (let iter = 0; iter < 6; iter++) {
    let moved = false;
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const overlapX = (a.bw + b.bw) / 2 + minGap - Math.abs(a.cx - b.cx);
        const overlapY = (a.bh + b.bh) / 2 + minGap - Math.abs(a.cy - b.cy);
        if (overlapX > 0 && overlapY > 0) {
          moved = true;
          if (overlapY <= overlapX) {
            const dir = a.cy <= b.cy ? -1 : 1;
            const push = overlapY / 2 + 0.5;
            a.cy += dir * push;
            b.cy -= dir * push;
          } else {
            const dir = a.cx <= b.cx ? -1 : 1;
            const push = overlapX / 2 + 0.5;
            a.cx += dir * push;
            b.cx -= dir * push;
          }
        }
      }
    }
    if (!moved) break;
  }

  // 2) Compute whole-group bounding box and shift all buttons together into [minX..maxX] x [minY..maxY]
  if (boxes.length > 0) {
    let gMinX = Infinity;
    let gMaxX = -Infinity;
    let gMinY = Infinity;
    let gMaxY = -Infinity;
    for (const b of boxes) {
      gMinX = Math.min(gMinX, b.cx - b.bw / 2);
      gMaxX = Math.max(gMaxX, b.cx + b.bw / 2);
      gMinY = Math.min(gMinY, b.cy - b.bh / 2);
      gMaxY = Math.max(gMaxY, b.cy + b.bh / 2);
    }

    let shiftX = 0;
    let shiftY = 0;
    if (gMinX < minX) shiftX = minX - gMinX;
    else if (gMaxX > maxX) shiftX = maxX - gMaxX;

    if (gMinY < minY) shiftY = minY - gMinY;
    else if (gMaxY > maxY) shiftY = maxY - gMaxY;

    for (const b of boxes) {
      const finalX = Math.max(minX + b.bw / 2, Math.min(maxX - b.bw / 2, b.cx + shiftX));
      const finalY = Math.max(minY + b.bh / 2, Math.min(maxY - b.bh / 2, b.cy + shiftY));
      b.el.style.left = `${Math.round(finalX - padX)}px`;
      b.el.style.top = `${Math.round(finalY - padY)}px`;
    }
  }
}

// ---- Shareable Satirical Result Card + Clipboard Recap ----

function buildRunRecapText(kind: 'victory' | 'defeat' | 'endless_over'): string {
  const s = engine.stats;
  const lang = engine.lang;
  const stage = engine.getStage();
  const stageName = t(lang, `stage.${stage.id}.name`);
  const stars = engine.getStars();
  const diffLabel = t(lang, `diff.${engine.difficulty}`);
  const runTag = `${stageName} · ${diffLabel}`;
  const isSaint = kind === 'victory' && engine.isTrueMitSaint();
  const tags = [
    kind === 'victory' && engine.ironMode ? t(lang, 'iron.badge') : '',
    kind === 'victory' && engine.bossRushMode ? t(lang, 'bossRush.badge') : '',
    kind === 'victory' && engine.activeDaily ? t(lang, 'daily.posterBadge', { date: engine.activeDaily.dateKey }) : '',
    isSaint ? t(lang, 'result.saintShort') : '',
    kind === 'victory' && isTrilogyComplete() ? t(lang, 'result.trilogyShort') : '',
  ]
    .filter(Boolean)
    .map((tag) => ` | ${tag}`)
    .join('');

  const policyNames = engine.activePolicies
    .map((id) => {
      const def = getPolicyDef(id);
      return def ? getPolicyTitle(def, lang) : '';
    })
    .filter(Boolean);

  const header =
    kind === 'victory'
      ? t(lang, 'recap.victory', { run: runTag, w: engine.waveIndex, stars, tags })
      : kind === 'endless_over'
        ? t(lang, 'recap.endless', { run: runTag, w: engine.waveIndex })
        : t(lang, 'recap.defeat', { run: runTag, w: Math.max(1, engine.waveIndex) });

  const policies =
    policyNames.length > 0
      ? t(lang, 'recap.policies', { list: policyNames.join(' / ') })
      : '';
  const statsLine = t(lang, 'recap.stats', {
    vips: s.vipsEscorted,
    stolen: s.goldStolen,
    rugs: s.rugsBurst,
    policies,
  });
  const footer = t(lang, 'recap.footer');
  return `${header}\n${statsLine}\n${footer}`;
}

function getRunMvpDisplay(lang: Lang): { html: string; posterText: string } | null {
  const mvp: TowerMvpSummary | null = engine.stats.mvpTower ?? engine.getMvpTower?.() ?? null;
  if (!mvp) return null;
  const towerName = resolveTowerTitle(lang, mvp.type, mvp.branch, mvp.level);
  const detailText =
    mvp.type === 'beacon' && mvp.totalDamage <= 0
      ? t(lang, 'mvp.beaconFmt', {
          name: towerName,
          gold: Math.round(mvp.goldEarned).toLocaleString(),
        })
      : t(lang, 'mvp.fmt', {
          name: towerName,
          kills: Math.round(mvp.kills),
          dmg: Math.round(mvp.totalDamage).toLocaleString(),
        });
  const ocTag = mvp.overclocked
    ? `<span class="result-mvp-oc">${iconSvg('zap', { size: 11, className: 'ico-gold', fill: 'currentColor' })}<span>${escapeHtml(t(lang, 'overclock.badge'))}</span></span>`
    : '';
  const html = `
    <span class="result-mvp-badge">${iconSvg('trophy', { size: 12, className: 'ico-gold' })}<span>${escapeHtml(t(lang, 'mvp.label'))}</span></span>
    <span class="result-mvp-detail">${escapeHtml(detailText)}</span>
    ${ocTag}
  `;
  const posterName = mvp.overclocked ? `${towerName} (${t(lang, 'overclock.badge')})` : towerName;
  const posterText = t(lang, 'mvp.posterFmt', { name: posterName });
  return { html, posterText };
}

function renderResultModalContent(kind: 'victory' | 'defeat' | 'endless_over'): void {
  const lang = engine.lang;
  const stage = engine.getStage();
  const stageName = t(lang, `stage.${stage.id}.name`);
  const isSaint = kind === 'victory' && engine.isTrueMitSaint();
  resultRank.classList.toggle('rank-saint', isSaint);

  const stageIdx = STAGE_ORDER.indexOf(engine.stageId);
  const isFinalStage = stageIdx === STAGE_ORDER.length - 1;
  const totalCampaignWaves = engine.getTotalCampaignWaves();
  const nextStageId: StageId | null =
    kind === 'victory' && !engine.bossRushMode && !engine.activeDaily && stageIdx >= 0 && stageIdx + 1 < STAGE_ORDER.length
      ? STAGE_ORDER[stageIdx + 1]
      : null;

  if (nextStageId) {
    const nextName = t(lang, `stage.${nextStageId}.name`);
    btnNextStage.dataset.nextStage = nextStageId;
    btnNextStage.innerHTML = `${iconSvg(STAGE_ICONS[nextStageId], { size: 16 })}<span>${escapeHtml(
      t(lang, 'stage.nextBtn', { n: stageIdx + 2, name: nextName })
    )}</span>`;
    btnNextStage.classList.remove('hidden');
  } else {
    delete btnNextStage.dataset.nextStage;
    btnNextStage.classList.add('hidden');
  }

  resultTrilogyBanner.className = 'result-trilogy-banner hidden';
  resultTrilogyBanner.innerHTML = '';

  if (kind === 'victory') {
    const stars = engine.getStars();
    const clearedCount = getTrilogyClearedCount();
    const totalStages = STAGE_ORDER.length;
    const trilogyDone = isTrilogyComplete();

    resultStars.innerHTML = renderStarsSvg(stars, 3, 32);
    const ironChipHtml = engine.ironMode
      ? `<span class="result-iron-chip">${iconSvg('shieldAlert', { size: 11 })}<span>${escapeHtml(t(lang, 'iron.badge'))}</span></span>`
      : '';
    const modeChipHtml = engine.bossRushMode
      ? `<span class="result-mode-chip is-rush">${iconSvg('crown', { size: 11 })}<span>${escapeHtml(t(lang, 'bossRush.badge'))}</span></span>`
      : engine.activeDaily
        ? `<span class="result-mode-chip is-daily">${iconSvg('calendar', { size: 11 })}<span>${escapeHtml(
            t(lang, 'daily.posterBadge', { date: engine.activeDaily.dateKey })
          )}</span></span>`
        : '';
    if (isSaint) {
      resultRank.innerHTML = `${iconSvg('feather', { size: 15, className: 'ico-emerald' })}<span>${escapeHtml(t(lang, 'result.rankSaint'))}</span>${modeChipHtml}${ironChipHtml}`;
    } else {
      const rankIco: IconName = stars >= 3 ? 'crown' : stars === 2 ? 'award' : 'shield';
      resultRank.innerHTML = `${iconSvg(rankIco, { size: 15, className: 'ico-gold' })}<span>${escapeHtml(t(lang, `result.rank${stars}`))}</span>${modeChipHtml}${ironChipHtml}`;
    }

    if (trilogyDone) {
      resultTrilogyBanner.innerHTML = `${iconSvg('crown', { size: 15, className: 'ico-gold' })}<span>${escapeHtml(
        t(lang, 'result.trilogyCompleteBanner', { done: clearedCount, total: totalStages })
      )}</span>`;
      resultTrilogyBanner.className = 'result-trilogy-banner is-trilogy-complete';
      resultTitle.textContent = isFinalStage ? t(lang, 'result.trilogyTitle') : t(lang, 'result.victoryTitle');
      resultSubtitle.textContent = isFinalStage
        ? t(lang, 'result.victorySubTrilogy')
        : t(lang, 'result.victorySubStage', { stage: stageName, w: totalCampaignWaves });
    } else if (isFinalStage) {
      resultTrilogyBanner.innerHTML = `${iconSvg('flame', { size: 15, className: 'ico-amber' })}<span>${escapeHtml(
        t(lang, 'result.finalePartialBanner', { done: clearedCount, total: totalStages })
      )}</span>`;
      resultTrilogyBanner.className = 'result-trilogy-banner is-final-stage';
      resultTitle.textContent = t(lang, 'result.finaleTitle');
      resultSubtitle.textContent = t(lang, 'result.victorySubStage', {
        stage: stageName,
        w: totalCampaignWaves,
      });
    } else {
      resultTitle.textContent = t(lang, 'result.victoryTitle');
      resultSubtitle.textContent = t(lang, 'result.victorySubStage', {
        stage: stageName,
        w: totalCampaignWaves,
      });
    }
    btnEndless.classList.remove('hidden');
  } else if (kind === 'endless_over') {
    resultStars.innerHTML = `<span class="result-endless-badge">${iconSvg('infinity', { size: 30, className: 'ico-cyan' })}<span>${escapeHtml(t(lang, 'hud.callWave', { n: engine.waveIndex }))}</span></span>`;
    resultRank.innerHTML = `${iconSvg('infinity', { size: 15, className: 'ico-cyan' })}<span>${escapeHtml(t(lang, 'result.rankEndless', { w: engine.waveIndex }))}</span>`;
    resultTitle.textContent = t(lang, 'result.endlessOverTitle', { w: engine.waveIndex });
    resultSubtitle.textContent = t(lang, 'result.endlessOverSub');
    btnEndless.classList.add('hidden');
  } else {
    resultStars.innerHTML = `<span class="result-defeat-badge">${iconSvg('alertTriangle', { size: 28, className: 'ico-crimson' })}</span>`;
    resultRank.innerHTML = `${iconSvg('alertTriangle', { size: 14, className: 'ico-crimson' })}<span>${escapeHtml(t(lang, 'result.rankDefeat'))}</span>`;
    resultTitle.textContent = t(lang, 'result.defeatTitle');
    resultSubtitle.textContent = t(lang, 'result.defeatSub');
    btnEndless.classList.add('hidden');
  }

  if (kind === 'victory') {
    const ending: EndingId = engine.getVictoryEnding();
    const endingIco: IconName =
      ending === 'saint' ? 'feather' : ending === 'unhinged' ? 'flame' : 'megaphone';
    const endingIcoCls =
      ending === 'saint' ? 'ico-emerald' : ending === 'unhinged' ? 'ico-purple' : 'ico-gold';
    const endingBadge = t(lang, `ending.${ending}.badge`);
    const endingTitle = t(lang, `ending.${ending}.title`);
    const endingDesc = t(lang, `ending.${ending}.desc`);

    const epilogueText = t(lang, `chapter.${stage.id}.epilogue`);
    const timeText = t(lang, `chapter.${stage.id}.time`);
    const epIco = STAGE_ICONS[stage.id] ?? 'sun';
    const epCls = STAGE_ICON_COLORS[stage.id] ?? 'ico-gold';

    resultEpilogue.className = `result-epilogue is-${stage.id} is-ending-${ending}`;
    resultEpilogue.innerHTML = `
      <div class="result-ending-banner">
        <div class="result-ending-head">
          <span class="result-ending-badge">${iconSvg(endingIco, { size: 12, className: endingIcoCls })}<span>${escapeHtml(endingBadge)}</span></span>
          <strong class="result-ending-title">${escapeHtml(endingTitle)}</strong>
        </div>
        <p class="result-ending-desc">${escapeHtml(endingDesc)}</p>
      </div>
      <div class="result-epilogue-divider" aria-hidden="true"></div>
      <div class="result-chapter-cliff">
        <div class="result-epilogue-kicker">${iconSvg(epIco, { size: 12, className: epCls })}<span>${escapeHtml(timeText)}</span></div>
        <p class="result-epilogue-text">${escapeHtml(epilogueText)}</p>
      </div>
    `;
  } else {
    resultEpilogue.className = 'result-epilogue hidden';
    resultEpilogue.innerHTML = '';
  }

  const s = engine.stats;
  const rows: Array<[string, string]> = [
    [String(s.enemiesBlocked), t(lang, 'metric.blocked')],
    [String(s.vipsEscorted), t(lang, 'metric.vips')],
    [String(s.vipsScared), t(lang, 'metric.vipHit')],
    [`+$${s.goldStolen}`, t(lang, 'metric.stolen')],
    [String(s.rugsBurst), t(lang, 'metric.rugs')],
    [String(s.deletesDropped), t(lang, 'metric.deletes')],
  ];
  resultMetrics.innerHTML = rows
    .map(
      ([val, lbl]) => `
      <div class="metric-box">
        <div class="metric-val" dir="ltr">${val}</div>
        <div class="metric-lbl">${lbl}</div>
      </div>`
    )
    .join('');

  const mvpDisplay = getRunMvpDisplay(lang);
  if (mvpDisplay) {
    resultMvp.innerHTML = mvpDisplay.html;
    resultMvp.classList.remove('hidden');
  } else {
    resultMvp.classList.add('hidden');
    resultMvp.innerHTML = '';
  }

  if (engine.activePolicies.length > 0) {
    resultPolicies.classList.remove('hidden');
    resultPolicies.innerHTML = engine.activePolicies
      .map((id) => {
        const def = getPolicyDef(id);
        if (!def) return '';
        return `<span class="result-policy-pill">${safeIconSvg(def.icon, { size: 13, className: 'ico-gold' })}<span>${getPolicyTitle(def, lang)}</span></span>`;
      })
      .join('');
  } else {
    resultPolicies.classList.add('hidden');
    resultPolicies.innerHTML = '';
  }

  resultRecap.textContent = buildRunRecapText(kind);
  btnCopyReport.classList.remove('copied');
  copyReportIco.innerHTML = iconSvg('copy', { size: 15 });
  copyReportLabel.textContent = t(lang, 'result.copy');

  if (posterResetTimeout !== null) {
    window.clearTimeout(posterResetTimeout);
    posterResetTimeout = null;
  }
  btnSavePoster.classList.remove('saved');
  savePosterIco.innerHTML = iconSvg('sparkles', { size: 15 });
  savePosterLabel.textContent = t(lang, 'result.savePoster');
}

function showResultModal(kind: 'victory' | 'defeat' | 'endless_over'): void {
  lastResultKind = kind;
  disarmRestart();
  hideHudTooltip();
  closeRadialMenu();
  cancelTargeting();
  clearSelectedEntity();
  closePolicyDraft();
  renderStagePicker();
  updateTitleBestRecord();
  updateAchievementIndicators();
  renderAchievementsWall();
  updateStarUpgradeIndicators();
  renderStarUpgradesPanel();
  renderCareerLabPanel();
  updateDailyChallengeButton();
  renderResultModalContent(kind);
  overlayResult.classList.remove('hidden');
  // Note: engine.ts already triggers playEndingJingle on victory/defeat; avoid double-firing here.
  audioExt.stopBgm?.();
  lastAudioIntensity = 0;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// ---- Pointer & Touch Controls ----

function toLogicalCoords(ev: PointerEvent | MouseEvent): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * LOGICAL_W,
    y: ((ev.clientY - rect.top) / rect.height) * LOGICAL_H,
  };
}

function findPadAt(x: number, y: number, radius = 38): string | null {
  let bestId: string | null = null;
  let bestDist = radius;
  for (const pad of engine.getStage().pads) {
    const d = Math.hypot(x - pad.x, y - pad.y);
    if (d <= bestDist) {
      bestDist = d;
      bestId = pad.id;
    }
  }
  return bestId;
}

canvas.addEventListener('pointermove', (ev) => {
  const { x, y } = toLogicalCoords(ev);
  ui.mouseX = x;
  ui.mouseY = y;
  ui.hoveredPadId = findPadAt(x, y);

  const g = engine.stageGadget;
  const canInteract = started && !engine.gameOver && overlayPolicy.classList.contains('hidden');
  const hoveringGadget = Boolean(canInteract && g && Math.hypot(x - g.x, y - g.y) <= 40);
  setHoveredGadget(hoveringGadget);
  canvas.style.cursor = hoveringGadget ? 'pointer' : '';

  if (hoveringGadget && g && !ui.selectedPadId && !ui.selectedEntity && ui.targetingMode === 'none') {
    showGadgetInspector(g);
  } else if (gadgetInspectorActive) {
    hideGadgetInspector();
  }
});

canvas.addEventListener('pointerleave', () => {
  ui.hoveredPadId = null;
  setHoveredGadget(false);
  canvas.style.cursor = '';
  if (gadgetInspectorActive) {
    hideGadgetInspector();
  }
});

canvas.addEventListener('contextmenu', (ev) => {
  ev.preventDefault();
  cancelTargeting();
  closeRadialMenu();
  clearSelectedEntity();
});

canvas.addEventListener('pointerdown', (ev) => {
  if (!started || ev.button === 2) return;
  if (!overlayPolicy.classList.contains('hidden')) return;
  // Guard against synthetic touch spillover immediately after radial/HUD button taps
  if (performance.now() - lastUiPointerTs < 140) return;

  const isTouch = ev.pointerType === 'touch';
  const { x, y } = toLogicalCoords(ev);
  ui.mouseX = x;
  ui.mouseY = y;

  if (waveTooltipPinned) {
    waveTooltipPinned = false;
    wavePreviewTooltip.classList.add('hidden');
  }
  hideHudTooltip();
  if (pinnedPolicyBadgeId !== null) {
    pinnedPolicyBadgeId = null;
    lastPoliciesCacheKey = '';
    refreshActivePolicyBadges();
  }

  // Handle active targeting modes first
  if (ui.targetingMode === 'rug') {
    const snapped = closestPointOnStageRoads(engine.stageId, x, y);
    const tx = snapped.distToRoad < 95 ? snapped.x : x;
    const ty = snapped.distToRoad < 95 ? snapped.y : y;
    engine.castFakeDeleteRug(tx, ty);
    cancelTargeting();
    return;
  }
  if (ui.targetingMode === 'delete') {
    engine.castFourAmDelete(x, y);
    cancelTargeting();
    return;
  }
  if (ui.targetingMode === 'rally' && ui.rallyTowerId !== null) {
    engine.setBarracksRally(ui.rallyTowerId, x, y);
    cancelTargeting();
    return;
  }

  // Check clickable canvas Stage Gadget before pad/hero movement checks
  const gadget = engine.stageGadget;
  if (gadget && Math.hypot(x - gadget.x, y - gadget.y) <= (isTouch ? 50 : 42)) {
    if (gadget.cd > 0) {
      audioExt.error?.();
      return;
    }
    if (engine.gold < gadget.cost) {
      audioExt.error?.();
      showToast(t(engine.lang, 'hud.notEnoughGold', { g: gadget.cost - engine.gold }), 'warn');
      return;
    }
    const gadgetKind = gadget.kind;
    if (engine.triggerStageGadget()) {
      closeRadialMenu();
      clearSelectedEntity();
      gadgetInspectorKey = '';
      if (gadgetKind === 'roadblock' || gadgetKind === 'reboot') {
        if (audioExt.policyPick) audioExt.policyPick();
        else sfx.megaphone();
      }
      refreshHud();
    }
    return;
  }

  // Check clickable on-map wave call badges at left entrances (stage-aware)
  if (engine.canCallNextWave()) {
    const stage = engine.getStage();
    const [badge0, badge1] = stage.entryBadges;
    const unlockWave1 = stage.entryMarkers[1]?.unlockWave ?? 3;
    const hitRadius = isTouch ? 36 : 28;
    const hitUpper = Math.hypot(x - badge0.x, y - badge0.y) <= hitRadius;
    const hitLower = engine.waveIndex + 1 >= unlockWave1 && Math.hypot(x - badge1.x, y - badge1.y) <= hitRadius;
    if (hitUpper || hitLower) {
      closeRadialMenu();
      clearSelectedEntity();
      engine.callNextWave();
      notifyTutorialEvent('wave');
      return;
    }
  }

  // Check tower pad click (generous hit radius on touch to avoid accidental hero moves)
  const padId = findPadAt(x, y, isTouch ? 46 : 38);
  if (padId) {
    ui.selectedEntity = null;
    if (ui.selectedPadId === padId) {
      closeRadialMenu();
    } else {
      audioExt.inspect?.();
      renderRadialMenu(padId);
    }
    return;
  }

  // If radial menu was open, tapping empty map simply closes it (no accidental hero move!)
  if (ui.selectedPadId) {
    closeRadialMenu();
    return;
  }

  // Check clicking on Lord Theo himself
  if (engine.hero.alive && Math.hypot(x - engine.hero.x, y - (engine.hero.y - 22)) <= (isTouch ? 38 : 32)) {
    ui.selectedEntity = null;
    pingAndInspectHero();
    return;
  }

  // Tap-to-inspect Enemy or Golden VIP on the road instead of moving Lord Theo
  const inspectable = engine.findInspectableAt(x, y);
  if (inspectable) {
    audioExt.inspect?.();
    ui.selectedEntity =
      inspectable.kind === 'enemy'
        ? { kind: 'enemy', id: inspectable.enemy.id }
        : { kind: 'vip', id: inspectable.vip.id };
    refreshSelectedEntityInspector();
    return;
  }

  // Empty ground/road tap: clear selection & dispatch Lord Theo seamlessly
  clearSelectedEntity();
  inspectorCard.classList.add('hidden');
  engine.moveHeroTo(x, y);
  notifyTutorialEvent('hero');
});

function pingAndInspectHero(): void {
  closeRadialMenu();
  cancelTargeting();
  ui.selectedEntity = null;
  audioExt.inspect?.();
  if (engine.hero.alive) {
    const bubbles = getHeroBubbles(engine.lang);
    const lines = engine.hero.stance === 'vip' ? bubbles.vip : bubbles.rage;
    engine.hero.bubbleText = lines[Math.floor(Math.random() * lines.length)];
    engine.hero.bubbleTimer = 2.2;
    engine.movePing = { x: engine.hero.x, y: engine.hero.y, timer: 0.7 };
    sfx.megaphone();
  }
  showHeroInspector();
}

// Right-click canvas shortcut: cancel targeting / close radial / move Theo directly (no browser context menu)
canvas.addEventListener('contextmenu', (ev) => {
  ev.preventDefault();
  if (!started || engine.gameOver) return;
  if (!overlayPolicy.classList.contains('hidden') || !overlayHelp.classList.contains('hidden') || !overlayPause.classList.contains('hidden')) {
    return;
  }
  if (ui.targetingMode !== 'none') {
    cancelTargeting();
    return;
  }
  if (ui.selectedPadId) {
    closeRadialMenu();
    return;
  }
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const x = ((ev.clientX - rect.left) / rect.width) * LOGICAL_W;
  const y = ((ev.clientY - rect.top) / rect.height) * LOGICAL_H;
  clearSelectedEntity();
  inspectorCard.classList.add('hidden');
  engine.moveHeroTo(x, y);
  notifyTutorialEvent('hero');
});

// Prevent pointerdown on HUD controls, story dialogue, tutorial coachmark, language & relic popovers from bleeding to canvas
for (const el of [hudTop, hudBottom, tutorialCard, langPopover, relicPopover, storyDialogue]) {
  el.addEventListener('pointerdown', (ev) => {
    if (ev.target !== el || el === tutorialCard || el === langPopover || el === relicPopover || el === storyDialogue) {
      lastUiPointerTs = performance.now();
    }
  });
}

btnStoryDlgClose.addEventListener('click', (ev) => {
  ev.stopPropagation();
  hideStoryDialogue();
});

storyDialogue.addEventListener('click', (ev) => {
  ev.stopPropagation();
  hideStoryDialogue();
});

document.addEventListener('click', (ev) => {
  if (pinnedPolicyBadgeId !== null && !(ev.target instanceof Element && ev.target.closest('.policy-badge'))) {
    pinnedPolicyBadgeId = null;
    lastPoliciesCacheKey = '';
    refreshActivePolicyBadges();
  }
});

// ---- Wave Preview Hover & Touch Toggle ----
waveCallWrap.addEventListener('pointerenter', (ev) => {
  if (ev.pointerType !== 'touch' && !waveCallWrap.classList.contains('hidden')) {
    refreshWavePreview();
    wavePreviewTooltip.classList.remove('hidden');
  }
});

waveCallWrap.addEventListener('pointerleave', (ev) => {
  if (ev.pointerType !== 'touch' && !waveTooltipPinned) {
    wavePreviewTooltip.classList.add('hidden');
  }
});

wavePreviewPill.addEventListener('click', (ev) => {
  ev.stopPropagation();
  lastUiPointerTs = performance.now();
  refreshWavePreview();
  waveTooltipPinned = !waveTooltipPinned;
  wavePreviewTooltip.classList.toggle('hidden', !waveTooltipPinned);
});

// ---- Portrait Rotate Hint Dismiss ----
try {
  if (sessionStorage.getItem('temu3_portrait_tip_dismissed') === '1') {
    portraitTip.classList.add('dismissed');
  }
} catch {
  // ignore
}

btnDismissPortrait.addEventListener('click', (ev) => {
  ev.stopPropagation();
  portraitTip.classList.add('dismissed');
  try {
    sessionStorage.setItem('temu3_portrait_tip_dismissed', '1');
  } catch {
    // ignore
  }
});

// ---- 3-Act / 12-Day Complete Campaign Selector on Title Screen ----
stagePicker.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  const actBtn = ev.target.closest<HTMLButtonElement>('.act-tab');
  if (actBtn) {
    const nextAct: StageAct = actBtn.dataset.act === '3' ? 3 : actBtn.dataset.act === '2' ? 2 : 1;
    if (activeStageAct !== nextAct) {
      activeStageAct = nextAct;
      audioExt.inspect?.();
      renderStagePicker();
    }
    return;
  }
  const card = ev.target.closest<HTMLButtonElement>('.stage-card');
  const stageId = card?.dataset.stage as StageId | undefined;
  if (!stageId || !STAGE_ORDER.includes(stageId)) return;
  audioExt.inspect?.();
  applyStage(stageId, true);
});
stagePicker.addEventListener('pointerover', (ev) => {
  if (ev.pointerType === 'touch' || !(ev.target instanceof Element)) return;
  const card = ev.target.closest<HTMLButtonElement>('.stage-card');
  const stageId = card?.dataset.stage as StageId | undefined;
  if (stageId && STAGE_ORDER.includes(stageId)) {
    renderStageTeaser(stageId);
  }
});
stagePicker.addEventListener('focusin', (ev) => {
  if (!(ev.target instanceof Element)) return;
  const card = ev.target.closest<HTMLButtonElement>('.stage-card');
  const stageId = card?.dataset.stage as StageId | undefined;
  if (stageId && STAGE_ORDER.includes(stageId)) {
    renderStageTeaser(stageId);
  }
});
stagePicker.addEventListener('pointerleave', () => renderStageTeaser(selectedStageId));
stagePicker.addEventListener('focusout', (ev) => {
  if (ev.relatedTarget instanceof Node && stagePicker.contains(ev.relatedTarget)) return;
  renderStageTeaser(selectedStageId);
});

// ---- Hero Picker & Difficulty / Iron Mode Selector on Title Screen ----
for (const btn of heroPickBtns) {
  const heroId = btn.dataset.hero as HeroId | undefined;
  if (!heroId) continue;
  btn.addEventListener('click', () => {
    audioExt.inspect?.();
    applyHero(heroId, true);
  });
  btn.addEventListener('pointerenter', () => updateHeroPickTip(heroId));
  btn.addEventListener('focus', () => updateHeroPickTip(heroId));
}
heroPicker.addEventListener('pointerleave', () => updateHeroPickTip(selectedHeroId));
heroPicker.addEventListener('focusout', (ev) => {
  if (ev.relatedTarget instanceof Node && heroPicker.contains(ev.relatedTarget)) return;
  updateHeroPickTip(selectedHeroId);
});

for (const btn of diffPillBtns) {
  const diff = btn.dataset.diff as Difficulty | undefined;
  if (!diff) continue;
  btn.addEventListener('click', () => applyDifficulty(diff, true));
  btn.addEventListener('pointerenter', () => updateDifficultyTip(diff));
  btn.addEventListener('focus', () => updateDifficultyTip(diff));
}
btnIronMode.addEventListener('click', () => {
  audioExt.inspect?.();
  applyIronMode(!selectedIronMode, true);
});
btnIronMode.addEventListener('pointerenter', () => updateDifficultyTip(selectedDifficulty, { iron: true }));
btnIronMode.addEventListener('focus', () => updateDifficultyTip(selectedDifficulty, { iron: true }));
btnBossRush.addEventListener('click', () => {
  audioExt.inspect?.();
  applyBossRushMode(!selectedBossRush, true);
});
btnBossRush.addEventListener('pointerenter', () => updateDifficultyTip(selectedDifficulty, { bossRush: true }));
btnBossRush.addEventListener('focus', () => updateDifficultyTip(selectedDifficulty, { bossRush: true }));
difficultyPicker.addEventListener('pointerleave', () => updateDifficultyTip(selectedDifficulty));
difficultyPicker.addEventListener('focusout', (ev) => {
  if (ev.relatedTarget instanceof Node && difficultyPicker.contains(ev.relatedTarget)) return;
  updateDifficultyTip(selectedDifficulty);
});

btnDailyChallenge.addEventListener('click', () => {
  closeLangPopover(false);
  closeRelicPopover(false);
  audioExt.inspect?.();
  openDailyChallengeBriefing();
});

// ---- PR Relic Picker Chip & Floating Popover Wiring ----
btnRelicPick.addEventListener('click', (ev) => {
  ev.stopPropagation();
  audioExt.inspect?.();
  toggleRelicPopover();
});

relicPopover.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  if (ev.target.closest('#btn-close-relic-pop')) {
    ev.stopPropagation();
    closeRelicPopover(true);
    return;
  }
  const card = ev.target.closest<HTMLButtonElement>('.relic-card[data-relic]');
  if (!card) return;
  ev.stopPropagation();
  const relicId = card.dataset.relic as RelicId | undefined;
  if (!relicId || !RELICS.some((r) => r.id === relicId)) return;
  if (audioExt.relicEquip) audioExt.relicEquip();
  else audioExt.inspect?.();
  applyRelic(relicId, true);
  closeRelicPopover(true);
});

// ---- Help Modal 5-Tab Switcher + Title Upgrades & Achievements Pills ----
tabHelpGuide.addEventListener('click', () => setHelpTab('guide'));
tabHelpCodex.addEventListener('click', () => setHelpTab('codex'));
tabHelpAchievements.addEventListener('click', () => setHelpTab('achievements'));
tabHelpUpgrades.addEventListener('click', () => setHelpTab('upgrades'));
tabHelpCareer.addEventListener('click', () => setHelpTab('career'));
function applyImportedSaveInput(): void {
  const input = careerContent.querySelector<HTMLInputElement>('#input-import-save');
  if (!input) return;
  const ok = importSaveCode(input.value.trim());
  if (!ok) {
    audioExt.error?.();
    showToast(t(engine.lang, 'save.importBad'), 'warn', 'alertTriangle');
    input.focus();
    input.select();
    return;
  }
  saveImportBarOpen = false;
  engine.reloadLocalState();
  engine.reloadStarUpgrades();
  selectedRelicId = detectInitialRelic();
  if (!started) {
    selectedDifficulty = detectInitialDifficulty();
    selectedStageId = detectInitialStage();
    activeStageAct = getActForStage(selectedStageId);
    selectedHeroId = detectInitialHero();
    selectedIronMode = detectInitialIronMode();
    selectedBossRush = detectInitialBossRush();
    applyHero(selectedHeroId, false);
    applyRelic(selectedRelicId, false);
    applyIronMode(selectedIronMode, false);
    applyBossRushMode(selectedBossRush, false);
    applyDifficulty(selectedDifficulty, false);
    applyStage(selectedStageId, false);
  } else {
    engine.setRelic(selectedRelicId);
    updateRelicChip();
    renderStagePicker();
    updateDifficultyTip(selectedDifficulty);
  }
  updateTitleBestRecord();
  updateAchievementIndicators();
  renderAchievementsWall();
  updateStarUpgradeIndicators();
  renderStarUpgradesPanel();
  updateSandboxIndicators();
  renderCareerLabPanel();
  updateDailyChallengeButton();
  refreshHud();
  if (audioExt.starUpgrade) audioExt.starUpgrade();
  else audioExt.policyPick?.();
  showToast(t(engine.lang, 'save.importOk'), 'good', 'upload');
}

careerContent.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  const exportBtn = ev.target.closest<HTMLButtonElement>('#btn-export-save');
  if (exportBtn) {
    ev.stopPropagation();
    const code = exportSaveCode();
    audioExt.inspect?.();
    void copyTextToClipboard(code).then((copied) => {
      if (!copied) {
        window.prompt(t(engine.lang, 'save.exportBtn'), code);
      }
      showToast(t(engine.lang, 'save.exportOk'), 'good', 'download');
    });
    return;
  }
  const importToggleBtn = ev.target.closest<HTMLButtonElement>('#btn-import-save');
  if (importToggleBtn) {
    ev.stopPropagation();
    saveImportBarOpen = !saveImportBarOpen;
    audioExt.inspect?.();
    const bar = careerContent.querySelector<HTMLDivElement>('#save-import-bar');
    if (bar) {
      bar.classList.toggle('hidden', !saveImportBarOpen);
      importToggleBtn.classList.toggle('is-active', saveImportBarOpen);
      importToggleBtn.setAttribute('aria-expanded', saveImportBarOpen ? 'true' : 'false');
      if (saveImportBarOpen) {
        const input = bar.querySelector<HTMLInputElement>('#input-import-save');
        if (input) {
          input.value = '';
          input.focus();
        }
      }
    } else {
      renderCareerLabPanel();
    }
    return;
  }
  const applyBtn = ev.target.closest<HTMLButtonElement>('#btn-apply-import-save');
  if (applyBtn) {
    ev.stopPropagation();
    applyImportedSaveInput();
    return;
  }
  const cancelBtn = ev.target.closest<HTMLButtonElement>('#btn-cancel-import-save');
  if (cancelBtn) {
    ev.stopPropagation();
    saveImportBarOpen = false;
    audioExt.inspect?.();
    const bar = careerContent.querySelector<HTMLDivElement>('#save-import-bar');
    const toggleBtn = careerContent.querySelector<HTMLButtonElement>('#btn-import-save');
    if (bar) bar.classList.add('hidden');
    if (toggleBtn) {
      toggleBtn.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
    return;
  }
  const btn = ev.target.closest<HTMLButtonElement>('.mutator-card[data-mutator]');
  if (!btn) return;
  ev.stopPropagation();
  const mutId = btn.dataset.mutator as FunMutatorId | undefined;
  if (!mutId || !FUN_MUTATORS.some((m) => m.id === mutId)) return;
  audioExt.inspect?.();
  toggleFunMutator(mutId);
});

careerContent.addEventListener('keydown', (ev) => {
  if (!(ev.target instanceof HTMLInputElement) || ev.target.id !== 'input-import-save') return;
  if (ev.key === 'Enter') {
    ev.preventDefault();
    ev.stopPropagation();
    applyImportedSaveInput();
  } else if (ev.key === 'Escape') {
    ev.preventDefault();
    ev.stopPropagation();
    saveImportBarOpen = false;
    const bar = careerContent.querySelector<HTMLDivElement>('#save-import-bar');
    const toggleBtn = careerContent.querySelector<HTMLButtonElement>('#btn-import-save');
    if (bar) bar.classList.add('hidden');
    if (toggleBtn) {
      toggleBtn.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.focus();
    }
  }
});
btnTitleUpgrades.addEventListener('click', () => {
  closeLangPopover(false);
  closeRelicPopover(false);
  audioExt.inspect?.();
  openHelpModal('upgrades');
});
btnTitleAchievements.addEventListener('click', () => {
  closeLangPopover(false);
  closeRelicPopover(false);
  audioExt.inspect?.();
  openHelpModal('achievements');
});

btnTitleHelp.addEventListener('click', () => {
  closeLangPopover(false);
  closeRelicPopover(false);
  audioExt.inspect?.();
  openHelpModal('guide');
});

upgradesContent.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  const resetBtn = ev.target.closest<HTMLButtonElement>('#btn-reset-stars');
  if (resetBtn) {
    ev.stopPropagation();
    if (resetBtn.disabled) return;
    resetStarUpgrades();
    engine.reloadStarUpgrades();
    audioExt.inspect?.();
    updateStarUpgradeIndicators();
    renderStarUpgradesPanel();
    renderStagePicker();
    updateDifficultyTip(selectedDifficulty);
    refreshHud();
    showToast(t(engine.lang, 'upgrades.resetToast'), 'info', 'rotateCcw');
    return;
  }
  const buyBtn = ev.target.closest<HTMLButtonElement>('.upgrade-buy-btn[data-upgrade-id]');
  if (!buyBtn || buyBtn.disabled) return;
  ev.stopPropagation();
  const id = buyBtn.dataset.upgradeId as StarUpgradeId | undefined;
  if (!id) return;
  const res = buyStarUpgrade(id);
  if (res.ok) {
    if (audioExt.starUpgrade) audioExt.starUpgrade();
    else audioExt.policyPick?.();
    engine.reloadStarUpgrades();
    updateStarUpgradeIndicators();
    renderStarUpgradesPanel();
    updateAchievementIndicators();
    renderAchievementsWall();
    renderStagePicker();
    updateDifficultyTip(selectedDifficulty);
    refreshHud();
  } else {
    audioExt.error?.();
  }
});

achievementsContent.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  const resetBtn = ev.target.closest<HTMLButtonElement>('#btn-reset-save');
  if (!resetBtn) return;
  ev.stopPropagation();
  if (!resetSaveArmed) {
    resetSaveArmed = true;
    resetBtn.classList.add('is-armed');
    resetBtn.innerHTML = `${iconSvg('alertTriangle', { size: 13 })}<span>${escapeHtml(t(engine.lang, 'career.resetConfirm'))}</span>`;
    audioExt.inspect?.();
    if (resetSaveArmTimer !== null) window.clearTimeout(resetSaveArmTimer);
    resetSaveArmTimer = window.setTimeout(() => {
      disarmResetSave();
    }, 4000);
    return;
  }
  disarmResetSave();
  resetAllLocalProgress();
  engine.reloadLocalState();
  engine.reloadStarUpgrades();
  selectedRelicId = detectInitialRelic();
  engine.setRelic(selectedRelicId);
  updateRelicChip();
  renderStagePicker();
  updateTitleBestRecord();
  updateAchievementIndicators();
  renderAchievementsWall();
  updateStarUpgradeIndicators();
  renderStarUpgradesPanel();
  renderCareerLabPanel();
  updateDailyChallengeButton();
  updateDifficultyTip(selectedDifficulty);
  audioExt.inspect?.();
  showToast(t(engine.lang, 'career.resetDone'), 'info', 'trash2');
});

// Provide snappy error SFX if user clicks a disabled skill button on CD
skillsBar.addEventListener('pointerdown', (ev) => {
  hideHudTooltip();
  if (!started || engine.gameOver || !overlayPolicy.classList.contains('hidden')) return;
  if (ev.target === skillsBar) {
    const btns = skillsBar.querySelectorAll<HTMLButtonElement>('.skill-btn:disabled');
    for (const btn of btns) {
      const r = btn.getBoundingClientRect();
      if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
        audioExt.error?.();
        break;
      }
    }
  }
});

// ---- Instant Rich Dark-Glass HUD Hover/Focus Tooltip Wiring ----
type SkillTooltipKey = 'steal' | 'rug' | 'delete' | 'apology' | 'pr_queen' | 'intern' | 'ai_bot' | 'vc_whale';
interface SkillTooltipSpec {
  btn: HTMLButtonElement;
  getKey: () => SkillTooltipKey;
  hotkey: '1' | '2' | '3' | '4';
  getIcon: () => IconName;
  getIconCls: () => string;
  getAccent: () => HudTooltipAccent;
  getCd: () => number;
}

const SKILL_TOOLTIP_SPECS: SkillTooltipSpec[] = [
  {
    btn: btnSkillSteal,
    getKey: () => 'steal',
    hotkey: '1',
    getIcon: () => 'database',
    getIconCls: () => 'ico-purple',
    getAccent: () => 'purple',
    getCd: () => engine.skillCds.steal,
  },
  {
    btn: btnSkillRug,
    getKey: () => 'rug',
    hotkey: '2',
    getIcon: () => 'eraser',
    getIconCls: () => 'ico-amber',
    getAccent: () => 'gold',
    getCd: () => engine.skillCds.rug,
  },
  {
    btn: btnSkillDelete,
    getKey: () => 'delete',
    hotkey: '3',
    getIcon: () => 'flame',
    getIconCls: () => 'ico-crimson',
    getAccent: () => 'crimson',
    getCd: () => engine.skillCds.delete,
  },
  {
    btn: btnSkillHero,
    getKey: () => HERO_UI_META[engine.heroId ?? selectedHeroId].skillKey,
    hotkey: '4',
    getIcon: () => HERO_UI_META[engine.heroId ?? selectedHeroId].skillIcon,
    getIconCls: () => HERO_UI_META[engine.heroId ?? selectedHeroId].skillIconCls,
    getAccent: () => HERO_UI_META[engine.heroId ?? selectedHeroId].skillAccent,
    getCd: () => (!engine.hero.alive ? Math.max(engine.skillCds.apology, engine.hero.respawnTimer) : engine.skillCds.apology),
  },
];

function renderSkillTooltipHtml(spec: SkillTooltipSpec): string {
  const lang = engine.lang;
  const cd = spec.getCd();
  const key = spec.getKey();
  const name = t(lang, `skill.${key}`);
  const story = t(lang, `skill.${key}.story`);
  const effect = t(lang, `skill.${key}.effect`);
  const cdPill =
    cd <= 0
      ? `<span class="hud-tt-cd is-ready">${escapeHtml(t(lang, 'hud.skillCdReady'))}</span>`
      : `<span class="hud-tt-cd is-cooling" dir="ltr">${Math.ceil(cd)}s</span>`;
  return `
    <div class="hud-tt-head">
      <span class="hud-tt-ico ${spec.getIconCls()}">${iconSvg(spec.getIcon(), { size: 15 })}</span>
      <span class="hud-tt-title">${escapeHtml(name)}</span>
      <span class="hud-tt-key" dir="ltr">[${spec.hotkey}]</span>
      ${cdPill}
    </div>
    <p class="hud-tt-story">${escapeHtml(story)}</p>
    <p class="hud-tt-effect">${escapeHtml(effect)}</p>
  `;
}

function renderHeroTooltipHtml(): string {
  const lang = engine.lang;
  const h = engine.hero;
  const heroId: HeroId = engine.heroId ?? selectedHeroId;
  const meta = HERO_UI_META[heroId];
  const stancePill = !h.alive
    ? `<span class="hud-tt-cd is-hero-dead" dir="ltr">${escapeHtml(t(lang, 'hero.stanceDead', { s: Math.max(1, Math.ceil(h.respawnTimer)) }))}</span>`
    : h.stance === 'vip'
      ? `<span class="hud-tt-cd is-hero-vip">${escapeHtml(t(lang, 'hero.stanceVip'))}</span>`
      : h.stance === 'rage'
        ? `<span class="hud-tt-cd is-hero-rage">${escapeHtml(t(lang, 'hero.stanceRage'))}</span>`
        : `<span class="hud-tt-cd is-hero-idle">${escapeHtml(t(lang, 'hero.stanceIdle'))}</span>`;
  const heroIco: IconName =
    h.stance === 'vip'
      ? 'briefcase'
      : heroId === 'pr_queen'
        ? 'sparkles'
        : heroId === 'intern'
          ? 'flame'
          : heroId === 'ai_bot'
            ? 'bot'
            : heroId === 'vc_whale'
              ? 'coins'
              : 'megaphone';
  const heroIcoCls =
    h.stance === 'vip'
      ? 'ico-gold'
      : h.stance === 'rage'
        ? 'ico-crimson'
        : heroId === 'pr_queen'
          ? 'ico-purple'
          : heroId === 'intern'
            ? 'ico-emerald'
            : heroId === 'vc_whale'
              ? 'ico-gold'
              : 'ico-cyan';
  const heroDisplayName = t(lang, `hero.${heroId}.name`);
  const heroStory = tAny(lang, meta.tipStoryKeys);
  const heroEffect =
    heroId === 'theo'
      ? t(lang, 'hero.clickHint')
      : t(lang, `hero.${heroId}.passive`);
  const activeRelic = getRelicDef(engine.relicId ?? selectedRelicId);
  const relicName = t(lang, `relic.${activeRelic.id}.name`);
  const relicDesc = t(lang, `relic.${activeRelic.id}.desc`);
  return `
    <div class="hud-tt-head">
      <span class="hud-tt-ico ${heroIcoCls}">${iconSvg(heroIco, { size: 15 })}</span>
      <span class="hud-tt-title">${escapeHtml(heroDisplayName)} · <bdi dir="ltr">Lv.${h.level}</bdi></span>
      ${stancePill}
    </div>
    <p class="hud-tt-story">${escapeHtml(heroStory)}</p>
    <p class="hud-tt-effect">${escapeHtml(heroEffect)}</p>
    <div class="hud-tt-relic-row">
      <span class="hud-tt-relic-tag">${safeIconSvg(activeRelic.icon, { size: 11 })}<span>${escapeHtml(relicName)}</span></span>
      <span class="hud-tt-relic-desc">${escapeHtml(relicDesc)}</span>
    </div>
  `;
}

function renderAlarmTooltipHtml(): string {
  const lang = engine.lang;
  const pct = Math.round(engine.leakAlarm);
  const danger = pct >= 70;
  return `
    <div class="hud-tt-head">
      <span class="hud-tt-ico ${danger ? 'ico-crimson' : 'ico-purple'}">${iconSvg('alertTriangle', { size: 15 })}</span>
      <span class="hud-tt-title">${escapeHtml(t(lang, 'hud.alarm'))}</span>
      <span class="hud-tt-cd ${danger ? 'is-danger' : 'is-alarm'}" dir="ltr">${pct}%</span>
    </div>
    <p class="hud-tt-effect">${escapeHtml(t(lang, 'hud.alarmTip'))}</p>
  `;
}

function bindHudTooltipSource(source: HudTooltipSource): void {
  source.anchor.addEventListener('pointerenter', (ev) => {
    if (ev.pointerType === 'touch') return;
    openHudTooltipSource(source);
  });
  source.anchor.addEventListener('focus', () => {
    openHudTooltipSource(source);
  });
  source.anchor.addEventListener('pointerleave', () => {
    if (activeHudTooltipSource?.anchor === source.anchor) hideHudTooltip();
  });
  source.anchor.addEventListener('blur', () => {
    if (activeHudTooltipSource?.anchor === source.anchor) hideHudTooltip();
  });
  source.anchor.addEventListener('pointerdown', () => {
    hideHudTooltip();
  });
}

const skillTooltipSources: HudTooltipSource[] = SKILL_TOOLTIP_SPECS.map((spec) => ({
  anchor: spec.btn,
  placement: 'above',
  accent: () => spec.getAccent(),
  render: () => renderSkillTooltipHtml(spec),
}));

for (const source of skillTooltipSources) {
  bindHudTooltipSource(source);
}

// Disabled <button> elements on CD swallow direct pointerenter in Chromium/WebKit;
// hit-test from .skills-bar so hovering a cooling-down skill still displays its live amber CD pill.
skillsBar.addEventListener('pointermove', (ev) => {
  if (ev.pointerType === 'touch' || isAnyModalOverlayOpen()) return;
  let matched: HudTooltipSource | null = null;
  for (const source of skillTooltipSources) {
    const r = source.anchor.getBoundingClientRect();
    if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
      matched = source;
      break;
    }
  }
  if (matched) {
    if (activeHudTooltipSource?.anchor !== matched.anchor || hudTooltip.classList.contains('hidden')) {
      openHudTooltipSource(matched);
    }
  } else if (activeHudTooltipSource && skillTooltipSources.some((s) => s.anchor === activeHudTooltipSource?.anchor)) {
    hideHudTooltip();
  }
});
skillsBar.addEventListener('pointerleave', () => {
  if (activeHudTooltipSource && skillTooltipSources.some((s) => s.anchor === activeHudTooltipSource?.anchor)) {
    hideHudTooltip();
  }
});

bindHudTooltipSource({
  anchor: heroPill,
  placement: 'above',
  accent: () => (engine.hero.stance === 'vip' ? 'gold' : engine.hero.stance === 'rage' ? 'crimson' : 'cyan'),
  render: renderHeroTooltipHtml,
});

bindHudTooltipSource({
  anchor: alarmWrap,
  placement: 'below',
  accent: () => (engine.leakAlarm >= 70 ? 'crimson' : 'purple'),
  render: renderAlarmTooltipHtml,
});

// ---- Buttons ----
heroPill.addEventListener('click', (ev) => {
  ev.stopPropagation();
  if (!started || !overlayPolicy.classList.contains('hidden')) return;
  lastUiPointerTs = performance.now();
  pingAndInspectHero();
});

function launchSelectedStage(): void {
  disarmRestart();
  hideHudTooltip();
  hideStoryDialogue();
  renderHeadlineBanner(null);
  started = true;
  pendingDailyConfig = null;
  activeRunDaily = null;
  lastResultKind = null;
  setTitleVisible(false);
  overlayPrologue.classList.add('hidden');
  overlayChapter.classList.add('hidden');
  overlayResult.classList.add('hidden');
  closePolicyDraft();
  closeRadialMenu();
  cancelTargeting();
  clearSelectedEntity();
  lastPreviewCacheKey = '';
  lastPoliciesCacheKey = '';
  engine.setDailyChallenge(null);
  engine.setHero(selectedHeroId);
  engine.setRelic(selectedRelicId);
  engine.setFunMutators(selectedFunMutators);
  engine.setIronMode(selectedIronMode);
  engine.setBossRushMode(selectedBossRush);
  engine.setDifficulty(selectedDifficulty);
  engine.setStage(selectedStageId);
  audioExt.setStageTheme?.(selectedStageId);
  audioExt.startBgm?.();
  lastAudioIntensity = -1;
  applyLanguage();
  const welcomeTone =
    selectedStageId === 'furnace' ||
    selectedStageId === 'studio' ||
    selectedStageId === 'meta' ||
    selectedStageId === 'blackhole'
      ? 'purple'
      : selectedStageId === 'bridge' ||
          selectedStageId === 'court' ||
          selectedStageId === 'yacht' ||
          selectedStageId === 'casino'
        ? 'good'
        : 'info';
  const welcomeIco: IconName = selectedBossRush ? 'crown' : STAGE_ICONS[selectedStageId] ?? 'sun';
  if (isTutorialCompleted()) {
    const welcomeMsg = selectedBossRush
      ? t(engine.lang, 'bossRush.tip').replace('$780', `$${engine.gold}`)
      : t(engine.lang, `stage.${selectedStageId}.welcome`);
    showToast(welcomeMsg, selectedBossRush ? 'good' : welcomeTone, welcomeIco);
  }
  startTutorial(false);
}

function launchDailyChallenge(cfg: DailyChallengeConfig): void {
  disarmRestart();
  hideHudTooltip();
  hideStoryDialogue();
  renderHeadlineBanner(null);
  started = true;
  pendingDailyConfig = null;
  activeRunDaily = cfg;
  lastResultKind = null;
  setTitleVisible(false);
  overlayPrologue.classList.add('hidden');
  overlayChapter.classList.add('hidden');
  overlayResult.classList.add('hidden');
  closePolicyDraft();
  closeRadialMenu();
  cancelTargeting();
  clearSelectedEntity();
  lastPreviewCacheKey = '';
  lastPoliciesCacheKey = '';
  engine.setBossRushMode(false);
  engine.setIronMode(false);
  engine.setFunMutators([]);
  engine.setRelic(selectedRelicId);
  engine.setDailyChallenge(cfg);
  engine.setHero(cfg.heroId);
  engine.setDifficulty(cfg.difficulty);
  engine.setStage(cfg.stageId);
  audioExt.setStageTheme?.(cfg.stageId);
  audioExt.startBgm?.();
  lastAudioIntensity = -1;
  applyLanguage();
  showToast(
    `${t(engine.lang, 'daily.kicker', { date: cfg.dateKey })} · ${t(engine.lang, `daily.mutator.${cfg.mutator}`)}`,
    'good',
    'calendar'
  );
  startTutorial(false);
}

function triggerStartFromTitle(): void {
  closeLangPopover(false);
  closeRelicPopover(false);
  closeLoadoutDrawer(false);
  audioExt.inspect?.();
  pendingDailyConfig = null;
  if (!isPrologueSeen()) {
    openPrologueModal('launch');
  } else {
    openChapterBriefing(selectedStageId);
  }
}

document.getElementById('btn-start-game')!.addEventListener('click', triggerStartFromTitle);
btnLoadoutPlay.addEventListener('click', triggerStartFromTitle);

btnOpenLoadout.addEventListener('click', () => {
  audioExt.inspect?.();
  openLoadoutDrawer();
});

btnCloseLoadout.addEventListener('click', () => {
  audioExt.inspect?.();
  closeLoadoutDrawer(true);
});

btnLoadoutDone.addEventListener('click', () => {
  audioExt.inspect?.();
  closeLoadoutDrawer(true);
});

overlayLoadout.addEventListener('click', (ev) => {
  if (ev.target === overlayLoadout) {
    closeLoadoutDrawer(true);
  }
});

btnTitleStory.addEventListener('click', () => {
  closeLangPopover(false);
  closeRelicPopover(false);
  audioExt.inspect?.();
  openPrologueModal('title');
});

btnPrologueGo.addEventListener('click', () => {
  audioExt.inspect?.();
  closePrologueModal();
});

btnPrologueSkip.addEventListener('click', () => {
  closePrologueModal();
});

btnChapterGo.addEventListener('click', () => {
  audioExt.inspect?.();
  overlayChapter.classList.add('hidden');
  if (pendingDailyConfig) {
    launchDailyChallenge(pendingDailyConfig);
  } else {
    launchSelectedStage();
  }
});

btnChapterStory.addEventListener('click', () => {
  audioExt.inspect?.();
  openPrologueModal('chapter');
});

btnChapterBack.addEventListener('click', () => {
  audioExt.inspect?.();
  pendingDailyConfig = null;
  overlayChapter.classList.add('hidden');
  setTitleVisible(true);
});

btnReplayStory.addEventListener('click', (ev) => {
  ev.stopPropagation();
  closeHelpModal();
  audioExt.inspect?.();
  openPrologueModal(started ? 'resume' : 'title');
});

btnPauseStory.addEventListener('click', () => {
  audioExt.inspect?.();
  openPrologueModal('resume');
});

btnLangTitle.addEventListener('click', (ev) => {
  ev.stopPropagation();
  toggleLangPopover(btnLangTitle);
});

btnLangHud.addEventListener('click', (ev) => {
  ev.stopPropagation();
  lastUiPointerTs = performance.now();
  toggleLangPopover(btnLangHud);
});

langPopover.addEventListener('click', (ev) => {
  if (!(ev.target instanceof Element)) return;
  const opt = ev.target.closest<HTMLButtonElement>('[data-lang]');
  if (!opt) return;
  ev.stopPropagation();
  const code = opt.dataset.lang;
  closeLangPopover(true);
  if (code) void setLanguage(code, { persist: true, syncUrl: true });
});

document.addEventListener('click', (ev) => {
  if (!langPopover.classList.contains('hidden')) {
    if (
      !(
        ev.target instanceof Node &&
        (langPopover.contains(ev.target) || btnLangHud.contains(ev.target) || btnLangTitle.contains(ev.target))
      )
    ) {
      closeLangPopover(false);
    }
  }
  if (!relicPopover.classList.contains('hidden')) {
    if (
      !(
        ev.target instanceof Node &&
        (relicPopover.contains(ev.target) || btnRelicPick.contains(ev.target))
      )
    ) {
      closeRelicPopover(false);
    }
  }
});

window.addEventListener('resize', () => {
  if (!langPopover.classList.contains('hidden') && langPopoverAnchor) {
    positionLangPopover(langPopoverAnchor);
  }
  if (!relicPopover.classList.contains('hidden')) {
    positionRelicPopover();
  }
  repositionActiveHudTooltip();
});

btnTutSkip.addEventListener('click', (ev) => {
  ev.stopPropagation();
  finishTutorial(false);
});

btnTutNext.addEventListener('click', (ev) => {
  ev.stopPropagation();
  if (tutorialStep === 2) {
    tutorialStep = 3;
    renderTutorialCard();
  } else {
    finishTutorial(true);
  }
});

btnReplayTutorial.addEventListener('click', (ev) => {
  ev.stopPropagation();
  closeHelpModal();
  if (!started) {
    launchSelectedStage();
  }
  startTutorial(true);
});

btnSpeed.addEventListener('click', () => {
  engine.speedMultiplier =
    engine.speedMultiplier === 1 ? 2 : engine.speedMultiplier === 2 ? 3 : 1;
  refreshHud();
});

btnAutoWave.addEventListener('click', () => {
  const next = !engine.autoWave;
  engine.setAutoWave(next);
  audioExt.inspect?.();
  refreshHud();
  showToast(t(engine.lang, next ? 'hud.autoWaveOn' : 'hud.autoWaveOff'), next ? 'good' : 'info', 'fastForward');
});

function setPausedMenu(open: boolean): void {
  if (!started || engine.gameOver) {
    overlayPause.classList.add('hidden');
    return;
  }
  engine.paused = open;
  overlayPause.classList.toggle('hidden', !open);
  if (open) {
    hideHudTooltip();
    closeLangPopover(false);
    closeRelicPopover(false);
    closeRadialMenu();
    cancelTargeting();
  }
  refreshHud();
}

btnPause.addEventListener('click', () => {
  if (!started || engine.gameOver || !overlayPolicy.classList.contains('hidden')) return;
  setPausedMenu(!engine.paused);
});

btnPauseResume.addEventListener('click', () => {
  setPausedMenu(false);
});

btnPauseRestart.addEventListener('click', () => {
  overlayPause.classList.add('hidden');
  restartCurrentStage(true);
});

btnPauseStages.addEventListener('click', () => {
  overlayPause.classList.add('hidden');
  engine.paused = false;
  btnStageSelect.click();
});

btnPauseTutorial.addEventListener('click', () => {
  setPausedMenu(false);
  startTutorial(true);
});

btnRestart.addEventListener('click', () => {
  if (!started) return;
  if (!restartArmed) {
    restartArmed = true;
    btnRestart.classList.add('is-armed');
    audioExt.inspect?.();
    showToast(t(engine.lang, 'hud.restartConfirm'), 'warn', 'rotateCcw');
    if (restartArmTimer !== null) window.clearTimeout(restartArmTimer);
    restartArmTimer = window.setTimeout(() => {
      disarmRestart();
    }, 3200);
    return;
  }
  restartCurrentStage(true);
});

btnMusic.addEventListener('click', () => {
  const nextMuted = !isBgmMuted();
  setBgmMutedState(nextMuted);
  if (!nextMuted && started && !sfx.muted) {
    audioExt.startBgm?.();
  }
  refreshHud();
});

btnMute.addEventListener('click', () => {
  const nextMuted = !sfx.muted;
  if (typeof audioExt.setMuted === 'function') {
    audioExt.setMuted(nextMuted);
  } else {
    sfx.muted = nextMuted;
  }
  if (!sfx.muted && started && !isBgmMuted()) {
    audioExt.startBgm?.();
  }
  refreshHud();
});

btnHelp.addEventListener('click', () => {
  openHelpModal();
});

document.getElementById('btn-close-help')!.addEventListener('click', () => {
  closeHelpModal();
});

btnCallWave.addEventListener('click', () => {
  if (!overlayPolicy.classList.contains('hidden')) return;
  closeRadialMenu();
  waveTooltipPinned = false;
  wavePreviewTooltip.classList.add('hidden');
  engine.callNextWave();
  notifyTutorialEvent('wave');
});

btnSkillSteal.addEventListener('click', () => {
  if (!overlayPolicy.classList.contains('hidden')) return;
  cancelTargeting();
  closeRadialMenu();
  engine.castStealTelemetry();
  notifyTutorialEvent('skill');
});

btnSkillRug.addEventListener('click', () => {
  if (!overlayPolicy.classList.contains('hidden') || engine.skillCds.rug > 0) return;
  closeRadialMenu();
  ui.targetingMode = ui.targetingMode === 'rug' ? 'none' : 'rug';
  updateTargetingHint();
  refreshHud();
  notifyTutorialEvent('skill');
});

btnSkillDelete.addEventListener('click', () => {
  if (!overlayPolicy.classList.contains('hidden') || engine.skillCds.delete > 0) return;
  closeRadialMenu();
  ui.targetingMode = ui.targetingMode === 'delete' ? 'none' : 'delete';
  updateTargetingHint();
  refreshHud();
  notifyTutorialEvent('skill');
});

btnSkillHero.addEventListener('click', () => {
  if (!overlayPolicy.classList.contains('hidden')) return;
  cancelTargeting();
  closeRadialMenu();
  engine.castRingLightApology();
  notifyTutorialEvent('skill');
});

btnCopyReport.addEventListener('click', async () => {
  const text = resultRecap.textContent || buildRunRecapText(lastResultKind ?? 'victory');
  await copyTextToClipboard(text);
  btnCopyReport.classList.add('copied');
  copyReportIco.innerHTML = iconSvg('check', { size: 15, className: 'ico-emerald', strokeWidth: 2.5 });
  copyReportLabel.textContent = t(engine.lang, 'result.copied');
  showToast(t(engine.lang, 'toast.copied'), 'good', 'check');
  if (copyResetTimeout !== null) window.clearTimeout(copyResetTimeout);
  copyResetTimeout = window.setTimeout(() => {
    btnCopyReport.classList.remove('copied');
    copyReportIco.innerHTML = iconSvg('copy', { size: 15 });
    copyReportLabel.textContent = t(engine.lang, 'result.copy');
  }, 2200);
});

btnSavePoster.addEventListener('click', async () => {
  if (posterSaving) return;
  posterSaving = true;
  btnSavePoster.disabled = true;
  try {
    const kind = lastResultKind ?? 'victory';
    const lang = engine.lang;
    const stage = engine.getStage();
    const stageName = t(lang, `stage.${stage.id}.name`);
    const difficultyLabel = t(lang, `diff.${engine.difficulty}`);
    const ending: EndingId | undefined = kind === 'victory' ? engine.getVictoryEnding() : undefined;
    const badgeText =
      kind === 'victory' && ending
        ? t(lang, `ending.${ending}.badge`)
        : kind === 'endless_over'
          ? t(lang, 'result.rankEndless', { w: engine.waveIndex })
          : t(lang, 'result.rankDefeat');
    const titleText =
      kind === 'victory' && ending
        ? t(lang, `ending.${ending}.title`)
        : resultTitle.textContent?.trim() ||
          (kind === 'endless_over'
            ? t(lang, 'result.endlessOverTitle', { w: engine.waveIndex })
            : t(lang, 'result.defeatTitle'));
    const quoteText =
      kind === 'victory' && ending
        ? t(lang, `ending.${ending}.desc`)
        : resultSubtitle.textContent?.trim() ||
          (kind === 'endless_over' ? t(lang, 'result.endlessOverSub') : t(lang, 'result.defeatSub'));
    const s = engine.stats;
    const activeHeroId: HeroId = engine.heroId ?? selectedHeroId;
    const posterPortraitSrc =
      activeHeroId === 'pr_queen'
        ? './assets/hero-queen.webp'
        : activeHeroId === 'intern'
          ? './assets/hero-intern.webp'
          : activeHeroId === 'ai_bot'
            ? './assets/hero-bot.webp'
            : activeHeroId === 'vc_whale'
              ? './assets/hero-whale.webp'
              : kind === 'victory' && ending !== 'unhinged'
                ? './assets/hero-vip.webp'
                : './assets/hero-rage.webp';
    const modeBadgeText = engine.bossRushMode
      ? t(lang, 'bossRush.badge')
      : engine.activeDaily
        ? t(lang, 'daily.posterBadge', { date: engine.activeDaily.dateKey })
        : undefined;
    const mvpDisplay = getRunMvpDisplay(lang);
    const activeRelic = getRelicDef(engine.relicId ?? selectedRelicId);
    const relicBadgeText = `${t(lang, 'relic.label')} · ${t(lang, `relic.${activeRelic.id}.name`)}`;
    const posterData: SharePosterData = {
      kind,
      endingId: ending,
      dir: getLangMeta(lang).dir,
      stageName,
      difficultyLabel,
      modeBadgeText,
      ironBadgeText: kind === 'victory' && engine.ironMode ? t(lang, 'iron.badge') : undefined,
      waveText: t(lang, 'hud.callWave', { n: engine.waveIndex }),
      seriesStarsText: `${getTotalEarnedStars()} / ${STAGE_ORDER.length * 3}`,
      stars: kind === 'victory' ? engine.getStars() : 0,
      badgeText,
      titleText,
      quoteText,
      mvpTowerText: mvpDisplay?.posterText,
      relicBadgeText,
      metrics: [
        { label: t(lang, 'metric.blocked'), value: String(s.enemiesBlocked), accent: 'cyan' },
        { label: t(lang, 'metric.vips'), value: String(s.vipsEscorted), accent: 'gold' },
        { label: t(lang, 'metric.stolen'), value: `+$${s.goldStolen}`, accent: 'purple' },
        { label: t(lang, 'metric.rugs'), value: String(s.rugsBurst), accent: 'crimson' },
      ],
      footerUrl: 'temu3code.com/game/',
      footerNote: t(lang, 'title.footerWink'),
      portraitSrc: posterPortraitSrc,
      castleSrc: './assets/castle-t3.webp',
    };

    await exportSharePosterPng(posterData);
    btnSavePoster.classList.add('saved');
    savePosterIco.innerHTML = iconSvg('check', { size: 15, className: 'ico-emerald', strokeWidth: 2.5 });
    savePosterLabel.textContent = t(engine.lang, 'result.posterSaved');
    showToast(t(engine.lang, 'toast.posterSaved'), 'good', 'check');
    if (posterResetTimeout !== null) window.clearTimeout(posterResetTimeout);
    posterResetTimeout = window.setTimeout(() => {
      btnSavePoster.classList.remove('saved');
      savePosterIco.innerHTML = iconSvg('sparkles', { size: 15 });
      savePosterLabel.textContent = t(engine.lang, 'result.savePoster');
    }, 2400);
  } catch {
    audioExt.error?.();
  } finally {
    posterSaving = false;
    btnSavePoster.disabled = false;
  }
});

btnNextStage.addEventListener('click', () => {
  const nextId = btnNextStage.dataset.nextStage as StageId | undefined;
  if (!nextId || !STAGE_ORDER.includes(nextId)) return;
  applyStage(nextId, true);
  openChapterBriefing(nextId);
});

btnEndless.addEventListener('click', () => {
  disarmRestart();
  hideStoryDialogue();
  lastResultKind = null;
  overlayResult.classList.add('hidden');
  engine.enterEndlessMode();
  audioExt.startBgm?.();
  lastAudioIntensity = -1;
  refreshHud();
});

document.getElementById('btn-retry')!.addEventListener('click', () => {
  restartCurrentStage(false);
});

btnStageSelect.addEventListener('click', () => {
  disarmRestart();
  hideHudTooltip();
  hideStoryDialogue();
  renderHeadlineBanner(null);
  started = false;
  pendingDailyConfig = null;
  activeRunDaily = null;
  lastResultKind = null;
  overlayResult.classList.add('hidden');
  overlayPrologue.classList.add('hidden');
  overlayChapter.classList.add('hidden');
  closePolicyDraft();
  closeRadialMenu();
  cancelTargeting();
  clearSelectedEntity();
  tutorialStep = -1;
  renderTutorialCard();
  audioExt.stopBgm?.();
  lastAudioIntensity = 0;
  engine.setDailyChallenge(null);
  engine.setHero(selectedHeroId);
  engine.setRelic(selectedRelicId);
  engine.setFunMutators(selectedFunMutators);
  engine.setIronMode(selectedIronMode);
  engine.setBossRushMode(selectedBossRush);
  engine.setDifficulty(selectedDifficulty);
  engine.setStage(selectedStageId);
  activeStageAct = getActForStage(selectedStageId);
  renderStagePicker();
  updateTitleBestRecord();
  updateAchievementIndicators();
  updateStarUpgradeIndicators();
  updateSandboxIndicators();
  updateRelicChip();
  updateDailyChallengeButton();
  updateHeroPickTip(selectedHeroId);
  updateDifficultyTip(selectedDifficulty);
  setTitleVisible(true);
  openLoadoutDrawer();
  refreshHud();
});

// ---- Keyboard Shortcuts (1/2/3 Policy Draft or 1/2/3/4 Skills, Q/W/E/R/T/U/S Fast-Build, Space, F, N, R, M, Esc) ----
window.addEventListener('keydown', (ev) => {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  if (
    ev.target instanceof HTMLInputElement ||
    ev.target instanceof HTMLTextAreaElement ||
    ev.target instanceof HTMLSelectElement
  ) {
    return;
  }
  const key = ev.key;
  const lower = key.toLowerCase();

  // Allow Escape to close custom Relic Popover, Language Popover, Help modal, or Stage & Loadout Drawer even on Title screen
  if (key === 'Escape' && !relicPopover.classList.contains('hidden')) {
    closeRelicPopover(true);
    return;
  }
  if (key === 'Escape' && !langPopover.classList.contains('hidden')) {
    closeLangPopover(true);
    return;
  }
  if (key === 'Escape' && !overlayHelp.classList.contains('hidden')) {
    closeHelpModal();
    return;
  }
  if (key === 'Escape' && !overlayLoadout.classList.contains('hidden')) {
    closeLoadoutDrawer(true);
    return;
  }
  if (!overlayPrologue.classList.contains('hidden')) {
    if (key === 'Escape' || key === 'Enter' || key === ' ') {
      ev.preventDefault();
      closePrologueModal();
    }
    return;
  }
  if (!overlayChapter.classList.contains('hidden')) {
    if (key === 'Enter' || key === ' ') {
      ev.preventDefault();
      overlayChapter.classList.add('hidden');
      if (pendingDailyConfig) {
        launchDailyChallenge(pendingDailyConfig);
      } else {
        launchSelectedStage();
      }
    } else if (key === 'Escape') {
      ev.preventDefault();
      pendingDailyConfig = null;
      overlayChapter.classList.add('hidden');
      setTitleVisible(true);
    }
    return;
  }

  if (!started || !overlayTitle.classList.contains('hidden')) return;

  // Guard all gameplay hotkeys while Boardroom Policy Draft modal is open; 1/2/3 picks policy!
  if (!overlayPolicy.classList.contains('hidden') && openPolicyChoices) {
    if (key === '1' || key === '2' || key === '3') {
      const idx = Number(key) - 1;
      const choice = openPolicyChoices[idx];
      if (choice) {
        ev.preventDefault();
        pickPolicyChoice(choice);
      }
    }
    return;
  }

  if (key === 'Escape') {
    if (!overlayPause.classList.contains('hidden')) {
      setPausedMenu(false);
      return;
    }
    disarmRestart();
    hideHudTooltip();
    cancelTargeting();
    closeRadialMenu();
    clearSelectedEntity();
    waveTooltipPinned = false;
    wavePreviewTooltip.classList.add('hidden');
    if (pinnedPolicyBadgeId !== null) {
      pinnedPolicyBadgeId = null;
      lastPoliciesCacheKey = '';
      refreshActivePolicyBadges();
    }
    return;
  }

  // Ignore gameplay hotkeys while Help or Result modal is open
  if (!overlayHelp.classList.contains('hidden') || !overlayResult.classList.contains('hidden')) {
    return;
  }

  // Pro Keyboard Fast-Build & Tower Management Shortcuts when a pad is selected (Q/W/E/R/T build, U upgrade/overclock, S sell)
  if (ui.selectedPadId && !engine.gameOver && overlayPause.classList.contains('hidden')) {
    const selectedTower = engine.getTowerAtPad(ui.selectedPadId);
    if (!selectedTower && (lower === 'q' || lower === 'w' || lower === 'e' || lower === 'r' || lower === 't')) {
      if (!ev.repeat) {
        ev.preventDefault();
        const petal = radialMenu.querySelector<HTMLButtonElement>(`.radial-btn[data-hotkey="${lower}"]`);
        if (petal) petal.click();
      }
      return;
    }
    if (selectedTower && (lower === 'u' || lower === 's')) {
      if (!ev.repeat) {
        ev.preventDefault();
        const petal = radialMenu.querySelector<HTMLButtonElement>(`.radial-btn[data-hotkey="${lower}"]`);
        if (petal) {
          petal.click();
        } else if (lower === 'u') {
          audioExt.error?.();
        }
      }
      return;
    }
  }

  if (key === '1') {
    if (btnSkillSteal.disabled) audioExt.error?.();
    else btnSkillSteal.click();
  } else if (key === '2') {
    if (btnSkillRug.disabled) audioExt.error?.();
    else btnSkillRug.click();
  } else if (key === '3') {
    if (btnSkillDelete.disabled) audioExt.error?.();
    else btnSkillDelete.click();
  } else if (key === '4') {
    if (btnSkillHero.disabled) audioExt.error?.();
    else btnSkillHero.click();
  } else if (key === ' ') {
    if (!ev.repeat) {
      ev.preventDefault();
      setPausedMenu(!engine.paused);
    }
  } else if (lower === 'f') {
    if (!ev.repeat) {
      ev.preventDefault();
      btnSpeed.click();
    }
  } else if (lower === 'a') {
    if (!ev.repeat) {
      ev.preventDefault();
      btnAutoWave.click();
    }
  } else if (lower === 'n') {
    if (!ev.repeat && engine.canCallNextWave()) {
      ev.preventDefault();
      btnCallWave.click();
    }
  } else if (lower === 'r') {
    if (!ev.repeat && !btnRestart.disabled) {
      ev.preventDefault();
      btnRestart.click();
    }
  } else if (lower === 'm') {
    if (!ev.repeat) {
      ev.preventDefault();
      btnMute.click();
    }
  }
});

// ---- Main Loop ----
let lastTs = performance.now();
let hudTick = 0;

function frame(ts: number): void {
  const dt = (ts - lastTs) / 1000;
  lastTs = ts;

  if (started) {
    engine.update(dt);
    hudTick += dt;
    if (hudTick >= 0.12) {
      hudTick = 0;
      refreshHud();
    }
  }
  renderer.render(engine, ui);
  requestAnimationFrame(frame);
}

async function bootstrap(): Promise<void> {
  hydrateStaticIcons();
  void assets.loadAll();

  const initialLang = detectInitialLang();
  await loadLocale(initialLang);
  engine.lang = initialLang;

  applyHero(selectedHeroId, false);
  applyRelic(selectedRelicId, false);
  applyIronMode(selectedIronMode, false);
  applyBossRushMode(selectedBossRush, false);
  applyDifficulty(selectedDifficulty, false);
  applyStage(selectedStageId, false);
  setHelpTab('guide');
  applyLanguage();

  setTitleVisible(true);
  lastTs = performance.now();
  requestAnimationFrame(frame);
}

void bootstrap();
