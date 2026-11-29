import type {
  AchievementDef,
  DailyChallengeConfig,
  DailyMutatorId,
  Difficulty,
  EnemyKind,
  FunMutatorId,
  HeroId,
  IconName,
  PolicyChoice,
  RelicDef,
  StageId,
  StarUpgradeDef,
  TowerBaseType,
  TowerBranch,
  TowerPad,
  TowerStat,
  Vec2,
  WaveDef,
} from './types';

export interface HeroConfig {
  id: HeroId;
  hp: number;
  damage: number;
  speed: number;
  attackRange: number;
  attackCooldown: number;
  escortRadius: number;
  skillCd: number;
  auraRadius?: number;
  splashRadius?: number;
  icon: IconName;
  canHitFlying?: boolean;
}

export const HERO_ORDER: HeroId[] = ['theo', 'pr_queen', 'intern', 'ai_bot', 'vc_whale'];

export const HERO_CONFIGS: Record<HeroId, HeroConfig> = {
  theo: {
    id: 'theo',
    hp: 220,
    damage: 22,
    speed: 165,
    attackRange: 44,
    attackCooldown: 0.72,
    escortRadius: 88,
    skillCd: 28,
    icon: 'megaphone',
  },
  pr_queen: {
    id: 'pr_queen',
    hp: 185,
    damage: 20,
    speed: 175,
    attackRange: 148,
    attackCooldown: 0.78,
    escortRadius: 120,
    skillCd: 28,
    icon: 'sparkles',
    canHitFlying: true,
  },
  intern: {
    id: 'intern',
    hp: 310,
    damage: 26,
    speed: 212,
    attackRange: 46,
    attackCooldown: 0.76,
    escortRadius: 88,
    skillCd: 26,
    auraRadius: 155,
    splashRadius: 50,
    icon: 'flame',
  },
  ai_bot: {
    id: 'ai_bot',
    hp: 215,
    damage: 24,
    speed: 280,
    attackRange: 158,
    attackCooldown: 0.72,
    escortRadius: 96,
    skillCd: 27,
    icon: 'bot',
    canHitFlying: true,
  },
  vc_whale: {
    id: 'vc_whale',
    hp: 230,
    damage: 24,
    speed: 170,
    attackRange: 150,
    attackCooldown: 0.78,
    escortRadius: 96,
    skillCd: 29,
    icon: 'coins',
    canHitFlying: true,
  },
};

export const IRON_START_GOLD_BONUS = 110;
export const IRON_KILL_GOLD_MULT = 1.2;
export const OVERCLOCK_BASE_COST = 260;

export const STAR_UPGRADE_STORAGE_KEY = 'temu3_kingdom_upgrades_v1';
export const RELIC_STORAGE_KEY = 'temu3_kingdom_relic_v1';
export const CAREER_STORAGE_KEY = 'temu3_kingdom_career_v1';

export const RELICS: RelicDef[] = [
  { id: 'golden_mic', icon: 'megaphone', accent: 'gold' },
  { id: 'black_card', icon: 'coins', accent: 'cyan' },
  { id: 'burner_phone', icon: 'smartphone', accent: 'purple' },
  { id: 'kevlar_suit', icon: 'shieldCheck', accent: 'amber' },
  { id: 'overtime_coffee', icon: 'flame', accent: 'emerald' },
  { id: 'glass_cannon', icon: 'zap', accent: 'crimson' },
  { id: 'mirror_shield', icon: 'shield', accent: 'cyan' },
  { id: 'golden_parachute', icon: 'lifeBuoy', accent: 'gold' },
];

export const FUN_MUTATORS: Array<{ id: FunMutatorId; icon: IconName }> = [
  { id: 'double_gold', icon: 'coins' },
  { id: 'hyper_speed', icon: 'zap' },
  { id: 'all_air', icon: 'plane' },
];

export const STAR_UPGRADES: StarUpgradeDef[] = [
  { id: 'seed_cash', icon: 'coins', maxLevel: 2, costs: [1, 2] },
  { id: 'fan_gym', icon: 'dumbbell', maxLevel: 2, costs: [1, 2] },
  { id: 'algo_boost', icon: 'zap', maxLevel: 2, costs: [1, 2] },
  { id: 'vip_carpet', icon: 'briefcase', maxLevel: 2, costs: [1, 2] },
  { id: 'thick_rug', icon: 'eraser', maxLevel: 2, costs: [1, 2] },
  { id: 'media_school', icon: 'shieldCheck', maxLevel: 2, costs: [1, 2] },
  { id: 'anti_air', icon: 'target', maxLevel: 2, costs: [1, 2] },
  { id: 'beacon_mastery', icon: 'radio', maxLevel: 2, costs: [1, 2] },
];

export const LOGICAL_W = 1280;
export const LOGICAL_H = 720;

export const CASTLE_POS: Vec2 = { x: 1165, y: 342 };
export const CASTLE_SIGN_POS: Vec2 = { x: 1165, y: 208 };

export const INITIAL_GOLD = 260;
export const INITIAL_LIVES = 20;

export interface DifficultyTuning {
  hpMult: number;
  speedMult: number;
  startGold: number;
  alarmMult: number;
}

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyTuning> = {
  normal: { hpMult: 1.0, speedMult: 1.0, startGold: INITIAL_GOLD, alarmMult: 1.0 },
  crunch: { hpMult: 1.22, speedMult: 1.08, startGold: 245, alarmMult: 1.0 },
  gdpr: { hpMult: 1.42, speedMult: 1.14, startGold: 235, alarmMult: 1.15 },
};

// Fallback title/desc fields are kept for backward compatibility; runtime UI/Canvas
// text is localized across all 18 languages via `t(lang, 'policy.<id>.title|desc')`.
export const POLICY_POOL: PolicyChoice[] = [
  {
    id: 'star_patch',
    icon: 'star',
    titleZh: '30秒弹窗讨星',
    titleEn: '30s Star Beggar',
    descZh: '每拦1个开发者 +4$',
    descEn: '+$4 per blocked dev.',
  },
  {
    id: 'vip_first_class',
    icon: 'briefcase',
    titleZh: 'VIP 贵宾通道',
    titleEn: 'VIP Fast Lane',
    descZh: 'VIP 移速+25%、多给+45$，炸跑多罚+25$',
    descEn: 'VIPs +25% faster, +$45 pay, +$25 fine if hit.',
  },
  {
    id: 'vacuum_carpet',
    icon: 'eraser',
    titleZh: '假删扩容地毯',
    titleEn: 'Bottomless Rug',
    descZh: '地毯冷却-8s，撑爆后晕眩1.8s',
    descEn: 'Rug CD -8s. Burst stuns 1.8s.',
  },
  {
    id: 'rage_overclock',
    icon: 'zap',
    titleZh: '全员红温加班',
    titleEn: 'Crunch Overclock',
    descZh: '全塔攻速+16%，波次警报每秒+0.35%',
    descEn: 'Towers +16% faster. Alarm +0.35%/s.',
  },
  {
    id: 'pr_insurance',
    icon: 'lifeBuoy',
    titleZh: '危机公关险',
    titleEn: 'PR Insurance',
    descZh: '城堡回4血，领主满血且上限+80',
    descEn: '+4 Castle HP. Hero +80 max HP & heal.',
  },
  {
    id: 'stealth_pipes',
    icon: 'eyeOff',
    titleZh: '隐藏埋点管',
    titleEn: 'Stealth Pipes',
    descZh: '偷数据多赚+35%，警报少涨6%',
    descEn: 'Steal Data +35% cash, -6% alarm.',
  },
  {
    id: 'fake_trademark',
    icon: 'scrollText',
    titleZh: '假商标律师函',
    titleEn: 'Fake Trademark Threat',
    descZh: '热评塔伤害 +30%，但敌人移速 +10%',
    descEn: 'Hot-Take Towers +30% DMG, but enemies move +10% faster.',
  },
  {
    id: 'astroturf_bots',
    icon: 'bot',
    titleZh: '刷赞水军脚本',
    titleEn: 'Astroturf Bot Farm',
    descZh: '兵营粉丝血量 +25%、攻速 +15%，但抽数据多涨 +5% 警报',
    descEn: 'Barracks Guards +25% HP & +15% attack speed, but Siphon Data adds +5% alarm.',
  },
  {
    id: 'tiny_grey_tos',
    icon: 'eyeOff',
    titleZh: '浅灰八号字条款',
    titleEn: 'Tiny Grey ToS',
    descZh: '警报涨幅 -30%，金主多给 +$20，但移速 -12%',
    descEn: 'All alarm gains -30%, VIPs pay +$20 more, but walk 12% slower.',
  },
  {
    id: 'temu_flash_sale',
    icon: 'coins',
    titleZh: 'Temu 9.9 限时秒杀',
    titleEn: 'Temu $9.99 Flash Sale',
    descZh: '所有造塔和升级打 8 折，塔顶贴满 9.9 包邮同款黄标。',
    descEn: '20% off all towers and upgrades. Every tower gets a $9.99 bargain tag.',
  },
  {
    id: 'blame_intern',
    icon: 'userCheck',
    titleZh: '推给临时工',
    titleEn: 'Blame the Intern',
    descZh: '城堡口碑第一次归零时不翻车，推出背锅实习生顶包并恢复 5 点口碑。',
    descEn: 'First time Reputation hits 0, an intern takes the blame and restores 5 Rep.',
  },
  {
    id: 'ring_light_filter',
    icon: 'sun',
    titleZh: '美颜补光滤镜',
    titleEn: 'Ring-Light Filter',
    descZh: '补光灯与流量魔塔减速持续 +40%，被减速的敌人受伤害 +15%。',
    descEn: 'Spotlight and Hype Tower slows last +40% longer; slowed foes take +15% damage.',
  },
  {
    id: 'nda_blanket',
    icon: 'shieldBan',
    titleZh: '全员保密协议',
    titleEn: 'Blanket NDA',
    descZh: '所有防御塔射程 +12%，吃瓜剪辑师与博主引发的警报减半。',
    descEn: 'All towers gain +12% range; Clip Chasers and Bloggers raise 50% less Leak Alarm.',
  },
  {
    id: 'shell_company',
    icon: 'landmark',
    titleZh: '离岸空壳公司',
    titleEn: 'Offshore Shell Co.',
    descZh: '每熬过一波额外进账 +$18，并将穿帮警报降低 -4%。',
    descEn: 'Each cleared wave pays +$18 bonus cash and lowers Leak Alarm by -4%.',
  },
  {
    id: 'pro_bono_stunt',
    icon: 'megaphone',
    titleZh: '公益作秀公关',
    titleEn: 'Charity PR Stunt',
    descZh: '每有 2 位大厂金主进门，城堡回 +1 口碑且老板回满血。',
    descEn: 'Every 2nd VIP reaching the gate restores +1 Reputation and heals Theo to full.',
  },
  {
    id: 'drone_bounty',
    icon: 'plane',
    titleZh: '无人机悬赏令',
    titleEn: 'Drone Bounty',
    descZh: '击落偷拍无人机额外赏 $18，并减速下方 95px 内敌人 2.2s。',
    descEn: 'Drone kills grant +$18 bonus cash and slow enemies within 95px for 2.2s.',
  },
  {
    id: 'overclock_surge',
    icon: 'zap',
    titleZh: '超频共振网',
    titleEn: 'Overclock Surge',
    descZh: '每座满级超频塔令全图所有防御塔伤害 +6%。',
    descEn: 'Each Lv.4 Overclocked tower grants +6% global tower damage.',
  },
  {
    id: 'combo_banker',
    icon: 'coins',
    titleZh: '连击复利银行',
    titleEn: 'Combo Banker',
    descZh: '连击维持时间延长 +2.5s，连击里程碑现金奖励翻倍。',
    descEn: 'Combo window lasts +2.5s longer and Combo Milestone cash pays 2x.',
  },
  {
    id: 'stealth_floodlight',
    icon: 'search',
    titleZh: '全图防偷拍探照',
    titleEn: 'Stealth Floodlight',
    descZh: '热评塔与流量魔塔自动照出 120px 内卧底记者，对其伤害 +20%。',
    descEn: 'Hot-Take and Hype towers reveal Stealth Moles within 120px and deal +20% DMG to them.',
  },
  {
    id: 'vip_bodyguards',
    icon: 'shieldCheck',
    titleZh: '金主随行保镖',
    titleEn: 'VIP Bodyguards',
    descZh: '每位大厂金主进门都在前线召唤 2 名临时粉丝保镖助战 14s。',
    descEn: 'Every VIP reaching the gate deploys 2 temporary Fan Guards for 14s.',
  },
  {
    id: 'zero_day_patch',
    icon: 'power',
    titleZh: '热更新外挂补丁',
    titleEn: 'Zero-Day Patch',
    descZh: '所有地图机关费用立减 30%，冷却时间缩短 25%。',
    descEn: 'All Map Gadgets cost -30% less and recharge -25% faster.',
  },
];

// Fallback title/desc fields are kept for backward compatibility; runtime UI
// text is localized across all 18 languages via `t(lang, 'ach.<id>.title|desc')`.
export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_vip',
    icon: 'award',
    titleZh: '红毯金牌陪跑',
    titleEn: 'Red-Carpet Escort',
    descZh: '派领主陪跑大厂 VIP 拿双倍赞助。',
    descEn: 'Escort a Golden VIP with Theo for 2x pay.',
  },
  {
    id: 'carpet_combo',
    icon: 'layers',
    titleZh: '扫进地毯',
    titleEn: 'Master Sweeper',
    descZh: '单次地毯扫 4 名敌人或 2 滩日志。',
    descEn: 'Sweep 4+ devs or 2+ leak logs in one Rug.',
  },
  {
    id: 'carpet_nuke',
    icon: 'flame',
    titleZh: '凌晨清场',
    titleEn: '4 AM Clean-Up',
    descZh: '地毯炸开 4.5s 内删推炸中至少 2 人。',
    descEn: 'Drop 4AM Delete within 4.5s of a rug burst (2+ hits).',
  },
  {
    id: 'all_branches',
    icon: 'castle',
    titleZh: '全栈造势',
    titleEn: 'Full-Stack Hype',
    descZh: '单局建齐 4 种塔并升 2 座满级塔。',
    descEn: 'Build all 4 tower types and 2+ Lv.3 towers.',
  },
  {
    id: 'zero_vip_harm',
    icon: 'shieldCheck',
    titleZh: '金主零差评',
    titleEn: 'Investor Relations',
    descZh: '0 次误伤 VIP 通关第 10 波。',
    descEn: 'Clear Wave 10 with 0 VIPs scared off.',
  },
  {
    id: 'true_mit_saint',
    icon: 'feather',
    titleZh: '真·开源圣人',
    titleEn: 'True MIT Saint',
    descZh: '0 次偷数据且 0 伤 VIP 通关。',
    descEn: 'Clear Wave 10 with 0 Steal Data and 0 VIP hits.',
  },
  {
    id: 'gdpr_slayer',
    icon: 'scale',
    titleZh: '罚单粉碎机',
    titleEn: 'Fine Shredder',
    descZh: '正面击溃第 10 波 GDPR 巨装。',
    descEn: 'Defeat the Wave 10 EU GDPR Boss.',
  },
  {
    id: 'endless_15',
    icon: 'infinity',
    titleZh: '审计钉子户',
    titleEn: 'Audit Survivor',
    descZh: '无尽审计模式打到第 15 波。',
    descEn: 'Reach Wave 15 in Endless Audit.',
  },
  {
    id: 'canyon_master',
    icon: 'landmark',
    titleZh: '热搜常客',
    titleEn: 'Viral Survivor',
    descZh: '挺过第二天：大翻车，把两路查账的都糊弄过去了。',
    descEn: 'Survive Day 2: Going Viral with both roads under siege.',
  },
  {
    id: 'trilogy_lord',
    icon: 'crown',
    titleZh: '72 小时传奇',
    titleEn: '72-Hour Legend',
    descZh: '扛过整整三天三夜，屋顶招牌居然还亮着。',
    descEn: 'Survive all 3 days with the roof sign still blinking.',
  },
  {
    id: 'studio_star',
    icon: 'radio',
    titleZh: '黄金档顶流',
    titleEn: 'Prime-Time Survivor',
    descZh: '挺过第四天：直播洗白，扛住顶流打假主播的连麦围攻。',
    descEn: 'Survive Day 4: Comeback Live and defeat the Live Fact-Checker.',
  },
  {
    id: 'court_acquitted',
    icon: 'scale',
    titleZh: '当庭全身而退',
    titleEn: 'Case Dismissed',
    descZh: '挺过第五天：终极听证，在铁面大法官锤下毫发无伤。',
    descEn: 'Survive Day 5: The Hearing and beat the Grand Judge.',
  },
  {
    id: 'series_grandmaster',
    icon: 'trophy',
    titleZh: '五日公关教父',
    titleEn: '5-Day Spin Legend',
    descZh: '打通全部五天系列关卡，把整场翻车写成商业奇迹。',
    descEn: 'Clear all 5 days of the PR Survival Series.',
  },
  {
    id: 'star_collector',
    icon: 'star',
    titleZh: '满星公关秘籍',
    titleEn: 'Star Collector',
    descZh: '累计获得 10 颗以上系列星星，并点亮至少 3 级公关秘籍升级。',
    descEn: 'Earn 10+ total series stars and unlock 3+ PR Upgrade levels.',
  },
  {
    id: 'yacht_ipo',
    icon: 'compass',
    titleZh: '游艇成功敲钟',
    titleEn: 'Sunset IPO',
    descZh: '挺过第六天：游艇庆功，在夕阳甲板上击退华尔街做空鲨。',
    descEn: 'Survive Day 6: IPO Yacht and repel the Short-Seller Shark.',
  },
  {
    id: 'six_day_mogul',
    icon: 'trophy',
    titleZh: '六日公关传奇',
    titleEn: '6-Day PR Mogul',
    descZh: '打通全部六天完整季关卡，把整场风波办成游艇庆功大秀。',
    descEn: 'Clear all 6 days of the complete Temu3 Kingdom series.',
  },
  {
    id: 'hero_trio',
    icon: 'userCheck',
    titleZh: '公关铁三角',
    titleEn: 'PR Dream Team',
    descZh: '分别使用老板、公关总监与背锅实习生各赢下一局胜利。',
    descEn: 'Win a run with all 3 heroes: Theo, PR Queen, and Intern.',
  },
  {
    id: 'iron_mogul',
    icon: 'shield',
    titleZh: '铁人一血大亨',
    titleEn: 'Iron 1-HP Mogul',
    descZh: '在铁人 1 血挑战模式下零漏怪通关任意一天。',
    descEn: 'Clear any day in Iron 1-HP Challenge mode with zero leaks.',
  },
  {
    id: 'moon_liftoff',
    icon: 'flame',
    titleZh: '发射台点火升空',
    titleEn: 'Liftoff Achieved',
    descZh: '挺过第七天：画饼登月，击退银河反垄断总长顺利点火。',
    descEn: 'Survive Day 7: Mars Rocket and repel the Orbital Regulator.',
  },
  {
    id: 'seven_day_emperor',
    icon: 'crown',
    titleZh: '七日星际公关之王',
    titleEn: '7-Day Saga Legend',
    descZh: '打通全部七天完整大结局，从口水战一路画饼到火星。',
    descEn: 'Clear all 7 days of the complete Temu3 Kingdom saga.',
  },
  {
    id: 'boss_rush_king',
    icon: 'swords',
    titleZh: '十二大 Boss 车轮战之王',
    titleEn: 'Boss Rush Champion',
    descZh: '在 Boss 车轮战模式下连破全部 12 大 Boss。',
    descEn: 'Defeat all 12 Series Bosses back-to-back in Boss Rush mode.',
  },
  {
    id: 'daily_streak',
    icon: 'award',
    titleZh: '今日热搜常胜军',
    titleEn: 'Daily Trendsetter',
    descZh: '完成任意一场今日热搜挑战并拿下胜利。',
    descEn: 'Clear a Daily Hot-Topic Challenge run.',
  },
  {
    id: 'meta_ascended',
    icon: 'cpu',
    titleZh: '元宇宙封神',
    titleEn: 'Metaverse Ascended',
    descZh: '挺过第八天：元宇宙，击溃终极算法黑盒。',
    descEn: 'Clear Day 8: Metaverse and defeat The Algorithm.',
  },
  {
    id: 'eight_day_god',
    icon: 'trophy',
    titleZh: '八日封神传说',
    titleEn: '8-Day Complete Legend',
    descZh: '打通上下两幕全部八天关卡，成为宇宙公关之神。',
    descEn: 'Clear all 8 Days across both Acts of Temu3 Kingdom.',
  },
  {
    id: 'overclock_lord',
    icon: 'zap',
    titleZh: '超频狂魔',
    titleEn: 'Overclock Lord',
    descZh: '在单局中完成至少 2 座防御塔的超频觉醒。',
    descEn: 'Overclock 2 or more towers in a single run.',
  },
  {
    id: 'hype_tycoon',
    icon: 'radio',
    titleZh: '热搜印钞大亨',
    titleEn: 'Hype Tycoon',
    descZh: '单局通过热搜塔赚取 $150+，或同时建成热搜塔双分支满级。',
    descEn: 'Earn $150+ from Hype Beacons or build both Beacon Lv.3 branches in one run.',
  },
  {
    id: 'mole_catcher',
    icon: 'search',
    titleZh: '卧底克星',
    titleEn: 'Mole Catcher',
    descZh: '累计揪出 5 名隐身潜行的卧底匿名记者。',
    descEn: 'Expose and catch 5 Undercover Moles.',
  },
  {
    id: 'truck_wrecker',
    icon: 'bomb',
    titleZh: '宣传车终结者',
    titleEn: 'Truck Wrecker',
    descZh: '累计砸爆 3 辆巨型舆情宣传车。',
    descEn: 'Smash 3 Scandal Billboard Trucks.',
  },
  {
    id: 'relic_master',
    icon: 'sparkles',
    titleZh: '传家宝收藏家',
    titleEn: 'Relic Master',
    descZh: '携带 3 种不同的公关法宝各赢下一局胜利。',
    descEn: 'Win runs with 3 different PR Relics.',
  },
  {
    id: 'combo_king',
    icon: 'zap',
    titleZh: '热搜连击之王',
    titleEn: 'Combo King',
    descZh: '单局打出 25 连击以上的热度狂潮。',
    descEn: 'Reach a 25x Hype Combo streak in a single run.',
  },
  {
    id: 'vegas_highroller',
    icon: 'gem',
    titleZh: '赌城大满贯',
    titleEn: 'Vegas High-Roller',
    descZh: '挺过第九天：赌城上市，赢破赌城庄家大亨。',
    descEn: 'Clear Day 9: Vegas IPO and beat The House Boss.',
  },
  {
    id: 'olympus_god',
    icon: 'zap',
    titleZh: '云端封神者',
    titleEn: 'Cloud Olympian',
    descZh: '挺过第十天：云端封神，正面击败云端造物主。',
    descEn: 'Clear Day 10: Cloud Olympus and defeat the Cloud Titan.',
  },
  {
    id: 'ten_day_legend',
    icon: 'crown',
    titleZh: '十日三幕传奇',
    titleEn: '10-Day Complete Legend',
    descZh: '打通全部三幕十天关卡，铸就封神商业传奇。',
    descEn: 'Clear all 10 Days across all 3 Acts of Temu3 Kingdom.',
  },
  {
    id: 'whale_tycoon',
    icon: 'coins',
    titleZh: '钞能力大亨',
    titleEn: 'Whale Tycoon',
    descZh: '使用投资大佬赢得任意一局胜利。',
    descEn: 'Win a run playing as VC Whale.',
  },
  {
    id: 'arctic_vault',
    icon: 'snowflake',
    titleZh: '冰川避税大师',
    titleEn: 'Arctic Vault',
    descZh: '挺过第十一天：极地避税，击退全球税务总督。',
    descEn: 'Clear Day 11: Tax Glacier and defeat the Global Tax Marshal.',
  },
  {
    id: 'singularity_lord',
    icon: 'sparkles',
    titleZh: '奇点主宰者',
    titleEn: 'Singularity Lord',
    descZh: '挺过第十二天：黑洞奇点，正面击败纪元清算者。',
    descEn: 'Clear Day 12: Singularity and defeat The Singularity.',
  },
  {
    id: 'twelve_day_complete',
    icon: 'crown',
    titleZh: '十二日完整传奇',
    titleEn: '12-Day Complete Legend',
    descZh: '打通全部三幕十二天关卡，铸就完整公关传奇。',
    descEn: 'Clear ALL 12 Days across all 3 Acts of Temu3 Kingdom.',
  },
  {
    id: 'apex_36',
    icon: 'star',
    titleZh: '三十六星登峰造极',
    titleEn: 'Apex 36 Stars',
    descZh: '集齐全部 36 / 36 颗战役星星。',
    descEn: 'Collect all 36 / 36 Campaign Stars.',
  },
  {
    id: 'policy_mogul',
    icon: 'layers',
    titleZh: '董事会大鳄',
    titleEn: 'Policy Mogul',
    descZh: '单局叠满 4+ 政策且 3+ 超频，或激活 6+ 政策。',
    descEn: 'Stack 4+ Policies & 3+ Overclocks, or 6+ Policies in one run.',
  },
  {
    id: 'perfect_wave_streak',
    icon: 'shieldCheck',
    titleZh: '终局零漏防线',
    titleEn: 'Untouchable Endgame',
    descZh: '在第八至十二天任意一关以零掉血通关。',
    descEn: 'Clear any Day 8-12 stage with 0 Reputation lost.',
  },
];

