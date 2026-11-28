import type { IconName } from './icons';

export type { IconName } from './icons';

export type Lang =
  | 'en'
  | 'zh-CN'
  | 'zh-TW'
  | 'ja'
  | 'ko'
  | 'fr'
  | 'es'
  | 'de'
  | 'pt-BR'
  | 'ru'
  | 'ar'
  | 'it'
  | 'nl'
  | 'pl'
  | 'tr'
  | 'vi'
  | 'id'
  | 'hi';

export type StageId =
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
export type HeroId = 'theo' | 'pr_queen' | 'intern' | 'ai_bot' | 'vc_whale';
export type TargetPriority = 'first' | 'strong' | 'weak';

export type RelicId =
  | 'golden_mic'
  | 'black_card'
  | 'burner_phone'
  | 'kevlar_suit'
  | 'overtime_coffee'
  | 'glass_cannon'
  | 'mirror_shield'
  | 'golden_parachute';

export interface RelicDef {
  id: RelicId;
  icon: IconName;
  accent: 'gold' | 'cyan' | 'purple' | 'amber' | 'emerald' | 'crimson';
}

export type EliteAffix = 'swift' | 'armored' | 'vampiric';

export type FunMutatorId = 'double_gold' | 'hyper_speed' | 'all_air';

export interface CareerStats {
  totalRuns: number;
  totalWins: number;
  totalKills: number;
  totalVips: number;
  totalCash: number;
  totalOverclocks: number;
  maxEndlessWave: number;
  maxCombo: number;
  heroPlays: Partial<Record<HeroId, number>>;
  relicsWon: RelicId[];
  molesRevealed: number;
  trucksDestroyed: number;
  // Synced legacy fields kept for backward compatibility with existing career bar & saves
  runsFinished: number;
  victories: number;
  totalBlocked: number;
  totalVipsEscorted: number;
  totalGoldStolen: number;
  bestEndlessWave: number;
}

export type Difficulty = 'normal' | 'crunch' | 'gdpr';

export type EndingId = 'saint' | 'unhinged' | 'spin';

export type HeadlineEventId = 'vip_bonus' | 'bot_sale' | 'viral_surge';

export interface ActiveHeadline {
  id: HeadlineEventId;
  timer: number;
  maxTimer: number;
}

export type PolicyId =
  | 'star_patch'
  | 'vip_first_class'
  | 'vacuum_carpet'
  | 'rage_overclock'
  | 'pr_insurance'
  | 'stealth_pipes'
  | 'fake_trademark'
  | 'astroturf_bots'
  | 'tiny_grey_tos'
  | 'temu_flash_sale'
  | 'blame_intern'
  | 'ring_light_filter'
  | 'nda_blanket'
  | 'shell_company'
  | 'pro_bono_stunt'
  | 'drone_bounty'
  | 'overclock_surge'
  | 'combo_banker'
  | 'stealth_floodlight'
  | 'vip_bodyguards'
  | 'zero_day_patch';

export interface StageGadgetState {
  kind:
    | 'roadblock'
    | 'reboot'
    | 'spotlight'
    | 'filibuster'
    | 'champagne'
    | 'thruster'
    | 'killswitch'
    | 'slot'
    | 'zeus'
    | 'freeze'
    | 'vortex';
  x: number;
  y: number;
  cost: number;
  cd: number;
  maxCd: number;
  activeTimer: number;
  maxActive: number;
  radius: number;
}