export const VIP_PAYOUT = 80;
export const VIP_ESCORT_PAYOUT = 160;
export const VIP_PENALTY = 60;

export const SKILL_CDS = {
  steal: 20,
  rug: 30,
  delete: 45,
  apology: 28,
} as const;

// Smooth multi-bend Kingdom Rush pathways that merge at center choke, split around island, and rejoin at castle gate
export const RAW_PATHS: [Vec2[], Vec2[]] = [
  // Lane 0: Upper Open-Source Trail
  [
    { x: -30, y: 208 },
    { x: 135, y: 208 },
    { x: 255, y: 238 },
    { x: 375, y: 348 },
    { x: 585, y: 348 },
    { x: 695, y: 214 },
    { x: 878, y: 214 },
    { x: 978, y: 348 },
    { x: 1118, y: 348 },
  ],
  // Lane 1: Lower Community Market Loop (active from Wave 3+)
  [
    { x: -30, y: 525 },
    { x: 165, y: 525 },
    { x: 295, y: 472 },
    { x: 375, y: 348 },
    { x: 585, y: 348 },
    { x: 708, y: 492 },
    { x: 895, y: 492 },
    { x: 978, y: 348 },
    { x: 1118, y: 348 },
  ],
];

export interface SampledPath {
  points: Vec2[];
  cumDist: number[];
  totalLength: number;
}

function catmullRom(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const t2 = t * t;
  const t3 = t2 * t;
  return {
    x:
      0.5 *
      (2 * p1.x +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
    y:
      0.5 *
      (2 * p1.y +
        (-p0.y + p2.y) * t +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
  };
}

function buildSmoothPath(raw: Vec2[], stepsPerSeg = 18): SampledPath {
  const pts: Vec2[] = [];
  for (let i = 0; i < raw.length - 1; i++) {
    const p0 = raw[Math.max(0, i - 1)];
    const p1 = raw[i];
    const p2 = raw[i + 1];
    const p3 = raw[Math.min(raw.length - 1, i + 2)];
    for (let s = 0; s < stepsPerSeg; s++) {
      pts.push(catmullRom(p0, p1, p2, p3, s / stepsPerSeg));
    }
  }
  pts.push(raw[raw.length - 1]);

  const cumDist: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    total += Math.hypot(dx, dy);
    cumDist.push(total);
  }
  return { points: pts, cumDist, totalLength: total };
}

function buildSharpPath(raw: Vec2[], cornerRadius = 22, segSteps = 14, cornerSteps = 6): SampledPath {
  const pts: Vec2[] = [raw[0]];
  for (let i = 1; i < raw.length - 1; i++) {
    const a = raw[i - 1];
    const b = raw[i];
    const c = raw[i + 1];
    const v1x = a.x - b.x;
    const v1y = a.y - b.y;
    const v2x = c.x - b.x;
    const v2y = c.y - b.y;
    const l1 = Math.hypot(v1x, v1y) || 1;
    const l2 = Math.hypot(v2x, v2y) || 1;
    const r = Math.min(cornerRadius, l1 * 0.35, l2 * 0.35);
    const pIn = { x: b.x + (v1x / l1) * r, y: b.y + (v1y / l1) * r };
    const pOut = { x: b.x + (v2x / l2) * r, y: b.y + (v2y / l2) * r };
    const start = pts[pts.length - 1];
    for (let s = 1; s <= segSteps; s++) {
      const t = s / segSteps;
      pts.push({ x: start.x + (pIn.x - start.x) * t, y: start.y + (pIn.y - start.y) * t });
    }
    for (let s = 1; s <= cornerSteps; s++) {
      const t = s / cornerSteps;
      const omt = 1 - t;
      pts.push({
        x: omt * omt * pIn.x + 2 * omt * t * b.x + t * t * pOut.x,
        y: omt * omt * pIn.y + 2 * omt * t * b.y + t * t * pOut.y,
      });
    }
  }
  const lastStart = pts[pts.length - 1];
  const end = raw[raw.length - 1];
  for (let s = 1; s <= segSteps; s++) {
    const t = s / segSteps;
    pts.push({ x: lastStart.x + (end.x - lastStart.x) * t, y: lastStart.y + (end.y - lastStart.y) * t });
  }

  const cumDist: number[] = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    cumDist.push(total);
  }
  return { points: pts, cumDist, totalLength: total };
}

export const SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(RAW_PATHS[0]),
  buildSmoothPath(RAW_PATHS[1]),
];

function samplePathListAt(
  paths: [SampledPath, SampledPath],
  lane: 0 | 1,
  dist: number,
  laneOffset = 0
): { x: number; y: number; nx: number; ny: number } {
  const path = paths[lane];
  const clamped = Math.max(0, Math.min(path.totalLength, dist));
  let lo = 0;
  let hi = path.cumDist.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (path.cumDist[mid] <= clamped) lo = mid;
    else hi = mid;
  }
  const d0 = path.cumDist[lo];
  const d1 = path.cumDist[hi];
  const frac = d1 > d0 ? (clamped - d0) / (d1 - d0) : 0;
  const a = path.points[lo];
  const b = path.points[hi];
  const tx = b.x - a.x;
  const ty = b.y - a.y;
  const len = Math.hypot(tx, ty) || 1;
  const nx = -ty / len;
  const ny = tx / len;
  return {
    x: a.x + tx * frac + nx * laneOffset,
    y: a.y + ty * frac + ny * laneOffset,
    nx,
    ny,
  };
}

function closestRoadSampleInPaths(
  paths: [SampledPath, SampledPath],
  x: number,
  y: number
): { x: number; y: number; tx: number; ty: number; nx: number; ny: number; distToRoad: number } {
  let bestDist = Infinity;
  let bestX = x;
  let bestY = y;
  let bestTx = 1;
  let bestTy = 0;
  for (const path of paths) {
    const pts = path.points;
    for (let i = 0; i < pts.length; i += 2) {
      const p = pts[i];
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestDist) {
        bestDist = d;
        bestX = p.x;
        bestY = p.y;
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        bestTx = dx / len;
        bestTy = dy / len;
      }
    }
  }
  return {
    x: bestX,
    y: bestY,
    tx: bestTx,
    ty: bestTy,
    nx: -bestTy,
    ny: bestTx,
    distToRoad: bestDist,
  };
}

export function samplePathAt(lane: 0 | 1, dist: number, laneOffset = 0): { x: number; y: number; nx: number; ny: number } {
  return samplePathListAt(SAMPLED_PATHS, lane, dist, laneOffset);
}

export function closestPointOnRoads(x: number, y: number): { x: number; y: number; distToRoad: number } {
  const s = closestRoadSample(x, y);
  return { x: s.x, y: s.y, distToRoad: s.distToRoad };
}

export function closestRoadSample(
  x: number,
  y: number
): { x: number; y: number; tx: number; ty: number; nx: number; ny: number; distToRoad: number } {
  return closestRoadSampleInPaths(SAMPLED_PATHS, x, y);
}

export const TOWER_PADS: TowerPad[] = [
  { id: 'p1', x: 205, y: 360, defaultRally: { x: 255, y: 245 } },
  { id: 'p2', x: 335, y: 162, defaultRally: { x: 310, y: 278 } },
  { id: 'p3', x: 342, y: 562, defaultRally: { x: 325, y: 448 } },
  { id: 'p4', x: 486, y: 248, defaultRally: { x: 486, y: 348 } },
  { id: 'p5', x: 492, y: 472, defaultRally: { x: 492, y: 348 } },
  { id: 'p6', x: 792, y: 350, defaultRally: { x: 792, y: 214 } },
  { id: 'p7', x: 792, y: 122, defaultRally: { x: 792, y: 214 } },
  { id: 'p8', x: 808, y: 585, defaultRally: { x: 808, y: 492 } },
  { id: 'p9', x: 1018, y: 242, defaultRally: { x: 1018, y: 348 } },
];

export const TOWER_STATS: Record<
  TowerBaseType,
  { lv1: TowerStat; lv2: TowerStat; lv3a: TowerStat; lv3b: TowerStat }
> = {
  barracks: {
    lv1: { cost: 70, range: 148, damage: 8, cooldown: 0.92, guardHp: 90, guardDamage: 8, guardArmor: 0.08, guardRespawn: 8.2 },
    lv2: { cost: 110, range: 158, damage: 13, cooldown: 0.82, guardHp: 145, guardDamage: 14, guardArmor: 0.24, guardRespawn: 7.2 },
    lv3a: { cost: 180, range: 168, damage: 20, cooldown: 0.82, guardHp: 265, guardDamage: 20, guardArmor: 0.58, guardRespawn: 6.5 },
    lv3b: { cost: 180, range: 174, damage: 22, cooldown: 0.62, guardHp: 190, guardDamage: 22, guardArmor: 0.30, guardRespawn: 6.2 },
  },
  archer: {
    lv1: { cost: 70, range: 178, damage: 13, cooldown: 0.70 },
    lv2: { cost: 100, range: 198, damage: 22, cooldown: 0.58 },
    lv3a: { cost: 165, range: 215, damage: 16, cooldown: 0.23 },
    lv3b: { cost: 175, range: 325, damage: 82, cooldown: 1.42, slowAmount: 0.35, slowDuration: 2.2 },
  },
  mage: {
    lv1: { cost: 100, range: 172, damage: 28, cooldown: 1.20 },
    lv2: { cost: 140, range: 195, damage: 46, cooldown: 1.08, slowAmount: 0.2, slowDuration: 1.5 },
    lv3a: { cost: 200, range: 215, damage: 64, cooldown: 0.98, slowAmount: 0.3, slowDuration: 2.0 },
    lv3b: { cost: 210, range: 220, damage: 64, cooldown: 1.10 },
  },
  artillery: {
    lv1: { cost: 125, range: 188, damage: 36, cooldown: 2.25, splashRadius: 70 },
    lv2: { cost: 165, range: 205, damage: 60, cooldown: 2.05, splashRadius: 80 },
    lv3a: { cost: 230, range: 225, damage: 42, cooldown: 2.15, splashRadius: 68 },
    lv3b: { cost: 235, range: 225, damage: 112, cooldown: 2.45, splashRadius: 104 },
  },
  beacon: {
    lv1: { cost: 90, range: 185, damage: 0, cooldown: 5.5 },
    lv2: { cost: 135, range: 205, damage: 0, cooldown: 5.0 },
    lv3a: { cost: 195, range: 225, damage: 18, cooldown: 5.2 },
    lv3b: { cost: 205, range: 215, damage: 0, cooldown: 4.5 },
  },
};

export function getTowerStat(type: TowerBaseType, level: 1 | 2 | 3, branch: TowerBranch): TowerStat {
  const s = TOWER_STATS[type];
  if (level === 1) return s.lv1;
  if (level === 2) return s.lv2;
  return branch === 'b' ? s.lv3b : s.lv3a;
}

export interface EnemyArchetype {
  kind: EnemyKind;
  hp: number;
  speed: number;
  armor: number;
  magicResist: number;
  reward: number;
  lifeCost: number;
  radius: number;
  attackDamage: number;
  isBoss: boolean;
  isFlying?: boolean;
  nameZh: string;
  nameEn: string;
}

export const ENEMY_ARCHETYPES: Record<EnemyKind, EnemyArchetype> = {
  dev: {
    kind: 'dev',
    hp: 64,
    speed: 48,
    armor: 0,
    magicResist: 0,
    reward: 12,
    lifeCost: 1,
    radius: 17,
    attackDamage: 7,
    isBoss: false,
    nameZh: '提 Bug 开发者',
    nameEn: 'Bug Reporter',
  },
  fork: {
    kind: 'fork',
    hp: 48,
    speed: 82,
    armor: 0,
    magicResist: 0,
    reward: 14,
    lifeCost: 1,
    radius: 16,
    attackDamage: 6,
    isBoss: false,
    nameZh: 'MIT Fork 跑酷者',
    nameEn: 'MIT Fork Runner',
  },
  auditor: {
    kind: 'auditor',
    hp: 160,
    speed: 37,
    armor: 0.62,
    magicResist: 0,
    reward: 24,
    lifeCost: 2,
    radius: 21,
    attackDamage: 14,
    isBoss: false,
    nameZh: '重甲源码审计员',
    nameEn: 'Armored Auditor',
  },
  veteran: {
    kind: 'veteran',
    hp: 148,
    speed: 45,
    armor: 0.1,
    magicResist: 0.65,
    reward: 24,
    lifeCost: 2,
    radius: 20,
    attackDamage: 13,
    isBoss: false,
    nameZh: '硬核开源老兵',
    nameEn: 'OS Veteran',
  },
  troll: {
    kind: 'troll',
    hp: 78,
    speed: 72,
    armor: 0.05,
    magicResist: 0.1,
    reward: 18,
    lifeCost: 1,
    radius: 17,
    attackDamage: 8,
    isBoss: false,
    nameZh: '吃瓜剪辑师',
    nameEn: 'Clip Chaser',
  },
  lawyer: {
    kind: 'lawyer',
    hp: 230,
    speed: 40,
    armor: 0.4,
    magicResist: 0.4,
    reward: 32,
    lifeCost: 2,
    radius: 21,
    attackDamage: 16,
    isBoss: false,
    nameZh: '集体诉讼律师',
    nameEn: 'Class-Action Lawyer',
  },
  blogger: {
    kind: 'blogger',
    hp: 1650,
    speed: 27,
    armor: 0.28,
    magicResist: 0.15,
    reward: 170,
    lifeCost: 5,
    radius: 32,
    attackDamage: 28,
    isBoss: true,
    nameZh: '爆款长文博主',
    nameEn: 'Viral Teardown Author',
  },
  sniffer: {
    kind: 'sniffer',
    hp: 2050,
    speed: 25,
    armor: 0.32,
    magicResist: 0.32,
    reward: 195,
    lifeCost: 5,
    radius: 33,
    attackDamage: 32,
    isBoss: true,
    nameZh: '抓包技术大佬',
    nameEn: 'Packet Sniffer',
  },
  gdpr: {
    kind: 'gdpr',
    hp: 2500,
    speed: 25,
    armor: 0.38,
    magicResist: 0.25,
    reward: 230,
    lifeCost: 6,
    radius: 34,
    attackDamage: 36,
    isBoss: true,
    nameZh: 'EU GDPR 监管巨装',
    nameEn: 'EU GDPR Enforcer',
  },
  streamer: {
    kind: 'streamer',
    hp: 2750,
    speed: 26,
    armor: 0.3,
    magicResist: 0.35,
    reward: 250,
    lifeCost: 6,
    radius: 34,
    attackDamage: 34,
    isBoss: true,
    nameZh: '顶流打假主播',
    nameEn: 'Live Fact-Checker',
  },
  judge: {
    kind: 'judge',
    hp: 3300,
    speed: 24,
    armor: 0.42,
    magicResist: 0.38,
    reward: 300,
    lifeCost: 8,
    radius: 36,
    attackDamage: 42,
    isBoss: true,
    nameZh: '铁面大法官',
    nameEn: 'Grand Judge',
  },
  shark: {
    kind: 'shark',
    hp: 3950,
    speed: 26,
    armor: 0.4,
    magicResist: 0.4,
    reward: 360,
    lifeCost: 10,
    radius: 36,
    attackDamage: 45,
    isBoss: true,
    nameZh: '华尔街做空鲨',
    nameEn: 'Short-Seller Shark',
  },
  drone: {
    kind: 'drone',
    hp: 92,
    speed: 74,
    armor: 0,
    magicResist: 0.15,
    reward: 20,
    lifeCost: 1,
    radius: 17,
    attackDamage: 0,
    isBoss: false,
    isFlying: true,
    nameZh: '偷拍无人机',
    nameEn: 'Paparazzi Drone',
  },
  orbital: {
    kind: 'orbital',
    hp: 4600,
    speed: 24,
    armor: 0.42,
    magicResist: 0.42,
    reward: 420,
    lifeCost: 12,
    radius: 37,
    attackDamage: 48,
    isBoss: true,
    nameZh: '银河反垄断总长',
    nameEn: 'Orbital Regulator',
  },
  algo: {
    kind: 'algo',
    hp: 5400,
    speed: 25,
    armor: 0.44,
    magicResist: 0.44,
    reward: 500,
    lifeCost: 15,
    radius: 38,
    attackDamage: 52,
    isBoss: true,
    nameZh: '终极算法黑盒',
    nameEn: 'The Algorithm',
  },
  stealth: {
    kind: 'stealth',
    hp: 118,
    speed: 62,
    armor: 0.1,
    magicResist: 0.15,
    reward: 24,
    lifeCost: 2,
    radius: 17,
    attackDamage: 10,
    isBoss: false,
    nameZh: '卧底匿名记者',
    nameEn: 'Undercover Mole',
  },
  tanker: {
    kind: 'tanker',
    hp: 580,
    speed: 28,
    armor: 0.5,
    magicResist: 0.2,
    reward: 58,
    lifeCost: 4,
    radius: 26,
    attackDamage: 22,
    isBoss: false,
    nameZh: '巨型舆情宣传车',
    nameEn: 'Billboard Truck',
  },
  dealer: {
    kind: 'dealer',
    hp: 6200,
    speed: 26,
    armor: 0.42,
    magicResist: 0.42,
    reward: 560,
    lifeCost: 15,
    radius: 37,
    attackDamage: 54,
    isBoss: true,
    nameZh: '赌城庄家大亨',
    nameEn: 'The House Boss',
  },
  titan: {
    kind: 'titan',
    hp: 7500,
    speed: 23,
    armor: 0.46,
    magicResist: 0.46,
    reward: 700,
    lifeCost: 20,
    radius: 39,
    attackDamage: 62,
    isBoss: true,
    nameZh: '云端造物主',
    nameEn: 'Cloud Titan',
  },
  taxman: {
    kind: 'taxman',
    hp: 8400,
    speed: 24,
    armor: 0.48,
    magicResist: 0.44,
    reward: 800,
    lifeCost: 20,
    radius: 38,
    attackDamage: 66,
    isBoss: true,
    nameZh: '全球税务总督',
    nameEn: 'Global Tax Marshal',
  },
  omega: {
    kind: 'omega',
    hp: 10000,
    speed: 25,
    armor: 0.48,
    magicResist: 0.48,
    reward: 1000,
    lifeCost: 25,
    radius: 40,
    attackDamage: 74,
    isBoss: true,
    nameZh: '纪元清算者',
    nameEn: 'The Singularity',
  },
};

function makeSeq(
  items: Array<[number, 0 | 1, EnemyKind | 'vip', number?, number?]>
): WaveDef['events'] {
  // [startDelay, lane, kind, count=1, spacing=1.1]
  const raw: Array<{ t: number; lane: 0 | 1; entityType: EnemyKind | 'vip' }> = [];
  for (const [start, lane, entityType, count = 1, spacing = 1.1] of items) {
    for (let i = 0; i < count; i++) {
      raw.push({ t: start + i * spacing, lane, entityType });
    }
  }
  raw.sort((a, b) => a.t - b.t);
  let prev = 0;
  return raw.map((r) => {
    const delay = Math.max(0, r.t - prev);
    prev = r.t;
    return { delay, lane: r.lane, entityType: r.entityType };
  });
}

export const CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '第一批提 Bug 的普通用户',
    titleEn: 'First Bug Reports',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.5],
      [6.8, 0, 'vip', 1, 1],
      [9.0, 0, 'dev', 4, 1.3],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '免费 MIT Fork 突然出现',
    titleEn: 'Free MIT Forks Appear',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.1],
      [4.5, 0, 'fork', 4, 0.95],
      [9.2, 0, 'vip', 1, 1],
      [11.2, 0, 'dev', 4, 1.0],
      [13.8, 0, 'fork', 3, 0.85],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '双路夹击：下路开源市集开启',
    titleEn: 'Dual Lanes: Community Market Opens',
    events: makeSeq([
      [0.3, 0, 'dev', 5, 1.0],
      [1.2, 1, 'fork', 5, 1.0],
      [6.5, 0, 'vip', 1, 1],
      [8.2, 1, 'dev', 5, 0.9],
      [13.4, 1, 'vip', 1, 1],
      [14.5, 0, 'fork', 5, 0.8],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '重甲源码审计员进场（快建流量魔塔！）',
    titleEn: 'Armored Code Auditors Arrive!',
    events: makeSeq([
      [0.3, 0, 'auditor', 3, 2.2],
      [1.5, 1, 'dev', 6, 1.0],
      [7.2, 1, 'vip', 1, 1],
      [9.5, 0, 'fork', 5, 0.8],
      [11.5, 1, 'auditor', 2, 2.0],
      [15.0, 0, 'dev', 5, 0.85],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '黄金 VIP 混行高峰（当心炮塔误伤！）',
    titleEn: 'Rush Hour VIP Escort (Watch AOE!)',
    events: makeSeq([
      [0.2, 0, 'dev', 6, 0.85],
      [1.0, 1, 'fork', 6, 0.8],
      [4.8, 0, 'vip', 1, 1],
      [6.2, 0, 'auditor', 3, 1.7],
      [8.5, 1, 'vip', 1, 1],
      [10.8, 1, 'auditor', 3, 1.6],
      [14.5, 0, 'fork', 6, 0.7],
      [16.0, 1, 'dev', 6, 0.8],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '高魔抗硬核开源老兵登场',
    titleEn: 'Magic-Resistant OS Veterans',
    events: makeSeq([
      [0.3, 1, 'veteran', 4, 1.8],
      [1.0, 0, 'auditor', 3, 1.8],
      [6.5, 0, 'vip', 1, 1],
      [8.5, 0, 'veteran', 4, 1.6],
      [10.0, 1, 'fork', 7, 0.72],
      [14.5, 1, 'vip', 1, 1],
      [16.0, 1, 'auditor', 3, 1.5],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '高速 Fork 闪电战 + 重甲推进',
    titleEn: 'Fork Blitz & Heavy Audit',
    events: makeSeq([
      [0.2, 0, 'fork', 8, 0.65],
      [0.8, 1, 'fork', 8, 0.65],
      [6.0, 0, 'vip', 1, 1],
      [7.5, 0, 'auditor', 4, 1.4],
      [8.2, 1, 'veteran', 4, 1.4],
      [14.0, 1, 'vip', 1, 1],
      [15.8, 0, 'veteran', 4, 1.3],
      [16.2, 1, 'auditor', 4, 1.3],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '物魔双抗大军压境',
    titleEn: 'Dual-Armor Siege',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.35],
      [0.6, 1, 'veteran', 5, 1.35],
      [6.5, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 9, 0.6],
      [9.5, 1, 'dev', 8, 0.65],
      [14.0, 0, 'vip', 1, 1],
      [15.5, 0, 'veteran', 5, 1.2],
      [16.0, 1, 'auditor', 5, 1.2],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '决战前夜：大厂豪掷千金 + 全面审校',
    titleEn: 'Eve of Reckoning',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.2, 0, 'auditor', 5, 1.25],
      [1.2, 1, 'veteran', 5, 1.25],
      [6.8, 1, 'vip', 1, 1],
      [8.2, 0, 'fork', 10, 0.55],
      [9.0, 1, 'fork', 10, 0.55],
      [14.5, 0, 'vip', 1, 1],
      [16.2, 0, 'auditor', 6, 1.1],
      [16.8, 1, 'veteran', 6, 1.1],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '第一天决战：爆款长文博主带着实锤进场！',
    titleEn: 'DAY 1 BOSS: Viral Teardown Author!',
    events: makeSeq([
      [0.5, 0, 'blogger', 1, 1],
      [2.2, 0, 'auditor', 5, 1.6],
      [2.8, 1, 'veteran', 5, 1.5],
      [8.5, 1, 'vip', 1, 1],
      [10.5, 1, 'fork', 10, 0.6],
      [13.5, 0, 'veteran', 4, 1.4],
      [16.5, 0, 'vip', 1, 1],
      [18.5, 1, 'auditor', 5, 1.3],
      [20.0, 0, 'fork', 8, 0.55],
    ]),
  },
];

const ENDLESS_BOSS_CYCLE: readonly EnemyKind[] = [
  'blogger',
  'sniffer',
  'gdpr',
  'streamer',
  'judge',
  'shark',
  'orbital',
  'algo',
  'dealer',
  'titan',
  'taxman',
  'omega',
];

export function generateEndlessWave(waveNumber: number): WaveDef {
  const tier = Math.max(1, waveNumber - 10);
  const heavyCount = 4 + Math.min(10, tier + Math.floor(tier / 2));
  const heavySpacing = Math.max(0.55, 1.25 - tier * 0.055);
  const forkCount = 6 + Math.min(14, tier * 2);
  const forkSpacing = Math.max(0.42, 0.56 - tier * 0.012);
  const droneCount = 3 + Math.min(8, tier);
  const droneSpacing = Math.max(0.55, 1.05 - tier * 0.03);
  const primaryLane = (waveNumber % 2) as 0 | 1;
  const secondaryLane = ((waveNumber + 1) % 2) as 0 | 1;

  const items: Array<[number, 0 | 1, EnemyKind | 'vip', number?, number?]> = [
    [0.3, primaryLane, 'auditor', heavyCount, heavySpacing],
    [0.8, secondaryLane, 'veteran', heavyCount, heavySpacing],
    [4.2, secondaryLane, 'drone', droneCount, droneSpacing],
    [5.4, primaryLane, 'vip', 1, 1],
    [6.8, 0, 'fork', forkCount, forkSpacing],
    [8.0, 1, 'fork', forkCount, forkSpacing],
    [13.6, secondaryLane, 'vip', 1, 1],
  ];
  if (tier >= 2) {
    const trollCount = 4 + Math.min(8, tier);
    const lawyerCount = 1 + Math.min(5, Math.floor(tier / 2));
    const stealthCount = 2 + Math.min(6, Math.floor(tier * 0.8));
    const tankerCount = 1 + Math.min(4, Math.floor(tier / 3));
    items.push([3.6, primaryLane, 'troll', trollCount, Math.max(0.48, 0.85 - tier * 0.028)]);
    items.push([4.8, secondaryLane, 'stealth', stealthCount, Math.max(0.75, 1.45 - tier * 0.04)]);
    items.push([10.4, secondaryLane, 'lawyer', lawyerCount, Math.max(1.05, 1.8 - tier * 0.05)]);
    items.push([11.2, primaryLane, 'tanker', tankerCount, Math.max(1.8, 2.8 - tier * 0.08)]);
  }
  if (tier >= 3) {
    // Late mixed push to keep Endless tactically demanding
    items.push([12.4, primaryLane, 'drone', Math.min(6, 2 + Math.floor(tier / 2)), 0.72]);
    items.push([15.2, secondaryLane, 'auditor', Math.min(6, 2 + Math.floor(tier / 2)), 0.95]);
    items.push([15.8, primaryLane, 'veteran', Math.min(6, 2 + Math.floor(tier / 2)), 0.95]);
  }
  if (tier >= 4) {
    items.push([11.8, secondaryLane, 'troll', Math.min(7, 3 + Math.floor(tier / 2)), 0.62]);
  }
  if (waveNumber % 3 === 0) {
    const cycleIdx = Math.max(0, Math.floor((waveNumber - 12) / 3));
    const bossKind = ENDLESS_BOSS_CYCLE[cycleIdx % ENDLESS_BOSS_CYCLE.length];
    items.push([2.0, primaryLane, bossKind, 1, 1]);
    if (tier >= 9) {
      // Wave 21+ double-lane boss enforcers!
      const secondBossKind = ENDLESS_BOSS_CYCLE[(cycleIdx + 1) % ENDLESS_BOSS_CYCLE.length];
      items.push([9.5, secondaryLane, secondBossKind, 1, 1]);
    }
  }
  return {
    waveNumber,
    titleZh: `无尽审计 · 第 ${waveNumber} 波`,
    titleEn: `Endless Audit · Wave ${waveNumber}`,
    events: makeSeq(items),
  };
}

// =========================================================================
// Multi-Stage Campaign Configuration (12-Day 3-Act Complete PR Survival Saga)
// =========================================================================

export interface StageEntryMarker {
  x: number;
  y: number;
  labelZh: string;
  labelEn: string;
  unlockWave: number;
}

export interface StageConfig {
  id: StageId;
  bgAsset:
    | 'map-meadow'
    | 'map-bridge'
    | 'map-furnace'
    | 'map-studio'
    | 'map-court'
    | 'map-yacht'
    | 'map-moon'
    | 'map-meta'
    | 'map-casino'
    | 'map-olympus'
    | 'map-arctic'
    | 'map-blackhole';
  nameZh: string;
  nameEn: string;
  descZh: string;
  descEn: string;
  castlePos: Vec2;
  castleSignPos: Vec2;
  gadgetPos?: Vec2;
  heroStart: Vec2;
  entryBadges: [Vec2, Vec2];
  entryMarkers: [StageEntryMarker, StageEntryMarker];
  sampledPaths: [SampledPath, SampledPath];
  pads: TowerPad[];
  waves: WaveDef[];
  roadTheme:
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
  startingGold: number;
}

// Stage 2: EU Audit Canyon — Dramatic X-crossing killzone at (555, 360) + split east diamond loops!
const BRIDGE_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 175 },
    { x: 265, y: 175 },
    { x: 305, y: 515 },
    { x: 605, y: 520 },
    { x: 645, y: 190 },
    { x: 925, y: 195 },
    { x: 975, y: 348 },
    { x: 1115, y: 348 },
  ],
  [
    { x: 465, y: -30 },
    { x: 465, y: 130 },
    { x: 545, y: 235 },
    { x: 645, y: 190 },
    { x: 925, y: 195 },
    { x: 975, y: 348 },
    { x: 1115, y: 348 },
  ],
];

const BRIDGE_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(BRIDGE_RAW_PATHS[0]),
  buildSmoothPath(BRIDGE_RAW_PATHS[1]),
];

function snapRallyToPaths(paths: [SampledPath, SampledPath], x: number, y: number): Vec2 {
  const s = closestRoadSampleInPaths(paths, x, y);
  return { x: Math.round(s.x), y: Math.round(s.y) };
}

const BRIDGE_TOWER_PADS: TowerPad[] = [
  { id: 'b1', x: 150, y: 265, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 150, 265) },
  { id: 'b2', x: 165, y: 455, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 165, 455) },
  { id: 'b3', x: 455, y: 320, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 455, 320) },
  { id: 'b4', x: 455, y: 435, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 455, 435) },
  { id: 'b5', x: 785, y: 290, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 785, 290) },
  { id: 'b6', x: 705, y: 470, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 705, 470) },
  { id: 'b7', x: 385, y: 105, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 385, 105) },
  { id: 'b8', x: 785, y: 108, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 785, 108) },
  { id: 'b9', x: 1035, y: 225, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 1035, 225) },
  { id: 'b10', x: 1035, y: 470, defaultRally: snapRallyToPaths(BRIDGE_SAMPLED_PATHS, 1035, 470) },
];

const BRIDGE_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '峡谷初探：北崖审查小队 + 首批大厂金主',
    titleEn: 'Canyon Scouts & Early VIP',
    events: makeSeq([
      [0.3, 0, 'dev', 5, 1.25],
      [5.8, 0, 'vip', 1, 1],
      [7.8, 0, 'fork', 4, 0.95],
      [11.8, 0, 'dev', 4, 1.1],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '十字路口告急：南谷栈道提前开启！',
    titleEn: 'X-Crossing Live: South Gorge Opens!',
    events: makeSeq([
      [0.3, 0, 'dev', 5, 1.0],
      [0.9, 1, 'fork', 5, 0.92],
      [5.5, 1, 'vip', 1, 1],
      [7.6, 0, 'fork', 5, 0.85],
      [9.4, 1, 'dev', 5, 0.95],
      [13.6, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '双路 VIP 贵宾车队 + 重甲审计员突袭',
    titleEn: 'Dual-Lane VIP Rush & Armored Auditors',
    events: makeSeq([
      [0.3, 0, 'auditor', 3, 2.0],
      [1.0, 1, 'dev', 6, 0.85],
      [5.2, 0, 'vip', 1, 1],
      [7.4, 1, 'auditor', 2, 1.9],
      [9.5, 1, 'vip', 1, 1],
      [11.6, 0, 'fork', 6, 0.72],
      [13.2, 1, 'fork', 5, 0.75],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '物魔交叉钳击：审计员 × 硬核老兵',
    titleEn: 'Auditor & OS Veteran X-Pincer',
    events: makeSeq([
      [0.3, 0, 'auditor', 3, 1.75],
      [0.6, 1, 'veteran', 4, 1.65],
      [6.2, 0, 'vip', 1, 1],
      [8.2, 0, 'veteran', 3, 1.55],
      [9.0, 1, 'auditor', 3, 1.6],
      [13.8, 1, 'vip', 1, 1],
      [15.0, 0, 'fork', 7, 0.68],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '十字路口 Fork 闪电冲锋（护住金主！）',
    titleEn: 'X-Crossing Fork Blitz (Guard VIPs!)',
    events: makeSeq([
      [0.2, 0, 'fork', 8, 0.6],
      [0.7, 1, 'fork', 8, 0.6],
      [4.6, 0, 'vip', 1, 1],
      [6.2, 1, 'vip', 1, 1],
      [7.8, 0, 'auditor', 4, 1.45],
      [8.4, 1, 'veteran', 4, 1.45],
      [14.2, 0, 'dev', 6, 0.7],
      [15.0, 1, 'fork', 7, 0.62],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '欧盟峡谷重甲推进：切换塔优先目标！',
    titleEn: 'Heavy Canyon Push — Prioritize Strong!',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.4],
      [0.8, 1, 'veteran', 5, 1.4],
      [6.0, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 8, 0.58],
      [9.2, 1, 'auditor', 4, 1.35],
      [14.2, 0, 'vip', 1, 1],
      [15.4, 0, 'veteran', 4, 1.3],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '大厂金主混行高峰：双线同步施压',
    titleEn: 'Audit Canyon VIP Rush Hour',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'veteran', 5, 1.3],
      [1.2, 1, 'auditor', 5, 1.3],
      [6.4, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 9, 0.55],
      [8.6, 1, 'fork', 9, 0.55],
      [14.2, 0, 'auditor', 4, 1.25],
      [14.6, 1, 'veteran', 4, 1.25],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '双路高速镜像潮 + 交叉重装编队',
    titleEn: 'Twin Fork Tsunami & Heavy Crossfire',
    events: makeSeq([
      [0.2, 0, 'fork', 10, 0.52],
      [0.6, 1, 'fork', 10, 0.52],
      [5.8, 0, 'vip', 1, 1],
      [7.0, 0, 'auditor', 5, 1.2],
      [7.4, 1, 'veteran', 5, 1.2],
      [13.4, 1, 'vip', 1, 1],
      [14.8, 0, 'veteran', 5, 1.15],
      [15.2, 1, 'auditor', 5, 1.15],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '裁决前夜：三路金主豪赌 + 满编审校团',
    titleEn: 'Eve of Verdict: Triple VIP Siege',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'auditor', 6, 1.15],
      [1.2, 1, 'veteran', 6, 1.15],
      [6.5, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 10, 0.5],
      [8.4, 1, 'fork', 10, 0.5],
      [13.8, 0, 'vip', 1, 1],
      [15.2, 0, 'veteran', 6, 1.05],
      [15.6, 1, 'auditor', 6, 1.05],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '第二天决战：抓包技术大佬 + 双路审计总攻！',
    titleEn: 'DAY 2 BOSS: Packet Sniffer & Dual-Lane Auditors!',
    events: makeSeq([
      [0.4, 0, 'sniffer', 1, 1],
      [1.8, 0, 'auditor', 6, 1.35],
      [2.2, 1, 'auditor', 5, 1.4],
      [6.8, 1, 'vip', 1, 1],
      [8.8, 1, 'veteran', 6, 1.25],
      [10.2, 0, 'fork', 10, 0.52],
      [13.4, 0, 'veteran', 5, 1.25],
      [15.8, 0, 'vip', 1, 1],
      [17.5, 1, 'auditor', 5, 1.15],
      [18.8, 1, 'fork', 10, 0.5],
    ]),
  },
];

// Stage 3: 4 AM Server Furnace — Twin Parallel High-Speed Siege Lanes with Mid-Map S-Dip!
const FURNACE_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: 335, y: -30 },
    { x: 335, y: 195 },
    { x: 520, y: 200 },
    { x: 645, y: 285 },
    { x: 865, y: 175 },
    { x: 1010, y: 348 },
    { x: 1115, y: 348 },
  ],
  [
    { x: 665, y: 750 },
    { x: 665, y: 520 },
    { x: 410, y: 525 },
    { x: 205, y: 420 },
    { x: 445, y: 385 },
    { x: 645, y: 420 },
    { x: 865, y: 525 },
    { x: 1010, y: 348 },
    { x: 1115, y: 348 },
  ],
];

const FURNACE_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(FURNACE_RAW_PATHS[0]),
  buildSmoothPath(FURNACE_RAW_PATHS[1]),
];

const FURNACE_TOWER_PADS: TowerPad[] = [
  { id: 'f1', x: 118, y: 355, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 118, 355) },
  { id: 'f2', x: 225, y: 225, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 225, 225) },
  { id: 'f3', x: 335, y: 315, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 335, 315) },
  { id: 'f4', x: 495, y: 310, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 495, 310) },
  { id: 'f5', x: 315, y: 582, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 315, 582) },
  { id: 'f6', x: 590, y: 145, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 590, 145) },
  { id: 'f7', x: 555, y: 582, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 555, 582) },
  { id: 'f8', x: 855, y: 352, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 855, 352) },
  { id: 'f9', x: 990, y: 175, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 990, 175) },
  { id: 'f10', x: 990, y: 525, defaultRally: snapRallyToPaths(FURNACE_SAMPLED_PATHS, 990, 525) },
];

const FURNACE_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '凌晨开机：北线光纤 × 南线 GPU 双路齐发！',
    titleEn: '4 AM Boot: Twin-Lane Surge!',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.35],
      [1.0, 1, 'dev', 4, 1.35],
      [6.4, 0, 'vip', 1, 1],
      [8.5, 1, 'dev', 3, 1.15],
      [9.0, 0, 'fork', 3, 1.05],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '双轨 VIP 交叉护航 · 免费 Fork 竞速',
    titleEn: 'Dual-Lane VIP Crossfire & Fork Sprint',
    events: makeSeq([
      [0.3, 0, 'fork', 4, 0.95],
      [0.8, 1, 'dev', 4, 1.0],
      [4.6, 0, 'vip', 1, 1],
      [5.2, 1, 'fork', 4, 0.9],
      [6.8, 0, 'dev', 5, 0.9],
      [9.6, 1, 'vip', 1, 1],
      [11.5, 1, 'dev', 4, 0.95],
      [12.2, 0, 'fork', 3, 0.85],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '熔炉升温：重甲审计员双轨首秀',
    titleEn: 'Furnace Heats Up: Twin-Lane Auditors',
    events: makeSeq([
      [0.3, 0, 'auditor', 2, 2.2],
      [0.8, 1, 'dev', 5, 0.9],
      [5.0, 1, 'vip', 1, 1],
      [5.6, 0, 'fork', 5, 0.78],
      [7.4, 1, 'auditor', 2, 2.0],
      [10.2, 0, 'vip', 1, 1],
      [11.8, 1, 'fork', 5, 0.8],
      [12.2, 0, 'auditor', 2, 1.9],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '凌晨四点物魔夹攻：审计员 × 开源老兵',
    titleEn: '4 AM Dual-Resist Pincer: Auditors & Veterans',
    events: makeSeq([
      [0.3, 0, 'auditor', 3, 1.85],
      [0.8, 1, 'veteran', 3, 1.85],
      [6.0, 1, 'dev', 5, 0.8],
      [6.2, 0, 'vip', 1, 1],
      [8.2, 0, 'veteran', 4, 1.6],
      [10.5, 1, 'auditor', 3, 1.75],
      [14.6, 0, 'fork', 6, 0.72],
      [15.0, 1, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '光纤超频冲锋：双轨 Fork 闪电洪流',
    titleEn: 'Fiber Overclock: High-Speed Fork Flood',
    events: makeSeq([
      [0.2, 0, 'fork', 8, 0.62],
      [0.7, 1, 'fork', 8, 0.62],
      [5.4, 0, 'vip', 1, 1],
      [6.2, 1, 'veteran', 4, 1.5],
      [7.4, 0, 'auditor', 4, 1.5],
      [12.0, 1, 'vip', 1, 1],
      [14.0, 0, 'dev', 5, 0.72],
      [14.2, 1, 'fork', 6, 0.65],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '机房过热告警：双轨重装推进',
    titleEn: 'Thermal Throttling: Heavy Twin Push',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.45],
      [0.7, 1, 'veteran', 5, 1.45],
      [7.0, 0, 'vip', 1, 1],
      [8.0, 1, 'auditor', 4, 1.45],
      [9.2, 0, 'fork', 6, 0.62],
      [13.6, 1, 'vip', 1, 1],
      [13.8, 0, 'veteran', 4, 1.35],
      [15.4, 1, 'fork', 6, 0.62],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '大厂深夜查账：双线金主混行战',
    titleEn: 'Midnight VIP Audit Rush',
    events: makeSeq([
      [0.3, 0, 'vip', 1, 1],
      [0.8, 1, 'auditor', 5, 1.32],
      [1.4, 0, 'veteran', 5, 1.32],
      [7.2, 1, 'vip', 1, 1],
      [8.4, 0, 'fork', 8, 0.56],
      [9.2, 1, 'fork', 8, 0.56],
      [14.0, 0, 'auditor', 4, 1.3],
      [14.4, 1, 'veteran', 4, 1.3],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: 'GPU 壕沟雪崩：镜像海啸 + 双抗铁壁',
    titleEn: 'GPU Trench Avalanche: Mirror Tsunami',
    events: makeSeq([
      [0.2, 0, 'fork', 9, 0.52],
      [0.6, 1, 'fork', 9, 0.52],
      [5.6, 0, 'vip', 1, 1],
      [6.8, 1, 'veteran', 5, 1.25],
      [7.2, 0, 'auditor', 5, 1.25],
      [13.2, 1, 'vip', 1, 1],
      [14.5, 0, 'veteran', 5, 1.2],
      [14.8, 1, 'auditor', 5, 1.2],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '03:59 删库前夕：三路金主豪赌 + 满编总审',
    titleEn: '03:59 AM: Triple VIP & Full Audit',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 1, 'veteran', 6, 1.18],
      [1.2, 0, 'auditor', 6, 1.18],
      [7.2, 1, 'vip', 1, 1],
      [8.6, 0, 'fork', 9, 0.52],
      [9.0, 1, 'fork', 9, 0.52],
      [13.8, 0, 'vip', 1, 1],
      [15.0, 1, 'auditor', 6, 1.12],
      [15.4, 0, 'veteran', 6, 1.12],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '04:00 终极清算：EU GDPR 巨装 + 南线双抗总攻！',
    titleEn: '04:00 AM FINALE: GDPR Boss & South Pincer!',
    events: makeSeq([
      [0.4, 0, 'gdpr', 1, 1],
      [1.8, 1, 'auditor', 5, 1.4],
      [2.2, 0, 'auditor', 5, 1.45],
      [6.8, 1, 'vip', 1, 1],
      [7.8, 1, 'veteran', 5, 1.3],
      [10.5, 0, 'fork', 9, 0.54],
      [14.0, 0, 'veteran', 4, 1.3],
      [15.8, 1, 'auditor', 5, 1.25],
      [16.4, 0, 'vip', 1, 1],
      [18.2, 1, 'veteran', 5, 1.2],
      [19.0, 0, 'fork', 8, 0.54],
    ]),
  },
];

// Stage 4: Comeback Livestream Studio — Wide twin-arc studio loop wrapping central Spotlight oval (620, 355)!
const STUDIO_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 165 },
    { x: 190, y: 165 },
    { x: 275, y: 345 },
    { x: 190, y: 525 },
    { x: 475, y: 515 },
    { x: 520, y: 355 },
    { x: 585, y: 355 },
  ],
  [
    { x: 1310, y: 535 },
    { x: 1090, y: 535 },
    { x: 1005, y: 365 },
    { x: 1090, y: 175 },
    { x: 810, y: 185 },
    { x: 760, y: 355 },
    { x: 695, y: 355 },
  ],
];

const STUDIO_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(STUDIO_RAW_PATHS[0]),
  buildSmoothPath(STUDIO_RAW_PATHS[1]),
];

const STUDIO_TOWER_PADS: TowerPad[] = [
  { id: 's1', x: 145, y: 275, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 145, 275) },
  { id: 's2', x: 115, y: 420, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 115, 420) },
  { id: 's3', x: 355, y: 220, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 355, 220) },
  { id: 's4', x: 375, y: 420, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 375, 420) },
  { id: 's5', x: 490, y: 215, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 490, 215) },
  { id: 's6', x: 790, y: 490, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 790, 490) },
  { id: 's7', x: 915, y: 280, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 915, 280) },
  { id: 's8', x: 915, y: 470, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 915, 470) },
  { id: 's9', x: 1165, y: 285, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 1165, 285) },
  { id: 's10', x: 1165, y: 420, defaultRally: snapRallyToPaths(STUDIO_SAMPLED_PATHS, 1165, 420) },
];