export interface ComedyEffect {
  kind:
    | 'bill'
    | 'paper'
    | 'jamBeam'
    | 'receiptPulse'
    | 'coolantBurst'
    | 'faceFlip'
    | 'crickets'
    | 'cameraFlash'
    | 'spotlightBeam'
    | 'paperStorm'
    | 'gavelWave'
    | 'legalHeal'
    | 'champagneWave'
    | 'spinStorm'
    | 'coffeeSplash'
    | 'internTaunt'
    | 'shortLaser'
    | 'synergySpark'
    | 'thrusterBlast'
    | 'aiSwarm'
    | 'orbitalFreeze'
    | 'droneFlash'
    | 'beaconPulse'
    | 'overclockBurst'
    | 'killswitchGlitch'
    | 'algoScramble'
    | 'portalWarp'
    | 'heroMilestone'
    | 'moleReveal'
    | 'truckBurst'
    | 'comboMilestone'
    | 'slotJackpot'
    | 'zeusBolt'
    | 'buyoutRain'
    | 'dealerDice'
    | 'cryoNova'
    | 'vortexPull'
    | 'mirrorZap'
    | 'taxBeam';
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  toX?: number;
  toY?: number;
  rot?: number;
  vrot?: number;
  radius?: number;
  life: number;
  maxLife: number;
}

export interface PolicyChoice {
  id: PolicyId;
  icon: IconName;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
}

export type AchievementId =
  | 'first_vip'
  | 'carpet_combo'
  | 'carpet_nuke'
  | 'all_branches'
  | 'zero_vip_harm'
  | 'true_mit_saint'
  | 'gdpr_slayer'
  | 'endless_15'
  | 'canyon_master'
  | 'trilogy_lord'
  | 'studio_star'
  | 'court_acquitted'
  | 'series_grandmaster'
  | 'star_collector'
  | 'yacht_ipo'
  | 'six_day_mogul'
  | 'hero_trio'
  | 'iron_mogul'
  | 'moon_liftoff'
  | 'seven_day_emperor'
  | 'boss_rush_king'
  | 'daily_streak'
  | 'meta_ascended'
  | 'eight_day_god'
  | 'overclock_lord'
  | 'hype_tycoon'
  | 'mole_catcher'
  | 'truck_wrecker'
  | 'relic_master'
  | 'combo_king'
  | 'vegas_highroller'
  | 'olympus_god'
  | 'ten_day_legend'
  | 'whale_tycoon'
  | 'arctic_vault'
  | 'singularity_lord'
  | 'twelve_day_complete'
  | 'apex_36'
  | 'policy_mogul'
  | 'perfect_wave_streak';

export interface AchievementDef {
  id: AchievementId;
  icon: IconName;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
}

export type StarUpgradeId =
  | 'seed_cash'
  | 'fan_gym'
  | 'algo_boost'
  | 'vip_carpet'
  | 'thick_rug'
  | 'media_school'
  | 'anti_air'
  | 'beacon_mastery';

export interface StarUpgradeDef {
  id: StarUpgradeId;
  icon: IconName;
  maxLevel: 2;
  costs: [1, 2];
}

export type StarUpgradeState = Record<StarUpgradeId, 0 | 1 | 2>;

export type DailyMutatorId = 'double_vip' | 'drone_swarm' | 'turbo_economy';

export interface DailyChallengeConfig {
  dateKey: string;
  stageId: StageId;
  heroId: HeroId;
  difficulty: Difficulty;
  mutator: DailyMutatorId;
}

export interface DailySaveState {
  lastClearedDate: string | null;
  streak: number;
  totalCleared: number;
}

export interface FlyingCoin {
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  progress: number;
  duration: number;
  amount: number;
}

export interface WaveBanner {
  title: string;
  subtitle: string;
  timer: number;
  maxTimer: number;
  tone: 'normal' | 'boss' | 'endless';
}

export type TowerBaseType = 'barracks' | 'archer' | 'mage' | 'artillery' | 'beacon';
export type TowerBranch = 'none' | 'a' | 'b';

export type EnemyKind =
  | 'dev'
  | 'fork'
  | 'auditor'
  | 'veteran'
  | 'troll'
  | 'lawyer'
  | 'blogger'
  | 'sniffer'
  | 'gdpr'
  | 'streamer'
  | 'judge'
  | 'shark'
  | 'drone'
  | 'orbital'
  | 'algo'
  | 'stealth'
  | 'tanker'
  | 'dealer'
  | 'titan'
  | 'taxman'
  | 'omega';

export type TargetingMode = 'none' | 'rally' | 'rug' | 'delete';

export interface Vec2 {
  x: number;
  y: number;
}