const STUDIO_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '黄金档开播：吃瓜剪辑师举着手机涌入主舞台',
    titleEn: 'Going Live: Clip Chasers Storm the Set',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.3],
      [4.5, 0, 'troll', 4, 1.1],
      [6.2, 0, 'vip', 1, 1],
      [9.2, 0, 'dev', 4, 1.05],
      [11.8, 0, 'troll', 3, 0.95],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '后台通道失守：两路机位同步开拍',
    titleEn: 'Backstage Breach: Dual-Camera Chaos',
    events: makeSeq([
      [0.3, 0, 'troll', 5, 0.95],
      [1.0, 1, 'dev', 5, 1.0],
      [5.4, 1, 'vip', 1, 1],
      [6.8, 1, 'troll', 4, 0.95],
      [8.4, 0, 'fork', 5, 0.85],
      [12.2, 0, 'vip', 1, 1],
      [13.4, 1, 'dev', 4, 0.9],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '热搜弹幕井喷：打开补光灯赚翻打赏！',
    titleEn: 'Spotlight Rush: Blind Critics & Tip VIPs!',
    events: makeSeq([
      [0.3, 0, 'auditor', 3, 1.9],
      [0.9, 1, 'troll', 6, 0.85],
      [4.8, 0, 'vip', 1, 1],
      [6.4, 1, 'vip', 1, 1],
      [8.0, 1, 'auditor', 2, 1.8],
      [10.2, 0, 'troll', 5, 0.78],
      [13.0, 0, 'fork', 6, 0.72],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '带货中场秀：双抗踢馆团 + 直播间剪辑潮',
    titleEn: 'Merch Intermission: Dual-Resist Hecklers',
    events: makeSeq([
      [0.3, 0, 'auditor', 3, 1.7],
      [0.8, 1, 'veteran', 4, 1.6],
      [5.6, 0, 'vip', 1, 1],
      [6.8, 0, 'troll', 6, 0.75],
      [8.4, 1, 'troll', 5, 0.78],
      [11.8, 1, 'vip', 1, 1],
      [13.4, 0, 'veteran', 3, 1.5],
      [14.2, 1, 'auditor', 3, 1.55],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '赞助商高峰：三条红毯金主轮番入镜！',
    titleEn: 'Prime-Time Sponsors: Triple VIP Parade!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'fork', 7, 0.65],
      [1.2, 1, 'troll', 7, 0.68],
      [5.6, 1, 'vip', 1, 1],
      [7.4, 0, 'auditor', 4, 1.45],
      [8.0, 1, 'veteran', 4, 1.45],
      [12.2, 0, 'vip', 1, 1],
      [13.8, 1, 'fork', 7, 0.62],
      [14.8, 0, 'troll', 6, 0.65],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '律师函空降演播室：集体诉讼律师首秀！',
    titleEn: 'Subpoena On Air: Class-Action Lawyers!',
    events: makeSeq([
      [0.3, 0, 'lawyer', 3, 2.3],
      [0.9, 1, 'auditor', 4, 1.55],
      [5.8, 1, 'vip', 1, 1],
      [7.4, 0, 'troll', 7, 0.68],
      [9.0, 1, 'lawyer', 2, 2.2],
      [13.0, 0, 'vip', 1, 1],
      [14.4, 0, 'veteran', 4, 1.35],
      [15.2, 1, 'troll', 6, 0.68],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '弹幕失控：偷拍快攻 × 律师团奶妈推进',
    titleEn: 'Chat Meltdown: Clip Blitz & Legal Healers',
    events: makeSeq([
      [0.2, 0, 'troll', 8, 0.58],
      [0.6, 1, 'fork', 8, 0.58],
      [3.8, 0, 'drone', 3, 1.2],
      [5.4, 0, 'vip', 1, 1],
      [6.8, 0, 'lawyer', 3, 1.9],
      [7.2, 1, 'lawyer', 3, 1.9],
      [8.0, 0, 'auditor', 4, 1.4],
      [12.6, 1, 'vip', 1, 1],
      [14.2, 1, 'veteran', 5, 1.25],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '剪辑师与律师连环合流，守住中控台！',
    titleEn: 'Clip & Lawsuit Combo: Hold the Stage!',
    events: makeSeq([
      [0.3, 0, 'lawyer', 4, 1.75],
      [0.6, 1, 'auditor', 5, 1.35],
      [1.8, 1, 'troll', 8, 0.6],
      [4.2, 1, 'drone', 3, 1.1],
      [5.8, 0, 'vip', 1, 1],
      [7.4, 0, 'veteran', 5, 1.25],
      [8.2, 1, 'lawyer', 3, 1.7],
      [12.8, 1, 'vip', 1, 1],
      [14.4, 0, 'troll', 9, 0.55],
      [15.2, 1, 'auditor', 4, 1.25],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '压轴连麦前夜：三路金主打榜 + 全员踢馆',
    titleEn: 'Pre-Finale Surge: Triple VIPs & Full Set Siege',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'lawyer', 4, 1.6],
      [1.2, 1, 'lawyer', 4, 1.6],
      [2.2, 0, 'auditor', 5, 1.25],
      [2.4, 1, 'veteran', 5, 1.25],
      [5.0, 0, 'drone', 4, 1.0],
      [6.8, 1, 'vip', 1, 1],
      [8.2, 0, 'troll', 10, 0.52],
      [8.8, 1, 'troll', 10, 0.52],
      [13.6, 0, 'vip', 1, 1],
      [15.0, 0, 'veteran', 5, 1.15],
      [15.4, 1, 'auditor', 5, 1.15],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '第四天决战：顶流打假主播带着百万直播间冲上主台！',
    titleEn: 'DAY 4 BOSS: Live Fact-Checker Crashes the Show!',
    events: makeSeq([
      [0.4, 0, 'streamer', 1, 1],
      [1.8, 0, 'troll', 8, 0.65],
      [2.2, 1, 'lawyer', 4, 1.7],
      [4.5, 1, 'drone', 4, 1.05],
      [6.8, 1, 'vip', 1, 1],
      [8.4, 1, 'auditor', 5, 1.3],
      [10.2, 0, 'lawyer', 3, 1.65],
      [12.4, 0, 'veteran', 5, 1.25],
      [15.4, 0, 'vip', 1, 1],
      [17.2, 1, 'troll', 9, 0.54],
      [18.4, 1, 'veteran', 5, 1.2],
    ]),
  },
];

// Stage 5: Grand Courthouse Hearing — Dramatic twin funnel converging at central Filibuster podium (490, 355), splitting around Scales Fountain (752, 355), rejoining at gate!
const COURT_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: 175, y: -30 },
    { x: 175, y: 185 },
    { x: 435, y: 185 },
    { x: 335, y: 350 },
    { x: 545, y: 350 },
    { x: 655, y: 395 },
    { x: 655, y: 485 },
  ],
  [
    { x: 1125, y: -30 },
    { x: 1125, y: 185 },
    { x: 875, y: 185 },
    { x: 975, y: 350 },
    { x: 765, y: 350 },
    { x: 655, y: 395 },
    { x: 655, y: 485 },
  ],
];

const COURT_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(COURT_RAW_PATHS[0]),
  buildSmoothPath(COURT_RAW_PATHS[1]),
];

const COURT_TOWER_PADS: TowerPad[] = [
  { id: 'c1', x: 92, y: 180, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 92, 180) },
  { id: 'c2', x: 405, y: 112, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 405, 112) },
  { id: 'c3', x: 240, y: 315, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 240, 315) },
  { id: 'c4', x: 475, y: 272, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 475, 272) },
  { id: 'c5', x: 485, y: 455, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 485, 455) },
  { id: 'c6', x: 835, y: 272, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 835, 272) },
  { id: 'c7', x: 825, y: 455, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 825, 455) },
  { id: 'c8', x: 1065, y: 315, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 1065, 315) },
  { id: 'c9', x: 905, y: 112, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 905, 112) },
  { id: 'c10', x: 1202, y: 180, defaultRally: snapRallyToPaths(COURT_SAMPLED_PATHS, 1202, 180) },
];

const COURT_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '听证会开庭：南北双廊记者与剪辑师齐发！',
    titleEn: 'Court in Session: Dual-Corridor Opening!',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.2],
      [0.8, 1, 'troll', 4, 1.1],
      [5.4, 0, 'vip', 1, 1],
      [7.4, 0, 'troll', 4, 1.0],
      [8.2, 1, 'dev', 5, 1.0],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '传票步廊加压：律师带着文件箱踏上广场',
    titleEn: 'Subpoena March: Lawyers Hit the Plaza',
    events: makeSeq([
      [0.3, 0, 'fork', 5, 0.88],
      [0.7, 1, 'lawyer', 2, 2.3],
      [4.8, 1, 'vip', 1, 1],
      [6.4, 0, 'troll', 6, 0.82],
      [8.6, 1, 'fork', 5, 0.85],
      [11.8, 0, 'vip', 1, 1],
      [13.0, 0, 'lawyer', 2, 2.2],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '中庭大合流：砸下法务拖延术卡住全场！',
    titleEn: 'Center Choke: Unleash the Fine Print Pile!',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.7],
      [0.8, 1, 'lawyer', 3, 2.0],
      [5.2, 0, 'vip', 1, 1],
      [6.6, 1, 'troll', 7, 0.72],
      [8.4, 0, 'veteran', 3, 1.6],
      [11.6, 1, 'vip', 1, 1],
      [13.2, 1, 'auditor', 3, 1.6],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '证据质询轮：重甲审计 × 诉讼律师双路互保',
    titleEn: 'Cross-Examination: Auditors & Legal Healers',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.55],
      [0.6, 1, 'veteran', 4, 1.55],
      [1.8, 0, 'lawyer', 3, 1.9],
      [6.0, 1, 'vip', 1, 1],
      [7.6, 1, 'lawyer', 3, 1.9],
      [8.8, 0, 'troll', 7, 0.68],
      [12.4, 0, 'vip', 1, 1],
      [14.0, 1, 'fork', 8, 0.62],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '金主豪车入庭：三条红毯通道同时告急！',
    titleEn: 'Courthouse Limos: Triple VIP Escort!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'troll', 8, 0.62],
      [1.0, 1, 'fork', 8, 0.62],
      [5.4, 1, 'vip', 1, 1],
      [6.8, 0, 'lawyer', 3, 1.75],
      [7.2, 1, 'auditor', 5, 1.4],
      [11.8, 0, 'vip', 1, 1],
      [13.2, 0, 'veteran', 5, 1.3],
      [14.2, 1, 'lawyer', 3, 1.75],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '媒体围堵升级：双路高速冲锋 + 铁壁合围',
    titleEn: 'Press Stampede: Speed Blitz & Heavy Escort',
    events: makeSeq([
      [0.2, 0, 'fork', 9, 0.56],
      [0.6, 1, 'troll', 9, 0.56],
      [3.8, 0, 'drone', 3, 1.15],
      [4.6, 1, 'stealth', 2, 1.8],
      [5.6, 0, 'vip', 1, 1],
      [6.8, 0, 'auditor', 5, 1.35],
      [7.2, 1, 'veteran', 5, 1.35],
      [8.4, 0, 'lawyer', 3, 1.7],
      [9.8, 0, 'tanker', 1, 1],
      [12.8, 1, 'vip', 1, 1],
      [14.2, 1, 'lawyer', 4, 1.65],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '全庭合议攻势：物魔双抗 × 集体诉讼满编队',
    titleEn: 'Full Panel Assault: Dual-Armor & Lawyers',
    events: makeSeq([
      [0.3, 0, 'lawyer', 4, 1.65],
      [0.5, 1, 'lawyer', 4, 1.65],
      [1.4, 0, 'auditor', 5, 1.3],
      [1.6, 1, 'veteran', 5, 1.3],
      [3.0, 0, 'stealth', 3, 1.5],
      [4.4, 1, 'drone', 3, 1.1],
      [6.6, 0, 'vip', 1, 1],
      [8.2, 0, 'troll', 9, 0.54],
      [8.8, 1, 'fork', 9, 0.54],
      [10.6, 1, 'tanker', 1, 1],
      [13.4, 1, 'vip', 1, 1],
      [14.8, 0, 'veteran', 5, 1.2],
      [15.2, 1, 'auditor', 5, 1.2],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '终审前夜：全员冲上中庭，守住最后防线！',
    titleEn: 'Before the Verdict: All-Out Center Siege!',
    events: makeSeq([
      [0.2, 0, 'troll', 10, 0.52],
      [0.6, 1, 'troll', 10, 0.52],
      [2.6, 1, 'stealth', 3, 1.4],
      [3.6, 0, 'drone', 4, 0.95],
      [5.2, 0, 'vip', 1, 1],
      [6.4, 0, 'lawyer', 4, 1.55],
      [6.8, 1, 'lawyer', 4, 1.55],
      [7.6, 0, 'auditor', 6, 1.2],
      [8.0, 1, 'veteran', 6, 1.2],
      [9.8, 0, 'tanker', 1, 1],
      [11.6, 1, 'tanker', 1, 1],
      [13.2, 1, 'vip', 1, 1],
      [14.6, 0, 'veteran', 5, 1.15],
      [15.0, 1, 'auditor', 5, 1.15],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '最后陈述：三路豪赌金主 + 满编诉讼大军',
    titleEn: 'Closing Arguments: Triple VIPs & Full Docket',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'auditor', 6, 1.15],
      [1.2, 1, 'veteran', 6, 1.15],
      [2.2, 0, 'lawyer', 4, 1.5],
      [2.6, 1, 'lawyer', 4, 1.5],
      [3.6, 0, 'stealth', 4, 1.25],
      [4.8, 1, 'drone', 4, 0.95],
      [6.8, 1, 'vip', 1, 1],
      [8.2, 0, 'fork', 10, 0.48],
      [8.6, 1, 'troll', 10, 0.5],
      [10.4, 0, 'tanker', 1, 1],
      [11.8, 1, 'tanker', 1, 1],
      [13.6, 0, 'vip', 1, 1],
      [15.0, 0, 'lawyer', 4, 1.45],
      [15.4, 1, 'auditor', 6, 1.1],
      [15.8, 0, 'veteran', 6, 1.1],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '大结局决战：铁面大法官高举法槌降临中庭！',
    titleEn: 'GRAND FINALE BOSS: The Iron Judge Enters Court!',
    events: makeSeq([
      [0.4, 0, 'judge', 1, 1],
      [1.8, 0, 'lawyer', 4, 1.6],
      [2.2, 1, 'lawyer', 4, 1.6],
      [3.2, 0, 'auditor', 5, 1.3],
      [3.6, 1, 'veteran', 5, 1.3],
      [5.2, 0, 'drone', 5, 0.9],
      [6.0, 1, 'stealth', 4, 1.3],
      [7.4, 1, 'vip', 1, 1],
      [9.4, 0, 'troll', 10, 0.52],
      [10.2, 1, 'fork', 10, 0.5],
      [12.0, 0, 'tanker', 2, 2.8],
      [14.2, 0, 'auditor', 5, 1.2],
      [15.4, 0, 'vip', 1, 1],
      [17.0, 1, 'lawyer', 4, 1.5],
      [17.8, 1, 'veteran', 6, 1.15],
    ]),
  },
];

// Stage 6: Sunset IPO Superyacht — Twin gangways converge at VIP Helipad Champagne Cannon (550, 355), split across aft decks, and rejoin at Yacht Suite!
const YACHT_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 520 },
    { x: 195, y: 520 },
    { x: 185, y: 170 },
    { x: 755, y: 170 },
    { x: 755, y: 375 },
    { x: 960, y: 375 },
    { x: 970, y: 225 },
    { x: 1105, y: 225 },
  ],
  [
    { x: 685, y: 750 },
    { x: 685, y: 530 },
    { x: 925, y: 530 },
    { x: 960, y: 375 },
    { x: 970, y: 225 },
    { x: 1105, y: 225 },
  ],
];

const YACHT_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(YACHT_RAW_PATHS[0]),
  buildSmoothPath(YACHT_RAW_PATHS[1]),
];

const YACHT_TOWER_PADS: TowerPad[] = [
  { id: 'y1', x: 102, y: 340, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 102, 340) },
  { id: 'y2', x: 315, y: 275, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 315, 275) },
  { id: 'y3', x: 315, y: 445, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 315, 445) },
  { id: 'y4', x: 510, y: 248, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 510, 248) },
  { id: 'y5', x: 645, y: 275, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 645, 275) },
  { id: 'y6', x: 545, y: 520, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 545, 520) },
  { id: 'y7', x: 860, y: 255, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 860, 255) },
  { id: 'y8', x: 835, y: 450, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 835, 450) },
  { id: 'y9', x: 1055, y: 375, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 1055, 375) },
  { id: 'y10', x: 365, y: 580, defaultRally: snapRallyToPaths(YACHT_SAMPLED_PATHS, 365, 580) },
];