export interface TowerPad {
  id: string;
  x: number;
  y: number;
  defaultRally: Vec2;
}

export interface TowerStat {
  cost: number;
  range: number;
  damage: number;
  cooldown: number;
  splashRadius?: number;
  guardHp?: number;
  guardDamage?: number;
  guardArmor?: number;
  guardRespawn?: number;
  slowAmount?: number;
  slowDuration?: number;
}

export interface Tower {
  id: number;
  padId: string;
  x: number;
  y: number;
  type: TowerBaseType;
  level: 1 | 2 | 3;
  branch: TowerBranch;
  totalSpent: number;
  cooldownTimer: number;
  shotsFired: number;
  rampStacks: number;
  rampDecay: number;
  recoil: number;
  rallyPoint: Vec2;
  guardIds: number[];
  targetPriority?: TargetPriority;
  kills?: number;
  totalDamage?: number;
  goldEarned?: number;
  jamTimer?: number;
  frozenTimer?: number;
  overclocked?: boolean;
  auraPulseTimer?: number;
  beaconSpeedMult?: number;
  beaconRangeMult?: number;
  beaconCritBonus?: number;
  slotFeverTimer?: number;
  diceDebuffTimer?: number;
}

export interface Guard {
  id: number;
  towerId: number | null; // null for hero apology temporary fans
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  hp: number;
  maxHp: number;
  damage: number;
  armor: number;
  attackTimer: number;
  attackCooldown: number;
  engagedEnemyId: number | null;
  respawnTimer: number;
  alive: boolean;
  facing: number;
  walkPhase: number;
  hitFlash: number;
  lungeTimer?: number;
  stunTimer?: number;
  tempLife?: number;
  variant: 'normal' | 'vouched' | 'bot' | 'fan' | 'holo';
  zapTimer?: number;
  salutingVip: boolean;
}

export interface Enemy {
  id: number;
  kind: EnemyKind;
  lane: 0 | 1;
  dist: number;
  x: number;
  y: number;
  laneOffset: number;
  hp: number;
  maxHp: number;
  baseSpeed: number;
  armor: number;      // physical damage reduction 0..0.8
  magicResist: number; // magic damage reduction 0..0.8
  reward: number;
  lifeCost: number;
  radius: number;
  isBoss: boolean;
  engagedByGuardId: number | null;
  engagedByHero: boolean;
  attackTimer: number;
  attackDamage: number;
  slowTimer: number;
  slowFactor: number;
  stunTimer: number;
  hasteTimer?: number;
  enraged: boolean;
  hitFlash: number;
  lungeTimer?: number;
  facing?: 1 | -1;
  walkPhase: number;
  bubbleText: string | null;
  bubbleTimer: number;
  bossAuraTimer: number;
  spotlightDebuffTimer?: number;
  clipTimer?: number;
  healAuraTimer?: number;
  bossShieldTimer?: number;
  spotlightTipped?: boolean;
  soakedTimer?: number;
  confusedTimer?: number;
  champagneToasted?: boolean;
  isFlying?: boolean;
  burnTimer?: number;
  burnDps?: number;
  droneFlashed?: boolean;
  thrusterToasted?: boolean;
  markedTimer?: number;
  markedBonus?: number;
  glitchedTimer?: number;
  killswitchToasted?: boolean;
  camouflaged?: boolean;
  eliteAffix?: EliteAffix;
  vampTimer?: number;
  brittleTimer?: number;
  arcticToasted?: boolean;
  vortexToasted?: boolean;
}

export interface VipUnit {
  id: number;
  lane: 0 | 1;
  dist: number;
  x: number;
  y: number;
  laneOffset: number;
  baseSpeed: number;
  payout: number;
  escortedByHero: boolean;
  escortTime: number;
  aoeShieldUsed: boolean;
  extraShield?: boolean;
  faceFlipped?: boolean;
  spotlightTipped?: boolean;
  champagneToasted?: boolean;
  thrusterToasted?: boolean;
  beaconBoostedIds?: number[];
  killswitchToasted?: boolean;
  zeusBlessed?: boolean;
  arcticToasted?: boolean;
  vortexToasted?: boolean;
  fleeing: boolean;
  fleeTimer: number;
  facing?: 1 | -1;
  walkPhase: number;
  bubbleText: string | null;
  bubbleTimer: number;
}