const YACHT_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '双梯登船：剪辑师与踢馆团溜进夕阳甲板',
    titleEn: 'Gangway Crashers: Dual-Deck Boarding!',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.15],
      [0.8, 1, 'troll', 4, 1.05],
      [5.2, 0, 'vip', 1, 1],
      [6.8, 1, 'fork', 4, 0.92],
      [8.0, 0, 'troll', 4, 0.95],
      [10.2, 1, 'dev', 4, 0.95],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '头等舱查账：律师团混进登船红毯',
    titleEn: 'First-Class Audit: Lawyers on Deck',
    events: makeSeq([
      [0.3, 0, 'fork', 5, 0.85],
      [0.7, 1, 'lawyer', 2, 2.2],
      [4.6, 1, 'vip', 1, 1],
      [6.2, 0, 'troll', 6, 0.8],
      [8.4, 1, 'fork', 5, 0.82],
      [11.4, 0, 'vip', 1, 1],
      [12.6, 0, 'lawyer', 2, 2.1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '停机坪大合流：轰开香槟炮冲退踢馆团！',
    titleEn: 'Helipad Choke: Pop the Champagne Cannon!',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.65],
      [0.8, 1, 'lawyer', 3, 1.9],
      [4.8, 0, 'vip', 1, 1],
      [6.2, 1, 'troll', 7, 0.7],
      [8.2, 0, 'veteran', 4, 1.55],
      [11.4, 1, 'vip', 1, 1],
      [12.8, 1, 'auditor', 3, 1.55],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '海面突发热搜：双抗查账团 + 诉讼奶妈夹击',
    titleEn: 'Mid-Sea Breaking News: Armored Legal Pincer',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.5],
      [0.6, 1, 'veteran', 4, 1.5],
      [1.8, 0, 'lawyer', 3, 1.8],
      [5.8, 1, 'vip', 1, 1],
      [7.4, 1, 'lawyer', 3, 1.8],
      [8.6, 0, 'troll', 8, 0.65],
      [12.2, 0, 'vip', 1, 1],
      [13.6, 1, 'fork', 8, 0.6],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '夕阳香槟大游行：三条红毯金主轮番举杯！',
    titleEn: 'Sunset VIP Parade: Triple Champagne Toast!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'troll', 8, 0.6],
      [1.0, 1, 'fork', 8, 0.6],
      [3.6, 0, 'drone', 3, 1.1],
      [4.2, 1, 'stealth', 2, 1.7],
      [5.2, 1, 'vip', 1, 1],
      [6.6, 0, 'lawyer', 3, 1.7],
      [7.0, 1, 'auditor', 5, 1.35],
      [9.2, 0, 'tanker', 1, 1],
      [11.6, 0, 'vip', 1, 1],
      [13.0, 0, 'veteran', 5, 1.28],
      [13.8, 1, 'lawyer', 3, 1.7],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '全甲板抢滩：双路高速冲锋 + 重甲硬顶',
    titleEn: 'Deck Blitz: Twin Speed Rush & Heavy Escort',
    events: makeSeq([
      [0.2, 0, 'fork', 10, 0.54],
      [0.6, 1, 'troll', 9, 0.56],
      [3.2, 0, 'stealth', 3, 1.5],
      [4.0, 1, 'drone', 3, 1.05],
      [5.4, 0, 'vip', 1, 1],
      [6.6, 0, 'auditor', 5, 1.3],
      [7.0, 1, 'veteran', 5, 1.3],
      [8.2, 0, 'lawyer', 4, 1.65],
      [9.8, 1, 'tanker', 1, 1],
      [12.6, 1, 'vip', 1, 1],
      [14.0, 1, 'lawyer', 4, 1.6],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '资本热搜炸裂：物魔铁壁 × 满编律师团',
    titleEn: 'Market Frenzy: Dual-Resist Wall & Legal Squad',
    events: makeSeq([
      [0.3, 0, 'lawyer', 4, 1.6],
      [0.5, 1, 'lawyer', 4, 1.6],
      [1.4, 0, 'auditor', 5, 1.25],
      [1.6, 1, 'veteran', 5, 1.25],
      [3.2, 1, 'stealth', 3, 1.4],
      [4.2, 0, 'drone', 4, 0.95],
      [6.4, 0, 'vip', 1, 1],
      [8.0, 0, 'troll', 10, 0.52],
      [8.6, 1, 'fork', 10, 0.52],
      [10.4, 0, 'tanker', 1, 1],
      [11.6, 1, 'tanker', 1, 1],
      [13.2, 1, 'vip', 1, 1],
      [14.6, 0, 'veteran', 5, 1.18],
      [15.0, 1, 'auditor', 5, 1.18],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '做空先锋队登船：守住中央停机坪！',
    titleEn: 'Short-Seller Vanguard: Hold the Helipad!',
    events: makeSeq([
      [0.2, 0, 'troll', 10, 0.5],
      [0.6, 1, 'troll', 10, 0.5],
      [2.8, 0, 'stealth', 4, 1.3],
      [3.8, 1, 'drone', 4, 0.92],
      [5.0, 0, 'vip', 1, 1],
      [6.2, 0, 'lawyer', 4, 1.5],
      [6.6, 1, 'lawyer', 4, 1.5],
      [7.4, 0, 'auditor', 6, 1.18],
      [7.8, 1, 'veteran', 6, 1.18],
      [9.6, 0, 'tanker', 1, 1],
      [10.8, 1, 'tanker', 1, 1],
      [13.0, 1, 'vip', 1, 1],
      [14.4, 0, 'veteran', 5, 1.12],
      [14.8, 1, 'auditor', 5, 1.12],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '敲钟前最后一分钟：三路豪赌金主 + 全面总攻',
    titleEn: 'Final Bell Countdown: Triple VIPs & Full Siege',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'auditor', 6, 1.12],
      [1.2, 1, 'veteran', 6, 1.12],
      [2.2, 0, 'lawyer', 4, 1.45],
      [2.6, 1, 'lawyer', 4, 1.45],
      [3.4, 1, 'stealth', 4, 1.2],
      [4.6, 0, 'drone', 3, 0.9],
      [5.0, 1, 'drone', 2, 0.95],
      [6.6, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 11, 0.46],
      [8.4, 1, 'troll', 11, 0.48],
      [10.2, 0, 'tanker', 2, 2.5],
      [11.6, 1, 'tanker', 1, 1],
      [13.4, 0, 'vip', 1, 1],
      [14.8, 0, 'lawyer', 4, 1.4],
      [15.2, 1, 'auditor', 6, 1.08],
      [15.6, 0, 'veteran', 6, 1.08],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '六日终极决战：华尔街做空鲨杀上甲板！',
    titleEn: 'SERIES FINALE BOSS: Short-Seller Shark Boards!',
    events: makeSeq([
      [0.4, 0, 'shark', 1, 1],
      [1.8, 0, 'lawyer', 4, 1.55],
      [2.2, 1, 'lawyer', 4, 1.55],
      [3.2, 0, 'auditor', 5, 1.25],
      [3.6, 1, 'veteran', 5, 1.25],
      [5.0, 0, 'drone', 3, 0.9],
      [5.4, 1, 'drone', 2, 0.95],
      [6.2, 0, 'stealth', 4, 1.25],
      [7.2, 1, 'vip', 1, 1],
      [9.2, 0, 'troll', 10, 0.5],
      [10.0, 1, 'fork', 10, 0.48],
      [12.2, 0, 'tanker', 1, 1],
      [13.2, 1, 'tanker', 1, 1],
      [14.0, 0, 'auditor', 5, 1.18],
      [15.2, 0, 'vip', 1, 1],
      [16.8, 1, 'lawyer', 4, 1.45],
      [17.6, 1, 'veteran', 6, 1.12],
    ]),
  },
];

// Stage 7: Midnight Rocket Launchpad — Twin crawlerways converge at center Thruster Blast Pit (575, 355), split across fuel conduits, and rejoin at Rocket Gantry!
const MOON_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 165 },
    { x: 270, y: 165 },
    { x: 430, y: 240 },
    { x: 640, y: 195 },
    { x: 875, y: 235 },
    { x: 1035, y: 272 },
    { x: 1115, y: 336 },
  ],
  [
    { x: -30, y: 540 },
    { x: 270, y: 540 },
    { x: 430, y: 465 },
    { x: 640, y: 510 },
    { x: 875, y: 470 },
    { x: 1035, y: 432 },
    { x: 1115, y: 364 },
  ],
];

const MOON_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(MOON_RAW_PATHS[0]),
  buildSmoothPath(MOON_RAW_PATHS[1]),
];

const MOON_TOWER_PADS: TowerPad[] = [
  { id: 'm1', x: 165, y: 250, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 165, 250) },
  { id: 'm2', x: 165, y: 455, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 165, 455) },
  { id: 'm3', x: 430, y: 138, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 430, 138) },
  { id: 'm4', x: 430, y: 352, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 430, 352) },
  { id: 'm5', x: 430, y: 566, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 430, 566) },
  { id: 'm6', x: 640, y: 112, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 640, 112) },
  { id: 'm7', x: 640, y: 592, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 640, 592) },
  { id: 'm8', x: 875, y: 138, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 875, 138) },
  { id: 'm9', x: 875, y: 352, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 875, 352) },
  { id: 'm10', x: 875, y: 568, defaultRally: snapRallyToPaths(MOON_SAMPLED_PATHS, 875, 568) },
];

const MOON_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '午夜试车：南北发射道双路齐发！',
    titleEn: 'Midnight Pad Check: Twin-Lane Opening!',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.15],
      [0.8, 1, 'troll', 4, 1.05],
      [5.0, 0, 'vip', 1, 1],
      [6.6, 1, 'fork', 5, 0.9],
      [8.0, 0, 'troll', 4, 0.95],
      [10.2, 1, 'dev', 4, 0.95],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '空中狗仔首秀：偷拍无人机掠过禁飞区！',
    titleEn: 'Airspace Breach: Paparazzi Drones Inbound!',
    events: makeSeq([
      [0.4, 0, 'drone', 4, 1.15],
      [1.0, 1, 'dev', 5, 0.95],
      [4.6, 1, 'vip', 1, 1],
      [5.8, 1, 'drone', 3, 1.15],
      [7.2, 0, 'troll', 6, 0.82],
      [9.4, 1, 'lawyer', 2, 2.1],
      [12.0, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '发射坑试车点火：空地一体全烤熟！',
    titleEn: 'Thruster Test Fire: Roast Ground & Air!',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.6],
      [0.8, 1, 'lawyer', 3, 1.9],
      [2.8, 0, 'drone', 4, 0.95],
      [5.2, 0, 'vip', 1, 1],
      [6.6, 1, 'drone', 4, 0.95],
      [8.2, 0, 'veteran', 4, 1.5],
      [11.4, 1, 'vip', 1, 1],
      [12.8, 1, 'auditor', 3, 1.5],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '航拍加压：双抗查账团 × 无人机编队',
    titleEn: 'Orbital Recon: Dual-Armor & Drone Wing',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.48],
      [0.6, 1, 'veteran', 4, 1.48],
      [1.8, 0, 'lawyer', 3, 1.75],
      [3.6, 0, 'drone', 5, 0.88],
      [4.6, 1, 'stealth', 2, 1.7],
      [5.8, 1, 'vip', 1, 1],
      [7.2, 1, 'lawyer', 3, 1.75],
      [8.4, 1, 'drone', 4, 0.9],
      [10.2, 0, 'tanker', 1, 1],
      [12.0, 0, 'vip', 1, 1],
      [13.4, 0, 'troll', 8, 0.62],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '玻璃观礼厅：三路金主围观火箭礼花！',
    titleEn: 'Glass Lounge Parade: Triple VIP Fireworks!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'drone', 5, 0.82],
      [1.0, 1, 'troll', 8, 0.6],
      [3.4, 0, 'stealth', 3, 1.5],
      [5.2, 1, 'vip', 1, 1],
      [6.6, 0, 'lawyer', 3, 1.65],
      [7.0, 1, 'auditor', 5, 1.32],
      [9.4, 1, 'drone', 5, 0.82],
      [9.8, 1, 'tanker', 1, 1],
      [11.6, 0, 'vip', 1, 1],
      [13.0, 0, 'veteran', 5, 1.25],
      [13.8, 1, 'lawyer', 3, 1.65],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '全空域饱和偷拍：双线高速陆空夹击',
    titleEn: 'Airspace Saturation: Twin Air-Ground Blitz',
    events: makeSeq([
      [0.2, 0, 'drone', 6, 0.72],
      [0.6, 1, 'drone', 6, 0.72],
      [1.2, 0, 'fork', 9, 0.54],
      [1.6, 1, 'troll', 9, 0.54],
      [3.6, 1, 'stealth', 3, 1.4],
      [5.6, 0, 'vip', 1, 1],
      [6.8, 0, 'auditor', 5, 1.28],
      [7.2, 1, 'veteran', 5, 1.28],
      [8.4, 0, 'lawyer', 4, 1.6],
      [10.2, 0, 'tanker', 1, 1],
      [12.6, 1, 'vip', 1, 1],
      [14.0, 1, 'lawyer', 4, 1.55],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '燃料加注倒计时：律师铁壁 × 高空侦察潮',
    titleEn: 'Fueling Countdown: Legal Wall & Drone Swarm',
    events: makeSeq([
      [0.3, 0, 'lawyer', 4, 1.55],
      [0.5, 1, 'lawyer', 4, 1.55],
      [1.4, 0, 'auditor', 5, 1.22],
      [1.6, 1, 'veteran', 5, 1.22],
      [3.0, 0, 'stealth', 4, 1.3],
      [3.8, 0, 'drone', 6, 0.72],
      [6.4, 0, 'vip', 1, 1],
      [8.0, 1, 'drone', 6, 0.72],
      [8.8, 0, 'troll', 10, 0.52],
      [10.6, 0, 'tanker', 1, 1],
      [11.4, 1, 'tanker', 1, 1],
      [13.2, 1, 'vip', 1, 1],
      [14.6, 0, 'veteran', 5, 1.15],
      [15.0, 1, 'auditor', 5, 1.15],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '禁飞令前奏：全频段狗仔机群逼近发射塔！',
    titleEn: 'No-Fly Warning: Full Drone Wing Closes In!',
    events: makeSeq([
      [0.2, 0, 'troll', 10, 0.5],
      [0.6, 1, 'troll', 10, 0.5],
      [2.6, 0, 'drone', 7, 0.68],
      [3.0, 1, 'drone', 7, 0.68],
      [3.8, 1, 'stealth', 4, 1.25],
      [5.2, 0, 'vip', 1, 1],
      [6.4, 0, 'lawyer', 4, 1.48],
      [6.8, 1, 'lawyer', 4, 1.48],
      [7.6, 0, 'auditor', 6, 1.15],
      [8.0, 1, 'veteran', 6, 1.15],
      [10.0, 0, 'tanker', 1, 1],
      [11.2, 1, 'tanker', 1, 1],
      [13.0, 1, 'vip', 1, 1],
      [14.6, 0, 'veteran', 5, 1.1],
      [15.0, 1, 'auditor', 5, 1.1],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '点火前 60 秒：三路豪赌金主 + 陆空满编总攻',
    titleEn: 'T-Minus 60s: Triple VIPs & Air-Ground Siege',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'auditor', 6, 1.1],
      [1.2, 1, 'veteran', 6, 1.1],
      [2.2, 0, 'lawyer', 4, 1.42],
      [2.6, 1, 'lawyer', 4, 1.42],
      [3.4, 0, 'stealth', 4, 1.2],
      [4.2, 0, 'drone', 7, 0.65],
      [4.6, 1, 'drone', 7, 0.65],
      [6.8, 1, 'vip', 1, 1],
      [8.2, 0, 'fork', 11, 0.46],
      [8.6, 1, 'troll', 11, 0.48],
      [10.6, 0, 'tanker', 2, 2.4],
      [11.8, 1, 'tanker', 1, 1],
      [13.4, 0, 'vip', 1, 1],
      [14.8, 0, 'lawyer', 4, 1.38],
      [15.2, 1, 'auditor', 6, 1.06],
      [15.6, 0, 'veteran', 6, 1.06],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '七日星际决战：银河反垄断总长降临发射台！',
    titleEn: 'SAGA FINALE BOSS: Orbital Regulator Descends!',
    events: makeSeq([
      [0.4, 0, 'orbital', 1, 1],
      [1.6, 0, 'drone', 6, 0.72],
      [2.0, 1, 'drone', 6, 0.72],
      [2.6, 0, 'lawyer', 4, 1.5],
      [3.0, 1, 'lawyer', 4, 1.5],
      [4.0, 0, 'auditor', 5, 1.2],
      [4.4, 1, 'veteran', 5, 1.2],
      [5.8, 1, 'stealth', 5, 1.15],
      [7.4, 1, 'vip', 1, 1],
      [9.4, 0, 'troll', 10, 0.5],
      [10.2, 1, 'drone', 6, 0.7],
      [12.0, 0, 'tanker', 1, 1],
      [12.8, 1, 'tanker', 1, 1],
      [14.0, 0, 'auditor', 5, 1.15],
      [15.2, 0, 'vip', 1, 1],
      [16.8, 1, 'lawyer', 4, 1.4],
      [17.6, 1, 'veteran', 6, 1.1],
    ]),
  },
];

// Stage 8: Metaverse Sanctuary — Dual cyber-portals converge at the central Server Kill-Switch Nexus (570, 355), split across VR ring loops, and rejoin at the Virtual HQ!
const META_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 150 },
    { x: 345, y: 150 },
    { x: 345, y: 345 },
    { x: 565, y: 345 },
    { x: 565, y: 155 },
    { x: 945, y: 155 },
    { x: 945, y: 480 },
    { x: 1108, y: 480 },
  ],
  [
    { x: -30, y: 535 },
    { x: 760, y: 535 },
    { x: 760, y: 345 },
    { x: 945, y: 345 },
    { x: 945, y: 480 },
    { x: 1108, y: 480 },
  ],
];

const META_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSharpPath(META_RAW_PATHS[0], 24),
  buildSharpPath(META_RAW_PATHS[1], 24),
];

const META_TOWER_PADS: TowerPad[] = [
  { id: 'x1', x: 225, y: 250, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 225, 250) },
  { id: 'x2', x: 265, y: 445, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 265, 445) },
  { id: 'x3', x: 455, y: 248, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 455, 248) },
  { id: 'x4', x: 455, y: 445, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 455, 445) },
  { id: 'x5', x: 665, y: 245, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 665, 245) },
  { id: 'x6', x: 665, y: 445, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 665, 445) },
  { id: 'x7', x: 848, y: 250, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 848, 250) },
  { id: 'x8', x: 848, y: 445, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 848, 445) },
  { id: 'x9', x: 1045, y: 285, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 1045, 285) },
  { id: 'x10', x: 1045, y: 575, defaultRally: snapRallyToPaths(META_SAMPLED_PATHS, 1045, 575) },
];

const META_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '元宇宙上线：南北算力门双路齐涌！',
    titleEn: 'Matrix Live: Dual-Portal Opening!',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.1],
      [0.8, 1, 'troll', 4, 1.0],
      [4.8, 0, 'vip', 1, 1],
      [6.4, 1, 'fork', 5, 0.88],
      [7.8, 0, 'troll', 5, 0.9],
      [10.0, 1, 'dev', 4, 0.9],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '全息航拍巡检：偷拍无人机穿透虚拟屏障！',
    titleEn: 'VR Airspace Breach: Drone Sweep!',
    events: makeSeq([
      [0.4, 0, 'drone', 4, 1.05],
      [0.9, 1, 'troll', 5, 0.92],
      [4.5, 1, 'vip', 1, 1],
      [5.8, 1, 'drone', 4, 1.05],
      [7.2, 0, 'fork', 6, 0.78],
      [9.4, 0, 'lawyer', 2, 2.0],
      [11.8, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '中枢节点过载：拉下拔网线开关全场回档！',
    titleEn: 'Nexus Surge: Pull the Server Kill-Switch!',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.55],
      [0.7, 1, 'lawyer', 3, 1.85],
      [2.6, 0, 'drone', 4, 0.92],
      [3.8, 1, 'stealth', 2, 1.7],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'drone', 4, 0.92],
      [8.0, 0, 'veteran', 4, 1.45],
      [9.6, 0, 'tanker', 1, 1],
      [11.2, 1, 'vip', 1, 1],
      [12.6, 1, 'auditor', 4, 1.45],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '虚拟法务审查：双抗查账团 × 空中无人机编队',
    titleEn: 'Matrix Audit: Dual-Resist & Drone Wing',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.45],
      [0.6, 1, 'veteran', 4, 1.45],
      [1.8, 0, 'lawyer', 3, 1.7],
      [3.4, 0, 'drone', 5, 0.85],
      [4.2, 0, 'stealth', 3, 1.5],
      [5.6, 1, 'vip', 1, 1],
      [7.0, 1, 'lawyer', 3, 1.7],
      [8.2, 1, 'drone', 5, 0.85],
      [10.0, 1, 'tanker', 1, 1],
      [11.8, 0, 'vip', 1, 1],
      [13.2, 0, 'troll', 9, 0.58],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: 'VR 游艇首映礼：三路戴头显金主排队打赏！',
    titleEn: 'VR Yacht Premiere: Triple VIP Airdrop!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'drone', 5, 0.78],
      [1.0, 1, 'troll', 9, 0.58],
      [3.2, 1, 'stealth', 3, 1.4],
      [5.0, 1, 'vip', 1, 1],
      [6.4, 0, 'lawyer', 3, 1.6],
      [6.8, 1, 'auditor', 5, 1.3],
      [9.2, 1, 'drone', 5, 0.78],
      [9.8, 0, 'tanker', 1, 1],
      [11.4, 0, 'vip', 1, 1],
      [12.8, 0, 'veteran', 5, 1.22],
      [13.6, 1, 'lawyer', 3, 1.6],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '数据洪流冲击：陆空双线高速饱和推进',
    titleEn: 'Data Flood: Twin Air-Ground Saturation',
    events: makeSeq([
      [0.2, 0, 'drone', 6, 0.7],
      [0.6, 1, 'drone', 6, 0.7],
      [1.2, 0, 'fork', 10, 0.52],
      [1.6, 1, 'troll', 10, 0.52],
      [3.4, 0, 'stealth', 4, 1.3],
      [5.4, 0, 'vip', 1, 1],
      [6.6, 0, 'auditor', 5, 1.25],
      [7.0, 1, 'veteran', 5, 1.25],
      [8.2, 0, 'lawyer', 4, 1.55],
      [10.0, 1, 'tanker', 1, 1],
      [10.8, 0, 'tanker', 1, 1],
      [12.4, 1, 'vip', 1, 1],
      [13.8, 1, 'lawyer', 4, 1.5],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '算力节点攻防：满编律师团 × 重装镜像墙',
    titleEn: 'Node Siege: Full Legal Squad & Heavy Wall',
    events: makeSeq([
      [0.3, 0, 'lawyer', 4, 1.5],
      [0.5, 1, 'lawyer', 4, 1.5],
      [1.4, 0, 'auditor', 6, 1.18],
      [1.6, 1, 'veteran', 6, 1.18],
      [2.8, 1, 'stealth', 4, 1.25],
      [3.6, 0, 'drone', 6, 0.68],
      [6.2, 0, 'vip', 1, 1],
      [7.8, 1, 'drone', 6, 0.68],
      [8.6, 0, 'troll', 10, 0.5],
      [10.4, 0, 'tanker', 1, 1],
      [11.2, 1, 'tanker', 1, 1],
      [13.0, 1, 'vip', 1, 1],
      [14.4, 0, 'veteran', 5, 1.12],
      [14.8, 1, 'auditor', 5, 1.12],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '黑盒预警：全网算力封锁线正在合拢！',
    titleEn: 'Matrix Alert: The Algorithm Scans the Grid!',
    events: makeSeq([
      [0.2, 0, 'troll', 11, 0.48],
      [0.6, 1, 'troll', 11, 0.48],
      [2.4, 0, 'drone', 7, 0.65],
      [2.8, 1, 'drone', 7, 0.65],
      [3.6, 0, 'stealth', 4, 1.2],
      [5.0, 0, 'vip', 1, 1],
      [6.2, 0, 'lawyer', 4, 1.42],
      [6.6, 1, 'lawyer', 4, 1.42],
      [7.4, 0, 'auditor', 6, 1.12],
      [7.8, 1, 'veteran', 6, 1.12],
      [10.0, 0, 'tanker', 2, 2.4],
      [11.2, 1, 'tanker', 1, 1],
      [12.8, 1, 'vip', 1, 1],
      [14.4, 0, 'veteran', 6, 1.06],
      [14.8, 1, 'auditor', 6, 1.06],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '全网终审前夜：三路金主豪赌 + 满编大军压境',
    titleEn: 'Final Sync: Triple VIPs & Full Matrix Siege',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'auditor', 6, 1.08],
      [1.2, 1, 'veteran', 6, 1.08],
      [2.2, 0, 'lawyer', 4, 1.38],
      [2.6, 1, 'lawyer', 4, 1.38],
      [3.2, 1, 'stealth', 5, 1.15],
      [4.0, 0, 'drone', 7, 0.62],
      [4.4, 1, 'drone', 7, 0.62],
      [6.6, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 12, 0.44],
      [8.4, 1, 'troll', 12, 0.46],
      [10.4, 0, 'tanker', 2, 2.2],
      [11.4, 1, 'tanker', 2, 2.2],
      [13.2, 0, 'vip', 1, 1],
      [14.6, 0, 'lawyer', 5, 1.32],
      [15.0, 1, 'auditor', 6, 1.04],
      [15.4, 0, 'veteran', 6, 1.04],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '八日大结局：终极算法黑盒降临元宇宙！',
    titleEn: 'GRAND FINALE BOSS: The Algorithm Enters!',
    events: makeSeq([
      [0.4, 0, 'algo', 1, 1],
      [1.5, 0, 'drone', 6, 0.7],
      [1.9, 1, 'drone', 6, 0.7],
      [2.5, 0, 'lawyer', 4, 1.45],
      [2.9, 1, 'lawyer', 4, 1.45],
      [3.8, 0, 'auditor', 6, 1.15],
      [4.2, 1, 'veteran', 6, 1.15],
      [5.6, 0, 'stealth', 5, 1.15],
      [7.2, 1, 'vip', 1, 1],
      [9.2, 0, 'troll', 10, 0.48],
      [10.0, 1, 'drone', 6, 0.66],
      [11.8, 0, 'tanker', 2, 2.2],
      [12.6, 1, 'tanker', 1, 1],
      [13.8, 0, 'auditor', 5, 1.12],
      [15.0, 0, 'vip', 1, 1],
      [16.6, 1, 'lawyer', 4, 1.38],
      [17.4, 1, 'veteran', 6, 1.08],
    ]),
  },
];

// Stage 9: Vegas IPO Casino — Double-Diamond Roulette Crossing converging at central 7-7-7 Slot Machine (565, 355)!
const CASINO_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 165 },
    { x: 255, y: 165 },
    { x: 495, y: 128 },
    { x: 755, y: 155 },
    { x: 915, y: 285 },
    { x: 960, y: 445 },
    { x: 1045, y: 515 },
    { x: 1105, y: 515 },
  ],
  [
    { x: -30, y: 545 },
    { x: 195, y: 545 },
    { x: 305, y: 375 },
    { x: 465, y: 262 },
    { x: 695, y: 265 },
    { x: 795, y: 395 },
    { x: 755, y: 508 },
    { x: 895, y: 532 },
    { x: 1105, y: 515 },
  ],
];

const CASINO_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(CASINO_RAW_PATHS[0]),
  buildSmoothPath(CASINO_RAW_PATHS[1]),
];

const CASINO_TOWER_PADS: TowerPad[] = [
  { id: 'v1', x: 145, y: 280, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 145, 280) },
  { id: 'v2', x: 145, y: 445, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 145, 445) },
  { id: 'v3', x: 355, y: 235, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 355, 235) },
  { id: 'v4', x: 420, y: 420, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 420, 420) },
  { id: 'v5', x: 575, y: 198, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 575, 198) },
  { id: 'v6', x: 575, y: 575, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 575, 575) },
  { id: 'v7', x: 745, y: 218, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 745, 218) },
  { id: 'v8', x: 865, y: 365, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 865, 365) },
  { id: 'v9', x: 865, y: 595, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 865, 595) },
  { id: 'v10', x: 1055, y: 345, defaultRally: snapRallyToPaths(CASINO_SAMPLED_PATHS, 1055, 345) },
];

const CASINO_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '赌城敲钟开盘：南北筹码厅双路入场！',
    titleEn: 'Vegas Floor Opens: Dual-Hall Surge!',
    events: makeSeq([
      [0.3, 0, 'dev', 4, 1.05],
      [0.8, 1, 'troll', 5, 0.96],
      [3.6, 0, 'stealth', 2, 1.7],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'fork', 6, 0.85],
      [8.2, 0, 'troll', 5, 0.88],
      [10.2, 1, 'dev', 4, 0.88],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '高空跟拍巡场：偷拍无人机掠过筹码廊！',
    titleEn: 'High-Roller Recon: Drone & Mole Sweep!',
    events: makeSeq([
      [0.4, 0, 'drone', 4, 1.0],
      [0.9, 1, 'troll', 6, 0.88],
      [3.2, 1, 'stealth', 3, 1.55],
      [4.6, 1, 'vip', 1, 1],
      [5.8, 1, 'drone', 4, 1.0],
      [7.4, 0, 'fork', 6, 0.76],
      [9.4, 0, 'lawyer', 3, 1.9],
      [11.8, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '轮盘中心合流：拉动 777 老虎机赢爆全场！',
    titleEn: 'Roulette Choke: Pull the Jackpot Slot!',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.5],
      [0.7, 1, 'lawyer', 3, 1.8],
      [2.6, 0, 'drone', 4, 0.9],
      [3.6, 1, 'stealth', 3, 1.5],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'drone', 4, 0.9],
      [8.0, 0, 'veteran', 4, 1.4],
      [9.6, 0, 'tanker', 1, 1],
      [11.2, 1, 'vip', 1, 1],
      [12.6, 1, 'auditor', 4, 1.4],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '牌桌双抗钳击：律师团护送宣传车压阵',
    titleEn: 'Stacked Deck: Billboard Truck & Lawyers',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.4],
      [0.6, 1, 'veteran', 5, 1.4],
      [1.8, 0, 'lawyer', 3, 1.65],
      [3.2, 0, 'drone', 5, 0.82],
      [4.0, 0, 'stealth', 3, 1.4],
      [5.6, 1, 'vip', 1, 1],
      [7.0, 1, 'lawyer', 3, 1.65],
      [8.2, 1, 'drone', 5, 0.82],
      [9.8, 0, 'tanker', 1, 1],
      [10.8, 1, 'tanker', 1, 1],
      [12.0, 0, 'vip', 1, 1],
      [13.4, 0, 'troll', 9, 0.56],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '豪客红毯大游行：三条贵宾通道连发打赏！',
    titleEn: 'High-Roller Parade: Triple VIP Jackpot!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'drone', 5, 0.76],
      [1.0, 1, 'troll', 9, 0.56],
      [3.0, 1, 'stealth', 4, 1.3],
      [5.0, 1, 'vip', 1, 1],
      [6.4, 0, 'lawyer', 4, 1.55],
      [6.8, 1, 'auditor', 5, 1.25],
      [9.0, 1, 'drone', 5, 0.76],
      [9.6, 0, 'tanker', 2, 2.5],
      [11.4, 0, 'vip', 1, 1],
      [12.8, 0, 'veteran', 5, 1.2],
      [13.6, 1, 'lawyer', 4, 1.55],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '筹码狂潮：陆空双线高速潜行突袭',
    titleEn: 'Chip Avalanche: Stealth & Air Blitz',
    events: makeSeq([
      [0.2, 0, 'drone', 6, 0.68],
      [0.6, 1, 'drone', 6, 0.68],
      [1.2, 0, 'fork', 10, 0.5],
      [1.6, 1, 'troll', 10, 0.5],
      [3.2, 0, 'stealth', 4, 1.25],
      [3.6, 1, 'stealth', 3, 1.3],
      [5.4, 0, 'vip', 1, 1],
      [6.6, 0, 'auditor', 5, 1.22],
      [7.0, 1, 'veteran', 5, 1.22],
      [8.2, 0, 'lawyer', 4, 1.5],
      [10.0, 1, 'tanker', 1, 1],
      [10.8, 0, 'tanker', 1, 1],
      [12.4, 1, 'vip', 1, 1],
      [13.8, 1, 'lawyer', 4, 1.45],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '贵宾厅查税：满编律师团 × 重装宣传车队',
    titleEn: 'Pit Boss Audit: Full Legal & Truck Convoy',
    events: makeSeq([
      [0.3, 0, 'lawyer', 4, 1.45],
      [0.5, 1, 'lawyer', 4, 1.45],
      [1.4, 0, 'auditor', 6, 1.15],
      [1.6, 1, 'veteran', 6, 1.15],
      [2.6, 1, 'stealth', 5, 1.2],
      [3.6, 0, 'drone', 6, 0.66],
      [6.2, 0, 'vip', 1, 1],
      [7.8, 1, 'drone', 6, 0.66],
      [8.6, 0, 'troll', 11, 0.48],
      [10.2, 0, 'tanker', 2, 2.3],
      [11.2, 1, 'tanker', 1, 1],
      [13.0, 1, 'vip', 1, 1],
      [14.4, 0, 'veteran', 6, 1.1],
      [14.8, 1, 'auditor', 6, 1.1],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '庄家梭哈前奏：全场卧底与机群同时压境！',
    titleEn: 'High Stakes: Moles, Drones & Trucks All-In!',
    events: makeSeq([
      [0.2, 0, 'troll', 11, 0.46],
      [0.6, 1, 'troll', 11, 0.46],
      [2.4, 0, 'drone', 7, 0.62],
      [2.8, 1, 'drone', 7, 0.62],
      [3.4, 0, 'stealth', 5, 1.15],
      [5.0, 0, 'vip', 1, 1],
      [6.2, 0, 'lawyer', 4, 1.38],
      [6.6, 1, 'lawyer', 4, 1.38],
      [7.4, 0, 'auditor', 6, 1.1],
      [7.8, 1, 'veteran', 6, 1.1],
      [9.8, 0, 'tanker', 2, 2.2],
      [11.0, 1, 'tanker', 2, 2.2],
      [12.8, 1, 'vip', 1, 1],
      [14.4, 0, 'veteran', 6, 1.04],
      [14.8, 1, 'auditor', 6, 1.04],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '决战前最后一把：三路豪赌金主 + 满编总攻',
    titleEn: 'Final Ante: Triple VIPs & Full House Siege',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [1.0, 0, 'auditor', 6, 1.05],
      [1.2, 1, 'veteran', 6, 1.05],
      [2.0, 0, 'lawyer', 5, 1.35],
      [2.4, 1, 'lawyer', 5, 1.35],
      [3.0, 1, 'stealth', 5, 1.1],
      [3.4, 0, 'stealth', 4, 1.15],
      [4.0, 0, 'drone', 7, 0.6],
      [4.4, 1, 'drone', 7, 0.6],
      [6.6, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 12, 0.44],
      [8.4, 1, 'troll', 12, 0.45],
      [10.2, 0, 'tanker', 2, 2.1],
      [11.2, 1, 'tanker', 2, 2.1],
      [13.2, 0, 'vip', 1, 1],
      [14.6, 0, 'lawyer', 5, 1.3],
      [15.0, 1, 'auditor', 6, 1.02],
      [15.4, 0, 'veteran', 6, 1.02],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '第九天决战：赌城庄家大亨亲自摇骰压场！',
    titleEn: 'DAY 9 BOSS: The House Boss Rolls Loaded Dice!',
    events: makeSeq([
      [0.4, 0, 'dealer', 1, 1],
      [1.4, 0, 'stealth', 5, 1.15],
      [1.8, 1, 'stealth', 4, 1.2],
      [2.2, 0, 'drone', 6, 0.68],
      [2.6, 1, 'drone', 6, 0.68],
      [3.0, 0, 'lawyer', 4, 1.4],
      [3.4, 1, 'lawyer', 4, 1.4],
      [4.2, 0, 'auditor', 6, 1.12],
      [4.6, 1, 'veteran', 6, 1.12],
      [7.2, 1, 'vip', 1, 1],
      [9.0, 0, 'troll', 11, 0.46],
      [9.8, 1, 'drone', 6, 0.65],
      [11.4, 0, 'tanker', 2, 2.1],
      [12.4, 1, 'tanker', 2, 2.1],
      [13.8, 0, 'auditor', 5, 1.1],
      [15.0, 0, 'vip', 1, 1],
      [16.6, 1, 'lawyer', 4, 1.35],
      [17.4, 1, 'veteran', 6, 1.06],
    ]),
  },
];

// Stage 10: Cloud Olympus — Sunlit marble cloud-bridges converging at the Celestial Zeus Lightning Altar (565, 355)!
const OLYMPUS_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: -30, y: 152 },
    { x: 485, y: 152 },
    { x: 235, y: 352 },
    { x: 745, y: 352 },
    { x: 455, y: 538 },
    { x: 1105, y: 535 },
  ],
  [
    { x: 825, y: -30 },
    { x: 825, y: 155 },
    { x: 1110, y: 225 },
    { x: 745, y: 352 },
    { x: 965, y: 445 },
    { x: 1105, y: 535 },
  ],
];

const OLYMPUS_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSharpPath(OLYMPUS_RAW_PATHS[0], 38),
  buildSharpPath(OLYMPUS_RAW_PATHS[1], 38),
];

const OLYMPUS_TOWER_PADS: TowerPad[] = [
  { id: 'o1', x: 185, y: 235, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 185, 235) },
  { id: 'o2', x: 130, y: 420, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 130, 420) },
  { id: 'o3', x: 465, y: 265, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 465, 265) },
  { id: 'o4', x: 425, y: 435, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 425, 435) },
  { id: 'o5', x: 630, y: 245, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 630, 245) },
  { id: 'o6', x: 725, y: 445, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 725, 445) },
  { id: 'o7', x: 735, y: 145, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 735, 145) },
  { id: 'o8', x: 975, y: 358, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 975, 358) },
  { id: 'o9', x: 1065, y: 305, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 1065, 305) },
  { id: 'o10', x: 345, y: 588, defaultRally: snapRallyToPaths(OLYMPUS_SAMPLED_PATHS, 345, 588) },
];

const OLYMPUS_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '云端神殿开战：天桥与神阶双路来袭！',
    titleEn: 'Cloud Gates Open: Dual Ascension!',
    events: makeSeq([
      [0.3, 0, 'dev', 5, 1.0],
      [0.7, 1, 'troll', 5, 0.94],
      [2.8, 0, 'drone', 3, 1.05],
      [3.8, 1, 'stealth', 2, 1.6],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'fork', 6, 0.82],
      [8.2, 0, 'troll', 5, 0.85],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '九霄巡航机群：云上狗仔与律政天团',
    titleEn: 'Sky Recon: Cloud Drones & Legal Vanguard',
    events: makeSeq([
      [0.4, 0, 'drone', 5, 0.92],
      [0.8, 1, 'drone', 4, 0.98],
      [1.4, 1, 'troll', 6, 0.86],
      [3.0, 0, 'stealth', 3, 1.45],
      [4.6, 1, 'vip', 1, 1],
      [6.4, 0, 'lawyer', 3, 1.8],
      [7.4, 1, 'fork', 7, 0.74],
      [11.6, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '神坛苏醒：召唤宙斯云端天雷劈穿全场！',
    titleEn: 'Altar Awakens: Call Zeus Cloud Strike!',
    events: makeSeq([
      [0.3, 0, 'auditor', 4, 1.45],
      [0.7, 1, 'veteran', 4, 1.45],
      [1.6, 1, 'lawyer', 3, 1.75],
      [2.6, 0, 'drone', 5, 0.86],
      [3.6, 1, 'stealth', 3, 1.4],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'drone', 5, 0.86],
      [8.6, 0, 'tanker', 1, 1],
      [9.8, 1, 'tanker', 1, 1],
      [11.2, 1, 'vip', 1, 1],
      [12.6, 0, 'auditor', 4, 1.38],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '雷霆神阶强攻：双抗重装 × 卧底机群',
    titleEn: 'Thunder Steps: Heavy Armor & Air Wing',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.35],
      [0.6, 1, 'veteran', 5, 1.35],
      [1.8, 0, 'lawyer', 4, 1.58],
      [3.0, 0, 'drone', 5, 0.8],
      [3.8, 0, 'stealth', 4, 1.3],
      [5.6, 1, 'vip', 1, 1],
      [6.8, 1, 'lawyer', 4, 1.58],
      [8.0, 1, 'drone', 5, 0.8],
      [9.6, 0, 'tanker', 1, 1],
      [10.6, 1, 'tanker', 1, 1],
      [12.0, 0, 'vip', 1, 1],
      [13.4, 0, 'troll', 10, 0.54],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '众神红毯巡游：三路云端金主连降神光！',
    titleEn: 'Pantheon Parade: Triple Divine VIPs!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'drone', 6, 0.72],
      [1.0, 1, 'troll', 10, 0.54],
      [2.8, 1, 'stealth', 4, 1.25],
      [5.0, 1, 'vip', 1, 1],
      [6.2, 0, 'lawyer', 4, 1.5],
      [6.6, 1, 'auditor', 6, 1.2],
      [8.8, 1, 'drone', 6, 0.72],
      [9.4, 0, 'tanker', 2, 2.3],
      [10.6, 1, 'tanker', 1, 1],
      [11.6, 0, 'vip', 1, 1],
      [12.8, 0, 'veteran', 6, 1.18],
      [13.6, 1, 'lawyer', 4, 1.5],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '天地暴雨风暴：全空域饱和推进',
    titleEn: 'Celestial Tempest: Full Air-Ground Storm',
    events: makeSeq([
      [0.2, 0, 'drone', 7, 0.64],
      [0.6, 1, 'drone', 7, 0.64],
      [1.2, 0, 'fork', 11, 0.48],
      [1.6, 1, 'troll', 11, 0.48],
      [3.0, 0, 'stealth', 5, 1.18],
      [3.4, 1, 'stealth', 4, 1.22],
      [5.4, 0, 'vip', 1, 1],
      [6.4, 0, 'auditor', 6, 1.18],
      [6.8, 1, 'veteran', 6, 1.18],
      [8.0, 0, 'lawyer', 4, 1.45],
      [9.6, 0, 'tanker', 2, 2.2],
      [10.8, 1, 'tanker', 1, 1],
      [12.4, 1, 'vip', 1, 1],
      [13.8, 1, 'lawyer', 5, 1.4],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '神殿大审团：满编诉讼铁军 × 宣传车方阵',
    titleEn: 'Olympian Tribunal: Full Legal & Truck Phalanx',
    events: makeSeq([
      [0.3, 0, 'lawyer', 5, 1.4],
      [0.5, 1, 'lawyer', 5, 1.4],
      [1.4, 0, 'auditor', 6, 1.12],
      [1.6, 1, 'veteran', 6, 1.12],
      [2.6, 1, 'stealth', 5, 1.15],
      [3.4, 0, 'drone', 7, 0.62],
      [6.2, 0, 'vip', 1, 1],
      [7.6, 1, 'drone', 7, 0.62],
      [8.4, 0, 'troll', 12, 0.46],
      [10.0, 0, 'tanker', 2, 2.1],
      [11.0, 1, 'tanker', 2, 2.1],
      [13.0, 1, 'vip', 1, 1],
      [14.2, 0, 'veteran', 6, 1.08],
      [14.6, 1, 'auditor', 6, 1.08],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '天罚前夕：全军压上云端神坛！',
    titleEn: 'Wrath of the Cloud: All-Out Temple Siege!',
    events: makeSeq([
      [0.2, 0, 'troll', 12, 0.44],
      [0.6, 1, 'troll', 12, 0.44],
      [2.2, 0, 'drone', 8, 0.58],
      [2.6, 1, 'drone', 8, 0.58],
      [3.2, 0, 'stealth', 5, 1.1],
      [3.8, 1, 'stealth', 5, 1.1],
      [5.0, 0, 'vip', 1, 1],
      [6.0, 0, 'lawyer', 5, 1.34],
      [6.4, 1, 'lawyer', 5, 1.34],
      [7.2, 0, 'auditor', 7, 1.06],
      [7.6, 1, 'veteran', 7, 1.06],
      [9.6, 0, 'tanker', 2, 2.0],
      [10.8, 1, 'tanker', 2, 2.0],
      [12.8, 1, 'vip', 1, 1],
      [14.2, 0, 'veteran', 6, 1.02],
      [14.6, 1, 'auditor', 6, 1.02],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '封神前最后一夜：三路天命金主 + 诸神黄昏总攻',
    titleEn: 'Twilight of Devs: Triple VIPs & Pantheon Rush',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.9, 0, 'auditor', 7, 1.02],
      [1.1, 1, 'veteran', 7, 1.02],
      [2.0, 0, 'lawyer', 5, 1.3],
      [2.4, 1, 'lawyer', 5, 1.3],
      [3.0, 0, 'stealth', 5, 1.08],
      [3.4, 1, 'stealth', 5, 1.08],
      [3.8, 0, 'drone', 8, 0.56],
      [4.2, 1, 'drone', 8, 0.56],
      [6.6, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 13, 0.42],
      [8.4, 1, 'troll', 13, 0.44],
      [10.0, 0, 'tanker', 2, 2.0],
      [11.0, 1, 'tanker', 2, 2.0],
      [13.2, 0, 'vip', 1, 1],
      [14.4, 0, 'lawyer', 5, 1.26],
      [14.8, 1, 'auditor', 7, 1.0],
      [15.2, 0, 'veteran', 7, 1.0],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '十日终极封神：云端造物主降临神殿！',
    titleEn: 'GRAND SERIES FINALE: Cloud Titan Descends!',
    events: makeSeq([
      [0.4, 0, 'titan', 1, 1],
      [1.4, 0, 'drone', 7, 0.62],
      [1.8, 1, 'drone', 7, 0.62],
      [2.4, 0, 'lawyer', 5, 1.36],
      [2.8, 1, 'lawyer', 5, 1.36],
      [3.4, 0, 'stealth', 5, 1.1],
      [3.8, 1, 'stealth', 5, 1.1],
      [4.4, 0, 'auditor', 6, 1.1],
      [4.8, 1, 'veteran', 6, 1.1],
      [7.2, 1, 'vip', 1, 1],
      [9.0, 0, 'troll', 12, 0.44],
      [9.8, 1, 'drone', 7, 0.6],
      [11.2, 0, 'tanker', 2, 2.0],
      [12.2, 1, 'tanker', 2, 2.0],
      [13.8, 0, 'auditor', 6, 1.06],
      [15.0, 0, 'vip', 1, 1],
      [16.4, 1, 'lawyer', 5, 1.3],
      [17.2, 1, 'veteran', 6, 1.04],
    ]),
  },
];

// Stage 11: Arctic Tax Glacier Vault — Aurora-lit glacial bridges converging at central Cryo-Freeze Vault Seal (565, 355)!
const ARCTIC_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: 1310, y: 175 },
    { x: 1040, y: 175 },
    { x: 855, y: 285 },
    { x: 645, y: 195 },
    { x: 435, y: 265 },
    { x: 295, y: 355 },
    { x: 172, y: 355 },
  ],
  [
    { x: 1310, y: 545 },
    { x: 1040, y: 545 },
    { x: 855, y: 425 },
    { x: 645, y: 515 },
    { x: 435, y: 445 },
    { x: 295, y: 355 },
    { x: 172, y: 355 },
  ],
];

const ARCTIC_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(ARCTIC_RAW_PATHS[0]),
  buildSmoothPath(ARCTIC_RAW_PATHS[1]),
];

const ARCTIC_TOWER_PADS: TowerPad[] = [
  { id: 'a1', x: 285, y: 225, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 285, 225) },
  { id: 'a2', x: 285, y: 485, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 285, 485) },
  { id: 'a3', x: 485, y: 165, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 485, 165) },
  { id: 'a4', x: 485, y: 355, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 485, 355) },
  { id: 'a5', x: 485, y: 545, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 485, 545) },
  { id: 'a6', x: 770, y: 175, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 770, 175) },
  { id: 'a7', x: 770, y: 535, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 770, 535) },
  { id: 'a8', x: 975, y: 295, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 975, 295) },
  { id: 'a9', x: 975, y: 420, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 975, 420) },
  { id: 'a10', x: 1155, y: 265, defaultRally: snapRallyToPaths(ARCTIC_SAMPLED_PATHS, 1155, 265) },
];