export interface Hero {
  heroId: HeroId;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  hp: number;
  maxHp: number;
  level: number;
  xp: number;
  nextXp: number;
  speed: number;
  damage: number;
  attackTimer: number;
  stance: 'idle' | 'rage' | 'vip';
  escortingVipId: number | null;
  engagedEnemyId: number | null;
  alive: boolean;
  respawnTimer: number;
  facing: number;
  walkPhase: number;
  hitFlash: number;
  lungeTimer?: number;
  apologyAuraTimer: number;
  apologyCasts: number;
  invulnTimer?: number;
  tauntTimer?: number;
  vipTipTimer?: number;
  bubbleText: string | null;
  bubbleTimer: number;
}

export interface Projectile {
  id: number;
  kind: 'arrow' | 'sniper' | 'magic' | 'mortar' | 'yolo';
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  targetEnemyId: number | null;
  progress: number;
  duration: number;
  arcHeight: number;
  damage: number;
  damageType: 'physical' | 'magic' | 'true';
  splashRadius: number;
  slowAmount?: number;
  slowDuration?: number;
  stunDuration?: number;
  pushback?: number;
  siphonGold?: number;
  crit?: boolean;
  hitsVip?: boolean;
  sourceTowerId?: number;
  invoiceChance?: number;
}

export interface LightningArc {
  points: Vec2[];
  life: number;
  maxLife: number;
  color: string;
}

export interface LeakPuddle {
  id: number;
  x: number;
  y: number;
  radius: number;
  pulse: number;
}

export interface FakeRug {
  id: number;
  x: number;
  y: number;
  radius: number;
  elapsed: number;
  duration: number;
  trapped: Enemy[];
  cleanedPuddles: number;
}

export interface ScorchCrater {
  id: number;
  x: number;
  y: number;
  radius: number;
}

export interface FallingDeleteKey {
  x: number;
  y: number;
  radius: number;
  elapsed: number;
  impactTime: number;
  impacted: boolean;
  fadeTime: number;
}

export interface SuctionBeam {
  targetX: number;
  targetY: number;
  isVip: boolean;
  life: number;
  maxLife: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  gravity?: number;
  ring?: boolean;
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale?: number;
}

export interface SpawnEvent {
  delay: number;
  lane: 0 | 1;
  entityType: EnemyKind | 'vip';
}

export interface WaveDef {
  waveNumber: number;
  titleZh: string;
  titleEn: string;
  events: SpawnEvent[];
}

export interface TowerMvpSummary {
  type: TowerBaseType;
  branch: TowerBranch;
  level: 1 | 2 | 3;
  overclocked: boolean;
  kills: number;
  totalDamage: number;
  goldEarned: number;
}

export interface RunStats {
  enemiesBlocked: number;
  vipsEscorted: number;
  vipsScared: number;
  stealCasts: number;
  goldStolen: number;
  rugsBurst: number;
  deletesDropped: number;
  apologiesCasted: number;
  leakRaidsTriggered: number;
  faceFlips?: number;
  overclocksBought?: number;
  beaconGoldEarned?: number;
  mvpTower?: TowerMvpSummary | null;
  maxCombo?: number;
  molesRevealed?: number;
  trucksDestroyed?: number;
  relicId?: RelicId;
}

export interface EngineCallbacks {
  onToast: (msg: string, tone?: 'info' | 'warn' | 'good' | 'purple') => void;
  onGameEnd: (kind: 'victory' | 'defeat' | 'endless_over') => void;
  onHudDirty: () => void;
  onPolicyDraft?: (choices: PolicyChoice[]) => void;
  onAchievement?: (def: AchievementDef) => void;
  onWaveStart?: (stageId: StageId, waveNumber: number) => void;
  onHeadline?: (headline: ActiveHeadline | null) => void;
}