const ARCTIC_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '极光破冰：查税先锋踩着冰桥杀到金库！',
    titleEn: 'Icebreaker Audit: Dual Glacier Opening!',
    events: makeSeq([
      [0.3, 0, 'dev', 5, 0.96],
      [0.7, 1, 'troll', 5, 0.92],
      [2.6, 0, 'drone', 4, 0.95],
      [3.6, 1, 'stealth', 3, 1.45],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'fork', 7, 0.78],
      [8.2, 0, 'troll', 6, 0.82],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '极地巡航侦察：冰原机群与卧底突袭',
    titleEn: 'Polar Recon: Arctic Drones & Moles',
    events: makeSeq([
      [0.3, 0, 'drone', 5, 0.88],
      [0.8, 1, 'drone', 5, 0.92],
      [1.4, 1, 'troll', 6, 0.84],
      [2.8, 0, 'stealth', 4, 1.35],
      [4.6, 1, 'vip', 1, 1],
      [6.2, 0, 'lawyer', 3, 1.7],
      [7.4, 1, 'fork', 8, 0.7],
      [9.4, 0, 'tanker', 1, 1],
      [11.6, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '冰库合流警报：一键冻结资产打脆全场！',
    titleEn: 'Vault Choke: Trigger Asset Freeze!',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.35],
      [0.7, 1, 'veteran', 5, 1.35],
      [1.6, 1, 'lawyer', 3, 1.65],
      [2.5, 0, 'drone', 5, 0.82],
      [3.4, 1, 'stealth', 4, 1.3],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'drone', 5, 0.82],
      [8.4, 0, 'tanker', 1, 1],
      [9.6, 1, 'tanker', 1, 1],
      [11.2, 1, 'vip', 1, 1],
      [12.6, 0, 'auditor', 5, 1.28],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '冰川重装查账：破冰车队 × 律政护航',
    titleEn: 'Glacier Convoy: Armored Trucks & Lawyers',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.28],
      [0.6, 1, 'veteran', 5, 1.28],
      [1.8, 0, 'lawyer', 4, 1.5],
      [2.8, 0, 'drone', 6, 0.74],
      [3.6, 0, 'stealth', 4, 1.22],
      [5.6, 1, 'vip', 1, 1],
      [6.8, 1, 'lawyer', 4, 1.5],
      [7.8, 1, 'drone', 6, 0.74],
      [9.4, 0, 'tanker', 2, 2.2],
      [10.8, 1, 'tanker', 1, 1],
      [12.0, 0, 'vip', 1, 1],
      [13.4, 0, 'troll', 11, 0.5],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '免税红毯大游行：三条极光金主齐进库！',
    titleEn: 'Tax-Haven Parade: Triple VIP Vault Run!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'drone', 6, 0.68],
      [1.0, 1, 'troll', 11, 0.5],
      [2.6, 1, 'stealth', 5, 1.18],
      [5.0, 1, 'vip', 1, 1],
      [6.2, 0, 'lawyer', 4, 1.44],
      [6.6, 1, 'auditor', 6, 1.15],
      [8.6, 1, 'drone', 6, 0.68],
      [9.4, 0, 'tanker', 2, 2.2],
      [10.6, 1, 'tanker', 2, 2.2],
      [11.6, 0, 'vip', 1, 1],
      [12.8, 0, 'veteran', 6, 1.12],
      [13.6, 1, 'lawyer', 4, 1.44],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '暴风雪饱和强攻：陆空潜三线合围',
    titleEn: 'Blizzard Blitz: Air, Stealth & Heavy Push',
    events: makeSeq([
      [0.2, 0, 'drone', 7, 0.6],
      [0.6, 1, 'drone', 7, 0.6],
      [1.2, 0, 'fork', 12, 0.46],
      [1.6, 1, 'troll', 12, 0.46],
      [2.8, 0, 'stealth', 5, 1.12],
      [3.4, 1, 'stealth', 5, 1.15],
      [5.4, 0, 'vip', 1, 1],
      [6.4, 0, 'auditor', 6, 1.12],
      [6.8, 1, 'veteran', 6, 1.12],
      [8.0, 0, 'lawyer', 5, 1.38],
      [9.6, 0, 'tanker', 2, 2.0],
      [10.8, 1, 'tanker', 2, 2.0],
      [12.4, 1, 'vip', 1, 1],
      [13.8, 1, 'lawyer', 5, 1.34],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '离岸稽查风暴：满编律政铁壁 × 宣传车阵',
    titleEn: 'Offshore Audit: Legal Wall & Truck Fleet',
    events: makeSeq([
      [0.3, 0, 'lawyer', 5, 1.34],
      [0.5, 1, 'lawyer', 5, 1.34],
      [1.4, 0, 'auditor', 7, 1.06],
      [1.6, 1, 'veteran', 7, 1.06],
      [2.4, 1, 'stealth', 6, 1.1],
      [3.2, 0, 'drone', 8, 0.58],
      [6.2, 0, 'vip', 1, 1],
      [7.4, 1, 'drone', 8, 0.58],
      [8.4, 0, 'troll', 13, 0.44],
      [9.8, 0, 'tanker', 2, 1.95],
      [10.8, 1, 'tanker', 2, 1.95],
      [13.0, 1, 'vip', 1, 1],
      [14.2, 0, 'veteran', 6, 1.02],
      [14.6, 1, 'auditor', 6, 1.02],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '极寒封锁线：全军压境抢冻结金库！',
    titleEn: 'Sub-Zero Siege: All-Out Glacier Push!',
    events: makeSeq([
      [0.2, 0, 'troll', 13, 0.42],
      [0.6, 1, 'troll', 13, 0.42],
      [2.0, 0, 'drone', 8, 0.55],
      [2.4, 1, 'drone', 8, 0.55],
      [3.0, 0, 'stealth', 6, 1.05],
      [3.6, 1, 'stealth', 5, 1.08],
      [5.0, 0, 'vip', 1, 1],
      [6.0, 0, 'lawyer', 5, 1.28],
      [6.4, 1, 'lawyer', 5, 1.28],
      [7.2, 0, 'auditor', 7, 1.02],
      [7.6, 1, 'veteran', 7, 1.02],
      [9.4, 0, 'tanker', 2, 1.9],
      [10.6, 1, 'tanker', 2, 1.9],
      [12.8, 1, 'vip', 1, 1],
      [14.2, 0, 'veteran', 7, 0.98],
      [14.6, 1, 'auditor', 7, 0.98],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '财年决算前夜：三路金主护航 + 税务总攻',
    titleEn: 'Fiscal Eve: Triple VIPs & Tax Avalanche',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.9, 0, 'auditor', 7, 0.98],
      [1.1, 1, 'veteran', 7, 0.98],
      [2.0, 0, 'lawyer', 6, 1.22],
      [2.4, 1, 'lawyer', 6, 1.22],
      [2.8, 0, 'stealth', 6, 1.02],
      [3.2, 1, 'stealth', 6, 1.02],
      [3.8, 0, 'drone', 9, 0.52],
      [4.2, 1, 'drone', 9, 0.52],
      [6.6, 1, 'vip', 1, 1],
      [8.0, 0, 'fork', 14, 0.4],
      [8.4, 1, 'troll', 14, 0.42],
      [9.8, 0, 'tanker', 3, 1.85],
      [11.0, 1, 'tanker', 2, 1.9],
      [13.2, 0, 'vip', 1, 1],
      [14.4, 0, 'lawyer', 6, 1.2],
      [14.8, 1, 'auditor', 7, 0.96],
      [15.2, 0, 'veteran', 7, 0.96],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '第十一天决战：全球税务总督查封冰库！',
    titleEn: 'DAY 11 BOSS: Global Tax Marshal Audits All!',
    events: makeSeq([
      [0.4, 0, 'taxman', 1, 1],
      [1.4, 0, 'drone', 8, 0.58],
      [1.8, 1, 'drone', 8, 0.58],
      [2.4, 0, 'lawyer', 5, 1.3],
      [2.8, 1, 'lawyer', 5, 1.3],
      [3.4, 0, 'stealth', 6, 1.05],
      [3.8, 1, 'stealth', 6, 1.05],
      [4.4, 0, 'auditor', 7, 1.04],
      [4.8, 1, 'veteran', 7, 1.04],
      [7.2, 1, 'vip', 1, 1],
      [9.0, 0, 'troll', 13, 0.42],
      [9.8, 1, 'drone', 8, 0.56],
      [11.0, 0, 'tanker', 2, 1.9],
      [12.0, 1, 'tanker', 2, 1.9],
      [13.8, 0, 'auditor', 6, 1.0],
      [15.0, 0, 'vip', 1, 1],
      [16.4, 1, 'lawyer', 5, 1.25],
      [17.2, 1, 'veteran', 7, 0.98],
    ]),
  },
];

// Stage 12: Cosmic Event-Horizon Singularity — Obsidian starfield bridges converging at central Gravity Vortex (565, 355)!
const BLACKHOLE_RAW_PATHS: [Vec2[], Vec2[]] = [
  [
    { x: 350, y: -30 },
    { x: 350, y: 138 },
    { x: 745, y: 135 },
    { x: 1082, y: 195 },
    { x: 1108, y: 385 },
    { x: 920, y: 455 },
    { x: 785, y: 355 },
    { x: 695, y: 355 },
  ],
  [
    { x: 1115, y: 750 },
    { x: 1115, y: 565 },
    { x: 640, y: 582 },
    { x: 205, y: 530 },
    { x: 172, y: 330 },
    { x: 360, y: 260 },
    { x: 495, y: 355 },
    { x: 585, y: 355 },
  ],
];

const BLACKHOLE_SAMPLED_PATHS: [SampledPath, SampledPath] = [
  buildSmoothPath(BLACKHOLE_RAW_PATHS[0]),
  buildSmoothPath(BLACKHOLE_RAW_PATHS[1]),
];

const BLACKHOLE_TOWER_PADS: TowerPad[] = [
  { id: 'h1', x: 85, y: 240, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 85, 240) },
  { id: 'h2', x: 85, y: 460, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 85, 460) },
  { id: 'h3', x: 265, y: 225, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 265, 225) },
  { id: 'h4', x: 350, y: 435, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 350, 435) },
  { id: 'h5', x: 495, y: 212, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 495, 212) },
  { id: 'h6', x: 785, y: 212, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 785, 212) },
  { id: 'h7', x: 930, y: 275, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 930, 275) },
  { id: 'h8', x: 815, y: 515, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 815, 515) },
  { id: 'h9', x: 1192, y: 260, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 1192, 260) },
  { id: 'h10', x: 1192, y: 465, defaultRally: snapRallyToPaths(BLACKHOLE_SAMPLED_PATHS, 1192, 465) },
];

const BLACKHOLE_CAMPAIGN_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '视界开启：全宇宙来踢馆的先遣队齐涌！',
    titleEn: 'Event Horizon Opens: Cosmic Vanguard!',
    events: makeSeq([
      [0.3, 0, 'dev', 5, 0.92],
      [0.7, 1, 'troll', 6, 0.88],
      [2.2, 0, 'drone', 4, 0.9],
      [3.2, 1, 'stealth', 3, 1.35],
      [4.8, 0, 'vip', 1, 1],
      [6.2, 1, 'fork', 8, 0.72],
      [8.0, 0, 'troll', 6, 0.78],
      [9.4, 1, 'tanker', 1, 1],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '引力波侦察：超光速无人机与暗影卧底',
    titleEn: 'Gravity Recon: Rift Drones & Shadow Moles',
    events: makeSeq([
      [0.3, 0, 'drone', 6, 0.82],
      [0.7, 1, 'drone', 5, 0.86],
      [1.4, 1, 'troll', 7, 0.8],
      [2.6, 0, 'stealth', 4, 1.25],
      [4.6, 1, 'vip', 1, 1],
      [6.0, 0, 'lawyer', 4, 1.6],
      [7.2, 1, 'fork', 9, 0.66],
      [9.2, 0, 'tanker', 1, 1],
      [10.2, 1, 'tanker', 1, 1],
      [11.6, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '吸积盘合流：引爆引力黑洞吸退全场！',
    titleEn: 'Accretion Choke: Unleash Gravity Vortex!',
    events: makeSeq([
      [0.3, 0, 'auditor', 5, 1.28],
      [0.7, 1, 'veteran', 5, 1.28],
      [1.6, 1, 'lawyer', 4, 1.55],
      [2.4, 0, 'drone', 6, 0.76],
      [3.2, 1, 'stealth', 5, 1.22],
      [5.0, 0, 'vip', 1, 1],
      [6.4, 1, 'drone', 6, 0.76],
      [8.2, 0, 'tanker', 2, 2.2],
      [9.6, 1, 'tanker', 1, 1],
      [11.2, 1, 'vip', 1, 1],
      [12.6, 0, 'auditor', 5, 1.22],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '时空扭曲钳击：重装宣传车 × 律政护盾',
    titleEn: 'Spacetime Pincer: Truck Fleet & Lawyers',
    events: makeSeq([
      [0.3, 0, 'auditor', 6, 1.22],
      [0.6, 1, 'veteran', 6, 1.22],
      [1.6, 0, 'lawyer', 4, 1.44],
      [2.6, 0, 'drone', 6, 0.7],
      [3.4, 0, 'stealth', 5, 1.15],
      [5.6, 1, 'vip', 1, 1],
      [6.6, 1, 'lawyer', 4, 1.44],
      [7.6, 1, 'drone', 6, 0.7],
      [9.2, 0, 'tanker', 2, 2.1],
      [10.4, 1, 'tanker', 2, 2.1],
      [12.0, 0, 'vip', 1, 1],
      [13.4, 0, 'troll', 12, 0.46],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '宇宙股东红毯：三条奇点金主发疯打赏！',
    titleEn: 'Cosmic Shareholders: Triple Singularity VIPs!',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'drone', 7, 0.64],
      [1.0, 1, 'troll', 12, 0.46],
      [2.4, 1, 'stealth', 5, 1.12],
      [5.0, 1, 'vip', 1, 1],
      [6.0, 0, 'lawyer', 5, 1.38],
      [6.4, 1, 'auditor', 6, 1.1],
      [8.4, 1, 'drone', 7, 0.64],
      [9.2, 0, 'tanker', 2, 2.0],
      [10.4, 1, 'tanker', 2, 2.0],
      [11.6, 0, 'vip', 1, 1],
      [12.8, 0, 'veteran', 7, 1.06],
      [13.6, 1, 'lawyer', 5, 1.38],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '黑洞潮汐风暴：全维度饱和冲锋',
    titleEn: 'Tidal Storm: Full-Spectrum Saturation',
    events: makeSeq([
      [0.2, 0, 'drone', 8, 0.56],
      [0.6, 1, 'drone', 8, 0.56],
      [1.2, 0, 'fork', 13, 0.44],
      [1.6, 1, 'troll', 13, 0.44],
      [2.6, 0, 'stealth', 6, 1.08],
      [3.2, 1, 'stealth', 5, 1.1],
      [5.4, 0, 'vip', 1, 1],
      [6.2, 0, 'auditor', 7, 1.08],
      [6.6, 1, 'veteran', 7, 1.08],
      [7.8, 0, 'lawyer', 5, 1.32],
      [9.4, 0, 'tanker', 2, 1.9],
      [10.6, 1, 'tanker', 2, 1.9],
      [12.4, 1, 'vip', 1, 1],
      [13.8, 1, 'lawyer', 5, 1.28],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '星际清算法庭：满编律师团 × 宣传车方阵',
    titleEn: 'Galactic Tribunal: Legal & Truck Armada',
    events: makeSeq([
      [0.3, 0, 'lawyer', 6, 1.28],
      [0.5, 1, 'lawyer', 6, 1.28],
      [1.4, 0, 'auditor', 7, 1.02],
      [1.6, 1, 'veteran', 7, 1.02],
      [2.2, 1, 'stealth', 6, 1.05],
      [3.0, 0, 'drone', 8, 0.54],
      [6.2, 0, 'vip', 1, 1],
      [7.2, 1, 'drone', 8, 0.54],
      [8.2, 0, 'troll', 14, 0.42],
      [9.6, 0, 'tanker', 3, 1.85],
      [10.6, 1, 'tanker', 2, 1.9],
      [13.0, 1, 'vip', 1, 1],
      [14.2, 0, 'veteran', 7, 0.98],
      [14.6, 1, 'auditor', 7, 0.98],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '视界崩溃倒计时：陆空潜全线压上！',
    titleEn: 'Horizon Collapse: All-Out Rift Assault!',
    events: makeSeq([
      [0.2, 0, 'troll', 14, 0.4],
      [0.6, 1, 'troll', 14, 0.4],
      [1.8, 0, 'drone', 9, 0.52],
      [2.2, 1, 'drone', 9, 0.52],
      [2.8, 0, 'stealth', 6, 1.0],
      [3.4, 1, 'stealth', 6, 1.02],
      [5.0, 0, 'vip', 1, 1],
      [5.8, 0, 'lawyer', 6, 1.22],
      [6.2, 1, 'lawyer', 6, 1.22],
      [7.0, 0, 'auditor', 8, 0.96],
      [7.4, 1, 'veteran', 8, 0.96],
      [9.2, 0, 'tanker', 3, 1.8],
      [10.4, 1, 'tanker', 2, 1.85],
      [12.8, 1, 'vip', 1, 1],
      [14.2, 0, 'veteran', 7, 0.94],
      [14.6, 1, 'auditor', 7, 0.94],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '终极奇点前夜：三路星际金主 + 诸界总攻',
    titleEn: 'Eve of Singularity: Triple VIPs & Total War',
    events: makeSeq([
      [0.2, 0, 'vip', 1, 1],
      [0.8, 0, 'auditor', 8, 0.94],
      [1.0, 1, 'veteran', 8, 0.94],
      [1.8, 0, 'lawyer', 6, 1.18],
      [2.2, 1, 'lawyer', 6, 1.18],
      [2.6, 0, 'stealth', 7, 0.98],
      [3.0, 1, 'stealth', 6, 1.0],
      [3.6, 0, 'drone', 9, 0.5],
      [4.0, 1, 'drone', 9, 0.5],
      [6.6, 1, 'vip', 1, 1],
      [7.8, 0, 'fork', 15, 0.38],
      [8.2, 1, 'troll', 15, 0.4],
      [9.6, 0, 'tanker', 3, 1.8],
      [10.8, 1, 'tanker', 3, 1.8],
      [13.2, 0, 'vip', 1, 1],
      [14.4, 0, 'lawyer', 6, 1.15],
      [14.8, 1, 'auditor', 8, 0.92],
      [15.2, 0, 'veteran', 8, 0.92],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '十二日真最终决战：纪元清算者撕裂视界！',
    titleEn: 'TRUE FINAL BOSS: The Singularity Arrives!',
    events: makeSeq([
      [0.4, 0, 'omega', 1, 1],
      [1.4, 0, 'drone', 8, 0.54],
      [1.8, 1, 'drone', 8, 0.54],
      [2.2, 0, 'lawyer', 6, 1.24],
      [2.6, 1, 'lawyer', 6, 1.24],
      [3.2, 0, 'stealth', 7, 1.0],
      [3.6, 1, 'stealth', 6, 1.02],
      [4.2, 0, 'auditor', 7, 0.98],
      [4.6, 1, 'veteran', 7, 0.98],
      [7.2, 1, 'vip', 1, 1],
      [8.8, 0, 'troll', 14, 0.4],
      [9.6, 1, 'drone', 9, 0.52],
      [10.8, 0, 'tanker', 3, 1.8],
      [11.8, 1, 'tanker', 2, 1.85],
      [13.6, 0, 'auditor', 7, 0.96],
      [15.0, 0, 'vip', 1, 1],
      [16.2, 1, 'lawyer', 6, 1.2],
      [17.0, 1, 'veteran', 7, 0.94],
    ]),
  },
];

export const BOSS_RUSH_START_GOLD = 780;

export const BOSS_RUSH_WAVES: WaveDef[] = [
  {
    waveNumber: 1,
    titleZh: '车轮战第 1 场：爆款长文博主',
    titleEn: 'Boss Rush 1/12: Viral Teardown Author',
    events: makeSeq([
      [0.5, 0, 'blogger', 1, 1],
      [1.8, 0, 'dev', 5, 1.0],
      [2.6, 1, 'fork', 6, 0.85],
      [4.2, 0, 'drone', 2, 1.2],
      [6.0, 1, 'vip', 1, 1],
      [8.8, 0, 'auditor', 3, 1.4],
      [12.2, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 2,
    titleZh: '车轮战第 2 场：抓包技术大佬',
    titleEn: 'Boss Rush 2/12: Packet Sniffer',
    events: makeSeq([
      [0.5, 1, 'sniffer', 1, 1],
      [1.8, 0, 'auditor', 4, 1.45],
      [2.2, 1, 'fork', 7, 0.72],
      [4.0, 0, 'drone', 3, 1.05],
      [6.2, 0, 'vip', 1, 1],
      [8.6, 1, 'veteran', 4, 1.35],
      [12.5, 1, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 3,
    titleZh: '车轮战第 3 场：EU GDPR 监管巨装',
    titleEn: 'Boss Rush 3/12: EU GDPR Enforcer',
    events: makeSeq([
      [0.5, 0, 'gdpr', 1, 1],
      [1.8, 0, 'auditor', 5, 1.35],
      [2.2, 1, 'veteran', 5, 1.35],
      [4.2, 1, 'drone', 3, 0.95],
      [6.4, 1, 'vip', 1, 1],
      [9.0, 0, 'fork', 8, 0.62],
      [12.8, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 4,
    titleZh: '车轮战第 4 场：顶流打假主播',
    titleEn: 'Boss Rush 4/12: Live Fact-Checker',
    events: makeSeq([
      [0.5, 1, 'streamer', 1, 1],
      [1.8, 0, 'troll', 8, 0.65],
      [2.2, 1, 'lawyer', 3, 1.7],
      [3.2, 0, 'stealth', 2, 1.5],
      [4.0, 0, 'drone', 4, 0.9],
      [6.2, 0, 'vip', 1, 1],
      [7.4, 1, 'tanker', 1, 1],
      [8.6, 1, 'auditor', 5, 1.25],
      [12.6, 1, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 5,
    titleZh: '车轮战第 5 场：铁面大法官',
    titleEn: 'Boss Rush 5/12: Grand Judge',
    events: makeSeq([
      [0.5, 0, 'judge', 1, 1],
      [1.8, 0, 'lawyer', 4, 1.6],
      [2.2, 1, 'lawyer', 3, 1.65],
      [3.0, 1, 'stealth', 3, 1.4],
      [3.4, 0, 'auditor', 5, 1.25],
      [4.4, 1, 'drone', 4, 0.88],
      [6.6, 1, 'vip', 1, 1],
      [8.0, 0, 'tanker', 1, 1],
      [9.2, 1, 'veteran', 5, 1.2],
      [13.0, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 6,
    titleZh: '车轮战第 6 场：华尔街做空鲨',
    titleEn: 'Boss Rush 6/12: Short-Seller Shark',
    events: makeSeq([
      [0.5, 1, 'shark', 1, 1],
      [1.8, 0, 'lawyer', 4, 1.5],
      [2.2, 1, 'troll', 9, 0.56],
      [2.8, 0, 'stealth', 3, 1.35],
      [3.6, 0, 'drone', 5, 0.82],
      [6.4, 0, 'vip', 1, 1],
      [7.6, 1, 'tanker', 1, 1],
      [8.6, 0, 'auditor', 5, 1.2],
      [9.0, 1, 'veteran', 5, 1.2],
      [10.8, 0, 'tanker', 1, 1],
      [13.2, 1, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 7,
    titleZh: '车轮战第 7 场：银河反垄断总长',
    titleEn: 'Boss Rush 7/12: Orbital Regulator',
    events: makeSeq([
      [0.5, 0, 'orbital', 1, 1],
      [1.6, 0, 'drone', 4, 0.75],
      [2.0, 1, 'drone', 4, 0.75],
      [2.6, 0, 'lawyer', 4, 1.48],
      [3.0, 1, 'lawyer', 4, 1.48],
      [3.4, 1, 'stealth', 4, 1.25],
      [4.2, 0, 'auditor', 5, 1.18],
      [4.6, 1, 'veteran', 5, 1.18],
      [7.0, 1, 'vip', 1, 1],
      [8.2, 0, 'tanker', 1, 1],
      [9.4, 0, 'troll', 10, 0.5],
      [10.6, 1, 'tanker', 1, 1],
      [13.4, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 8,
    titleZh: '车轮战第 8 场：终极算法黑盒',
    titleEn: 'Boss Rush 8/12: The Algorithm',
    events: makeSeq([
      [0.5, 1, 'algo', 1, 1],
      [1.5, 0, 'drone', 5, 0.72],
      [1.9, 1, 'drone', 5, 0.72],
      [2.5, 0, 'lawyer', 4, 1.45],
      [2.9, 1, 'lawyer', 4, 1.45],
      [3.2, 0, 'stealth', 4, 1.2],
      [4.0, 0, 'auditor', 6, 1.15],
      [4.4, 1, 'veteran', 6, 1.15],
      [6.8, 0, 'vip', 1, 1],
      [8.0, 1, 'tanker', 1, 1],
      [9.2, 1, 'troll', 10, 0.48],
      [10.4, 0, 'tanker', 2, 2.2],
      [13.2, 1, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 9,
    titleZh: '车轮战第 9 场：赌城庄家大亨',
    titleEn: 'Boss Rush 9/12: The House Boss',
    events: makeSeq([
      [0.5, 0, 'dealer', 1, 1],
      [1.4, 0, 'stealth', 5, 1.15],
      [1.8, 1, 'drone', 5, 0.7],
      [2.2, 0, 'drone', 5, 0.7],
      [2.6, 0, 'lawyer', 4, 1.4],
      [3.0, 1, 'lawyer', 4, 1.4],
      [4.0, 0, 'auditor', 6, 1.12],
      [4.4, 1, 'veteran', 6, 1.12],
      [6.8, 1, 'vip', 1, 1],
      [8.0, 0, 'tanker', 2, 2.1],
      [9.2, 0, 'troll', 10, 0.46],
      [10.6, 1, 'tanker', 2, 2.1],
      [13.4, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 10,
    titleZh: '车轮战第 10 场：云端造物主',
    titleEn: 'Boss Rush 10/12: Cloud Titan',
    events: makeSeq([
      [0.5, 1, 'titan', 1, 1],
      [1.4, 0, 'drone', 6, 0.66],
      [1.8, 1, 'drone', 6, 0.66],
      [2.4, 0, 'lawyer', 5, 1.36],
      [2.8, 1, 'lawyer', 5, 1.36],
      [3.2, 1, 'stealth', 5, 1.1],
      [4.0, 0, 'auditor', 6, 1.1],
      [4.4, 1, 'veteran', 6, 1.1],
      [6.8, 0, 'vip', 1, 1],
      [8.0, 1, 'tanker', 2, 2.0],
      [9.2, 1, 'troll', 11, 0.45],
      [10.4, 0, 'tanker', 2, 2.0],
      [13.4, 1, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 11,
    titleZh: '车轮战第 11 场：全球税务总督',
    titleEn: 'Boss Rush 11/12: Global Tax Marshal',
    events: makeSeq([
      [0.5, 0, 'taxman', 1, 1],
      [1.4, 0, 'drone', 6, 0.62],
      [1.8, 1, 'drone', 6, 0.62],
      [2.4, 0, 'lawyer', 5, 1.32],
      [2.8, 1, 'lawyer', 5, 1.32],
      [3.2, 0, 'stealth', 6, 1.06],
      [4.0, 0, 'auditor', 6, 1.06],
      [4.4, 1, 'veteran', 6, 1.06],
      [6.8, 1, 'vip', 1, 1],
      [8.0, 0, 'tanker', 2, 1.95],
      [9.2, 0, 'troll', 12, 0.44],
      [10.4, 1, 'tanker', 2, 1.95],
      [13.4, 0, 'vip', 1, 1],
    ]),
  },
  {
    waveNumber: 12,
    titleZh: '车轮战最终场：纪元清算者',
    titleEn: 'Boss Rush 12/12: The Singularity',
    events: makeSeq([
      [0.5, 1, 'omega', 1, 1],
      [1.4, 0, 'drone', 7, 0.58],
      [1.8, 1, 'drone', 7, 0.58],
      [2.2, 0, 'lawyer', 5, 1.28],
      [2.6, 1, 'lawyer', 5, 1.28],
      [3.2, 1, 'stealth', 6, 1.02],
      [4.0, 0, 'auditor', 7, 1.02],
      [4.4, 1, 'veteran', 7, 1.02],
      [6.8, 0, 'vip', 1, 1],
      [8.0, 1, 'tanker', 2, 1.9],
      [9.2, 1, 'troll', 12, 0.42],
      [10.4, 0, 'tanker', 2, 1.9],
      [13.4, 1, 'vip', 1, 1],
    ]),
  },
];

export const STAGES: Record<StageId, StageConfig> = {
  meadow: {
    id: 'meadow',
    bgAsset: 'map-meadow',
    nameZh: '第一天：口水战',
    nameEn: 'Day 1: The Beef',
    descZh: '双路合流 · 第 3 波开后门',
    descEn: 'Merge lane · W3 side path',
    castlePos: CASTLE_POS,
    castleSignPos: CASTLE_SIGN_POS,
    heroStart: { x: 560, y: 348 },
    entryBadges: [
      { x: 56, y: 208 },
      { x: 56, y: 525 },
    ],
    entryMarkers: [
      { x: 62, y: 148, labelZh: '前门大路', labelEn: 'Front Road', unlockWave: 1 },
      { x: 66, y: 462, labelZh: '后门小道', labelEn: 'Side Path', unlockWave: 3 },
    ],
    sampledPaths: SAMPLED_PATHS,
    pads: TOWER_PADS,
    waves: CAMPAIGN_WAVES,
    roadTheme: 'meadow',
    startingGold: INITIAL_GOLD,
  },
  bridge: {
    id: 'bridge',
    bgAsset: 'map-bridge',
    nameZh: '第二天：大翻车',
    nameEn: 'Day 2: Going Viral',
    descZh: '双路包抄 · 第 2 波开南路',
    descEn: 'Crossroads · W2 dual lane',
    castlePos: { x: 1165, y: 348 },
    castleSignPos: { x: 1165, y: 214 },
    gadgetPos: { x: 645, y: 190 },
    heroStart: { x: 645, y: 360 },
    entryBadges: [
      { x: 56, y: 175 },
      { x: 465, y: 68 },
    ],
    entryMarkers: [
      { x: 95, y: 118, labelZh: '北侧石桥', labelEn: 'North Bridge', unlockWave: 1 },
      { x: 555, y: 108, labelZh: '南侧岔路', labelEn: 'South Fork', unlockWave: 2 },
    ],
    sampledPaths: BRIDGE_SAMPLED_PATHS,
    pads: BRIDGE_TOWER_PADS,
    waves: BRIDGE_CAMPAIGN_WAVES,
    roadTheme: 'bridge',
    startingGold: 300,
  },
  furnace: {
    id: 'furnace',
    bgAsset: 'map-furnace',
    nameZh: '第三天：通宵救火',
    nameEn: 'Day 3: 4 AM Panic',
    descZh: '凌晨双线 · 开局两边齐上',
    descEn: 'Night shift · W1 dual lane',
    castlePos: { x: 1165, y: 348 },
    castleSignPos: { x: 1165, y: 214 },
    gadgetPos: { x: 645, y: 352 },
    heroStart: { x: 830, y: 350 },
    entryBadges: [
      { x: 335, y: 68 },
      { x: 665, y: 616 },
    ],
    entryMarkers: [
      { x: 425, y: 110, labelZh: '北线机柜', labelEn: 'North Racks', unlockWave: 1 },
      { x: 755, y: 580, labelZh: '南线通道', labelEn: 'South Tunnel', unlockWave: 1 },
    ],
    sampledPaths: FURNACE_SAMPLED_PATHS,
    pads: FURNACE_TOWER_PADS,
    waves: FURNACE_CAMPAIGN_WAVES,
    roadTheme: 'furnace',
    startingGold: 340,
  },
  studio: {
    id: 'studio',
    bgAsset: 'map-studio',
    nameZh: '第四天：直播洗白',
    nameEn: 'Day 4: Comeback Live',
    descZh: '环岛舞台 · 补光灯控场',
    descEn: 'Studio loop · Spotlight',
    castlePos: { x: 640, y: 355 },
    castleSignPos: { x: 640, y: 221 },
    gadgetPos: { x: 640, y: 505 },
    heroStart: { x: 475, y: 355 },
    entryBadges: [
      { x: 56, y: 165 },
      { x: 1224, y: 535 },
    ],
    entryMarkers: [
      { x: 92, y: 108, labelZh: '主舞台大路', labelEn: 'Main Stage', unlockWave: 1 },
      { x: 1182, y: 588, labelZh: '后台通道', labelEn: 'Backstage', unlockWave: 2 },
    ],
    sampledPaths: STUDIO_SAMPLED_PATHS,
    pads: STUDIO_TOWER_PADS,
    waves: STUDIO_CAMPAIGN_WAVES,
    roadTheme: 'studio',
    startingGold: 360,
  },
  court: {
    id: 'court',
    bgAsset: 'map-court',
    nameZh: '第五天：终极听证',
    nameEn: 'Day 5: The Hearing',
    descZh: '双路合围 · 法务拖延术',
    descEn: 'Grand choke · Fine print',
    castlePos: { x: 655, y: 535 },
    castleSignPos: { x: 655, y: 401 },
    gadgetPos: { x: 655, y: 295 },
    heroStart: { x: 545, y: 350 },
    entryBadges: [
      { x: 175, y: 68 },
      { x: 1125, y: 68 },
    ],
    entryMarkers: [
      { x: 265, y: 108, labelZh: '北侧媒体通道', labelEn: 'Press Ramp', unlockWave: 1 },
      { x: 1035, y: 108, labelZh: '南侧传票步廊', labelEn: 'Subpoena Walk', unlockWave: 1 },
    ],
    sampledPaths: COURT_SAMPLED_PATHS,
    pads: COURT_TOWER_PADS,
    waves: COURT_CAMPAIGN_WAVES,
    roadTheme: 'court',
    startingGold: 390,
  },
  yacht: {
    id: 'yacht',
    bgAsset: 'map-yacht',
    nameZh: '第六天：游艇庆功',
    nameEn: 'Day 6: IPO Yacht',
    descZh: '双梯合流 · 香槟炮击退',
    descEn: 'Twin deck · Champagne wave',
    castlePos: { x: 1155, y: 225 },
    castleSignPos: { x: 1155, y: 91 },
    gadgetPos: { x: 510, y: 360 },
    heroStart: { x: 830, y: 345 },
    entryBadges: [
      { x: 56, y: 520 },
      { x: 685, y: 616 },
    ],
    entryMarkers: [
      { x: 92, y: 460, labelZh: '北舷登船梯', labelEn: 'North Gangway', unlockWave: 1 },
      { x: 780, y: 588, labelZh: '南舷贵宾栈道', labelEn: 'South Pier', unlockWave: 1 },
    ],
    sampledPaths: YACHT_SAMPLED_PATHS,
    pads: YACHT_TOWER_PADS,
    waves: YACHT_CAMPAIGN_WAVES,
    roadTheme: 'yacht',
    startingGold: 420,
  },
  moon: {
    id: 'moon',
    bgAsset: 'map-moon',
    nameZh: '第七天：画饼登月',
    nameEn: 'Day 7: Mars Rocket',
    descZh: '发射场双线 · 火箭试车喷火',
    descEn: 'Launchpad · Thruster blast',
    castlePos: { x: 1165, y: 350 },
    castleSignPos: { x: 1165, y: 216 },
    gadgetPos: { x: 640, y: 352 },
    heroStart: { x: 850, y: 352 },
    entryBadges: [
      { x: 56, y: 165 },
      { x: 56, y: 540 },
    ],
    entryMarkers: [
      { x: 92, y: 106, labelZh: '北侧发射道', labelEn: 'North Launch', unlockWave: 1 },
      { x: 92, y: 482, labelZh: '南侧燃料廊', labelEn: 'South Conduit', unlockWave: 1 },
    ],
    sampledPaths: MOON_SAMPLED_PATHS,
    pads: MOON_TOWER_PADS,
    waves: MOON_CAMPAIGN_WAVES,
    roadTheme: 'moon',
    startingGold: 450,
  },
  meta: {
    id: 'meta',
    bgAsset: 'map-meta',
    nameZh: '第八天：元宇宙',
    nameEn: 'Day 8: Metaverse',
    descZh: '双环算力网 · 拔网线回档',
    descEn: 'VR matrix · Kill-switch',
    castlePos: { x: 1158, y: 480 },
    castleSignPos: { x: 1158, y: 346 },
    gadgetPos: { x: 640, y: 345 },
    heroStart: { x: 845, y: 345 },
    entryBadges: [
      { x: 56, y: 150 },
      { x: 56, y: 535 },
    ],
    entryMarkers: [
      { x: 92, y: 102, labelZh: '北侧元宇宙门', labelEn: 'North Portal', unlockWave: 1 },
      { x: 92, y: 478, labelZh: '南侧算力桥', labelEn: 'South Mesh', unlockWave: 1 },
    ],
    sampledPaths: META_SAMPLED_PATHS,
    pads: META_TOWER_PADS,
    waves: META_CAMPAIGN_WAVES,
    roadTheme: 'meta',
    startingGold: 480,
  },
  casino: {
    id: 'casino',
    bgAsset: 'map-casino',
    nameZh: '第九天：赌城上市',
    nameEn: 'Day 9: Vegas IPO',
    descZh: '双钻轮盘 · 老虎机抽奖',
    descEn: 'Roulette loop · Slot machine',
    castlePos: { x: 1155, y: 515 },
    castleSignPos: { x: 1155, y: 381 },
    gadgetPos: { x: 575, y: 385 },
    heroStart: { x: 885, y: 415 },
    entryBadges: [
      { x: 56, y: 165 },
      { x: 56, y: 545 },
    ],
    entryMarkers: [
      { x: 92, y: 108, labelZh: '北侧筹码廊', labelEn: 'High-Roller Wing', unlockWave: 1 },
      { x: 92, y: 488, labelZh: '南侧红毯厅', labelEn: 'Velvet Hall', unlockWave: 1 },
    ],
    sampledPaths: CASINO_SAMPLED_PATHS,
    pads: CASINO_TOWER_PADS,
    waves: CASINO_CAMPAIGN_WAVES,
    roadTheme: 'casino',
    startingGold: 510,
  },
  olympus: {
    id: 'olympus',
    bgAsset: 'map-olympus',
    nameZh: '第十天：云端封神',
    nameEn: 'Day 10: Cloud Olympus',
    descZh: '神殿终战 · 宙斯全图天雷',
    descEn: 'Final temple · Zeus strikes',
    castlePos: { x: 1155, y: 535 },
    castleSignPos: { x: 1155, y: 401 },
    gadgetPos: { x: 555, y: 352 },
    heroStart: { x: 755, y: 352 },
    entryBadges: [
      { x: 56, y: 152 },
      { x: 825, y: 68 },
    ],
    entryMarkers: [
      { x: 92, y: 102, labelZh: '北侧云端天桥', labelEn: 'Cloud Causeway', unlockWave: 1 },
      { x: 918, y: 108, labelZh: '南侧雷霆神阶', labelEn: 'Thunder Steps', unlockWave: 1 },
    ],
    sampledPaths: OLYMPUS_SAMPLED_PATHS,
    pads: OLYMPUS_TOWER_PADS,
    waves: OLYMPUS_CAMPAIGN_WAVES,
    roadTheme: 'olympus',
    startingGold: 550,
  },
  arctic: {
    id: 'arctic',
    bgAsset: 'map-arctic',
    nameZh: '第十一天：极地避税',
    nameEn: 'Day 11: Tax Glacier',
    descZh: '极光冰原 · 冻结资产控场',
    descEn: 'Ice vault · Asset freeze',
    castlePos: { x: 122, y: 355 },
    castleSignPos: { x: 122, y: 221 },
    gadgetPos: { x: 645, y: 355 },
    heroStart: { x: 340, y: 355 },
    entryBadges: [
      { x: 1224, y: 175 },
      { x: 1224, y: 545 },
    ],
    entryMarkers: [
      { x: 1172, y: 118, labelZh: '北极冰桥', labelEn: 'North Glacier', unlockWave: 1 },
      { x: 1172, y: 488, labelZh: '南极金库道', labelEn: 'Vault Trench', unlockWave: 1 },
    ],
    sampledPaths: ARCTIC_SAMPLED_PATHS,
    pads: ARCTIC_TOWER_PADS,
    waves: ARCTIC_CAMPAIGN_WAVES,
    roadTheme: 'arctic',
    startingGold: 580,
  },
  blackhole: {
    id: 'blackhole',
    bgAsset: 'map-blackhole',
    nameZh: '第十二天：黑洞奇点',
    nameEn: 'Day 12: Singularity',
    descZh: '视界终章 · 引力黑洞吸怪',
    descEn: 'Final rift · Gravity vortex',
    castlePos: { x: 640, y: 355 },
    castleSignPos: { x: 640, y: 221 },
    gadgetPos: { x: 640, y: 495 },
    heroStart: { x: 460, y: 355 },
    entryBadges: [
      { x: 350, y: 68 },
      { x: 1115, y: 616 },
    ],
    entryMarkers: [
      { x: 442, y: 102, labelZh: '北翼视界', labelEn: 'North Horizon', unlockWave: 1 },
      { x: 1012, y: 588, labelZh: '南翼奇点', labelEn: 'South Rift', unlockWave: 1 },
    ],
    sampledPaths: BLACKHOLE_SAMPLED_PATHS,
    pads: BLACKHOLE_TOWER_PADS,
    waves: BLACKHOLE_CAMPAIGN_WAVES,
    roadTheme: 'blackhole',
    startingGold: 620,
  },
};

export const STAGE_ORDER: StageId[] = [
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
  'arctic',
  'blackhole',
];

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

const DAILY_DIFFICULTIES: readonly Difficulty[] = ['normal', 'crunch', 'gdpr'];
const DAILY_MUTATORS: readonly DailyMutatorId[] = [
  'double_vip',
  'drone_swarm',
  'turbo_economy',
];

export function getTodayDailyChallenge(date: Date = new Date()): DailyChallengeConfig {
  const dateKey = getLocalDateKey(date);
  const h1 = fnv1a32(`temu3-daily:${dateKey}`);
  const h2 = fnv1a32(`temu3-hero:${dateKey}:${h1}`);
  const h3 = fnv1a32(`temu3-diff:${dateKey}:${h2}`);
  const h4 = fnv1a32(`temu3-mut:${dateKey}:${h3}`);
  return {
    dateKey,
    stageId: STAGE_ORDER[h1 % STAGE_ORDER.length],
    heroId: HERO_ORDER[h2 % HERO_ORDER.length],
    difficulty: DAILY_DIFFICULTIES[h3 % DAILY_DIFFICULTIES.length],
    mutator: DAILY_MUTATORS[h4 % DAILY_MUTATORS.length],
  };
}

export function getStageConfig(id: StageId): StageConfig {
  return STAGES[id] ?? STAGES.meadow;
}

export function sampleStagePathAt(
  stageId: StageId,
  lane: 0 | 1,
  dist: number,
  laneOffset = 0
): { x: number; y: number; nx: number; ny: number } {
  return samplePathListAt(getStageConfig(stageId).sampledPaths, lane, dist, laneOffset);
}

export function closestStageRoadSample(
  stageId: StageId,
  x: number,
  y: number
): { x: number; y: number; tx: number; ty: number; nx: number; ny: number; distToRoad: number } {
  return closestRoadSampleInPaths(getStageConfig(stageId).sampledPaths, x, y);
}

export function closestPointOnStageRoads(
  stageId: StageId,
  x: number,
  y: number
): { x: number; y: number; distToRoad: number } {
  const s = closestStageRoadSample(stageId, x, y);
  return { x: s.x, y: s.y, distToRoad: s.distToRoad };
}
