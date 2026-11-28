import { assets, type AssetKey } from './assets';
import {
  getTowerStat,
  LOGICAL_H,
  LOGICAL_W,
  type SampledPath,
  type StageConfig,
} from './config';
import type { GameEngine } from './engine';
import { t as translate } from './i18n';
import { drawCanvasIcon, drawCanvasStar, type IconName } from './icons';
import type {
  Enemy,
  FlyingCoin,
  Guard,
  Hero,
  Lang,
  Projectile,
  StageGadgetState,
  TargetingMode,
  Tower,
  Vec2,
  VipUnit,
  WaveBanner,
} from './types';

export interface RenderUIState {
  selectedPadId: string | null;
  hoveredPadId: string | null;
  hoveredGadget?: boolean;
  tutorialPadId?: string | null;
  targetingMode: TargetingMode;
  mouseX: number;
  mouseY: number;
  rallyTowerId: number | null;
  selectedEntity?: { kind: 'enemy' | 'vip'; id: number } | null;
  previewRange?: {
    x: number;
    y: number;
    range: number;
    splashRadius?: number;
    isArtillery?: boolean;
  } | null;
}

interface FireworkRocket {
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  progress: number;
  duration: number;
  palette: 'gold' | 'cyan' | 'violet';
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  twinklePhase: number;
  kind: 'spark' | 'ring' | 'star' | 'bloom';
}

interface DefeatEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  phase: number;
  kind: 'ember' | 'smoke';
  color: string;
}

interface OverlayBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface RoadPebble {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  shade: number;
}

interface GrassTuft {
  x: number;
  y: number;
  scale: number;
  phase: number;
  flip: number;
  tone: number;
}

interface CobbleSlab {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  tone: number;
  moss: boolean;
}

interface RoadLanternPost {
  x: number;
  y: number;
  phase: number;
  side: number;
}

type RoadTheme =
  | 'meadow'
  | 'bridge'
  | 'furnace'
  | 'studio'
  | 'court'
  | 'yacht'
  | 'moon'
  | 'meta'
  | 'casino'
  | 'olympus';

function getRoadTheme(stage: StageConfig): RoadTheme {
  return stage.roadTheme as RoadTheme;
}

interface CasinoBrassInlay {
  x: number;
  y: number;
  ang: number;
  diamond: boolean;
}

interface CasinoMarqueeBulb {
  x: number;
  y: number;
  laneIdx: number;
  order: number;
}

interface CasinoChandelierSparkle {
  baseX: number;
  baseY: number;
  ampX: number;
  ampY: number;
  speedX: number;
  speedY: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  tone: 'gold' | 'champagne' | 'emerald';
}

interface OlympusMarbleSeam {
  x: number;
  y: number;
  ang: number;
  width: number;
  gilded: boolean;
}

interface OlympusCloudMote {
  baseX: number;
  baseY: number;
  driftX: number;
  riseSpeed: number;
  swayAmp: number;
  swaySpeed: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  tone: 'gold' | 'azure' | 'ivory';
}

interface MetaHexSeam {
  x: number;
  y: number;
  ang: number;
  width: number;
  cyan: boolean;
}

interface MetaPortalArch {
  x: number;
  y: number;
  ang: number;
  laneIdx: number;
  phase: number;
}

interface MetaFloatMote {
  baseX: number;
  baseY: number;
  driftX: number;
  riseSpeed: number;
  swayAmp: number;
  swaySpeed: number;
  rotSpeed: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  sides: 3 | 4 | 6;
  palette: 'cyan' | 'magenta' | 'gold';
}

interface MoonBlastSeam {
  x: number;
  y: number;
  ang: number;
  width: number;
  riveted: boolean;
}

interface MoonRunwayLight {
  x: number;
  y: number;
  laneIdx: number;
  order: number;
}

interface MoonStarSpark {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  cyan: boolean;
}

interface MoonLaunchEmber {
  baseX: number;
  baseY: number;
  driftX: number;
  riseSpeed: number;
  swayAmp: number;
  swaySpeed: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  palette: 'amber' | 'gold' | 'cyan';
}

interface StudioCableBand {
  x: number;
  y: number;
  ang: number;
  width: number;
  striped: boolean;
}

interface CourtStanchionPair {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface YachtDeckSeam {
  x: number;
  y: number;
  ang: number;
  width: number;
  goldInlay: boolean;
}

interface YachtCleat {
  x: number;
  y: number;
  ang: number;
}

interface YachtSunsetMote {
  baseX: number;
  baseY: number;
  driftX: number;
  ampY: number;
  swaySpeed: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  tone: 'gold' | 'champagne' | 'aqua';
}

interface FurnacePinchAnchor {
  x: number;
  y: number;
  ang: number;
}

interface FurnaceJunctions {
  pinchCenter: Vec2;
  pinchNorth: FurnacePinchAnchor;
  pinchSouth: FurnacePinchAnchor;
  gateMerge: Vec2;
  mergeNorthLead: FurnacePinchAnchor;
  mergeSouthLead: FurnacePinchAnchor;
}

interface FiberEdgeStrip {
  points: Vec2[];
  laneIdx: number;
  side: number;
  path2d: Path2D | null;
}

interface StageScenery {
  roadPebbles: RoadPebble[];
  grassTufts: GrassTuft[];
  cobbleSlabs: CobbleSlab[];
  lanternPosts: RoadLanternPost[];
  crossingCenter: Vec2 | null;
  furnaceJunctions: FurnaceJunctions | null;
  fiberEdgeStrips: FiberEdgeStrip[];
  studioCables: StudioCableBand[];
  studioPedestalCenter: Vec2 | null;
  courtPlazaCenter: Vec2 | null;
  courtStanchions: CourtStanchionPair[];
  yachtHelipadCenter: Vec2 | null;
  yachtDeckSeams: YachtDeckSeam[];
  yachtCleats: YachtCleat[];
  moonPitCenter: Vec2 | null;
  moonBlastSeams: MoonBlastSeam[];
  moonRunwayLights: MoonRunwayLight[];
  metaNexusCenter: Vec2 | null;
  metaHexSeams: MetaHexSeam[];
  metaPortalArches: MetaPortalArch[];
  casinoRouletteCenter: Vec2 | null;
  casinoBrassInlays: CasinoBrassInlay[];
  casinoMarqueeBulbs: CasinoMarqueeBulb[];
  olympusAltarCenter: Vec2 | null;
  olympusMarbleSeams: OlympusMarbleSeam[];
  combinedRoadPath: Path2D | null;
}

interface StudioDustMote {
  baseX: number;
  baseY: number;
  ampX: number;
  ampY: number;
  speedX: number;
  speedY: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  tone: 'gold' | 'champagne' | 'rose';
}

interface CourtSunMote {
  baseX: number;
  baseY: number;
  driftX: number;
  driftY: number;
  swayAmp: number;
  swaySpeed: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  warm: boolean;
}

interface TwilightFirefly {
  baseX: number;
  baseY: number;
  ampX: number;
  ampY: number;
  speedX: number;
  speedY: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  warmth: number;
}

interface FurnaceSpark {
  baseX: number;
  baseY: number;
  driftX: number;
  riseSpeed: number;
  swayAmp: number;
  swaySpeed: number;
  pulseSpeed: number;
  phase: number;
  radius: number;
  palette: 'cyan' | 'amber' | 'violet';
}

interface CloudShadow {
  baseX: number;
  baseY: number;
  rx: number;
  ry: number;
  speed: number;
  alpha: number;
}

interface RendererSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  kind: 'spark' | 'smoke' | 'star';
}

interface LaserTracer {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  crit: boolean;
}

interface DyingUnit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  key: AssetKey;
  spriteW: number;
  facing: number;
  isBoss: boolean;
  life: number;
  maxLife: number;
}

interface TowerPopAnim {
  age: number;
  duration: number;
  isUpgrade: boolean;
}

interface TrackedProjectile {
  kind: Projectile['kind'];
  startX: number;
  startY: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  crit?: boolean;
  isWhaleBolt?: boolean;
  splashRadius?: number;
}

// Deterministic pseudo-random helper [0, 1) so scenery never jitters
function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Defensive reader for optional melee lungeTimer added by gameplay engine
function getLungeTimer(entity: Enemy | Guard | Hero): number {
  const val = (entity as { lungeTimer?: number }).lungeTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

type LocalHeroId = 'theo' | 'pr_queen' | 'intern' | 'ai_bot' | 'vc_whale';

function getHeroId(hero: Hero): LocalHeroId {
  const id = (hero as { heroId?: string }).heroId;
  return id === 'pr_queen' || id === 'intern' || id === 'ai_bot' || id === 'vc_whale' ? id : 'theo';
}

function getHeroInvulnTimer(hero: Hero): number {
  const val = (hero as { invulnTimer?: number }).invulnTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getHeroTauntTimer(hero: Hero): number {
  const val = (hero as { tauntTimer?: number }).tauntTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getEnemySoakedTimer(enemy: Enemy): number {
  const val = (enemy as { soakedTimer?: number }).soakedTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getEnemyConfusedTimer(enemy: Enemy): number {
  const val = (enemy as { confusedTimer?: number }).confusedTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function isEnemyFlying(enemy: Enemy): boolean {
  return Boolean((enemy as { isFlying?: boolean }).isFlying) || (enemy.kind as string) === 'drone';
}

function getEnemyBurnTimer(enemy: Enemy): number {
  const val = (enemy as { burnTimer?: number }).burnTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getTowerFrozenTimer(tw: Tower): number {
  const val = (tw as { frozenTimer?: number }).frozenTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getTowerSlotFeverTimer(tw: Tower): number {
  const val = (tw as { slotFeverTimer?: number }).slotFeverTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getTowerDiceDebuffTimer(tw: Tower): number {
  const val = (tw as { diceDebuffTimer?: number }).diceDebuffTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function isEnemyDealer(enemy: Enemy): boolean {
  return (enemy.kind as string) === 'dealer';
}

function isEnemyTitan(enemy: Enemy): boolean {
  return (enemy.kind as string) === 'titan';
}

function isTowerOverclocked(tw: Tower): boolean {
  return Boolean((tw as { overclocked?: boolean }).overclocked);
}

function getTowerBeaconSpeedMult(tw: Tower): number {
  const val = (tw as { beaconSpeedMult?: number }).beaconSpeedMult;
  return typeof val === 'number' && Number.isFinite(val) ? val : 1;
}

function getTowerBeaconRangeMult(tw: Tower): number {
  const val = (tw as { beaconRangeMult?: number }).beaconRangeMult;
  return typeof val === 'number' && Number.isFinite(val) ? val : 1;
}

function getEnemyMarkedTimer(enemy: Enemy): number {
  const val = (enemy as { markedTimer?: number }).markedTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getEnemyGlitchedTimer(enemy: Enemy): number {
  const val = (enemy as { glitchedTimer?: number }).glitchedTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function getGuardZapTimer(guard: Guard): number {
  const val = (guard as { zapTimer?: number }).zapTimer;
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

function isHoloGuard(guard: Guard): boolean {
  return (guard.variant as string) === 'holo';
}

type LocalEliteAffix = 'swift' | 'armored' | 'vampiric';

function isEnemyStealth(enemy: Enemy): boolean {
  return (enemy.kind as string) === 'stealth';
}

function isEnemyTanker(enemy: Enemy): boolean {
  return (enemy.kind as string) === 'tanker';
}

function isEnemyCamouflaged(enemy: Enemy): boolean {
  return Boolean((enemy as { camouflaged?: boolean }).camouflaged);
}

function getEnemyEliteAffix(enemy: Enemy): LocalEliteAffix | null {
  const val = (enemy as { eliteAffix?: string }).eliteAffix;
  return val === 'swift' || val === 'armored' || val === 'vampiric' ? val : null;
}

function getEngineCombo(engine: GameEngine): { count: number; timer: number } {
  const raw = engine as unknown as { comboCount?: number; comboTimer?: number };
  const count = typeof raw.comboCount === 'number' && Number.isFinite(raw.comboCount) ? Math.floor(raw.comboCount) : 0;
  const timer = typeof raw.comboTimer === 'number' && Number.isFinite(raw.comboTimer) ? Math.max(0, raw.comboTimer) : 0;
  return { count, timer };
}

// Defensive readers for Round 3 gameplay engine VFX streams
function getFlyingCoins(engine: GameEngine): FlyingCoin[] {
  return Array.isArray(engine.flyingCoins) ? engine.flyingCoins : [];
}

function getWaveBanner(engine: GameEngine): WaveBanner | null {
  const val = engine.waveBanner;
  if (!val || typeof val.timer !== 'number' || val.timer <= 0) return null;
  return val;
}

function boxesOverlap(a: OverlayBox, b: OverlayBox, pad = 3): boolean {
  return !(
    a.x2 + pad <= b.x1 ||
    a.x1 - pad >= b.x2 ||
    a.y2 + pad <= b.y1 ||
    a.y1 - pad >= b.y2
  );
}

function closestPointOnPaths(
  paths: SampledPath[],
  x: number,
  y: number
): { x: number; y: number; distToRoad: number } {
  let bestDist = Infinity;
  let bestX = x;
  let bestY = y;
  for (const path of paths) {
    const pts = path.points;
    for (let i = 0; i < pts.length; i += 2) {
      const p = pts[i];
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestDist) {
        bestDist = d;
        bestX = p.x;
        bestY = p.y;
      }
    }
  }
  return { x: bestX, y: bestY, distToRoad: bestDist };
}

function findCrossingCenter(paths: [SampledPath, SampledPath], stageId: string): Vec2 | null {
  if (stageId !== 'bridge') return null;
  let bestDist = Infinity;
  let bestCenter: Vec2 | null = null;
  const p0 = paths[0].points;
  const p1 = paths[1].points;
  for (let i = 0; i < p0.length; i += 2) {
    const a = p0[i];
    if (a.x < 360 || a.x > 760) continue;
    for (let j = 0; j < p1.length; j += 2) {
      const b = p1[j];
      if (b.x < 360 || b.x > 760) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < bestDist) {
        bestDist = d;
        bestCenter = { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
      }
    }
  }
  if (bestCenter && bestDist < 42) {
    return bestCenter;
  }
  return { x: 555, y: 360 };
}

function tangentAngleAt(pts: Vec2[], idx: number): number {
  const prev = pts[Math.max(0, idx - 2)];
  const next = pts[Math.min(pts.length - 1, idx + 2)];
  return Math.atan2(next.y - prev.y, next.x - prev.x);
}

function findFurnaceJunctions(
  paths: [SampledPath, SampledPath],
  theme: RoadTheme
): FurnaceJunctions | null {
  if (theme !== 'furnace') return null;
  const p0 = paths[0].points;
  const p1 = paths[1].points;

  // Locate central pinch where North Fiber Trunk & South GPU Trench squeeze closest (~390, 352)
  let bestPinchDist = Infinity;
  let bestI = 0;
  let bestJ = 0;
  for (let i = 0; i < p0.length; i += 2) {
    const a = p0[i];
    if (a.x < 290 || a.x > 490) continue;
    for (let j = 0; j < p1.length; j += 2) {
      const b = p1[j];
      if (b.x < 290 || b.x > 490) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < bestPinchDist) {
        bestPinchDist = d;
        bestI = i;
        bestJ = j;
      }
    }
  }

  const northPt = bestPinchDist < Infinity ? p0[bestI] : { x: 380, y: 275 };
  const southPt = bestPinchDist < Infinity ? p1[bestJ] : { x: 400, y: 430 };
  const pinchNorth: FurnacePinchAnchor = {
    x: northPt.x,
    y: northPt.y,
    ang: bestPinchDist < Infinity ? tangentAngleAt(p0, bestI) : 0,
  };
  const pinchSouth: FurnacePinchAnchor = {
    x: southPt.x,
    y: southPt.y,
    ang: bestPinchDist < Infinity ? tangentAngleAt(p1, bestJ) : 0,
  };
  const pinchCenter: Vec2 = {
    x: (pinchNorth.x + pinchSouth.x) * 0.5,
    y: (pinchNorth.y + pinchSouth.y) * 0.5,
  };

  // Locate Castle Gate merge where both lanes converge (~1015, 348)
  let gateMerge: Vec2 = { x: 1015, y: 348 };
  let mergeIdx0 = p0.length - 1;
  let mergeIdx1 = p1.length - 1;
  for (let i = 0; i < p0.length; i++) {
    const a = p0[i];
    if (a.x < 920 || a.x > 1095) continue;
    let closestJ = -1;
    let minD = Infinity;
    for (let j = 0; j < p1.length; j++) {
      const b = p1[j];
      if (b.x < 920 || b.x > 1095) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < minD) {
        minD = d;
        closestJ = j;
      }
    }
    if (closestJ >= 0 && minD < 16) {
      gateMerge = { x: (a.x + p1[closestJ].x) * 0.5, y: (a.y + p1[closestJ].y) * 0.5 };
      mergeIdx0 = i;
      mergeIdx1 = closestJ;
      break;
    }
  }

  const pickLead = (path: SampledPath, mergeIdx: number, fallback: FurnacePinchAnchor): FurnacePinchAnchor => {
    const targetDist = Math.max(0, path.cumDist[mergeIdx] - 62);
    for (let k = mergeIdx; k >= 0; k--) {
      if (path.cumDist[k] <= targetDist) {
        return {
          x: path.points[k].x,
          y: path.points[k].y,
          ang: tangentAngleAt(path.points, k),
        };
      }
    }
    return fallback;
  };

  const mergeNorthLead = pickLead(paths[0], mergeIdx0, { x: 965, y: 306, ang: 0.66 });
  const mergeSouthLead = pickLead(paths[1], mergeIdx1, { x: 965, y: 392, ang: -0.66 });

  return {
    pinchCenter,
    pinchNorth,
    pinchSouth,
    gateMerge,
    mergeNorthLead,
    mergeSouthLead,
  };
}

function buildPolylinePath2D(pts: Vec2[]): Path2D | null {
  if (typeof Path2D === 'undefined' || pts.length < 2) return null;
  const p2d = new Path2D();
  p2d.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    p2d.lineTo(pts[i].x, pts[i].y);
  }
  return p2d;
}

function buildCombinedRoadPath2D(paths: SampledPath[]): Path2D | null {
  if (typeof Path2D === 'undefined') return null;
  const p2d = new Path2D();
  for (const path of paths) {
    const pts = path.points;
    if (pts.length < 2) continue;
    p2d.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      p2d.lineTo(pts[i].x, pts[i].y);
    }
  }
  return p2d;
}

function buildFiberEdgeStrips(
  paths: [SampledPath, SampledPath],
  castleX: number
): FiberEdgeStrip[] {
  const strips: FiberEdgeStrip[] = [];
  const edgeOffset = 23.5;

  for (let laneIdx = 0; laneIdx < paths.length; laneIdx++) {
    const path = paths[laneIdx];
    const otherPts = paths[laneIdx === 0 ? 1 : 0].points;
    const pts = path.points;

    for (const side of [-1, 1]) {
      let current: Vec2[] = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (p.x > castleX - 42) {
          if (current.length >= 2) {
            strips.push({ points: current, laneIdx, side, path2d: buildPolylinePath2D(current) });
          }
          current = [];
          continue;
        }
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const ex = p.x + nx * side * edgeOffset;
        const ey = p.y + ny * side * edgeOffset;

        // Skip curb pixels that overlap inside the other lane's roadway (prevents messy merge crossover)
        let insideOtherRoad = false;
        for (let j = 0; j < otherPts.length; j += 2) {
          const op = otherPts[j];
          const d = Math.hypot(ex - op.x, ey - op.y);
          if (d < 21.5) {
            insideOtherRoad = true;
            break;
          }
        }
        // On the shared Castle Gate straightaway, let Lane 0 own both clean outer fiber curbs
        if (!insideOtherRoad && laneIdx === 1 && p.x > 1005) {
          insideOtherRoad = true;
        }

        if (insideOtherRoad) {
          if (current.length >= 2) {
            strips.push({ points: current, laneIdx, side, path2d: buildPolylinePath2D(current) });
          }
          current = [];
        } else {
          current.push({ x: ex, y: ey });
        }
      }
      if (current.length >= 2) {
        strips.push({ points: current, laneIdx, side, path2d: buildPolylinePath2D(current) });
      }
    }
  }
  return strips;
}

function buildRoadEdgeStrips(
  paths: [SampledPath, SampledPath],
  castleX: number,
  edgeOffset: number
): FiberEdgeStrip[] {
  const strips: FiberEdgeStrip[] = [];

  for (let laneIdx = 0; laneIdx < paths.length; laneIdx++) {
    const path = paths[laneIdx];
    const otherPts = paths[laneIdx === 0 ? 1 : 0].points;
    const pts = path.points;

    for (const side of [-1, 1]) {
      let current: Vec2[] = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (p.x > castleX - 42) {
          if (current.length >= 2) {
            strips.push({ points: current, laneIdx, side, path2d: buildPolylinePath2D(current) });
          }
          current = [];
          continue;
        }
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const ex = p.x + nx * side * edgeOffset;
        const ey = p.y + ny * side * edgeOffset;

        let skipPoint = false;
        for (let j = 0; j < otherPts.length; j += 2) {
          const op = otherPts[j];
          // Avoid messy curb crossover inside other lane OR duplicate strips on merged straightaways
          if (Math.hypot(ex - op.x, ey - op.y) < 22) {
            skipPoint = true;
            break;
          }
          if (laneIdx === 1 && Math.hypot(p.x - op.x, p.y - op.y) < 16) {
            skipPoint = true;
            break;
          }
        }

        if (skipPoint) {
          if (current.length >= 2) {
            strips.push({ points: current, laneIdx, side, path2d: buildPolylinePath2D(current) });
          }
          current = [];
        } else {
          current.push({ x: ex, y: ey });
        }
      }
      if (current.length >= 2) {
        strips.push({ points: current, laneIdx, side, path2d: buildPolylinePath2D(current) });
      }
    }
  }
  return strips;
}

// Painted warm amber lantern positions & alpine waterfall accents on map-bridge.webp (1280x720)
const BRIDGE_PAINTED_LANTERNS: Vec2[] = [
  { x: 235, y: 66 },
  { x: 951, y: 44 },
];
const BRIDGE_WATERFALL_STREAMS: Array<[Vec2, Vec2, Vec2]> = [
  [
    { x: 1246, y: 6 },
    { x: 1222, y: 36 },
    { x: 1196, y: 68 },
  ],
  [
    { x: 1206, y: 60 },
    { x: 1180, y: 92 },
    { x: 1152, y: 122 },
  ],
];

// Deterministic golden twilight fireflies drifting lazily across the EU Audit Canyon
const TWILIGHT_FIREFLIES: TwilightFirefly[] = Array.from({ length: 24 }, (_, i) => ({
  baseX: 70 + hash01(i * 19.7 + 3.1) * (LOGICAL_W - 140),
  baseY: 85 + hash01(i * 31.3 + 7.9) * (LOGICAL_H - 165),
  ampX: 22 + hash01(i * 11.3 + 1.7) * 34,
  ampY: 14 + hash01(i * 23.9 + 5.3) * 24,
  speedX: 0.28 + hash01(i * 7.1 + 9.2) * 0.36,
  speedY: 0.34 + hash01(i * 13.7 + 4.4) * 0.42,
  pulseSpeed: 1.8 + hash01(i * 29.1 + 2.8) * 2.1,
  phase: hash01(i * 41.9 + 6.5) * Math.PI * 2,
  radius: 1.7 + hash01(i * 17.3 + 8.1) * 1.6,
  warmth: hash01(i * 37.1 + 0.9),
}));

// Deterministic 4:00 AM glowing cyan & amber midnight sparks/embers drifting across Stage 3 Server Furnace
const FURNACE_SPARKS: FurnaceSpark[] = Array.from({ length: 30 }, (_, i) => {
  const roll = hash01(i * 43.3 + 1.7);
  const palette: FurnaceSpark['palette'] =
    roll < 0.52 ? 'cyan' : roll < 0.86 ? 'amber' : 'violet';
  return {
    baseX: 48 + hash01(i * 23.1 + 4.2) * (LOGICAL_W - 96),
    baseY: 64 + hash01(i * 37.9 + 8.6) * (LOGICAL_H - 120),
    driftX: (palette === 'amber' ? 10 : 7) + hash01(i * 13.3 + 2.4) * 13,
    riseSpeed: (palette === 'amber' ? 14 : 8) + hash01(i * 19.1 + 6.1) * 13,
    swayAmp: 12 + hash01(i * 29.7 + 3.5) * 20,
    swaySpeed: 0.55 + hash01(i * 11.9 + 5.7) * 0.75,
    pulseSpeed: 2.2 + hash01(i * 31.7 + 9.3) * 2.4,
    phase: hash01(i * 53.1 + 2.2) * Math.PI * 2,
    radius: (palette === 'amber' ? 1.55 : 1.7) + hash01(i * 17.7 + 7.1) * 1.35,
    palette,
  };
});

// Deterministic warm champagne-gold & rose dust motes drifting across Stage 4 Livestream Studio Backlot
const STUDIO_DUST_MOTES: StudioDustMote[] = Array.from({ length: 26 }, (_, i) => {
  const roll = hash01(i * 47.1 + 2.9);
  const tone: StudioDustMote['tone'] =
    roll < 0.55 ? 'gold' : roll < 0.84 ? 'champagne' : 'rose';
  return {
    baseX: 56 + hash01(i * 27.3 + 5.1) * (LOGICAL_W - 112),
    baseY: 72 + hash01(i * 33.7 + 1.8) * (LOGICAL_H - 144),
    ampX: 18 + hash01(i * 15.1 + 6.4) * 30,
    ampY: 12 + hash01(i * 21.9 + 3.2) * 22,
    speedX: 0.22 + hash01(i * 9.7 + 4.1) * 0.3,
    speedY: 0.28 + hash01(i * 17.3 + 8.5) * 0.34,
    pulseSpeed: 1.5 + hash01(i * 29.3 + 7.7) * 2.0,
    phase: hash01(i * 51.7 + 0.6) * Math.PI * 2,
    radius: 1.5 + hash01(i * 13.9 + 9.1) * 1.45,
    tone,
  };
});

// Deterministic golden-hour marble dust motes drifting gently through Stage 5 Courthouse sunbeams
const COURT_SUN_MOTES: CourtSunMote[] = Array.from({ length: 24 }, (_, i) => ({
  baseX: 60 + hash01(i * 31.1 + 2.3) * (LOGICAL_W - 120),
  baseY: 64 + hash01(i * 19.7 + 6.8) * (LOGICAL_H - 128),
  driftX: 8 + hash01(i * 11.3 + 1.5) * 10,
  driftY: 3.5 + hash01(i * 23.7 + 4.9) * 5.5,
  swayAmp: 10 + hash01(i * 37.3 + 7.2) * 16,
  swaySpeed: 0.42 + hash01(i * 13.1 + 8.3) * 0.5,
  pulseSpeed: 1.6 + hash01(i * 41.3 + 3.7) * 1.9,
  phase: hash01(i * 59.1 + 5.4) * Math.PI * 2,
  radius: 1.45 + hash01(i * 17.9 + 2.1) * 1.35,
  warm: hash01(i * 43.7 + 1.2) > 0.35,
}));

// Deterministic warm champagne-gold & sea-breeze shimmer motes drifting across Stage 6 Sunset IPO Yacht
const YACHT_SUNSET_MOTES: YachtSunsetMote[] = Array.from({ length: 26 }, (_, i) => {
  const roll = hash01(i * 53.7 + 4.1);
  const tone: YachtSunsetMote['tone'] =
    roll < 0.52 ? 'gold' : roll < 0.8 ? 'champagne' : 'aqua';
  return {
    baseX: 48 + hash01(i * 29.3 + 3.4) * (LOGICAL_W - 96),
    baseY: 68 + hash01(i * 23.9 + 7.1) * (LOGICAL_H - 136),
    driftX: 9 + hash01(i * 13.7 + 1.9) * 12,
    ampY: 9 + hash01(i * 31.3 + 5.8) * 14,
    swaySpeed: 0.48 + hash01(i * 17.1 + 6.2) * 0.56,
    pulseSpeed: 1.9 + hash01(i * 41.7 + 2.5) * 2.2,
    phase: hash01(i * 61.3 + 8.9) * Math.PI * 2,
    radius: 1.45 + hash01(i * 19.3 + 3.7) * 1.35,
    tone,
  };
});

// Deterministic twinkling deep-space starlight sparkles near top sky corners & upper rim on Day 7 Launchpad
const MOON_STAR_SPARKS: MoonStarSpark[] = Array.from({ length: 28 }, (_, i) => {
  const corner = i % 3;
  const x =
    corner === 0
      ? 18 + hash01(i * 31.7 + 1.3) * 340
      : corner === 1
        ? LOGICAL_W - 358 + hash01(i * 37.9 + 4.1) * 340
        : 360 + hash01(i * 43.1 + 7.7) * 560;
  const y = 10 + hash01(i * 23.3 + 2.9) * (corner === 2 ? 68 : 106);
  return {
    x,
    y,
    radius: 1.4 + hash01(i * 19.1 + 5.2) * 2.1,
    speed: 1.9 + hash01(i * 29.7 + 8.4) * 2.7,
    phase: hash01(i * 53.3 + 0.7) * Math.PI * 2,
    cyan: hash01(i * 41.1 + 6.3) > 0.56,
  };
});

// Deterministic drifting warm desert/rocket ember sparks across Day 7 Midnight Launchpad
const MOON_LAUNCH_EMBERS: MoonLaunchEmber[] = Array.from({ length: 28 }, (_, i) => {
  const roll = hash01(i * 47.9 + 3.3);
  const palette: MoonLaunchEmber['palette'] =
    roll < 0.48 ? 'amber' : roll < 0.8 ? 'gold' : 'cyan';
  return {
    baseX: 44 + hash01(i * 27.1 + 2.1) * (LOGICAL_W - 88),
    baseY: 66 + hash01(i * 39.7 + 5.6) * (LOGICAL_H - 124),
    driftX: (palette === 'cyan' ? 7 : 11) + hash01(i * 13.9 + 1.4) * 13,
    riseSpeed: (palette === 'cyan' ? 9 : 15) + hash01(i * 21.3 + 4.8) * 14,
    swayAmp: 10 + hash01(i * 31.1 + 6.2) * 18,
    swaySpeed: 0.52 + hash01(i * 15.7 + 7.5) * 0.68,
    pulseSpeed: 2.1 + hash01(i * 35.3 + 3.9) * 2.5,
    phase: hash01(i * 67.1 + 2.4) * Math.PI * 2,
    radius: (palette === 'amber' ? 1.65 : 1.5) + hash01(i * 17.3 + 8.1) * 1.35,
    palette,
  };
});

// Deterministic drifting neon cyan/magenta floating wireframe polyhedron light motes on Day 8 Metaverse Sanctuary
const META_FLOAT_MOTES: MetaFloatMote[] = Array.from({ length: 30 }, (_, i) => {
  const roll = hash01(i * 51.3 + 4.7);
  const palette: MetaFloatMote['palette'] =
    roll < 0.48 ? 'cyan' : roll < 0.88 ? 'magenta' : 'gold';
  const sides: 3 | 4 | 6 = i % 3 === 0 ? 4 : i % 3 === 1 ? 6 : 3;
  return {
    baseX: 40 + hash01(i * 29.7 + 1.9) * (LOGICAL_W - 80),
    baseY: 56 + hash01(i * 41.3 + 6.2) * (LOGICAL_H - 112),
    driftX: (palette === 'cyan' ? 9 : -8) + (hash01(i * 17.9 + 2.5) - 0.5) * 14,
    riseSpeed: 7 + hash01(i * 23.1 + 5.1) * 12,
    swayAmp: 10 + hash01(i * 33.7 + 7.4) * 18,
    swaySpeed: 0.45 + hash01(i * 13.3 + 4.8) * 0.65,
    rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.45 + hash01(i * 19.7 + 3.1) * 0.9),
    pulseSpeed: 1.9 + hash01(i * 37.9 + 8.2) * 2.4,
    phase: hash01(i * 61.7 + 1.3) * Math.PI * 2,
    radius: 3.1 + hash01(i * 21.3 + 6.9) * 3.4,
    sides,
    palette,
  };
});

// Deterministic gentle drifting golden casino chandelier sparkles on Day 9 Vegas IPO Casino
const CASINO_CHANDELIER_SPARKLES: CasinoChandelierSparkle[] = Array.from({ length: 28 }, (_, i) => {
  const roll = hash01(i * 57.1 + 3.4);
  const tone: CasinoChandelierSparkle['tone'] =
    roll < 0.54 ? 'gold' : roll < 0.84 ? 'champagne' : 'emerald';
  return {
    baseX: 46 + hash01(i * 31.3 + 2.7) * (LOGICAL_W - 92),
    baseY: 54 + hash01(i * 43.7 + 6.1) * (LOGICAL_H - 108),
    ampX: 16 + hash01(i * 19.3 + 4.8) * 26,
    ampY: 11 + hash01(i * 23.1 + 1.9) * 18,
    speedX: 0.24 + hash01(i * 11.7 + 5.2) * 0.34,
    speedY: 0.30 + hash01(i * 17.9 + 3.6) * 0.36,
    pulseSpeed: 2.0 + hash01(i * 37.3 + 7.4) * 2.4,
    phase: hash01(i * 61.1 + 2.3) * Math.PI * 2,
    radius: 1.8 + hash01(i * 13.7 + 8.5) * 1.9,
    tone,
  };
});

// Deterministic floating golden cloud-dust motes & azure-ivory celestial glints on Day 10 Cloud Olympus
const OLYMPUS_CLOUD_MOTES: OlympusCloudMote[] = Array.from({ length: 30 }, (_, i) => {
  const roll = hash01(i * 63.7 + 1.9);
  const tone: OlympusCloudMote['tone'] =
    roll < 0.5 ? 'gold' : roll < 0.8 ? 'azure' : 'ivory';
  return {
    baseX: 42 + hash01(i * 29.1 + 4.3) * (LOGICAL_W - 84),
    baseY: 52 + hash01(i * 37.3 + 7.8) * (LOGICAL_H - 104),
    driftX: 9 + hash01(i * 15.7 + 2.1) * 11,
    riseSpeed: 6 + hash01(i * 21.9 + 5.4) * 9,
    swayAmp: 11 + hash01(i * 33.1 + 3.9) * 16,
    swaySpeed: 0.42 + hash01(i * 13.9 + 6.7) * 0.52,
    pulseSpeed: 1.8 + hash01(i * 41.9 + 1.6) * 2.1,
    phase: hash01(i * 71.3 + 4.5) * Math.PI * 2,
    radius: 1.7 + hash01(i * 17.1 + 9.2) * 1.8,
    tone,
  };
});

// Exact waypoints along the painted top-left brook on map-meadow.webp (1280x720)
const BROOK_UPPER_PTS: Vec2[] = [
  { x: 204, y: 4 },
  { x: 212, y: 26 },
  { x: 206, y: 52 },
];
const BROOK_MID_PTS: Vec2[] = [
  { x: 194, y: 76 },
  { x: 164, y: 94 },
  { x: 132, y: 112 },
];
const BROOK_LOWER_PTS: Vec2[] = [
  { x: 116, y: 138 },
  { x: 82, y: 156 },
  { x: 42, y: 170 },
];
const BROOK_FALLS: Array<{ x: number; y: number; w: number; h: number }> = [
  { x: 204, y: 63, w: 22, h: 15 },
  { x: 125, y: 124, w: 24, h: 16 },
];

const CLOUD_SHADOWS: CloudShadow[] = [
  { baseX: 180, baseY: 165, rx: 190, ry: 72, speed: 11, alpha: 0.085 },
  { baseX: 740, baseY: 320, rx: 235, ry: 88, speed: 8.5, alpha: 0.075 },
  { baseX: 1220, baseY: 545, rx: 210, ry: 78, speed: 13, alpha: 0.08 },
  { baseX: 480, baseY: 610, rx: 170, ry: 62, speed: 9.5, alpha: 0.065 },
];

export class GameRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  private sceneryCache = new Map<string, StageScenery>();

  // Offscreen static stage terrain cache: keyed by (stage.id, canvas.width, canvas.height, bgLoadedFlag)
  private staticCache: HTMLCanvasElement | null = null;
  private staticCacheCtx: CanvasRenderingContext2D | null = null;
  private staticCacheKey = '';

  // Pre-baked micro-sprite caches (eliminates per-frame radial gradients & software ctx.filter fallbacks)
  private glowSpriteCache = new Map<string, HTMLCanvasElement>();
  private whiteSpriteCache = new Map<AssetKey, HTMLCanvasElement>();

  // Lightweight renderer-only VFX state (auto-resets on game restart)
  private lastEngineTime = 0;
  private lastWallMs = 0;
  private uiAnimTime = 0;
  private prevEnemyFlash = new Map<number, number>();
  private prevProjectiles = new Map<number, TrackedProjectile>();
  private bossHpTrails = new Map<number, number>();
  private bossBannerY = 60;
  private cachedTargetBannerY = 60;
  private lastBannerMeasureMs = -1000;
  private lastToastHidden: boolean | null = null;
  private lastBannerCanvasW = 0;
  private lastBannerCanvasH = 0;
  private toastEl: HTMLElement | null = null;
  private hudTopEl: HTMLElement | null = null;
  private sparks: RendererSpark[] = [];
  private laserTracers: LaserTracer[] = [];
  private prevStepHalf = new Map<string, number>();
  private prevEnemiesSnap = new Map<
    number,
    { x: number; y: number; kind: Enemy['kind']; isBoss: boolean; facing: number; radius: number }
  >();
  private dyingUnits: DyingUnit[] = [];
  private seenTowerLevels = new Map<number, number>();
  private seenTowerOverclock = new Set<number>();
  private towerPops = new Map<number, TowerPopAnim>();
  private prevComboCount = 0;
  private comboPopTimer = 0;

  // Victory fireworks & Defeat ember stage-end FX state (ticks on wall clock so modals stay alive)
  private stageFxMode: 'none' | 'victory' | 'defeat' = 'none';
  private fireworkCooldown = 0;
  private fireworkRockets: FireworkRocket[] = [];
  private fireworkSparks: FireworkSpark[] = [];
  private defeatEmbers: DefeatEmber[] = [];
  private emberSpawnAcc = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not initialize 2D context');
    this.ctx = ctx;
    if (typeof document !== 'undefined') {
      this.toastEl = document.getElementById('banner-toast');
      this.hudTopEl = document.getElementById('hud-top');
    }
  }

  private getGlowSprite(
    key: string,
    size: number,
    stops: ReadonlyArray<[number, string]>,
    innerFrac = 0
  ): HTMLCanvasElement | null {
    const cached = this.glowSpriteCache.get(key);
    if (cached) return cached;
    if (typeof document === 'undefined' || size <= 0) return null;

    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    if (!gctx) return null;

    const half = size * 0.5;
    const grad = gctx.createRadialGradient(half, half, half * innerFrac, half, half, half);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    this.glowSpriteCache.set(key, c);
    return c;
  }

  private getWhiteSprite(key: AssetKey, img: HTMLImageElement): HTMLCanvasElement | null {
    const cached = this.whiteSpriteCache.get(key);
    if (cached) return cached;
    if (typeof document === 'undefined' || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
      return null;
    }

    const isStrip = img.naturalWidth >= img.naturalHeight * 3;
    const maxDim = isStrip ? 512 : 192;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const sctx = c.getContext('2d');
    if (!sctx) return null;

    sctx.drawImage(img, 0, 0, w, h);
    sctx.globalCompositeOperation = 'source-in';
    sctx.fillStyle = '#ffffff';
    sctx.fillRect(0, 0, w, h);
    sctx.globalCompositeOperation = 'source-over';
    this.whiteSpriteCache.set(key, c);
    return c;
  }

  private drawHitFlashOverlay(
    key: AssetKey,
    img: HTMLImageElement | null,
    x: number,
    y: number,
    w: number,
    h: number,
    hitFlash: number,
    threshold: number,
    srcRect?: { sx: number; sy: number; sw: number; sh: number }
  ): void {
    if (hitFlash <= threshold || !img) return;
    const ctx = this.ctx;
    const flashAlpha = Math.min(0.76, Math.max(0.18, (hitFlash - threshold * 0.6) * 0.92));
    const white = this.getWhiteSprite(key, img);
    if (white) {
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * flashAlpha;
      if (srcRect && img.naturalWidth > 0 && img.naturalHeight > 0) {
        const rx = white.width / img.naturalWidth;
        const ry = white.height / img.naturalHeight;
        ctx.drawImage(
          white,
          srcRect.sx * rx,
          srcRect.sy * ry,
          srcRect.sw * rx,
          srcRect.sh * ry,
          x,
          y,
          w,
          h
        );
      } else {
        ctx.drawImage(white, x, y, w, h);
      }
      ctx.globalAlpha = prevAlpha;
      return;
    }
    // Lightweight fallback flash halo if offscreen canvas is unavailable
    const cx = x + w * 0.5;
    const cy = y + h * 0.52;
    const rx = w * 0.36;
    const ry = h * 0.36;
    const prevAlpha = ctx.globalAlpha;
    ctx.globalAlpha = prevAlpha * flashAlpha * 0.65;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = prevAlpha;
  }

  private emitFootDust(
    unitTag: string,
    x: number,
    y: number,
    walkPhase: number,
    moveDir: number,
    theme: RoadTheme,
    heavy = false
  ): void {
    const stepIdx = Math.floor(walkPhase / Math.PI);
    const prev = this.prevStepHalf.get(unitTag);
    this.prevStepHalf.set(unitTag, stepIdx);
    if (prev === undefined || prev === stepIdx) return;

    const dustColor =
      theme === 'furnace'
        ? 'rgba(125, 211, 252, 0.42)'
        : theme === 'studio'
          ? 'rgba(251, 191, 36, 0.36)'
          : theme === 'court'
            ? 'rgba(245, 240, 224, 0.56)'
            : theme === 'yacht'
              ? 'rgba(254, 243, 199, 0.54)'
              : theme === 'moon'
                ? 'rgba(148, 163, 184, 0.44)'
                : theme === 'meta'
                  ? 'rgba(232, 121, 249, 0.44)'
                  : theme === 'casino'
                    ? 'rgba(253, 224, 71, 0.46)'
                    : theme === 'olympus'
                      ? 'rgba(224, 242, 254, 0.56)'
                      : theme === 'bridge'
                        ? 'rgba(203, 213, 225, 0.48)'
                        : 'rgba(217, 198, 159, 0.58)';
    const count = heavy ? 3 : 1;
    for (let i = 0; i < count; i++) {
      this.pushSpark({
        x: x - moveDir * (4 + Math.random() * 6) + (Math.random() - 0.5) * (heavy ? 12 : 5),
        y: y + 1 + (Math.random() - 0.5) * 3,
        vx: -moveDir * (14 + Math.random() * 18) + (Math.random() - 0.5) * 10,
        vy: -(8 + Math.random() * (heavy ? 18 : 11)),
        size: (heavy ? 4.4 : 2.8) + Math.random() * (heavy ? 2.4 : 1.5),
        color: dustColor,
        life: 0.22 + Math.random() * 0.14,
        maxLife: 0.36,
        kind: 'smoke',
      });
    }
  }

  private getWalkStripFrame(walkKey: AssetKey, walkPhase: number): {
    img: HTMLImageElement;
    frameIdx: number;
    sx: number;
    sy: number;
    sw: number;
    sh: number;
  } | null {
    const img = assets.get(walkKey);
    if (!img || !img.complete || img.naturalWidth < img.naturalHeight * 3.2 || img.naturalHeight <= 0) {
      return null;
    }
    const frames = 4;
    const sw = img.naturalWidth / frames;
    const sh = img.naturalHeight;
    const norm = ((walkPhase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const frameIdx = Math.floor((norm / (Math.PI * 2)) * frames) % frames;
    return { img, frameIdx, sx: frameIdx * sw, sy: 0, sw, sh };
  }

  private drawTutorialBeacon(engine: GameEngine, ui: RenderUIState): void {
    const padId = ui.tutorialPadId;
    if (!padId || ui.selectedPadId === padId) return;
    if (engine.towers.some((tw) => tw.padId === padId)) return;
    const pad = engine.getStage().pads.find((p) => p.id === padId);
    if (!pad) return;

    const ctx = this.ctx;
    const t = this.uiAnimTime;
    const pulse = (t * 1.45) % 1;
    const bob = Math.sin(t * 5.2) * 5;

    ctx.save();
    ctx.translate(pad.x, pad.y);

    // Expanding outer ripple ring
    ctx.strokeStyle = `rgba(250, 204, 21, ${(1 - pulse) * 0.85})`;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 34 + pulse * 26, 20 + pulse * 15, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Inner glowing gold ring
    ctx.strokeStyle = '#fde047';
    ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 2, 35, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bouncing golden chevron arrow pointing straight at the pad
    const ay = -42 + bob;
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, ay + 14);
    ctx.lineTo(-12, ay);
    ctx.lineTo(-5, ay);
    ctx.lineTo(-5, ay - 12);
    ctx.lineTo(5, ay - 12);
    ctx.lineTo(5, ay);
    ctx.lineTo(12, ay);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  private drawCenteredIconLabel(
    icon: IconName,
    text: string,
    cx: number,
    cy: number,
    opts: {
      iconSize: number;
      iconColor: string;
      textColor: string;
      font: string;
      gap?: number;
      strokeWidth?: number;
      iconFill?: string;
      textStrokeColor?: string;
      textStrokeWidth?: number;
      textOffsetY?: number;
      maxTextWidth?: number;
    }
  ): void {
    const ctx = this.ctx;
    const gap = text ? (opts.gap ?? 4) : 0;
    ctx.save();
    ctx.setLineDash([]);
    ctx.font = opts.font;
    const rawTextW = text ? ctx.measureText(text).width : 0;
    const textW = opts.maxTextWidth ? Math.min(rawTextW, opts.maxTextWidth) : rawTextW;
    const totalW = opts.iconSize + gap + textW;
    const startX = cx - totalW / 2;
    drawCanvasIcon(
      ctx,
      icon,
      startX + opts.iconSize / 2,
      cy,
      opts.iconSize,
      opts.iconColor,
      opts.strokeWidth ?? 2.2,
      opts.iconFill
    );
    if (text) {
      const textX = startX + opts.iconSize + gap;
      const textY = cy + (opts.textOffsetY ?? 0.5);
      ctx.font = opts.font;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      if (opts.textStrokeColor) {
        ctx.strokeStyle = opts.textStrokeColor;
        ctx.lineWidth = opts.textStrokeWidth ?? 2.5;
        ctx.lineJoin = 'round';
        if (opts.maxTextWidth) {
          ctx.strokeText(text, textX, textY, opts.maxTextWidth);
        } else {
          ctx.strokeText(text, textX, textY);
        }
      }
      ctx.fillStyle = opts.textColor;
      if (opts.maxTextWidth) {
        ctx.fillText(text, textX, textY, opts.maxTextWidth);
      } else {
        ctx.fillText(text, textX, textY);
      }
    }
    ctx.restore();
  }

  private getTargetBossBannerY(force = false): number {
    if (typeof document !== 'undefined') {
      if (!this.toastEl) this.toastEl = document.getElementById('banner-toast');
      if (!this.hudTopEl) this.hudTopEl = document.getElementById('hud-top');
    }
    const toastHidden = this.toastEl ? this.toastEl.classList.contains('hidden') : true;
    const sizeChanged =
      this.canvas.width !== this.lastBannerCanvasW || this.canvas.height !== this.lastBannerCanvasH;
    if (
      !force &&
      !sizeChanged &&
      toastHidden === this.lastToastHidden &&
      this.lastWallMs - this.lastBannerMeasureMs < 250
    ) {
      return this.cachedTargetBannerY;
    }

    const cRect = this.canvas.getBoundingClientRect?.();
    let minTop = 60;
    if (cRect && cRect.height > 0 && this.hudTopEl) {
      const hRect = this.hudTopEl.getBoundingClientRect();
      if (hRect.height > 0) {
        const hudLogicalBottom = ((hRect.bottom - cRect.top) / cRect.height) * LOGICAL_H;
        minTop = Math.max(58, Math.min(125, Math.ceil(hudLogicalBottom + 6)));
      }
    }
    let result = minTop;
    if (this.toastEl && !toastHidden) {
      if (cRect && cRect.height > 0) {
        const tRect = this.toastEl.getBoundingClientRect();
        if (tRect.height > 0) {
          const toastLogicalBottom = ((tRect.bottom - cRect.top) / cRect.height) * LOGICAL_H;
          result = Math.max(minTop, Math.min(175, Math.ceil(toastLogicalBottom + 8)));
        } else {
          result = Math.max(minTop, 100);
        }
      } else {
        result = Math.max(minTop, 100);
      }
    }

    this.cachedTargetBannerY = result;
    this.lastBannerMeasureMs = this.lastWallMs;
    this.lastToastHidden = toastHidden;
    this.lastBannerCanvasW = this.canvas.width;
    this.lastBannerCanvasH = this.canvas.height;
    return result;
  }

  private getStageScenery(stage: StageConfig): StageScenery {
    const cached = this.sceneryCache.get(stage.id);
    if (cached) return cached;

    const roadPebbles: RoadPebble[] = [];
    const grassTufts: GrassTuft[] = [];
    const cobbleSlabs: CobbleSlab[] = [];
    const lanternPosts: RoadLanternPost[] = [];
    const studioCables: StudioCableBand[] = [];
    const courtStanchions: CourtStanchionPair[] = [];
    const yachtDeckSeams: YachtDeckSeam[] = [];
    const yachtCleats: YachtCleat[] = [];
    const moonBlastSeams: MoonBlastSeam[] = [];
    const moonRunwayLights: MoonRunwayLight[] = [];
    const metaHexSeams: MetaHexSeam[] = [];
    const metaPortalArches: MetaPortalArch[] = [];
    const casinoBrassInlays: CasinoBrassInlay[] = [];
    const casinoMarqueeBulbs: CasinoMarqueeBulb[] = [];
    const olympusMarbleSeams: OlympusMarbleSeam[] = [];
    const theme = getRoadTheme(stage);
    const crossingCenter = findCrossingCenter(stage.sampledPaths, stage.id);
    const furnaceJunctions = findFurnaceJunctions(stage.sampledPaths, theme);
    const studioPedestalCenter: Vec2 | null = theme === 'studio' ? { x: 620, y: 355 } : null;
    const courtPlazaCenter: Vec2 | null = theme === 'court' ? { x: 490, y: 355 } : null;
    const yachtHelipadCenter: Vec2 | null = theme === 'yacht' ? { x: 550, y: 355 } : null;
    const moonPitCenter: Vec2 | null = theme === 'moon' ? { x: 575, y: 355 } : null;
    const metaNexusCenter: Vec2 | null = theme === 'meta' ? { x: 570, y: 355 } : null;
    const casinoRouletteCenter: Vec2 | null = theme === 'casino' ? { x: 565, y: 355 } : null;
    const olympusAltarCenter: Vec2 | null = theme === 'olympus' ? { x: 565, y: 355 } : null;
    const fiberEdgeStrips =
      theme === 'furnace'
        ? buildFiberEdgeStrips(stage.sampledPaths, stage.castlePos.x)
        : theme === 'studio' ||
            theme === 'yacht' ||
            theme === 'moon' ||
            theme === 'meta' ||
            theme === 'casino' ||
            theme === 'olympus'
          ? buildRoadEdgeStrips(stage.sampledPaths, stage.castlePos.x, 24.5)
          : [];

    // Precompute deterministic road pebbles & stone flecks (exact Stage 1 meadow recipe preserved!)
    let seed = 1;
    for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
      const path = stage.sampledPaths[pIdx];
      for (let i = 2; i < path.points.length - 1; i += 3) {
        const pt = path.points[i];
        const next = path.points[Math.min(path.points.length - 1, i + 1)];
        const ang = Math.atan2(next.y - pt.y, next.x - pt.x);
        const nx = -Math.sin(ang);
        const ny = Math.cos(ang);

        const off = (hash01(seed++) - 0.5) * 34;
        const px = pt.x + nx * off;
        const py = pt.y + ny * off;
        if (px < 0 || px > stage.castlePos.x - 55) continue;

        roadPebbles.push({
          x: px,
          y: py,
          rx: 2.6 + hash01(seed++) * 3.6,
          ry: 1.6 + hash01(seed++) * 2.1,
          rot: ang + (hash01(seed++) - 0.5) * 0.9,
          shade: hash01(seed++),
        });
      }
    }

    // Precompute deterministic grass / highland heather tufts flanking road shoulders
    let gSeed = 500;
    for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
      const path = stage.sampledPaths[pIdx];
      for (let i = 4; i < path.points.length - 4; i += 4) {
        const pt = path.points[i];
        const next = path.points[Math.min(path.points.length - 1, i + 1)];
        const ang = Math.atan2(next.y - pt.y, next.x - pt.x);
        const nx = -Math.sin(ang);
        const ny = Math.cos(ang);

        for (const side of [-1, 1]) {
          if (hash01(gSeed++) < 0.34) continue;
          const distOut = 32 + hash01(gSeed++) * 10;
          const gx = pt.x + nx * side * distOut + (hash01(gSeed++) - 0.5) * 6;
          const gy = pt.y + ny * side * distOut + (hash01(gSeed++) - 0.5) * 6;

          if (gx < 26 || gx > stage.castlePos.x - 95 || gy < 62 || gy > LOGICAL_H - 48) continue;
          if (closestPointOnPaths(stage.sampledPaths, gx, gy).distToRoad < 29) continue;
          const nearPad = stage.pads.some((pad) => Math.hypot(pad.x - gx, pad.y - gy) < 46);
          if (nearPad) continue;

          grassTufts.push({
            x: gx,
            y: gy,
            scale: 0.78 + hash01(gSeed++) * 0.45,
            phase: hash01(gSeed++) * Math.PI * 2,
            flip: hash01(gSeed++) > 0.5 ? 1 : -1,
            tone: hash01(gSeed++),
          });
        }
      }
    }

    // Bespoke Stage 2 ('bridge' — EU Audit Canyon) weathered flagstones & roadside lantern posts
    if (stage.roadTheme === 'bridge') {
      let cSeed = 1200;
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSlabDist = 14;
        let rowToggle = 0;
        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          if (d < nextSlabDist) continue;
          nextSlabDist = d + 20 + hash01(cSeed++) * 5;
          rowToggle++;

          const pt = path.points[i];
          if (pt.x < -12 || pt.x > stage.castlePos.x - 56) continue;
          if (
            crossingCenter &&
            Math.hypot(pt.x - crossingCenter.x, pt.y - crossingCenter.y) < 47
          ) {
            continue;
          }

          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);

          // 2 staggered courses of weathered EU cobblestone flagstones across road width
          const offsets = rowToggle % 2 === 0 ? [-11, 10.5] : [-12.5, 0, 12.5];
          for (const latOff of offsets) {
            const jitterT = (hash01(cSeed++) - 0.5) * 3.2;
            const sx = pt.x + nx * latOff + Math.cos(ang) * jitterT;
            const sy = pt.y + ny * latOff + Math.sin(ang) * jitterT;
            if (
              crossingCenter &&
              Math.hypot(sx - crossingCenter.x, sy - crossingCenter.y) < 44
            ) {
              continue;
            }
            cobbleSlabs.push({
              x: sx,
              y: sy,
              w: offsets.length === 2 ? 14.5 + hash01(cSeed++) * 4.5 : 11 + hash01(cSeed++) * 4,
              h: offsets.length === 2 ? 9.5 + hash01(cSeed++) * 3.5 : 8 + hash01(cSeed++) * 3,
              rot: ang + (hash01(cSeed++) - 0.5) * 0.14,
              tone: hash01(cSeed++),
              moss: Math.abs(latOff) >= 10 && hash01(cSeed++) < 0.22,
            });
          }
        }
      }

      // Place warm amber wrought-iron lantern posts cleanly along road bends & X-crossing shoulders
      let lSeed = 2400;
      const tryPlaceLantern = (lx: number, ly: number, side: number): boolean => {
        if (lx < 115 || lx > stage.castlePos.x - 125 || ly < 92 || ly > LOGICAL_H - 76) return false;
        if (closestPointOnPaths(stage.sampledPaths, lx, ly).distToRoad < 33) return false;
        if (stage.pads.some((pad) => Math.hypot(pad.x - lx, pad.y - ly) < 58)) return false;
        if (stage.entryMarkers.some((m) => Math.hypot(m.x - lx, m.y - ly) < 70)) return false;
        if (lanternPosts.some((p) => Math.hypot(p.x - lx, p.y - ly) < 150)) return false;
        lanternPosts.push({
          x: lx,
          y: ly,
          phase: hash01(lSeed++) * Math.PI * 2,
          side,
        });
        return true;
      };

      // Anchor 2 welcoming lantern posts flanking the central X-Crossing stone plaza if clear
      if (crossingCenter) {
        tryPlaceLantern(crossingCenter.x - 66, crossingCenter.y - 6, -1);
        tryPlaceLantern(crossingCenter.x + 68, crossingCenter.y - 4, 1);
      }

      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        for (let i = 10; i < path.points.length - 10; i += 9) {
          if (lanternPosts.length >= 8) break;
          const pt = path.points[i];
          const prev = path.points[i - 4];
          const next = path.points[i + 4];
          const a1 = Math.atan2(pt.y - prev.y, pt.x - prev.x);
          const a2 = Math.atan2(next.y - pt.y, next.x - pt.x);
          let turn = Math.abs(a2 - a1);
          if (turn > Math.PI) turn = Math.PI * 2 - turn;
          // Prefer bends and evenly spaced stretches
          if (turn < 0.08 && i % 27 !== 10) continue;

          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);
          const prefSide = (pIdx + i) % 2 === 0 ? -1 : 1;
          for (const side of [prefSide, -prefSide]) {
            const distOut = 38;
            if (tryPlaceLantern(pt.x + nx * side * distOut, pt.y + ny * side * distOut, side)) {
              break;
            }
          }
        }
      }
    }

    // Bespoke Stage 3 ('furnace' — 4 AM Server Furnace) beveled obsidian circuit-stone slabs & fiber beacon pylons
    if (theme === 'furnace') {
      let fSeed = 3600;
      const gateMerge = furnaceJunctions?.gateMerge ?? { x: 1015, y: 348 };
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSlabDist = 16;
        let rowToggle = 0;
        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          if (d < nextSlabDist) continue;
          nextSlabDist = d + 22 + hash01(fSeed++) * 4;
          rowToggle++;

          const pt = path.points[i];
          if (pt.x < -10 || pt.x > stage.castlePos.x - 54) continue;
          // Avoid duplicating slabs on Lane 1 once merged into the Castle Gate straightaway
          if (pIdx === 1 && pt.x > gateMerge.x - 14) continue;
          // Keep circular clearing crisp around octagonal Castle Gate merge server plate
          if (Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 35) continue;

          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);

          const offsets = rowToggle % 2 === 0 ? [-10.5, 10.5] : [-12, 0, 12];
          for (const latOff of offsets) {
            const jitterT = (hash01(fSeed++) - 0.5) * 2.2;
            const sx = pt.x + nx * latOff + Math.cos(ang) * jitterT;
            const sy = pt.y + ny * latOff + Math.sin(ang) * jitterT;
            if (Math.hypot(sx - gateMerge.x, sy - gateMerge.y) < 33) continue;
            cobbleSlabs.push({
              x: sx,
              y: sy,
              w: offsets.length === 2 ? 16 + hash01(fSeed++) * 3.5 : 12 + hash01(fSeed++) * 3,
              h: offsets.length === 2 ? 9.5 + hash01(fSeed++) * 2.5 : 8 + hash01(fSeed++) * 2.5,
              rot: ang + (hash01(fSeed++) - 0.5) * 0.06,
              tone: hash01(fSeed++),
              // Reuse moss flag to mark subtle inlaid cyan/violet micro-circuit slabs
              moss: hash01(fSeed++) < 0.24,
            });
          }
        }
      }

      // Place sleek obsidian fiber-optic beacon pylons along Stage 3 bends & central pinch shoulders
      let pSeed = 4800;
      const tryPlacePylon = (lx: number, ly: number, side: number): boolean => {
        if (lx < 110 || lx > stage.castlePos.x - 120 || ly < 88 || ly > LOGICAL_H - 72) return false;
        if (closestPointOnPaths(stage.sampledPaths, lx, ly).distToRoad < 34) return false;
        if (stage.pads.some((pad) => Math.hypot(pad.x - lx, pad.y - ly) < 58)) return false;
        if (stage.entryMarkers.some((m) => Math.hypot(m.x - lx, m.y - ly) < 72)) return false;
        if (lanternPosts.some((p) => Math.hypot(p.x - lx, p.y - ly) < 155)) return false;
        lanternPosts.push({
          x: lx,
          y: ly,
          phase: hash01(pSeed++) * Math.PI * 2,
          side,
        });
        return true;
      };

      if (furnaceJunctions) {
        tryPlacePylon(furnaceJunctions.pinchCenter.x - 76, furnaceJunctions.pinchCenter.y, -1);
        tryPlacePylon(furnaceJunctions.pinchCenter.x + 76, furnaceJunctions.pinchCenter.y, 1);
      }

      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        for (let i = 10; i < path.points.length - 10; i += 10) {
          if (lanternPosts.length >= 8) break;
          const pt = path.points[i];
          const prev = path.points[i - 4];
          const next = path.points[i + 4];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);
          const prefSide = pIdx === 0 ? -1 : 1;
          for (const side of [prefSide, -prefSide]) {
            if (tryPlacePylon(pt.x + nx * side * 39, pt.y + ny * side * 39, side)) {
              break;
            }
          }
        }
      }
    }

    // Bespoke Stage 4 ('studio' — Livestream Studio Backlot) rubber cable crossing bands along dark-slate corridors
    if (theme === 'studio') {
      let cabSeed = 6100;
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextDist = pIdx === 0 ? 185 : 230;
        for (let i = 4; i < path.points.length - 6; i++) {
          const d = path.cumDist[i];
          if (d < nextDist) continue;
          const pt = path.points[i];
          if (pt.x < 120 || pt.x > stage.castlePos.x - 110) continue;
          if (pIdx === 1 && pt.x > 840) continue;
          if (Math.hypot(pt.x - 620, pt.y - 355) < 76) continue;
          if (Math.hypot(pt.x - 880, pt.y - 348) < 52) continue;

          const prev = path.points[Math.max(0, i - 2)];
          const next = path.points[Math.min(path.points.length - 1, i + 2)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          studioCables.push({
            x: pt.x,
            y: pt.y,
            ang,
            width: 44 + hash01(cabSeed++) * 4,
            striped: hash01(cabSeed++) < 0.55,
          });
          nextDist = d + 235 + hash01(cabSeed++) * 75;
        }
      }
    }

    // Bespoke Stage 5 ('court' — Grand Capitol Courthouse Plaza) ivory-gold marble flagstones & velvet-rope stanchions
    if (theme === 'court') {
      let mSeed = 7200;
      const plaza = courtPlazaCenter ?? { x: 490, y: 355 };
      const gateMerge = { x: 995, y: 350 };
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSlabDist = 16;
        let rowToggle = 0;
        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          if (d < nextSlabDist) continue;
          nextSlabDist = d + 21 + hash01(mSeed++) * 4;
          rowToggle++;

          const pt = path.points[i];
          if (pt.x < -12 || pt.x > stage.castlePos.x - 54) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 14) continue;
          if (Math.hypot(pt.x - plaza.x, pt.y - plaza.y) < 47) continue;
          if (Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 34) continue;

          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);

          const offsets = rowToggle % 2 === 0 ? [-10.5, 10.5] : [-12.5, 0, 12.5];
          for (const latOff of offsets) {
            const jitterT = (hash01(mSeed++) - 0.5) * 1.8;
            const sx = pt.x + nx * latOff + Math.cos(ang) * jitterT;
            const sy = pt.y + ny * latOff + Math.sin(ang) * jitterT;
            if (Math.hypot(sx - plaza.x, sy - plaza.y) < 44) continue;
            if (Math.hypot(sx - gateMerge.x, sy - gateMerge.y) < 32) continue;
            cobbleSlabs.push({
              x: sx,
              y: sy,
              w: offsets.length === 2 ? 16.5 + hash01(mSeed++) * 3 : 12 + hash01(mSeed++) * 2.5,
              h: offsets.length === 2 ? 10 + hash01(mSeed++) * 2 : 8.5 + hash01(mSeed++) * 2,
              rot: ang + (hash01(mSeed++) - 0.5) * 0.05,
              tone: hash01(mSeed++),
              // Reuse moss flag to mark subtle inlaid gold marble veining
              moss: hash01(mSeed++) < 0.28,
            });
          }
        }
      }

      // Place polished brass velvet-rope press stanchion pairs cleanly along courthouse edges
      const candidateRopes: CourtStanchionPair[] = [
        { x1: 122, y1: 112, x2: 196, y2: 112 },
        { x1: 540, y1: 108, x2: 626, y2: 108 },
        { x1: 874, y1: 118, x2: 954, y2: 132 },
        { x1: 128, y1: 604, x2: 204, y2: 604 },
        { x1: 544, y1: 608, x2: 630, y2: 608 },
        { x1: 874, y1: 598, x2: 954, y2: 582 },
      ];
      const isClearStanchion = (px: number, py: number): boolean => {
        if (px < 70 || px > stage.castlePos.x - 115 || py < 74 || py > LOGICAL_H - 54) return false;
        if (closestPointOnPaths(stage.sampledPaths, px, py).distToRoad < 35) return false;
        if (stage.pads.some((pad) => Math.hypot(pad.x - px, pad.y - py) < 54)) return false;
        if (Math.hypot(px - 741, py - 338) < 92) return false;
        if (Math.hypot(px - 490, py - 355) < 74) return false;
        return true;
      };
      for (const pair of candidateRopes) {
        const midX = (pair.x1 + pair.x2) * 0.5;
        const midY = (pair.y1 + pair.y2) * 0.5;
        if (
          isClearStanchion(pair.x1, pair.y1) &&
          isClearStanchion(pair.x2, pair.y2) &&
          closestPointOnPaths(stage.sampledPaths, midX, midY).distToRoad >= 34
        ) {
          courtStanchions.push(pair);
        }
      }
    }

    // Bespoke Stage 6 ('yacht' — Sunset IPO Superyacht) teak promenade deck planking seams & brass nautical cleats
    if (theme === 'yacht') {
      let ySeed = 8300;
      const helipad = yachtHelipadCenter ?? { x: 550, y: 355 };
      const gateMerge = { x: 1015, y: 350 };
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSeamDist = 18;
        let seamIdx = 0;
        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          if (d < nextSeamDist) continue;
          nextSeamDist = d + 17 + hash01(ySeed++) * 3;
          seamIdx++;

          const pt = path.points[i];
          if (pt.x < -10 || pt.x > stage.castlePos.x - 52) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 14) continue;
          if (Math.hypot(pt.x - helipad.x, pt.y - helipad.y) < 54) continue;
          if (Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 34) continue;

          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);

          yachtDeckSeams.push({
            x: pt.x,
            y: pt.y,
            ang,
            width: 39 + (seamIdx % 2) * 2.5,
            goldInlay: seamIdx % 4 === 0,
          });
        }
      }

      // Place gleaming brass marine mooring cleats cleanly along promenade gunwale edges
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextCleatDist = 125;
        for (let i = 4; i < path.points.length - 6; i++) {
          const d = path.cumDist[i];
          if (d < nextCleatDist) continue;
          const pt = path.points[i];
          if (pt.x < 95 || pt.x > stage.castlePos.x - 115) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 36) continue;
          if (Math.hypot(pt.x - helipad.x, pt.y - helipad.y) < 82) continue;

          const prev = path.points[Math.max(0, i - 2)];
          const next = path.points[Math.min(path.points.length - 1, i + 2)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);
          const prefSide = pIdx === 0 ? -1 : 1;

          for (const side of [prefSide, -prefSide]) {
            const cx = pt.x + nx * side * 31.5;
            const cy = pt.y + ny * side * 31.5;
            if (cy < 98 || cy > LOGICAL_H - 92) continue;
            if (closestPointOnPaths(stage.sampledPaths, cx, cy).distToRoad < 28) continue;
            if (stage.pads.some((pad) => Math.hypot(pad.x - cx, pad.y - cy) < 52)) continue;
            if (yachtCleats.some((cl) => Math.hypot(cl.x - cx, cl.y - cy) < 96)) continue;
            yachtCleats.push({ x: cx, y: cy, ang });
            nextCleatDist = d + 175 + hash01(ySeed++) * 45;
            break;
          }
        }
      }
    }

    // Bespoke Stage 7 ('moon' — Midnight Rocket Launchpad) brushed titanium-slate crawlerway slabs, heavy blast-plate seams & sequential cyan runway lights!
    if (theme === 'moon') {
      let mSeed = 9400;
      const pit = moonPitCenter ?? { x: 575, y: 355 };
      const gateMerge = { x: 1022, y: 350 };
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSlabDist = 18;
        let nextSeamDist = 36;
        let nextLightDist = 48;
        let rowToggle = 0;
        let lightOrder = 0;
        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          const pt = path.points[i];
          if (pt.x < -10 || pt.x > stage.castlePos.x - 52) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 16) continue;
          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);

          const nearPit = Math.hypot(pt.x - pit.x, pt.y - pit.y) < 58;
          const nearMerge = Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 34;

          if (d >= nextSlabDist && !nearPit && !nearMerge) {
            nextSlabDist = d + 24 + hash01(mSeed++) * 4;
            rowToggle++;
            const offsets = rowToggle % 2 === 0 ? [-10.5, 10.5] : [-12, 0, 12];
            for (const latOff of offsets) {
              const sx = pt.x + nx * latOff;
              const sy = pt.y + ny * latOff;
              if (Math.hypot(sx - pit.x, sy - pit.y) < 54) continue;
              cobbleSlabs.push({
                x: sx,
                y: sy,
                w: offsets.length === 2 ? 17.5 + hash01(mSeed++) * 3 : 12.5 + hash01(mSeed++) * 2.5,
                h: offsets.length === 2 ? 10.5 + hash01(mSeed++) * 2 : 8.5 + hash01(mSeed++) * 2,
                rot: ang + (hash01(mSeed++) - 0.5) * 0.04,
                tone: hash01(mSeed++),
                // Reuse moss flag to mark brushed titanium expansion-vent plates
                moss: hash01(mSeed++) < 0.25,
              });
            }
          }

          if (d >= nextSeamDist && !nearPit && !nearMerge) {
            nextSeamDist = d + 46 + hash01(mSeed++) * 10;
            moonBlastSeams.push({
              x: pt.x,
              y: pt.y,
              ang,
              width: 44,
              riveted: hash01(mSeed++) < 0.65,
            });
          }

          if (d >= nextLightDist && pt.x > 28 && pt.x < stage.castlePos.x - 62) {
            nextLightDist = d + 62;
            lightOrder++;
            if (Math.hypot(pt.x - pit.x, pt.y - pit.y) >= 64) {
              const otherPts = stage.sampledPaths[pIdx === 0 ? 1 : 0].points;
              for (const side of [-1, 1]) {
                const lx = pt.x + nx * side * 29.5;
                const ly = pt.y + ny * side * 29.5;
                if (ly < 40 || ly > LOGICAL_H - 36) continue;
                let blocked = false;
                for (let j = 0; j < otherPts.length; j += 2) {
                  if (Math.hypot(lx - otherPts[j].x, ly - otherPts[j].y) < 25) {
                    blocked = true;
                    break;
                  }
                }
                if (blocked) continue;
                if (stage.pads.some((pad) => Math.hypot(pad.x - lx, pad.y - ly) < 38)) continue;
                moonRunwayLights.push({ x: lx, y: ly, laneIdx: pIdx, order: lightOrder });
              }
            }
          }
        }
      }
    }

    // Bespoke Stage 8 ('meta' — Neon Cyber-Grid VR Metaverse Sanctuary) glowing hexagonal grid seams & VR Portal Arch Rings!
    if (theme === 'meta') {
      let xSeed = 11200;
      const nexus = metaNexusCenter ?? { x: 570, y: 355 };
      const gateMerge = { x: 1022, y: 350 };
      const portalTargetXs = [265, 835];

      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSeamDist = 30;
        let seamCount = 0;

        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          const pt = path.points[i];
          if (pt.x < -8 || pt.x > stage.castlePos.x - 52) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 16) continue;

          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);

          const nearNexus = Math.hypot(pt.x - nexus.x, pt.y - nexus.y) < 62;
          const nearMerge = Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 34;

          if (d >= nextSeamDist && !nearNexus && !nearMerge) {
            nextSeamDist = d + 34;
            seamCount++;
            metaHexSeams.push({
              x: pt.x,
              y: pt.y,
              ang,
              width: 42,
              cyan: (seamCount + pIdx) % 2 === 0,
            });
          }
        }

        // Place animated VR Portal Arch Rings cleanly along north & south loop transition segments
        for (let ptIdx = 0; ptIdx < portalTargetXs.length; ptIdx++) {
          const targetX = portalTargetXs[ptIdx];
          let bestIdx = -1;
          let bestDiff = Infinity;
          for (let i = 2; i < path.points.length - 2; i++) {
            const p = path.points[i];
            if (Math.hypot(p.x - nexus.x, p.y - nexus.y) < 88) continue;
            const diff = Math.abs(p.x - targetX);
            if (diff < bestDiff) {
              bestDiff = diff;
              bestIdx = i;
            }
          }
          if (bestIdx >= 0 && bestDiff < 48) {
            const pt = path.points[bestIdx];
            const prev = path.points[Math.max(0, bestIdx - 2)];
            const next = path.points[Math.min(path.points.length - 1, bestIdx + 2)];
            metaPortalArches.push({
              x: pt.x,
              y: pt.y,
              ang: Math.atan2(next.y - prev.y, next.x - prev.x),
              laneIdx: pIdx,
              phase: hash01(xSeed++) * Math.PI * 2 + ptIdx * 1.4,
            });
          }
        }
      }
    }

    // Bespoke Stage 9 ('casino' — Vegas IPO High-Roller Casino): brass floor inlays & warm marquee chase-bulbs flanking the velvet promenade!
    if (theme === 'casino') {
      const roulette = casinoRouletteCenter ?? { x: 565, y: 355 };
      const gateMerge = { x: 1020, y: 350 };
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        const otherPts = stage.sampledPaths[pIdx === 0 ? 1 : 0].points;
        let nextInlayDist = 28;
        let nextBulbDist = 42;
        let inlayCount = 0;
        let bulbOrder = 0;

        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          const pt = path.points[i];
          if (pt.x < -8 || pt.x > stage.castlePos.x - 52) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 16) continue;

          const prev = path.points[Math.max(0, i - 1)];
          const next = path.points[Math.min(path.points.length - 1, i + 1)];
          const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
          const nx = -Math.sin(ang);
          const ny = Math.cos(ang);

          const nearRoulette = Math.hypot(pt.x - roulette.x, pt.y - roulette.y) < 62;
          const nearMerge = Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 34;

          if (d >= nextInlayDist && !nearRoulette && !nearMerge) {
            nextInlayDist = d + 38;
            inlayCount++;
            casinoBrassInlays.push({
              x: pt.x,
              y: pt.y,
              ang,
              diamond: inlayCount % 2 === 0,
            });
          }

          if (d >= nextBulbDist && pt.x > 26 && pt.x < stage.castlePos.x - 62) {
            nextBulbDist = d + 54;
            bulbOrder++;
            if (Math.hypot(pt.x - roulette.x, pt.y - roulette.y) >= 64) {
              for (const side of [-1, 1]) {
                const bx = pt.x + nx * side * 28.5;
                const by = pt.y + ny * side * 28.5;
                if (by < 40 || by > LOGICAL_H - 36) continue;
                let blocked = false;
                for (let j = 0; j < otherPts.length; j += 2) {
                  if (Math.hypot(bx - otherPts[j].x, by - otherPts[j].y) < 25) {
                    blocked = true;
                    break;
                  }
                }
                if (blocked) continue;
                if (stage.pads.some((pad) => Math.hypot(pad.x - bx, pad.y - by) < 36)) continue;
                casinoMarqueeBulbs.push({ x: bx, y: by, laneIdx: pIdx, order: bulbOrder });
              }
            }
          }
        }
      }
    }

    // Bespoke Stage 10 ('olympus' — Cloud Olympus Grand Finale): sunlit ivory-marble alabaster tile seams & gilded temple inlays!
    if (theme === 'olympus') {
      const altar = olympusAltarCenter ?? { x: 565, y: 355 };
      const gateMerge = { x: 1022, y: 350 };
      for (let pIdx = 0; pIdx < stage.sampledPaths.length; pIdx++) {
        const path = stage.sampledPaths[pIdx];
        let nextSeamDist = 24;
        let seamIdx = 0;

        for (let i = 1; i < path.points.length - 1; i++) {
          const d = path.cumDist[i];
          const pt = path.points[i];
          if (pt.x < -8 || pt.x > stage.castlePos.x - 52) continue;
          if (pIdx === 1 && pt.x > gateMerge.x - 16) continue;

          const nearAltar = Math.hypot(pt.x - altar.x, pt.y - altar.y) < 62;
          const nearMerge = Math.hypot(pt.x - gateMerge.x, pt.y - gateMerge.y) < 34;

          if (d >= nextSeamDist && !nearAltar && !nearMerge) {
            nextSeamDist = d + 28;
            seamIdx++;
            const prev = path.points[Math.max(0, i - 1)];
            const next = path.points[Math.min(path.points.length - 1, i + 1)];
            const ang = Math.atan2(next.y - prev.y, next.x - prev.x);
            olympusMarbleSeams.push({
              x: pt.x,
              y: pt.y,
              ang,
              width: 42,
              gilded: seamIdx % 3 === 0,
            });
          }
        }
      }
    }

    const scenery: StageScenery = {
      roadPebbles,
      grassTufts,
      cobbleSlabs,
      lanternPosts,
      crossingCenter,
      furnaceJunctions,
      fiberEdgeStrips,
      studioCables,
      studioPedestalCenter,
      courtPlazaCenter,
      courtStanchions,
      yachtHelipadCenter,
      yachtDeckSeams,
      yachtCleats,
      moonPitCenter,
      moonBlastSeams,
      moonRunwayLights,
      metaNexusCenter,
      metaHexSeams,
      metaPortalArches,
      casinoRouletteCenter,
      casinoBrassInlays,
      casinoMarqueeBulbs,
      olympusAltarCenter,
      olympusMarbleSeams,
      combinedRoadPath: buildCombinedRoadPath2D(stage.sampledPaths),
    };
    this.sceneryCache.set(stage.id, scenery);
    return scenery;
  }

  private syncRendererVfx(engine: GameEngine): void {
    // Continuous wall-clock step keeps hover range pulses & Victory/Defeat stage FX silky smooth even when paused/ended
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const wallDt =
      this.lastWallMs > 0 ? Math.max(0, Math.min(0.05, (nowMs - this.lastWallMs) / 1000)) : 0.016;
    this.lastWallMs = nowMs;
    this.uiAnimTime += wallDt;

    this.syncStageEndFx(engine, wallDt);

    // Detect engine reset
    if (engine.time < this.lastEngineTime) {
      this.prevEnemyFlash.clear();
      this.prevProjectiles.clear();
      this.bossHpTrails.clear();
      this.bossBannerY = this.getTargetBossBannerY(true);
      this.sparks = [];
      this.laserTracers = [];
      this.prevStepHalf.clear();
      this.prevEnemiesSnap.clear();
      this.dyingUnits = [];
      this.seenTowerLevels.clear();
      this.seenTowerOverclock.clear();
      this.towerPops.clear();
      this.prevComboCount = 0;
      this.comboPopTimer = 0;
      this.lastEngineTime = engine.time;
      return;
    }

    const dt = Math.max(0, Math.min(0.05, engine.time - this.lastEngineTime));
    this.lastEngineTime = engine.time;

    // Track live Hype Combo streak increments for elastic pill pop-in feedback
    const curCombo = getEngineCombo(engine);
    if (curCombo.count >= 3 && curCombo.timer > 0) {
      if (curCombo.count > this.prevComboCount) {
        const isMilestone = curCombo.count === 10 || curCombo.count === 25 || (curCombo.count >= 50 && curCombo.count % 25 === 0);
        this.comboPopTimer = isMilestone ? 0.36 : 0.2;
      }
      this.prevComboCount = curCombo.count;
    } else {
      this.prevComboCount = 0;
    }
    if (this.comboPopTimer > 0) {
      this.comboPopTimer = Math.max(0, this.comboPopTimer - wallDt);
    }

    // Track active bosses for dramatic delayed damage trails on Boss HP banner
    const activeBossIds = new Set<number>();
    for (const e of engine.enemies) {
      if (!e.isBoss) continue;
      activeBossIds.add(e.id);
      const ratio = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
      const prevTrail = this.bossHpTrails.get(e.id);
      if (prevTrail === undefined || ratio > prevTrail) {
        this.bossHpTrails.set(e.id, ratio);
      } else if (dt > 0 && prevTrail > ratio) {
        this.bossHpTrails.set(e.id, Math.max(ratio, prevTrail - dt * 0.38));
      }
    }
    for (const id of this.bossHpTrails.keys()) {
      if (!activeBossIds.has(id)) this.bossHpTrails.delete(id);
    }

    // Smoothly avoid #banner-toast only when Boss HP bar or Wave Banner is active (zero DOM reflows otherwise!)
    if (activeBossIds.size > 0 || getWaveBanner(engine) !== null) {
      const targetBannerY = this.getTargetBossBannerY();
      if (dt === 0) {
        this.bossBannerY = targetBannerY;
      } else {
        this.bossBannerY += (targetBannerY - this.bossBannerY) * Math.min(1, dt * 14);
      }
    }

    // Detect fresh enemy hits -> emit crisp comic hit sparks
    const activeEnemyIds = new Set<number>();
    for (const e of engine.enemies) {
      activeEnemyIds.add(e.id);
      const prev = this.prevEnemyFlash.get(e.id) ?? 0;
      if (e.hitFlash > prev + 0.18) {
        const sparkColor = e.armor >= 0.5 ? '#fde047' : e.magicResist >= 0.5 ? '#e879f9' : '#ffffff';
        const count = e.isBoss ? 6 : 4;
        const flySparkOffset = isEnemyFlying(e) ? 26 : 0;
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.7;
          const sp = 55 + Math.random() * 85;
          this.pushSpark({
            x: e.x + (Math.random() - 0.5) * 10,
            y: e.y - (e.isBoss ? 34 : 18) - flySparkOffset + (Math.random() - 0.5) * 10,
            vx: Math.cos(ang) * sp,
            vy: Math.sin(ang) * sp - 16,
            size: 3 + Math.random() * 2.5,
            color: i % 2 === 0 ? sparkColor : '#fef08a',
            life: 0.18 + Math.random() * 0.1,
            maxLife: 0.28,
            kind: 'spark',
          });
        }
      }
      this.prevEnemyFlash.set(e.id, e.hitFlash);
      this.prevEnemiesSnap.set(e.id, {
        x: e.x,
        y: e.y - (isEnemyFlying(e) ? 26 : 0),
        kind: e.kind,
        isBoss: e.isBoss,
        facing: e.facing ?? 1,
        radius: e.radius,
      });
    }
    const castleGateX = engine.getStage().castlePos.x - 42;
    for (const [id, snap] of this.prevEnemiesSnap.entries()) {
      if (!activeEnemyIds.has(id)) {
        this.prevEnemiesSnap.delete(id);
        this.prevEnemyFlash.delete(id);
        // Spawn knockback spin + comic puff for defeated enemies (skip enemies that reached castle gate)
        if (snap.x < castleGateX) {
          const spriteW = snap.isBoss
            ? (snap.kind as string) === 'titan'
              ? 104
              : (snap.kind as string) === 'algo'
                ? 100
                : (snap.kind as string) === 'orbital' || (snap.kind as string) === 'dealer'
                  ? 98
                  : snap.kind === 'judge' || (snap.kind as string) === 'shark'
                    ? 96
                    : 92
            : (snap.kind as string) === 'tanker'
              ? 78
              : (snap.kind as string) === 'stealth'
                ? 48
                : snap.kind === 'auditor' || snap.kind === 'veteran' || snap.kind === 'lawyer'
                  ? 54
                  : 46;
          this.dyingUnits.push({
            x: snap.x,
            y: snap.y,
            vx: -snap.facing * (snap.isBoss ? 22 : 46 + Math.random() * 24),
            vy: snap.isBoss ? -52 : -88 - Math.random() * 28,
            rot: 0,
            vrot: -snap.facing * (snap.isBoss ? 2.8 : 7.5),
            key: `enemy-${snap.kind}` as AssetKey,
            spriteW,
            facing: snap.facing,
            isBoss: snap.isBoss,
            life: snap.isBoss ? 0.65 : 0.3,
            maxLife: snap.isBoss ? 0.65 : 0.3,
          });
          const puffCount = snap.isBoss ? 14 : 5;
          for (let i = 0; i < puffCount; i++) {
            const ang = (Math.PI * 2 * i) / puffCount + (Math.random() - 0.5) * 0.45;
            const spd = (snap.isBoss ? 80 : 35) + Math.random() * (snap.isBoss ? 110 : 50);
            this.pushSpark({
              x: snap.x + (Math.random() - 0.5) * 10,
              y: snap.y - (snap.isBoss ? 30 : 14),
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 20,
              size: (snap.isBoss ? 7 : 4.5) + Math.random() * 3,
              color: snap.isBoss && i % 2 === 0 ? '#fde047' : 'rgba(241, 245, 249, 0.85)',
              life: snap.isBoss ? 0.5 : 0.28,
              maxLife: snap.isBoss ? 0.5 : 0.28,
              kind: snap.isBoss && i % 2 === 0 ? 'star' : 'smoke',
            });
          }
        }
      }
    }

    // Step dying unit knockback ghosts
    if (dt > 0 && this.dyingUnits.length > 0) {
      const aliveGhosts: DyingUnit[] = [];
      for (const d of this.dyingUnits) {
        d.life -= dt;
        if (d.life <= 0) continue;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += (d.isBoss ? 160 : 340) * dt;
        d.rot += d.vrot * dt;
        aliveGhosts.push(d);
      }
      this.dyingUnits = aliveGhosts;
    }

    // Track fresh tower builds & upgrades for elastic drop-in bounce + dust puff
    const activeTowerIds = new Set<number>();
    for (const tw of engine.towers) {
      activeTowerIds.add(tw.id);
      const prevLv = this.seenTowerLevels.get(tw.id);
      const isOc = isTowerOverclocked(tw);
      const freshOverclock = isOc && !this.seenTowerOverclock.has(tw.id);
      if (isOc) this.seenTowerOverclock.add(tw.id);

      if (prevLv === undefined || tw.level > prevLv || freshOverclock) {
        const isUpgrade = prevLv !== undefined || freshOverclock;
        this.seenTowerLevels.set(tw.id, tw.level);
        this.towerPops.set(tw.id, {
          age: 0,
          duration: freshOverclock ? 0.44 : isUpgrade ? 0.36 : 0.28,
          isUpgrade,
        });
        const cnt = freshOverclock ? 14 : isUpgrade ? 9 : 6;
        for (let i = 0; i < cnt; i++) {
          const ang = (Math.PI * 2 * i) / cnt;
          const spd = (freshOverclock ? 64 : isUpgrade ? 48 : 34) + Math.random() * 24;
          this.pushSpark({
            x: tw.x + Math.cos(ang) * 14,
            y: tw.y + 8 + Math.sin(ang) * 6,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd * 0.45 - (freshOverclock ? 34 : isUpgrade ? 26 : 12),
            size: freshOverclock ? 6.0 : isUpgrade ? 5.2 : 4.4,
            color: freshOverclock
              ? i % 2 === 0
                ? '#fef08a'
                : '#ffffff'
              : isUpgrade
                ? '#fde047'
                : 'rgba(226, 214, 185, 0.85)',
            life: freshOverclock ? 0.45 : isUpgrade ? 0.38 : 0.26,
            maxLife: freshOverclock ? 0.45 : isUpgrade ? 0.38 : 0.26,
            kind: freshOverclock || (isUpgrade && i % 2 === 0) ? 'star' : 'smoke',
          });
        }
      }
    }
    for (const id of this.seenTowerLevels.keys()) {
      if (!activeTowerIds.has(id)) {
        this.seenTowerLevels.delete(id);
        this.seenTowerOverclock.delete(id);
        this.towerPops.delete(id);
      }
    }
    for (const [id, pop] of this.towerPops.entries()) {
      pop.age += wallDt;
      if (pop.age >= pop.duration) this.towerPops.delete(id);
    }

    // Track projectiles to spawn crisp sniper laser afterimages, mortar puffs & VC Whale Lv.5 golden coin splash bursts
    const currentProjIds = new Set<number>();
    const isWhaleHero = getHeroId(engine.hero) === 'vc_whale';
    for (const p of engine.projectiles) {
      currentProjIds.add(p.id);
      if (p.progress >= 0) {
        const isWhaleBolt = isWhaleHero && p.sourceTowerId === undefined && (p.kind === 'arrow' || p.kind === 'magic');
        this.prevProjectiles.set(p.id, {
          kind: p.kind,
          startX: p.startX,
          startY: p.startY,
          x: p.x,
          y: p.y,
          targetX: p.targetX,
          targetY: p.targetY,
          crit: p.crit,
          isWhaleBolt,
          splashRadius: p.splashRadius,
        });
      }
    }
    for (const [id, prev] of this.prevProjectiles.entries()) {
      if (!currentProjIds.has(id)) {
        if (prev.isWhaleBolt && ((prev.splashRadius ?? 0) > 0 || engine.hero.level >= 5)) {
          // VC Whale Lv.5 golden coin & star splash burst on cash-stack impact!
          for (let i = 0; i < 10; i++) {
            const ang = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.35;
            const sp = 55 + Math.random() * 88;
            this.pushSpark({
              x: prev.targetX + (Math.random() - 0.5) * 8,
              y: prev.targetY + (Math.random() - 0.5) * 6,
              vx: Math.cos(ang) * sp,
              vy: Math.sin(ang) * sp - 28,
              size: i % 2 === 0 ? 5.2 : 3.6,
              color: i % 3 === 0 ? '#fef08a' : i % 3 === 1 ? '#facc15' : '#4ade80',
              life: 0.34 + Math.random() * 0.14,
              maxLife: 0.48,
              kind: i % 2 === 0 ? 'star' : 'spark',
            });
          }
        } else if (prev.kind === 'sniper') {
          this.laserTracers.push({
            x1: prev.startX,
            y1: prev.startY,
            x2: prev.targetX,
            y2: prev.targetY,
            life: prev.crit ? 0.32 : 0.22,
            maxLife: prev.crit ? 0.32 : 0.22,
            crit: Boolean(prev.crit),
          });
          for (let i = 0; i < (prev.crit ? 7 : 4); i++) {
            const ang = Math.random() * Math.PI * 2;
            const sp = 60 + Math.random() * 90;
            this.pushSpark({
              x: prev.targetX,
              y: prev.targetY,
              vx: Math.cos(ang) * sp,
              vy: Math.sin(ang) * sp,
              size: prev.crit ? 5 : 3.5,
              color: i % 2 === 0 ? '#fde047' : '#ffffff',
              life: 0.26,
              maxLife: 0.26,
              kind: 'star',
            });
          }
        } else if (prev.kind === 'mortar' || prev.kind === 'yolo') {
          for (let i = 0; i < 6; i++) {
            const ang = Math.random() * Math.PI * 2;
            const sp = 28 + Math.random() * 54;
            this.pushSpark({
              x: prev.targetX + (Math.random() - 0.5) * 14,
              y: prev.targetY + (Math.random() - 0.5) * 8,
              vx: Math.cos(ang) * sp,
              vy: -22 - Math.random() * 38,
              size: 7 + Math.random() * 6,
              color: prev.kind === 'yolo' ? '#fdba74' : '#cbd5e1',
              life: 0.36 + Math.random() * 0.16,
              maxLife: 0.52,
              kind: 'smoke',
            });
          }
        }
        this.prevProjectiles.delete(id);
      }
    }

    // Advance sparks & tracers
    if (dt > 0) {
      this.sparks = this.sparks.filter((s) => {
        s.life -= dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.kind === 'spark') {
          s.vx *= 0.9;
          s.vy *= 0.9;
        } else if (s.kind === 'smoke') {
          s.vx *= 0.94;
          s.vy -= 12 * dt;
        }
        return s.life > 0;
      });
      this.laserTracers = this.laserTracers.filter((tr) => {
        tr.life -= dt;
        return tr.life > 0;
      });
    }
  }

  private pushSpark(s: RendererSpark): void {
    if (this.sparks.length >= 140) {
      this.sparks.shift();
    }
    this.sparks.push(s);
  }

  public render(engine: GameEngine, ui: RenderUIState): void {
    // Guard cleanly against zero-size canvas (prevents InvalidStateError on offscreen drawImage)
    if (this.canvas.width <= 0 || this.canvas.height <= 0) {
      return;
    }

    const ctx = this.ctx;

    // HiDPI-safe logical 1280x720 transform (auto-adapts to Retina DPR backing buffer)
    const scaleX = this.canvas.width / LOGICAL_W;
    const scaleY = this.canvas.height / LOGICAL_H;
    ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    this.syncRendererVfx(engine);

    const stage = engine.getStage();
    const roadTheme = getRoadTheme(stage);
    const bg = assets.get(stage.bgAsset as AssetKey);
    const bgLoaded = Boolean(bg && bg.complete && bg.naturalWidth > 0);
    const shaking = engine.screenShake > 0.2;

    // Stage-matched base fill only needed during screen shake to prevent edge slivers
    if (shaking) {
      ctx.fillStyle =
        roadTheme === 'furnace'
          ? '#162033'
          : roadTheme === 'studio'
            ? '#191729'
            : roadTheme === 'court'
              ? '#d8cfb8'
              : roadTheme === 'yacht'
                ? '#0b4f6c'
                : roadTheme === 'moon'
                  ? '#0e172a'
                  : roadTheme === 'meta'
                    ? '#09071a'
                    : roadTheme === 'casino'
                      ? '#093224'
                      : roadTheme === 'olympus'
                        ? '#dbeafe'
                        : roadTheme === 'bridge'
                          ? '#4a4e16'
                          : '#477f2f';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    ctx.save();

    // Screen shake
    if (shaking) {
      const sx = (Math.random() - 0.5) * engine.screenShake;
      const sy = (Math.random() - 0.5) * engine.screenShake;
      ctx.translate(sx, sy);
    }

    // Blit pre-baked HiDPI static terrain layer (backdrop + lighting vignette + spline roads + pebbles/slabs + static emblems/bases)
    const staticCanvas = this.ensureStaticStageCache(stage, bg, bgLoaded);
    if (staticCanvas) {
      ctx.drawImage(staticCanvas, 0, 0, LOGICAL_W, LOGICAL_H);
    } else {
      this.bakeStaticStageLayers(ctx, stage, bgLoaded ? bg : null);
    }

    // Draw only dynamic animated stage overlays on top of cached terrain
    this.drawDynamicBackdropOverlays(engine, stage);
    this.drawDynamicRoadOverlays(engine, stage);
    this.drawEntrySignposts(engine);
    this.drawGroundEffects(engine);
    this.drawVipRedCarpet(engine, stage);
    this.drawStageGadgetGround(engine);
    this.drawTowerPads(engine, ui);
    this.drawStageGadgetConsole(engine, ui);
    this.drawTutorialBeacon(engine, ui);
    this.drawRangesAndTargeting(engine, ui);
    this.drawHeroGroundAuras(engine);
    this.drawCastle(engine);

    // Depth-sorted entities (Towers, Hero, Guards, VIPs, Enemies)
    const drawables: Array<{ y: number; draw: () => void }> = [];

    if (
      engine.stageGadget &&
      engine.stageGadget.kind === 'roadblock' &&
      engine.stageGadget.activeTimer > 0
    ) {
      const g = engine.stageGadget;
      drawables.push({
        y: g.y + 42,
        draw: () => this.drawRoadblockBarricadeProps(g, engine),
      });
    } else if (
      engine.stageGadget &&
      engine.stageGadget.kind === 'filibuster' &&
      engine.stageGadget.activeTimer > 0
    ) {
      const g = engine.stageGadget;
      drawables.push({
        y: g.y + 34,
        draw: () => this.drawFilibusterMountainProps(g, engine),
      });
    }

    for (const tw of engine.towers) {
      const isSelected = ui.selectedPadId === tw.padId;
      drawables.push({ y: tw.y + 10, draw: () => this.drawTower(tw, engine, isSelected) });
    }
    for (const g of engine.guards) {
      if (g.alive) drawables.push({ y: g.y, draw: () => this.drawGuard(g, engine) });
    }
    if (engine.hero.alive) {
      drawables.push({ y: engine.hero.y, draw: () => this.drawHero(engine) });
    }
    const selEntity = ui.selectedEntity ?? null;
    for (const v of engine.vips) {
      const isSelected = selEntity?.kind === 'vip' && selEntity.id === v.id;
      drawables.push({ y: v.y, draw: () => this.drawVip(v, engine, isSelected) });
    }
    for (const e of engine.enemies) {
      const isSelected = selEntity?.kind === 'enemy' && selEntity.id === e.id;
      drawables.push({ y: e.y, draw: () => this.drawEnemy(e, engine, isSelected) });
    }

    drawables.sort((a, b) => a.y - b.y);
    for (const item of drawables) item.draw();
    this.drawDyingUnits();

    this.drawSuctionBeams(engine);
    this.drawSniperSightlines(engine);
    this.drawProjectiles(engine);
    this.drawLaserTracers();
    this.drawLightning(engine);
    this.drawFallingDeletes(engine);
    this.drawParticles(engine);
    this.drawComedyEffects(engine);
    if (
      engine.stageGadget &&
      engine.stageGadget.kind === 'filibuster' &&
      engine.stageGadget.activeTimer > 0
    ) {
      this.drawFilibusterActiveHudOverlay(engine.stageGadget, engine, ui);
    } else if (
      engine.stageGadget &&
      (engine.stageGadget.kind as string) === 'champagne' &&
      (engine.stageGadget.activeTimer > 0 ||
        engine.comedyEffects.some((fx) => (fx.kind as string) === 'champagneWave'))
    ) {
      this.drawChampagneActiveHudOverlay(engine.stageGadget, engine, ui);
    } else if (
      engine.stageGadget &&
      (engine.stageGadget.kind as string) === 'thruster' &&
      (engine.stageGadget.activeTimer > 0 ||
        engine.comedyEffects.some((fx) => (fx.kind as string) === 'thrusterBlast'))
    ) {
      this.drawThrusterActiveHudOverlay(engine.stageGadget, engine, ui);
    } else if (
      engine.stageGadget &&
      (engine.stageGadget.kind as string) === 'killswitch' &&
      (engine.stageGadget.activeTimer > 0 ||
        engine.comedyEffects.some((fx) => (fx.kind as string) === 'killswitchGlitch'))
    ) {
      this.drawKillswitchActiveHudOverlay(engine.stageGadget, engine, ui);
    } else if (
      engine.stageGadget &&
      (engine.stageGadget.kind as string) === 'slot' &&
      (engine.stageGadget.activeTimer > 0 ||
        engine.comedyEffects.some((fx) => (fx.kind as string) === 'slotJackpot'))
    ) {
      this.drawSlotActiveHudOverlay(engine.stageGadget, engine, ui);
    } else if (
      engine.stageGadget &&
      (engine.stageGadget.kind as string) === 'zeus' &&
      (engine.stageGadget.activeTimer > 0 ||
        engine.comedyEffects.some((fx) => (fx.kind as string) === 'zeusBolt'))
    ) {
      this.drawZeusActiveHudOverlay(engine.stageGadget, engine, ui);
    }
    this.drawRendererSparks();
    if (
      engine.stageGadget &&
      engine.stageGadget.kind === 'spotlight' &&
      engine.stageGadget.activeTimer > 0
    ) {
      this.drawSpotlightAirOverlay(engine.stageGadget, engine);
    }
    if (roadTheme === 'bridge') {
      this.drawTwilightFireflies(engine);
    } else if (roadTheme === 'furnace') {
      this.drawFurnaceOverheatSmoke(engine);
      this.drawMidnightFurnaceSparks(engine);
    } else if (roadTheme === 'studio') {
      this.drawStudioDustMotes(engine);
    } else if (roadTheme === 'court') {
      this.drawCourtSunMotes(engine);
    } else if (roadTheme === 'yacht') {
      this.drawYachtSunsetMotes(engine);
    } else if (roadTheme === 'moon') {
      this.drawMoonLaunchEmbers(engine);
    } else if (roadTheme === 'meta') {
      this.drawMetaPolyhedronMotes(engine);
    } else if (roadTheme === 'casino') {
      this.drawCasinoChandelierSparkles(engine);
    } else if (roadTheme === 'olympus') {
      this.drawOlympusCloudMotes(engine);
    }
    this.drawFloatingTexts(engine);

    // Move ping
    if (engine.movePing) {
      const p = engine.movePing;
      const frac = 1 - p.timer / 0.7;
      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${1 - frac})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, 12 + frac * 26, 6 + frac * 13, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Inner secondary ring
      ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - frac) * 0.7})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, 6 + frac * 14, 3 + frac * 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Dedicated late top overlay pass: Fake Delete Rug GB/timer pills + Speech Bubbles ALWAYS above towers & units!
    this.drawTopWorldOverlays(engine);

    // Bouncing Kingdom Rush wave call icons at stage-configured lane entrances
    if (engine.canCallNextWave() && !engine.gameOver) {
      const nextDef = engine.getNextWaveDef();
      const nextWaveNum = engine.waveIndex + 1;
      for (let laneIdx = 0; laneIdx < stage.entryBadges.length; laneIdx++) {
        const badge = stage.entryBadges[laneIdx];
        const marker = stage.entryMarkers[laneIdx];
        const unlockWave = marker?.unlockWave ?? (laneIdx === 0 ? 1 : 3);
        const laneHasEvents = nextDef.events.some((ev) => ev.lane === laneIdx);
        if (laneIdx === 0 || nextWaveNum >= unlockWave || laneHasEvents) {
          const hasVip = nextDef.events.some((ev) => ev.entityType === 'vip' && ev.lane === laneIdx);
          this.drawEntryCallBadge(engine, badge.x, badge.y, hasVip);
        }
      }
    }

    // End world screen-shake transform before screen-anchored overlays
    ctx.restore();

    // Leak alarm crimson edge vignette pulse
    if (engine.leakFlashTimer > 0) {
      const a = Math.abs(Math.sin(engine.time * 12)) * 0.34 * Math.min(1, engine.leakFlashTimer);
      const vig = ctx.createRadialGradient(
        LOGICAL_W / 2,
        LOGICAL_H / 2,
        LOGICAL_H * 0.32,
        LOGICAL_W / 2,
        LOGICAL_H / 2,
        LOGICAL_W * 0.62
      );
      vig.addColorStop(0, 'rgba(239, 68, 68, 0)');
      vig.addColorStop(1, `rgba(220, 38, 38, ${a})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (engine.signFlipTimer > 0) {
      const a = Math.min(1, engine.signFlipTimer) * 0.18;
      const vig = ctx.createRadialGradient(
        stage.castleSignPos.x,
        stage.castleSignPos.y,
        30,
        LOGICAL_W / 2,
        LOGICAL_H / 2,
        LOGICAL_W * 0.72
      );
      vig.addColorStop(0, `rgba(192, 132, 252, ${a * 1.15})`);
      vig.addColorStop(1, `rgba(88, 28, 135, ${a * 0.55})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    // Spinning golden flying coins arcing smoothly to the top gold HUD pill
    this.drawFlyingCoins(engine);

    // Epic royal-blue & gold EU GDPR Boss Health Bar Banner (screen-anchored, never collides with HUD/toast)
    this.drawBossHealthBanner(engine);

    // Sleek Kingdom Rush-style Wave Intro Banner Ribbon
    this.drawWaveBanner(engine);

    // Live Hype Combo Streak Pill (upper-right safe area below HUD controls)
    this.drawComboStreakBadge(engine);

    // Victory celebratory fireworks & Defeat ruined-fortress embers/smoke behind Result modals
    this.drawStageEndFx(engine);

    // Pause banner (suppress when Policy Draft modal is open so modals never clash)
    if (engine.paused && !engine.gameOver && !engine.pendingPolicies) {
      const cx = LOGICAL_W / 2;
      const cy = LOGICAL_H / 2;
      const pauseLabel = translate(engine.lang, 'canvas.paused');
      const pauseFont = '900 24px system-ui, -apple-system, sans-serif';
      const pauseIconSize = 22;
      const pauseGap = 10;
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.font = pauseFont;
      const pauseBoxW = Math.max(
        232,
        Math.min(LOGICAL_W - 64, Math.ceil(ctx.measureText(pauseLabel).width + pauseIconSize + pauseGap) + 64)
      );
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(cx - pauseBoxW / 2, cy - 34, pauseBoxW, 68, 16);
      ctx.fill();
      ctx.stroke();
      this.drawCenteredIconLabel('pause', pauseLabel, cx, cy, {
        iconSize: pauseIconSize,
        iconColor: '#fef08a',
        textColor: '#fef08a',
        font: pauseFont,
        gap: pauseGap,
        strokeWidth: 2.5,
        textOffsetY: 1,
        maxTextWidth: pauseBoxW - pauseIconSize - pauseGap - 36,
      });
      ctx.restore();
    }
  }

  private drawEntryCallBadge(engine: GameEngine, x: number, y: number, hasVip: boolean): void {
    const ctx = this.ctx;
    const bob = Math.sin(engine.time * 5.6) * 4;
    const pulse = 0.5 + 0.5 * Math.sin(engine.time * 5.6);

    ctx.save();
    ctx.translate(x, y + bob);

    // Outer pulsing call ring
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.3 + pulse * 0.45})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 23 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();

    // Metallic dark outer border
    ctx.fillStyle = '#450a0a';
    ctx.beginPath();
    ctx.arc(0, 2, 21, 0, Math.PI * 2);
    ctx.fill();

    // Rich crimson button body
    const grad = ctx.createRadialGradient(-5, -6, 3, 0, 0, 20);
    grad.addColorStop(0, '#f87171');
    grad.addColorStop(0.55, '#dc2626');
    grad.addColorStop(1, '#991b1b');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Countdown progress arc when auto-counting between waves
    if (!engine.waveActive && engine.betweenWaveTimer > 0) {
      const frac = Math.max(0, Math.min(1, engine.betweenWaveTimer / 11));
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, 25, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      ctx.stroke();
    }

    drawCanvasIcon(ctx, 'swords', 0, 0, 18, '#ffffff', 2.4);

    // Mini golden VIP pip if upcoming wave sends a VIP on this lane
    if (hasVip) {
      const vipLabel = translate(engine.lang, 'canvas.vip');
      const vipFont = '900 9px system-ui, -apple-system, sans-serif';
      const vipIconSize = 9.5;
      const vipGap = 3;
      ctx.font = vipFont;
      const pipW = Math.max(
        44,
        Math.min(86, Math.ceil(ctx.measureText(vipLabel).width + vipIconSize + vipGap) + 12)
      );
      ctx.fillStyle = '#854d0e';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-pipW / 2, -34, pipW, 15, 7.5);
      ctx.fill();
      ctx.stroke();
      this.drawCenteredIconLabel('briefcase', vipLabel, 0, -26.5, {
        iconSize: vipIconSize,
        iconColor: '#fde047',
        textColor: '#fef08a',
        font: vipFont,
        gap: vipGap,
        strokeWidth: 2.5,
        maxTextWidth: pipW - vipIconSize - vipGap - 8,
      });
    }
    ctx.restore();
  }

  private ensureStaticStageCache(
    stage: StageConfig,
    bg: HTMLImageElement | null,
    bgLoaded: boolean
  ): HTMLCanvasElement | null {
    const cacheW = this.canvas.width;
    const cacheH = this.canvas.height;
    if (cacheW <= 0 || cacheH <= 0 || typeof document === 'undefined') {
      return null;
    }

    const cacheKey = `${stage.id}|${cacheW}x${cacheH}|${bgLoaded ? 1 : 0}`;
    if (this.staticCache && this.staticCacheKey === cacheKey) {
      return this.staticCache;
    }

    if (!this.staticCache) {
      this.staticCache = document.createElement('canvas');
    }
    if (this.staticCache.width !== cacheW || this.staticCache.height !== cacheH) {
      this.staticCache.width = cacheW;
      this.staticCache.height = cacheH;
      this.staticCacheCtx = this.staticCache.getContext('2d');
    } else if (!this.staticCacheCtx) {
      this.staticCacheCtx = this.staticCache.getContext('2d');
    }

    const sctx = this.staticCacheCtx;
    if (!sctx) return null;

    const scaleX = cacheW / LOGICAL_W;
    const scaleY = cacheH / LOGICAL_H;
    sctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';

    this.bakeStaticStageLayers(sctx, stage, bgLoaded ? bg : null);
    this.staticCacheKey = cacheKey;
    return this.staticCache;
  }

  private bakeStaticStageLayers(
    sctx: CanvasRenderingContext2D,
    stage: StageConfig,
    bg: HTMLImageElement | null
  ): void {
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';

    // Opaque stage-matched base fill
    sctx.fillStyle = isFurnace
      ? '#162033'
      : isStudio
        ? '#191729'
        : isCourt
          ? '#d8cfb8'
          : isYacht
            ? '#0b4f6c'
            : isMoon
              ? '#0e172a'
              : isMeta
                ? '#09071a'
                : isCasino
                  ? '#093224'
                  : isOlympus
                    ? '#dbeafe'
                    : isBridge
                      ? '#4a4e16'
                      : '#477f2f';
    sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 1. Hand-painted backdrop image (or crisp themed fallback gradient while loading)
    if (bg) {
      sctx.drawImage(bg, 0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isCasino) {
      // Fallback Las Vegas Emerald-Velvet & Gold Casino Floor while map-casino.webp finishes loading
      const casGrad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      casGrad.addColorStop(0, '#140c0a');
      casGrad.addColorStop(0.15, '#073b29');
      casGrad.addColorStop(0.5, '#0b5139');
      casGrad.addColorStop(0.85, '#073b29');
      casGrad.addColorStop(1, '#140c0a');
      sctx.fillStyle = casGrad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const casWash = sctx.createRadialGradient(565, 355, 42, 565, 355, 760);
      casWash.addColorStop(0, 'rgba(250, 204, 21, 0.20)');
      casWash.addColorStop(0.45, 'rgba(16, 185, 129, 0.12)');
      casWash.addColorStop(1, 'rgba(15, 7, 10, 0.36)');
      sctx.fillStyle = casWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isOlympus) {
      // Fallback Golden-Cloud Celestial Tech-Olympus Temple while map-olympus.webp finishes loading
      const olyGrad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      olyGrad.addColorStop(0, '#93c5fd');
      olyGrad.addColorStop(0.14, '#e0f2fe');
      olyGrad.addColorStop(0.5, '#fefce8');
      olyGrad.addColorStop(0.86, '#e0f2fe');
      olyGrad.addColorStop(1, '#93c5fd');
      sctx.fillStyle = olyGrad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const olyWash = sctx.createRadialGradient(260, 82, 48, 565, 355, 820);
      olyWash.addColorStop(0, 'rgba(254, 240, 138, 0.34)');
      olyWash.addColorStop(0.45, 'rgba(56, 189, 248, 0.12)');
      olyWash.addColorStop(1, 'rgba(30, 58, 138, 0.14)');
      sctx.fillStyle = olyWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isMeta) {
      // Fallback Neon Cyber-Grid VR Metaverse Sanctuary while map-meta.webp finishes loading
      const metaGrad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      metaGrad.addColorStop(0, '#070417');
      metaGrad.addColorStop(0.16, '#130b2e');
      metaGrad.addColorStop(0.5, '#191038');
      metaGrad.addColorStop(0.84, '#130b2e');
      metaGrad.addColorStop(1, '#080418');
      sctx.fillStyle = metaGrad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const cyberWash = sctx.createRadialGradient(570, 355, 36, 570, 355, 760);
      cyberWash.addColorStop(0, 'rgba(232, 121, 249, 0.16)');
      cyberWash.addColorStop(0.45, 'rgba(34, 211, 238, 0.10)');
      cyberWash.addColorStop(1, 'rgba(7, 4, 22, 0.36)');
      sctx.fillStyle = cyberWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isMoon) {
      // Fallback Starlit Desert Rocket Launchpad while map-moon.webp finishes loading
      const spaceGrad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      spaceGrad.addColorStop(0, '#070e1f');
      spaceGrad.addColorStop(0.16, '#132038');
      spaceGrad.addColorStop(0.5, '#1e293b');
      spaceGrad.addColorStop(0.84, '#24293b');
      spaceGrad.addColorStop(1, '#1c1917');
      sctx.fillStyle = spaceGrad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const launchWash = sctx.createRadialGradient(575, 355, 36, 575, 355, 760);
      launchWash.addColorStop(0, 'rgba(251, 146, 60, 0.16)');
      launchWash.addColorStop(0.42, 'rgba(56, 189, 248, 0.08)');
      launchWash.addColorStop(1, 'rgba(7, 11, 24, 0.34)');
      sctx.fillStyle = launchWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isFurnace) {
      const grad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      grad.addColorStop(0, '#182438');
      grad.addColorStop(0.45, '#1f3149');
      grad.addColorStop(0.82, '#1b2b42');
      grad.addColorStop(1, '#101829');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const moonWash = sctx.createRadialGradient(240, 88, 36, 640, 360, 840);
      moonWash.addColorStop(0, 'rgba(125, 211, 252, 0.20)');
      moonWash.addColorStop(0.48, 'rgba(56, 189, 248, 0.06)');
      moonWash.addColorStop(1, 'rgba(76, 29, 149, 0.24)');
      sctx.fillStyle = moonWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isStudio) {
      const grad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      grad.addColorStop(0, '#1e1a2e');
      grad.addColorStop(0.48, '#28223d');
      grad.addColorStop(1, '#141122');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const studioWash = sctx.createRadialGradient(620, 355, 40, 620, 355, 760);
      studioWash.addColorStop(0, 'rgba(251, 191, 36, 0.16)');
      studioWash.addColorStop(0.5, 'rgba(244, 63, 94, 0.08)');
      studioWash.addColorStop(1, 'rgba(15, 10, 28, 0.34)');
      sctx.fillStyle = studioWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isCourt) {
      const grad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      grad.addColorStop(0, '#ddd2b9');
      grad.addColorStop(0.48, '#cfc3a7');
      grad.addColorStop(1, '#a99c80');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const courtWash = sctx.createRadialGradient(260, 110, 48, 640, 360, 840);
      courtWash.addColorStop(0, 'rgba(255, 246, 214, 0.28)');
      courtWash.addColorStop(0.55, 'rgba(245, 158, 11, 0.07)');
      courtWash.addColorStop(1, 'rgba(69, 48, 22, 0.22)');
      sctx.fillStyle = courtWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isYacht) {
      // Fallback luxury yacht teak deck framed by sparkling turquoise ocean margins
      const oceanGrad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      oceanGrad.addColorStop(0, '#0a4f6e');
      oceanGrad.addColorStop(0.13, '#148ea3');
      oceanGrad.addColorStop(0.16, '#caa06e');
      oceanGrad.addColorStop(0.5, '#d6b07d');
      oceanGrad.addColorStop(0.84, '#caa06e');
      oceanGrad.addColorStop(0.87, '#148ea3');
      oceanGrad.addColorStop(1, '#08415c');
      sctx.fillStyle = oceanGrad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const sunsetWash = sctx.createRadialGradient(260, 72, 48, 640, 360, 860);
      sunsetWash.addColorStop(0, 'rgba(254, 215, 130, 0.28)');
      sunsetWash.addColorStop(0.45, 'rgba(251, 146, 60, 0.10)');
      sunsetWash.addColorStop(1, 'rgba(12, 35, 64, 0.24)');
      sctx.fillStyle = sunsetWash;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isBridge) {
      const grad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      grad.addColorStop(0, '#4f5425');
      grad.addColorStop(0.45, '#7e8324');
      grad.addColorStop(0.82, '#62681d');
      grad.addColorStop(1, '#31341f');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const duskGlow = sctx.createRadialGradient(240, 90, 40, 640, 360, 820);
      duskGlow.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
      duskGlow.addColorStop(0.5, 'rgba(180, 83, 9, 0.08)');
      duskGlow.addColorStop(1, 'rgba(30, 27, 75, 0.28)');
      sctx.fillStyle = duskGlow;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else {
      const grad = sctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      grad.addColorStop(0, '#72b64e');
      grad.addColorStop(0.5, '#62a442');
      grad.addColorStop(1, '#4c8b34');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    // 2. Static atmospheric lighting sheen & vignette
    if (isFurnace) {
      const moonVignette = sctx.createRadialGradient(230, 72, 45, 640, 360, 880);
      moonVignette.addColorStop(0, 'rgba(186, 230, 253, 0.13)');
      moonVignette.addColorStop(0.38, 'rgba(56, 189, 248, 0.04)');
      moonVignette.addColorStop(0.74, 'rgba(109, 40, 217, 0.09)');
      moonVignette.addColorStop(1, 'rgba(8, 12, 28, 0.30)');
      sctx.fillStyle = moonVignette;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isStudio) {
      const studioVignette = sctx.createRadialGradient(620, 330, 90, 640, 360, 860);
      studioVignette.addColorStop(0, 'rgba(254, 240, 138, 0.09)');
      studioVignette.addColorStop(0.45, 'rgba(244, 63, 94, 0.04)');
      studioVignette.addColorStop(0.8, 'rgba(30, 16, 46, 0.14)');
      studioVignette.addColorStop(1, 'rgba(10, 6, 20, 0.34)');
      sctx.fillStyle = studioVignette;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isCourt) {
      const courtGlow = sctx.createRadialGradient(220, 86, 48, 640, 360, 880);
      courtGlow.addColorStop(0, 'rgba(255, 244, 198, 0.18)');
      courtGlow.addColorStop(0.48, 'rgba(251, 191, 36, 0.05)');
      courtGlow.addColorStop(0.82, 'rgba(69, 46, 18, 0.07)');
      courtGlow.addColorStop(1, 'rgba(28, 22, 16, 0.22)');
      sctx.fillStyle = courtGlow;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isYacht) {
      const sunsetGlow = sctx.createRadialGradient(230, 62, 46, 640, 360, 900);
      sunsetGlow.addColorStop(0, 'rgba(255, 232, 168, 0.20)');
      sunsetGlow.addColorStop(0.42, 'rgba(251, 146, 60, 0.07)');
      sunsetGlow.addColorStop(0.8, 'rgba(12, 45, 72, 0.07)');
      sunsetGlow.addColorStop(1, 'rgba(8, 26, 48, 0.22)');
      sctx.fillStyle = sunsetGlow;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isMoon) {
      const spaceVignette = sctx.createRadialGradient(575, 355, 68, 640, 360, 900);
      spaceVignette.addColorStop(0, 'rgba(251, 146, 60, 0.08)');
      spaceVignette.addColorStop(0.45, 'rgba(56, 189, 248, 0.05)');
      spaceVignette.addColorStop(0.82, 'rgba(15, 23, 42, 0.14)');
      spaceVignette.addColorStop(1, 'rgba(3, 7, 18, 0.34)');
      sctx.fillStyle = spaceVignette;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isMeta) {
      const metaVignette = sctx.createRadialGradient(570, 355, 76, 640, 360, 900);
      metaVignette.addColorStop(0, 'rgba(34, 211, 238, 0.07)');
      metaVignette.addColorStop(0.45, 'rgba(232, 121, 249, 0.06)');
      metaVignette.addColorStop(0.82, 'rgba(15, 7, 38, 0.16)');
      metaVignette.addColorStop(1, 'rgba(5, 2, 18, 0.38)');
      sctx.fillStyle = metaVignette;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isCasino) {
      const casinoVignette = sctx.createRadialGradient(565, 355, 86, 640, 360, 900);
      casinoVignette.addColorStop(0, 'rgba(254, 240, 138, 0.12)');
      casinoVignette.addColorStop(0.46, 'rgba(245, 158, 11, 0.05)');
      casinoVignette.addColorStop(0.82, 'rgba(6, 78, 59, 0.12)');
      casinoVignette.addColorStop(1, 'rgba(15, 6, 8, 0.36)');
      sctx.fillStyle = casinoVignette;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isOlympus) {
      const olyVignette = sctx.createRadialGradient(220, 74, 52, 640, 360, 900);
      olyVignette.addColorStop(0, 'rgba(255, 251, 214, 0.24)');
      olyVignette.addColorStop(0.44, 'rgba(186, 230, 253, 0.08)');
      olyVignette.addColorStop(0.82, 'rgba(56, 189, 248, 0.06)');
      olyVignette.addColorStop(1, 'rgba(30, 58, 138, 0.16)');
      sctx.fillStyle = olyVignette;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else if (isBridge) {
      const goldenHour = sctx.createRadialGradient(210, 95, 50, 640, 360, 860);
      goldenHour.addColorStop(0, 'rgba(255, 210, 128, 0.17)');
      goldenHour.addColorStop(0.45, 'rgba(245, 158, 11, 0.05)');
      goldenHour.addColorStop(0.78, 'rgba(49, 46, 129, 0.09)');
      goldenHour.addColorStop(1, 'rgba(15, 18, 42, 0.28)');
      sctx.fillStyle = goldenHour;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    } else {
      const sun = sctx.createRadialGradient(220, 110, 40, 640, 360, 840);
      sun.addColorStop(0, 'rgba(255, 250, 195, 0.14)');
      sun.addColorStop(0.55, 'rgba(255, 245, 190, 0.03)');
      sun.addColorStop(1, 'rgba(15, 23, 42, 0.17)');
      sctx.fillStyle = sun;
      sctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    // 3. All static multi-pass roads, pebbles, flagstones, static plaza/junction plates & lantern/pylon bases
    this.bakeStaticRoads(sctx, stage);
  }

  private drawDynamicBackdropOverlays(engine: GameEngine, stage: StageConfig): void {
    const ctx = this.ctx;
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';
    const animT = engine.time > 0 ? engine.time : this.uiAnimTime;

    if (isCasino) {
      // Day 9 (Vegas IPO Casino): Warm amber-emerald margin glows & gentle pulsing chandelier light pools tucked strictly in top/bottom casino alcoves!
      ctx.save();
      const topGlow = ctx.createLinearGradient(0, 0, 0, 114);
      const topPulse = 0.8 + 0.2 * Math.sin(animT * 2.1);
      topGlow.addColorStop(0, `rgba(251, 191, 36, ${0.18 * topPulse})`);
      topGlow.addColorStop(0.55, `rgba(16, 185, 129, ${0.10 * topPulse})`);
      topGlow.addColorStop(1, 'rgba(6, 78, 59, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, LOGICAL_W, 114);

      const botGlow = ctx.createLinearGradient(0, LOGICAL_H, 0, LOGICAL_H - 114);
      const botPulse = 0.8 + 0.2 * Math.sin(animT * 2.1 + 1.8);
      botGlow.addColorStop(0, `rgba(245, 158, 11, ${0.18 * botPulse})`);
      botGlow.addColorStop(0.55, `rgba(16, 185, 129, ${0.10 * botPulse})`);
      botGlow.addColorStop(1, 'rgba(6, 78, 59, 0)');
      ctx.fillStyle = botGlow;
      ctx.fillRect(0, LOGICAL_H - 114, LOGICAL_W, 114);

      // Soft pulsing golden chandelier bokeh orbs along top & bottom luxury casino lounges
      const chandelierPool = this.getGlowSprite('casino-chandelier-pool', 96, [
        [0, 'rgba(254, 249, 195, 0.38)'],
        [0.45, 'rgba(250, 204, 21, 0.18)'],
        [1, 'rgba(217, 119, 6, 0)'],
      ]);
      const loungePools: ReadonlyArray<{ x: number; y: number; r: number; phase: number }> = [
        { x: 210, y: 46, r: 58, phase: 0.4 },
        { x: 640, y: 40, r: 66, phase: 1.9 },
        { x: 1050, y: 48, r: 58, phase: 3.1 },
        { x: 220, y: 676, r: 58, phase: 4.4 },
        { x: 640, y: 682, r: 66, phase: 5.5 },
        { x: 1040, y: 674, r: 58, phase: 1.1 },
      ];
      for (const lp of loungePools) {
        const p = 0.72 + 0.28 * Math.sin(animT * 2.6 + lp.phase);
        if (chandelierPool) {
          ctx.globalAlpha = 0.72 * p;
          ctx.drawImage(chandelierPool, lp.x - lp.r, lp.y - lp.r * 0.62, lp.r * 2, lp.r * 1.24);
        }
        ctx.globalAlpha = 0.65 * p;
        this.drawFourPointStar(
          lp.x + Math.sin(animT * 1.4 + lp.phase) * 14,
          lp.y,
          4.2 * p + 1.4,
          '#fef9c3'
        );
      }
      ctx.restore();
      return;
    }

    if (isOlympus) {
      // Day 10 (Cloud Olympus): Soft drifting diagonal sunbeam rays & gentle ethereal blue-gold cloud mist along margins!
      ctx.save();

      // Ethereal blue-gold cloud mist drifting smoothly along top (y <= 108) & bottom (y >= 612) margins
      const mistCloud = this.getGlowSprite('olympus-cloud-mist', 128, [
        [0, 'rgba(255, 254, 245, 0.36)'],
        [0.45, 'rgba(186, 230, 253, 0.22)'],
        [0.78, 'rgba(254, 240, 138, 0.12)'],
        [1, 'rgba(56, 189, 248, 0)'],
      ]);
      if (mistCloud) {
        for (let i = 0; i < 8; i++) {
          const isTop = i < 4;
          const idx = i % 4;
          const speed = (isTop ? 14 : -12) + idx * 2.5;
          const span = LOGICAL_W + 280;
          const rawX = (((idx * 340 + animT * speed) % span) + span) % span;
          const mx = rawX - 140;
          const my = isTop
            ? 34 + Math.sin(animT * 0.9 + i * 1.7) * 12
            : LOGICAL_H - 34 + Math.cos(animT * 0.85 + i * 1.5) * 12;
          const mw = 210 + (idx % 2) * 70;
          const mh = 76 + (idx % 3) * 14;
          ctx.globalAlpha = 0.64;
          ctx.drawImage(mistCloud, mx - mw * 0.5, my - mh * 0.5, mw, mh);
        }
      }
      ctx.globalAlpha = 1;

      // Soft drifting celestial sunbeam shafts slanting gracefully from upper-left sky!
      const rays: ReadonlyArray<{ x: number; w: number; drift: number; alpha: number; phase: number }> = [
        { x: 185, w: 96, drift: 26, alpha: 0.085, phase: 0.2 },
        { x: 465, w: 120, drift: 34, alpha: 0.095, phase: 1.7 },
        { x: 790, w: 104, drift: 28, alpha: 0.08, phase: 3.2 },
        { x: 1065, w: 92, drift: 22, alpha: 0.075, phase: 4.8 },
      ];
      for (const ray of rays) {
        const sway = Math.sin(animT * 0.48 + ray.phase) * ray.drift;
        const pulse = 0.72 + 0.28 * Math.sin(animT * 1.15 + ray.phase);
        const rx = ray.x + sway;
        const rayGrad = ctx.createLinearGradient(rx, 0, rx + 185, LOGICAL_H * 0.72);
        rayGrad.addColorStop(0, `rgba(255, 253, 224, ${ray.alpha * 1.5 * pulse})`);
        rayGrad.addColorStop(0.45, `rgba(254, 240, 138, ${ray.alpha * pulse})`);
        rayGrad.addColorStop(0.8, `rgba(186, 230, 253, ${ray.alpha * 0.55 * pulse})`);
        rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rx - ray.w * 0.42, 0);
        ctx.lineTo(rx + ray.w * 0.42, 0);
        ctx.lineTo(rx + 210 + ray.w * 0.68, LOGICAL_H * 0.78);
        ctx.lineTo(rx + 210 - ray.w * 0.68, LOGICAL_H * 0.78);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (isMeta) {
      // Day 8 (Neon Cyber-Grid VR Metaverse Sanctuary): Glowing holographic horizon scanlines along top/bottom margins + floating prism glints!
      ctx.save();

      // Subtle synthwave horizon scanlines tucked strictly inside top (y <= 104) & bottom (y >= 614) margins
      const drawHorizonBand = (yStart: number, yEnd: number, fromTop: boolean) => {
        const lines = 5;
        for (let i = 0; i < lines; i++) {
          const u = (i + ((animT * 0.28) % 1)) / lines;
          const eased = u * u;
          const y = fromTop ? yEnd - eased * (yEnd - yStart) : yStart + eased * (yEnd - yStart);
          const alpha = (1 - Math.abs(u - 0.5) * 1.45) * 0.24;
          if (alpha <= 0.01) continue;
          const grad = ctx.createLinearGradient(0, y, LOGICAL_W, y);
          grad.addColorStop(0, 'rgba(34, 211, 238, 0)');
          grad.addColorStop(0.18, `rgba(34, 211, 238, ${alpha})`);
          grad.addColorStop(0.5, `rgba(232, 121, 249, ${alpha * 1.15})`);
          grad.addColorStop(0.82, `rgba(34, 211, 238, ${alpha})`);
          grad.addColorStop(1, 'rgba(232, 121, 249, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(LOGICAL_W, y);
          ctx.stroke();
        }

        // Crisp luminous holographic horizon border seam
        const edgeY = fromTop ? yEnd : yStart;
        const pulse = 0.72 + 0.28 * Math.sin(animT * 2.6 + (fromTop ? 0 : 1.7));
        const seamGrad = ctx.createLinearGradient(0, edgeY, LOGICAL_W, edgeY);
        seamGrad.addColorStop(0, 'rgba(34, 211, 238, 0.04)');
        seamGrad.addColorStop(0.22, `rgba(34, 211, 238, ${0.30 * pulse})`);
        seamGrad.addColorStop(0.5, `rgba(232, 121, 249, ${0.34 * pulse})`);
        seamGrad.addColorStop(0.78, `rgba(34, 211, 238, ${0.30 * pulse})`);
        seamGrad.addColorStop(1, 'rgba(232, 121, 249, 0.04)');
        ctx.strokeStyle = seamGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, edgeY);
        ctx.lineTo(LOGICAL_W, edgeY);
        ctx.stroke();
      };

      drawHorizonBand(8, 102, true);
      drawHorizonBand(618, 712, false);

      // Subtle holographic floating wireframe octahedrons tucked cleanly in corner margins
      const cornerPrisms: ReadonlyArray<{ x: number; y: number; r: number; cyan: boolean; phase: number }> = [
        { x: 142, y: 54, r: 15, cyan: true, phase: 0.4 },
        { x: 1124, y: 54, r: 16, cyan: false, phase: 2.1 },
        { x: 154, y: 666, r: 15, cyan: false, phase: 3.6 },
        { x: 1110, y: 666, r: 16, cyan: true, phase: 5.0 },
      ];
      for (const cp of cornerPrisms) {
        const bob = Math.sin(animT * 2.1 + cp.phase) * 4;
        const rot = animT * 0.7 + cp.phase;
        const tw = 0.55 + 0.45 * Math.sin(animT * 3.2 + cp.phase);
        ctx.save();
        ctx.translate(cp.x, cp.y + bob);
        ctx.rotate(rot);
        ctx.strokeStyle = cp.cyan
          ? `rgba(103, 232, 249, ${0.42 * tw})`
          : `rgba(240, 171, 252, ${0.42 * tw})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -cp.r);
        ctx.lineTo(cp.r * 0.82, 0);
        ctx.lineTo(0, cp.r);
        ctx.lineTo(-cp.r * 0.82, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-cp.r * 0.82, 0);
        ctx.lineTo(cp.r * 0.82, 0);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
      return;
    }

    if (isMoon) {
      // Day 7 (Midnight Rocket Launchpad): Twinkling top-sky starlight sparkles, subtle cyan radar-sweep arcs on margins & warm blast-pit heat vent pulse!
      ctx.save();

      // Gentle twinkling starlight sparkles near top sky corners & upper starfield strip
      for (const st of MOON_STAR_SPARKS) {
        const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(animT * st.speed + st.phase));
        const starColor = st.cyan
          ? `rgba(186, 230, 253, ${0.86 * tw})`
          : `rgba(254, 249, 195, ${0.88 * tw})`;
        if (tw > 0.55) {
          this.drawFourPointStar(st.x, st.y, st.radius * (1.2 + tw * 1.1), starColor);
        } else {
          ctx.fillStyle = starColor;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.radius * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle pulsing cyan radar-sweep arcs tucked cleanly on top & bottom aerospace margins
      const radarSites: ReadonlyArray<{ x: number; y: number; r: number; speed: number; phase: number }> = [
        { x: 146, y: 58, r: 44, speed: 1.15, phase: 0.2 },
        { x: 1094, y: 56, r: 46, speed: -1.05, phase: 1.8 },
        { x: 162, y: 658, r: 42, speed: 0.95, phase: 3.1 },
        { x: 1072, y: 656, r: 44, speed: -1.2, phase: 4.5 },
      ];
      for (let i = 0; i < radarSites.length; i++) {
        const rs = radarSites[i];
        const sweepA = animT * rs.speed + rs.phase;
        const pingF = (animT * 0.45 + i * 0.27) % 1;

        ctx.save();
        ctx.translate(rs.x, rs.y);

        // Faint concentric radar grid rings
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, rs.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, rs.r * 0.56, 0, Math.PI * 2);
        ctx.stroke();

        // Expanding soft telemetry ping ring
        ctx.strokeStyle = `rgba(103, 232, 249, ${(1 - pingF) * 0.34})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 8 + pingF * (rs.r - 6), 0, Math.PI * 2);
        ctx.stroke();

        // Translucent rotating cyan radar-sweep wedge
        ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, rs.r, sweepA, sweepA + 0.72);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(125, 211, 252, 0.46)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(sweepA + 0.72) * rs.r, Math.sin(sweepA + 0.72) * rs.r);
        ctx.stroke();

        // Tiny glowing radar center beacon
        ctx.fillStyle = 'rgba(186, 230, 253, 0.75)';
        ctx.beginPath();
        ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Warm thermal glow breathing from central Launch Blast Pit Grate (575, 355) & gantry rim lights
      const pitGlow = this.getGlowSprite(
        'moon-blast-pit-heat',
        128,
        [
          [0, 'rgba(254, 215, 170, 0.30)'],
          [0.45, 'rgba(249, 115, 22, 0.16)'],
          [0.82, 'rgba(234, 88, 12, 0.05)'],
          [1, 'rgba(14, 23, 42, 0)'],
        ],
        0.08
      );
      const cyanGantry = this.getGlowSprite(
        'moon-gantry-cyan',
        128,
        [
          [0, 'rgba(186, 230, 253, 0.22)'],
          [0.5, 'rgba(56, 189, 248, 0.09)'],
          [1, 'rgba(14, 23, 42, 0)'],
        ],
        0.06
      );
      if (pitGlow) {
        ctx.globalAlpha = 0.74 + 0.26 * Math.sin(animT * 2.8);
        ctx.drawImage(pitGlow, 575 - 115, 355 - 115, 230, 230);
      }
      if (cyanGantry) {
        ctx.globalAlpha = 0.72 + 0.28 * Math.sin(animT * 1.9 + 0.8);
        ctx.drawImage(cyanGantry, 575 - 150, 54 - 90, 300, 180);
        ctx.globalAlpha = 0.68 + 0.32 * Math.sin(animT * 2.2 + 2.4);
        ctx.drawImage(cyanGantry, 575 - 150, 662 - 90, 300, 180);
      }
      ctx.restore();
      return;
    }

    if (isYacht) {
      // Day 6 (Sunset IPO Yacht): Sparkling turquoise ocean waves & sunset shimmer flecks along top (y < 95) & bottom (y > 635) water margins + gentle warm sunset lens glow!
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Gently animated translucent turquoise & white-foam wave crests in top (y < 95) & bottom (y > 635) ocean strips
      const waveBands: ReadonlyArray<{ y: number; amp: number; speed: number; phase: number; aqua: boolean }> = [
        { y: 18, amp: 2.8, speed: 24, phase: 0.2, aqua: true },
        { y: 42, amp: 3.1, speed: -18, phase: 1.7, aqua: false },
        { y: 68, amp: 2.4, speed: 28, phase: 3.1, aqua: true },
        { y: 84, amp: 1.9, speed: -14, phase: 4.5, aqua: false },
        { y: 646, amp: 2.2, speed: 20, phase: 0.9, aqua: true },
        { y: 668, amp: 2.9, speed: -24, phase: 2.4, aqua: false },
        { y: 692, amp: 3.2, speed: 26, phase: 4.1, aqua: true },
        { y: 710, amp: 2.1, speed: -16, phase: 5.2, aqua: false },
      ];
      for (let b = 0; b < waveBands.length; b++) {
        const band = waveBands[b];
        const drift = animT * band.speed;
        ctx.strokeStyle = band.aqua
          ? 'rgba(103, 232, 249, 0.30)'
          : 'rgba(255, 250, 232, 0.34)';
        ctx.lineWidth = band.aqua ? 2.2 : 1.6;
        ctx.setLineDash([28, 34]);
        ctx.lineDashOffset = -drift + band.phase * 19;
        ctx.beginPath();
        for (let x = 0; x <= LOGICAL_W; x += 64) {
          const wy = band.y + Math.sin(x * 0.018 + animT * 1.45 + band.phase) * band.amp;
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Sparkling sunset-gold & turquoise shimmer flecks strictly along top (y < 92) & bottom (y > 638) water margins
      for (let i = 0; i < 34; i++) {
        const isTop = i < 17;
        const idx = isTop ? i : i - 17;
        const sx =
          ((hash01(idx * 37.3 + (isTop ? 1.1 : 5.7)) * LOGICAL_W +
            animT * (isTop ? 7 : -6) +
            LOGICAL_W) %
            (LOGICAL_W - 24)) +
          12;
        const sy = isTop
          ? 12 + hash01(idx * 19.7 + 2.3) * 76
          : 642 + hash01(idx * 23.1 + 8.4) * 68;
        const tw = Math.max(0, Math.sin(animT * (3.2 + (idx % 4) * 0.7) + idx * 1.9));
        if (tw < 0.22) continue;
        const isWarm = idx % 3 !== 0;
        ctx.fillStyle = isWarm
          ? `rgba(254, 240, 138, ${0.78 * tw})`
          : `rgba(186, 247, 255, ${0.72 * tw})`;
        ctx.beginPath();
        ctx.ellipse(sx, sy, 3.2 + tw * 4.4, 1.05 + tw * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        if (tw > 0.78 && idx % 2 === 0) {
          this.drawFourPointStar(
            sx,
            sy,
            2.6 + tw * 2.4,
            isWarm ? `rgba(255, 251, 224, ${0.85 * tw})` : `rgba(224, 250, 255, ${0.8 * tw})`
          );
        }
      }

      // Gentle warm sunset lens glow bathing the upper-left marina horizon & starboard rim
      const sunsetLens = this.getGlowSprite(
        'yacht-sunset-lens',
        128,
        [
          [0, 'rgba(255, 241, 184, 0.28)'],
          [0.42, 'rgba(251, 146, 60, 0.14)'],
          [0.78, 'rgba(244, 63, 94, 0.05)'],
          [1, 'rgba(12, 35, 64, 0)'],
        ],
        0.06
      );
      const champagneGlow = this.getGlowSprite(
        'yacht-sunset-champagne',
        128,
        [
          [0, 'rgba(254, 249, 195, 0.22)'],
          [0.5, 'rgba(250, 204, 21, 0.09)'],
          [1, 'rgba(12, 35, 64, 0)'],
        ],
        0.08
      );
      const lensPulse = 0.78 + 0.22 * Math.sin(animT * 1.35);
      if (sunsetLens) {
        ctx.globalAlpha = lensPulse;
        ctx.drawImage(sunsetLens, 195 - 240, 56 - 180, 480, 360);
        ctx.globalAlpha = lensPulse * 0.72;
        ctx.drawImage(sunsetLens, 1085 - 210, 74 - 165, 420, 330);
      }
      if (champagneGlow) {
        ctx.globalAlpha = 0.72 + 0.28 * Math.sin(animT * 1.9 + 1.1);
        ctx.drawImage(champagneGlow, 550 - 115, 355 - 115, 230, 230);
      }
      ctx.restore();
      return;
    }

    if (isStudio) {
      // Day 4 (Studio Backlot): Gentle pulsing warm softbox & crimson/magenta neon studio rim glows near edges
      const softPulseA = 0.76 + 0.24 * Math.sin(animT * 1.7);
      const softPulseB = 0.76 + 0.24 * Math.sin(animT * 2.1 + 1.9);
      const warmSoftbox = this.getGlowSprite(
        'studio-softbox-warm',
        128,
        [
          [0, 'rgba(254, 243, 199, 0.24)'],
          [0.48, 'rgba(251, 191, 36, 0.10)'],
          [1, 'rgba(25, 23, 41, 0)'],
        ],
        0.06
      );
      const crimsonNeon = this.getGlowSprite(
        'studio-neon-crimson',
        128,
        [
          [0, 'rgba(244, 63, 94, 0.22)'],
          [0.52, 'rgba(217, 70, 239, 0.09)'],
          [1, 'rgba(25, 23, 41, 0)'],
        ],
        0.06
      );
      const goldSpotPool = this.getGlowSprite(
        'studio-center-pool',
        128,
        [
          [0, 'rgba(254, 249, 195, 0.18)'],
          [0.55, 'rgba(245, 158, 11, 0.07)'],
          [1, 'rgba(25, 23, 41, 0)'],
        ],
        0.08
      );

      ctx.save();
      if (warmSoftbox) {
        // Aligned directly to the 4 painted corner studio softboxes on map-studio.webp
        ctx.globalAlpha = softPulseA;
        ctx.drawImage(warmSoftbox, 130 - 155, 68 - 135, 310, 270);
        ctx.globalAlpha = softPulseB;
        ctx.drawImage(warmSoftbox, 1054 - 155, 68 - 135, 310, 270);
        ctx.globalAlpha = softPulseB * 0.92;
        ctx.drawImage(warmSoftbox, 144 - 150, 610 - 130, 300, 260);
        ctx.globalAlpha = softPulseA * 0.92;
        ctx.drawImage(warmSoftbox, 1138 - 150, 610 - 130, 300, 260);
      }
      if (crimsonNeon) {
        // Aligned to painted magenta/neon studio wall strips along top & bottom edges
        ctx.globalAlpha = softPulseB * 0.85;
        ctx.drawImage(crimsonNeon, 228 - 115, 52 - 90, 230, 180);
        ctx.globalAlpha = softPulseA * 0.8;
        ctx.drawImage(crimsonNeon, 616 - 120, 56 - 90, 240, 180);
        ctx.globalAlpha = softPulseA * 0.85;
        ctx.drawImage(crimsonNeon, 198 - 120, 650 - 95, 240, 190);
        ctx.globalAlpha = softPulseB * 0.85;
        ctx.drawImage(crimsonNeon, 1068 - 120, 650 - 95, 240, 190);
      }
      if (goldSpotPool) {
        ctx.globalAlpha = 0.72 + 0.28 * Math.sin(animT * 2.4);
        ctx.drawImage(goldSpotPool, 620 - 110, 355 - 110, 220, 220);
      }
      ctx.restore();
      return;
    }

    if (isCourt) {
      // Day 5 (Grand Courthouse Plaza): Drifting golden sunbeams + animated rippling Scales Fountain water shimmer at (741, 338)
      ctx.save();
      // 3 subtle diagonal golden-hour sunbeam shafts drifting slowly across the marble plaza
      for (let i = 0; i < 3; i++) {
        const sweep = Math.sin(animT * 0.28 + i * 2.1) * 34;
        const bx = 210 + i * 335 + sweep;
        const beamW = 135 + (i % 2) * 38;
        const alpha = 0.055 + 0.025 * Math.sin(animT * 0.8 + i * 1.7);
        const beamGrad = ctx.createLinearGradient(bx, 0, bx + 260, LOGICAL_H);
        beamGrad.addColorStop(0, `rgba(255, 248, 210, ${alpha * 1.4})`);
        beamGrad.addColorStop(0.55, `rgba(253, 224, 71, ${alpha})`);
        beamGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(bx - beamW * 0.5, 0);
        ctx.lineTo(bx + beamW * 0.5, 0);
        ctx.lineTo(bx + beamW * 0.5 + 290, LOGICAL_H);
        ctx.lineTo(bx - beamW * 0.5 + 290, LOGICAL_H);
        ctx.closePath();
        ctx.fill();
      }

      // Animated rippling Scales Fountain water shimmer aligned pixel-perfectly inside painted turquoise basin at (741, 338)!
      const fx = 741;
      const fy = 338;
      const waterHalo = this.getGlowSprite(
        'court-fountain-aqua',
        128,
        [
          [0, 'rgba(224, 242, 254, 0.22)'],
          [0.52, 'rgba(56, 189, 248, 0.16)'],
          [0.82, 'rgba(20, 184, 166, 0.08)'],
          [1, 'rgba(14, 116, 144, 0)'],
        ],
        0.15
      );
      if (waterHalo) {
        ctx.globalAlpha = 0.78 + 0.22 * Math.sin(animT * 2.2);
        ctx.drawImage(waterHalo, fx - 58, fy - 44, 116, 88);
      }

      // Clip ripples cleanly inside the painted turquoise inner fountain oval so stone border & scales stay sharp
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(fx, fy - 2, 54, 38, 0, 0, Math.PI * 2);
      ctx.clip();

      // 3 expanding concentric translucent water ripples radiating out from the golden scales pedestal
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const rp = (animT * 0.55 + rIdx * 0.333) % 1;
        const rx = 14 + rp * 40;
        const ry = 9 + rp * 28;
        const rAlpha = (1 - rp) * 0.58;
        ctx.strokeStyle = `rgba(224, 250, 255, ${rAlpha})`;
        ctx.lineWidth = 1.7 - rp * 0.75;
        ctx.beginPath();
        ctx.ellipse(fx, fy - 1, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Orbiting sunlit golden-aqua caustic glints shimmering on the turquoise water surface
      for (let g = 0; g < 10; g++) {
        const ang = (g / 10) * Math.PI * 2 + animT * 0.45;
        const ringScale = g % 2 === 0 ? 0.76 : 0.48;
        const gx = fx + Math.cos(ang) * 50 * ringScale;
        const gy = fy - 2 + Math.sin(ang) * 34 * ringScale;
        const tw = 0.32 + 0.68 * Math.max(0, Math.sin(animT * 4.0 + g * 1.9));
        ctx.fillStyle =
          g % 2 === 0 ? `rgba(255, 252, 230, ${0.78 * tw})` : `rgba(186, 242, 255, ${0.72 * tw})`;
        ctx.beginPath();
        ctx.ellipse(gx, gy, 3.4 * tw, 1.45 * tw, ang * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Soft golden glimmer halos on the painted courthouse lamp posts lining top & bottom margins
      const lampGlow = this.getGlowSprite('court-lamp-warm', 64, [
        [0, 'rgba(254, 249, 195, 0.38)'],
        [0.48, 'rgba(251, 191, 36, 0.16)'],
        [1, 'rgba(245, 158, 11, 0)'],
      ]);
      if (lampGlow) {
        const lampPts: ReadonlyArray<[number, number]> = [
          [132, 60],
          [368, 56],
          [912, 56],
          [1148, 60],
          [132, 642],
          [352, 646],
          [928, 646],
          [1148, 642],
        ];
        for (let i = 0; i < lampPts.length; i++) {
          const [lx, ly] = lampPts[i];
          ctx.globalAlpha = 0.75 + 0.25 * Math.sin(animT * 3.4 + i * 1.3);
          ctx.drawImage(lampGlow, lx - 32, ly - 32, 64, 64);
        }
      }
      ctx.restore();
      return;
    }

    if (isFurnace) {
      // Drifting midnight server haze shadows (pre-baked soft cloud sprite)
      const cloudSprite = this.getGlowSprite(
        'cloud-furnace',
        128,
        [
          [0, 'rgba(11, 17, 38, 0.8)'],
          [0.6, 'rgba(30, 27, 75, 0.42)'],
          [1, 'rgba(11, 17, 38, 0)'],
        ],
        0.08
      );
      if (cloudSprite) {
        ctx.save();
        for (const c of CLOUD_SHADOWS) {
          const span = LOGICAL_W + c.rx * 3;
          const cx = ((c.baseX + animT * c.speed * 0.72) % span) - c.rx * 1.4;
          const cy = c.baseY + Math.sin(animT * 0.18 + c.baseX) * 12;
          ctx.save();
          ctx.globalAlpha = c.alpha;
          ctx.translate(cx, cy);
          ctx.rotate(-0.14);
          ctx.drawImage(cloudSprite, -c.rx, -c.ry, c.rx * 2, c.ry * 2);
          ctx.restore();
        }
        ctx.restore();
      }

      // Gentle breathing neon-cyan / violet server-monolith & warm amber GPU-vent glows aligned to map-furnace.webp landmarks
      const pulseA = 0.78 + 0.22 * Math.sin(animT * 1.9);
      const pulseB = 0.78 + 0.22 * Math.sin(animT * 2.3 + 1.8);
      const cyanRack = this.getGlowSprite(
        'furnace-rack-cyan',
        128,
        [
          [0, 'rgba(34, 211, 238, 0.18)'],
          [0.55, 'rgba(56, 189, 248, 0.07)'],
          [1, 'rgba(15, 23, 42, 0)'],
        ],
        0.07
      );
      const violetRack = this.getGlowSprite(
        'furnace-rack-violet',
        128,
        [
          [0, 'rgba(217, 70, 239, 0.19)'],
          [0.55, 'rgba(168, 85, 247, 0.07)'],
          [1, 'rgba(15, 23, 42, 0)'],
        ],
        0.06
      );
      const amberVent = this.getGlowSprite(
        'furnace-vent-amber',
        128,
        [
          [0, 'rgba(251, 146, 60, 0.22)'],
          [0.5, 'rgba(245, 158, 11, 0.08)'],
          [1, 'rgba(15, 23, 42, 0)'],
        ],
        0.06
      );

      ctx.save();
      if (cyanRack) {
        ctx.globalAlpha = pulseB;
        ctx.drawImage(cyanRack, 164 - 145, 72 - 145, 290, 290);
      }
      if (violetRack) {
        ctx.globalAlpha = pulseA;
        ctx.drawImage(violetRack, 1132 - 165, 66 - 165, 330, 330);
      }
      if (amberVent) {
        ctx.globalAlpha = pulseB;
        ctx.drawImage(amberVent, 152 - 155, 672 - 155, 310, 310);
        ctx.globalAlpha = pulseA;
        ctx.drawImage(amberVent, 1124 - 160, 674 - 160, 320, 320);
      }
      ctx.restore();
      return;
    }

    if (!isBridge) {
      // Stage 1 (Meadow): Animated brook highlights + drifting cloud shadows + sunlit pollen motes
      this.drawBrookHighlights(engine);

      const cloudSprite = this.getGlowSprite(
        'cloud-meadow',
        128,
        [
          [0, 'rgba(18, 44, 28, 1)'],
          [0.6, 'rgba(18, 44, 28, 0.55)'],
          [1, 'rgba(18, 44, 28, 0)'],
        ],
        0.08
      );
      if (cloudSprite) {
        ctx.save();
        for (const c of CLOUD_SHADOWS) {
          const span = LOGICAL_W + c.rx * 3;
          const cx = ((c.baseX + engine.time * c.speed) % span) - c.rx * 1.4;
          const cy = c.baseY + Math.sin(engine.time * 0.22 + c.baseX) * 14;
          ctx.save();
          ctx.globalAlpha = c.alpha;
          ctx.translate(cx, cy);
          ctx.rotate(-0.14);
          ctx.drawImage(cloudSprite, -c.rx, -c.ry, c.rx * 2, c.ry * 2);
          ctx.restore();

          ctx.save();
          ctx.globalAlpha = c.alpha;
          ctx.translate(cx + c.rx * 0.34, cy - c.ry * 0.22);
          ctx.rotate(-0.1);
          ctx.drawImage(
            cloudSprite,
            -c.rx * 0.58,
            -c.ry * 0.65,
            c.rx * 1.16,
            c.ry * 1.3
          );
          ctx.restore();
        }
        ctx.restore();
      }

      // Soft sunlit pollen / dandelion motes drifting gently
      ctx.save();
      for (let i = 0; i < 16; i++) {
        const px = (i * 193 + engine.time * (10 + (i % 4) * 2.5)) % LOGICAL_W;
        const py = 75 + ((i * 97 + Math.sin(engine.time * 0.9 + i * 1.4) * 22) % 580);
        const twinkle = 0.22 + 0.32 * (0.5 + 0.5 * Math.sin(engine.time * 2.4 + i * 2.1));
        ctx.fillStyle = `rgba(255, 253, 210, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.8 + (i % 3) * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    // Stage 2 (EU Audit Canyon): Animated alpine waterfall glints + glowing painted canyon lanterns
    this.drawBridgeAlpineHighlights(animT);

    // Drifting twilight cloud shadows (cool slate-indigo dusk tones)
    const bridgeCloudSprite = this.getGlowSprite(
      'cloud-bridge',
      128,
      [
        [0, 'rgba(22, 24, 48, 0.92)'],
        [0.6, 'rgba(28, 25, 52, 0.48)'],
        [1, 'rgba(22, 24, 48, 0)'],
      ],
      0.08
    );
    if (bridgeCloudSprite) {
      ctx.save();
      for (const c of CLOUD_SHADOWS) {
        const span = LOGICAL_W + c.rx * 3;
        const cx = ((c.baseX + animT * c.speed * 0.85) % span) - c.rx * 1.4;
        const cy = c.baseY + Math.sin(animT * 0.2 + c.baseX) * 14;
        ctx.save();
        ctx.globalAlpha = c.alpha;
        ctx.translate(cx, cy);
        ctx.rotate(-0.14);
        ctx.drawImage(bridgeCloudSprite, -c.rx, -c.ry, c.rx * 2, c.ry * 2);
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = c.alpha;
        ctx.translate(cx + c.rx * 0.34, cy - c.ry * 0.22);
        ctx.rotate(-0.1);
        ctx.drawImage(
          bridgeCloudSprite,
          -c.rx * 0.58,
          -c.ry * 0.65,
          c.rx * 1.16,
          c.ry * 1.3
        );
        ctx.restore();
      }
      ctx.restore();
    }

    // Subtle drifting autumn leaf flecks in the highland breeze
    ctx.save();
    for (let i = 0; i < 10; i++) {
      const lx = (i * 157 + animT * (14 + (i % 3) * 4)) % (LOGICAL_W + 40) - 20;
      const ly = 72 + ((i * 89 + animT * (6 + (i % 2) * 3) + Math.sin(animT * 1.4 + i) * 18) % 580);
      const rot = animT * (1.2 + (i % 3) * 0.4) + i;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(234, 88, 12, 0.48)' : 'rgba(245, 158, 11, 0.46)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.2, 2.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  private drawBridgeAlpineHighlights(t: number): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Animated whitewater ribbons & splash foam on top-right alpine waterfall of map-bridge.webp
    for (let idx = 0; idx < BRIDGE_WATERFALL_STREAMS.length; idx++) {
      const [p0, p1, p2] = BRIDGE_WATERFALL_STREAMS[idx];
      ctx.strokeStyle = 'rgba(224, 247, 255, 0.44)';
      ctx.lineWidth = 2.8;
      ctx.setLineDash([8, 13]);
      ctx.lineDashOffset = -t * 34 + idx * 9;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 17]);
      ctx.lineDashOffset = -t * 42 + idx * 13;
      ctx.beginPath();
      ctx.moveTo(p0.x - 4, p0.y + 3);
      ctx.quadraticCurveTo(p1.x - 3, p1.y + 3, p2.x - 2, p2.y + 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Bubbling mist at the top-right waterfall splash pool
    for (let b = 0; b < 5; b++) {
      const bp = (t * 2.2 + b * 0.47) % 1;
      const bx = 1158 + Math.sin(b * 2.1 + t * 2.4) * 16;
      const by = 122 - bp * 7;
      ctx.fillStyle = `rgba(240, 252, 255, ${(1 - bp) * 0.68})`;
      ctx.beginPath();
      ctx.arc(bx, by, 2 + (1 - bp) * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft warm flickering amber halo around the two painted wooden canyon lanterns on map-bridge.webp
    const paintedGlow = this.getGlowSprite(
      'bridge-painted-lantern',
      64,
      [
        [0, 'rgba(254, 240, 138, 0.42)'],
        [0.45, 'rgba(251, 191, 36, 0.22)'],
        [1, 'rgba(245, 158, 11, 0)'],
      ],
      0.08
    );
    if (paintedGlow) {
      for (let i = 0; i < BRIDGE_PAINTED_LANTERNS.length; i++) {
        const lp = BRIDGE_PAINTED_LANTERNS[i];
        const pulse = 0.78 + 0.22 * Math.sin(t * 4.4 + i * 2.1);
        ctx.globalAlpha = pulse;
        ctx.drawImage(paintedGlow, lp.x - 46, lp.y - 46, 92, 92);
      }
    }

    ctx.restore();
  }

  private drawTwilightFireflies(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const warmHalo = this.getGlowSprite('firefly-warm', 64, [
      [0, 'rgba(254, 249, 195, 0.85)'],
      [0.35, 'rgba(250, 204, 21, 0.42)'],
      [1, 'rgba(245, 158, 11, 0)'],
    ]);
    const amberHalo = this.getGlowSprite('firefly-amber', 64, [
      [0, 'rgba(255, 247, 214, 0.82)'],
      [0.35, 'rgba(251, 191, 36, 0.38)'],
      [1, 'rgba(234, 88, 12, 0)'],
    ]);

    ctx.save();
    for (const f of TWILIGHT_FIREFLIES) {
      const x = f.baseX + Math.sin(t * f.speedX + f.phase) * f.ampX;
      const y = f.baseY + Math.cos(t * f.speedY + f.phase * 1.37) * f.ampY;
      const glowWave = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * f.pulseSpeed + f.phase));
      const haloR = f.radius * (4.4 + glowWave * 2.4);

      const haloSprite = f.warmth > 0.45 ? warmHalo : amberHalo;
      if (haloSprite) {
        ctx.globalAlpha = glowWave;
        ctx.drawImage(haloSprite, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }

      // Bright pinprick firefly core
      ctx.globalAlpha = 0.55 + 0.45 * glowWave;
      ctx.fillStyle = '#ffffe8';
      ctx.beginPath();
      ctx.arc(x, y, f.radius * (0.65 + 0.35 * glowWave), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawMidnightFurnaceSparks(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const cyanHalo = this.getGlowSprite('spark-cyan', 64, [
      [0, 'rgba(207, 250, 254, 0.84)'],
      [0.36, 'rgba(34, 211, 238, 0.42)'],
      [1, 'rgba(14, 165, 233, 0)'],
    ]);
    const amberHalo = this.getGlowSprite('spark-amber', 64, [
      [0, 'rgba(254, 249, 195, 0.86)'],
      [0.38, 'rgba(251, 146, 60, 0.44)'],
      [1, 'rgba(234, 88, 12, 0)'],
    ]);
    const violetHalo = this.getGlowSprite('spark-violet', 64, [
      [0, 'rgba(250, 232, 255, 0.78)'],
      [0.38, 'rgba(192, 132, 252, 0.38)'],
      [1, 'rgba(126, 34, 206, 0)'],
    ]);

    ctx.save();
    ctx.lineCap = 'round';
    const wrapW = LOGICAL_W + 64;
    const wrapH = LOGICAL_H - 72;

    for (const sp of FURNACE_SPARKS) {
      // Smooth continuous upward + rightward drift with gentle breeze sway
      const rawX = (sp.baseX + t * sp.driftX) % wrapW;
      const x = rawX - 32 + Math.sin(t * sp.swaySpeed + sp.phase) * sp.swayAmp;
      const rawY = (((sp.baseY - t * sp.riseSpeed) % wrapH) + wrapH) % wrapH;
      const y = 44 + rawY;

      const pulse = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * sp.pulseSpeed + sp.phase));
      const haloR = sp.radius * (4.2 + pulse * 2.2);

      // Subtle rising ember streak behind amber GPU sparks
      if (sp.palette === 'amber') {
        ctx.globalAlpha = 0.32 * pulse;
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = Math.max(1.1, sp.radius * 0.7);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - sp.driftX * 0.26, y + sp.riseSpeed * 0.36);
        ctx.stroke();
      }

      const haloSprite =
        sp.palette === 'cyan' ? cyanHalo : sp.palette === 'amber' ? amberHalo : violetHalo;
      if (haloSprite) {
        ctx.globalAlpha = pulse;
        ctx.drawImage(haloSprite, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }

      // Bright crisp spark core
      ctx.globalAlpha =
        sp.palette === 'cyan'
          ? 0.62 + 0.38 * pulse
          : sp.palette === 'amber'
            ? 0.65 + 0.35 * pulse
            : 0.58 + 0.42 * pulse;
      ctx.fillStyle =
        sp.palette === 'cyan' ? '#e0f2fe' : sp.palette === 'amber' ? '#fef3c7' : '#f5d0fe';
      ctx.beginPath();
      ctx.arc(x, y, sp.radius * (0.62 + 0.36 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  private drawStudioDustMotes(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const goldHalo = this.getGlowSprite('studio-mote-gold', 48, [
      [0, 'rgba(254, 249, 195, 0.84)'],
      [0.38, 'rgba(250, 204, 21, 0.38)'],
      [1, 'rgba(245, 158, 11, 0)'],
    ]);
    const roseHalo = this.getGlowSprite('studio-mote-rose', 48, [
      [0, 'rgba(255, 228, 230, 0.78)'],
      [0.4, 'rgba(244, 63, 94, 0.34)'],
      [1, 'rgba(217, 70, 239, 0)'],
    ]);

    ctx.save();
    for (const m of STUDIO_DUST_MOTES) {
      const x = m.baseX + Math.sin(t * m.speedX + m.phase) * m.ampX;
      const y = m.baseY + Math.cos(t * m.speedY + m.phase * 1.29) * m.ampY;
      const pulse = 0.26 + 0.74 * (0.5 + 0.5 * Math.sin(t * m.pulseSpeed + m.phase));
      const haloR = m.radius * (4.0 + pulse * 2.0);
      const sprite = m.tone === 'rose' ? roseHalo : goldHalo;
      if (sprite) {
        ctx.globalAlpha = pulse * 0.78;
        ctx.drawImage(sprite, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }
      ctx.globalAlpha = 0.5 + 0.45 * pulse;
      ctx.fillStyle =
        m.tone === 'rose' ? '#ffe4e6' : m.tone === 'champagne' ? '#fffbeb' : '#fef08a';
      ctx.beginPath();
      ctx.arc(x, y, m.radius * (0.58 + 0.38 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawCourtSunMotes(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const sunHalo = this.getGlowSprite('court-mote-sun', 48, [
      [0, 'rgba(255, 251, 235, 0.85)'],
      [0.42, 'rgba(253, 224, 71, 0.34)'],
      [1, 'rgba(217, 119, 6, 0)'],
    ]);

    ctx.save();
    const wrapW = LOGICAL_W + 64;
    const wrapH = LOGICAL_H - 64;
    for (const m of COURT_SUN_MOTES) {
      const x = ((m.baseX + t * m.driftX) % wrapW) - 32;
      const rawY = (((m.baseY + t * m.driftY) % wrapH) + wrapH) % wrapH;
      const y = 32 + rawY + Math.sin(t * m.swaySpeed + m.phase) * m.swayAmp;
      const pulse = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * m.pulseSpeed + m.phase));
      const haloR = m.radius * (3.6 + pulse * 1.8);
      if (sunHalo) {
        ctx.globalAlpha = pulse * 0.65;
        ctx.drawImage(sunHalo, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }
      ctx.globalAlpha = 0.52 + 0.42 * pulse;
      ctx.fillStyle = m.warm ? '#fef9c3' : '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, m.radius * (0.55 + 0.4 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawYachtSunsetMotes(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const goldHalo = this.getGlowSprite('yacht-mote-gold', 48, [
      [0, 'rgba(255, 250, 224, 0.85)'],
      [0.4, 'rgba(251, 191, 36, 0.36)'],
      [1, 'rgba(249, 115, 22, 0)'],
    ]);
    const aquaHalo = this.getGlowSprite('yacht-mote-aqua', 48, [
      [0, 'rgba(224, 250, 255, 0.82)'],
      [0.42, 'rgba(56, 189, 248, 0.32)'],
      [1, 'rgba(14, 116, 144, 0)'],
    ]);

    ctx.save();
    const wrapW = LOGICAL_W + 64;
    for (const m of YACHT_SUNSET_MOTES) {
      const x = ((m.baseX + t * m.driftX) % wrapW) - 32;
      const y = m.baseY + Math.sin(t * m.swaySpeed + m.phase) * m.ampY;
      const pulse = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * m.pulseSpeed + m.phase));
      const haloR = m.radius * (3.6 + pulse * 1.9);
      const sprite = m.tone === 'aqua' ? aquaHalo : goldHalo;
      if (sprite) {
        ctx.globalAlpha = pulse * 0.68;
        ctx.drawImage(sprite, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }
      ctx.globalAlpha = 0.54 + 0.42 * pulse;
      ctx.fillStyle =
        m.tone === 'aqua' ? '#e0f2fe' : m.tone === 'champagne' ? '#fffbeb' : '#fef08a';
      ctx.beginPath();
      ctx.arc(x, y, m.radius * (0.56 + 0.38 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawMoonLaunchEmbers(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const amberHalo = this.getGlowSprite('moon-ember-amber', 48, [
      [0, 'rgba(255, 247, 214, 0.88)'],
      [0.38, 'rgba(249, 115, 22, 0.44)'],
      [1, 'rgba(194, 65, 12, 0)'],
    ]);
    const goldHalo = this.getGlowSprite('moon-ember-gold', 48, [
      [0, 'rgba(254, 249, 195, 0.86)'],
      [0.4, 'rgba(250, 204, 21, 0.38)'],
      [1, 'rgba(217, 119, 6, 0)'],
    ]);
    const cyanHalo = this.getGlowSprite('moon-ember-cyan', 48, [
      [0, 'rgba(224, 242, 254, 0.84)'],
      [0.4, 'rgba(56, 189, 248, 0.38)'],
      [1, 'rgba(14, 165, 233, 0)'],
    ]);

    ctx.save();
    ctx.lineCap = 'round';
    const wrapW = LOGICAL_W + 64;
    const wrapH = LOGICAL_H - 72;
    for (const em of MOON_LAUNCH_EMBERS) {
      const rawX = (em.baseX + t * em.driftX) % wrapW;
      const x = rawX - 32 + Math.sin(t * em.swaySpeed + em.phase) * em.swayAmp;
      const rawY = (((em.baseY - t * em.riseSpeed) % wrapH) + wrapH) % wrapH;
      const y = 38 + rawY;
      const pulse = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * em.pulseSpeed + em.phase));
      const haloR = em.radius * (3.9 + pulse * 2.1);

      if (em.palette !== 'cyan') {
        ctx.globalAlpha = 0.32 * pulse;
        ctx.strokeStyle = em.palette === 'amber' ? '#fb923c' : '#fde047';
        ctx.lineWidth = Math.max(1.0, em.radius * 0.65);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - em.driftX * 0.24, y + em.riseSpeed * 0.34);
        ctx.stroke();
      }

      const sprite = em.palette === 'amber' ? amberHalo : em.palette === 'gold' ? goldHalo : cyanHalo;
      if (sprite) {
        ctx.globalAlpha = pulse * 0.84;
        ctx.drawImage(sprite, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }

      ctx.globalAlpha = 0.6 + 0.38 * pulse;
      ctx.fillStyle =
        em.palette === 'amber' ? '#ffedd5' : em.palette === 'gold' ? '#fef9c3' : '#e0f2fe';
      ctx.beginPath();
      ctx.arc(x, y, em.radius * (0.58 + 0.38 * pulse), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawMetaPolyhedronMotes(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const cyanHalo = this.getGlowSprite('meta-mote-cyan', 48, [
      [0, 'rgba(207, 250, 254, 0.85)'],
      [0.4, 'rgba(34, 211, 238, 0.38)'],
      [1, 'rgba(6, 182, 212, 0)'],
    ]);
    const magHalo = this.getGlowSprite('meta-mote-mag', 48, [
      [0, 'rgba(250, 232, 255, 0.85)'],
      [0.4, 'rgba(232, 121, 249, 0.38)'],
      [1, 'rgba(192, 38, 211, 0)'],
    ]);
    const goldHalo = this.getGlowSprite('meta-mote-gold', 48, [
      [0, 'rgba(254, 249, 195, 0.82)'],
      [0.4, 'rgba(250, 204, 21, 0.34)'],
      [1, 'rgba(217, 119, 6, 0)'],
    ]);

    ctx.save();
    const wrapW = LOGICAL_W + 72;
    const wrapH = LOGICAL_H - 76;
    for (const m of META_FLOAT_MOTES) {
      const rawX = (((m.baseX + t * m.driftX) % wrapW) + wrapW) % wrapW;
      const x = rawX - 36 + Math.sin(t * m.swaySpeed + m.phase) * m.swayAmp;
      const rawY = (((m.baseY - t * m.riseSpeed) % wrapH) + wrapH) % wrapH;
      const y = 38 + rawY;
      const pulse = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * m.pulseSpeed + m.phase));
      const haloR = m.radius * (2.6 + pulse * 1.4);

      const sprite =
        m.palette === 'cyan' ? cyanHalo : m.palette === 'magenta' ? magHalo : goldHalo;
      if (sprite) {
        ctx.globalAlpha = pulse * 0.62;
        ctx.drawImage(sprite, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }

      // Rotating translucent wireframe polyhedron silhouette
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * m.rotSpeed + m.phase);
      const r = m.radius * (0.78 + 0.26 * pulse);
      ctx.globalAlpha = 0.42 + 0.46 * pulse;
      ctx.strokeStyle =
        m.palette === 'cyan' ? '#67e8f9' : m.palette === 'magenta' ? '#f0abfc' : '#fef08a';
      ctx.fillStyle =
        m.palette === 'cyan'
          ? 'rgba(34, 211, 238, 0.16)'
          : m.palette === 'magenta'
            ? 'rgba(232, 121, 249, 0.16)'
            : 'rgba(250, 204, 21, 0.14)';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let v = 0; v < m.sides; v++) {
        const a = (v / m.sides) * Math.PI * 2;
        const vx = Math.cos(a) * r;
        const vy = Math.sin(a) * r * (m.sides === 4 ? 1.25 : 1);
        if (v === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tiny crisp specular core dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(0.9, r * 0.22), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  private drawCasinoChandelierSparkles(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const goldGlow = this.getGlowSprite('casino-sparkle-gold', 48, [
      [0, 'rgba(255, 253, 232, 0.90)'],
      [0.42, 'rgba(250, 204, 21, 0.42)'],
      [1, 'rgba(217, 119, 6, 0)'],
    ]);
    const emeraldGlow = this.getGlowSprite('casino-sparkle-emerald', 48, [
      [0, 'rgba(209, 250, 229, 0.85)'],
      [0.42, 'rgba(16, 185, 129, 0.36)'],
      [1, 'rgba(6, 95, 70, 0)'],
    ]);

    ctx.save();
    for (const sp of CASINO_CHANDELIER_SPARKLES) {
      const x = sp.baseX + Math.sin(t * sp.speedX + sp.phase) * sp.ampX;
      const y = sp.baseY + Math.cos(t * sp.speedY + sp.phase * 1.2) * sp.ampY;
      const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * sp.pulseSpeed + sp.phase));
      const haloR = sp.radius * (2.6 + pulse * 1.4);

      const spr = sp.tone === 'emerald' ? emeraldGlow : goldGlow;
      if (spr) {
        ctx.globalAlpha = pulse * 0.65;
        ctx.drawImage(spr, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }

      ctx.globalAlpha = 0.45 + 0.52 * pulse;
      const col =
        sp.tone === 'gold' ? '#fde047' : sp.tone === 'champagne' ? '#fef9c3' : '#6ee7b7';
      if (pulse > 0.52) {
        this.drawFourPointStar(x, y, sp.radius * (1.25 + pulse * 0.9), col);
      } else {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, sp.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawOlympusCloudMotes(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const goldHalo = this.getGlowSprite('olympus-mote-gold', 48, [
      [0, 'rgba(255, 253, 224, 0.92)'],
      [0.45, 'rgba(250, 204, 21, 0.40)'],
      [1, 'rgba(234, 179, 8, 0)'],
    ]);
    const azureHalo = this.getGlowSprite('olympus-mote-azure', 48, [
      [0, 'rgba(224, 242, 254, 0.90)'],
      [0.45, 'rgba(56, 189, 248, 0.36)'],
      [1, 'rgba(2, 132, 199, 0)'],
    ]);

    ctx.save();
    const wrapW = LOGICAL_W + 72;
    const wrapH = LOGICAL_H - 72;
    for (const m of OLYMPUS_CLOUD_MOTES) {
      const rawX = (((m.baseX + t * m.driftX) % wrapW) + wrapW) % wrapW;
      const x = rawX - 36 + Math.sin(t * m.swaySpeed + m.phase) * m.swayAmp;
      const rawY = (((m.baseY - t * m.riseSpeed) % wrapH) + wrapH) % wrapH;
      const y = 36 + rawY;
      const pulse = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * m.pulseSpeed + m.phase));
      const haloR = m.radius * (2.5 + pulse * 1.3);

      const spr = m.tone === 'azure' ? azureHalo : goldHalo;
      if (spr) {
        ctx.globalAlpha = pulse * 0.58;
        ctx.drawImage(spr, x - haloR, y - haloR, haloR * 2, haloR * 2);
      }

      ctx.globalAlpha = 0.42 + 0.52 * pulse;
      const col = m.tone === 'gold' ? '#fde047' : m.tone === 'azure' ? '#7dd3fc' : '#ffffff';
      if (pulse > 0.56) {
        this.drawFourPointStar(x, y, m.radius * (1.2 + pulse * 0.85), col);
      } else {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, m.radius * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawBrookHighlights(engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawStreamRibbon = (pts: Vec2[], phaseShift: number) => {
      // Shimmering aqua flow line
      ctx.strokeStyle = 'rgba(224, 247, 255, 0.42)';
      ctx.lineWidth = 3.2;
      ctx.setLineDash([10, 14]);
      ctx.lineDashOffset = -t * 28 + phaseShift;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.quadraticCurveTo(pts[1].x, pts[1].y, pts[2].x, pts[2].y);
      ctx.stroke();

      // Secondary crisp sunlit highlight thread
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 19]);
      ctx.lineDashOffset = -t * 36 + phaseShift + 7;
      ctx.beginPath();
      ctx.moveTo(pts[0].x - 4, pts[0].y + 2);
      ctx.quadraticCurveTo(pts[1].x - 3, pts[1].y + 3, pts[2].x - 3, pts[2].y + 2);
      ctx.stroke();
    };

    drawStreamRibbon(BROOK_UPPER_PTS, 0);
    drawStreamRibbon(BROOK_MID_PTS, 11);
    drawStreamRibbon(BROOK_LOWER_PTS, 23);

    // Animated whitewater foam sparkles at both miniature waterfalls
    ctx.setLineDash([]);
    for (let f = 0; f < BROOK_FALLS.length; f++) {
      const wf = BROOK_FALLS[f];
      // Vertical rushing streaks
      for (let s = -1; s <= 1; s++) {
        const dropFrac = (t * 2.4 + f * 0.5 + (s + 1) * 0.31) % 1;
        const sx = wf.x + s * 5.5;
        const sy = wf.y - wf.h * 0.45 + dropFrac * wf.h * 0.7;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.65 * (1 - dropFrac * 0.5)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 1, sy + 5);
        ctx.stroke();
      }
      // Bubbling white mist at the waterfall splash pool
      for (let b = 0; b < 4; b++) {
        const bp = (t * 2.1 + b * 0.65 + f) % 1;
        const bx = wf.x + Math.sin(b * 2.3 + t * 2) * (wf.w * 0.42);
        const by = wf.y + wf.h * 0.45 - bp * 5;
        const br = 2 + (1 - bp) * 2.4;
        ctx.fillStyle = `rgba(240, 252, 255, ${(1 - bp) * 0.72})`;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Twinkling water glints on the brook surface
    const glintCoords: Vec2[] = [
      { x: 210, y: 24 },
      { x: 174, y: 92 },
      { x: 147, y: 103 },
      { x: 96, y: 150 },
      { x: 64, y: 162 },
    ];
    for (let i = 0; i < glintCoords.length; i++) {
      const g = glintCoords[i];
      const pulse = Math.max(0, Math.sin(t * 4.2 + i * 1.9));
      if (pulse < 0.25) continue;
      const r = 2.5 + pulse * 3.5;
      this.drawFourPointStar(g.x, g.y, r, `rgba(255, 255, 255, ${pulse * 0.85})`);
    }
    ctx.restore();
  }

  private bakeStaticRoads(sctx: CanvasRenderingContext2D, stage: StageConfig): void {
    const scenery = this.getStageScenery(stage);
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';

    const strokeStaticPaths = (
      width: number,
      color: string,
      dash?: number[],
      offsetY = 0
    ) => {
      sctx.save();
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      sctx.lineWidth = width;
      sctx.strokeStyle = color;
      if (dash) {
        sctx.setLineDash(dash);
      }
      if (scenery.combinedRoadPath && offsetY === 0) {
        sctx.stroke(scenery.combinedRoadPath);
      } else {
        for (const path of stage.sampledPaths) {
          sctx.beginPath();
          path.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y + offsetY);
            else sctx.lineTo(p.x, p.y + offsetY);
          });
          sctx.stroke();
        }
      }
      sctx.restore();
    };

    const bakeTuftShadows = (fillStyle: string) => {
      sctx.save();
      sctx.fillStyle = fillStyle;
      sctx.beginPath();
      for (const g of scenery.grassTufts) {
        const sx = g.x;
        const sy = g.y + 2 * g.scale;
        const rx = 7.5 * g.scale;
        const ry = 2.8 * g.scale;
        sctx.moveTo(sx + rx, sy);
        sctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
      }
      sctx.fill();
      sctx.restore();
    };

    if (isCasino) {
      // Stage 9 (Vegas IPO High-Roller Casino): Plush crimson-velvet & brushed-gold casino promenade framed by dark walnut-and-gold poker-chip borders, brass floor inlays & central Roulette Jackpot Medallion (565, 355)!
      strokeStaticPaths(74, 'rgba(6, 12, 10, 0.58)', undefined, 2.4);
      strokeStaticPaths(64, '#2c140a', undefined, 1.1); // Dark polished walnut casino border rail
      strokeStaticPaths(56, '#854d0e', undefined, 0.35); // Recessed brushed-gold molding
      strokeStaticPaths(48, '#7f1d1d', undefined, 0.1); // Deep plush crimson-velvet runner base
      strokeStaticPaths(40, '#991b1b', undefined, -0.35); // Rich crimson-velvet top carpet pile
      strokeStaticPaths(22, 'rgba(248, 113, 113, 0.16)', undefined, -0.7); // Subtle velvet sheen highlight
      strokeStaticPaths(1.8, 'rgba(250, 204, 21, 0.42)', [10, 12], 0); // Center brushed-gold filigree thread

      // Brushed-gold diamond & chevron brass floor inlays baked along the velvet promenade
      sctx.save();
      for (const inlay of scenery.casinoBrassInlays) {
        sctx.save();
        sctx.translate(inlay.x, inlay.y);
        sctx.rotate(inlay.ang);

        if (inlay.diamond) {
          // Ornate brass casino diamond medallion inlay
          sctx.fillStyle = 'rgba(250, 204, 21, 0.14)';
          sctx.strokeStyle = 'rgba(253, 224, 71, 0.56)';
          sctx.lineWidth = 1.3;
          sctx.beginPath();
          sctx.moveTo(-10, 0);
          sctx.lineTo(0, -13);
          sctx.lineTo(10, 0);
          sctx.lineTo(0, 13);
          sctx.closePath();
          sctx.fill();
          sctx.stroke();

          sctx.fillStyle = 'rgba(254, 240, 138, 0.52)';
          sctx.beginPath();
          sctx.arc(0, 0, 2.1, 0, Math.PI * 2);
          sctx.fill();
        } else {
          // Transverse brass promenade carpet trim bar
          sctx.strokeStyle = 'rgba(234, 179, 8, 0.44)';
          sctx.lineWidth = 1.5;
          sctx.beginPath();
          sctx.moveTo(0, -18.5);
          sctx.lineTo(0, 18.5);
          sctx.stroke();

          for (const py of [-14, 14]) {
            sctx.fillStyle = 'rgba(254, 240, 138, 0.56)';
            sctx.beginPath();
            sctx.arc(0, py, 1.8, 0, Math.PI * 2);
            sctx.fill();
          }
        }
        sctx.restore();
      }
      sctx.restore();

      // Dark walnut-and-gold poker-chip borders along both promenade edges
      sctx.save();
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      const strokeCasinoEdge = (strip: FiberEdgeStrip) => {
        if (strip.path2d) {
          sctx.stroke(strip.path2d);
        } else {
          sctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y);
            else sctx.lineTo(p.x, p.y);
          });
          sctx.stroke();
        }
      };
      for (const strip of scenery.fiberEdgeStrips) {
        // Dark walnut bevel track
        sctx.strokeStyle = '#3b180c';
        sctx.lineWidth = 6.2;
        strokeCasinoEdge(strip);
        // Brushed-gold outer trim rail
        sctx.strokeStyle = '#ca8a04';
        sctx.lineWidth = 3.0;
        strokeCasinoEdge(strip);
        // Alternating ivory-gold poker-chip border dashes
        sctx.strokeStyle = '#fef08a';
        sctx.lineWidth = 1.7;
        sctx.setLineDash([5, 9]);
        strokeCasinoEdge(strip);
        sctx.setLineDash([]);
      }
      sctx.restore();

      // Static brass marquee bulb sockets along promenade borders (animated chase glow in drawDynamicRoadOverlays)
      sctx.save();
      for (const b of scenery.casinoMarqueeBulbs) {
        sctx.fillStyle = '#2c140a';
        sctx.strokeStyle = '#ca8a04';
        sctx.lineWidth = 1.25;
        sctx.beginPath();
        sctx.arc(b.x, b.y, 3.6, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();
      }
      sctx.restore();

      // Central Roulette Jackpot Medallion (565, 355) beneath the 7-7-7 Slot Machine Lever Console!
      if (scenery.casinoRouletteCenter) {
        const rx = scenery.casinoRouletteCenter.x;
        const ry = scenery.casinoRouletteCenter.y;
        sctx.save();
        sctx.translate(rx, ry);

        // Warm golden chandelier reflection aura around Roulette Medallion
        const rAura = sctx.createRadialGradient(0, 0, 28, 0, 0, 72);
        rAura.addColorStop(0, 'rgba(250, 204, 21, 0.30)');
        rAura.addColorStop(0.6, 'rgba(185, 28, 28, 0.16)');
        rAura.addColorStop(1, 'rgba(6, 78, 59, 0)');
        sctx.fillStyle = rAura;
        sctx.beginPath();
        sctx.arc(0, 0, 72, 0, Math.PI * 2);
        sctx.fill();

        // Outer polished mahogany & brushed-gold roulette bowl
        sctx.fillStyle = '#3b180c';
        sctx.strokeStyle = '#eab308';
        sctx.lineWidth = 3.0;
        sctx.beginPath();
        sctx.arc(0, 0, 56, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // 16 alternating crimson, obsidian & lucky-emerald roulette pockets!
        const pockets = 16;
        for (let i = 0; i < pockets; i++) {
          const a0 = (i / pockets) * Math.PI * 2;
          const a1 = ((i + 1) / pockets) * Math.PI * 2;
          sctx.fillStyle =
            i === 0 || i === 8 ? '#047857' : i % 2 === 0 ? '#991b1b' : '#111827';
          sctx.beginPath();
          sctx.moveTo(0, 0);
          sctx.arc(0, 0, 48, a0, a1);
          sctx.closePath();
          sctx.fill();

          // Gleaming brass pocket fret divider
          sctx.strokeStyle = 'rgba(254, 240, 138, 0.62)';
          sctx.lineWidth = 1.1;
          sctx.beginPath();
          sctx.moveTo(Math.cos(a0) * 28, Math.sin(a0) * 28);
          sctx.lineTo(Math.cos(a0) * 48, Math.sin(a0) * 48);
          sctx.stroke();
        }

        // Brushed-gold inner roulette wheel rim & poker-chip accent studs
        sctx.strokeStyle = '#fde047';
        sctx.lineWidth = 2.2;
        sctx.beginPath();
        sctx.arc(0, 0, 48, 0, Math.PI * 2);
        sctx.stroke();

        const hubGrad = sctx.createRadialGradient(-4, -4, 4, 0, 0, 32);
        hubGrad.addColorStop(0, '#451a03');
        hubGrad.addColorStop(0.65, '#1c0f0a');
        hubGrad.addColorStop(1, '#0c0807');
        sctx.fillStyle = hubGrad;
        sctx.strokeStyle = '#facc15';
        sctx.lineWidth = 2.0;
        sctx.beginPath();
        sctx.arc(0, 0, 32, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          sctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ef4444';
          sctx.beginPath();
          sctx.arc(Math.cos(a) * 52, Math.sin(a) * 52, 2.3, 0, Math.PI * 2);
          sctx.fill();
        }
        sctx.restore();
      }
      return;
    }

    if (isOlympus) {
      // Stage 10 (Cloud Olympus Grand Finale): Luminous sunlit ivory-marble & gilded-azure cloud highway with gleaming gold Greek-key border trim, subtle alabaster tile seams & Central Celestial Zeus Lightning Altar (565, 355)!
      strokeStaticPaths(76, 'rgba(14, 116, 144, 0.22)', undefined, 2.6);
      strokeStaticPaths(64, '#0284c7', undefined, 1.1); // Celestial gilded-azure outer cloud curb
      strokeStaticPaths(57, '#eab308', undefined, 0.35); // Imperial brushed-gold highway trim
      strokeStaticPaths(50, '#f1f5f9', undefined, 0.1); // Alabaster marble road foundation
      strokeStaticPaths(44, '#fffef7', undefined, -0.35); // Luminous sunlit ivory-marble deck
      strokeStaticPaths(24, 'rgba(255, 255, 255, 0.56)', undefined, -0.75); // Bright sunlit marble center sheen
      strokeStaticPaths(1.8, 'rgba(56, 189, 248, 0.34)', [14, 12], 0); // Celestial azure centerline inlay

      // Subtle alabaster marble tile seams & gilded temple inlays baked cleanly across road
      sctx.save();
      for (const seam of scenery.olympusMarbleSeams) {
        sctx.save();
        sctx.translate(seam.x, seam.y);
        sctx.rotate(seam.ang);

        // Crisp alabaster stone slab joint line
        sctx.strokeStyle = seam.gilded
          ? 'rgba(234, 179, 8, 0.44)'
          : 'rgba(148, 163, 184, 0.28)';
        sctx.lineWidth = seam.gilded ? 1.5 : 1.05;
        sctx.beginPath();
        sctx.moveTo(0, -seam.width * 0.46);
        sctx.lineTo(0, seam.width * 0.46);
        sctx.stroke();

        // Subtle sunlit specular highlight beside tile joint
        sctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        sctx.lineWidth = 0.85;
        sctx.beginPath();
        sctx.moveTo(1.3, -seam.width * 0.44);
        sctx.lineTo(1.3, seam.width * 0.44);
        sctx.stroke();

        if (seam.gilded) {
          // Tiny gilded celestial diamond & azure mosaic center pip
          sctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
          sctx.strokeStyle = 'rgba(234, 179, 8, 0.66)';
          sctx.lineWidth = 1.1;
          sctx.beginPath();
          sctx.moveTo(-5.2, 0);
          sctx.lineTo(0, -5.2);
          sctx.lineTo(5.2, 0);
          sctx.lineTo(0, 5.2);
          sctx.closePath();
          sctx.fill();
          sctx.stroke();
        }
        sctx.restore();
      }
      sctx.restore();

      // Gleaming gold Greek-key border trim hugging both edges of the cloud highway!
      sctx.save();
      sctx.lineCap = 'square';
      sctx.lineJoin = 'miter';
      const strokeOlympusEdge = (strip: FiberEdgeStrip) => {
        if (strip.path2d) {
          sctx.stroke(strip.path2d);
        } else {
          sctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y);
            else sctx.lineTo(p.x, p.y);
          });
          sctx.stroke();
        }
      };
      for (const strip of scenery.fiberEdgeStrips) {
        // Gilded-azure celestial edge channel
        sctx.strokeStyle = '#0284c7';
        sctx.lineWidth = 6.2;
        strokeOlympusEdge(strip);
        // Imperial gold trim base
        sctx.strokeStyle = '#eab308';
        sctx.lineWidth = 3.4;
        strokeOlympusEdge(strip);
        // Greek-key meander rhythmic stepped gold-and-azure pattern dashes
        sctx.strokeStyle = '#fef9c3';
        sctx.lineWidth = 1.65;
        sctx.setLineDash([7, 4, 2.5, 4]);
        strokeOlympusEdge(strip);
        sctx.setLineDash([]);
      }
      sctx.restore();

      // Central Celestial Zeus Lightning Altar (565, 355) beneath the Zeus Lightning Orb Console!
      if (scenery.olympusAltarCenter) {
        const ax = scenery.olympusAltarCenter.x;
        const ay = scenery.olympusAltarCenter.y;
        sctx.save();
        sctx.translate(ax, ay);

        // Radiant celestial blue-gold temple halo
        const aHalo = sctx.createRadialGradient(0, 0, 26, 0, 0, 74);
        aHalo.addColorStop(0, 'rgba(254, 240, 138, 0.36)');
        aHalo.addColorStop(0.55, 'rgba(56, 189, 248, 0.22)');
        aHalo.addColorStop(1, 'rgba(14, 165, 233, 0)');
        sctx.fillStyle = aHalo;
        sctx.beginPath();
        sctx.arc(0, 0, 74, 0, Math.PI * 2);
        sctx.fill();

        // Sunlit ivory-marble octagonal sanctuary dais with brushed-gold trim
        sctx.fillStyle = '#fffef7';
        sctx.strokeStyle = '#eab308';
        sctx.lineWidth = 3.2;
        sctx.beginPath();
        sctx.arc(0, 0, 56, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // Greek-key gilded celestial border ring
        sctx.strokeStyle = '#0284c7';
        sctx.lineWidth = 2.0;
        sctx.setLineDash([8, 4, 2.5, 4]);
        sctx.beginPath();
        sctx.arc(0, 0, 49.5, 0, Math.PI * 2);
        sctx.stroke();
        sctx.setLineDash([]);

        // Royal celestial sapphire lightning mosaic core disc
        const altarGrad = sctx.createRadialGradient(-4, -4, 4, 0, 0, 42);
        altarGrad.addColorStop(0, '#38bdf8');
        altarGrad.addColorStop(0.52, '#1d4ed8');
        altarGrad.addColorStop(1, '#0c2754');
        sctx.fillStyle = altarGrad;
        sctx.strokeStyle = '#fde047';
        sctx.lineWidth = 2.2;
        sctx.beginPath();
        sctx.arc(0, 0, 42, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // 8 inlaid imperial-gold celestial sun/lightning rays around the altar
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          sctx.strokeStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.78)' : 'rgba(186, 230, 253, 0.65)';
          sctx.lineWidth = i % 2 === 0 ? 2.0 : 1.4;
          sctx.beginPath();
          sctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
          sctx.lineTo(Math.cos(a) * 41, Math.sin(a) * 41);
          sctx.stroke();

          sctx.fillStyle = '#fef08a';
          sctx.beginPath();
          sctx.arc(Math.cos(a) * 52.5, Math.sin(a) * 52.5, 2.1, 0, Math.PI * 2);
          sctx.fill();
        }
        sctx.restore();
      }
      return;
    }

    if (isMeta) {
      // Stage 8 (Neon Cyber-Grid VR Metaverse Sanctuary): Iridescent midnight-obsidian cyber-grid highway, dual neon cyan & magenta edge strips, glowing hexagonal grid seams & Central Glitch Nexus Ring (570, 355)!
      strokeStaticPaths(74, 'rgba(3, 2, 16, 0.64)', undefined, 2.4);
      strokeStaticPaths(63, '#070416', undefined, 1.2); // Deep obsidian cyber highway trench
      strokeStaticPaths(56, '#140f33', undefined, 0.4); // Midnight-indigo neon rim curb
      strokeStaticPaths(48, '#1a1440', undefined, 0.1); // Iridescent midnight-obsidian road bed
      strokeStaticPaths(42, '#221b52', undefined, -0.35); // Sleek synthwave highway deck
      strokeStaticPaths(24, 'rgba(129, 140, 248, 0.14)', undefined, -0.75); // Subtle iridescent top sheen
      strokeStaticPaths(1.8, 'rgba(34, 211, 238, 0.32)', [12, 16], 0); // Neon cyan centerline data rail

      // Subtle glowing hexagonal grid seams baked cleanly along the cyber-grid highway
      sctx.save();
      for (const seam of scenery.metaHexSeams) {
        sctx.save();
        sctx.translate(seam.x, seam.y);
        sctx.rotate(seam.ang);

        const colPrimary = seam.cyan
          ? 'rgba(34, 211, 238, 0.32)'
          : 'rgba(232, 121, 249, 0.30)';
        const colFill = seam.cyan
          ? 'rgba(34, 211, 238, 0.06)'
          : 'rgba(232, 121, 249, 0.06)';

        // Central elongated cyber-hex tile embedded flush in the road surface
        const rx = 12;
        const ry = 14.5;
        sctx.fillStyle = colFill;
        sctx.strokeStyle = colPrimary;
        sctx.lineWidth = 1.15;
        sctx.beginPath();
        sctx.moveTo(-rx, 0);
        sctx.lineTo(-rx * 0.52, -ry);
        sctx.lineTo(rx * 0.52, -ry);
        sctx.lineTo(rx, 0);
        sctx.lineTo(rx * 0.52, ry);
        sctx.lineTo(-rx * 0.52, ry);
        sctx.closePath();
        sctx.fill();
        sctx.stroke();

        // Lateral grid seam connectors touching highway rails
        sctx.strokeStyle = seam.cyan
          ? 'rgba(103, 232, 249, 0.22)'
          : 'rgba(240, 171, 252, 0.22)';
        sctx.lineWidth = 0.95;
        sctx.beginPath();
        sctx.moveTo(-rx * 0.52, -ry);
        sctx.lineTo(-rx * 0.85, -21);
        sctx.moveTo(rx * 0.52, -ry);
        sctx.lineTo(rx * 0.85, -21);
        sctx.moveTo(-rx * 0.52, ry);
        sctx.lineTo(-rx * 0.85, 21);
        sctx.moveTo(rx * 0.52, ry);
        sctx.lineTo(rx * 0.85, 21);
        sctx.stroke();

        // Tiny glowing vertex data node at hex center
        sctx.fillStyle = seam.cyan
          ? 'rgba(165, 243, 252, 0.42)'
          : 'rgba(245, 208, 254, 0.42)';
        sctx.beginPath();
        sctx.arc(0, 0, 1.5, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
      sctx.restore();

      // Glowing neon cyan & magenta dual edge strips hugging both outer cyber-highway curbs
      sctx.save();
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      const strokeMetaStrip = (strip: FiberEdgeStrip) => {
        if (strip.path2d) {
          sctx.stroke(strip.path2d);
        } else {
          sctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y);
            else sctx.lineTo(p.x, p.y);
          });
          sctx.stroke();
        }
      };
      for (const strip of scenery.fiberEdgeStrips) {
        const isCyanEdge = (strip.laneIdx + (strip.side > 0 ? 1 : 0)) % 2 === 0;
        // Soft wide neon halo rail
        sctx.strokeStyle = isCyanEdge
          ? 'rgba(34, 211, 238, 0.34)'
          : 'rgba(232, 121, 249, 0.34)';
        sctx.lineWidth = 7.4;
        strokeMetaStrip(strip);

        // Saturated dual neon tube
        sctx.strokeStyle = isCyanEdge ? '#06b6d4' : '#d946ef';
        sctx.lineWidth = 3.2;
        strokeMetaStrip(strip);

        // Crisp luminous white-neon filament core
        sctx.strokeStyle = isCyanEdge ? '#cffafe' : '#fae8ff';
        sctx.lineWidth = 1.15;
        strokeMetaStrip(strip);
      }
      sctx.restore();

      // Central Glitch Nexus Ring (570, 355) beneath the Giant Red Emergency Kill-Switch Console!
      if (scenery.metaNexusCenter) {
        const nx = scenery.metaNexusCenter.x;
        const ny = scenery.metaNexusCenter.y;
        sctx.save();
        sctx.translate(nx, ny);

        // Soft outer cyan-magenta nexus aura
        const outerAura = sctx.createRadialGradient(0, 0, 26, 0, 0, 68);
        outerAura.addColorStop(0, 'rgba(232, 121, 249, 0.26)');
        outerAura.addColorStop(0.58, 'rgba(34, 211, 238, 0.16)');
        outerAura.addColorStop(1, 'rgba(15, 7, 38, 0)');
        sctx.fillStyle = outerAura;
        sctx.beginPath();
        sctx.arc(0, 0, 68, 0, Math.PI * 2);
        sctx.fill();

        // Deep recessed obsidian octagonal-ring cyber platform
        sctx.fillStyle = '#070417';
        sctx.strokeStyle = '#06b6d4';
        sctx.lineWidth = 2.6;
        sctx.beginPath();
        sctx.arc(0, 0, 54, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // Inner iridescent indigo nexus core disc
        const coreGrad = sctx.createRadialGradient(0, 0, 6, 0, 0, 46);
        coreGrad.addColorStop(0, '#31105c');
        coreGrad.addColorStop(0.58, '#17103b');
        coreGrad.addColorStop(1, '#09061d');
        sctx.fillStyle = coreGrad;
        sctx.strokeStyle = '#e879f9';
        sctx.lineWidth = 1.9;
        sctx.beginPath();
        sctx.arc(0, 0, 46, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // Embedded hexagonal cyber-circuit lattice inside Glitch Nexus
        sctx.strokeStyle = 'rgba(34, 211, 238, 0.36)';
        sctx.lineWidth = 1.3;
        sctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const hx = Math.cos(a) * 34;
          const hy = Math.sin(a) * 34;
          if (i === 0) sctx.moveTo(hx, hy);
          else sctx.lineTo(hx, hy);
        }
        sctx.closePath();
        sctx.stroke();

        // Radial neon circuit traces
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          sctx.strokeStyle = i % 2 === 0 ? 'rgba(34, 211, 238, 0.45)' : 'rgba(232, 121, 249, 0.45)';
          sctx.lineWidth = 1.6;
          sctx.beginPath();
          sctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
          sctx.lineTo(Math.cos(a) * 45, Math.sin(a) * 45);
          sctx.stroke();

          sctx.fillStyle = i % 2 === 0 ? '#67e8f9' : '#f0abfc';
          sctx.beginPath();
          sctx.arc(Math.cos(a) * 49.5, Math.sin(a) * 49.5, 2.2, 0, Math.PI * 2);
          sctx.fill();
        }
        sctx.restore();
      }
      return;
    }

    if (isMoon) {
      // Stage 7 (Midnight Rocket Launchpad): Brushed titanium-slate rocket crawlerway slabs, crisp black-and-amber hazard chevron trim, heavy blast-plate seams & central Launch Blast Pit Grate (575, 355)!
      strokeStaticPaths(74, 'rgba(2, 6, 23, 0.56)', undefined, 2.4);
      strokeStaticPaths(63, '#0b1120', undefined, 1.2); // Deep obsidian aerospace road bed
      strokeStaticPaths(56, '#1e293b', undefined, 0.45); // Heavy steel apron curb
      strokeStaticPaths(48, '#334155', undefined, 0.1); // Dark titanium crawlerway plate base
      strokeStaticPaths(42, '#475569', undefined, -0.35); // Brushed titanium-slate crawlerway deck
      strokeStaticPaths(24, 'rgba(203, 213, 225, 0.16)', undefined, -0.8); // Metallic brushed sheen
      strokeStaticPaths(1.6, 'rgba(56, 189, 248, 0.24)', [14, 18], 0); // Subtle cyan guidance centerline

      // Individual brushed titanium-slate rocket crawlerway slabs (baked once!)
      sctx.save();
      for (const slab of scenery.cobbleSlabs) {
        sctx.save();
        sctx.translate(slab.x, slab.y);
        sctx.rotate(slab.rot);

        // Recessed slab shadow seam
        sctx.fillStyle = 'rgba(2, 6, 23, 0.42)';
        sctx.beginPath();
        sctx.roundRect(-slab.w / 2 + 0.6, -slab.h / 2 + 0.9, slab.w, slab.h, 1.8);
        sctx.fill();

        const fill =
          slab.tone < 0.28
            ? '#4b5b73'
            : slab.tone < 0.62
              ? '#3f4f66'
              : slab.tone < 0.86
                ? '#36455a'
                : '#52637b';
        sctx.fillStyle = fill;
        sctx.strokeStyle = 'rgba(15, 23, 42, 0.62)';
        sctx.lineWidth = 1.05;
        sctx.beginPath();
        sctx.roundRect(-slab.w / 2, -slab.h / 2, slab.w, slab.h, 1.6);
        sctx.fill();
        sctx.stroke();

        // Brushed metallic titanium specular top edge
        sctx.strokeStyle = 'rgba(226, 232, 240, 0.26)';
        sctx.lineWidth = 0.85;
        sctx.beginPath();
        sctx.moveTo(-slab.w / 2 + 1.8, -slab.h / 2 + 1.1);
        sctx.lineTo(slab.w / 2 - 1.8, -slab.h / 2 + 1.1);
        sctx.stroke();

        // Occasional aerospace expansion-vent slots on heavy slabs
        if (slab.moss) {
          sctx.strokeStyle = 'rgba(56, 189, 248, 0.30)';
          sctx.lineWidth = 0.9;
          sctx.beginPath();
          sctx.moveTo(-slab.w * 0.28, 0);
          sctx.lineTo(slab.w * 0.28, 0);
          sctx.stroke();
        }
        sctx.restore();
      }
      sctx.restore();

      // Heavy blast-plate cross seams with aerospace corner rivets
      sctx.save();
      for (const seam of scenery.moonBlastSeams) {
        sctx.save();
        sctx.translate(seam.x, seam.y);
        sctx.rotate(seam.ang + Math.PI / 2);
        const hw = seam.width * 0.5;

        // Deep recessed thermal expansion channel
        sctx.strokeStyle = 'rgba(2, 6, 23, 0.66)';
        sctx.lineWidth = 2.4;
        sctx.beginPath();
        sctx.moveTo(-hw, 0);
        sctx.lineTo(hw, 0);
        sctx.stroke();

        // Crisp brushed-steel lip highlight
        sctx.strokeStyle = 'rgba(203, 213, 225, 0.34)';
        sctx.lineWidth = 0.95;
        sctx.beginPath();
        sctx.moveTo(-hw + 1.5, 1.35);
        sctx.lineTo(hw - 1.5, 1.35);
        sctx.stroke();

        if (seam.riveted) {
          sctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
          for (const rx of [-hw + 4.5, -hw * 0.35, hw * 0.35, hw - 4.5]) {
            sctx.beginPath();
            sctx.arc(rx, -2.2, 1.15, 0, Math.PI * 2);
            sctx.arc(rx, 2.5, 1.15, 0, Math.PI * 2);
            sctx.fill();
          }
        }
        sctx.restore();
      }
      sctx.restore();

      // Crisp black-and-amber hazard chevron edge trim hugging both outer crawlerway curbs
      sctx.save();
      sctx.lineCap = 'butt';
      sctx.lineJoin = 'round';
      const strokeMoonStrip = (strip: FiberEdgeStrip) => {
        if (strip.path2d) {
          sctx.stroke(strip.path2d);
        } else {
          sctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y);
            else sctx.lineTo(p.x, p.y);
          });
          sctx.stroke();
        }
      };
      for (const strip of scenery.fiberEdgeStrips) {
        // Matte black hazard band base
        sctx.strokeStyle = '#090d16';
        sctx.lineWidth = 5.4;
        strokeMoonStrip(strip);

        // Bold alternating amber hazard blocks
        sctx.strokeStyle = '#f59e0b';
        sctx.lineWidth = 3.1;
        sctx.setLineDash([8, 8]);
        strokeMoonStrip(strip);

        // Crisp bright-gold specular edge glint on amber blocks
        sctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
        sctx.lineWidth = 1.0;
        sctx.setLineDash([7, 9]);
        strokeMoonStrip(strip);
        sctx.setLineDash([]);
      }
      sctx.restore();

      // Static runway landing-light titanium housing bezels (animated cyan glow drawn in drawDynamicRoadOverlays)
      sctx.save();
      for (const rl of scenery.moonRunwayLights) {
        sctx.fillStyle = '#090f1d';
        sctx.strokeStyle = '#64748b';
        sctx.lineWidth = 1.1;
        sctx.beginPath();
        sctx.arc(rl.x, rl.y, 4.1, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        sctx.fillStyle = '#0e7490';
        sctx.beginPath();
        sctx.arc(rl.x, rl.y, 2.2, 0, Math.PI * 2);
        sctx.fill();
      }
      sctx.restore();

      // Central Launch Blast Pit Grate (575, 355) with glowing heat vents beneath the Rocket Thruster Console!
      if (scenery.moonPitCenter) {
        const px = scenery.moonPitCenter.x;
        const py = scenery.moonPitCenter.y;
        sctx.save();
        sctx.translate(px, py);

        // Outer concrete-titanium shadow & blast apron
        sctx.fillStyle = 'rgba(2, 6, 23, 0.56)';
        sctx.beginPath();
        sctx.arc(0, 3, 58, 0, Math.PI * 2);
        sctx.fill();

        // Black-and-amber circular hazard safety collar around the blast pit
        sctx.fillStyle = '#0b1120';
        sctx.beginPath();
        sctx.arc(0, 0, 54.5, 0, Math.PI * 2);
        sctx.fill();

        sctx.strokeStyle = '#f59e0b';
        sctx.lineWidth = 4.2;
        sctx.setLineDash([10, 8]);
        sctx.beginPath();
        sctx.arc(0, 0, 51, 0, Math.PI * 2);
        sctx.stroke();
        sctx.setLineDash([]);

        // Brushed titanium-steel structural collar
        const rimGrad = sctx.createRadialGradient(-10, -10, 6, 0, 0, 47);
        rimGrad.addColorStop(0, '#64748b');
        rimGrad.addColorStop(0.7, '#334155');
        rimGrad.addColorStop(1, '#1e293b');
        sctx.fillStyle = rimGrad;
        sctx.strokeStyle = '#0f172a';
        sctx.lineWidth = 2.2;
        sctx.beginPath();
        sctx.arc(0, 0, 47, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // Deep scorched blast pit chamber with glowing molten-amber heat vents underneath steel grate!
        const pitGrad = sctx.createRadialGradient(0, 0, 6, 0, 0, 41);
        pitGrad.addColorStop(0, '#7c2d12');
        pitGrad.addColorStop(0.5, '#431407');
        pitGrad.addColorStop(0.82, '#1c0d09');
        pitGrad.addColorStop(1, '#090b12');
        sctx.fillStyle = pitGrad;
        sctx.beginPath();
        sctx.arc(0, 0, 41, 0, Math.PI * 2);
        sctx.fill();

        // Glowing molten-orange radial heat-vent channels beneath the grate bars
        sctx.save();
        sctx.beginPath();
        sctx.arc(0, 0, 40, 0, Math.PI * 2);
        sctx.clip();

        sctx.strokeStyle = 'rgba(251, 146, 60, 0.52)';
        sctx.lineWidth = 3.2;
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          sctx.beginPath();
          sctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
          sctx.lineTo(Math.cos(a) * 39, Math.sin(a) * 39);
          sctx.stroke();
        }
        sctx.strokeStyle = 'rgba(254, 240, 138, 0.42)';
        sctx.lineWidth = 1.6;
        sctx.beginPath();
        sctx.arc(0, 0, 32, 0, Math.PI * 2);
        sctx.stroke();

        // Heavy dark-titanium parallel blast pit grate bars
        sctx.strokeStyle = '#1e293b';
        sctx.lineWidth = 3.8;
        for (let gx = -34; gx <= 34; gx += 11.3) {
          sctx.beginPath();
          sctx.moveTo(gx, -42);
          sctx.lineTo(gx, 42);
          sctx.stroke();
        }
        sctx.strokeStyle = '#334155';
        sctx.lineWidth = 2.6;
        for (let gy = -28; gy <= 28; gy += 14) {
          sctx.beginPath();
          sctx.moveTo(-42, gy);
          sctx.lineTo(42, gy);
          sctx.stroke();
        }
        // Subtle metallic specular highlights on grate bars
        sctx.strokeStyle = 'rgba(203, 213, 225, 0.24)';
        sctx.lineWidth = 0.9;
        for (let gx = -34; gx <= 34; gx += 11.3) {
          sctx.beginPath();
          sctx.moveTo(gx - 1, -40);
          sctx.lineTo(gx - 1, 40);
          sctx.stroke();
        }
        sctx.restore();

        // 8 heavy titanium blast-collar bolts
        sctx.fillStyle = '#cbd5e1';
        sctx.strokeStyle = '#0f172a';
        sctx.lineWidth = 1;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
          sctx.beginPath();
          sctx.arc(Math.cos(a) * 44, Math.sin(a) * 44, 2.2, 0, Math.PI * 2);
          sctx.fill();
          sctx.stroke();
        }
        sctx.restore();
      }
      return;
    }

    if (isStudio) {
      // Stage 4 (Livestream Studio Backlot): Dark-slate backstage asphalt + crimson & warm velvet-gold red-carpet trim!
      strokeStaticPaths(72, 'rgba(10, 8, 22, 0.50)', undefined, 2.2);
      strokeStaticPaths(63, '#171222', undefined, 1.2);
      strokeStaticPaths(57, '#881337', undefined, 0.4); // Rich theater-crimson outer velvet piping
      strokeStaticPaths(51, '#b45309', undefined, 0.2); // Warm velvet-gold trim inset
      strokeStaticPaths(46, '#262b3d', undefined, -0.2); // Dark-slate studio backstage asphalt
      strokeStaticPaths(38, '#30374d', undefined, -0.5);
      strokeStaticPaths(22, 'rgba(226, 232, 240, 0.12)', undefined, -0.8);
      strokeStaticPaths(1.6, 'rgba(251, 191, 36, 0.20)', [14, 18], 0);

      // Clean non-overlapping velvet-crimson & warm gold red-carpet trim ribbons hugging both road curbs
      sctx.save();
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      const strokeStrip = (strip: FiberEdgeStrip) => {
        if (strip.path2d) {
          sctx.stroke(strip.path2d);
        } else {
          sctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y);
            else sctx.lineTo(p.x, p.y);
          });
          sctx.stroke();
        }
      };
      for (const strip of scenery.fiberEdgeStrips) {
        sctx.strokeStyle = '#9f1239';
        sctx.lineWidth = 4.2;
        strokeStrip(strip);

        sctx.strokeStyle = '#f59e0b';
        sctx.lineWidth = 1.6;
        strokeStrip(strip);

        sctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
        sctx.lineWidth = 1.0;
        sctx.setLineDash([7, 9]);
        strokeStrip(strip);
        sctx.setLineDash([]);
      }
      sctx.restore();

      // Subtle studio rubber cable crossing bands laid neatly across the backstage asphalt
      sctx.save();
      for (const cab of scenery.studioCables) {
        sctx.save();
        sctx.translate(cab.x, cab.y);
        sctx.rotate(cab.ang + Math.PI / 2);
        const cw = cab.width;
        const ch = 9.5;

        // Ground contact shadow
        sctx.fillStyle = 'rgba(6, 8, 18, 0.56)';
        sctx.beginPath();
        sctx.roundRect(-cw / 2, -ch / 2 + 1.4, cw, ch, 2.2);
        sctx.fill();

        // Heavy matte black rubber cable ramp body
        sctx.fillStyle = '#181b26';
        sctx.strokeStyle = '#090b12';
        sctx.lineWidth = 1.2;
        sctx.beginPath();
        sctx.roundRect(-cw / 2, -ch / 2, cw, ch, 2);
        sctx.fill();
        sctx.stroke();

        // Subtle recessed 3-channel studio cable grooves
        sctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
        sctx.lineWidth = 1;
        for (const gy of [-2.3, 0, 2.3]) {
          sctx.beginPath();
          sctx.moveTo(-cw / 2 + 5, gy);
          sctx.lineTo(cw / 2 - 5, gy);
          sctx.stroke();
        }

        // Studio gaffer/safety amber edge caps
        sctx.fillStyle = cab.striped ? '#eab308' : '#b45309';
        sctx.fillRect(-cw / 2 + 1.5, -ch / 2 + 1.2, 4.5, ch - 2.4);
        sctx.fillRect(cw / 2 - 6, -ch / 2 + 1.2, 4.5, ch - 2.4);
        sctx.restore();
      }
      sctx.restore();

      // Fine slate asphalt mica & warm gold dust speckles
      sctx.save();
      for (const pb of scenery.roadPebbles) {
        if (Math.hypot(pb.x - 620, pb.y - 355) < 52) continue;
        sctx.save();
        sctx.translate(pb.x, pb.y);
        sctx.rotate(pb.rot);
        sctx.fillStyle =
          pb.shade > 0.62 ? 'rgba(253, 224, 71, 0.16)' : 'rgba(10, 12, 22, 0.34)';
        sctx.beginPath();
        sctx.ellipse(0, 0, pb.rx * 0.62, pb.ry * 0.62, 0, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
      sctx.restore();

      // Central Spotlight Pedestal Ring around (620, 355)
      if (scenery.studioPedestalCenter) {
        const px = scenery.studioPedestalCenter.x;
        const py = scenery.studioPedestalCenter.y;
        sctx.save();
        sctx.translate(px, py);

        // Floor shadow & outer brushed-brass soundstage turntable ring
        sctx.fillStyle = 'rgba(8, 6, 18, 0.56)';
        sctx.beginPath();
        sctx.arc(0, 3, 47, 0, Math.PI * 2);
        sctx.fill();

        const rimGrad = sctx.createRadialGradient(-8, -8, 6, 0, 0, 44);
        rimGrad.addColorStop(0, '#37304d');
        rimGrad.addColorStop(0.65, '#211c33');
        rimGrad.addColorStop(1, '#141022');
        sctx.fillStyle = rimGrad;
        sctx.strokeStyle = '#d97706';
        sctx.lineWidth = 2.6;
        sctx.beginPath();
        sctx.arc(0, 0, 43.5, 0, Math.PI * 2);
        sctx.fill();
        sctx.stroke();

        // Inner velvet-crimson & gold soundstage accent ring
        sctx.strokeStyle = 'rgba(190, 18, 60, 0.72)';
        sctx.lineWidth = 3.2;
        sctx.beginPath();
        sctx.arc(0, 0, 36.5, 0, Math.PI * 2);
        sctx.stroke();

        sctx.strokeStyle = 'rgba(254, 240, 138, 0.52)';
        sctx.lineWidth = 1.2;
        sctx.setLineDash([6, 6]);
        sctx.beginPath();
        sctx.arc(0, 0, 32, 0, Math.PI * 2);
        sctx.stroke();
        sctx.setLineDash([]);

        // 4 studio floor gaffer-tape registration marks around the turntable
        sctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
        sctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 + Math.PI / 4;
          sctx.save();
          sctx.rotate(a);
          sctx.beginPath();
          sctx.moveTo(47, -5);
          sctx.lineTo(52, -5);
          sctx.lineTo(52, 5);
          sctx.stroke();
          sctx.restore();
        }
        sctx.restore();
      }
      return;
    }

    if (isCourt) {
      // Stage 5 (Grand Courthouse Plaza): Ivory-cream & pale-gold marble flagstones with dark-bronze borders!
      strokeStaticPaths(70, 'rgba(42, 32, 20, 0.34)', undefined, 2.2);
      strokeStaticPaths(61, '#3b2e20', undefined, 1.2); // Dignified dark-bronze curb border
      strokeStaticPaths(55, '#926f3c', undefined, 0.4); // Burnished gold-bronze bevel trim
      strokeStaticPaths(49, '#c8b48c', undefined, 0.2); // Pale-gold marble mortar base
      strokeStaticPaths(44, '#ece3cf', undefined, -0.3); // Ivory-cream marble roadway
      strokeStaticPaths(26, 'rgba(255, 252, 242, 0.44)', undefined, -0.8);
      strokeStaticPaths(1.5, 'rgba(146, 111, 60, 0.26)', [16, 14], 0);

      // Individual grand ivory-cream & pale-gold marble flagstones (baked once!)
      sctx.save();
      for (const slab of scenery.cobbleSlabs) {
        sctx.save();
        sctx.translate(slab.x, slab.y);
        sctx.rotate(slab.rot);

        // Subtle stone tile seam shadow
        sctx.fillStyle = 'rgba(66, 50, 30, 0.32)';
        sctx.beginPath();
        sctx.roundRect(-slab.w / 2 + 0.6, -slab.h / 2 + 0.9, slab.w, slab.h, 2.2);
        sctx.fill();

        const fill =
          slab.tone < 0.3
            ? '#f3ecdd'
            : slab.tone < 0.62
              ? '#ebe0c9'
              : slab.tone < 0.85
                ? '#e3d5b7'
                : '#efe6d2';
        sctx.fillStyle = fill;
        sctx.strokeStyle = 'rgba(104, 78, 46, 0.42)';
        sctx.lineWidth = 1.05;
        sctx.beginPath();
        sctx.roundRect(-slab.w / 2, -slab.h / 2, slab.w, slab.h, 2);
        sctx.fill();
        sctx.stroke();

        // Crisp sunlit alabaster top bevel sheen
        sctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
        sctx.lineWidth = 0.9;
        sctx.beginPath();
        sctx.moveTo(-slab.w / 2 + 2, -slab.h / 2 + 1.1);
        sctx.lineTo(slab.w / 2 - 2, -slab.h / 2 + 1.1);
        sctx.stroke();

        // Occasional delicate pale-gold marble veining
        if (slab.moss) {
          sctx.strokeStyle = 'rgba(180, 134, 58, 0.28)';
          sctx.lineWidth = 0.9;
          sctx.beginPath();
          sctx.moveTo(-slab.w * 0.32, slab.h * 0.16);
          sctx.quadraticCurveTo(0, -slab.h * 0.14, slab.w * 0.32, slab.h * 0.08);
          sctx.stroke();
        }
        sctx.restore();
      }
      sctx.restore();

      // Ornate Central Courthouse Mosaic Plaza at (490, 355) beneath the Filibuster Podium
      if (scenery.courtPlazaCenter) {
        const cx = scenery.courtPlazaCenter.x;
        const cy = scenery.courtPlazaCenter.y;
        sctx.save();
        sctx.translate(cx, cy);

        sctx.fillStyle = 'rgba(42, 32, 20, 0.32)';
        sctx.beginPath();
        sctx.arc(0, 3, 50, 0, Math.PI * 2);
        sctx.fill();

        sctx.fillStyle = '#3b2e20';
        sctx.beginPath();
        sctx.arc(0, 1, 47.5, 0, Math.PI * 2);
        sctx.fill();

        sctx.fillStyle = '#a17c43';
        sctx.beginPath();
        sctx.arc(0, 0, 44.5, 0, Math.PI * 2);
        sctx.fill();

        const marbleGrad = sctx.createRadialGradient(-8, -8, 4, 0, 0, 42);
        marbleGrad.addColorStop(0, '#fbf8f0');
        marbleGrad.addColorStop(0.62, '#ede3ce');
        marbleGrad.addColorStop(1, '#d9c8a5');
        sctx.fillStyle = marbleGrad;
        sctx.beginPath();
        sctx.arc(0, 0, 41.5, 0, Math.PI * 2);
        sctx.fill();

        // 8 dignified bronze radial mosaic seams
        sctx.strokeStyle = 'rgba(92, 68, 38, 0.38)';
        sctx.lineWidth = 1.25;
        sctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          sctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
          sctx.lineTo(Math.cos(a) * 41.5, Math.sin(a) * 41.5);
        }
        sctx.stroke();

        sctx.strokeStyle = 'rgba(180, 134, 58, 0.65)';
        sctx.lineWidth = 1.8;
        sctx.beginPath();
        sctx.arc(0, 0, 29, 0, Math.PI * 2);
        sctx.stroke();
        sctx.restore();
      }

      // Fine pale-gold & bronze stone speckles along courthouse flagstones
      sctx.save();
      for (const pb of scenery.roadPebbles) {
        if (Math.hypot(pb.x - 490, pb.y - 355) < 48) continue;
        sctx.save();
        sctx.translate(pb.x, pb.y);
        sctx.rotate(pb.rot);
        sctx.fillStyle =
          pb.shade > 0.55 ? 'rgba(255, 253, 245, 0.42)' : 'rgba(120, 92, 54, 0.24)';
        sctx.beginPath();
        sctx.ellipse(0, 0, pb.rx * 0.62, pb.ry * 0.62, 0, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
      sctx.restore();

      // Velvet-rope brass press stanchions lining courthouse edges (baked once!)
      sctx.save();
      for (const pair of scenery.courtStanchions) {
        const midX = (pair.x1 + pair.x2) * 0.5;
        const midY = (pair.y1 + pair.y2) * 0.5 + 8.5;

        // Rope ground shadow
        sctx.strokeStyle = 'rgba(30, 22, 14, 0.30)';
        sctx.lineWidth = 3.2;
        sctx.lineCap = 'round';
        sctx.beginPath();
        sctx.moveTo(pair.x1, pair.y1 + 2);
        sctx.quadraticCurveTo(midX, midY + 3, pair.x2, pair.y2 + 2);
        sctx.stroke();

        // Draped crimson velvet rope
        sctx.strokeStyle = '#7f1d1d';
        sctx.lineWidth = 4.6;
        sctx.beginPath();
        sctx.moveTo(pair.x1, pair.y1 - 12);
        sctx.quadraticCurveTo(midX, midY - 12, pair.x2, pair.y2 - 12);
        sctx.stroke();

        sctx.strokeStyle = '#dc2626';
        sctx.lineWidth = 2.4;
        sctx.beginPath();
        sctx.moveTo(pair.x1, pair.y1 - 12.6);
        sctx.quadraticCurveTo(midX, midY - 12.6, pair.x2, pair.y2 - 12.6);
        sctx.stroke();

        // Flanking polished brass stanchion posts
        for (const [px, py] of [
          [pair.x1, pair.y1],
          [pair.x2, pair.y2],
        ]) {
          sctx.fillStyle = 'rgba(30, 22, 14, 0.42)';
          sctx.beginPath();
          sctx.ellipse(px, py + 2.5, 7, 3.2, 0, 0, Math.PI * 2);
          sctx.fill();

          sctx.fillStyle = '#926f3c';
          sctx.strokeStyle = '#2c2014';
          sctx.lineWidth = 1.4;
          sctx.beginPath();
          sctx.ellipse(px, py + 0.5, 5.5, 2.5, 0, 0, Math.PI * 2);
          sctx.fill();
          sctx.stroke();

          sctx.strokeStyle = '#451a03';
          sctx.lineWidth = 4.2;
          sctx.beginPath();
          sctx.moveTo(px, py);
          sctx.lineTo(px, py - 15);
          sctx.stroke();

          sctx.strokeStyle = '#facc15';
          sctx.lineWidth = 2.1;
          sctx.beginPath();
          sctx.moveTo(px, py);
          sctx.lineTo(px, py - 15);
          sctx.stroke();

          sctx.fillStyle = '#fef08a';
          sctx.strokeStyle = '#78350f';
          sctx.lineWidth = 1.2;
          sctx.beginPath();
          sctx.arc(px, py - 16, 3.2, 0, Math.PI * 2);
          sctx.fill();
          sctx.stroke();
        }
      }
      sctx.restore();
      return;
    }

    if (isYacht) {
      // Stage 6 (Sunset IPO Superyacht): Sunlit polished white-and-gold luxury yacht promenade decking with deep marine-navy outer trim, teak seams & brass cleats!
      strokeStaticPaths(72, 'rgba(6, 26, 46, 0.42)', undefined, 2.4);
      strokeStaticPaths(62, '#0c2340', undefined, 1.2); // Deep marine-navy outer trim
      strokeStaticPaths(55, '#ca8a04', undefined, 0.45); // Gleaming marine-brass pinstripe bezel
      strokeStaticPaths(50, '#f8fafc', undefined, 0.15); // Crisp luxury yacht-white outer decking
      strokeStaticPaths(43, '#f3e7cf', undefined, -0.3); // Sunlit polished champagne-teak promenade deck
      strokeStaticPaths(26, 'rgba(255, 253, 246, 0.52)', undefined, -0.8);
      strokeStaticPaths(1.8, 'rgba(202, 138, 4, 0.34)', [14, 16], 0);

      // Clean non-overlapping marine-navy & brushed-gold gunwale edge rails hugging BOTH promenade curbs
      sctx.save();
      sctx.lineCap = 'round';
      sctx.lineJoin = 'round';
      const strokeYachtStrip = (strip: FiberEdgeStrip) => {
        if (strip.path2d) {
          sctx.stroke(strip.path2d);
        } else {
          sctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) sctx.moveTo(p.x, p.y);
            else sctx.lineTo(p.x, p.y);
          });
          sctx.stroke();
        }
      };
      for (const strip of scenery.fiberEdgeStrips) {
        sctx.strokeStyle = '#0c2340';
        sctx.lineWidth = 4.2;
        strokeYachtStrip(strip);

        sctx.strokeStyle = '#eab308';
        sctx.lineWidth = 1.7;
        strokeYachtStrip(strip);

        sctx.strokeStyle = 'rgba(254, 249, 195, 0.72)';
        sctx.lineWidth = 0.9;
        sctx.setLineDash([8, 10]);
        strokeYachtStrip(strip);
        sctx.setLineDash([]);
      }
      sctx.restore();

      // Crisp teak deck planking seams & occasional burnished brass deck inlays (baked once!)
      sctx.save();
      for (const seam of scenery.yachtDeckSeams) {
        sctx.save();
        sctx.translate(seam.x, seam.y);
        sctx.rotate(seam.ang + Math.PI / 2);
        const hw = seam.width * 0.5;

        // Subtle dark caulked teak plank seam
        sctx.strokeStyle = 'rgba(92, 62, 32, 0.34)';
        sctx.lineWidth = 1.3;
        sctx.beginPath();
        sctx.moveTo(-hw, 0);
        sctx.lineTo(hw, 0);
        sctx.stroke();

        // Crisp sunlit ivory-white deck highlight along seam lip
        sctx.strokeStyle = 'rgba(255, 255, 255, 0.56)';
        sctx.lineWidth = 0.9;
        sctx.beginPath();
        sctx.moveTo(-hw + 1.5, 1.1);
        sctx.lineTo(hw - 1.5, 1.1);
        sctx.stroke();

        // Occasional gleaming gold promenade cross-inlay & miniature lengthwise teak plank joints
        if (seam.goldInlay) {
          sctx.strokeStyle = 'rgba(217, 159, 44, 0.56)';
          sctx.lineWidth = 1.6;
          sctx.beginPath();
          sctx.moveTo(-hw + 3, 0);
          sctx.lineTo(hw - 3, 0);
          sctx.stroke();
        } else {
          sctx.strokeStyle = 'rgba(120, 82, 42, 0.24)';
          sctx.lineWidth = 0.9;
          for (const px of [-hw * 0.48, hw * 0.48]) {
            sctx.beginPath();
            sctx.moveTo(px, -7);
            sctx.lineTo(px, 7);
            sctx.stroke();
          }
        }
        sctx.restore();
      }
      sctx.restore();

      // Painted VIP Helipad "H" Ring around (550, 355) beneath the Champagne Cannon Console!
      if (scenery.yachtHelipadCenter) {
        const hx = scenery.yachtHelipadCenter.x;
        const hy = scenery.yachtHelipadCenter.y;
        sctx.save();
        sctx.translate(hx, hy);

        // Deck drop shadow & deep marine-navy helipad outer apron
        sctx.fillStyle = 'rgba(6, 26, 46, 0.38)';
        sctx.beginPath();
        sctx.arc(0, 3, 56, 0, Math.PI * 2);
        sctx.fill();

        sctx.fillStyle = '#0c2340';
        sctx.beginPath();
        sctx.arc(0, 0.8, 53.5, 0, Math.PI * 2);
        sctx.fill();

        // Crisp yacht-white outer helipad bezel
        sctx.fillStyle = '#f8fafc';
        sctx.beginPath();
        sctx.arc(0, 0, 49.5, 0, Math.PI * 2);
        sctx.fill();

        // Gleaming burnished marine-gold aiming ring
        sctx.fillStyle = '#ca8a04';
        sctx.beginPath();
        sctx.arc(0, 0, 45.8, 0, Math.PI * 2);
        sctx.fill();

        // Polished deep slate-navy VIP Helipad landing disc (makes white-and-gold "H" pop crisply!)
        const padGrad = sctx.createRadialGradient(-10, -10, 6, 0, 0, 43);
        padGrad.addColorStop(0, '#1e3a5f');
        padGrad.addColorStop(0.62, '#102a49');
        padGrad.addColorStop(1, '#091b33');
        sctx.fillStyle = padGrad;
        sctx.beginPath();
        sctx.arc(0, 0, 42.5, 0, Math.PI * 2);
        sctx.fill();

        // Dashed bright-gold VIP touchdown ring
        sctx.strokeStyle = 'rgba(253, 224, 71, 0.82)';
        sctx.lineWidth = 2.2;
        sctx.setLineDash([9, 6]);
        sctx.beginPath();
        sctx.arc(0, 0, 36.5, 0, Math.PI * 2);
        sctx.stroke();
        sctx.setLineDash([]);

        // Bold painted VIP Helipad "H" emblem (spans wide enough so legs & arms remain unmistakably legible around the center console!)
        sctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
        sctx.fillRect(-20.5, -27.5, 7.5, 57);
        sctx.fillRect(14.5, -27.5, 7.5, 57);
        sctx.fillRect(-16, -4.5, 34, 9);

        sctx.fillStyle = '#fef9c3';
        sctx.strokeStyle = '#eab308';
        sctx.lineWidth = 1.3;
        sctx.beginPath();
        sctx.roundRect(-21.5, -28.5, 7.5, 57, 2);
        sctx.roundRect(14, -28.5, 7.5, 57, 2);
        sctx.roundRect(-17, -5, 34, 9, 1.5);
        sctx.fill();
        sctx.stroke();

        // 4 Nautical compass gold-white chevron ticks at N/E/S/W of the helipad rim
        for (let i = 0; i < 4; i++) {
          sctx.save();
          sctx.rotate((i * Math.PI) / 2);
          sctx.fillStyle = '#fef08a';
          sctx.strokeStyle = '#0c2340';
          sctx.lineWidth = 1.1;
          sctx.beginPath();
          sctx.moveTo(0, -49.2);
          sctx.lineTo(4.2, -43.2);
          sctx.lineTo(-4.2, -43.2);
          sctx.closePath();
          sctx.fill();
          sctx.stroke();
          sctx.restore();
        }
        sctx.restore();
      }

      // Gleaming brass nautical mooring cleats bolted along promenade gunwales (baked once!)
      sctx.save();
      for (const cl of scenery.yachtCleats) {
        sctx.save();
        sctx.translate(cl.x, cl.y);
        sctx.rotate(cl.ang);

        // Deck contact shadow
        sctx.fillStyle = 'rgba(6, 20, 38, 0.42)';
        sctx.beginPath();
        sctx.roundRect(-9, -4.2, 18, 9.6, 3);
        sctx.fill();

        // Marine-navy mounting plate
        sctx.fillStyle = '#0c2340';
        sctx.strokeStyle = '#f8fafc';
        sctx.lineWidth = 1.0;
        sctx.beginPath();
        sctx.roundRect(-7.5, -4, 15, 8, 2.5);
        sctx.fill();
        sctx.stroke();

        // Double-horn polished brass cleat bar
        sctx.fillStyle = '#eab308';
        sctx.strokeStyle = '#451a03';
        sctx.lineWidth = 1.25;
        sctx.beginPath();
        sctx.roundRect(-10.5, -2.1, 21, 4.2, 2.1);
        sctx.fill();
        sctx.stroke();

        // Center brass stanchion & specular glint
        sctx.fillStyle = '#fef08a';
        sctx.fillRect(-6.5, -1.1, 13, 1.3);
        sctx.fillStyle = '#78350f';
        sctx.beginPath();
        sctx.arc(-3.5, 0, 1.1, 0, Math.PI * 2);
        sctx.arc(3.5, 0, 1.1, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
      sctx.restore();
      return;
    }

    if (isFurnace) {
      // Stage 3 (4 AM Server Furnace): Static Dark-Obsidian Circuit-Stone Road & Beveled Slabs
      strokeStaticPaths(74, 'rgba(37, 99, 235, 0.22)', undefined, 1.5);
      strokeStaticPaths(68, 'rgba(15, 23, 42, 0.56)', undefined, 2.4);
      strokeStaticPaths(61, '#070b14', undefined, 1.4);
      strokeStaticPaths(54, '#1e293b', undefined, 0.4);
      strokeStaticPaths(49, '#0f172a', undefined, 0.2);
      strokeStaticPaths(44, '#24314a', undefined, -0.3);
      strokeStaticPaths(28, 'rgba(108, 148, 208, 0.24)', undefined, -0.7);

      // Individual beveled obsidian circuit-stone slabs (baked once!)
      sctx.save();
      for (const slab of scenery.cobbleSlabs) {
        sctx.save();
        sctx.translate(slab.x, slab.y);
        sctx.rotate(slab.rot);

        sctx.fillStyle = 'rgba(4, 8, 18, 0.68)';
        sctx.beginPath();
        sctx.roundRect(-slab.w / 2 + 0.7, -slab.h / 2 + 1.0, slab.w, slab.h, 2.5);
        sctx.fill();

        const fill =
          slab.tone < 0.3
            ? '#1b263b'
            : slab.tone < 0.65
              ? '#23314c'
              : slab.tone < 0.86
                ? '#2a3a58'
                : '#2e3d5e';
        sctx.fillStyle = fill;
        sctx.strokeStyle = 'rgba(71, 102, 148, 0.46)';
        sctx.lineWidth = 1.0;
        sctx.beginPath();
        sctx.roundRect(-slab.w / 2, -slab.h / 2, slab.w, slab.h, 2.2);
        sctx.fill();
        sctx.stroke();

        sctx.strokeStyle = 'rgba(147, 197, 253, 0.24)';
        sctx.lineWidth = 0.9;
        sctx.beginPath();
        sctx.moveTo(-slab.w / 2 + 2, -slab.h / 2 + 1.1);
        sctx.lineTo(slab.w / 2 - 2, -slab.h / 2 + 1.1);
        sctx.stroke();

        if (slab.moss) {
          const isViolet = slab.tone > 0.52;
          sctx.strokeStyle = isViolet
            ? 'rgba(192, 132, 252, 0.36)'
            : 'rgba(56, 189, 248, 0.38)';
          sctx.lineWidth = 1;
          sctx.beginPath();
          sctx.moveTo(-slab.w * 0.28, slab.h * 0.14);
          sctx.lineTo(slab.w * 0.08, slab.h * 0.14);
          sctx.lineTo(slab.w * 0.24, -slab.h * 0.12);
          sctx.stroke();

          sctx.fillStyle = isViolet
            ? 'rgba(216, 180, 254, 0.55)'
            : 'rgba(125, 211, 252, 0.58)';
          sctx.beginPath();
          sctx.arc(slab.w * 0.24, -slab.h * 0.12, 1.15, 0, Math.PI * 2);
          sctx.fill();
        }
        sctx.restore();
      }
      sctx.restore();

      // Static circuit base rails & Castle Gate octagonal obsidian server plate
      if (scenery.furnaceJunctions) {
        this.drawFurnaceServerJunctionsStatic(sctx, scenery.furnaceJunctions);
      }

      // Fine obsidian bevel flecks along road edges
      const gateMerge = scenery.furnaceJunctions?.gateMerge ?? { x: 1015, y: 348 };
      sctx.save();
      for (const pb of scenery.roadPebbles) {
        if (Math.hypot(pb.x - gateMerge.x, pb.y - gateMerge.y) < 38) continue;
        sctx.save();
        sctx.translate(pb.x, pb.y);
        sctx.rotate(pb.rot);
        sctx.fillStyle =
          pb.shade > 0.52 ? 'rgba(147, 197, 253, 0.20)' : 'rgba(7, 11, 22, 0.42)';
        sctx.beginPath();
        sctx.ellipse(0, 0, pb.rx * 0.68, pb.ry * 0.68, 0, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
      sctx.restore();

      bakeTuftShadows('rgba(6, 12, 24, 0.46)');
      this.drawFurnaceFiberPylonsStatic(sctx, scenery.lanternPosts);
      return;
    }

    if (!isBridge) {
      // Stage 1 (Meadow): Static sunlit Kingdom Rush dirt roads & deterministic pebbles
      strokeStaticPaths(68, 'rgba(34, 62, 18, 0.34)', undefined, 2);
      strokeStaticPaths(60, 'rgba(58, 39, 20, 0.72)', undefined, 1.5);
      strokeStaticPaths(54, '#9b6e3f', undefined, 0);
      strokeStaticPaths(47, '#c99e67', undefined, 0.8);
      strokeStaticPaths(42, '#ddb982', undefined, -0.5);
      strokeStaticPaths(28, '#ead09e', undefined, -1);
      strokeStaticPaths(14, 'rgba(176, 128, 72, 0.16)', [18, 16], 0);

      sctx.save();
      for (const pb of scenery.roadPebbles) {
        sctx.save();
        sctx.translate(pb.x, pb.y);
        sctx.rotate(pb.rot);
        sctx.fillStyle = 'rgba(72, 46, 22, 0.28)';
        sctx.beginPath();
        sctx.ellipse(0.8, 1.1, pb.rx, pb.ry, 0, 0, Math.PI * 2);
        sctx.fill();
        sctx.fillStyle = pb.shade > 0.55 ? 'rgba(247, 232, 198, 0.55)' : 'rgba(148, 104, 58, 0.36)';
        sctx.beginPath();
        sctx.ellipse(0, 0, pb.rx, pb.ry, 0, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }
      sctx.restore();

      bakeTuftShadows('rgba(24, 52, 14, 0.36)');
      return;
    }

    // Stage 2 (EU Audit Canyon): Static weathered EU cobblestone flagstones, X-crossing granite plaza & lantern posts
    strokeStaticPaths(70, 'rgba(20, 22, 14, 0.42)', undefined, 2.6);
    strokeStaticPaths(61, '#1c222e', undefined, 1.4);
    strokeStaticPaths(54, '#4b5563', undefined, 0.4);
    strokeStaticPaths(48, '#85755a', undefined, 0.3);
    strokeStaticPaths(43, '#677283', undefined, -0.4);
    strokeStaticPaths(26, 'rgba(164, 176, 194, 0.36)', undefined, -0.8);
    strokeStaticPaths(1.8, 'rgba(204, 182, 142, 0.25)', [12, 16], 0);

    sctx.save();
    for (const slab of scenery.cobbleSlabs) {
      sctx.save();
      sctx.translate(slab.x, slab.y);
      sctx.rotate(slab.rot);

      sctx.fillStyle = 'rgba(30, 36, 48, 0.52)';
      sctx.beginPath();
      sctx.roundRect(-slab.w / 2 + 0.7, -slab.h / 2 + 1.0, slab.w, slab.h, 3);
      sctx.fill();

      const fill =
        slab.tone < 0.32
          ? '#646f80'
          : slab.tone < 0.66
            ? '#778394'
            : slab.tone < 0.86
              ? '#8994a5'
              : '#8a8275';
      sctx.fillStyle = fill;
      sctx.strokeStyle = 'rgba(188, 165, 124, 0.46)';
      sctx.lineWidth = 1.1;
      sctx.beginPath();
      sctx.roundRect(-slab.w / 2, -slab.h / 2, slab.w, slab.h, 2.8);
      sctx.fill();
      sctx.stroke();

      sctx.strokeStyle = 'rgba(235, 240, 248, 0.26)';
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.moveTo(-slab.w / 2 + 2.2, -slab.h / 2 + 1.2);
      sctx.lineTo(slab.w / 2 - 2.2, -slab.h / 2 + 1.2);
      sctx.stroke();

      if (slab.moss) {
        sctx.fillStyle = 'rgba(116, 134, 42, 0.68)';
        sctx.beginPath();
        sctx.ellipse(-slab.w * 0.32, slab.h * 0.34, 2.6, 1.5, 0.2, 0, Math.PI * 2);
        sctx.fill();
      }
      sctx.restore();
    }
    sctx.restore();

    if (scenery.crossingCenter) {
      this.drawCrossingPlazaStatic(sctx, scenery.crossingCenter.x, scenery.crossingCenter.y);
    }

    sctx.save();
    for (const pb of scenery.roadPebbles) {
      if (
        scenery.crossingCenter &&
        Math.hypot(pb.x - scenery.crossingCenter.x, pb.y - scenery.crossingCenter.y) < 46
      ) {
        continue;
      }
      sctx.save();
      sctx.translate(pb.x, pb.y);
      sctx.rotate(pb.rot);
      sctx.fillStyle = pb.shade > 0.5 ? 'rgba(218, 224, 232, 0.32)' : 'rgba(30, 38, 52, 0.32)';
      sctx.beginPath();
      sctx.ellipse(0, 0, pb.rx * 0.72, pb.ry * 0.72, 0, 0, Math.PI * 2);
      sctx.fill();
      sctx.restore();
    }
    sctx.restore();

    bakeTuftShadows('rgba(26, 28, 12, 0.4)');
    this.drawRoadLanternPostsStatic(sctx, scenery.lanternPosts);
  }

  private drawDynamicRoadOverlays(engine: GameEngine, stage: StageConfig): void {
    const ctx = this.ctx;
    const scenery = this.getStageScenery(stage);
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';
    const animT = engine.time > 0 ? engine.time : this.uiAnimTime;

    const strokeDynamicPaths = (
      width: number,
      color: string,
      dash: number[],
      dashOffset: number
    ) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.setLineDash(dash);
      ctx.lineDashOffset = dashOffset;
      if (scenery.combinedRoadPath) {
        ctx.stroke(scenery.combinedRoadPath);
      } else {
        for (const path of stage.sampledPaths) {
          ctx.beginPath();
          path.points.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    // Directional flowing chevron arrows along active paths between waves (zero-text path readability!)
    if (!engine.waveActive) {
      const unlockWave1 = stage.entryMarkers[1]?.unlockWave ?? 3;
      const nextWaveNum = Math.max(1, engine.waveIndex + 2);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let laneIdx = 0; laneIdx < stage.sampledPaths.length; laneIdx++) {
        const laneOpen = laneIdx === 0 || nextWaveNum >= unlockWave1;
        const laneSoon = laneIdx === 1 && nextWaveNum + 1 === unlockWave1;
        if (!laneOpen && !laneSoon) continue;
        const path = stage.sampledPaths[laneIdx];
        const spacing = 115;
        const shift = (animT * 52) % spacing;
        const alpha = laneOpen ? 0.52 : 0.24;
        ctx.strokeStyle = isMeta
          ? laneIdx === 0
            ? `rgba(103, 232, 249, ${Math.min(0.85, alpha * 1.25)})`
            : `rgba(240, 171, 252, ${Math.min(0.85, alpha * 1.25)})`
          : isCasino
            ? `rgba(254, 240, 138, ${Math.min(0.88, alpha * 1.32)})`
            : isOlympus
              ? `rgba(2, 132, 199, ${Math.min(0.84, alpha * 1.30)})`
              : isFurnace || isMoon
                ? `rgba(103, 232, 249, ${alpha})`
                : isCourt
                  ? `rgba(161, 98, 7, ${Math.min(0.82, alpha * 1.25)})`
                  : isYacht
                    ? `rgba(12, 35, 64, ${Math.min(0.84, alpha * 1.28)})`
                    : `rgba(254, 240, 138, ${alpha})`;
        ctx.lineWidth = 2.6;
        for (let d = 55 + shift; d < path.totalLength - 75; d += spacing) {
          let i = 0;
          while (i < path.cumDist.length - 2 && path.cumDist[i] < d) i++;
          const pt = path.points[i];
          const nx = path.points[Math.min(path.points.length - 1, i + 2)];
          const ang = Math.atan2(nx.y - pt.y, nx.x - pt.x);
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.moveTo(-6, -5.5);
          ctx.lineTo(4, 0);
          ctx.lineTo(-6, 5.5);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    if (isCasino) {
      // Warm Vegas marquee chase-bulb accents pulsing sequentially along the crimson-velvet promenade borders!
      const bulbGlow = this.getGlowSprite('casino-marquee-bulb', 48, [
        [0, 'rgba(255, 253, 232, 0.94)'],
        [0.4, 'rgba(250, 204, 21, 0.56)'],
        [1, 'rgba(217, 119, 6, 0)'],
      ]);
      ctx.save();
      for (const b of scenery.casinoMarqueeBulbs) {
        const chase = Math.sin(animT * 5.6 - b.order * 0.85 + b.laneIdx * 1.2);
        const intensity = 0.24 + 0.76 * Math.pow(Math.max(0, 0.5 + 0.5 * chase), 2.1);
        if (bulbGlow) {
          ctx.globalAlpha = intensity * 0.82;
          const gr = 7 + intensity * 5.5;
          ctx.drawImage(bulbGlow, b.x - gr, b.y - gr, gr * 2, gr * 2);
        }
        ctx.globalAlpha = 0.48 + 0.52 * intensity;
        ctx.fillStyle = intensity > 0.72 ? '#fffbeb' : '#facc15';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 1.8 + intensity * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Dynamic Central Roulette Jackpot Medallion (565, 355): orbiting gleaming ivory-gold roulette ball & pulsing jackpot trim!
      if (scenery.casinoRouletteCenter) {
        const rx = scenery.casinoRouletteCenter.x;
        const ry = scenery.casinoRouletteCenter.y;
        const rp = 0.5 + 0.5 * Math.sin(animT * 4.4);
        ctx.save();
        ctx.translate(rx, ry);

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.46 + 0.36 * rp})`;
        ctx.lineWidth = 2.0;
        ctx.setLineDash([8, 8]);
        ctx.lineDashOffset = -animT * 26;
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Gleaming ivory roulette ball gliding smoothly around the track
        const ballA = animT * 2.1;
        const bx = Math.cos(ballA) * 44;
        const by = Math.sin(ballA) * 44;
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#ca8a04';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(bx, by, 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        this.drawFourPointStar(bx, by, 4.4, 'rgba(254, 249, 195, 0.85)');
        ctx.restore();
      }

      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(254, 240, 138, 0.44)', [10, 18], -animT * 36);
      }
      return;
    }

    if (isOlympus) {
      // Travelling golden-azure celestial shimmer glints along the Greek-key marble highway borders!
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([10, 42]);
      for (const strip of scenery.fiberEdgeStrips) {
        const isGoldPulse = (strip.laneIdx + (strip.side > 0 ? 1 : 0)) % 2 === 0;
        ctx.strokeStyle = isGoldPulse
          ? 'rgba(254, 249, 195, 0.82)'
          : 'rgba(186, 230, 253, 0.78)';
        ctx.lineWidth = 2.2;
        ctx.lineDashOffset = -animT * (isGoldPulse ? 42 : 34);
        if (strip.path2d) {
          ctx.stroke(strip.path2d);
        } else {
          ctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      ctx.restore();

      // Dynamic Central Celestial Zeus Lightning Altar (565, 355): pulsing imperial-gold & sapphire lightning rings!
      if (scenery.olympusAltarCenter) {
        const ax = scenery.olympusAltarCenter.x;
        const ay = scenery.olympusAltarCenter.y;
        const ap = 0.5 + 0.5 * Math.sin(animT * 4.6);
        ctx.save();
        ctx.translate(ax, ay);

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.50 + 0.36 * ap})`;
        ctx.lineWidth = 2.1;
        ctx.setLineDash([12, 8]);
        ctx.lineDashOffset = -animT * 22;
        ctx.beginPath();
        ctx.arc(0, 0, 44.5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(125, 211, 252, ${0.46 + 0.38 * (1 - ap)})`;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 8]);
        ctx.lineDashOffset = animT * 24;
        ctx.beginPath();
        ctx.arc(0, 0, 35.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Twinkling celestial lightning-orb sparks orbiting altar perimeter
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + animT * 0.55;
          const tw = 0.45 + 0.55 * Math.sin(animT * 5.2 + i * 1.4);
          this.drawFourPointStar(
            Math.cos(a) * 51,
            Math.sin(a) * 51,
            3.2 + tw * 2.2,
            i % 2 === 0
              ? `rgba(254, 240, 138, ${0.5 + 0.45 * tw})`
              : `rgba(125, 211, 252, ${0.5 + 0.45 * tw})`
          );
        }
        ctx.restore();
      }

      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(56, 189, 248, 0.46)', [10, 18], -animT * 36);
      }
      return;
    }

    if (isMeta) {
      // Travelling neon cyan/magenta data pulses along the dual cyber-grid highway rails
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([12, 36]);
      for (const strip of scenery.fiberEdgeStrips) {
        const isCyanEdge = (strip.laneIdx + (strip.side > 0 ? 1 : 0)) % 2 === 0;
        ctx.strokeStyle = isCyanEdge ? 'rgba(165, 243, 252, 0.78)' : 'rgba(245, 208, 254, 0.78)';
        ctx.lineWidth = 2.4;
        ctx.lineDashOffset = -animT * (isCyanEdge ? 58 : 48);
        if (strip.path2d) {
          ctx.stroke(strip.path2d);
        } else {
          ctx.beginPath();
          strip.points.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      ctx.restore();

      // Animated VR Portal Arch Rings pulsing near north/south loop transitions!
      const portalGlowCyan = this.getGlowSprite('meta-portal-cyan', 64, [
        [0, 'rgba(207, 250, 254, 0.65)'],
        [0.42, 'rgba(34, 211, 238, 0.28)'],
        [1, 'rgba(6, 182, 212, 0)'],
      ]);
      const portalGlowMag = this.getGlowSprite('meta-portal-mag', 64, [
        [0, 'rgba(250, 232, 255, 0.65)'],
        [0.42, 'rgba(232, 121, 249, 0.28)'],
        [1, 'rgba(192, 38, 211, 0)'],
      ]);
      for (const arch of scenery.metaPortalArches) {
        const isCyan = arch.laneIdx === 0;
        const pulse = 0.72 + 0.28 * Math.sin(animT * 4.4 + arch.phase);
        const ripple = (animT * 0.85 + arch.phase * 0.15) % 1;
        ctx.save();
        ctx.translate(arch.x, arch.y);
        ctx.rotate(arch.ang);

        const glowSpr = isCyan ? portalGlowCyan : portalGlowMag;
        if (glowSpr) {
          ctx.globalAlpha = 0.48 * pulse;
          ctx.drawImage(glowSpr, -22, -38, 44, 76);
          ctx.globalAlpha = 1;
        }

        // Outer neon VR portal ring (perspective-foreshortened arch across highway)
        ctx.strokeStyle = isCyan
          ? `rgba(34, 211, 238, ${0.86 * pulse})`
          : `rgba(232, 121, 249, ${0.86 * pulse})`;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 31, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Counter-color inner rotating holographic dash ring
        ctx.strokeStyle = isCyan
          ? `rgba(240, 171, 252, ${0.82 * pulse})`
          : `rgba(103, 232, 249, ${0.82 * pulse})`;
        ctx.lineWidth = 1.7;
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -animT * 26;
        ctx.beginPath();
        ctx.ellipse(0, 0, 8.5, 25.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Subtle drifting holographic warp ring pulsing through the arch
        ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - ripple) * 0.56})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse((ripple - 0.5) * 18, 0, 10 + ripple * 4, 28 + ripple * 6, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Twin glowing anchor pylon nodes flanking the VR Portal Arch
        for (const py of [-30, 30]) {
          ctx.fillStyle = '#09061d';
          ctx.strokeStyle = isCyan ? '#67e8f9' : '#f0abfc';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(0, py, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // Dynamic Central Glitch Nexus Ring (570, 355) counter-spinning cyber telemetry rings
      if (scenery.metaNexusCenter) {
        const nx = scenery.metaNexusCenter.x;
        const ny = scenery.metaNexusCenter.y;
        const np = 0.5 + 0.5 * Math.sin(animT * 4.8);
        ctx.save();
        ctx.translate(nx, ny);

        ctx.strokeStyle = `rgba(34, 211, 238, ${0.42 + 0.34 * np})`;
        ctx.lineWidth = 2.0;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = -animT * 24;
        ctx.beginPath();
        ctx.arc(0, 0, 41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(232, 121, 249, ${0.42 + 0.34 * (1 - np)})`;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 8]);
        ctx.lineDashOffset = animT * 20;
        ctx.beginPath();
        ctx.arc(0, 0, 33, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Flickering cyber-nexus perimeter LEDs
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + animT * 0.3;
          const tw = 0.4 + 0.6 * Math.sin(animT * 5.8 + i * 1.1);
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(103, 232, 249, ${0.48 + 0.48 * tw})`
              : `rgba(240, 171, 252, ${0.48 + 0.48 * tw})`;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 49.5, Math.sin(a) * 49.5, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(232, 121, 249, 0.46)', [10, 18], -animT * 40);
      }
      return;
    }

    if (isMoon) {
      // Glowing cyan runway landing lights pulsing sequentially toward the launch castle!
      const runwayGlow = this.getGlowSprite('moon-runway-cyan', 48, [
        [0, 'rgba(224, 242, 254, 0.92)'],
        [0.36, 'rgba(56, 189, 248, 0.56)'],
        [1, 'rgba(14, 165, 233, 0)'],
      ]);
      ctx.save();
      for (const rl of scenery.moonRunwayLights) {
        const seq = Math.sin(animT * 5.2 - rl.order * 0.72 + rl.laneIdx * 0.8);
        const intensity = 0.22 + 0.78 * Math.pow(Math.max(0, 0.5 + 0.5 * seq), 2.4);
        if (runwayGlow) {
          ctx.globalAlpha = intensity * 0.85;
          const gr = 9 + intensity * 6;
          ctx.drawImage(runwayGlow, rl.x - gr, rl.y - gr, gr * 2, gr * 2);
        }
        ctx.globalAlpha = 0.45 + 0.55 * intensity;
        ctx.fillStyle = intensity > 0.72 ? '#e0f2fe' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(rl.x, rl.y, 1.9 + intensity * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Subtle animated molten heat-vent pulse inside central Launch Blast Pit Grate (575, 355)
      if (scenery.moonPitCenter) {
        const px = scenery.moonPitCenter.x;
        const py = scenery.moonPitCenter.y;
        const hp = 0.5 + 0.5 * Math.sin(animT * 4.2);
        ctx.save();
        ctx.translate(px, py);
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.26 + 0.32 * hp})`;
        ctx.lineWidth = 2.1;
        ctx.setLineDash([7, 7]);
        ctx.lineDashOffset = -animT * 16;
        ctx.beginPath();
        ctx.arc(0, 0, 35.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Tiny alternating aerospace telemetry LEDs around blast pit collar
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const tw = 0.4 + 0.6 * Math.sin(animT * 5 + i * 0.9);
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(56, 189, 248, ${0.5 + 0.45 * tw})`
              : `rgba(251, 146, 60, ${0.5 + 0.45 * tw})`;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 48.5, Math.sin(a) * 48.5, 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(56, 189, 248, 0.46)', [10, 18], -animT * 36);
      }
      return;
    }

    if (isStudio) {
      // Animated warm studio spotlight pedestal LED bulbs orbiting (620, 355)
      if (scenery.studioPedestalCenter) {
        const px = scenery.studioPedestalCenter.x;
        const py = scenery.studioPedestalCenter.y;
        ctx.save();
        ctx.translate(px, py);
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + animT * 0.25;
          const bx = Math.cos(a) * 39.8;
          const by = Math.sin(a) * 39.8;
          const tw = 0.45 + 0.55 * Math.sin(animT * 4.2 + i * 0.9);
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(251, 113, 133, ${0.55 + 0.4 * tw})`
              : `rgba(254, 240, 138, ${0.55 + 0.4 * tw})`;
          ctx.beginPath();
          ctx.arc(bx, by, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(253, 224, 71, 0.42)', [10, 18], -animT * 34);
      }
      return;
    }

    if (isCourt) {
      // Subtle animated golden shimmer on central Courthouse Mosaic Plaza at (490, 355)
      if (scenery.courtPlazaCenter) {
        const cx = scenery.courtPlazaCenter.x;
        const cy = scenery.courtPlazaCenter.y;
        const sh = 0.65 + 0.35 * Math.sin(animT * 2.4);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = `rgba(217, 159, 44, ${0.42 + 0.22 * sh})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);
        ctx.lineDashOffset = -animT * 12;
        ctx.beginPath();
        ctx.arc(0, 0, 35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(180, 118, 28, 0.46)', [10, 18], -animT * 32);
      }
      return;
    }

    if (isYacht) {
      // Animated golden & turquoise VIP Helipad perimeter deck beacon LEDs around (550, 355)
      if (scenery.yachtHelipadCenter) {
        const hx = scenery.yachtHelipadCenter.x;
        const hy = scenery.yachtHelipadCenter.y;
        ctx.save();
        ctx.translate(hx, hy);
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + animT * 0.22;
          const bx = Math.cos(a) * 47.6;
          const by = Math.sin(a) * 47.6;
          const tw = 0.42 + 0.58 * Math.sin(animT * 4.4 + i * 0.85);
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(56, 189, 248, ${0.55 + 0.42 * tw})`
              : `rgba(254, 240, 138, ${0.55 + 0.42 * tw})`;
          ctx.beginPath();
          ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(202, 138, 4, 0.50)', [10, 18], -animT * 34);
      }
      return;
    }

    if (isFurnace) {
      // Subtle animated centerline data bus pulse
      strokeDynamicPaths(1.6, 'rgba(56, 189, 248, 0.20)', [12, 24], -animT * 20);

      // Glowing cyan & violet fiber-optic accent dashes hugging BOTH road curb edges
      this.drawFurnaceFiberEdgeTrim(scenery.fiberEdgeStrips, animT);

      // Softly pulsing server-junction chevrons & animated conduits at Central Pinch & Castle Gate Merge
      if (scenery.furnaceJunctions) {
        this.drawFurnaceServerJunctionsDynamic(scenery.furnaceJunctions, animT);
      }

      // Glowing cyan marching guide dashes during Wave 0 prep
      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(103, 232, 249, 0.48)', [10, 18], -animT * 36);
      }

      // Swaying midnight basalt moss & crystal-tipped fern tufts flanking obsidian curbs
      ctx.save();
      ctx.lineJoin = 'round';
      const swayBase = animT * 1.75;
      for (const g of scenery.grassTufts) {
        const sway = Math.sin(swayBase + g.phase) * 1.4;
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.scale(g.scale * g.flip, g.scale);

        ctx.strokeStyle = '#07101c';
        ctx.lineWidth = 1.3;
        ctx.fillStyle = g.tone > 0.52 ? '#163d4f' : '#133245';
        ctx.beginPath();
        ctx.moveTo(-6, 1);
        ctx.quadraticCurveTo(-8 + sway * 0.6, -5, -9 + sway, -9);
        ctx.quadraticCurveTo(-4 + sway * 0.5, -5, -2, 0);
        ctx.quadraticCurveTo(-1 + sway * 0.7, -8, 1 + sway, -11.5);
        ctx.quadraticCurveTo(3 + sway * 0.5, -6, 3, 0);
        ctx.quadraticCurveTo(6 + sway * 0.6, -6, 9 + sway * 0.8, -8);
        ctx.quadraticCurveTo(7 + sway * 0.4, -2, 5, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = g.tone > 0.62 ? '#38bdf8' : '#2dd4bf';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(0.5 + sway * 0.6, -5.5, 1 + sway, -10);
        ctx.stroke();

        if (g.tone > 0.72) {
          ctx.fillStyle = g.tone > 0.86 ? 'rgba(192, 132, 252, 0.9)' : 'rgba(56, 189, 248, 0.92)';
          ctx.beginPath();
          ctx.arc(3 + sway * 0.5, -6.5, 1.85, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();

      // Dynamic pulsing floor glows & crystal beacon caps for Stage 3 obsidian pylons
      this.drawFurnaceFiberPylonsDynamic(scenery.lanternPosts, animT);
      return;
    }

    if (!isBridge) {
      // Stage 1 (Meadow): Wave 0 marching guide dashes + swaying road-edge grass tufts
      if (engine.waveIndex === 0) {
        strokeDynamicPaths(3, 'rgba(255, 250, 220, 0.38)', [10, 18], -engine.time * 32);
      }

      ctx.save();
      ctx.lineJoin = 'round';
      const swayBase = engine.time * 2.1;
      for (const g of scenery.grassTufts) {
        const sway = Math.sin(swayBase + g.phase) * 1.8;
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.scale(g.scale * g.flip, g.scale);

        ctx.strokeStyle = '#1e3a12';
        ctx.lineWidth = 1.3;
        ctx.fillStyle = g.tone > 0.5 ? '#356d22' : '#2f631d';
        ctx.beginPath();
        ctx.moveTo(-6, 1);
        ctx.quadraticCurveTo(-8 + sway * 0.6, -5, -9 + sway, -9);
        ctx.quadraticCurveTo(-4 + sway * 0.5, -5, -2, 0);
        ctx.quadraticCurveTo(-1 + sway * 0.7, -8, 1 + sway, -12);
        ctx.quadraticCurveTo(3 + sway * 0.5, -6, 3, 0);
        ctx.quadraticCurveTo(6 + sway * 0.6, -6, 9 + sway * 0.8, -8);
        ctx.quadraticCurveTo(7 + sway * 0.4, -2, 5, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = g.tone > 0.5 ? '#7ac742' : '#6ab838';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(0.5 + sway * 0.6, -6, 1 + sway, -10.5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    // Stage 2 (EU Audit Canyon): Shimmering X-crossing brass compass, Wave 0 dashes, swaying heather & flickering lantern lights
    if (scenery.crossingCenter) {
      this.drawCrossingPlazaShimmer(scenery.crossingCenter.x, scenery.crossingCenter.y, animT);
    }

    if (engine.waveIndex === 0) {
      strokeDynamicPaths(3, 'rgba(254, 240, 138, 0.44)', [10, 18], -animT * 32);
    }

    ctx.save();
    ctx.lineJoin = 'round';
    const swayBase = animT * 1.9;
    for (const g of scenery.grassTufts) {
      const sway = Math.sin(swayBase + g.phase) * 1.6;
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.scale(g.scale * g.flip, g.scale);

      ctx.strokeStyle = '#211d11';
      ctx.lineWidth = 1.3;
      ctx.fillStyle = g.tone > 0.55 ? '#555d1c' : '#4a5219';
      ctx.beginPath();
      ctx.moveTo(-6, 1);
      ctx.quadraticCurveTo(-8 + sway * 0.6, -5, -9 + sway, -9);
      ctx.quadraticCurveTo(-4 + sway * 0.5, -5, -2, 0);
      ctx.quadraticCurveTo(-1 + sway * 0.7, -8, 1 + sway, -11.5);
      ctx.quadraticCurveTo(3 + sway * 0.5, -6, 3, 0);
      ctx.quadraticCurveTo(6 + sway * 0.6, -6, 9 + sway * 0.8, -8);
      ctx.quadraticCurveTo(7 + sway * 0.4, -2, 5, 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = g.tone > 0.65 ? '#c79b32' : '#969c34';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(0.5 + sway * 0.6, -5.5, 1 + sway, -10);
      ctx.stroke();

      if (g.tone > 0.76) {
        ctx.fillStyle = g.tone > 0.88 ? '#c084fc' : '#fbbf24';
        ctx.beginPath();
        ctx.arc(3 + sway * 0.5, -6.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();

    this.drawRoadLanternPostsDynamic(scenery.lanternPosts, animT);
  }

  private drawCrossingPlazaStatic(sctx: CanvasRenderingContext2D, cx: number, cy: number): void {
    sctx.save();
    sctx.translate(cx, cy);

    // Subtle ground occlusion + bold dark-slate stone rim
    sctx.fillStyle = 'rgba(20, 22, 16, 0.35)';
    sctx.beginPath();
    sctx.arc(0, 3, 52, 0, Math.PI * 2);
    sctx.fill();

    sctx.fillStyle = '#1c222e';
    sctx.beginPath();
    sctx.arc(0, 1, 49, 0, Math.PI * 2);
    sctx.fill();

    // Outer carved stone curb ring
    sctx.fillStyle = '#535e6f';
    sctx.beginPath();
    sctx.arc(0, 0, 45.5, 0, Math.PI * 2);
    sctx.fill();

    // Warm mortar groove ring
    sctx.strokeStyle = '#927f60';
    sctx.lineWidth = 2.6;
    sctx.beginPath();
    sctx.arc(0, 0, 41.5, 0, Math.PI * 2);
    sctx.stroke();

    // Inner circular weathered granite plaza slab
    const slabGrad = sctx.createRadialGradient(-8, -10, 4, 0, 0, 41);
    slabGrad.addColorStop(0, '#909bad');
    slabGrad.addColorStop(0.55, '#748091');
    slabGrad.addColorStop(1, '#5d6778');
    sctx.fillStyle = slabGrad;
    sctx.beginPath();
    sctx.arc(0, 0, 40.5, 0, Math.PI * 2);
    sctx.fill();

    // 8 radial European plaza wedge stone joints
    sctx.strokeStyle = 'rgba(30, 36, 48, 0.42)';
    sctx.lineWidth = 1.4;
    sctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      sctx.moveTo(Math.cos(a) * 28, Math.sin(a) * 28);
      sctx.lineTo(Math.cos(a) * 40.5, Math.sin(a) * 40.5);
    }
    sctx.stroke();

    sctx.strokeStyle = 'rgba(30, 36, 48, 0.45)';
    sctx.lineWidth = 1.2;
    sctx.beginPath();
    sctx.arc(0, 0, 20, 0, Math.PI * 2);
    sctx.stroke();

    sctx.restore();
  }

  private drawCrossingPlazaShimmer(cx: number, cy: number, t: number): void {
    const ctx = this.ctx;
    const shimmer = 0.65 + 0.35 * Math.sin(t * 2.3);
    ctx.save();
    ctx.translate(cx, cy);

    // Subtle inlaid weathered brass EU Audit compass circle
    ctx.strokeStyle = `rgba(217, 169, 68, ${0.46 + 0.14 * shimmer})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.stroke();

    // 12 miniature inlaid brass stars batched into one path
    ctx.fillStyle = `rgba(250, 204, 21, ${0.42 + 0.2 * shimmer})`;
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const sx = Math.cos(a) * 24.5;
      const sy = Math.sin(a) * 24.5;
      ctx.moveTo(sx + 1.85, sy);
      ctx.arc(sx, sy, 1.85, 0, Math.PI * 2);
    }
    ctx.fill();

    // Inlaid 4-point brass compass rose at dead center of X-crossing
    ctx.fillStyle = `rgba(217, 169, 68, ${0.42 + 0.14 * shimmer})`;
    ctx.strokeStyle = 'rgba(30, 36, 48, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 16 : 5.5;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Center inlaid medallion rivet
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  private drawRoadLanternPostsStatic(sctx: CanvasRenderingContext2D, posts: RoadLanternPost[]): void {
    sctx.save();
    for (const post of posts) {
      const armDir = post.side > 0 ? -1 : 1;
      sctx.save();
      sctx.translate(post.x, post.y);

      // Base shadow & carved dark stone plinth
      sctx.fillStyle = 'rgba(15, 23, 42, 0.42)';
      sctx.beginPath();
      sctx.ellipse(0, 3, 8.5, 3.8, 0, 0, Math.PI * 2);
      sctx.fill();

      sctx.fillStyle = '#475569';
      sctx.strokeStyle = '#141923';
      sctx.lineWidth = 1.6;
      sctx.beginPath();
      sctx.roundRect(-5, -3, 10, 6, 2);
      sctx.fill();
      sctx.stroke();

      // Slim wrought-iron lantern stem & curved bracket
      sctx.strokeStyle = '#1c222e';
      sctx.lineWidth = 3.2;
      sctx.lineCap = 'round';
      sctx.beginPath();
      sctx.moveTo(0, -2);
      sctx.lineTo(0, -22);
      sctx.quadraticCurveTo(0, -26, armDir * 8, -24);
      sctx.stroke();

      sctx.strokeStyle = '#64748b';
      sctx.lineWidth = 1.1;
      sctx.beginPath();
      sctx.moveTo(-0.5, -3);
      sctx.lineTo(-0.5, -21);
      sctx.stroke();

      sctx.restore();
    }
    sctx.restore();
  }

  private drawRoadLanternPostsDynamic(posts: RoadLanternPost[], t: number): void {
    const ctx = this.ctx;
    const poolSprite = this.getGlowSprite(
      'lantern-pool',
      64,
      [
        [0, 'rgba(251, 191, 36, 0.24)'],
        [0.55, 'rgba(245, 158, 11, 0.1)'],
        [1, 'rgba(245, 158, 11, 0)'],
      ],
      0.07
    );
    const haloSprite = this.getGlowSprite(
      'lantern-halo',
      64,
      [
        [0, 'rgba(254, 249, 195, 0.72)'],
        [0.45, 'rgba(251, 191, 36, 0.34)'],
        [1, 'rgba(245, 158, 11, 0)'],
      ],
      0.05
    );

    ctx.save();
    for (const post of posts) {
      const flicker = 0.8 + 0.2 * Math.sin(t * 4.1 + post.phase);
      const armDir = post.side > 0 ? -1 : 1;
      const lx = post.x + armDir * 8;
      const ly = post.y - 18;

      if (poolSprite) {
        ctx.globalAlpha = flicker;
        ctx.drawImage(poolSprite, post.x + armDir * 6 - 44, post.y - 30, 88, 60);
      }
      if (haloSprite) {
        ctx.globalAlpha = flicker;
        ctx.drawImage(haloSprite, lx - 20, ly - 20, 40, 40);
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fef08a';
      ctx.strokeStyle = '#1c222e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(lx - 3.2, ly - 4, 6.4, 7.5, 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1c222e';
      ctx.beginPath();
      ctx.moveTo(lx - 4.5, ly - 3.8);
      ctx.lineTo(lx, ly - 7);
      ctx.lineTo(lx + 4.5, ly - 3.8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  private drawFurnaceFiberEdgeTrim(strips: FiberEdgeStrip[], t: number): void {
    const ctx = this.ctx;
    const pulse = 0.72 + 0.28 * Math.sin(t * 3.1);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const strokeStrip = (strip: FiberEdgeStrip) => {
      if (strip.path2d) {
        ctx.stroke(strip.path2d);
        return;
      }
      ctx.beginPath();
      strip.points.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
    };

    for (const strip of strips) {
      const primaryCyan = strip.laneIdx === 0;

      // Soft outer fiber halo along curb channel
      ctx.lineWidth = 4.4;
      ctx.strokeStyle = primaryCyan
        ? `rgba(34, 211, 238, ${0.14 * pulse})`
        : `rgba(168, 85, 247, ${0.15 * pulse})`;
      ctx.setLineDash([16, 22]);
      ctx.lineDashOffset = -t * 28 + strip.side * 6;
      strokeStrip(strip);

      // Crisp primary cyan / violet fiber dashes flowing toward the castle
      ctx.lineWidth = 1.9;
      ctx.strokeStyle = primaryCyan
        ? `rgba(56, 189, 248, ${0.58 * pulse})`
        : `rgba(192, 132, 252, ${0.54 * pulse})`;
      ctx.setLineDash([12, 26]);
      ctx.lineDashOffset = -t * 28 + strip.side * 6;
      strokeStrip(strip);

      // Interleaved secondary complementary accent dashes (violet on North lane, cyan on South lane)
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = primaryCyan
        ? `rgba(192, 132, 252, ${0.46 * pulse})`
        : `rgba(56, 189, 248, ${0.50 * pulse})`;
      ctx.setLineDash([7, 31]);
      ctx.lineDashOffset = -t * 28 + 19 + strip.side * 6;
      strokeStrip(strip);
    }

    ctx.setLineDash([]);
    ctx.restore();
  }

  private drawServerChevron(
    x: number,
    y: number,
    ang: number,
    size: number,
    color: string,
    glowColor: string,
    alpha: number
  ): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer neon bloom stroke
    ctx.globalAlpha = alpha * 0.45;
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(-size * 0.62, -size);
    ctx.lineTo(size * 0.42, 0);
    ctx.lineTo(-size * 0.62, size);
    ctx.stroke();

    // Crisp bright chevron core
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-size * 0.62, -size);
    ctx.lineTo(size * 0.42, 0);
    ctx.lineTo(-size * 0.62, size);
    ctx.stroke();

    ctx.restore();
  }

  private drawFurnaceServerJunctionsStatic(
    sctx: CanvasRenderingContext2D,
    junc: FurnaceJunctions
  ): void {
    // 1. Static dark conduit channel linking North & South pinch apexes
    sctx.save();
    sctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
    sctx.lineWidth = 10;
    sctx.lineCap = 'round';
    sctx.beginPath();
    sctx.moveTo(junc.pinchNorth.x, junc.pinchNorth.y);
    sctx.lineTo(junc.pinchSouth.x, junc.pinchSouth.y);
    sctx.stroke();
    sctx.restore();

    // 2. Static Castle Gate Merge octagonal dark-obsidian server plate + 8 radial etched bus traces
    sctx.save();
    const gm = junc.gateMerge;
    sctx.translate(gm.x, gm.y);

    const mergeGlow = sctx.createRadialGradient(0, 0, 10, 0, 0, 50);
    mergeGlow.addColorStop(0, 'rgba(56, 189, 248, 0.21)');
    mergeGlow.addColorStop(0.55, 'rgba(139, 92, 246, 0.13)');
    mergeGlow.addColorStop(1, 'rgba(30, 58, 138, 0)');
    sctx.fillStyle = mergeGlow;
    sctx.beginPath();
    sctx.arc(0, 0, 50, 0, Math.PI * 2);
    sctx.fill();

    const drawOctagon = (r: number) => {
      sctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const ox = Math.cos(a) * r;
        const oy = Math.sin(a) * r;
        if (i === 0) sctx.moveTo(ox, oy);
        else sctx.lineTo(ox, oy);
      }
      sctx.closePath();
    };

    sctx.fillStyle = '#070b14';
    drawOctagon(35);
    sctx.fill();

    const plateGrad = sctx.createRadialGradient(-6, -6, 3, 0, 0, 32);
    plateGrad.addColorStop(0, '#2a3b5c');
    plateGrad.addColorStop(0.6, '#1c2842');
    plateGrad.addColorStop(1, '#121b2e');
    sctx.fillStyle = plateGrad;
    drawOctagon(31.5);
    sctx.fill();

    // 8 radial etched server-bus traces around hub rim
    sctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
    sctx.lineWidth = 1.2;
    sctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      sctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
      sctx.lineTo(Math.cos(a) * 29.5, Math.sin(a) * 29.5);
    }
    sctx.stroke();

    sctx.restore();
  }

  private drawFurnaceServerJunctionsDynamic(junc: FurnaceJunctions, t: number): void {
    const ctx = this.ctx;
    const breath = 0.68 + 0.32 * Math.sin(t * 2.6);

    // 1. CENTRAL PINCH JUNCTION — Animated conduit dashes, breathing hub halo & pulsing chevrons
    ctx.save();
    const pc = junc.pinchCenter;

    const conduitGrad = ctx.createLinearGradient(
      junc.pinchNorth.x,
      junc.pinchNorth.y,
      junc.pinchSouth.x,
      junc.pinchSouth.y
    );
    conduitGrad.addColorStop(0, `rgba(56, 189, 248, ${0.42 * breath})`);
    conduitGrad.addColorStop(0.5, `rgba(168, 85, 247, ${0.36 * breath})`);
    conduitGrad.addColorStop(1, `rgba(192, 132, 252, ${0.42 * breath})`);

    ctx.strokeStyle = conduitGrad;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.setLineDash([7, 7]);
    ctx.lineDashOffset = -t * 16;
    ctx.beginPath();
    ctx.moveTo(junc.pinchNorth.x, junc.pinchNorth.y);
    ctx.lineTo(junc.pinchSouth.x, junc.pinchSouth.y);
    ctx.stroke();
    ctx.setLineDash([]);

    const hubHaloSprite = this.getGlowSprite(
      'furnace-hub-halo',
      64,
      [
        [0, 'rgba(56, 189, 248, 0.14)'],
        [0.55, 'rgba(139, 92, 246, 0.12)'],
        [1, 'rgba(30, 58, 138, 0)'],
      ],
      0.3
    );
    if (hubHaloSprite) {
      ctx.globalAlpha = breath;
      ctx.drawImage(hubHaloSprite, pc.x - 58, pc.y - 42, 116, 84);
      ctx.globalAlpha = 1;
    }

    ctx.strokeStyle = `rgba(56, 189, 248, ${0.34 * breath})`;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = t * 14;
    ctx.beginPath();
    ctx.ellipse(pc.x, pc.y, 42, 26, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Compact obsidian relay node medallion at central pinch midpoint
    ctx.fillStyle = 'rgba(11, 18, 34, 0.78)';
    ctx.strokeStyle = `rgba(192, 132, 252, ${0.46 * breath})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(pc.x, pc.y, 17, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = `rgba(103, 232, 249, ${0.65 * breath})`;
    ctx.beginPath();
    ctx.moveTo(pc.x, pc.y - 5.5);
    ctx.lineTo(pc.x + 7, pc.y);
    ctx.lineTo(pc.x, pc.y + 5.5);
    ctx.lineTo(pc.x - 7, pc.y);
    ctx.closePath();
    ctx.fill();

    // Softly pulsing server-junction chevrons inlaid along BOTH pinched road curves
    const drawPinchChevrons = (anchor: FurnacePinchAnchor, isNorth: boolean) => {
      const cosA = Math.cos(anchor.ang);
      const sinA = Math.sin(anchor.ang);
      for (let i = -1; i <= 1; i++) {
        const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 4.2 - i * 1.15));
        const cx = anchor.x + cosA * (i * 15);
        const cy = anchor.y + sinA * (i * 15);
        this.drawServerChevron(
          cx,
          cy,
          anchor.ang,
          7.6,
          isNorth ? '#7dd3fc' : '#e879f9',
          isNorth ? '#06b6d4' : '#9333ea',
          0.32 + 0.56 * wave
        );
      }
    };
    drawPinchChevrons(junc.pinchNorth, true);
    drawPinchChevrons(junc.pinchSouth, false);
    ctx.restore();

    // 2. CASTLE GATE MERGE JUNCTION — Pulsing cyan/violet rings + sequential flow chevrons
    ctx.save();
    const gm = junc.gateMerge;
    ctx.translate(gm.x, gm.y);

    ctx.strokeStyle = `rgba(56, 189, 248, ${0.52 + 0.22 * breath})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const ox = Math.cos(a) * 31.5;
      const oy = Math.sin(a) * 31.5;
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = `rgba(192, 132, 252, ${0.46 + 0.2 * breath})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 21.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Upstream converging approach chevrons on North & South feeder arms into Gate Merge
    const leadPulseA = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 4.4));
    const leadPulseB = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 4.4 - 0.9));
    this.drawServerChevron(
      junc.mergeNorthLead.x,
      junc.mergeNorthLead.y,
      junc.mergeNorthLead.ang,
      7.2,
      '#7dd3fc',
      '#06b6d4',
      leadPulseA
    );
    this.drawServerChevron(
      junc.mergeSouthLead.x,
      junc.mergeSouthLead.y,
      junc.mergeSouthLead.ang,
      7.2,
      '#e879f9',
      '#9333ea',
      leadPulseB
    );

    // 3 sequentially pulsing eastward chevrons streaming through Castle Gate Merge toward Fortress
    for (let i = 0; i < 3; i++) {
      const wave = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 4.8 - i * 1.15));
      const cx = gm.x - 10 + i * 21;
      const cy = gm.y;
      this.drawServerChevron(
        cx,
        cy,
        0,
        8.4,
        i === 1 ? '#e0f2fe' : i === 0 ? '#38bdf8' : '#c084fc',
        i === 2 ? '#a855f7' : '#06b6d4',
        0.34 + 0.58 * wave
      );
    }
  }

  private drawFurnaceFiberPylonsStatic(
    sctx: CanvasRenderingContext2D,
    posts: RoadLanternPost[]
  ): void {
    sctx.save();
    for (let idx = 0; idx < posts.length; idx++) {
      const post = posts[idx];
      const isCyan = idx % 2 === 0;
      sctx.save();
      sctx.translate(post.x, post.y);

      sctx.fillStyle = 'rgba(4, 8, 18, 0.58)';
      sctx.beginPath();
      sctx.ellipse(0, 3, 8.5, 3.8, 0, 0, Math.PI * 2);
      sctx.fill();

      sctx.fillStyle = '#1e293b';
      sctx.strokeStyle = '#070b14';
      sctx.lineWidth = 1.6;
      sctx.beginPath();
      sctx.roundRect(-5.5, -4, 11, 7, 2);
      sctx.fill();
      sctx.stroke();

      sctx.fillStyle = '#0f172a';
      sctx.strokeStyle = '#334155';
      sctx.lineWidth = 1.2;
      sctx.beginPath();
      sctx.roundRect(-3.4, -22, 6.8, 19, 2);
      sctx.fill();
      sctx.stroke();

      sctx.fillStyle = isCyan ? '#67e8f9' : '#e879f9';
      sctx.fillRect(-1.1, -18, 2.2, 11);

      sctx.restore();
    }
    sctx.restore();
  }

  private drawFurnaceFiberPylonsDynamic(posts: RoadLanternPost[], t: number): void {
    const ctx = this.ctx;
    const poolCyan = this.getGlowSprite(
      'pylon-pool-cyan',
      64,
      [
        [0, 'rgba(56, 189, 248, 0.22)'],
        [0.55, 'rgba(37, 99, 235, 0.10)'],
        [1, 'rgba(30, 58, 138, 0)'],
      ],
      0.07
    );
    const poolViolet = this.getGlowSprite(
      'pylon-pool-violet',
      64,
      [
        [0, 'rgba(192, 132, 252, 0.22)'],
        [0.55, 'rgba(126, 34, 206, 0.10)'],
        [1, 'rgba(76, 29, 149, 0)'],
      ],
      0.07
    );
    const capCyan = this.getGlowSprite(
      'pylon-cap-cyan',
      64,
      [
        [0, 'rgba(165, 243, 252, 0.72)'],
        [0.5, 'rgba(34, 211, 238, 0.30)'],
        [1, 'rgba(15, 23, 42, 0)'],
      ],
      0.06
    );
    const capViolet = this.getGlowSprite(
      'pylon-cap-violet',
      64,
      [
        [0, 'rgba(245, 208, 254, 0.72)'],
        [0.5, 'rgba(192, 132, 252, 0.30)'],
        [1, 'rgba(15, 23, 42, 0)'],
      ],
      0.06
    );

    ctx.save();
    for (let idx = 0; idx < posts.length; idx++) {
      const post = posts[idx];
      const isCyan = idx % 2 === 0;
      const pulse = 0.76 + 0.24 * Math.sin(t * 3.6 + post.phase);
      const px = post.x;
      const py = post.y;

      const poolSprite = isCyan ? poolCyan : poolViolet;
      if (poolSprite) {
        ctx.globalAlpha = pulse;
        ctx.drawImage(poolSprite, px - 42, py - 26, 84, 52);
      }

      const capSprite = isCyan ? capCyan : capViolet;
      if (capSprite) {
        ctx.globalAlpha = pulse;
        ctx.drawImage(capSprite, px - 16, py - 22 - 16, 32, 32);
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = isCyan ? '#cffafe' : '#fae8ff';
      ctx.strokeStyle = '#070b14';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(px, py - 27);
      ctx.lineTo(px + 4, py - 22);
      ctx.lineTo(px, py - 18);
      ctx.lineTo(px - 4, py - 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawEntrySignposts(engine: GameEngine): void {
    const ctx = this.ctx;
    const stage = engine.getStage();
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';
    const animT = engine.time > 0 ? engine.time : this.uiAnimTime;

    // Crisp entry gate stone/wood/obsidian-portal bollards flanking the left road entrances
    const drawGateMarkers = (y: number, active: boolean, vipOnLane: boolean, laneIdx: number) => {
      ctx.save();
      if (isFurnace || isMeta) {
        const isCyan = laneIdx === 0;
        const pulse = 0.72 + 0.28 * Math.sin(animT * 4.0 + laneIdx * 1.9);

        // Subtle cyan/violet server-portal floor glow beacon at both Wave-1 active entrances
        if (active) {
          const portalGlow = ctx.createRadialGradient(16, y, 4, 24, y, 58);
          if (isCyan) {
            portalGlow.addColorStop(0, `rgba(34, 211, 238, ${0.34 * pulse})`);
            portalGlow.addColorStop(0.5, `rgba(56, 189, 248, ${0.15 * pulse})`);
            portalGlow.addColorStop(1, 'rgba(14, 165, 233, 0)');
          } else {
            portalGlow.addColorStop(0, `rgba(192, 132, 252, ${0.34 * pulse})`);
            portalGlow.addColorStop(0.5, `rgba(168, 85, 247, ${0.15 * pulse})`);
            portalGlow.addColorStop(1, 'rgba(126, 34, 206, 0)');
          }
          ctx.fillStyle = portalGlow;
          ctx.beginPath();
          ctx.ellipse(22, y, 56, 40, 0, 0, Math.PI * 2);
          ctx.fill();

          // Subtle glowing vertical threshold scan bar across road mouth
          ctx.strokeStyle = isCyan
            ? `rgba(103, 232, 249, ${0.46 * pulse})`
            : `rgba(232, 121, 249, ${0.46 * pulse})`;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 5]);
          ctx.lineDashOffset = -animT * 18;
          ctx.beginPath();
          ctx.moveTo(14, y - 24);
          ctx.lineTo(14, y + 24);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        for (const dy of [-32, 32]) {
          const bx = 14;
          const by = y + dy;
          ctx.fillStyle = 'rgba(4, 8, 18, 0.56)';
          ctx.beginPath();
          ctx.ellipse(bx, by + 5, 11, 4.8, 0, 0, Math.PI * 2);
          ctx.fill();

          if (active) {
            const halo = ctx.createRadialGradient(bx, by - 14, 2, bx, by - 14, 26);
            if (isCyan) {
              halo.addColorStop(0, `rgba(165, 243, 252, ${0.58 * pulse})`);
              halo.addColorStop(0.5, `rgba(34, 211, 238, ${0.24 * pulse})`);
              halo.addColorStop(1, 'rgba(14, 165, 233, 0)');
            } else {
              halo.addColorStop(0, `rgba(245, 208, 254, ${0.58 * pulse})`);
              halo.addColorStop(0.5, `rgba(192, 132, 252, ${0.24 * pulse})`);
              halo.addColorStop(1, 'rgba(126, 34, 206, 0)');
            }
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(bx, by - 14, 26, 0, Math.PI * 2);
            ctx.fill();
          }

          // Dark-obsidian server portal pylon with neon channel
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#070b14';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(bx - 7.5, by - 15, 15, 19, 3);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isCyan ? '#22d3ee' : '#c084fc';
          ctx.fillRect(bx - 1.5, by - 11, 3, 11);

          // Glowing portal beacon diamond cap (turns radiant gold when VIP enters lane!)
          ctx.fillStyle = vipOnLane ? '#fde047' : isCyan ? '#67e8f9' : '#e879f9';
          ctx.strokeStyle = '#070b14';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(bx, by - (vipOnLane ? 22 : 20));
          ctx.lineTo(bx + (vipOnLane ? 6 : 5), by - 14.5);
          ctx.lineTo(bx, by - 9.5);
          ctx.lineTo(bx - (vipOnLane ? 6 : 5), by - 14.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else {
        for (const dy of [-32, 32]) {
          const bx = 14;
          const by = y + dy;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.beginPath();
          ctx.ellipse(bx, by + 5, 10, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Warm twilight lantern halo on Stage 2 canyon gate bollards
          if (isBridge && active) {
            const lp = 0.75 + 0.25 * Math.sin(animT * 4.2 + dy);
            const halo = ctx.createRadialGradient(bx, by - 14, 2, bx, by - 14, 24);
            halo.addColorStop(0, `rgba(254, 240, 138, ${0.46 * lp})`);
            halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(bx, by - 14, 24, 0, Math.PI * 2);
            ctx.fill();
          }

          // Carved medieval / studio / courthouse gate pillar
          if (isStudio) {
            const lp = 0.72 + 0.28 * Math.sin(animT * 4.5 + dy);
            if (active) {
              const halo = ctx.createRadialGradient(bx, by - 14, 2, bx, by - 14, 24);
              halo.addColorStop(0, `rgba(244, 63, 94, ${0.46 * lp})`);
              halo.addColorStop(0.55, `rgba(250, 204, 21, ${0.20 * lp})`);
              halo.addColorStop(1, 'rgba(244, 63, 94, 0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(bx, by - 14, 24, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = '#27223a';
            ctx.strokeStyle = '#d97706';
            ctx.lineWidth = 1.9;
            ctx.beginPath();
            ctx.roundRect(bx - 7, by - 14, 14, 18, 3);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = vipOnLane ? '#fde047' : active ? '#fb7185' : '#64748b';
            ctx.strokeStyle = '#181024';
            ctx.beginPath();
            ctx.arc(bx, by - 14, vipOnLane ? 5.5 : 4.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (isCourt) {
            ctx.fillStyle = active ? '#ece3cf' : '#cbd5e1';
            ctx.strokeStyle = '#5c462c';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(bx - 7.5, by - 15, 15, 19, 2.5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = vipOnLane ? '#fde047' : active ? '#eab308' : '#94a3b8';
            ctx.strokeStyle = '#451a03';
            ctx.beginPath();
            ctx.arc(bx, by - 15, vipOnLane ? 5.6 : 4.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (isYacht) {
            // Polished nautical brass & yacht-white mooring gate pillar
            const lp = 0.76 + 0.24 * Math.sin(animT * 4.2 + dy);
            if (active) {
              const halo = ctx.createRadialGradient(bx, by - 15, 2, bx, by - 15, 24);
              halo.addColorStop(0, `rgba(254, 240, 138, ${0.46 * lp})`);
              halo.addColorStop(0.55, `rgba(56, 189, 248, ${0.18 * lp})`);
              halo.addColorStop(1, 'rgba(12, 35, 64, 0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(bx, by - 15, 24, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = active ? '#f8fafc' : '#cbd5e1';
            ctx.strokeStyle = '#0c2340';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.roundRect(bx - 7.5, by - 15, 15, 19, 3);
            ctx.fill();
            ctx.stroke();

            // Marine-gold collar stripe
            ctx.fillStyle = '#eab308';
            ctx.fillRect(bx - 6.5, by - 9, 13, 3.2);

            // Gleaming nautical brass finial orb
            ctx.fillStyle = vipOnLane ? '#fef08a' : active ? '#facc15' : '#94a3b8';
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(bx, by - 16, vipOnLane ? 5.8 : 4.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (isMoon) {
            // Aerospace brushed-titanium launchpad gate bollard with amber hazard stripe & glowing cyan beacon
            const lp = 0.72 + 0.28 * Math.sin(animT * 4.6 + dy);
            if (active) {
              const halo = ctx.createRadialGradient(bx, by - 15, 2, bx, by - 15, 25);
              halo.addColorStop(0, `rgba(125, 211, 252, ${0.54 * lp})`);
              halo.addColorStop(0.55, `rgba(249, 115, 22, ${0.18 * lp})`);
              halo.addColorStop(1, 'rgba(14, 23, 42, 0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(bx, by - 15, 25, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = active ? '#475569' : '#334155';
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(bx - 7.5, by - 15, 15, 19, 3);
            ctx.fill();
            ctx.stroke();

            // Amber aerospace hazard band
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(bx - 6.5, by - 8, 13, 3.2);

            // Pulsing cyan telemetry beacon dome (turns radiant gold when VIP enters lane!)
            ctx.fillStyle = vipOnLane ? '#fde047' : active ? '#38bdf8' : '#64748b';
            ctx.strokeStyle = '#0c4a6e';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(bx, by - 16, vipOnLane ? 5.8 : 4.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (isCasino) {
            // Day 9 Casino velvet-gold gate post with warm marquee finial orb!
            const lp = 0.74 + 0.26 * Math.sin(animT * 4.4 + dy);
            if (active) {
              const halo = ctx.createRadialGradient(bx, by - 15, 2, bx, by - 15, 26);
              halo.addColorStop(0, `rgba(254, 240, 138, ${0.56 * lp})`);
              halo.addColorStop(0.55, `rgba(220, 38, 38, ${0.22 * lp})`);
              halo.addColorStop(1, 'rgba(15, 6, 8, 0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(bx, by - 15, 26, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = active ? '#7f1d1d' : '#3b180c';
            ctx.strokeStyle = '#eab308';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.roundRect(bx - 7.5, by - 15, 15, 19, 3);
            ctx.fill();
            ctx.stroke();

            // Brushed-gold casino collar band
            ctx.fillStyle = '#fde047';
            ctx.fillRect(bx - 6.5, by - 8, 13, 3.0);

            // Gleaming golden jackpot crystal orb cap
            ctx.fillStyle = vipOnLane ? '#fffbeb' : active ? '#facc15' : '#94a3b8';
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(bx, by - 16, vipOnLane ? 6.0 : 4.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (isOlympus) {
            // Day 10 Olympus grand fluted ivory-marble & gilded-azure cloud gate pillar!
            const lp = 0.76 + 0.24 * Math.sin(animT * 4.0 + dy);
            if (active) {
              const halo = ctx.createRadialGradient(bx, by - 16, 2, bx, by - 16, 26);
              halo.addColorStop(0, `rgba(186, 230, 253, ${0.56 * lp})`);
              halo.addColorStop(0.55, `rgba(250, 204, 21, ${0.24 * lp})`);
              halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(bx, by - 16, 26, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = active ? '#fffef7' : '#e2e8f0';
            ctx.strokeStyle = '#ca8a04';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.roundRect(bx - 7.5, by - 16, 15, 20, 2.5);
            ctx.fill();
            ctx.stroke();

            // Fluted Greek column vertical lines & gilded Corinthian capital
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(bx - 2.6, by - 12);
            ctx.lineTo(bx - 2.6, by + 2);
            ctx.moveTo(bx + 2.6, by - 12);
            ctx.lineTo(bx + 2.6, by + 2);
            ctx.stroke();

            ctx.fillStyle = '#facc15';
            ctx.fillRect(bx - 8.5, by - 17.5, 17, 3.2);

            // Floating celestial azure-gold lightning finial orb
            ctx.fillStyle = vipOnLane ? '#fef08a' : active ? '#38bdf8' : '#94a3b8';
            ctx.strokeStyle = '#ca8a04';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bx, by - 21, vipOnLane ? 5.8 : 4.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = active ? (isBridge ? '#6b7280' : '#78716c') : '#64748b';
            ctx.strokeStyle = '#1c1917';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(bx - 7, by - 14, 14, 18, 3);
            ctx.fill();
            ctx.stroke();

            // Glowing golden lantern cap (extra radiant when VIP is on lane!)
            const capGlow = vipOnLane ? '#fde047' : active ? '#fbbf24' : '#94a3b8';
            ctx.fillStyle = capGlow;
            ctx.beginPath();
            ctx.arc(bx, by - 14, vipOnLane ? 5.5 : 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      // Soft golden runway shimmer at the gate when a VIP is active on this lane
      if (vipOnLane) {
        const pulse = 0.55 + 0.45 * Math.sin(engine.time * 6.5);
        const glow = ctx.createRadialGradient(22, y, 4, 34, y, 52);
        glow.addColorStop(0, `rgba(254, 240, 138, ${0.46 * pulse})`);
        glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(28, y, 52, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawSign = (x: number, y: number, label: string, active: boolean, laneIdx: number) => {
      ctx.save();
      ctx.translate(x, y);

      if (isFurnace || isMeta) {
        const isCyan = laneIdx === 0;
        const pulse = 0.78 + 0.22 * Math.sin(animT * 3.8 + laneIdx * 1.7);

        // Ground shadow
        ctx.fillStyle = 'rgba(4, 8, 18, 0.58)';
        ctx.beginPath();
        ctx.ellipse(2, 26, 14, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Subtle ambient neon halo behind midnight server signpost
        const glow = ctx.createRadialGradient(2, -7, 8, 2, -7, 62);
        glow.addColorStop(
          0,
          isCyan ? `rgba(34, 211, 238, ${0.26 * pulse})` : `rgba(192, 132, 252, ${0.26 * pulse})`
        );
        glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.ellipse(2, -7, 62, 24, 0, 0, Math.PI * 2);
        ctx.fill();

        // Dark-obsidian steel post with glowing fiber spine
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#070b14';
        ctx.lineWidth = 2;
        ctx.fillRect(-4, -1, 8, 27);
        ctx.strokeRect(-4, -1, 8, 27);
        ctx.fillStyle = isCyan ? 'rgba(56, 189, 248, 0.75)' : 'rgba(192, 132, 252, 0.75)';
        ctx.fillRect(-1, 4, 2, 18);

        // Sleek midnight-styled beveled arrow signboard (auto-sized for all 18 languages)
        const signFont = '800 11px system-ui, -apple-system, sans-serif';
        ctx.font = signFont;
        const textW = ctx.measureText(label).width;
        const leftX = -48;
        const rightX = Math.max(44, Math.min(96, Math.ceil(leftX + 16 + textW + 12)));
        const tipX = rightX + 11;
        const plaqueGrad = ctx.createLinearGradient(0, -21, 0, 6);
        plaqueGrad.addColorStop(0, '#172540');
        plaqueGrad.addColorStop(1, '#0b1222');
        ctx.fillStyle = plaqueGrad;
        ctx.strokeStyle = active ? (isCyan ? '#22d3ee' : '#c084fc') : '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(leftX, -20);
        ctx.lineTo(rightX, -20);
        ctx.lineTo(tipX, -7.5);
        ctx.lineTo(rightX, 5);
        ctx.lineTo(leftX, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Crisp inner hairline bevel
        ctx.strokeStyle = isCyan
          ? 'rgba(165, 243, 252, 0.28)'
          : 'rgba(245, 208, 254, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(leftX + 3, -17.5);
        ctx.lineTo(rightX - 2, -17.5);
        ctx.lineTo(tipX - 4, -7.5);
        ctx.lineTo(rightX - 2, 2.5);
        ctx.lineTo(leftX + 3, 2.5);
        ctx.closePath();
        ctx.stroke();

        // Live pulsing server beacon LED dot on left side of sign
        ctx.fillStyle = isCyan ? '#67e8f9' : '#f0abfc';
        ctx.beginPath();
        ctx.arc(leftX + 7, -7.5, 2.4, 0, Math.PI * 2);
        ctx.fill();

        const textLeft = leftX + 14;
        const maxTextW = Math.max(60, rightX - textLeft - 2);
        const textCx = (textLeft + rightX) / 2;
        ctx.fillStyle = active ? (isCyan ? '#e0f2fe' : '#f5d0fe') : '#94a3b8';
        ctx.font = signFont;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, textCx, -7.5, maxTextW);
        ctx.restore();
        return;
      }

      // Post shadow
      ctx.fillStyle = 'rgba(20, 34, 12, 0.38)';
      ctx.beginPath();
      ctx.ellipse(2, 26, 12, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wooden / Studio / Courthouse / Nautical Brass / Aerospace Titanium / Casino / Olympus post & plaque
      ctx.fillStyle = isStudio
        ? '#27223a'
        : isCourt
          ? '#6b4226'
          : isYacht
            ? '#ca8a04'
            : isMoon
              ? '#475569'
              : isCasino
                ? '#7f1d1d'
                : isOlympus
                  ? '#fffef7'
                  : isBridge
                    ? '#573b24'
                    : '#6d4726';
      ctx.strokeStyle =
        isStudio || isMoon
          ? '#0b1120'
          : isYacht
            ? '#0c2340'
            : isCasino || isOlympus
              ? '#ca8a04'
              : '#26170b';
      ctx.lineWidth = 2;
      ctx.fillRect(-4, -2, 8, 28);
      ctx.strokeRect(-4, -2, 8, 28);

      // Arrow-tipped signboard (auto-sized for all 18 languages)
      const signFont = '800 11px system-ui, -apple-system, sans-serif';
      ctx.font = signFont;
      const textW = ctx.measureText(label).width;
      const leftX = -43;
      const rightX = Math.max(36, Math.min(88, Math.ceil(leftX + 14 + textW + 10)));
      const tipX = rightX + 10;
      ctx.fillStyle = active
        ? isStudio
          ? '#1e162e'
          : isCourt
            ? '#451a03'
            : isYacht
              ? '#0c2340'
              : isMoon
                ? '#0f172a'
                : isCasino
                  ? '#1a0a0c'
                  : isOlympus
                    ? '#0c2754'
                    : isBridge
                      ? '#fde68a'
                      : '#fef3c7'
        : '#cbd5e1';
      ctx.strokeStyle = active
        ? isStudio
          ? '#f59e0b'
          : isCourt || isYacht || isCasino || isOlympus
            ? '#eab308'
            : isMoon
              ? '#38bdf8'
              : '#26170b'
        : '#475569';
      ctx.beginPath();
      ctx.moveTo(leftX, -19);
      ctx.lineTo(rightX, -19);
      ctx.lineTo(tipX, -7.5);
      ctx.lineTo(rightX, 4);
      ctx.lineTo(leftX, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Nail / Studio ON-AIR LED / Brass Courthouse, Yacht, Casino or Olympus celestial gem pin
      ctx.fillStyle =
        isStudio && active
          ? '#fb7185'
          : (isCourt || isYacht || isCasino) && active
            ? '#fde047'
            : isOlympus && active
              ? '#38bdf8'
              : isMoon && active
                ? '#fb923c'
                : '#475569';
      ctx.beginPath();
      ctx.arc(
        leftX + 7,
        -7.5,
        (isStudio || isYacht || isMoon || isCasino || isOlympus) && active ? 2.4 : 1.8,
        0,
        Math.PI * 2
      );
      ctx.fill();

      const textLeft = leftX + 12;
      const maxTextW = Math.max(58, rightX - textLeft - 2);
      const textCx = (textLeft + rightX) / 2;
      ctx.fillStyle = active
        ? isMoon || isOlympus
          ? '#e0f2fe'
          : isStudio || isCourt || isYacht || isCasino
            ? '#fef3c7'
            : '#1e293b'
        : '#475569';
      ctx.font = signFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, textCx, -7.5, maxTextW);
      ctx.restore();
    };

    for (let laneIdx = 0; laneIdx < stage.entryMarkers.length; laneIdx++) {
      const marker = stage.entryMarkers[laneIdx];
      const badge = stage.entryBadges[laneIdx];
      const gateY = stage.sampledPaths[laneIdx]?.points[0]?.y ?? badge.y;
      const unlocked = marker.unlockWave <= 1 || engine.waveIndex >= marker.unlockWave;
      const vipOnLane = engine.vips.some((v) => !v.fleeing && v.lane === laneIdx);

      drawGateMarkers(gateY, unlocked, vipOnLane, laneIdx);

      const label = unlocked
        ? translate(engine.lang, `stage.${stage.id}.entry${laneIdx}`)
        : translate(engine.lang, 'stage.unlockWave', { n: marker.unlockWave });
      drawSign(marker.x, marker.y, label, unlocked, laneIdx);

      // Bouncing golden "VIP" preview glow banner when a VIP is on this lane
      if (vipOnLane) {
        if (stage.id === 'meadow') {
          this.drawVipLanePreviewGlow(engine, laneIdx === 0 ? 108 : 168, laneIdx === 0 ? 264 : 438);
        } else {
          const vx = Math.min(LOGICAL_W - 76, badge.x + 56);
          const vy = Math.max(
            92,
            Math.min(LOGICAL_H - 104, badge.y + (laneIdx === 0 ? 54 : 48))
          );
          this.drawVipLanePreviewGlow(engine, vx, vy);
        }
      }
    }
  }

  private drawVipLanePreviewGlow(engine: GameEngine, x: number, y: number): void {
    const ctx = this.ctx;
    const bob = Math.sin(engine.time * 6.2) * 4.5;
    const pulse = 0.5 + 0.5 * Math.sin(engine.time * 7.5);

    ctx.save();
    ctx.translate(x, y + bob);

    // Warm radiant golden preview glow behind pill
    const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, 44);
    halo.addColorStop(0, `rgba(254, 240, 138, ${0.52 + pulse * 0.25})`);
    halo.addColorStop(0.55, `rgba(250, 204, 21, ${0.22 + pulse * 0.14})`);
    halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();

    // Rich golden plaque (auto-sized for all 18 languages)
    const vipText = translate(engine.lang, 'canvas.vip');
    const vipFont = '900 12px system-ui, -apple-system, sans-serif';
    const vipIconSize = 13.5;
    const vipGap = 5;
    ctx.font = vipFont;
    const plaqueW = Math.max(
      76,
      Math.min(132, Math.ceil(ctx.measureText(vipText).width + vipIconSize + vipGap) + 28)
    );
    const halfW = plaqueW / 2;

    const grad = ctx.createLinearGradient(0, -13, 0, 13);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.5, '#f59e0b');
    grad.addColorStop(1, '#b45309');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-halfW, -13, plaqueW, 26, 13);
    ctx.fill();
    ctx.stroke();

    // Inner bright gold rim
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-halfW + 2.5, -10.5, plaqueW - 5, 21, 10.5);
    ctx.stroke();

    this.drawCenteredIconLabel('briefcase', vipText, 0, 0, {
      iconSize: vipIconSize,
      iconColor: '#451a03',
      textColor: '#451a03',
      font: vipFont,
      gap: vipGap,
      strokeWidth: 2.3,
      maxTextWidth: plaqueW - vipIconSize - vipGap - 18,
    });

    // Orbiting mini sparkle glints
    this.drawFourPointStar(-halfW + 2, -10 + Math.sin(engine.time * 8) * 2, 5.5, '#ffffff');
    this.drawFourPointStar(halfW - 2, 8 + Math.cos(engine.time * 8) * 2, 4.5, '#fef08a');
    ctx.restore();
  }

  private drawGroundEffects(engine: GameEngine): void {
    const ctx = this.ctx;

    // Permanent ARCHIVED scorch craters from 4 AM Delete (with impact crack lines!)
    for (const c of engine.scorchCraters) {
      ctx.save();
      ctx.translate(c.x, c.y);

      const g = ctx.createRadialGradient(0, 0, 6, 0, 0, c.radius * 1.1);
      g.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
      g.addColorStop(0.55, 'rgba(91, 20, 20, 0.72)');
      g.addColorStop(0.85, 'rgba(127, 29, 29, 0.35)');
      g.addColorStop(1, 'rgba(127, 29, 29, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, c.radius * 1.08, c.radius * 0.66, 0, 0, Math.PI * 2);
      ctx.fill();

      // Deterministic charred ground fissures radiating from crater center
      this.drawGroundCrackLines(c.id * 17, c.radius * 1.02, 0.55, 0.62);

      // Subtle glowing ember core
      const emberPulse = 0.45 + 0.35 * Math.sin(engine.time * 3.5 + c.id);
      ctx.strokeStyle = `rgba(248, 113, 113, ${emberPulse * 0.6})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, c.radius * 0.58, c.radius * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();

      const archivedLabel = translate(engine.lang, 'canvas.archived');
      this.drawCenteredIconLabel('flame', archivedLabel, 0, 1.5, {
        iconSize: 11,
        iconColor: '#fb923c',
        textColor: 'rgba(254, 202, 202, 0.92)',
        font: 'bold 10px system-ui, -apple-system, sans-serif',
        gap: 3.5,
        strokeWidth: 2.2,
        textStrokeColor: '#0f172a',
        textStrokeWidth: 2.5,
        textOffsetY: 0.5,
        maxTextWidth: c.radius * 1.6,
      });
      ctx.restore();
    }

    // Purple Leaked Telemetry puddles (bubbling toxic data slick!)
    for (const p of engine.leakPuddles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      const pulse = 1 + Math.sin(p.pulse) * 0.08;

      // Outer magenta warning shimmer
      ctx.strokeStyle = `rgba(232, 121, 249, ${0.35 + 0.25 * Math.sin(p.pulse * 1.5)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.radius * (pulse + 0.14), p.radius * 0.58 * (pulse + 0.14), 0, 0, Math.PI * 2);
      ctx.stroke();

      // Glossy dark-purple puddle body
      const pg = ctx.createRadialGradient(-4, -3, 3, 0, 0, p.radius);
      pg.addColorStop(0, 'rgba(217, 70, 239, 0.68)');
      pg.addColorStop(0.65, 'rgba(126, 34, 206, 0.62)');
      pg.addColorStop(1, 'rgba(59, 7, 100, 0.48)');
      ctx.fillStyle = pg;
      ctx.strokeStyle = 'rgba(240, 171, 252, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.radius * pulse, p.radius * 0.55 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Animated rising purple bubbles
      for (let b = 0; b < 3; b++) {
        const bf = (engine.time * 1.3 + b * 0.37 + p.id) % 1;
        const bx = Math.cos(b * 2.1 + p.id) * p.radius * 0.48;
        const by = Math.sin(b * 2.1 + p.id) * p.radius * 0.22 - bf * 12;
        ctx.fillStyle = `rgba(245, 208, 254, ${(1 - bf) * 0.85})`;
        ctx.beginPath();
        ctx.arc(bx, by, 2.2 + (1 - bf) * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      const ipLogLabel = translate(engine.lang, 'canvas.ipLog');
      ctx.fillStyle = '#fae8ff';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 2.4;
      ctx.font = 'bold 9.5px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      const maxLogW = p.radius * 1.85;
      ctx.strokeText(ipLogLabel, 0, 3, maxLogW);
      ctx.fillText(ipLogLabel, 0, 3, maxLogW);
      ctx.restore();
    }

    // Bulging Fake Delete Rugs (2.4 GB -> 41.6 GB with animated dust puffs & stress cracks!)
    for (const rug of engine.fakeRugs) {
      const frac = Math.min(1, rug.elapsed / rug.duration);
      const quakeAmp = frac > 0.8 ? 6.5 : frac > 0.55 ? 2.2 : 0;
      const shakeX = quakeAmp > 0 ? Math.sin(engine.time * 48 + rug.id) * quakeAmp : 0;
      const shakeY = quakeAmp > 0 ? Math.cos(engine.time * 42 + rug.id) * (quakeAmp * 0.45) : 0;
      const bulge = 1 + frac * 0.44;
      const rx = rug.radius * (0.95 + frac * 0.22);
      const ry = rug.radius * (0.52 + frac * 0.3);
      const domeY = -frac * 25;

      ctx.save();
      ctx.translate(rug.x + shakeX, rug.y + shakeY);

      // Animated dust puffs escaping under straining rug edges
      const dustCount = frac > 0.7 ? 7 : 4;
      for (let d = 0; d < dustCount; d++) {
        const df = (engine.time * (0.9 + frac * 1.8) + d / dustCount + rug.id * 0.3) % 1;
        const ang = d * ((Math.PI * 2) / dustCount) + rug.id;
        const dx = Math.cos(ang) * (rx * (0.88 + df * 0.42));
        const dy = 6 + Math.sin(ang) * (ry * 0.65) - df * (8 + frac * 14);
        const dr = 3.5 + df * (5 + frac * 5);
        ctx.fillStyle =
          frac > 0.78
            ? `rgba(254, 202, 202, ${(1 - df) * 0.55})`
            : `rgba(232, 213, 179, ${(1 - df) * 0.48})`;
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Deep ground shadow under bulging carpet
      ctx.fillStyle = 'rgba(15, 23, 42, 0.44)';
      ctx.beginPath();
      ctx.ellipse(0, 11, rx * 1.08, ry * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();

      // Golden woven fringe tassels sticking out of carpet rim
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      for (let f = 0; f < 10; f++) {
        const a = (f / 10) * Math.PI * 2;
        const x1 = Math.cos(a) * (rx - 2);
        const y1 = domeY * 0.38 + Math.sin(a) * (ry - 1);
        const x2 = Math.cos(a) * (rx + 6);
        const y2 = domeY * 0.38 + Math.sin(a) * (ry + 4);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Ornate Persian carpet body physically doming upward
      const grad = ctx.createRadialGradient(-8, domeY - 8, 5, 0, 0, rug.radius * bulge);
      grad.addColorStop(0, frac > 0.8 ? '#f87171' : frac > 0.5 ? '#ea580c' : '#d97706');
      grad.addColorStop(0.58, '#991b1b');
      grad.addColorStop(1, '#450a0a');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, domeY * 0.4, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner gold woven diamond border
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, domeY * 0.4, rx * 0.7, ry * 0.65, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Squirming trapped-enemy bump shadows when enemies are swept under
      if (rug.trapped.length > 0) {
        const lumps = Math.min(3, rug.trapped.length);
        ctx.fillStyle = 'rgba(255, 237, 213, 0.16)';
        for (let l = 0; l < lumps; l++) {
          const lx = Math.sin(engine.time * (3.2 + l) + l * 2.1) * rx * 0.35;
          const ly = domeY * 0.42 + Math.cos(engine.time * (2.8 + l) + l * 1.7) * ry * 0.25;
          ctx.beginPath();
          ctx.ellipse(lx, ly, 10 + frac * 4, 6 + frac * 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Progressive animated stress cracks tearing across the carpet dome!
      if (frac > 0.22) {
        const crackIntensity = Math.min(1, (frac - 0.22) / 0.78);
        const crackCount = frac > 0.72 ? 6 : frac > 0.48 ? 4 : 3;
        const glowPulse = 0.65 + 0.35 * Math.sin(engine.time * 12);

        for (let k = 0; k < crackCount; k++) {
          const baseAng = (k / crackCount) * Math.PI * 2 + 0.4;
          const cLen = (0.35 + crackIntensity * 0.55) * Math.min(rx, ry * 1.55);
          const x0 = Math.cos(baseAng) * 5;
          const y0 = domeY * 0.4 + Math.sin(baseAng) * 3;
          const xm = Math.cos(baseAng + 0.18) * (cLen * 0.54);
          const ym = domeY * 0.4 + Math.sin(baseAng + 0.18) * (cLen * 0.36);
          const xe = Math.cos(baseAng - 0.12) * cLen;
          const ye = domeY * 0.4 + Math.sin(baseAng - 0.12) * (cLen * 0.62);

          // Dark tear line
          ctx.strokeStyle = '#1c0a0a';
          ctx.lineWidth = 2.4 + crackIntensity * 1.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(xm, ym);
          ctx.lineTo(xe, ye);
          ctx.stroke();

          // Glowing orange-gold seam bursting through the fabric
          ctx.strokeStyle =
            frac > 0.75
              ? `rgba(254, 240, 138, ${0.85 * glowPulse})`
              : `rgba(251, 146, 60, ${0.65 * crackIntensity})`;
          ctx.lineWidth = 1.1 + crackIntensity * 0.8;
          ctx.stroke();
        }
      }

      // Note: Live GB & countdown pressure pill is rendered in drawTopWorldOverlays()
      // AFTER towers & units so tower badges never obscure the rug timer!
      ctx.restore();
    }
  }

  private drawGroundCrackLines(seedBase: number, maxRadius: number, yScale: number, glowAlpha: number): void {
    const ctx = this.ctx;
    const branches = 7;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < branches; i++) {
      const ang = (i / branches) * Math.PI * 2 + (hash01(seedBase + i) - 0.5) * 0.42;
      const len = maxRadius * (0.62 + hash01(seedBase + i + 31) * 0.38);
      const p1x = Math.cos(ang) * (len * 0.35);
      const p1y = Math.sin(ang) * (len * 0.35) * yScale;
      const p2x = Math.cos(ang + 0.16) * (len * 0.68);
      const p2y = Math.sin(ang + 0.16) * (len * 0.68) * yScale;
      const p3x = Math.cos(ang - 0.08) * len;
      const p3y = Math.sin(ang - 0.08) * len * yScale;

      ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(p1x, p1y);
      ctx.lineTo(p2x, p2y);
      ctx.lineTo(p3x, p3y);
      ctx.stroke();

      if (glowAlpha > 0.04) {
        ctx.strokeStyle = `rgba(248, 113, 113, ${glowAlpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Secondary fork crack
      const forkAng = ang + (i % 2 === 0 ? 0.45 : -0.45);
      const fx = p2x + Math.cos(forkAng) * (len * 0.28);
      const fy = p2y + Math.sin(forkAng) * (len * 0.28) * yScale;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(p2x, p2y);
      ctx.lineTo(fx, fy);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawVipRedCarpet(engine: GameEngine, stage: StageConfig): void {
    const timer = engine.redCarpetTimer;
    if (typeof timer !== 'number' || timer <= 0) return;

    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const totalDur = 3.8;
    const elapsed = Math.max(0, totalDur - timer);
    const rollProgress = Math.min(1, elapsed / 0.42);
    const unroll = 1 - Math.pow(1 - rollProgress, 3);
    const fadeAlpha = timer < 0.5 ? Math.max(0, timer / 0.5) : 1;

    const maxLen = 138;
    const len = Math.max(14, maxLen * unroll);
    const rightX = stage.castlePos.x - 16;
    const leftX = rightX - len;
    const cy = stage.castlePos.y + 6;
    const halfH = 18;

    ctx.save();
    ctx.globalAlpha = fadeAlpha;

    // Ground contact shadow beneath the velvet carpet
    ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
    ctx.beginPath();
    ctx.roundRect(leftX - 2, cy - halfH + 3, len + 4, halfH * 2 + 2, 4);
    ctx.fill();

    // Rich crimson velvet carpet body
    const velvet = ctx.createLinearGradient(leftX, cy - halfH, leftX, cy + halfH);
    velvet.addColorStop(0, '#7f1d1d');
    velvet.addColorStop(0.18, '#dc2626');
    velvet.addColorStop(0.5, '#ef4444');
    velvet.addColorStop(0.82, '#b91c1c');
    velvet.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = velvet;
    ctx.beginPath();
    ctx.roundRect(leftX, cy - halfH, len, halfH * 2, 3);
    ctx.fill();

    // Subtle moving velvet luster sweep
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(leftX, cy - halfH, len, halfH * 2, 3);
    ctx.clip();
    const sheenX = leftX + ((t * 78) % (len + 48)) - 24;
    const sheen = ctx.createLinearGradient(sheenX - 22, cy, sheenX + 22, cy);
    sheen.addColorStop(0, 'rgba(254, 240, 138, 0)');
    sheen.addColorStop(0.5, 'rgba(254, 240, 138, 0.16)');
    sheen.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(sheenX - 24, cy - halfH, 48, halfH * 2);

    // Subtle woven gold diamond motif down the center runner
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.24)';
    ctx.lineWidth = 1.2;
    for (let rx = rightX - 18; rx > leftX + 12; rx -= 24) {
      ctx.beginPath();
      ctx.moveTo(rx, cy - 6);
      ctx.lineTo(rx + 8, cy);
      ctx.lineTo(rx, cy + 6);
      ctx.lineTo(rx - 8, cy);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();

    // Double gleaming gold trim rails along top and bottom borders
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(leftX + 1, cy - halfH + 2.5);
    ctx.lineTo(rightX - 1, cy - halfH + 2.5);
    ctx.moveTo(leftX + 1, cy + halfH - 2.5);
    ctx.lineTo(rightX - 1, cy + halfH - 2.5);
    ctx.stroke();

    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftX + 1, cy - halfH + 5.5);
    ctx.lineTo(rightX - 1, cy - halfH + 5.5);
    ctx.moveTo(leftX + 1, cy + halfH - 5.5);
    ctx.lineTo(rightX - 1, cy + halfH - 5.5);
    ctx.stroke();

    if (unroll < 0.96) {
      // Rolling velvet cylinder spool as carpet unfurls leftward
      const spoolR = 4.5 + (1 - unroll) * 5;
      const spoolGrad = ctx.createLinearGradient(leftX - spoolR, cy, leftX + spoolR, cy);
      spoolGrad.addColorStop(0, '#7f1d1d');
      spoolGrad.addColorStop(0.5, '#ef4444');
      spoolGrad.addColorStop(1, '#991b1b');
      ctx.fillStyle = spoolGrad;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(leftX - spoolR, cy - halfH - 1, spoolR * 2, halfH * 2 + 2, spoolR);
      ctx.fill();
      ctx.stroke();
    } else {
      // Golden woven fringe tassels along the unrolled left entrance edge
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      for (let fy = cy - halfH + 3; fy <= cy + halfH - 3; fy += 4.5) {
        ctx.beginPath();
        ctx.moveTo(leftX, fy);
        ctx.lineTo(leftX - 6.5, fy + Math.sin(t * 6 + fy) * 0.8);
        ctx.stroke();
      }
    }

    // Subtle twinkling golden sparkles floating along the red carpet
    for (let i = 0; i < 6; i++) {
      const phase = (t * 1.45 + i * 0.37) % 1;
      const sx = leftX + 12 + ((i * 23 + Math.floor(t * 2 + i) * 7) % Math.max(20, Math.floor(len - 20)));
      const sy = cy + (i % 2 === 0 ? -halfH + 1 : halfH - 1) - phase * 10;
      const twinkle = Math.sin(phase * Math.PI);
      if (twinkle > 0.1) {
        ctx.save();
        ctx.globalAlpha = fadeAlpha * twinkle * 0.95;
        this.drawFourPointStar(sx, sy, 3.4 + twinkle * 2.4, '#fef08a');
        ctx.restore();
      }
    }

    ctx.restore();
  }

  private drawStageGadgetGround(engine: GameEngine): void {
    const g = engine.stageGadget;
    if (!g || g.activeTimer <= 0) return;

    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const activeFrac = Math.max(0, Math.min(1, g.activeTimer / Math.max(0.1, g.maxActive)));
    const fade = Math.min(1, g.activeTimer * 2.5);

    ctx.save();
    ctx.translate(g.x, g.y);

    if (g.kind === 'roadblock') {
      // Dramatic PR Roadblock slow-field zone spanning exact g.radius across the crossroads!
      const pulse = 0.84 + 0.16 * Math.sin(t * 8.5);
      const zoneGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, g.radius);
      zoneGrad.addColorStop(0, `rgba(250, 204, 21, ${0.22 * fade})`);
      zoneGrad.addColorStop(0.65, `rgba(245, 158, 11, ${0.15 * fade})`);
      zoneGrad.addColorStop(0.92, `rgba(217, 119, 6, ${0.24 * fade * pulse})`);
      zoneGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = zoneGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Rotating black-and-yellow caution perimeter rings
      ctx.strokeStyle = `rgba(15, 23, 42, ${0.78 * fade})`;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(250, 204, 21, ${0.95 * fade})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([14, 12]);
      ctx.lineDashOffset = -t * 42;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner pulsing hazard slow-wave ripple
      const ripple = (t * 0.9) % 1;
      ctx.strokeStyle = `rgba(254, 240, 138, ${(1 - ripple) * 0.52 * fade})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 22 + ripple * (g.radius - 22), 0, Math.PI * 2);
      ctx.stroke();

      // Subtle painted caution chevron strips on the crossing tarmac
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.42 * fade * pulse})`;
      ctx.lineWidth = 2.4;
      for (const side of [-1, 1]) {
        const cx = side * 44;
        const cy = 44;
        ctx.beginPath();
        ctx.moveTo(cx - side * 8, cy - 8);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx - side * 8, cy + 8);
        ctx.stroke();
      }
    } else if (g.kind === 'spotlight') {
      // Day 4 Ring-Light Spotlight: blazing golden-white illuminated stage pool & sweeping cones across g.radius (220px)!
      const shimmer = 0.86 + 0.14 * Math.sin(t * 7.2);
      const spotGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, g.radius);
      spotGrad.addColorStop(0, `rgba(255, 253, 232, ${0.34 * fade * shimmer})`);
      spotGrad.addColorStop(0.42, `rgba(254, 240, 138, ${0.21 * fade})`);
      spotGrad.addColorStop(0.78, `rgba(250, 204, 21, ${0.13 * fade})`);
      spotGrad.addColorStop(0.94, `rgba(251, 191, 36, ${0.22 * fade * shimmer})`);
      spotGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Dual sweeping golden-white studio spotlight wedges rotating across the floor zone
      const sweepA = t * 1.15;
      for (let w = 0; w < 2; w++) {
        const a0 = sweepA + w * Math.PI;
        const wedgeGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, g.radius);
        wedgeGrad.addColorStop(0, `rgba(255, 255, 245, ${0.24 * fade})`);
        wedgeGrad.addColorStop(0.7, `rgba(254, 240, 138, ${0.14 * fade})`);
        wedgeGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = wedgeGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, g.radius, a0 - 0.42, a0 + 0.42);
        ctx.closePath();
        ctx.fill();
      }

      // Outer golden-white ring-light aperture perimeter + live duration arc
      ctx.strokeStyle = `rgba(254, 249, 195, ${0.88 * fade})`;
      ctx.lineWidth = 3.0;
      ctx.setLineDash([18, 10]);
      ctx.lineDashOffset = -t * 48;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = `rgba(250, 204, 21, ${0.78 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.84, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // Sparkling ground lens-flare bokeh rings & warm studio shimmer motes
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + t * (0.36 + (i % 3) * 0.1);
        const dist = (0.28 + hash01(i * 23.7 + 4.1) * 0.64) * g.radius;
        const px = Math.cos(ang) * dist;
        const py = Math.sin(ang) * dist;
        const tw = 0.45 + 0.55 * Math.sin(t * 5.8 + i * 1.7);
        if (i % 3 === 0) {
          ctx.strokeStyle = `rgba(255, 251, 235, ${0.42 * tw * fade})`;
          ctx.fillStyle = `rgba(254, 240, 138, ${0.12 * tw * fade})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(px, py, 7 + (i % 4) * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          this.drawFourPointStar(px, py, 4.2 * tw + 1.2, `rgba(255, 253, 230, ${0.85 * fade})`);
        }
      }
    } else if (g.kind === 'filibuster') {
      // Day 5 Legal Filibuster: parchment-gold injunction zone + red "PENDING REVIEW" wax-seal ring + swirling fine-print pages!
      const pulse = 0.86 + 0.14 * Math.sin(t * 6.4);
      const legalGrad = ctx.createRadialGradient(0, 0, 16, 0, 0, g.radius);
      legalGrad.addColorStop(0, `rgba(254, 243, 199, ${0.30 * fade})`);
      legalGrad.addColorStop(0.55, `rgba(245, 158, 11, ${0.15 * fade})`);
      legalGrad.addColorStop(0.88, `rgba(220, 38, 38, ${0.22 * fade * pulse})`);
      legalGrad.addColorStop(1, 'rgba(185, 28, 28, 0)');
      ctx.fillStyle = legalGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Crimson "PENDING REVIEW" wax-seal perimeter ring
      ctx.strokeStyle = `rgba(127, 29, 29, ${0.72 * fade})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(220, 38, 38, ${0.92 * fade})`;
      ctx.lineWidth = 2.6;
      ctx.setLineDash([16, 10]);
      ctx.lineDashOffset = t * 34;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner burnished-gold active injunction duration arc
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.82 * fade})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius - 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // 6 scalloped crimson wax-seal stamps orbiting the perimeter ring
      for (let s = 0; s < 6; s++) {
        const a = (s / 6) * Math.PI * 2 + t * 0.45;
        const sx = Math.cos(a) * g.radius;
        const sy = Math.sin(a) * g.radius;
        ctx.fillStyle = `rgba(185, 28, 28, ${0.95 * fade})`;
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.88 * fade})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = `rgba(254, 226, 226, ${0.85 * fade})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // 16 swirling 10,000-page legal fine-print sheets orbiting across the filibuster zone
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + t * (0.85 + (i % 3) * 0.22);
        const dist = (0.26 + hash01(i * 31.1 + 2.7) * 0.68) * g.radius;
        const px = Math.cos(ang) * dist;
        const py = Math.sin(ang) * dist;
        ctx.save();
        ctx.globalAlpha = fade * (0.68 + 0.28 * Math.sin(t * 5 + i));
        ctx.translate(px, py);
        ctx.rotate(ang + t * 2.4 + i);
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1;
        ctx.fillRect(-5.2, -6.8, 10.4, 13.6);
        ctx.strokeRect(-5.2, -6.8, 10.4, 13.6);
        // Tiny red legal header + dense fine-print lines
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-3.6, -5.0, 5.2, 1.4);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-3.6, -2.2, 7.2, 1.0);
        ctx.fillRect(-3.6, 0.2, 6.4, 1.0);
        ctx.fillRect(-3.6, 2.6, 6.8, 1.0);
        ctx.restore();
      }
    } else if ((g.kind as string) === 'champagne') {
      // Day 6 Champagne Cannon: sparkling foaming golden-white Champagne Splash Ring & drifting fizz bubbles covering g.radius!
      const fizzPulse = 0.85 + 0.15 * Math.sin(t * 7.8);
      const foamGrad = ctx.createRadialGradient(0, 0, 18, 0, 0, g.radius);
      foamGrad.addColorStop(0, `rgba(255, 253, 240, ${0.34 * fade * fizzPulse})`);
      foamGrad.addColorStop(0.5, `rgba(254, 240, 138, ${0.21 * fade})`);
      foamGrad.addColorStop(0.84, `rgba(250, 204, 21, ${0.18 * fade})`);
      foamGrad.addColorStop(0.95, `rgba(255, 255, 255, ${0.32 * fade * fizzPulse})`);
      foamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = foamGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Frothy scalloped champagne-white foam ring along outer splash perimeter
      for (let f = 0; f < 24; f++) {
        const a = (f / 24) * Math.PI * 2 + t * 0.28;
        const wob = Math.sin(t * 4.5 + f * 1.7) * 3.2;
        const fx = Math.cos(a) * (g.radius - 3 + wob);
        const fy = Math.sin(a) * (g.radius - 3 + wob);
        const fr = 6.5 + (f % 3) * 2.6;
        ctx.fillStyle =
          f % 2 === 0
            ? `rgba(255, 253, 242, ${0.52 * fade})`
            : `rgba(254, 240, 138, ${0.42 * fade})`;
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rotating sparkling golden-white splash perimeter dashes
      ctx.strokeStyle = `rgba(255, 251, 235, ${0.92 * fade})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.lineDashOffset = -t * 44;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner champagne active duration progress arc
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.84 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.86, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // 20 drifting effervescent golden-white champagne fizz bubbles & sparkles inside g.radius
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2 + t * (0.42 + (i % 4) * 0.11);
        const dist = (0.2 + ((hash01(i * 29.7 + 1.3) + t * 0.14) % 0.76)) * g.radius;
        const bx = Math.cos(ang) * dist;
        const by = Math.sin(ang) * dist - Math.sin(t * 3.6 + i) * 4;
        const br = 2.6 + (i % 4) * 1.45;
        const tw = 0.55 + 0.45 * Math.sin(t * 6.2 + i * 1.9);

        ctx.fillStyle = `rgba(255, 253, 240, ${0.38 * tw * fade})`;
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.82 * tw * fade})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tiny crisp white specular bubble glint
        ctx.fillStyle = `rgba(255, 255, 255, ${0.88 * fade})`;
        ctx.beginPath();
        ctx.arc(bx - br * 0.3, by - br * 0.3, Math.max(0.9, br * 0.28), 0, Math.PI * 2);
        ctx.fill();

        if (i % 4 === 0) {
          this.drawFourPointStar(
            bx + 5,
            by - 4,
            3.8 * tw + 1,
            `rgba(255, 253, 230, ${0.9 * fade})`
          );
        }
      }
    } else if ((g.kind as string) === 'thruster') {
      // Day 7 Rocket Thruster Test: roaring incandescent blue-white core + concentric orange-amber rocket plasma shockwaves & fiery spark trails covering g.radius!
      const roarPulse = 0.84 + 0.16 * Math.sin(t * 16);
      const plasmaGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, g.radius);
      plasmaGrad.addColorStop(0, `rgba(255, 255, 255, ${0.72 * fade * roarPulse})`);
      plasmaGrad.addColorStop(0.16, `rgba(186, 230, 253, ${0.56 * fade * roarPulse})`);
      plasmaGrad.addColorStop(0.32, `rgba(56, 189, 248, ${0.34 * fade})`);
      plasmaGrad.addColorStop(0.56, `rgba(251, 146, 60, ${0.28 * fade})`);
      plasmaGrad.addColorStop(0.84, `rgba(234, 88, 12, ${0.24 * fade * roarPulse})`);
      plasmaGrad.addColorStop(0.96, `rgba(254, 240, 138, ${0.32 * fade})`);
      plasmaGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
      ctx.fillStyle = plasmaGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // 3 rapid concentric expanding orange-amber & blue-white rocket plasma shockwaves!
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const wp = (t * 1.45 + wIdx * 0.333) % 1;
        const wr = 24 + wp * (g.radius - 24);
        const wFade = (1 - wp) * fade;
        ctx.strokeStyle =
          wIdx === 0
            ? `rgba(186, 230, 253, ${0.88 * wFade})`
            : `rgba(251, 146, 60, ${0.92 * wFade})`;
        ctx.lineWidth = (4.2 - wp * 2.4) * (wIdx === 0 ? 1.1 : 1);
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Roaring incandescent blue-white afterburner core ring
      ctx.strokeStyle = `rgba(224, 242, 254, ${0.94 * fade * roarPulse})`;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, 44 + Math.sin(t * 20) * 3, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating molten-amber outer blast perimeter + active countdown ring
      ctx.strokeStyle = `rgba(251, 146, 60, ${0.94 * fade})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([16, 10]);
      ctx.lineDashOffset = -t * 62;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = `rgba(254, 240, 138, ${0.86 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.88, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // 16 fiery radial rocket exhaust spark trails & incandescent embers streaking across g.radius!
      ctx.lineCap = 'round';
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + Math.sin(t * 5 + i) * 0.08;
        const p = (t * (1.35 + (i % 3) * 0.25) + hash01(i * 19.7 + 2.3)) % 1;
        const rStart = 28 + p * (g.radius - 58);
        const rEnd = Math.min(g.radius - 4, rStart + 26 + (i % 3) * 11);
        const sAlpha = Math.sin(p * Math.PI) * fade;

        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(186, 230, 253, ${0.86 * sAlpha})`
            : i % 2 === 0
              ? `rgba(254, 240, 138, ${0.92 * sAlpha})`
              : `rgba(249, 115, 22, ${0.9 * sAlpha})`;
        ctx.lineWidth = 2.8 - p * 1.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * rStart, Math.sin(ang) * rStart);
        ctx.lineTo(Math.cos(ang) * rEnd, Math.sin(ang) * rEnd);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 251, 235, ${0.95 * sAlpha})`;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * rEnd, Math.sin(ang) * rEnd, 2.2 + (1 - p) * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if ((g.kind as string) === 'killswitch') {
      // Day 8 Emergency Kill-Switch: electric cyan-magenta VR Matrix Glitch Grid & stuttering rewind wave rings covering g.radius!
      const glitchTick = Math.floor(t * 18);
      const jitter = (hash01(glitchTick * 13.7) - 0.5) * 4.5;
      const matrixGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, g.radius);
      matrixGrad.addColorStop(0, `rgba(239, 68, 68, ${0.34 * fade})`);
      matrixGrad.addColorStop(0.28, `rgba(232, 121, 249, ${0.26 * fade})`);
      matrixGrad.addColorStop(0.68, `rgba(34, 211, 238, ${0.20 * fade})`);
      matrixGrad.addColorStop(0.92, `rgba(232, 121, 249, ${0.28 * fade})`);
      matrixGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = matrixGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Clipped VR Matrix Glitch Grid + periodic RGB horizontal scan-bar flickers
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, g.radius - 2, 0, Math.PI * 2);
      ctx.clip();

      const gridStep = 28;
      ctx.lineWidth = 1.1;
      for (let gx = -g.radius; gx <= g.radius; gx += gridStep) {
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.24 * fade})`;
        ctx.beginPath();
        ctx.moveTo(gx + jitter * 0.4, -g.radius);
        ctx.lineTo(gx + jitter * 0.4, g.radius);
        ctx.stroke();
      }
      for (let gy = -g.radius; gy <= g.radius; gy += gridStep) {
        ctx.strokeStyle = `rgba(232, 121, 249, ${0.24 * fade})`;
        ctx.beginPath();
        ctx.moveTo(-g.radius, gy);
        ctx.lineTo(g.radius, gy);
        ctx.stroke();
      }

      // Quantized electric cyan & magenta horizontal matrix glitch bars
      for (let b = 0; b < 8; b++) {
        const by = (hash01(glitchTick * 7.3 + b * 19.1) - 0.5) * g.radius * 1.65;
        const bx = (hash01(glitchTick * 11.9 + b * 31.3) - 0.5) * g.radius * 1.25;
        const bw = 42 + hash01(glitchTick * 5.1 + b * 13.7) * 90;
        const bh = 2.5 + (b % 3) * 1.6;
        ctx.fillStyle =
          b % 3 === 0
            ? `rgba(248, 113, 113, ${0.52 * fade})`
            : b % 2 === 0
              ? `rgba(34, 211, 238, ${0.56 * fade})`
              : `rgba(232, 121, 249, ${0.56 * fade})`;
        ctx.fillRect(bx - bw / 2, by - bh / 2, bw, bh);
      }
      ctx.restore();

      // 3 stuttering INWARD-contracting rewind wave rings (time-rewind visual!)
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const rawP = (t * 1.35 + wIdx * 0.333) % 1;
        // Slight stutter quantization for VHS rewind feel
        const quantP = Math.floor(rawP * 14) / 14;
        const wr = g.radius * (1 - quantP * 0.84);
        const wFade = Math.sin(rawP * Math.PI) * fade;
        ctx.strokeStyle =
          wIdx === 0
            ? `rgba(103, 232, 249, ${0.92 * wFade})`
            : wIdx === 1
              ? `rgba(240, 171, 252, ${0.90 * wFade})`
              : `rgba(248, 113, 113, ${0.84 * wFade})`;
        ctx.lineWidth = 3.2 - quantP * 1.4;
        ctx.setLineDash([16, 10]);
        ctx.lineDashOffset = t * 65 * (wIdx % 2 === 0 ? 1 : -1);
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Glowing outer glitch boundary + active countdown arc
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.92 * fade})`;
      ctx.lineWidth = 3.0;
      ctx.setLineDash([18, 9]);
      ctx.lineDashOffset = t * 56;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = `rgba(240, 171, 252, ${0.88 * fade})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.89, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // 8 glowing rewind double-chevron '<<' icons orbiting inside the glitch field
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 - t * 1.15;
        const rd = g.radius * (0.48 + (i % 2) * 0.24);
        const cx = Math.cos(ang) * rd;
        const cy = Math.sin(ang) * rd;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = i % 2 === 0 ? `rgba(103, 232, 249, ${0.88 * fade})` : `rgba(240, 171, 252, ${0.88 * fade})`;
        ctx.lineWidth = 2.1;
        for (const ox of [-4.5, 2.5]) {
          ctx.beginPath();
          ctx.moveTo(ox + 3.5, -4.5);
          ctx.lineTo(ox - 2.5, 0);
          ctx.lineTo(ox + 3.5, 4.5);
          ctx.stroke();
        }
        ctx.restore();
      }
    } else if ((g.kind as string) === 'slot') {
      // Day 9 Jackpot Slot Machine: swirling golden casino confetti rings & pulsing spotlight beams across g.radius (230px)!
      const jackPulse = 0.84 + 0.16 * Math.sin(t * 9.0);
      const casGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, g.radius);
      casGrad.addColorStop(0, `rgba(255, 253, 232, ${0.42 * fade * jackPulse})`);
      casGrad.addColorStop(0.38, `rgba(250, 204, 21, ${0.24 * fade})`);
      casGrad.addColorStop(0.76, `rgba(220, 38, 38, ${0.15 * fade})`);
      casGrad.addColorStop(0.94, `rgba(253, 224, 71, ${0.28 * fade * jackPulse})`);
      casGrad.addColorStop(1, 'rgba(234, 179, 8, 0)');
      ctx.fillStyle = casGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // 4 pulsing rotating casino spotlight beams sweeping across the roulette floor!
      const sweepA = t * 1.35;
      for (let b = 0; b < 4; b++) {
        const a0 = sweepA + (b * Math.PI) / 2;
        const beamG = ctx.createRadialGradient(0, 0, 12, 0, 0, g.radius);
        beamG.addColorStop(
          0,
          b % 2 === 0 ? `rgba(255, 253, 224, ${0.28 * fade})` : `rgba(254, 215, 170, ${0.20 * fade})`
        );
        beamG.addColorStop(0.75, `rgba(250, 204, 21, ${0.12 * fade})`);
        beamG.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = beamG;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, g.radius, a0 - 0.24, a0 + 0.24);
        ctx.closePath();
        ctx.fill();
      }

      // Twin counter-swirling golden casino confetti rings
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * fade})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([14, 10]);
      ctx.lineDashOffset = -t * 54;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(248, 113, 113, ${0.86 * fade})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([10, 10]);
      ctx.lineDashOffset = t * 44;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner active jackpot duration arc
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.90 * fade})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.88, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // 20 swirling metallic gold, emerald & crimson casino confetti flakes & jackpot stars
      for (let i = 0; i < 20; i++) {
        const ang = (i / 20) * Math.PI * 2 + t * (0.9 + (i % 3) * 0.24);
        const rad = (0.24 + ((hash01(i * 31.7 + 1.9) + t * 0.16) % 0.72)) * g.radius;
        const cx = Math.cos(ang) * rad;
        const cy = Math.sin(ang) * rad;
        if (i % 4 === 0) {
          this.drawFivePointStar(cx, cy, 5.0 * fade + 1.2, '#fef08a', '#92400e');
        } else {
          ctx.save();
          ctx.globalAlpha = fade * (0.72 + 0.25 * Math.sin(t * 7 + i));
          ctx.translate(cx, cy);
          ctx.rotate(t * 4.2 + i * 1.3);
          ctx.fillStyle =
            i % 3 === 0 ? '#fde047' : i % 3 === 1 ? '#ef4444' : '#10b981';
          ctx.fillRect(-4.2, -2.3, 8.4, 4.6);
          ctx.restore();
        }
      }
    } else if ((g.kind as string) === 'zeus') {
      // Day 10 Zeus Cloud Strike: crackling golden-blue thundercloud shock rings around the Celestial Altar across g.radius (240px)!
      const stormPulse = 0.82 + 0.18 * Math.sin(t * 14);
      const stormGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, g.radius);
      stormGrad.addColorStop(0, `rgba(255, 255, 255, ${0.58 * fade * stormPulse})`);
      stormGrad.addColorStop(0.26, `rgba(254, 240, 138, ${0.34 * fade})`);
      stormGrad.addColorStop(0.62, `rgba(56, 189, 248, ${0.24 * fade})`);
      stormGrad.addColorStop(0.9, `rgba(29, 78, 216, ${0.26 * fade * stormPulse})`);
      stormGrad.addColorStop(1, 'rgba(30, 58, 138, 0)');
      ctx.fillStyle = stormGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // 3 expanding crackling golden-blue thundercloud shock rings!
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const wp = (t * 1.4 + wIdx * 0.333) % 1;
        const wr = 26 + wp * (g.radius - 26);
        const wFade = (1 - wp) * fade;
        ctx.strokeStyle =
          wIdx % 2 === 0
            ? `rgba(254, 240, 138, ${0.95 * wFade})`
            : `rgba(125, 211, 252, ${0.92 * wFade})`;
        ctx.lineWidth = 4.0 - wp * 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, wr, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Billowing backlit thundercloud puffs ringing the altar base
      for (let c = 0; c < 12; c++) {
        const ca = (c / 12) * Math.PI * 2 + t * 0.35;
        const cr = 54 + (c % 2) * 14;
        const cx = Math.cos(ca) * cr;
        const cy = Math.sin(ca) * cr;
        ctx.fillStyle =
          c % 2 === 0
            ? `rgba(224, 242, 254, ${0.32 * fade})`
            : `rgba(56, 189, 248, ${0.26 * fade})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 18 + (c % 3) * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer celestial storm boundary + active countdown arc
      ctx.strokeStyle = `rgba(125, 211, 252, ${0.92 * fade})`;
      ctx.lineWidth = 3.0;
      ctx.setLineDash([16, 10]);
      ctx.lineDashOffset = -t * 58;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = `rgba(254, 240, 138, ${0.90 * fade})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.89, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // 8 crackling radial golden-blue lightning arcs dancing from the altar core!
      const boltStep = Math.floor(t * 20);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + t * 0.65;
        const rEnd = g.radius * (0.62 + hash01(boltStep * 13.7 + i * 7.1) * 0.34);
        const nx = -Math.sin(ang);
        const ny = Math.cos(ang);
        const pts: Vec2[] = [];
        const segs = 5;
        for (let s = 0; s <= segs; s++) {
          const u = s / segs;
          const r = 24 + u * (rEnd - 24);
          const jitter =
            s > 0 && s < segs ? (hash01(boltStep * 17.3 + i * 29.1 + s * 11.7) - 0.5) * 22 : 0;
          pts.push({ x: Math.cos(ang) * r + nx * jitter, y: Math.sin(ang) * r + ny * jitter });
        }
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let s = 1; s < pts.length; s++) ctx.lineTo(pts[s].x, pts[s].y);
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(250, 204, 21, ${0.88 * fade})`
            : `rgba(56, 189, 248, ${0.88 * fade})`;
        ctx.lineWidth = 3.0;
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.92 * fade})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    } else {
      // Day 3 Server Reboot: crisp icy-blue coolant field shimmer across g.radius!
      const shimmer = 0.8 + 0.2 * Math.sin(t * 7.5);
      const frostGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, g.radius);
      frostGrad.addColorStop(0, `rgba(186, 230, 253, ${0.28 * fade * shimmer})`);
      frostGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.18 * fade})`);
      frostGrad.addColorStop(0.86, `rgba(34, 211, 238, ${0.24 * fade * shimmer})`);
      frostGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = frostGrad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Rotating frosty hexagonal/circuit boundary ring
      ctx.strokeStyle = `rgba(103, 232, 249, ${0.88 * fade})`;
      ctx.lineWidth = 2.8;
      ctx.setLineDash([16, 10]);
      ctx.lineDashOffset = t * 46;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner frost ring with live remaining coolant arc
      ctx.strokeStyle = `rgba(224, 242, 254, ${0.72 * fade})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius * 0.72, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * activeFrac);
      ctx.stroke();

      // Drifting icy coolant mist motes & crystal glints inside the field
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2 + t * (0.45 + (i % 3) * 0.14);
        const dist = (0.22 + hash01(i * 19.3) * 0.72) * g.radius;
        const px = Math.cos(ang) * dist;
        const py = Math.sin(ang) * dist;
        const tw = 0.45 + 0.55 * Math.sin(t * 6.5 + i * 1.9);
        ctx.fillStyle = `rgba(224, 242, 254, ${0.55 * tw * fade})`;
        ctx.beginPath();
        ctx.arc(px, py, 2.2 + (i % 3) * 1.1, 0, Math.PI * 2);
        ctx.fill();
        if (i % 3 === 0) {
          this.drawFourPointStar(px, py, 4.5 * tw, `rgba(186, 230, 253, ${0.88 * fade})`);
        }
      }
    }

    ctx.restore();
  }

  private drawFilibusterMountainProps(g: StageGadgetState, engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const fade = Math.min(1, g.activeTimer * 2.5);
    const popT = Math.min(1, (g.maxActive - g.activeTimer) / 0.22);
    const dropOffset = (1 - Math.pow(popT, 0.55)) * -34;

    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(g.x, g.y + dropOffset);

    // Wide contact shadow under towering legal paper mountain
    ctx.fillStyle = 'rgba(28, 20, 12, 0.44)';
    ctx.beginPath();
    ctx.ellipse(0, 16, 48, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Helper: draw one hefty stack of 10,000-page ivory legal reams + mahogany binder cover
    const drawPaperStack = (ox: number, oy: number, w: number, h: number, tilt: number, redCover: boolean) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(tilt);

      // Mahogany / crimson base binder board
      ctx.fillStyle = redCover ? '#7f1d1d' : '#5c2d0e';
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-w / 2 - 1.5, -h - 2, w + 3, h + 5, 2.5);
      ctx.fill();
      ctx.stroke();

      // Dense stacked ivory fine-print paper block
      ctx.fillStyle = '#fef9e7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h, w, h, 1.8);
      ctx.fill();
      ctx.stroke();

      // Horizontal ruled page-layer seams
      ctx.strokeStyle = 'rgba(146, 111, 60, 0.45)';
      ctx.lineWidth = 0.9;
      for (let py = -h + 4; py < -2; py += 4.2) {
        ctx.beginPath();
        ctx.moveTo(-w / 2 + 2, py);
        ctx.lineTo(w / 2 - 2, py);
        ctx.stroke();
      }

      // Red legal exhibit sticky-note tabs poking out the sides
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(w / 2 - 1, -h * 0.72, 4.5, 3.2);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-w / 2 - 3.5, -h * 0.42, 4.5, 3.2);

      // Top cover sheet angled perspective cap
      ctx.fillStyle = '#fffdf7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-w / 2 - 1, -h - 5, w + 2, 7.5, 2);
      ctx.fill();
      ctx.stroke();

      // Tiny crimson "FINE PRINT" title line on top sheet
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-w * 0.32, -h - 2.4, w * 0.64, 1.8);
      ctx.restore();
    };

    // 3 towering staggered stacks forming a comedic mountain of legal fine print (framed cleanly below top label pill)
    drawPaperStack(-28, 12, 24, 26, -0.09, false);
    drawPaperStack(28, 13, 24, 24, 0.08, true);
    drawPaperStack(0, 14, 28, 34, Math.sin(t * 5) * 0.025, true);

    // Prominent crimson scalloped wax-seal medallion stamped on front of main stack
    ctx.fillStyle = '#b91c1c';
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, -6, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawCanvasIcon(ctx, 'scale', 0, -6, 10, '#fef08a', 2.2);

    // Fluttering loose legal sheets peeling gently off the flanks of the paper mountain (clear of center label pill)
    for (let i = 0; i < 4; i++) {
      const ph = (t * 0.9 + i * 0.25) % 1;
      const side = i % 2 === 0 ? -1 : 1;
      const fx = side * (22 + ph * 20) + Math.sin(t * 3.4 + i * 1.9) * 5;
      const fy = -24 - ph * 20;
      ctx.save();
      ctx.globalAlpha = fade * Math.sin(ph * Math.PI);
      ctx.translate(fx, fy);
      ctx.rotate(Math.sin(t * 5 + i) * 0.65);
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 0.9;
      ctx.fillRect(-4.5, -5.8, 9, 11.6);
      ctx.strokeRect(-4.5, -5.8, 9, 11.6);
      ctx.restore();
    }

    ctx.restore();
  }

  private drawFilibusterActiveHudOverlay(
    g: StageGadgetState,
    engine: GameEngine,
    ui: RenderUIState
  ): void {
    const ctx = this.ctx;
    const isHover = Boolean(ui.hoveredGadget);
    const canAfford = engine.gold >= g.cost;
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Crisp Label Pill cleanly above the towering paper mountain (100% unoccluded)
    const shortLbl = translate(engine.lang, 'gadget.filibuster.short');
    const nameLbl = translate(engine.lang, 'gadget.filibuster.name');
    const labelText =
      shortLbl !== 'gadget.filibuster.short'
        ? shortLbl
        : nameLbl !== 'gadget.filibuster.name'
          ? nameLbl
          : 'FINE PRINT';
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(54, Math.min(126, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 24) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#451a03';
    ctx.strokeStyle = isHover ? '#ffffff' : '#eab308';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Bottom row flanking badges: Cooldown pill (left) + Price pill (right), clear of center wax seal!
    const badgeY = (r - 3) * scale;
    const badgeH = 16;
    const badgeFont = '900 10px monospace';
    ctx.font = badgeFont;

    if (g.cd > 0) {
      const cdText = `${Math.ceil(g.cd)}s`;
      const cdW = Math.max(34, Math.ceil(ctx.measureText(cdText).width) + 10);
      const cdX = -20 * scale;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2 + 1, badgeY - badgeH / 2 + 1.5, cdW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = '#1c1917';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2, badgeY - badgeH / 2, cdW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cdText, cdX, badgeY + 0.5);
    }

    const priceText = `$${g.cost}`;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceX = (g.cd > 0 ? 20 : 16) * scale;
    const shortGold = !canAfford;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2 + 1, badgeY - badgeH / 2 + 1.5, priceW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = g.cd > 0 ? '#1e293b' : shortGold ? '#450a0a' : '#451a03';
    ctx.strokeStyle = g.cd > 0 ? '#64748b' : shortGold ? '#dc2626' : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, badgeY - badgeH / 2, priceW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = g.cd > 0 ? '#94a3b8' : shortGold ? '#fca5a5' : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, badgeY + 0.5);

    ctx.restore();
  }

  private drawChampagneActiveHudOverlay(
    g: StageGadgetState,
    engine: GameEngine,
    ui: RenderUIState
  ): void {
    const ctx = this.ctx;
    const isHover = Boolean(ui.hoveredGadget);
    const canAfford = engine.gold >= g.cost;
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Always-unoccluded Champagne Cannon label pill drawn ON TOP of active foam & fizz waves!
    const shortLbl = translate(engine.lang, 'gadget.champagne.short');
    const nameLbl = translate(engine.lang, 'gadget.champagne.name');
    const labelText =
      shortLbl !== 'gadget.champagne.short'
        ? shortLbl
        : nameLbl !== 'gadget.champagne.name'
          ? nameLbl
          : 'CHAMPAGNE';
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(58, Math.min(130, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 24) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#0c2340';
    ctx.strokeStyle = isHover ? '#ffffff' : '#fde047';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef9c3';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Bottom flanking pills: Cooldown (left) + Price $45 (right) always legible over foam!
    const badgeY = (r - 3) * scale;
    const badgeH = 16;
    const badgeFont = '900 10px monospace';
    ctx.font = badgeFont;

    if (g.cd > 0) {
      const cdText = `${Math.ceil(g.cd)}s`;
      const cdW = Math.max(34, Math.ceil(ctx.measureText(cdText).width) + 10);
      const cdX = -20 * scale;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2 + 1, badgeY - badgeH / 2 + 1.5, cdW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = '#0c2340';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2, badgeY - badgeH / 2, cdW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cdText, cdX, badgeY + 0.5);
    }

    const priceText = `$${g.cost}`;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceX = (g.cd > 0 ? 20 : 16) * scale;
    const shortGold = !canAfford;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2 + 1, badgeY - badgeH / 2 + 1.5, priceW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = g.cd > 0 ? '#1e293b' : shortGold ? '#450a0a' : '#451a03';
    ctx.strokeStyle = g.cd > 0 ? '#64748b' : shortGold ? '#dc2626' : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, badgeY - badgeH / 2, priceW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = g.cd > 0 ? '#94a3b8' : shortGold ? '#fca5a5' : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, badgeY + 0.5);

    ctx.restore();
  }

  private drawThrusterActiveHudOverlay(
    g: StageGadgetState,
    engine: GameEngine,
    ui: RenderUIState
  ): void {
    const ctx = this.ctx;
    const isHover = Boolean(ui.hoveredGadget);
    const canAfford = engine.gold >= g.cost;
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Always-unoccluded Rocket Thruster label pill drawn ON TOP of active blue-gold rocket plasma!
    const shortLbl = translate(engine.lang, 'gadget.thruster.short');
    const nameLbl = translate(engine.lang, 'gadget.thruster.name');
    const labelText =
      shortLbl !== 'gadget.thruster.short'
        ? shortLbl
        : nameLbl !== 'gadget.thruster.name'
          ? nameLbl
          : 'THRUSTER';
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(58, Math.min(130, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 24) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = isHover ? '#ffffff' : '#fb923c';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Bottom flanking pills: Cooldown (left) + Price $55 (right) always legible above active plasma!
    const badgeY = (r - 3) * scale;
    const badgeH = 16;
    const badgeFont = '900 10px monospace';
    ctx.font = badgeFont;

    if (g.cd > 0) {
      const cdText = `${Math.ceil(g.cd)}s`;
      const cdW = Math.max(34, Math.ceil(ctx.measureText(cdText).width) + 10);
      const cdX = -20 * scale;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2 + 1, badgeY - badgeH / 2 + 1.5, cdW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2, badgeY - badgeH / 2, cdW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e0f2fe';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cdText, cdX, badgeY + 0.5);
    }

    const priceText = `$${g.cost}`;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceX = (g.cd > 0 ? 20 : 16) * scale;
    const shortGold = !canAfford;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2 + 1, badgeY - badgeH / 2 + 1.5, priceW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = g.cd > 0 ? '#1e293b' : shortGold ? '#450a0a' : '#451a03';
    ctx.strokeStyle = g.cd > 0 ? '#64748b' : shortGold ? '#dc2626' : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, badgeY - badgeH / 2, priceW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = g.cd > 0 ? '#94a3b8' : shortGold ? '#fca5a5' : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, badgeY + 0.5);

    ctx.restore();
  }

  private drawKillswitchActiveHudOverlay(
    g: StageGadgetState,
    engine: GameEngine,
    ui: RenderUIState
  ): void {
    const ctx = this.ctx;
    const isHover = Boolean(ui.hoveredGadget);
    const canAfford = engine.gold >= g.cost;
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Always-unoccluded Kill-Switch label pill drawn ON TOP of active cyan-magenta VR Matrix Glitch Grid!
    const shortLbl = translate(engine.lang, 'gadget.killswitch.short');
    const nameLbl = translate(engine.lang, 'gadget.killswitch.name');
    const labelText =
      shortLbl !== 'gadget.killswitch.short'
        ? shortLbl
        : nameLbl !== 'gadget.killswitch.name'
          ? nameLbl
          : 'KILL-SWITCH';
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(60, Math.min(134, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 24) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#1e0b2e';
    ctx.strokeStyle = isHover ? '#ffffff' : '#f43f5e';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#67e8f9';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Bottom flanking pills: Cooldown (left) + Price $55 (right) always legible above glitch waves!
    const badgeY = (r - 3) * scale;
    const badgeH = 16;
    const badgeFont = '900 10px monospace';
    ctx.font = badgeFont;

    if (g.cd > 0) {
      const cdText = `${Math.ceil(g.cd)}s`;
      const cdW = Math.max(34, Math.ceil(ctx.measureText(cdText).width) + 10);
      const cdX = -20 * scale;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2 + 1, badgeY - badgeH / 2 + 1.5, cdW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = '#170a2b';
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2, badgeY - badgeH / 2, cdW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#cffafe';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cdText, cdX, badgeY + 0.5);
    }

    const priceText = `$${g.cost}`;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceX = (g.cd > 0 ? 20 : 16) * scale;
    const shortGold = !canAfford;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2 + 1, badgeY - badgeH / 2 + 1.5, priceW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = g.cd > 0 ? '#1e293b' : shortGold ? '#450a0a' : '#451a03';
    ctx.strokeStyle = g.cd > 0 ? '#64748b' : shortGold ? '#dc2626' : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, badgeY - badgeH / 2, priceW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = g.cd > 0 ? '#94a3b8' : shortGold ? '#fca5a5' : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, badgeY + 0.5);

    ctx.restore();
  }

  private drawSlotActiveHudOverlay(
    g: StageGadgetState,
    engine: GameEngine,
    ui: RenderUIState
  ): void {
    const ctx = this.ctx;
    const isHover = Boolean(ui.hoveredGadget);
    const canAfford = engine.gold >= g.cost;
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Always-unoccluded Slot Machine label pill drawn ON TOP of active jackpot confetti & spotlight beams!
    const shortLbl = translate(engine.lang, 'gadget.slot.short');
    const nameLbl = translate(engine.lang, 'gadget.slot.name');
    const labelText =
      shortLbl !== 'gadget.slot.short'
        ? shortLbl
        : nameLbl !== 'gadget.slot.name'
          ? nameLbl
          : 'SLOT';
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(58, Math.min(134, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 24) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#450a0a';
    ctx.strokeStyle = isHover ? '#ffffff' : '#fde047';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Bottom flanking pills: Cooldown (left) + Price $40 (right)
    const badgeY = (r - 3) * scale;
    const badgeH = 16;
    ctx.font = '900 10px monospace';

    if (g.cd > 0) {
      const cdText = `${Math.ceil(g.cd)}s`;
      const cdW = Math.max(34, Math.ceil(ctx.measureText(cdText).width) + 10);
      const cdX = -20 * scale;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2 + 1, badgeY - badgeH / 2 + 1.5, cdW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = '#2c140a';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2, badgeY - badgeH / 2, cdW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef9c3';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cdText, cdX, badgeY + 0.5);
    }

    const priceText = `$${g.cost}`;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceX = (g.cd > 0 ? 20 : 16) * scale;
    const shortGold = !canAfford;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2 + 1, badgeY - badgeH / 2 + 1.5, priceW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = g.cd > 0 ? '#1e293b' : shortGold ? '#450a0a' : '#451a03';
    ctx.strokeStyle = g.cd > 0 ? '#64748b' : shortGold ? '#dc2626' : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, badgeY - badgeH / 2, priceW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = g.cd > 0 ? '#94a3b8' : shortGold ? '#fca5a5' : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, badgeY + 0.5);

    ctx.restore();
  }

  private drawZeusActiveHudOverlay(
    g: StageGadgetState,
    engine: GameEngine,
    ui: RenderUIState
  ): void {
    const ctx = this.ctx;
    const isHover = Boolean(ui.hoveredGadget);
    const canAfford = engine.gold >= g.cost;
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Always-unoccluded Zeus Altar label pill drawn ON TOP of active thunderbolts!
    const shortLbl = translate(engine.lang, 'gadget.zeus.short');
    const nameLbl = translate(engine.lang, 'gadget.zeus.name');
    const labelText =
      shortLbl !== 'gadget.zeus.short'
        ? shortLbl
        : nameLbl !== 'gadget.zeus.name'
          ? nameLbl
          : 'ZEUS';
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(58, Math.min(134, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 24) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#0c2754';
    ctx.strokeStyle = isHover ? '#ffffff' : '#fde047';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Bottom flanking pills: Cooldown (left) + Price $60 (right)
    const badgeY = (r - 3) * scale;
    const badgeH = 16;
    ctx.font = '900 10px monospace';

    if (g.cd > 0) {
      const cdText = `${Math.ceil(g.cd)}s`;
      const cdW = Math.max(34, Math.ceil(ctx.measureText(cdText).width) + 10);
      const cdX = -20 * scale;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2 + 1, badgeY - badgeH / 2 + 1.5, cdW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = '#0c2754';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cdX - cdW / 2, badgeY - badgeH / 2, cdW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e0f2fe';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cdText, cdX, badgeY + 0.5);
    }

    const priceText = `$${g.cost}`;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceX = (g.cd > 0 ? 20 : 16) * scale;
    const shortGold = !canAfford;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2 + 1, badgeY - badgeH / 2 + 1.5, priceW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = g.cd > 0 ? '#1e293b' : shortGold ? '#450a0a' : '#451a03';
    ctx.strokeStyle = g.cd > 0 ? '#64748b' : shortGold ? '#dc2626' : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, badgeY - badgeH / 2, priceW, badgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = g.cd > 0 ? '#94a3b8' : shortGold ? '#fca5a5' : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, badgeY + 0.5);

    ctx.restore();
  }

  private drawSpotlightAirOverlay(g: StageGadgetState, engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const fade = Math.min(1, g.activeTimer * 2.5);
    const sweepX = Math.sin(t * 1.65) * 38;

    ctx.save();
    ctx.globalAlpha = fade;

    // Sweeping overhead volumetric golden-white Studio Spotlight Cone fanning down onto (g.x, g.y)
    const topX = g.x + sweepX * 0.55;
    const topY = Math.max(0, g.y - 290);
    const coneGrad = ctx.createLinearGradient(topX, topY, g.x, g.y + g.radius * 0.55);
    coneGrad.addColorStop(0, 'rgba(255, 254, 240, 0.24)');
    coneGrad.addColorStop(0.45, 'rgba(254, 240, 138, 0.13)');
    coneGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(topX - 24, topY);
    ctx.lineTo(topX + 24, topY);
    ctx.lineTo(g.x + g.radius * 0.88 + sweepX * 0.25, g.y + g.radius * 0.35);
    ctx.lineTo(g.x - g.radius * 0.88 + sweepX * 0.25, g.y + g.radius * 0.35);
    ctx.closePath();
    ctx.fill();

    // Subtle translucent sparkling lens-flare bokeh rings drifting down the beam axis
    const bokehSpecs: ReadonlyArray<[number, number, number]> = [
      [0.24, 16, 0.24],
      [0.44, 24, 0.18],
      [0.64, 13, 0.26],
      [0.82, 30, 0.14],
    ];
    for (let i = 0; i < bokehSpecs.length; i++) {
      const [u, rad, baseA] = bokehSpecs[i];
      const bx = topX + (g.x + sweepX * 0.22 - topX) * u + Math.sin(t * 2.2 + i * 1.5) * 14;
      const by = topY + (g.y - topY) * u;
      const tw = 0.7 + 0.3 * Math.sin(t * 4.5 + i * 2.1);
      ctx.strokeStyle = `rgba(255, 253, 232, ${baseA * tw * 1.5})`;
      ctx.fillStyle = `rgba(254, 240, 138, ${baseA * tw * 0.55})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Bright overhead ring-light glare star sparkle
    this.drawFourPointStar(topX, topY + 12, 12 + Math.sin(t * 8) * 2.5, 'rgba(255, 254, 240, 0.85)');

    ctx.restore();
  }

  private drawRoadblockBarricadeProps(g: StageGadgetState, engine: GameEngine): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const fade = Math.min(1, g.activeTimer * 2.5);
    const popT = Math.min(1, (g.maxActive - g.activeTimer) / 0.18);
    const dropOffset = (1 - popT) * -22;

    // Pair of angled yellow-black striped PR caution barricades straddling the crossroads choke
    const barricades: Array<{ x: number; y: number; tilt: number; w: number }> = [
      { x: g.x - 42, y: g.y + 42, tilt: -0.26, w: 62 },
      { x: g.x + 42, y: g.y + 42, tilt: 0.26, w: 62 },
    ];

    ctx.save();
    ctx.globalAlpha = fade;

    // Caution tape linking the two barricades across the crossing center
    const tapeSag = 6 + Math.sin(t * 7) * 1.8;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(g.x - 20, g.y + 34 + dropOffset);
    ctx.quadraticCurveTo(g.x, g.y + 36 + tapeSag + dropOffset, g.x + 20, g.y + 34 + dropOffset);
    ctx.stroke();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let idx = 0; idx < barricades.length; idx++) {
      const b = barricades[idx];
      ctx.save();
      ctx.translate(b.x, b.y + dropOffset);
      ctx.rotate(b.tilt);

      // Ground shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.beginPath();
      ctx.ellipse(0, 9, b.w * 0.56, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Steel A-frame legs
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-b.w * 0.36, -6);
      ctx.lineTo(-b.w * 0.44, 9);
      ctx.moveTo(b.w * 0.36, -6);
      ctx.lineTo(b.w * 0.44, 9);
      ctx.stroke();

      // Yellow-black hazard striped barricade plank
      const plankH = 14;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-b.w / 2, -plankH, b.w, plankH, 3);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.clip();

      ctx.fillStyle = '#0f172a';
      for (let sx = -b.w; sx < b.w; sx += 14) {
        ctx.beginPath();
        ctx.moveTo(sx, -plankH - 2);
        ctx.lineTo(sx + 7, -plankH - 2);
        ctx.lineTo(sx + 1, 2);
        ctx.lineTo(sx - 6, 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Crisp plank outline
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-b.w / 2, -plankH, b.w, plankH, 3);
      ctx.stroke();

      // Blinking amber emergency beacon mounted on top of barricade
      const blink = Math.sin(t * 14 + idx * Math.PI) > 0;
      const bx = idx === 0 ? b.w * 0.32 : -b.w * 0.32;
      const by = -plankH - 4.5;
      if (blink) {
        const bg = ctx.createRadialGradient(bx, by, 1, bx, by, 14);
        bg.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
        bg.addColorStop(0.5, 'rgba(249, 115, 22, 0.45)');
        bg.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, 14, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = blink ? '#fde047' : '#b45309';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(bx, by, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    ctx.restore();
  }

  private drawStageGadgetConsole(engine: GameEngine, ui: RenderUIState): void {
    const g = engine.stageGadget;
    if (!g) return;

    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const isRoadblock = g.kind === 'roadblock';
    const isSpotlight = g.kind === 'spotlight';
    const isFilibuster = g.kind === 'filibuster';
    const isChampagne = (g.kind as string) === 'champagne';
    const isThruster = (g.kind as string) === 'thruster';
    const isKillswitch = (g.kind as string) === 'killswitch';
    const isSlot = (g.kind as string) === 'slot';
    const isZeus = (g.kind as string) === 'zeus';
    const isReady = g.cd <= 0 && g.activeTimer <= 0;
    const isActive = g.activeTimer > 0;
    const canAfford = engine.gold >= g.cost;
    const isHover = Boolean(ui.hoveredGadget);
    const pulse = 0.5 + 0.5 * Math.sin(t * (isReady && canAfford ? 4.8 : 2.6));
    const scale = isHover ? 1.07 : 1;
    const r = 25;

    ctx.save();
    ctx.translate(g.x, g.y);

    // Inviting hover or ready+affordable outer halo
    if (isHover || (isReady && canAfford) || isActive) {
      const haloR = isHover ? 42 : 34 + pulse * 4;
      const halo = ctx.createRadialGradient(0, 0, 12, 0, 0, haloR);
      if (isRoadblock) {
        halo.addColorStop(0, isHover ? 'rgba(250, 204, 21, 0.55)' : 'rgba(250, 204, 21, 0.34)');
        halo.addColorStop(0.6, isHover ? 'rgba(245, 158, 11, 0.25)' : 'rgba(245, 158, 11, 0.14)');
        halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      } else if (isSpotlight) {
        halo.addColorStop(0, isHover ? 'rgba(255, 253, 230, 0.72)' : 'rgba(254, 240, 138, 0.44)');
        halo.addColorStop(0.55, isHover ? 'rgba(250, 204, 21, 0.32)' : 'rgba(245, 158, 11, 0.16)');
        halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      } else if (isFilibuster) {
        halo.addColorStop(0, isHover ? 'rgba(251, 191, 36, 0.58)' : 'rgba(217, 119, 6, 0.36)');
        halo.addColorStop(0.6, isHover ? 'rgba(220, 38, 38, 0.24)' : 'rgba(185, 28, 28, 0.14)');
        halo.addColorStop(1, 'rgba(185, 28, 28, 0)');
      } else if (isChampagne) {
        halo.addColorStop(0, isHover ? 'rgba(255, 253, 235, 0.75)' : 'rgba(254, 240, 138, 0.48)');
        halo.addColorStop(0.55, isHover ? 'rgba(250, 204, 21, 0.34)' : 'rgba(234, 179, 8, 0.18)');
        halo.addColorStop(1, 'rgba(202, 138, 4, 0)');
      } else if (isThruster) {
        halo.addColorStop(0, isActive ? 'rgba(224, 242, 254, 0.85)' : isHover ? 'rgba(254, 215, 170, 0.75)' : 'rgba(251, 146, 60, 0.48)');
        halo.addColorStop(0.55, isActive ? 'rgba(251, 146, 60, 0.48)' : isHover ? 'rgba(249, 115, 22, 0.34)' : 'rgba(234, 88, 12, 0.18)');
        halo.addColorStop(1, 'rgba(234, 88, 12, 0)');
      } else if (isKillswitch) {
        halo.addColorStop(0, isActive ? 'rgba(103, 232, 249, 0.85)' : isHover ? 'rgba(254, 202, 202, 0.78)' : 'rgba(244, 63, 94, 0.52)');
        halo.addColorStop(0.55, isActive ? 'rgba(232, 121, 249, 0.46)' : isHover ? 'rgba(34, 211, 238, 0.34)' : 'rgba(34, 211, 238, 0.20)');
        halo.addColorStop(1, 'rgba(15, 7, 38, 0)');
      } else if (isSlot) {
        halo.addColorStop(0, isActive ? 'rgba(255, 253, 224, 0.88)' : isHover ? 'rgba(254, 240, 138, 0.78)' : 'rgba(250, 204, 21, 0.50)');
        halo.addColorStop(0.55, isActive ? 'rgba(239, 68, 68, 0.42)' : isHover ? 'rgba(245, 158, 11, 0.34)' : 'rgba(220, 38, 38, 0.20)');
        halo.addColorStop(1, 'rgba(6, 78, 59, 0)');
      } else if (isZeus) {
        halo.addColorStop(0, isActive ? 'rgba(255, 255, 255, 0.90)' : isHover ? 'rgba(224, 242, 254, 0.80)' : 'rgba(56, 189, 248, 0.52)');
        halo.addColorStop(0.55, isActive ? 'rgba(250, 204, 21, 0.48)' : isHover ? 'rgba(250, 204, 21, 0.34)' : 'rgba(29, 78, 216, 0.22)');
        halo.addColorStop(1, 'rgba(14, 165, 233, 0)');
      } else {
        halo.addColorStop(0, isHover ? 'rgba(103, 232, 249, 0.62)' : 'rgba(34, 211, 238, 0.38)');
        halo.addColorStop(0.6, isHover ? 'rgba(56, 189, 248, 0.28)' : 'rgba(14, 165, 233, 0.14)');
        halo.addColorStop(1, 'rgba(14, 165, 233, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, haloR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle expanding invite ring when ready & affordable so players spot the clickable gadget immediately
    if (isReady && canAfford && !isHover) {
      const ringF = (t * 0.85) % 1;
      ctx.strokeStyle = isRoadblock
        ? `rgba(253, 224, 71, ${(1 - ringF) * 0.72})`
        : isSpotlight
          ? `rgba(255, 253, 230, ${(1 - ringF) * 0.84})`
          : isFilibuster
            ? `rgba(251, 191, 36, ${(1 - ringF) * 0.78})`
            : isChampagne
              ? `rgba(255, 251, 235, ${(1 - ringF) * 0.88})`
              : isThruster
                ? `rgba(251, 146, 60, ${(1 - ringF) * 0.90})`
                : isKillswitch
                  ? `rgba(244, 63, 94, ${(1 - ringF) * 0.92})`
                  : isSlot
                    ? `rgba(253, 224, 71, ${(1 - ringF) * 0.92})`
                    : isZeus
                      ? `rgba(56, 189, 248, ${(1 - ringF) * 0.92})`
                      : `rgba(103, 232, 249, ${(1 - ringF) * 0.78})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 2 + ringF * 14, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.scale(scale, scale);

    // Ground drop shadow
    ctx.fillStyle = 'rgba(2, 6, 23, 0.58)';
    ctx.beginPath();
    ctx.ellipse(0, 8, r + 4, r * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Outer bezel housing
    if (isRoadblock) {
      // Yellow-black hazard striped bezel ring!
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.clip();
      ctx.fillStyle = '#0f172a';
      for (let s = -38; s <= 38; s += 11) {
        ctx.beginPath();
        ctx.moveTo(s, -34);
        ctx.lineTo(s + 5.5, -34);
        ctx.lineTo(s - 12, 34);
        ctx.lineTo(s - 17.5, 34);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.strokeStyle = isHover ? '#fef08a' : '#0f172a';
      ctx.lineWidth = isHover ? 2.8 : 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isSpotlight) {
      // Day 4 Studio Tripod Ring-Light Console: sleek tripod legs + glowing white-gold LED ring bezel!
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      for (const legAng of [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.5]) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(legAng) * 18, Math.sin(legAng) * 18);
        ctx.lineTo(Math.cos(legAng) * 32, Math.sin(legAng) * 32 + 2);
        ctx.stroke();
      }
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      for (const legAng of [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.5]) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(legAng) * 19, Math.sin(legAng) * 19);
        ctx.lineTo(Math.cos(legAng) * 31, Math.sin(legAng) * 31 + 1.5);
        ctx.stroke();
      }

      // Outer dark-studio ring housing
      ctx.fillStyle = '#1f192e';
      ctx.strokeStyle = isHover ? '#ffffff' : isActive ? '#fef08a' : '#f59e0b';
      ctx.lineWidth = isHover ? 3 : 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Luminous studio Ring-Light LED diffuser ring
      ctx.strokeStyle = isActive
        ? '#ffffff'
        : g.cd > 0
          ? 'rgba(148, 163, 184, 0.5)'
          : `rgba(255, 251, 235, ${0.72 + pulse * 0.28})`;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 0.8, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isFilibuster) {
      // Day 5 Courthouse Mahogany Legal Podium & Binder Cart bezel!
      // Tiny stacked legal binder corners peeking cleanly at sides of the mahogany cart
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-r - 5, -9, 10, 18, 2);
      ctx.roundRect(r - 5, -9, 10, 18, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-r - 4, -4, 4, 2.4);
      ctx.fillRect(r, 2, 4, 2.4);

      // Ornate mahogany podium rim with gleaming courtroom brass trim
      const mahogGrad = ctx.createLinearGradient(-r, -r, r, r);
      mahogGrad.addColorStop(0, '#92400e');
      mahogGrad.addColorStop(0.5, '#5c260a');
      mahogGrad.addColorStop(1, '#3b1506');
      ctx.fillStyle = mahogGrad;
      ctx.strokeStyle = isHover ? '#fef08a' : isActive ? '#f87171' : '#eab308';
      ctx.lineWidth = isHover ? 3 : 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 8 tiny burnished brass lectern rivets around bezel
      ctx.fillStyle = '#fde047';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (r + 0.8), Math.sin(a) * (r + 0.8), 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isChampagne) {
      // Day 6 Luxury Yacht Champagne Ice-Bucket Cannon Console!
      // Twin gleaming curved brass ice-bucket side handles
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.arc(-r - 2.5, 0, 6.2, Math.PI * 0.55, Math.PI * 1.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r + 2.5, 0, 6.2, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();

      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(-r - 2.5, 0, 6.2, Math.PI * 0.55, Math.PI * 1.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r + 2.5, 0, 6.2, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();

      // Gleaming brushed-gold champagne bucket outer bezel
      const bucketGrad = ctx.createLinearGradient(-r, -r, r, r);
      bucketGrad.addColorStop(0, '#fef9c3');
      bucketGrad.addColorStop(0.38, '#eab308');
      bucketGrad.addColorStop(0.75, '#b45309');
      bucketGrad.addColorStop(1, '#fde047');
      ctx.fillStyle = bucketGrad;
      ctx.strokeStyle = isHover ? '#ffffff' : '#0c2340';
      ctx.lineWidth = isHover ? 3 : 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Chilled crushed-ice crystal rim highlights around bucket lip
      ctx.fillStyle = 'rgba(224, 247, 255, 0.82)';
      for (let ic = 0; ic < 6; ic++) {
        const ia = (ic / 6) * Math.PI * 2 + 0.35;
        ctx.beginPath();
        ctx.arc(Math.cos(ia) * (r - 1.2), Math.sin(ia) * (r - 1.2), 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isThruster) {
      // Day 7 Rocket Thruster Ignition Nozzle Console: sleek chrome-and-orange aerospace nozzle housing!
      // 4 radial titanium cooling fins / blast-shield struts
      for (let f = 0; f < 4; f++) {
        const fa = (f * Math.PI) / 2 + Math.PI / 4;
        ctx.save();
        ctx.rotate(fa);
        ctx.fillStyle = '#ea580c';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(r - 2, -4.5, 9.5, 9, 2.2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(r + 1.5, -2, 3.5, 4);
        ctx.restore();
      }

      // Sleek brushed metallic chrome outer nozzle ring
      const chromeGrad = ctx.createLinearGradient(-r, -r, r, r);
      chromeGrad.addColorStop(0, '#f8fafc');
      chromeGrad.addColorStop(0.32, '#94a3b8');
      chromeGrad.addColorStop(0.65, '#475569');
      chromeGrad.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = chromeGrad;
      ctx.strokeStyle = isHover ? '#ffffff' : isActive ? '#38bdf8' : '#0f172a';
      ctx.lineWidth = isHover ? 3 : 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Vibrant aerospace orange ignition collar ring + 8 chrome rivets
      ctx.strokeStyle = isActive ? '#38bdf8' : '#f97316';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, r + 0.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (r + 0.2), Math.sin(a) * (r + 0.2), 1.25, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isKillswitch) {
      // Day 8 Emergency Kill-Switch Breaker Console: sleek crimson-and-cyan cyber housing with 4 neon circuit clamps!
      for (let c = 0; c < 4; c++) {
        const ca = (c * Math.PI) / 2 + Math.PI / 4;
        ctx.save();
        ctx.rotate(ca);
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(r - 1.5, -4.5, 9.5, 9, 2.2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isActive ? '#f0abfc' : '#f43f5e';
        ctx.fillRect(r + 1.5, -1.8, 4, 3.6);
        ctx.restore();
      }

      // Midnight-obsidian cyber bezel with glowing electric cyan rim
      const ksBezel = ctx.createLinearGradient(-r, -r, r, r);
      ksBezel.addColorStop(0, '#1e1b4b');
      ksBezel.addColorStop(0.5, '#09061d');
      ksBezel.addColorStop(1, '#3b0764');
      ctx.fillStyle = ksBezel;
      ctx.strokeStyle = isHover ? '#ffffff' : isActive ? '#e879f9' : '#22d3ee';
      ctx.lineWidth = isHover ? 3 : 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Crimson-and-cyan dual segmented breaker collar
      ctx.strokeStyle = isActive ? '#67e8f9' : '#f43f5e';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -t * (isActive ? 36 : 14);
      ctx.beginPath();
      ctx.arc(0, 0, r + 0.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (isSlot) {
      // Day 9 Gleaming Chrome-and-Gold 7-7-7 Slot Machine Lever Console!
      const pullOff = isActive ? Math.sin(t * 14) * 5 + 9 : isHover ? 3 : 0;
      // Mechanical chrome pull-lever arm extending from right housing + ruby ball knob
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(r + 1, -4.5, 6.5, 9, 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(r + 6, 0);
      ctx.lineTo(r + 11.5, -14 + pullOff);
      ctx.stroke();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Glossy ruby-red slot lever ball knob
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(r + 12, -16 + pullOff, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.beginPath();
      ctx.arc(r + 10.6, -17.6 + pullOff, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Brushed-gold & polished-chrome slot machine outer bezel
      const slotBezel = ctx.createLinearGradient(-r, -r, r, r);
      slotBezel.addColorStop(0, '#fef9c3');
      slotBezel.addColorStop(0.28, '#eab308');
      slotBezel.addColorStop(0.62, '#cbd5e1');
      slotBezel.addColorStop(1, '#ca8a04');
      ctx.fillStyle = slotBezel;
      ctx.strokeStyle = isHover ? '#ffffff' : isActive ? '#fef08a' : '#450a0a';
      ctx.lineWidth = isHover ? 3 : 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 8 blinking golden-white casino marquee bulbs around bezel
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const lit = Math.sin(t * (isActive ? 16 : 6) - i * 0.9) > 0;
        ctx.fillStyle = lit ? '#fffbeb' : '#b45309';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (r + 1.0), Math.sin(a) * (r + 1.0), 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isZeus) {
      // Day 10 Radiant Sapphire-and-Gold Zeus Lightning Orb Altar Console!
      // 4 gilded temple altar wing mounts radiating diagonally
      for (let w = 0; w < 4; w++) {
        const wa = (w * Math.PI) / 2 + Math.PI / 4;
        ctx.save();
        ctx.rotate(wa);
        ctx.fillStyle = '#fffef7';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(r - 1.5, -4.5, 9.5, 9, 2.2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isActive ? '#fef08a' : '#38bdf8';
        ctx.fillRect(r + 2.0, -1.8, 3.6, 3.6);
        ctx.restore();
      }

      // Imperial gold-and-ivory celestial altar rim
      const zeusBezel = ctx.createLinearGradient(-r, -r, r, r);
      zeusBezel.addColorStop(0, '#fef9c3');
      zeusBezel.addColorStop(0.35, '#facc15');
      zeusBezel.addColorStop(0.72, '#d97706');
      zeusBezel.addColorStop(1, '#fef08a');
      ctx.fillStyle = zeusBezel;
      ctx.strokeStyle = isHover ? '#ffffff' : isActive ? '#7dd3fc' : '#0c4a6e';
      ctx.lineWidth = isHover ? 3 : 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating celestial azure lightning rune ring
      ctx.strokeStyle = isActive ? '#ffffff' : '#38bdf8';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = -t * (isActive ? 34 : 14);
      ctx.beginPath();
      ctx.arc(0, 0, r + 0.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Glowing cyan Server Reboot console bezel
      ctx.fillStyle = '#0c192c';
      ctx.strokeStyle = isHover ? '#e0f2fe' : isActive ? '#67e8f9' : '#22d3ee';
      ctx.lineWidth = isHover ? 3 : 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Subtle segmented cyan LED ring around console bezel
      ctx.strokeStyle = `rgba(103, 232, 249, ${0.42 + pulse * 0.45})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = -t * 16;
      ctx.beginPath();
      ctx.arc(0, 0, r + 0.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Inner recessed button dish
    const dishGrad = ctx.createRadialGradient(-5, -6, 2, 0, 0, r - 1);
    if (isRoadblock) {
      if (isActive) {
        dishGrad.addColorStop(0, '#fef08a');
        dishGrad.addColorStop(0.55, '#f59e0b');
        dishGrad.addColorStop(1, '#92400e');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#334155');
        dishGrad.addColorStop(1, '#0f172a');
      } else {
        dishGrad.addColorStop(0, '#451a03');
        dishGrad.addColorStop(0.7, '#1c1917');
        dishGrad.addColorStop(1, '#0c0a09');
      }
    } else if (isSpotlight) {
      if (isActive) {
        dishGrad.addColorStop(0, '#ffffff');
        dishGrad.addColorStop(0.5, '#fef08a');
        dishGrad.addColorStop(1, '#ca8a04');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#2c2640');
        dishGrad.addColorStop(1, '#131020');
      } else {
        dishGrad.addColorStop(0, '#4a3514');
        dishGrad.addColorStop(0.65, '#241b35');
        dishGrad.addColorStop(1, '#120d1f');
      }
    } else if (isFilibuster) {
      if (isActive) {
        dishGrad.addColorStop(0, '#fef3c7');
        dishGrad.addColorStop(0.55, '#dc2626');
        dishGrad.addColorStop(1, '#7f1d1d');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#3b2e26');
        dishGrad.addColorStop(1, '#1c1410');
      } else {
        dishGrad.addColorStop(0, '#692a0c');
        dishGrad.addColorStop(0.72, '#3d1708');
        dishGrad.addColorStop(1, '#200b04');
      }
    } else if (isChampagne) {
      if (isActive) {
        dishGrad.addColorStop(0, '#ffffff');
        dishGrad.addColorStop(0.5, '#fef08a');
        dishGrad.addColorStop(1, '#eab308');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#1e3a5f');
        dishGrad.addColorStop(1, '#0c1f38');
      } else {
        dishGrad.addColorStop(0, '#e0f2fe');
        dishGrad.addColorStop(0.45, '#1e3a5f');
        dishGrad.addColorStop(1, '#0c2340');
      }
    } else if (isThruster) {
      if (isActive) {
        dishGrad.addColorStop(0, '#ffffff');
        dishGrad.addColorStop(0.42, '#7dd3fc');
        dishGrad.addColorStop(0.78, '#f97316');
        dishGrad.addColorStop(1, '#9a3412');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#334155');
        dishGrad.addColorStop(1, '#0f172a');
      } else {
        dishGrad.addColorStop(0, '#7c2d12');
        dishGrad.addColorStop(0.52, '#1e293b');
        dishGrad.addColorStop(1, '#090d16');
      }
    } else if (isKillswitch) {
      // Glossy Giant Red Emergency Kill-Switch Dome Button!
      if (isActive) {
        dishGrad.addColorStop(0, '#ffffff');
        dishGrad.addColorStop(0.38, '#67e8f9');
        dishGrad.addColorStop(0.75, '#e879f9');
        dishGrad.addColorStop(1, '#701a75');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#334155');
        dishGrad.addColorStop(1, '#0f172a');
      } else {
        dishGrad.addColorStop(0, '#fca5a5');
        dishGrad.addColorStop(0.28, '#ef4444');
        dishGrad.addColorStop(0.75, '#b91c1c');
        dishGrad.addColorStop(1, '#450a0a');
      }
    } else if (isSlot) {
      if (isActive) {
        dishGrad.addColorStop(0, '#fffbeb');
        dishGrad.addColorStop(0.45, '#facc15');
        dishGrad.addColorStop(1, '#991b1b');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#334155');
        dishGrad.addColorStop(1, '#0f172a');
      } else {
        dishGrad.addColorStop(0, '#991b1b');
        dishGrad.addColorStop(0.65, '#450a0a');
        dishGrad.addColorStop(1, '#1c0707');
      }
    } else if (isZeus) {
      if (isActive) {
        dishGrad.addColorStop(0, '#ffffff');
        dishGrad.addColorStop(0.4, '#fef08a');
        dishGrad.addColorStop(0.75, '#38bdf8');
        dishGrad.addColorStop(1, '#1d4ed8');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#1e3a5f');
        dishGrad.addColorStop(1, '#0b1630');
      } else {
        dishGrad.addColorStop(0, '#7dd3fc');
        dishGrad.addColorStop(0.38, '#0284c7');
        dishGrad.addColorStop(0.78, '#1e3a8a');
        dishGrad.addColorStop(1, '#0c1f4a');
      }
    } else {
      if (isActive) {
        dishGrad.addColorStop(0, '#e0f2fe');
        dishGrad.addColorStop(0.5, '#06b6d4');
        dishGrad.addColorStop(1, '#164e63');
      } else if (g.cd > 0) {
        dishGrad.addColorStop(0, '#1e293b');
        dishGrad.addColorStop(1, '#090f1d');
      } else {
        dishGrad.addColorStop(0, '#083344');
        dishGrad.addColorStop(0.75, '#0b1628');
        dishGrad.addColorStop(1, '#040914');
      }
    }
    ctx.fillStyle = dishGrad;
    ctx.strokeStyle = isRoadblock
      ? '#f59e0b'
      : isSpotlight
        ? '#fef08a'
        : isFilibuster
          ? '#eab308'
          : isChampagne
            ? '#fef08a'
            : isThruster
              ? isActive
                ? '#e0f2fe'
                : '#fb923c'
              : isKillswitch
                ? isActive
                  ? '#cffafe'
                  : '#fca5a5'
                : isSlot
                  ? '#fef08a'
                  : isZeus
                    ? isActive
                      ? '#ffffff'
                      : '#fde047'
                    : '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Center Emblem
    if (isRoadblock) {
      // Crisp shield/barrier emblem
      drawCanvasIcon(
        ctx,
        'shieldBan',
        0,
        0,
        21,
        isActive ? '#0f172a' : g.cd > 0 ? '#64748b' : canAfford ? '#fde047' : '#f87171',
        2.3
      );
    } else if (isSpotlight) {
      // Glowing studio Ring-Light / Sun aperture emblem
      ctx.save();
      if (isActive) {
        ctx.rotate(t * 2.2);
      }
      drawCanvasIcon(
        ctx,
        'sun',
        0,
        0,
        21,
        isActive ? '#78350f' : g.cd > 0 ? '#64748b' : canAfford ? '#fef9c3' : '#f87171',
        2.4
      );
      ctx.restore();
    } else if (isFilibuster) {
      // Ornate legal fine-print scroll / binder emblem
      drawCanvasIcon(
        ctx,
        'scrollText',
        0,
        0,
        20,
        isActive ? '#fef9c3' : g.cd > 0 ? '#78716c' : canAfford ? '#fde047' : '#f87171',
        2.3
      );
    } else if (isChampagne) {
      // Tilted gleaming emerald-and-gold Champagne Cannon Bottle + fizz sparkle burst!
      ctx.save();
      ctx.rotate(-0.62 + (isActive ? Math.sin(t * 16) * 0.08 : 0));
      // Emerald champagne bottle body
      ctx.fillStyle = g.cd > 0 ? '#334155' : '#065f46';
      ctx.strokeStyle = g.cd > 0 ? '#64748b' : '#fef08a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-6.5, -2, 13, 15, 4);
      ctx.fill();
      ctx.stroke();
      // Gold foil neck
      ctx.fillStyle = g.cd > 0 ? '#94a3b8' : '#facc15';
      ctx.beginPath();
      ctx.roundRect(-3.4, -12, 6.8, 11, 2);
      ctx.fill();
      ctx.stroke();
      // Gold bottle label stripe
      ctx.fillStyle = g.cd > 0 ? '#64748b' : '#fef9c3';
      ctx.fillRect(-4.5, 3, 9, 5);
      // Bubbly golden spray sparks popping from nozzle
      if (isActive || (isReady && canAfford)) {
        const sp = 0.65 + 0.35 * Math.sin(t * 9);
        this.drawFourPointStar(0, -16, 4.6 * sp, '#ffffff');
        this.drawFourPointStar(-6, -13, 3.1 * sp, '#fde047');
        this.drawFourPointStar(6, -13, 3.1 * sp, '#fef08a');
      }
      ctx.restore();
    } else if (isThruster) {
      // Sleek chrome Rocket Thruster Ignition Nozzle + glowing plasma exhaust flame!
      ctx.save();
      const vib = isActive ? Math.sin(t * 36) * 0.9 : 0;
      ctx.translate(vib, isActive ? -1 : 0);

      // Blazing exhaust plume beneath nozzle bell
      if (isActive || (isReady && canAfford)) {
        const fl = 0.78 + 0.22 * Math.sin(t * 18);
        ctx.fillStyle = isActive ? '#38bdf8' : '#f97316';
        ctx.beginPath();
        ctx.moveTo(-6, 5);
        ctx.quadraticCurveTo(0, 17 * fl, 6, 5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = isActive ? '#ffffff' : '#fef08a';
        ctx.beginPath();
        ctx.moveTo(-3.2, 5);
        ctx.quadraticCurveTo(0, 12.5 * fl, 3.2, 5);
        ctx.closePath();
        ctx.fill();
      }

      // Chrome rocket body & orange nosecone
      ctx.fillStyle = g.cd > 0 ? '#64748b' : '#f8fafc';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.quadraticCurveTo(8, -6, 6.5, 4);
      ctx.lineTo(-6.5, 4);
      ctx.quadraticCurveTo(-8, -6, 0, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Aerospace orange nosecap & side fins
      ctx.fillStyle = g.cd > 0 ? '#475569' : '#f97316';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.quadraticCurveTo(4.2, -9.5, 4.8, -6.5);
      ctx.lineTo(-4.8, -6.5);
      ctx.quadraticCurveTo(-4.2, -9.5, 0, -14);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-6.2, -1);
      ctx.lineTo(-10.8, 5.8);
      ctx.lineTo(-5.8, 4.8);
      ctx.closePath();
      ctx.moveTo(6.2, -1);
      ctx.lineTo(10.8, 5.8);
      ctx.lineTo(5.8, 4.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing cyan porthole window
      ctx.fillStyle = isActive ? '#ffffff' : g.cd > 0 ? '#94a3b8' : '#38bdf8';
      ctx.strokeStyle = '#0c4a6e';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, -2.2, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (isKillswitch) {
      // Crisp glowing Giant Red Emergency Kill-Switch Power-Cut Emblem + glossy dome highlight!
      ctx.save();
      const vib = isActive ? Math.sin(t * 42) * 1.1 : 0;
      ctx.translate(vib, 0);

      // Glossy emergency dome specular arc at upper-left
      if (g.cd <= 0 && !isActive) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.beginPath();
        ctx.ellipse(-5.5, -8.5, 7.5, 3.8, -0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bold glowing Power-Cut symbol (open ring + vertical breaker stem)
      const iconCol = isActive
        ? '#0f172a'
        : g.cd > 0
          ? '#64748b'
          : canAfford
            ? '#ffffff'
            : '#fecaca';
      ctx.strokeStyle = iconCol;
      ctx.lineWidth = 3.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 1.5, 8.8, -Math.PI * 0.26, Math.PI * 1.26);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -10.5);
      ctx.lineTo(0, -0.8);
      ctx.stroke();

      // Subtle cyan-white electric spark when ready or active
      if (isActive || (isReady && canAfford)) {
        const sp = 0.65 + 0.35 * Math.sin(t * 10);
        this.drawFourPointStar(0, -10.5, 4.2 * sp, isActive ? '#ffffff' : '#67e8f9');
      }
      ctx.restore();
    } else if (isSlot) {
      // Crisp 7-7-7 Triple-Reel Jackpot Window inside Slot Machine Console!
      ctx.save();
      const reelW = 30;
      const reelH = 16;
      // Ivory-chrome recessed triple-reel bar
      ctx.fillStyle = g.cd > 0 ? '#1e293b' : '#fffbeb';
      ctx.strokeStyle = g.cd > 0 ? '#64748b' : '#ca8a04';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-reelW / 2, -reelH / 2, reelW, reelH, 3.5);
      ctx.fill();
      ctx.stroke();

      // Divider hairlines between the 3 reels
      ctx.strokeStyle = g.cd > 0 ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-reelW / 6, -reelH / 2 + 1);
      ctx.lineTo(-reelW / 6, reelH / 2 - 1);
      ctx.moveTo(reelW / 6, -reelH / 2 + 1);
      ctx.lineTo(reelW / 6, reelH / 2 - 1);
      ctx.stroke();

      // Bold golden-red "7 7 7" digits (subtle slot jitter when active!)
      ctx.font = '900 11.5px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = -1; i <= 1; i++) {
        const jitterY = isActive ? Math.sin(t * 28 + i * 2.1) * 1.8 : 0;
        ctx.fillStyle = g.cd > 0 ? '#64748b' : isActive ? '#dc2626' : '#b91c1c';
        ctx.fillText('7', i * 10, 0.8 + jitterY);
      }

      if (isActive || (isReady && canAfford)) {
        const sp = 0.65 + 0.35 * Math.sin(t * 9.5);
        this.drawFourPointStar(0, -13, 4.4 * sp, '#fef08a');
      }
      ctx.restore();
    } else if (isZeus) {
      // Radiant Sapphire-and-Gold Zeus Lightning Orb Emblem + crackling golden bolt!
      ctx.save();
      const orbPulse = 0.78 + 0.22 * Math.sin(t * (isActive ? 18 : 6.5));
      // Glossy sapphire orb specular highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.30)';
      ctx.beginPath();
      ctx.ellipse(-5.5, -7.5, 7.2, 3.6, -0.45, 0, Math.PI * 2);
      ctx.fill();

      // Blazing imperial-gold lightning bolt vector inside the sapphire orb
      ctx.fillStyle = isActive
        ? '#ffffff'
        : g.cd > 0
          ? '#64748b'
          : canAfford
            ? '#fef08a'
            : '#fca5a5';
      ctx.strokeStyle = isActive ? '#0284c7' : '#78350f';
      ctx.lineWidth = 1.6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(2.5, -13);
      ctx.lineTo(-7.5, 0.5);
      ctx.lineTo(-0.5, 0.5);
      ctx.lineTo(-3.5, 13);
      ctx.lineTo(7.5, -1.5);
      ctx.lineTo(0.8, -1.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (isActive || (isReady && canAfford)) {
        this.drawFourPointStar(7, -9, 4.2 * orbPulse, '#ffffff');
        this.drawFourPointStar(-8, 8, 3.2 * orbPulse, '#7dd3fc');
      }
      ctx.restore();
    } else {
      // Glowing cyan cooling fan + power ring emblem
      const fanSpeed = isActive ? 14 : g.cd > 0 ? 0.4 : 2.8;
      ctx.save();
      ctx.rotate(t * fanSpeed);
      const bladeColor = isActive
        ? '#083344'
        : g.cd > 0
          ? '#475569'
          : canAfford
            ? '#67e8f9'
            : '#f87171';
      ctx.fillStyle = bladeColor;
      for (let b = 0; b < 4; b++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(8, -3, 12.5, -1);
        ctx.quadraticCurveTo(10, 6.5, 2.5, 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Center power hub
      ctx.fillStyle = isActive ? '#ffffff' : '#0f172a';
      ctx.strokeStyle = isActive ? '#083344' : g.cd > 0 ? '#64748b' : '#e0f2fe';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Active duration glowing progress arc
    if (isActive) {
      const aFrac = Math.max(0, Math.min(1, g.activeTimer / Math.max(0.1, g.maxActive)));
      ctx.strokeStyle = isRoadblock || isSlot
        ? '#fef08a'
        : isSpotlight || isChampagne || isThruster || isZeus
          ? '#ffffff'
          : isKillswitch
            ? '#67e8f9'
            : isFilibuster
              ? '#fca5a5'
              : '#e0f2fe';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 1.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * aFrac);
      ctx.stroke();
    }

    // Radial cooldown sweep + bold seconds countdown when cd > 0
    if (g.cd > 0) {
      const cdFrac = Math.max(0, Math.min(1, g.cd / Math.max(0.1, g.maxCd)));
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, r - 2, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cdFrac);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle =
        isRoadblock || isSpotlight || isFilibuster || isChampagne || isSlot
          ? 'rgba(250, 204, 21, 0.85)'
          : isThruster
            ? 'rgba(251, 146, 60, 0.90)'
            : isKillswitch
              ? 'rgba(244, 63, 94, 0.92)'
              : 'rgba(56, 189, 248, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cdFrac);
      ctx.stroke();

      const secLabel = `${Math.ceil(g.cd)}s`;
      ctx.font = '900 13px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 3.5;
      ctx.strokeText(secLabel, 0, 1);
      ctx.fillStyle =
        isRoadblock || isSpotlight || isFilibuster || isChampagne || isThruster || isSlot
          ? '#fef08a'
          : isKillswitch
            ? '#67e8f9'
            : '#bae6fd';
      ctx.fillText(secLabel, 0, 1);
    }

    ctx.restore(); // end scale

    // When active gadget VFX could cover the console, draw label/cooldown/cost pills ON TOP after drawComedyEffects so they are NEVER occluded!
    if (
      (isFilibuster && isActive) ||
      (isChampagne &&
        (isActive || engine.comedyEffects.some((fx) => (fx.kind as string) === 'champagneWave'))) ||
      (isThruster &&
        (isActive || engine.comedyEffects.some((fx) => (fx.kind as string) === 'thrusterBlast'))) ||
      (isKillswitch &&
        (isActive || engine.comedyEffects.some((fx) => (fx.kind as string) === 'killswitchGlitch'))) ||
      (isSlot &&
        (isActive || engine.comedyEffects.some((fx) => (fx.kind as string) === 'slotJackpot'))) ||
      (isZeus &&
        (isActive || engine.comedyEffects.some((fx) => (fx.kind as string) === 'zeusBolt')))
    ) {
      ctx.restore();
      return;
    }

    // Crisp Gadget Label Pill above the console (auto-sized for all 18 languages)
    const resolveGadgetLabel = (): string => {
      if (isRoadblock) return translate(engine.lang, 'canvas.roadblock');
      if (isSpotlight) {
        const s = translate(engine.lang, 'gadget.spotlight.short');
        if (s !== 'gadget.spotlight.short') return s;
        const n = translate(engine.lang, 'gadget.spotlight.name');
        return n !== 'gadget.spotlight.name' ? n : 'SPOTLIGHT';
      }
      if (isFilibuster) {
        const s = translate(engine.lang, 'gadget.filibuster.short');
        if (s !== 'gadget.filibuster.short') return s;
        const n = translate(engine.lang, 'gadget.filibuster.name');
        return n !== 'gadget.filibuster.name' ? n : 'FINE PRINT';
      }
      if (isChampagne) {
        const s = translate(engine.lang, 'gadget.champagne.short');
        if (s !== 'gadget.champagne.short') return s;
        const n = translate(engine.lang, 'gadget.champagne.name');
        return n !== 'gadget.champagne.name' ? n : 'CHAMPAGNE';
      }
      if (isThruster) {
        const s = translate(engine.lang, 'gadget.thruster.short');
        if (s !== 'gadget.thruster.short') return s;
        const n = translate(engine.lang, 'gadget.thruster.name');
        return n !== 'gadget.thruster.name' ? n : 'THRUSTER';
      }
      if (isKillswitch) {
        const s = translate(engine.lang, 'gadget.killswitch.short');
        if (s !== 'gadget.killswitch.short') return s;
        const n = translate(engine.lang, 'gadget.killswitch.name');
        return n !== 'gadget.killswitch.name' ? n : 'KILL-SWITCH';
      }
      if (isSlot) {
        const s = translate(engine.lang, 'gadget.slot.short');
        if (s !== 'gadget.slot.short') return s;
        const n = translate(engine.lang, 'gadget.slot.name');
        return n !== 'gadget.slot.name' ? n : 'SLOT';
      }
      if (isZeus) {
        const s = translate(engine.lang, 'gadget.zeus.short');
        if (s !== 'gadget.zeus.short') return s;
        const n = translate(engine.lang, 'gadget.zeus.name');
        return n !== 'gadget.zeus.name' ? n : 'ZEUS';
      }
      return translate(engine.lang, 'canvas.reboot');
    };
    const labelText = resolveGadgetLabel();
    const labelFont = '900 9.5px system-ui, -apple-system, sans-serif';
    ctx.font = labelFont;
    const pillW = Math.max(54, Math.min(126, Math.ceil(ctx.measureText(labelText).width) + 14));
    const pillH = 16;
    const pillY = -(r + 22) * scale;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.65)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = isRoadblock
      ? '#1c1917'
      : isSpotlight
        ? '#241838'
        : isFilibuster
          ? '#451a03'
          : isChampagne
            ? '#0c2340'
            : isThruster
              ? '#0f172a'
              : isKillswitch
                ? '#1e0b2e'
                : isSlot
                  ? '#450a0a'
                  : isZeus
                    ? '#0c2754'
                    : '#082f49';
    ctx.strokeStyle = isHover
      ? '#ffffff'
      : isRoadblock || isSlot
        ? '#facc15'
        : isSpotlight || isChampagne || isZeus
          ? '#fef08a'
          : isFilibuster
            ? '#eab308'
            : isThruster
              ? '#fb923c'
              : isKillswitch
                ? '#f43f5e'
                : '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle =
      isRoadblock || isSpotlight || isFilibuster || isChampagne || isThruster || isSlot
        ? '#fef08a'
        : isKillswitch
          ? '#67e8f9'
          : '#e0f2fe';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 0, pillY + pillH / 2 + 0.5, pillW - 8);

    // Price Badge ($45 / $30): gold when affordable & ready, dim red when short on gold
    const priceText = `$${g.cost}`;
    const priceFont = '900 10px monospace';
    ctx.font = priceFont;
    const priceW = Math.max(34, Math.ceil(ctx.measureText(priceText).width) + 10);
    const priceH = 15;
    const priceX = 16 * scale;
    const priceY = (r - 6) * scale;

    const shortGold = !canAfford;
    ctx.fillStyle =
      g.cd > 0
        ? '#1e293b'
        : shortGold
          ? '#450a0a'
          : '#451a03';
    ctx.strokeStyle =
      g.cd > 0
        ? '#64748b'
        : shortGold
          ? '#dc2626'
          : '#facc15';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(priceX - priceW / 2, priceY - priceH / 2, priceW, priceH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle =
      g.cd > 0
        ? '#94a3b8'
        : shortGold
          ? '#fca5a5'
          : '#fde047';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priceText, priceX, priceY + 0.5);

    ctx.restore();
  }

  private drawFurnaceOverheatSmoke(engine: GameEngine): void {
    if (!engine.waveActive) return;
    const rebootActive =
      engine.stageGadget?.kind === 'reboot' && engine.stageGadget.activeTimer > 0;
    const coolSuppress = rebootActive ? 0.2 : 1;
    const heatFactor = (0.48 + Math.min(1, engine.leakAlarm / 100) * 0.52) * coolSuppress;
    if (heatFactor <= 0.05) return;

    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    // Top server rack exhaust vent anchors along the upper server bays
    const vents: Array<{ x: number; y: number; phase: number }> = [
      { x: 164, y: 88, phase: 0.1 },
      { x: 432, y: 74, phase: 1.7 },
      { x: 640, y: 122, phase: 3.1 },
      { x: 884, y: 76, phase: 4.5 },
      { x: 1118, y: 84, phase: 2.3 },
    ];

    ctx.save();
    for (let v = 0; v < vents.length; v++) {
      const vent = vents[v];
      for (let p = 0; p < 3; p++) {
        const frac = (t * 0.34 + vent.phase * 0.27 + p * 0.333) % 1;
        const sx = vent.x + Math.sin(t * 1.4 + v * 2.1 + p * 1.6) * (6 + frac * 14);
        const sy = vent.y - frac * 54;
        const rad = 7 + frac * 14;
        const alpha = Math.sin(frac * Math.PI) * 0.3 * heatFactor;
        if (alpha <= 0.01) continue;

        const wispGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, rad);
        if (p === 1 || engine.leakAlarm >= 70) {
          wispGrad.addColorStop(0, `rgba(251, 146, 60, ${alpha * 0.72})`);
          wispGrad.addColorStop(0.5, `rgba(71, 85, 105, ${alpha * 0.85})`);
          wispGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        } else {
          wispGrad.addColorStop(0, `rgba(51, 65, 85, ${alpha * 0.95})`);
          wispGrad.addColorStop(0.55, `rgba(30, 41, 59, ${alpha * 0.6})`);
          wispGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        }
        ctx.fillStyle = wispGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawTowerPads(engine: GameEngine, ui: RenderUIState): void {
    const ctx = this.ctx;
    const stage = engine.getStage();
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';
    const pulse = 0.5 + 0.5 * Math.sin((engine.time > 0 ? engine.time : this.uiAnimTime) * 4.2);

    for (const pad of stage.pads) {
      const hasTower = engine.getTowerAtPad(pad.id);
      if (hasTower) continue;

      const isSelected = ui.selectedPadId === pad.id;
      const isHover = ui.hoveredPadId === pad.id;

      ctx.save();
      ctx.translate(pad.x, pad.y);

      // Stage 3/4/7/8/9: Subtle outer rim light around dark build pedestals so they pop cleanly
      if (isFurnace || isStudio || isMoon || isMeta || isCasino) {
        const padRim = isFurnace
          ? this.getGlowSprite(
              'pad-rim-furnace',
              64,
              [
                [0, 'rgba(56, 189, 248, 0.26)'],
                [0.65, 'rgba(37, 99, 235, 0.17)'],
                [1, 'rgba(15, 23, 42, 0)'],
              ],
              0.35
            )
          : isCasino
            ? this.getGlowSprite(
                'pad-rim-casino',
                64,
                [
                  [0, 'rgba(250, 204, 21, 0.30)'],
                  [0.62, 'rgba(245, 158, 11, 0.16)'],
                  [1, 'rgba(6, 78, 59, 0)'],
                ],
                0.35
              )
            : isMeta
              ? this.getGlowSprite(
                  'pad-rim-meta',
                  64,
                  [
                    [0, 'rgba(232, 121, 249, 0.30)'],
                    [0.58, 'rgba(34, 211, 238, 0.20)'],
                    [1, 'rgba(9, 7, 26, 0)'],
                  ],
                  0.35
                )
              : isMoon
                ? this.getGlowSprite(
                    'pad-rim-moon',
                    64,
                    [
                      [0, 'rgba(56, 189, 248, 0.28)'],
                      [0.62, 'rgba(245, 158, 11, 0.14)'],
                      [1, 'rgba(14, 23, 42, 0)'],
                    ],
                    0.35
                  )
                : this.getGlowSprite(
                    'pad-rim-studio',
                    64,
                    [
                      [0, 'rgba(251, 191, 36, 0.24)'],
                      [0.65, 'rgba(244, 63, 94, 0.14)'],
                      [1, 'rgba(25, 23, 41, 0)'],
                    ],
                    0.35
                  );
        if (padRim) {
          ctx.globalAlpha = 0.7 + pulse * 0.3;
          ctx.drawImage(padRim, -46, -24, 92, 52);
          ctx.globalAlpha = 1;
        }
      }

      // Soft ground shadow under stone/aerospace/neon-crystal/casino/olympus foundation
      ctx.fillStyle = isFurnace || isStudio || isMoon || isMeta || isCasino
        ? 'rgba(4, 8, 18, 0.60)'
        : isOlympus
          ? 'rgba(14, 116, 144, 0.26)'
          : isYacht
            ? 'rgba(6, 26, 46, 0.42)'
            : isCourt
              ? 'rgba(42, 32, 20, 0.36)'
              : isBridge
                ? 'rgba(20, 22, 14, 0.48)'
                : 'rgba(18, 32, 12, 0.42)';
      ctx.beginPath();
      ctx.ellipse(0, 7, 37, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Golden/cyan/magenta selection/hover aura
      if (isSelected || isHover) {
        ctx.strokeStyle = isSelected
          ? `rgba(250, 204, 21, ${0.7 + pulse * 0.3})`
          : isMeta
            ? 'rgba(240, 171, 252, 0.92)'
            : isFurnace || isMoon || isOlympus
              ? 'rgba(103, 232, 249, 0.88)'
              : 'rgba(254, 240, 138, 0.78)';
        ctx.lineWidth = isSelected ? 3.5 : 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 39, 21, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Beveled pad rim (walnut-gold casino poker rim / imperial marble-gold temple rim / etc.)
      ctx.fillStyle = isFurnace
        ? '#1e293b'
        : isMoon
          ? '#1e293b'
          : isMeta
            ? '#130c2e'
            : isCasino
              ? '#3b180c'
              : isOlympus
                ? '#eab308'
                : isStudio
                  ? '#2c223c'
                  : isYacht
                    ? '#0c2340'
                    : isCourt
                      ? '#7c5d36'
                      : isBridge
                        ? '#576071'
                        : '#64748b';
      ctx.strokeStyle =
        isFurnace || isStudio
          ? '#070b14'
          : isMeta
            ? '#22d3ee'
            : isMoon
              ? '#f59e0b'
              : isCasino
                ? '#eab308'
                : isOlympus
                  ? '#0284c7'
                  : isYacht
                    ? '#ca8a04'
                    : isCourt
                      ? '#3b2e20'
                      : '#1e293b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 3, 35, 18.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Sunlit / midnight-steel / soundstage / courthouse marble / yacht / titanium / neon crystal deck surface
      const grad = ctx.createLinearGradient(0, -18, 0, 18);
      if (isSelected) {
        grad.addColorStop(0, '#fef9c3');
        grad.addColorStop(1, '#facc15');
      } else if (isHover) {
        if (isMeta) {
          grad.addColorStop(0, '#fae8ff');
          grad.addColorStop(0.55, '#a855f7');
          grad.addColorStop(1, '#0891b2');
        } else if (isCasino) {
          grad.addColorStop(0, '#fef9c3');
          grad.addColorStop(0.5, '#10b981');
          grad.addColorStop(1, '#065f46');
        } else if (isOlympus) {
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.55, '#bae6fd');
          grad.addColorStop(1, '#fde047');
        } else if (isFurnace || isMoon) {
          grad.addColorStop(0, '#bae6fd');
          grad.addColorStop(1, '#0284c7');
        } else if (isStudio) {
          grad.addColorStop(0, '#fef08a');
          grad.addColorStop(1, '#d97706');
        } else if (isYacht) {
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(1, '#fde68a');
        } else {
          grad.addColorStop(0, '#fffdf7');
          grad.addColorStop(1, '#e2d7be');
        }
      } else if (isCasino) {
        // Plush deep-emerald velvet casino felt deck!
        grad.addColorStop(0, '#059669');
        grad.addColorStop(0.55, '#047857');
        grad.addColorStop(1, '#064e3b');
      } else if (isOlympus) {
        // Sunlit ivory-marble & celestial alabaster temple deck!
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.6, '#fefce8');
        grad.addColorStop(1, '#dbeafe');
      } else if (isMeta) {
        grad.addColorStop(0, '#3b1d6a');
        grad.addColorStop(0.52, '#22154d');
        grad.addColorStop(1, '#110b2e');
      } else if (isFurnace) {
        grad.addColorStop(0, '#4b6182');
        grad.addColorStop(1, '#2a3954');
      } else if (isMoon) {
        grad.addColorStop(0, '#64748b');
        grad.addColorStop(0.55, '#475569');
        grad.addColorStop(1, '#1e293b');
      } else if (isStudio) {
        grad.addColorStop(0, '#4c4364');
        grad.addColorStop(1, '#2b253d');
      } else if (isYacht) {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.6, '#f6efe0');
        grad.addColorStop(1, '#dfcfb2');
      } else if (isCourt) {
        grad.addColorStop(0, '#f8f2e4');
        grad.addColorStop(1, '#d6c5a3');
      } else if (isBridge) {
        grad.addColorStop(0, '#ddd6c5');
        grad.addColorStop(1, '#9ca3af');
      } else {
        grad.addColorStop(0, '#e2e8f0');
        grad.addColorStop(1, '#94a3b8');
      }
      ctx.fillStyle = grad;
      ctx.strokeStyle = isSelected
        ? '#a16207'
        : isMeta
          ? isHover
            ? '#ffffff'
            : 'rgba(232, 121, 249, 0.84)'
          : isCasino
            ? isHover
              ? '#fffbeb'
              : '#fde047'
            : isOlympus
              ? isHover
                ? '#0284c7'
                : '#eab308'
              : isFurnace || isMoon
                ? isHover
                  ? '#e0f2fe'
                  : isMoon
                    ? 'rgba(56, 189, 248, 0.78)'
                    : 'rgba(56, 189, 248, 0.65)'
                : isStudio
                  ? isHover
                    ? '#fef9c3'
                    : 'rgba(250, 204, 21, 0.68)'
                  : isYacht
                    ? isHover
                      ? '#0c2340'
                      : '#ca8a04'
                    : isCourt
                      ? '#6b4e2b'
                      : '#334155';
      ctx.lineWidth = isSelected ? 2.8 : 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 34, 17.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Carved stone / brass / aerospace / neon-crystal / casino poker-chip / temple marble facet notches around edge
      ctx.strokeStyle = isMeta
        ? 'rgba(103, 232, 249, 0.52)'
        : isCasino
          ? 'rgba(254, 240, 138, 0.68)'
          : isOlympus
            ? 'rgba(202, 138, 4, 0.52)'
            : isFurnace
              ? 'rgba(125, 211, 252, 0.34)'
              : isMoon
                ? 'rgba(251, 146, 60, 0.56)'
                : isStudio
                  ? 'rgba(253, 224, 71, 0.34)'
                  : isYacht
                    ? 'rgba(180, 124, 22, 0.45)'
                    : isCourt
                      ? 'rgba(120, 88, 46, 0.34)'
                      : 'rgba(51, 65, 85, 0.35)';
      ctx.lineWidth = isCasino ? 2.1 : 1.4;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 12);
        ctx.lineTo(Math.cos(a) * 33, Math.sin(a) * 16.8);
        ctx.stroke();
      }

      // Inner carved / aerospace / holographic / casino / temple docking ring
      ctx.strokeStyle = isSelected
        ? 'rgba(133, 77, 14, 0.55)'
        : isMeta
          ? 'rgba(34, 211, 238, 0.72)'
          : isCasino
            ? 'rgba(254, 240, 138, 0.78)'
            : isOlympus
              ? 'rgba(2, 132, 199, 0.62)'
              : isFurnace
                ? 'rgba(192, 132, 252, 0.48)'
                : isMoon
                  ? 'rgba(103, 232, 249, 0.65)'
                  : isStudio
                    ? 'rgba(251, 113, 133, 0.50)'
                    : isYacht
                      ? 'rgba(12, 35, 64, 0.55)'
                      : isCourt
                        ? 'rgba(161, 98, 7, 0.48)'
                        : 'rgba(71, 85, 105, 0.48)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 23, 11.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Crisp plus icon
      ctx.fillStyle = isSelected
        ? '#713f12'
        : isMeta
          ? isHover
            ? '#ffffff'
            : '#f0abfc'
          : isCasino
            ? isHover
              ? '#ffffff'
              : '#fef08a'
            : isOlympus
              ? isHover
                ? '#0284c7'
                : '#b45309'
              : isFurnace || isMoon
                ? isHover
                  ? '#ffffff'
                  : '#67e8f9'
                : isStudio
                  ? isHover
                    ? '#451a03'
                    : '#fde047'
                  : isYacht
                    ? isHover
                      ? '#ca8a04'
                      : '#0c2340'
                    : isCourt
                      ? isHover
                        ? '#451a03'
                        : '#6b4e2b'
                      : isHover
                        ? '#0f172a'
                        : '#475569';
      ctx.font = '900 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', 0, 1);

      ctx.restore();
    }
  }

  private drawRangesAndTargeting(engine: GameEngine, ui: RenderUIState): void {
    const ctx = this.ctx;
    const stage = engine.getStage();
    const animT = engine.time > 0 ? engine.time : this.uiAnimTime;

    // Subtle translucent golden-magenta PR Broadcast Aura ring for all active Hype Beacon towers!
    for (const tw of engine.towers) {
      if ((tw.type as string) !== 'beacon') continue;
      const isDisabled = (tw.jamTimer ?? 0) > 0 || getTowerFrozenTimer(tw) > 0;
      const isFocused = ui.selectedPadId === tw.padId || ui.hoveredPadId === tw.padId;
      if (isDisabled && !isFocused) continue;

      const stat = getTowerStat(tw.type, tw.level, tw.branch);
      const auraR = stat.range * (isTowerOverclocked(tw) ? 1.1 : 1);
      const pulse = 0.72 + 0.28 * Math.sin(animT * 3.4 + tw.id * 1.1);
      ctx.save();

      if (isFocused) {
        // Rich crisp golden-magenta PR Broadcast Aura ring + synergy tethers when selected or hovered!
        const auraGrad = ctx.createRadialGradient(tw.x, tw.y, 18, tw.x, tw.y, auraR);
        auraGrad.addColorStop(0, 'rgba(254, 240, 138, 0.05)');
        auraGrad.addColorStop(0.68, `rgba(232, 121, 249, ${0.10 * pulse})`);
        auraGrad.addColorStop(0.95, `rgba(250, 204, 21, ${0.18 * pulse})`);
        auraGrad.addColorStop(1, 'rgba(232, 121, 249, 0)');
        ctx.fillStyle = auraGrad;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, auraR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(240, 171, 252, ${0.84 * pulse})`;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([12, 8]);
        ctx.lineDashOffset = -animT * 28;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, auraR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.52 * pulse})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, auraR - 4, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp golden-magenta dashed broadcast tethers to every non-beacon tower boosted inside range!
        for (const other of engine.towers) {
          if (other.id === tw.id || (other.type as string) === 'beacon') continue;
          if (Math.hypot(other.x - tw.x, other.y - tw.y) > auraR + 4) continue;
          ctx.strokeStyle = `rgba(254, 240, 138, ${0.42 * pulse})`;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 5]);
          ctx.lineDashOffset = -animT * 26;
          ctx.beginPath();
          ctx.moveTo(tw.x, tw.y - 10);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else {
        // Gentle faint ambient golden-magenta broadcast pulse ring so active Beacons read effortlessly!
        const faintGrad = ctx.createRadialGradient(tw.x, tw.y, auraR * 0.55, tw.x, tw.y, auraR);
        faintGrad.addColorStop(0, 'rgba(232, 121, 249, 0)');
        faintGrad.addColorStop(0.86, `rgba(232, 121, 249, ${0.045 * pulse})`);
        faintGrad.addColorStop(1, `rgba(250, 204, 21, ${0.075 * pulse})`);
        ctx.fillStyle = faintGrad;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, auraR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(240, 171, 252, ${0.24 + 0.12 * pulse})`;
        ctx.lineWidth = 1.3;
        ctx.setLineDash([8, 12]);
        ctx.lineDashOffset = -animT * 14;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, auraR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Gentle faint expanding golden-magenta broadcast wave pulse inside aura
        const waveP = (animT * 0.42 + tw.id * 0.29) % 1;
        ctx.strokeStyle = `rgba(254, 240, 138, ${(1 - waveP) * 0.24})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, 26 + waveP * (auraR - 26), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Range preview for selected tower
    const preview = ui.previewRange ?? null;
    if (ui.selectedPadId) {
      const tw = engine.getTowerAtPad(ui.selectedPadId);
      if (tw) {
        const stat = getTowerStat(tw.type, tw.level, tw.branch);
        const isBeacon = (tw.type as string) === 'beacon';
        const effectiveRange =
          stat.range *
          (isTowerOverclocked(tw) ? 1.1 : 1) *
          (isBeacon ? 1 : getTowerBeaconRangeMult(tw));
        const dimmingForUpgrade =
          preview !== null && Math.hypot(preview.x - tw.x, preview.y - tw.y) < 8;
        ctx.save();
        if (!isBeacon) {
          const isArtillery = tw.type === 'artillery';
          ctx.strokeStyle = isArtillery
            ? dimmingForUpgrade
              ? 'rgba(249, 115, 22, 0.36)'
              : 'rgba(249, 115, 22, 0.82)'
            : dimmingForUpgrade
              ? 'rgba(56, 189, 248, 0.36)'
              : 'rgba(56, 189, 248, 0.8)';
          ctx.fillStyle = isArtillery ? 'rgba(249, 115, 22, 0.11)' : 'rgba(56, 189, 248, 0.10)';
          ctx.lineWidth = dimmingForUpgrade ? 1.6 : 2.2;
          ctx.beginPath();
          ctx.arc(tw.x, tw.y, effectiveRange, 0, Math.PI * 2);
          if (!dimmingForUpgrade) ctx.fill();
          ctx.stroke();
        }

        // @bot Scrapers Lv.3B speed-aura buff radius preview (185px)
        if (tw.type === 'barracks' && tw.level === 3 && tw.branch === 'b') {
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
          ctx.lineWidth = 2;
          ctx.setLineDash([7, 7]);
          ctx.lineDashOffset = -engine.time * 24;
          ctx.beginPath();
          ctx.arc(tw.x, tw.y, 185, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Rally flag for barracks
        if (tw.type === 'barracks') {
          this.drawRallyFlag(tw.rallyPoint.x, tw.rallyPoint.y, engine.time);
        }
        ctx.restore();
      }
    }

    // Live radial-menu hover range preview (build OR upgrade preview BEFORE spending gold!)
    if (preview && preview.range > 0) {
      this.drawPreviewRange(preview, stage, engine.lang);
    }

    // Active skill targeting reticle
    if (ui.targetingMode === 'rug' || ui.targetingMode === 'delete') {
      const isRug = ui.targetingMode === 'rug';
      const r = isRug ? 92 : 108;
      let tx = ui.mouseX;
      let ty = ui.mouseY;
      if (isRug) {
        const snapped = closestPointOnPaths(stage.sampledPaths, ui.mouseX, ui.mouseY);
        if (snapped.distToRoad < 95) {
          tx = snapped.x;
          ty = snapped.y;
        }
      }
      const color = isRug ? '#facc15' : '#ef4444';
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = isRug ? 'rgba(250, 204, 21, 0.16)' : 'rgba(239, 68, 68, 0.18)';
      ctx.lineWidth = 3;
      ctx.setLineDash([9, 6]);
      ctx.lineDashOffset = -engine.time * 34;
      ctx.beginPath();
      ctx.arc(tx, ty, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner crosshair
      ctx.setLineDash([]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tx - 12, ty);
      ctx.lineTo(tx + 12, ty);
      ctx.moveTo(tx, ty - 12);
      ctx.lineTo(tx, ty + 12);
      ctx.stroke();

      // Extra high-contrast warning if a VIP is inside 4 AM Delete blast (edge-clamped!)
      if (!isRug) {
        const vipRisk = engine.vips.some(
          (v) => !v.fleeing && Math.hypot(v.x - tx, v.y - ty) <= r + 12
        );
        if (vipRisk) {
          const warnText = translate(engine.lang, 'canvas.vipInBlast');
          const warnFont = '900 12px system-ui, -apple-system, sans-serif';
          const warnIconSize = 13.5;
          const warnGap = 5;
          ctx.font = warnFont;
          const warnW = Math.max(
            144,
            Math.min(
              LOGICAL_W - 24,
              Math.ceil(ctx.measureText(warnText).width + warnIconSize + warnGap) + 20
            )
          );
          const warnH = 24;
          const wx = Math.max(10, Math.min(LOGICAL_W - 10 - warnW, tx - warnW / 2));
          const wy = Math.max(58, Math.min(LOGICAL_H - 12 - warnH, ty - r - 30));
          ctx.fillStyle = '#7f1d1d';
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(wx, wy, warnW, warnH, 8);
          ctx.fill();
          ctx.stroke();
          this.drawCenteredIconLabel('alertTriangle', warnText, wx + warnW / 2, wy + warnH / 2, {
            iconSize: warnIconSize,
            iconColor: '#fde047',
            textColor: '#fef08a',
            font: warnFont,
            gap: warnGap,
            strokeWidth: 2.3,
            maxTextWidth: warnW - warnIconSize - warnGap - 16,
          });
        }
      }
      ctx.restore();
    } else if (ui.targetingMode === 'rally' && ui.rallyTowerId !== null) {
      const tw = engine.towers.find((t0) => t0.id === ui.rallyTowerId);
      if (tw) {
        const stat = getTowerStat(tw.type, tw.level, tw.branch);
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(tw.x, tw.y, stat.range, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        this.drawRallyFlag(ui.mouseX, ui.mouseY, engine.time);
        ctx.restore();
      }
    }
  }

  private drawRallyFlag(x: number, y: number, time: number): void {
    const ctx = this.ctx;
    const wave = Math.sin(time * 7) * 2.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 10, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -30);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(10, -28 + wave, 22, -23 + wave * 0.7);
    ctx.lineTo(0, -15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, -31, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawHeroGroundAuras(engine: GameEngine): void {
    const h = engine.hero;
    if (!h.alive) return;
    const heroId = getHeroId(h);
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;

    if (heroId === 'intern') {
      const auraR = 155;
      const buffedTowers = engine.towers.filter(
        (tw) => Math.hypot(tw.x - h.x, tw.y - h.y) <= auraR
      );
      const isMoving = Math.hypot(h.targetX - h.x, h.targetY - h.y) > 4;
      if (buffedTowers.length === 0 && !isMoving) return;

      const hasBuff = buffedTowers.length > 0;
      const pulse = 0.85 + 0.15 * Math.sin(t * 4.4);

      ctx.save();
      // Subtle translucent warm-amber Overtime Coffee Aura ring (155px)
      const auraGrad = ctx.createRadialGradient(h.x, h.y, 18, h.x, h.y, auraR);
      auraGrad.addColorStop(0, `rgba(254, 243, 199, ${hasBuff ? 0.08 : 0.03})`);
      auraGrad.addColorStop(0.74, `rgba(245, 158, 11, ${hasBuff ? 0.09 * pulse : 0.035})`);
      auraGrad.addColorStop(0.96, `rgba(217, 119, 6, ${hasBuff ? 0.16 * pulse : 0.06})`);
      auraGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(h.x, h.y, auraR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = hasBuff
        ? `rgba(251, 191, 36, ${0.58 * pulse})`
        : 'rgba(251, 191, 36, 0.28)';
      ctx.lineWidth = hasBuff ? 2.1 : 1.4;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -t * 24;
      ctx.beginPath();
      ctx.arc(h.x, h.y, auraR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Highlight every buffed tower within 155px with a crisp warm-amber coffee speed ring & subtle dashed tether
      for (const tw of buffedTowers) {
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.26 * pulse})`;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -t * 28;
        ctx.beginPath();
        ctx.moveTo(h.x, h.y - 6);
        ctx.lineTo(tw.x, tw.y + 4);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = `rgba(245, 158, 11, ${0.14 * pulse})`;
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.78 * pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(tw.x, tw.y + 6, 36, 18.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    } else if ((heroId === 'pr_queen' || heroId === 'vc_whale') && h.stance === 'vip') {
      // Wide glamorous golden VIP charm aura ring when PR Queen or VC Whale (2.5x VIP!) is escorting a VIP!
      const isWhale = heroId === 'vc_whale';
      const charmR = isWhale ? 104 : 120;
      const pulse = 0.82 + 0.18 * Math.sin(t * 4.8);
      ctx.save();
      const charmGrad = ctx.createRadialGradient(h.x, h.y, 20, h.x, h.y, charmR);
      charmGrad.addColorStop(0, 'rgba(254, 249, 195, 0.09)');
      charmGrad.addColorStop(0.72, `rgba(250, 204, 21, ${0.10 * pulse})`);
      charmGrad.addColorStop(
        0.95,
        isWhale ? `rgba(16, 185, 129, ${0.16 * pulse})` : `rgba(34, 211, 238, ${0.14 * pulse})`
      );
      charmGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = charmGrad;
      ctx.beginPath();
      ctx.arc(h.x, h.y, charmR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isWhale
        ? `rgba(250, 204, 21, ${0.62 * pulse})`
        : `rgba(253, 224, 71, ${0.52 * pulse})`;
      ctx.lineWidth = isWhale ? 2.0 : 1.8;
      ctx.setLineDash([8, 8]);
      ctx.lineDashOffset = -t * 22;
      ctx.beginPath();
      ctx.arc(h.x, h.y, charmR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  }

  private drawCastle(engine: GameEngine): void {
    const ctx = this.ctx;
    const stage = engine.getStage();
    const theme = getRoadTheme(stage);
    const isBridge = theme === 'bridge';
    const isFurnace = theme === 'furnace';
    const isStudio = theme === 'studio';
    const isCourt = theme === 'court';
    const isYacht = theme === 'yacht';
    const isMoon = theme === 'moon';
    const isMeta = theme === 'meta';
    const isCasino = theme === 'casino';
    const isOlympus = theme === 'olympus';
    const animT = engine.time > 0 ? engine.time : this.uiAnimTime;
    const img = assets.get('castle-t3');
    const maxLives = Math.max(1, engine.maxLives);
    const hpRatio = engine.lives / maxLives;
    const isDamaged = engine.lives < maxLives && (engine.lives <= 13 || hpRatio <= 0.65);
    const isCritical = engine.lives < maxLives && (engine.lives <= 6 || hpRatio <= 0.3);

    ctx.save();
    ctx.translate(stage.castlePos.x, stage.castlePos.y);

    // Stage 4 (Studio Backlot): Warm theatrical golden-rose stage rim glow under the castle
    if (isStudio) {
      const pulse = 0.8 + 0.2 * Math.sin(animT * 2.2);
      const stageHalo = ctx.createRadialGradient(2, 54, 18, 2, 54, 136);
      stageHalo.addColorStop(0, `rgba(254, 240, 138, ${0.30 * pulse})`);
      stageHalo.addColorStop(0.5, `rgba(244, 63, 94, ${0.18 * pulse})`);
      stageHalo.addColorStop(1, 'rgba(25, 23, 41, 0)');
      ctx.fillStyle = stageHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 136, 52, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (isYacht) {
      // Stage 6 (Sunset IPO Yacht): Warm golden-champagne deck glow beneath the yacht penthouse fortress
      const pulse = 0.82 + 0.18 * Math.sin(animT * 2.0);
      const yachtHalo = ctx.createRadialGradient(2, 54, 18, 2, 54, 134);
      yachtHalo.addColorStop(0, `rgba(254, 240, 138, ${0.26 * pulse})`);
      yachtHalo.addColorStop(0.55, `rgba(56, 189, 248, ${0.12 * pulse})`);
      yachtHalo.addColorStop(1, 'rgba(12, 35, 64, 0)');
      ctx.fillStyle = yachtHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 134, 50, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (isMoon) {
      // Stage 7 (Midnight Rocket Launchpad): Aerospace cyan-and-amber launch-bay perimeter glow beneath castle!
      const pulse = 0.8 + 0.2 * Math.sin(animT * 2.6);
      const moonHalo = ctx.createRadialGradient(2, 54, 18, 2, 54, 144);
      moonHalo.addColorStop(0, `rgba(56, 189, 248, ${0.34 * pulse})`);
      moonHalo.addColorStop(0.5, `rgba(249, 115, 22, ${0.16 * pulse})`);
      moonHalo.addColorStop(1, 'rgba(14, 23, 42, 0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 144, 54, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.46 * pulse})`;
      ctx.lineWidth = 1.9;
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -animT * 20;
      ctx.beginPath();
      ctx.ellipse(4, 55, 114, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (isMeta) {
      // Stage 8 (Metaverse Sanctuary): Holographic neon cyan-magenta cyber-nexus floor halo beneath castle!
      const pulse = 0.8 + 0.2 * Math.sin(animT * 2.8);
      const metaHalo = ctx.createRadialGradient(2, 54, 18, 2, 54, 148);
      metaHalo.addColorStop(0, `rgba(232, 121, 249, ${0.34 * pulse})`);
      metaHalo.addColorStop(0.5, `rgba(34, 211, 238, ${0.22 * pulse})`);
      metaHalo.addColorStop(1, 'rgba(9, 7, 26, 0)');
      ctx.fillStyle = metaHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 148, 56, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.52 * pulse})`;
      ctx.lineWidth = 2.0;
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -animT * 24;
      ctx.beginPath();
      ctx.ellipse(4, 55, 116, 44, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (isCasino) {
      // Stage 9 (Vegas IPO Casino): Warm high-roller champagne-gold & emerald penthouse halo beneath castle!
      const pulse = 0.82 + 0.18 * Math.sin(animT * 2.5);
      const casHalo = ctx.createRadialGradient(2, 54, 18, 2, 54, 144);
      casHalo.addColorStop(0, `rgba(254, 240, 138, ${0.34 * pulse})`);
      casHalo.addColorStop(0.5, `rgba(220, 38, 38, ${0.18 * pulse})`);
      casHalo.addColorStop(0.82, `rgba(16, 185, 129, ${0.14 * pulse})`);
      casHalo.addColorStop(1, 'rgba(6, 78, 59, 0)');
      ctx.fillStyle = casHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 144, 54, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.52 * pulse})`;
      ctx.lineWidth = 2.0;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -animT * 20;
      ctx.beginPath();
      ctx.ellipse(4, 55, 114, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (isOlympus) {
      // Stage 10 (Cloud Olympus): Radiant celestial golden-azure cloud temple halo beneath castle!
      const pulse = 0.84 + 0.16 * Math.sin(animT * 2.3);
      const olyHalo = ctx.createRadialGradient(2, 54, 18, 2, 54, 148);
      olyHalo.addColorStop(0, `rgba(255, 253, 224, ${0.40 * pulse})`);
      olyHalo.addColorStop(0.52, `rgba(125, 211, 252, ${0.22 * pulse})`);
      olyHalo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = olyHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 148, 56, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.54 * pulse})`;
      ctx.lineWidth = 1.9;
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -animT * 18;
      ctx.beginPath();
      ctx.ellipse(4, 55, 116, 44, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Stage 3 (4 AM Server Furnace): Extra cool cyan/violet server-glow reflection halo on the ground beneath the castle!
    if (isFurnace) {
      const pulse = 0.8 + 0.2 * Math.sin(animT * 2.5);
      // Wide outer neon-violet floor reflection
      const outerHalo = ctx.createRadialGradient(2, 54, 24, 2, 54, 146);
      outerHalo.addColorStop(0, `rgba(34, 211, 238, ${0.34 * pulse})`);
      outerHalo.addColorStop(0.45, `rgba(139, 92, 246, ${0.26 * pulse})`);
      outerHalo.addColorStop(0.78, `rgba(59, 130, 246, ${0.12 * pulse})`);
      outerHalo.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.ellipse(2, 54, 146, 58, 0, 0, Math.PI * 2);
      ctx.fill();

      // Inner electric-cyan server-glow reflection ring hugging the castle base
      const innerHalo = ctx.createRadialGradient(4, 54, 10, 4, 54, 110);
      innerHalo.addColorStop(0, `rgba(103, 232, 249, ${0.40 * pulse})`);
      innerHalo.addColorStop(0.58, `rgba(56, 189, 248, ${0.20 * pulse})`);
      innerHalo.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = innerHalo;
      ctx.beginPath();
      ctx.ellipse(4, 54, 112, 43, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbiting holographic circuit rim on the fortress foundation
      ctx.save();
      ctx.strokeStyle = `rgba(103, 232, 249, ${0.42 * pulse})`;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -animT * 18;
      ctx.beginPath();
      ctx.ellipse(4, 55, 114, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Ground shadow
    ctx.fillStyle = isFurnace || isStudio || isMoon || isMeta || isCasino
      ? 'rgba(4, 8, 20, 0.60)'
      : isOlympus
        ? 'rgba(14, 116, 144, 0.24)'
        : isYacht
          ? 'rgba(8, 28, 52, 0.40)'
          : isCourt
            ? 'rgba(42, 32, 18, 0.34)'
            : isBridge
              ? 'rgba(12, 16, 28, 0.48)'
              : 'rgba(15, 23, 42, 0.38)';
    ctx.beginPath();
    ctx.ellipse(6, 56, 102, 37, 0, 0, Math.PI * 2);
    ctx.fill();

    if (img) {
      const w = 225;
      const h = (img.height / img.width) * w;
      ctx.drawImage(img, -w / 2, 58 - h, w, h);
    } else {
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      ctx.fillRect(-70, -90, 140, 145);
      ctx.strokeRect(-70, -90, 140, 145);
    }

    // Stage 2 (EU Audit Canyon), Stage 4 (Studio), & Stage 9 (Casino): Warm amber/stage window glow!
    if (isBridge || isStudio || isCasino) {
      this.drawCastleTwilightWindowGlow(engine, isCritical);
    } else if (isFurnace || isMoon) {
      // Stage 3 & Stage 7: Electric cyan & neon midnight telemetry glow!
      this.drawCastleMidnightServerGlow(engine, isCritical);
    }

    // Dynamic Castle Damage States: wall cracks, server window flicker, smoke puffs & electrical sparks
    if (isDamaged) {
      this.drawCastleDamageOverlay(engine, isCritical);
    }

    // Subtle animated cyan pulse waves radiating from the castle satellite dish (top-right)
    const dishX = 48;
    const dishY = -148;
    const dishSputter = isCritical && hash01(Math.floor(engine.time * 12) + 77) < 0.45;
    if (!dishSputter) {
      for (let i = 0; i < 2; i++) {
        const wf = (animT * 0.85 + i * 0.5) % 1;
        ctx.strokeStyle =
          engine.signFlipTimer > 0
            ? `rgba(232, 121, 249, ${(1 - wf) * 0.85})`
            : isCritical
              ? `rgba(251, 146, 60, ${(1 - wf) * 0.68})`
              : isFurnace
                ? i % 2 === 0
                  ? `rgba(34, 211, 238, ${(1 - wf) * 0.72})`
                  : `rgba(192, 132, 252, ${(1 - wf) * 0.68})`
                : `rgba(56, 189, 248, ${(1 - wf) * 0.45})`;
        ctx.lineWidth = isFurnace ? 2.4 : 2;
        ctx.beginPath();
        ctx.arc(dishX + 8, dishY - 6, 8 + wf * 24, -Math.PI * 0.68, Math.PI * 0.08);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Dynamic Rooftop "No Telemetry. Full Stop.™" Trapdoor with Mechanical Gears & Purple Glow!
    ctx.save();
    ctx.translate(stage.castleSignPos.x, stage.castleSignPos.y);

    const flipAmt = Math.min(1, engine.signFlipTimer * 1.4);
    if (flipAmt > 0.03) {
      const glowPulse = 0.72 + 0.28 * Math.sin(engine.time * 14);

      // Ambient purple energy radiance spilling out of the open rooftop vault
      const aura = ctx.createRadialGradient(0, -4, 8, 0, -6, 92 * flipAmt);
      aura.addColorStop(0, `rgba(232, 121, 249, ${0.58 * flipAmt * glowPulse})`);
      aura.addColorStop(0.55, `rgba(147, 51, 234, ${0.32 * flipAmt})`);
      aura.addColorStop(1, 'rgba(88, 28, 135, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.ellipse(0, -4, 92 * flipAmt, 52 * flipAmt, 0, 0, Math.PI * 2);
      ctx.fill();

      // Recessed dark steel trapdoor vault housing
      ctx.save();
      ctx.fillStyle = '#1e0538';
      ctx.strokeStyle = '#e879f9';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-72, -22, 144, 38, 7);
      ctx.fill();
      ctx.stroke();

      // Clip inside trapdoor bay so spinning gears stay crisply seated inside
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(-70, -20, 140, 34, 6);
      ctx.clip();

      // Inner neon violet core glow
      const coreGrad = ctx.createLinearGradient(0, -20, 0, 14);
      coreGrad.addColorStop(0, `rgba(192, 132, 252, ${0.42 * glowPulse})`);
      coreGrad.addColorStop(0.5, 'rgba(88, 28, 135, 0.92)');
      coreGrad.addColorStop(1, 'rgba(30, 5, 56, 0.98)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(-70, -20, 140, 34);

      // 3 interlocking rotating mechanical gears!
      this.drawGear(-44, -2, 15, 10, 8, engine.time * 3.8, '#94a3b8', '#c084fc');
      this.drawGear(-20, 3, 11, 7, 7, -engine.time * 5.2 + 0.3, '#cbd5e1', '#f0abfc');
      this.drawGear(44, -2, 15, 10, 8, -engine.time * 3.8, '#94a3b8', '#c084fc');
      this.drawGear(21, -5, 10, 6.5, 6, engine.time * 5.6, '#fde047', '#a855f7');

      // Rising purple telemetry data sparks inside the vault
      for (let s = 0; s < 5; s++) {
        const sf = (engine.time * 2.2 + s * 0.21) % 1;
        const sx = -48 + s * 24 + Math.sin(engine.time * 7 + s) * 4;
        const sy = 12 - sf * 32;
        ctx.fillStyle = `rgba(245, 208, 254, ${(1 - sf) * 0.9})`;
        ctx.fillRect(sx - 1.5, sy - 3, 3, 6);
      }
      ctx.restore();

      // Riveted steel corner bolts + status banner
      const ingestLabel = translate(engine.lang, 'canvas.ingestActive');
      this.drawCenteredIconLabel('zap', ingestLabel, 2, -3, {
        iconSize: 11,
        iconColor: '#fde047',
        textColor: '#f5d0fe',
        font: 'bold 9.5px system-ui, -apple-system, monospace',
        gap: 4,
        strokeWidth: 2.3,
        textStrokeColor: '#2e1065',
        textStrokeWidth: 2.6,
        textOffsetY: 0,
        maxTextWidth: 112,
      });

      // Blinking recording indicator LED
      if (Math.sin(engine.time * 18) > 0) {
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(-62, -13, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Visible brass mechanical hinges connecting vault to the flipping billboard
      ctx.fillStyle = '#ca8a04';
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 1.6;
      for (const hx of [-54, 54]) {
        ctx.beginPath();
        ctx.roundRect(hx - 4, -24 - flipAmt * 14, 8, 10 + flipAmt * 14, 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Broken mounting wire & sparking bracket when critical (lives <= 6) OR high leak alarm (>= 80)!
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const isAlarmFailing = engine.leakAlarm >= 80;
    const isSignFailing = isCritical || isAlarmFailing;
    const glitchStep = Math.floor(t * 16);
    const glitchRoll = hash01(glitchStep * 13.7 + 4.1);
    const alarmDropRoll = hash01(Math.floor(t * 6.5) * 23.7 + 9.3);
    const signFlickerDim = isSignFailing && glitchRoll < 0.22;
    const signShortAmber = isSignFailing && glitchRoll >= 0.22 && glitchRoll < 0.44;
    const signShortViolet = isAlarmFailing && glitchRoll >= 0.44 && glitchRoll < 0.62;
    const noWordOut = isSignFailing && hash01(Math.floor(t * 7) * 19.3) < 0.34;
    const teleDropOut = isAlarmFailing && alarmDropRoll < 0.46;

    if (isSignFailing && flipAmt < 0.12) {
      // Snapped dangling wire & crackling amber/violet electric sparks jumping off the broken corner!
      const brokenCornerX = isAlarmFailing ? -66 : 58;
      const brokenCornerY = isAlarmFailing ? -16 : -14;
      const wireDir = isAlarmFailing ? -1 : 1;

      ctx.save();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(brokenCornerX - wireDir * 2, -24);
      ctx.quadraticCurveTo(
        brokenCornerX + wireDir * 8,
        -10,
        brokenCornerX + wireDir * 3 + Math.sin(t * 9.5) * 3.2,
        4
      );
      ctx.stroke();

      // Crackling jagged amber + violet electric arcs jumping off the broken corner
      if (isAlarmFailing) {
        const arcPulse = (t * 4.2) % 1;
        if (arcPulse < 0.72) {
          for (let a = 0; a < 2; a++) {
            const baseAng = -2.35 + a * 1.15 + hash01(glitchStep * 3 + a) * 0.45;
            const len = 14 + hash01(glitchStep * 7 + a) * 16;
            const midX = brokenCornerX + Math.cos(baseAng + 0.28) * (len * 0.52);
            const midY = brokenCornerY + Math.sin(baseAng + 0.28) * (len * 0.52);
            const endX = brokenCornerX + Math.cos(baseAng) * len;
            const endY = brokenCornerY + Math.sin(baseAng) * len;
            ctx.strokeStyle = a === 0 ? '#c084fc' : '#fbbf24';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(brokenCornerX, brokenCornerY);
            ctx.lineTo(midX, midY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Snapping amber & violet electrical spark streaks jumping off the broken mount
      const spPhase = (t * 3.3) % 1;
      if (spPhase < 0.62) {
        for (let k = 0; k < 5; k++) {
          const ang = (isAlarmFailing ? 2.1 : -0.3) + k * 0.58 + hash01(glitchStep + k) * 0.35;
          const dist = 5 + spPhase * 30;
          const sx = brokenCornerX + Math.cos(ang) * dist;
          const sy = brokenCornerY + Math.sin(ang) * dist + spPhase * spPhase * 18;
          ctx.strokeStyle =
            isAlarmFailing && k % 3 === 1
              ? '#e879f9'
              : k % 2 === 0
                ? '#fb923c'
                : '#fef08a';
          ctx.lineWidth = 2.1 * (1 - spPhase * 0.85);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - Math.cos(ang) * 5.5, sy - Math.sin(ang) * 5.5);
          ctx.stroke();
        }
        this.drawFourPointStar(
          brokenCornerX,
          brokenCornerY,
          7 * (1 - spPhase * 0.65),
          isAlarmFailing && glitchStep % 2 === 0 ? '#e879f9' : '#fde047'
        );
      }
      ctx.restore();
    }

    // Hinged signboard lifts & tilts back when stealing, OR tilts -5.5deg with unstable wobble at leakAlarm >= 80!
    const alarmTiltRad = -5.5 * (Math.PI / 180);
    const brokenTilt = isAlarmFailing
      ? alarmTiltRad + Math.sin(t * 7.6) * 0.017 + (glitchRoll < 0.16 ? -0.026 : 0)
      : isCritical
        ? 0.135 + (glitchRoll < 0.14 ? 0.045 : Math.sin(t * 5.2) * 0.015)
        : 0;
    const brokenDropY = isAlarmFailing ? 4 : isCritical ? 6 : 0;
    const glitchShiftX = isSignFailing && glitchRoll < 0.14 ? (glitchStep % 2 === 0 ? 2.6 : -2.6) : 0;

    ctx.translate(glitchShiftX, -flipAmt * 36 + brokenDropY);
    ctx.rotate(flipAmt * 0.22 + brokenTilt);

    // Underside metal thickness edge when lifted
    if (flipAmt > 0.05) {
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-78, -18, 156, 36, 7);
      ctx.fill();
      ctx.stroke();
    }

    // Neon glow halo behind healthy or glitching billboard
    if (isSignFailing) {
      ctx.fillStyle = signShortViolet
        ? 'rgba(192, 132, 252, 0.28)'
        : signShortAmber
          ? 'rgba(249, 115, 22, 0.26)'
          : signFlickerDim
            ? 'rgba(15, 23, 42, 0.1)'
            : 'rgba(52, 211, 153, 0.22)';
      ctx.beginPath();
      ctx.roundRect(-82, -26, 164, 44, 10);
      ctx.fill();
    }

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle =
      flipAmt > 0.1
        ? '#a855f7'
        : isSignFailing
          ? signFlickerDim
            ? '#065f46'
            : signShortViolet
              ? '#e879f9'
              : signShortAmber
                ? '#fb923c'
                : '#34d399'
          : '#34d399';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-78, -22, 156, 36, 7);
    ctx.fill();
    ctx.stroke();

    // Subtle glass crack across broken billboard face
    if (isSignFailing) {
      ctx.strokeStyle = isAlarmFailing ? 'rgba(245, 208, 254, 0.52)' : 'rgba(226, 232, 240, 0.42)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      if (isAlarmFailing) {
        ctx.moveTo(-66, -21);
        ctx.lineTo(-52, -8);
        ctx.lineTo(-61, 4);
        ctx.lineTo(-48, 13);
        ctx.moveTo(-52, -8);
        ctx.lineTo(-36, -2);
      } else {
        ctx.moveTo(26, -21);
        ctx.lineTo(18, -7);
        ctx.lineTo(31, 4);
        ctx.lineTo(24, 13);
        ctx.moveTo(18, -7);
        ctx.lineTo(8, -1);
      }
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    if (isSignFailing) {
      // Satirical glitchy flickering neon: drops out letters ("No Tele..." / "Fu1l St0p") or shorts out "No"!
      ctx.font = 'bold 11px monospace';
      if (glitchRoll < 0.2) {
        // Chromatic RGB/violet glitch ghost
        ctx.fillStyle = isAlarmFailing ? 'rgba(232, 121, 249, 0.6)' : 'rgba(244, 63, 94, 0.55)';
        ctx.fillText(teleDropOut ? 'No Tele...' : 'No Telemetry.', -2.2, -7);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.fillText(teleDropOut ? 'No Tele...' : 'No Telemetry.', 2.2, -7);
      }
      if (teleDropOut) {
        // Flickering letter dropout: "No Tele..." with dead neon ghost behind
        ctx.fillStyle = 'rgba(52, 211, 153, 0.18)';
        ctx.fillText('No Telemetry.', 0, -7);
        ctx.fillStyle = signFlickerDim
          ? '#065f46'
          : signShortViolet
            ? '#f0abfc'
            : signShortAmber
              ? '#fde047'
              : '#34d399';
        ctx.fillText('No Tele...', -8, -7);
      } else if (noWordOut) {
        // Draw dimmed "No " + blazing neon "Telemetry." seamlessly aligned
        const fullW = ctx.measureText('No Telemetry.').width;
        const noW = ctx.measureText('No ').width;
        const startX = -fullW / 2;
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(52, 211, 153, 0.2)';
        ctx.fillText('No ', startX, -7);
        ctx.fillStyle = signShortViolet ? '#f0abfc' : signShortAmber ? '#fde047' : '#34d399';
        ctx.fillText('Telemetry.', startX + noW, -7);
        ctx.textAlign = 'center';
      } else {
        ctx.fillStyle = signFlickerDim
          ? '#065f46'
          : signShortViolet
            ? '#f0abfc'
            : signShortAmber
              ? '#fde047'
              : '#34d399';
        ctx.fillText('No Telemetry.', 0, -7);
      }

      const garbleBottom = isAlarmFailing ? alarmDropRoll < 0.68 || signShortAmber : signShortAmber;
      ctx.fillStyle = signFlickerDim
        ? '#475569'
        : signShortViolet
          ? '#e9d5ff'
          : garbleBottom
            ? '#fde68a'
            : '#e2e8f0';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(garbleBottom ? 'Fu1l St0p' : 'Full Stop.™', 0, 7);

      // Brief horizontal electric scanline tear on severe glitch beat
      if (glitchRoll < 0.16) {
        ctx.fillStyle = isAlarmFailing ? 'rgba(232, 121, 249, 0.5)' : 'rgba(251, 146, 60, 0.45)';
        ctx.fillRect(-74, -4, 148, 2.2);
      }
    } else {
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('No Telemetry.', 0, -7);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('Full Stop.™', 0, 7);
    }
    ctx.restore();
  }

  private drawCastleTwilightWindowGlow(engine: GameEngine, isCritical: boolean): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const breath = (0.86 + 0.14 * Math.sin(t * 2.4)) * (isCritical ? 0.65 : 1);

    ctx.save();

    // Warm golden-amber twilight glow emanating from Silicon Valley Fortress server & office windows
    const serverWindows: Array<{ x: number; y: number; w: number; h: number; glowR: number }> = [
      { x: -24, y: -82, w: 17, h: 41, glowR: 40 }, // Left upper server rack
      { x: 38, y: -79, w: 17, h: 40, glowR: 40 },  // Right upper server rack
      { x: -3, y: -9, w: 65, h: 40, glowR: 72 },   // Big lower startup office glass window
      { x: 73, y: -5, w: 15, h: 30, glowR: 34 },   // Far-right lower server rack
    ];

    for (const win of serverWindows) {
      const cx = win.x + win.w * 0.5;
      const cy = win.y + win.h * 0.5;

      // Soft warm amber light bloom radiating onto surrounding twilight stone masonry
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, win.glowR);
      halo.addColorStop(0, `rgba(253, 224, 71, ${0.32 * breath})`);
      halo.addColorStop(0.45, `rgba(251, 191, 36, ${0.18 * breath})`);
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, win.glowR, 0, Math.PI * 2);
      ctx.fill();

      // Warm golden-amber interior tint inside the glass window panes
      const pane = ctx.createLinearGradient(win.x, win.y, win.x, win.y + win.h);
      pane.addColorStop(0, `rgba(254, 240, 138, ${0.3 * breath})`);
      pane.addColorStop(0.6, `rgba(251, 191, 36, ${0.22 * breath})`);
      pane.addColorStop(1, `rgba(245, 158, 11, ${0.14 * breath})`);
      ctx.fillStyle = pane;
      ctx.beginPath();
      ctx.roundRect(win.x, win.y, win.w, win.h, 3);
      ctx.fill();
    }

    // Small glowing amber turret lancet windows flanking left & right battlements
    const lancets: Vec2[] = [
      { x: -67, y: -55 },
      { x: -53, y: -55 },
      { x: 69, y: -47 },
      { x: 89, y: -47 },
    ];
    for (const lc of lancets) {
      const lg = ctx.createRadialGradient(lc.x, lc.y, 1, lc.x, lc.y, 16);
      lg.addColorStop(0, `rgba(254, 240, 138, ${0.42 * breath})`);
      lg.addColorStop(0.5, `rgba(251, 191, 36, ${0.18 * breath})`);
      lg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lc.x, lc.y, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // Warm light spill pooling on the stone courtyard right in front of the office window
    const spill = ctx.createRadialGradient(28, 42, 6, 28, 46, 78);
    spill.addColorStop(0, `rgba(251, 191, 36, ${0.22 * breath})`);
    spill.addColorStop(0.6, `rgba(245, 158, 11, ${0.08 * breath})`);
    spill.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = spill;
    ctx.beginPath();
    ctx.ellipse(28, 46, 78, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  private drawCastleMidnightServerGlow(engine: GameEngine, isCritical: boolean): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const breath = (0.84 + 0.16 * Math.sin(t * 2.8)) * (isCritical ? 0.68 : 1);

    ctx.save();

    // Cool cyan & neon-violet server-rack windows glowing at 4:00 AM
    const serverWindows: Array<{
      x: number;
      y: number;
      w: number;
      h: number;
      glowR: number;
      violet: boolean;
    }> = [
      { x: -24, y: -82, w: 17, h: 41, glowR: 42, violet: false },
      { x: 38, y: -79, w: 17, h: 40, glowR: 42, violet: true },
      { x: -3, y: -9, w: 65, h: 40, glowR: 78, violet: false },
      { x: 73, y: -5, w: 15, h: 30, glowR: 36, violet: true },
    ];

    for (let idx = 0; idx < serverWindows.length; idx++) {
      const win = serverWindows[idx];
      const cx = win.x + win.w * 0.5;
      const cy = win.y + win.h * 0.5;

      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, win.glowR);
      if (win.violet) {
        halo.addColorStop(0, `rgba(232, 121, 249, ${0.34 * breath})`);
        halo.addColorStop(0.45, `rgba(168, 85, 247, ${0.20 * breath})`);
        halo.addColorStop(1, 'rgba(109, 40, 217, 0)');
      } else {
        halo.addColorStop(0, `rgba(103, 232, 249, ${0.36 * breath})`);
        halo.addColorStop(0.45, `rgba(34, 211, 238, ${0.20 * breath})`);
        halo.addColorStop(1, 'rgba(14, 165, 233, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, win.glowR, 0, Math.PI * 2);
      ctx.fill();

      const pane = ctx.createLinearGradient(win.x, win.y, win.x, win.y + win.h);
      if (win.violet) {
        pane.addColorStop(0, `rgba(245, 208, 254, ${0.28 * breath})`);
        pane.addColorStop(0.6, `rgba(192, 132, 252, ${0.22 * breath})`);
        pane.addColorStop(1, `rgba(139, 92, 246, ${0.14 * breath})`);
      } else {
        pane.addColorStop(0, `rgba(207, 250, 254, ${0.30 * breath})`);
        pane.addColorStop(0.6, `rgba(56, 189, 248, ${0.22 * breath})`);
        pane.addColorStop(1, `rgba(14, 165, 233, ${0.14 * breath})`);
      }
      ctx.fillStyle = pane;
      ctx.beginPath();
      ctx.roundRect(win.x, win.y, win.w, win.h, 3);
      ctx.fill();

      // Tiny blinking 4:00 AM server-rack activity LEDs inside vertical racks
      if (win.w < 24) {
        for (let row = 0; row < 4; row++) {
          const on = Math.sin(t * (5.5 + idx) + row * 2.1) > -0.2;
          if (!on) continue;
          ctx.fillStyle = row % 2 === 0 ? '#67e8f9' : '#f0abfc';
          ctx.beginPath();
          ctx.arc(win.x + 5 + (row % 2) * 5, win.y + 7 + row * 7.5, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Cool cyan/violet lancet glows flanking castle turrets
    const lancets: Array<{ x: number; y: number; violet: boolean }> = [
      { x: -67, y: -55, violet: false },
      { x: -53, y: -55, violet: true },
      { x: 69, y: -47, violet: false },
      { x: 89, y: -47, violet: true },
    ];
    for (const lc of lancets) {
      const lg = ctx.createRadialGradient(lc.x, lc.y, 1, lc.x, lc.y, 18);
      lg.addColorStop(
        0,
        lc.violet ? `rgba(245, 208, 254, ${0.45 * breath})` : `rgba(165, 243, 252, ${0.46 * breath})`
      );
      lg.addColorStop(
        0.5,
        lc.violet ? `rgba(168, 85, 247, ${0.2 * breath})` : `rgba(34, 211, 238, ${0.2 * breath})`
      );
      lg.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lc.x, lc.y, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cool cyan/violet light reflection pooling in front of the obsidian courtyard doorway
    const spill = ctx.createRadialGradient(18, 46, 8, 18, 50, 88);
    spill.addColorStop(0, `rgba(56, 189, 248, ${0.30 * breath})`);
    spill.addColorStop(0.55, `rgba(168, 85, 247, ${0.15 * breath})`);
    spill.addColorStop(1, 'rgba(30, 58, 138, 0)');
    ctx.fillStyle = spill;
    ctx.beginPath();
    ctx.ellipse(18, 50, 88, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  private drawCastleDamageOverlay(engine: GameEngine, isCritical: boolean): void {
    const ctx = this.ctx;
    const t = engine.time;
    ctx.save();

    // 1. Hand-drawn dark structural wall cracks (mapped precisely to castle-t3.webp masonry)
    const drawCrackPath = (pts: Array<[number, number]>, width: number, highlight = true) => {
      if (pts.length < 2) return;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (highlight) {
        ctx.strokeStyle = 'rgba(254, 243, 199, 0.34)';
        ctx.lineWidth = width + 1.4;
        ctx.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px + 1, py + 0.8) : ctx.lineTo(px + 1, py + 0.8)));
        ctx.stroke();
      }
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = width;
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.stroke();
    };

    // Core cracks visible at lives <= 13
    drawCrackPath([[-36, -6], [-28, 6], [-35, 18], [-27, 32]], 2.6);
    drawCrackPath([[-28, 6], [-19, 12], [-14, 19]], 1.7);
    drawCrackPath([[-18, -98], [-8, -90], [2, -94], [14, -84]], 2.3);
    drawCrackPath([[-8, -90], [-12, -80]], 1.5);
    drawCrackPath([[26, -34], [35, -24], [31, -14], [43, -6]], 2.4);
    drawCrackPath([[66, -20], [76, -10], [72, 2], [82, 10]], 2.1);

    // Extra deep fissures + soot charring + cracked glass office window at lives <= 6
    if (isCritical) {
      // Dark soot scorch smudges behind breach points
      const breaches: Array<[number, number, number]> = [
        [-31, 8, 22],
        [44, -60, 20],
        [10, -90, 18],
      ];
      for (const [bx, by, br] of breaches) {
        const soot = ctx.createRadialGradient(bx, by, 2, bx, by, br);
        soot.addColorStop(0, 'rgba(15, 23, 42, 0.56)');
        soot.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = soot;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      // Additional masonry fissures
      drawCrackPath([[-86, 4], [-78, 16], [-84, 28]], 2.2);
      drawCrackPath([[6, 38], [22, 43], [38, 37], [52, 45]], 2.2);

      // Shattered glass spiderweb on lower-right cyan office window
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.lineWidth = 1.4;
      const gx = 26;
      const gy = 11;
      for (const [dx, dy] of [
        [-22, -12],
        [18, -14],
        [26, 8],
        [-14, 17],
        [8, 18],
      ]) {
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + dx * 0.52, gy + dy * 0.44);
        ctx.lineTo(gx + dx, gy + dy);
        ctx.stroke();
      }
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(gx, gy, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Cyan server window flicker (lives <= 13 occasional outage; lives <= 6 erratic red/black glitches)
    const serverWindows: Array<{ x: number; y: number; w: number; h: number; seed: number }> = [
      { x: -24, y: -82, w: 17, h: 41, seed: 11 }, // Left upper server rack
      { x: 38, y: -79, w: 17, h: 40, seed: 29 },  // Right upper server rack
      { x: -3, y: -9, w: 65, h: 40, seed: 47 },   // Big lower office glass window
      { x: 73, y: -5, w: 15, h: 30, seed: 63 },   // Far-right lower server rack
    ];
    const flickerTick = Math.floor(t * (isCritical ? 14 : 9));
    for (const win of serverWindows) {
      const r = hash01(flickerTick * 17.3 + win.seed);
      const outageChance = isCritical ? 0.34 : 0.17;
      if (r < outageChance) {
        // Window power dip / blackout
        ctx.fillStyle = isCritical ? 'rgba(9, 13, 24, 0.78)' : 'rgba(9, 13, 24, 0.62)';
        ctx.beginPath();
        ctx.roundRect(win.x, win.y, win.w, win.h, 3);
        ctx.fill();

        // Cyan or crimson error LED surge bar inside flickering window
        const barY = win.y + 4 + hash01(flickerTick + win.seed * 3) * (win.h - 10);
        ctx.fillStyle = isCritical && r < 0.16 ? 'rgba(248, 113, 113, 0.85)' : 'rgba(103, 232, 249, 0.82)';
        ctx.fillRect(win.x + 2, barY, win.w - 4, 2.5);
      } else if (r > 0.88) {
        // Brief bright cyan electrical surge flash
        ctx.fillStyle = 'rgba(186, 230, 253, 0.32)';
        ctx.beginPath();
        ctx.roundRect(win.x, win.y, win.w, win.h, 3);
        ctx.fill();
      }
    }

    // 3. Critical state (lives <= 6): rising dark smoke puffs + snapping orange electrical sparks!
    if (isCritical) {
      const smokeVents: Array<{ x: number; y: number; scale: number; phase: number }> = [
        { x: -32, y: -6, scale: 1.0, phase: 0.0 },
        { x: 46, y: -68, scale: 0.92, phase: 0.37 },
        { x: 12, y: -92, scale: 0.85, phase: 0.71 },
      ];
      for (const vent of smokeVents) {
        for (let i = 0; i < 5; i++) {
          const pf = (t * 0.48 + vent.phase + i * 0.2) % 1;
          const sx = vent.x + pf * 24 + Math.sin(t * 2.2 + i * 2.1 + vent.phase * 9) * 6;
          const sy = vent.y - pf * 74;
          const sr = (5.5 + pf * 13.5) * vent.scale;
          const alpha = Math.sin(pf * Math.PI) * 0.68;

          ctx.fillStyle = `rgba(30, 41, 59, ${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();

          // Darker smoky core
          ctx.fillStyle = `rgba(15, 23, 42, ${alpha * 0.75})`;
          ctx.beginPath();
          ctx.arc(sx - sr * 0.18, sy + sr * 0.12, sr * 0.62, 0, Math.PI * 2);
          ctx.fill();

          // Warm ember under-glow near vent base
          if (pf < 0.28) {
            ctx.fillStyle = `rgba(249, 115, 22, ${(1 - pf / 0.28) * 0.55})`;
            ctx.beginPath();
            ctx.arc(vent.x, vent.y - pf * 12, 4.5 * vent.scale, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Snapping orange electrical sparks arcing from cracked server racks & turret
      const sparkEmitters: Array<{ x: number; y: number; phase: number }> = [
        { x: 46, y: -58, phase: 0.1 },
        { x: -28, y: 6, phase: 0.48 },
        { x: 80, y: -64, phase: 0.78 },
      ];
      for (let eIdx = 0; eIdx < sparkEmitters.length; eIdx++) {
        const em = sparkEmitters[eIdx];
        const cycle = (t * 2.15 + em.phase) % 1;
        if (cycle < 0.52) {
          const burst = cycle / 0.52;
          const inv = 1 - burst;
          const seedBase = Math.floor(t * 2.15 + em.phase) * 31 + eIdx * 17;

          // Bright spark flash core at burst start
          if (burst < 0.35) {
            this.drawFourPointStar(em.x, em.y, 7.5 * (1 - burst / 0.35), '#fef08a');
          }

          // Flying orange-gold spark streaks with gravity droop
          for (let s = 0; s < 5; s++) {
            const ang = -Math.PI * 0.95 + hash01(seedBase + s) * Math.PI * 1.4;
            const speed = 20 + hash01(seedBase + s + 13) * 26;
            const sx = em.x + Math.cos(ang) * speed * burst;
            const sy = em.y + Math.sin(ang) * speed * burst + 26 * burst * burst;
            const prevB = Math.max(0, burst - 0.14);
            const px = em.x + Math.cos(ang) * speed * prevB;
            const py = em.y + Math.sin(ang) * speed * prevB + 26 * prevB * prevB;

            ctx.strokeStyle = s % 2 === 0 ? `rgba(251, 146, 60, ${inv})` : `rgba(254, 240, 138, ${inv})`;
            ctx.lineWidth = 2.2 * inv + 0.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          }
        }
      }
    }

    ctx.restore();
  }

  private drawGear(
    cx: number,
    cy: number,
    outerR: number,
    innerR: number,
    teeth: number,
    angle: number,
    fill: string,
    hubColor: string
  ): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    ctx.fillStyle = fill;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const steps = teeth * 2;
    for (let i = 0; i < steps; i++) {
      const a0 = (i / steps) * Math.PI * 2;
      const a1 = ((i + 0.5) / steps) * Math.PI * 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = Math.cos(a0) * r;
      const y = Math.sin(a0) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner hub
    ctx.fillStyle = hubColor;
    ctx.beginPath();
    ctx.arc(0, 0, innerR * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private getTowerSpriteSize(tw: Tower, img: HTMLImageElement | null): { w: number; h: number } {
    // Normalize height by natural 280px sprite-sheet proportions so all 4 towers fit stone pads cleanly
    const baseH = tw.type === 'barracks' ? 98 : tw.type === 'artillery' ? 100 : 108;
    if (img && img.width > 0 && img.height > 0) {
      const w = (img.width / img.height) * baseH;
      return { w, h: baseH };
    }
    return { w: 72, h: baseH };
  }

  private drawFurnaceUnitRim(
    rx: number,
    ry: number,
    liftY: number,
    accent: 'blue' | 'gold' = 'blue'
  ): void {
    const ctx = this.ctx;
    const isGold = accent === 'gold';
    const rimSprite = isGold
      ? this.getGlowSprite(
          'unit-rim-gold',
          64,
          [
            [0, 'rgba(254, 240, 138, 0.30)'],
            [0.52, 'rgba(245, 158, 11, 0.16)'],
            [1, 'rgba(245, 158, 11, 0)'],
          ],
          0.1
        )
      : this.getGlowSprite(
          'unit-rim-blue',
          64,
          [
            [0, 'rgba(96, 165, 250, 0.28)'],
            [0.52, 'rgba(37, 99, 235, 0.16)'],
            [1, 'rgba(30, 58, 138, 0)'],
          ],
          0.1
        );
    const baseSprite = isGold
      ? this.getGlowSprite(
          'unit-base-gold',
          64,
          [
            [0, 'rgba(250, 204, 21, 0.26)'],
            [1, 'rgba(250, 204, 21, 0)'],
          ],
          0.2
        )
      : this.getGlowSprite(
          'unit-base-blue',
          64,
          [
            [0, 'rgba(56, 189, 248, 0.22)'],
            [0.65, 'rgba(37, 99, 235, 0.11)'],
            [1, 'rgba(30, 58, 138, 0)'],
          ],
          0.2
        );

    if (rimSprite) {
      const rw = rx * 1.42;
      const rh = ry * 1.42;
      ctx.drawImage(rimSprite, -rw, liftY - rh, rw * 2, rh * 2);
    }
    if (baseSprite) {
      const bw = rx * 1.28;
      const bh = rx * 0.62;
      ctx.drawImage(baseSprite, -bw, 4 - bh, bw * 2, bh * 2);
    }
  }

  private drawTower(tw: Tower, engine: GameEngine, isSelected = false): void {
    const ctx = this.ctx;
    const roadTheme = getRoadTheme(engine.getStage());
    const isFurnace = roadTheme === 'furnace' || roadTheme === 'meta' || roadTheme === 'casino';
    const isBeacon = (tw.type as string) === 'beacon';
    const isOverclocked = isTowerOverclocked(tw);
    const isBeaconBuffed = !isBeacon && getTowerBeaconSpeedMult(tw) < 0.99;
    const slotFeverLeft = getTowerSlotFeverTimer(tw);
    const diceDebuffLeft = getTowerDiceDebuffTimer(tw);
    const key = `tower-${tw.type}` as AssetKey;
    const img = assets.get(key);
    const { w, h } = this.getTowerSpriteSize(tw, img);
    const sizeScale = tw.level === 1 ? 0.92 : tw.level === 2 ? 1.0 : isOverclocked ? 1.12 : 1.08;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const pop = this.towerPops.get(tw.id);
    let popSx = 1;
    let popSy = 1;
    let popDy = 0;
    let upgradeBeamAlpha = 0;
    if (pop) {
      const p = Math.min(1, pop.age / pop.duration);
      const bounce = Math.sin(p * Math.PI) * (1 - p * 0.45);
      popSx = 1 + bounce * 0.16;
      popSy = 1 - bounce * 0.14 + (p < 0.35 ? (0.35 - p) * 0.5 : 0);
      popDy = p < 0.32 ? -((0.32 - p) / 0.32) * 16 : 0;
      if (pop.isUpgrade) upgradeBeamAlpha = Math.sin(p * Math.PI) * 0.65;
    }
    const scaleX = (1 + tw.recoil * 0.1) * sizeScale * popSx;
    const scaleY = (1 - tw.recoil * 0.08) * sizeScale * popSy;

    ctx.save();
    ctx.translate(tw.x, tw.y);

    if (upgradeBeamAlpha > 0.02) {
      const beamG = ctx.createLinearGradient(0, -110, 0, 12);
      beamG.addColorStop(0, 'rgba(254, 240, 138, 0)');
      beamG.addColorStop(0.55, `rgba(250, 204, 21, ${upgradeBeamAlpha * 0.42})`);
      beamG.addColorStop(1, `rgba(254, 249, 195, ${upgradeBeamAlpha * 0.72})`);
      ctx.fillStyle = beamG;
      ctx.fillRect(-26 * sizeScale, -110, 52 * sizeScale, 122);
    }

    // Stage 3/8/9: Subtle rim light behind tower silhouette & base
    if (isFurnace) {
      this.drawFurnaceUnitRim(
        36 * sizeScale,
        40 * sizeScale,
        -22 * sizeScale,
        isOverclocked || roadTheme === 'casino' || slotFeverLeft > 0 ? 'gold' : 'blue'
      );
    }

    // 0a. Day 9 Slot Machine Fever Buff: sparkling golden casino-fever ring beneath tower base!
    if (slotFeverLeft > 0) {
      const fFade = Math.min(1, slotFeverLeft * 2.2);
      const fPulse = 0.8 + 0.2 * Math.sin(t * 9.2 + tw.id);
      ctx.save();
      ctx.globalAlpha = fFade;
      const feverGlow = this.getGlowSprite('tower-slot-fever-gold', 96, [
        [0, 'rgba(255, 253, 224, 0.48)'],
        [0.52, 'rgba(250, 204, 21, 0.28)'],
        [1, 'rgba(217, 119, 6, 0)'],
      ]);
      if (feverGlow) {
        ctx.drawImage(feverGlow, -54 * sizeScale, 8 - 28 * sizeScale, 108 * sizeScale, 56 * sizeScale);
      }
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * fPulse})`;
      ctx.fillStyle = `rgba(250, 204, 21, ${0.18 * fPulse})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 8, 43 * sizeScale, 21 * sizeScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = `rgba(251, 191, 36, ${0.9 * fPulse})`;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -t * 42;
      ctx.beginPath();
      ctx.ellipse(0, 8, 49 * sizeScale, 24 * sizeScale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 0b. Day 9 Boss Loaded Dice Debuff: subtle crimson cursed dice aura ring beneath tower base!
    if (diceDebuffLeft > 0) {
      const dFade = Math.min(1, diceDebuffLeft * 2.2);
      const dPulse = 0.8 + 0.2 * Math.sin(t * 7.8 + tw.id);
      ctx.save();
      ctx.globalAlpha = dFade;
      ctx.fillStyle = `rgba(153, 27, 27, ${0.22 * dPulse})`;
      ctx.strokeStyle = `rgba(248, 113, 113, ${0.90 * dPulse})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = t * 28;
      ctx.beginPath();
      ctx.ellipse(0, 8, 42 * sizeScale, 20.5 * sizeScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 0. Lv.4 Overclock Radiant Rotating Golden-Lightning Star Halo beneath tower base!
    if (isOverclocked) {
      const ocPulse = 0.8 + 0.2 * Math.sin(t * 7.5 + tw.id);
      const ocGlow = this.getGlowSprite('overclock-gold-halo', 128, [
        [0, 'rgba(254, 249, 195, 0.52)'],
        [0.48, 'rgba(250, 204, 21, 0.28)'],
        [0.82, 'rgba(245, 158, 11, 0.12)'],
        [1, 'rgba(217, 119, 6, 0)'],
      ]);
      if (ocGlow) {
        ctx.save();
        ctx.globalAlpha = ocPulse;
        const gw = 64 * sizeScale;
        const gh = 34 * sizeScale;
        ctx.drawImage(ocGlow, -gw, 7 - gh, gw * 2, gh * 2);
        ctx.restore();
      }

      // Rotating 8-point golden-lightning star halo flattened into 2.5D ground plane
      ctx.save();
      ctx.translate(0, 7);
      ctx.scale(1, 0.5);
      ctx.rotate(t * 1.35 + tw.id * 0.6);
      const outerR = 49 * sizeScale;
      const innerR = 35 * sizeScale;
      ctx.fillStyle = `rgba(250, 204, 21, ${0.18 * ocPulse})`;
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.92 * ocPulse})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = i % 2 === 0 ? outerR : innerR;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Counter-rotating crackling electric gold dash ring
      ctx.rotate(-t * 2.8);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.78 * ocPulse})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([8, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, 42 * sizeScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 1. Ground shadow
    ctx.fillStyle = isFurnace ? 'rgba(4, 8, 20, 0.56)' : 'rgba(15, 23, 42, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, 11, 39 * sizeScale, 19 * sizeScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Lv.2+ Ornate Stone Foundation Ring & Golden Trim Banners
    if (tw.level >= 2) {
      this.drawTowerLv2Foundation(tw, engine, sizeScale);
    }

    // 3. Lv.3 Branch Ground Aura & Back-Half 2.5D Orbiting Effects (drawn BEHIND tower sprite!)
    if (tw.level === 3) {
      this.drawTowerLv3GroundAura(tw, engine, sizeScale);
    }

    // Tower body transform (squash-and-stretch recoil + elastic pop-in + level scale)
    ctx.save();
    ctx.translate(0, popDy);
    ctx.scale(scaleX, scaleY);

    if (tw.level === 3) {
      this.drawTowerLv3BackOverlay(tw, engine, w, h);
    }

    if (img) {
      ctx.drawImage(img, -w / 2, 16 - h, w, h);
    } else if (isBeacon) {
      // Crisp styled Hype Beacon fallback silhouette (royal-violet & gold shrine + broadcast dish!)
      ctx.save();
      // Stone pedestal base
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -12, 48, 22, 6);
      ctx.fill();
      ctx.stroke();

      // Ornate royal-violet & gold tower spire
      const spireGrad = ctx.createLinearGradient(-16, -68, 16, -8);
      spireGrad.addColorStop(0, '#a855f7');
      spireGrad.addColorStop(0.55, '#6b21a8');
      spireGrad.addColorStop(1, '#3b0764');
      ctx.fillStyle = spireGrad;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-16, -10);
      ctx.lineTo(-10, -60);
      ctx.lineTo(10, -60);
      ctx.lineTo(16, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gleaming golden satellite-megaphone broadcast dish at top
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, -68, 18, 10, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing magenta broadcast core orb + signal arcs
      ctx.fillStyle = '#f0abfc';
      ctx.beginPath();
      ctx.arc(2, -70, 5.2, 0, Math.PI * 2);
      ctx.fill();
      const bPulse = 0.6 + 0.4 * Math.sin(t * 6 + tw.id);
      ctx.strokeStyle = `rgba(254, 240, 138, ${bPulse})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(4, -74, 12, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.stroke();
      ctx.strokeStyle = `rgba(240, 171, 252, ${bPulse * 0.85})`;
      ctx.beginPath();
      ctx.arc(4, -74, 18, -Math.PI * 0.82, -Math.PI * 0.18);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.fillStyle = tw.type === 'mage' ? '#7c3aed' : tw.type === 'artillery' ? '#b91c1c' : '#334155';
      ctx.fillRect(-24, -48, 48, 56);
    }

    // Lv.2+ fluttering golden trim banners flanking base
    if (tw.level >= 2) {
      this.drawTowerLv2Banners(tw, engine, w);
    }

    // 4. Lv.3 Distinct Branch Front Overlays (on top of tower sprite!)
    if (tw.level === 3) {
      this.drawTowerLv3FrontOverlay(tw, engine, w, h);
    }

    ctx.restore();

    // 4b. Lv.4 Overclock: Subtle rising electric gold sparks & micro-lightning arcs around turret!
    if (isOverclocked) {
      ctx.save();
      const topLocalY = (16 - h) * sizeScale;
      for (let s = 0; s < 5; s++) {
        const sf = (t * (1.25 + (s % 3) * 0.25) + s * 0.21 + tw.id * 0.37) % 1;
        const sx = Math.sin(t * 4.2 + s * 2.1 + tw.id) * (24 * sizeScale);
        const sy = 6 - sf * (h * sizeScale * 0.92);
        const sa = Math.sin(sf * Math.PI);
        if (s % 2 === 0) {
          this.drawFourPointStar(sx, sy, (3.2 + (s % 3) * 0.9) * sa, `rgba(254, 240, 138, ${0.92 * sa})`);
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * sa})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.8 * sa, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Quantized crisp electric gold spark arc flickering near upper turret rim
      const arcStep = Math.floor(t * 14) + tw.id * 11;
      if (arcStep % 3 !== 0) {
        const side = arcStep % 2 === 0 ? 1 : -1;
        const ax1 = side * (16 * sizeScale);
        const ay1 = topLocalY + 26 * sizeScale;
        const ax2 = side * (28 * sizeScale);
        const ay2 = topLocalY + 12 * sizeScale;
        const amx = (ax1 + ax2) * 0.5 + (hash01(arcStep * 9.1) - 0.5) * 9;
        const amy = (ay1 + ay2) * 0.5 + (hash01(arcStep * 13.7) - 0.5) * 9;
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.88)';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ax1, ay1);
        ctx.lineTo(amx, amy);
        ctx.lineTo(ax2, ay2);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4c. Beacon Buff Live Indicator: tiny crisp upward golden chevron/spark badge on any buffed tower!
    if (isBeaconBuffed) {
      const bob = Math.sin(t * 6.2 + tw.id * 1.3) * 2.2;
      const bx = 26 * sizeScale;
      const by = (16 - h * 0.72) * sizeScale + bob;
      ctx.save();
      ctx.translate(bx, by);

      // Warm golden-magenta micro-badge disc
      ctx.fillStyle = 'rgba(88, 28, 135, 0.88)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Crisp double upward golden chevron (buffed speed/range synergy!)
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-3.8, 0.6);
      ctx.lineTo(0, -3.4);
      ctx.lineTo(3.8, 0.6);
      ctx.moveTo(-3.4, 4.0);
      ctx.lineTo(0, 0.4);
      ctx.lineTo(3.4, 4.0);
      ctx.stroke();

      // Tiny gleaming 4-point spark perched at top-right rim
      this.drawFourPointStar(6.2, -5.8, 3.2, '#f0abfc');
      ctx.restore();
    }

    // 5. Level Stars below base (+ sleek glowing ⚡MAX golden crown-bolt pip when Overclocked!)
    const starCount = Math.max(1, Math.min(3, tw.level));
    const starR = tw.level === 3 ? 5.2 : 4.7;
    const starSpacing = tw.level === 3 ? 12 : 11;
    const starShiftX = isOverclocked ? -18 : 0;
    const starStartX = -((starCount - 1) * starSpacing) / 2 + starShiftX;
    const starFill = tw.level === 3 ? '#facc15' : '#fef08a';
    for (let i = 0; i < starCount; i++) {
      drawCanvasStar(ctx, starStartX + i * starSpacing, 19.5, starR, starFill, '#0f172a');
    }

    if (isOverclocked) {
      const ocPipX = starStartX + starCount * starSpacing + 14;
      const ocPipY = 19.5;
      const ocGlowP = 0.78 + 0.22 * Math.sin(t * 7.5 + tw.id);
      ctx.save();
      ctx.fillStyle = 'rgba(2, 6, 23, 0.68)';
      ctx.beginPath();
      ctx.roundRect(ocPipX - 18.5, ocPipY - 6.5, 39, 14, 7);
      ctx.fill();

      const pipGrad = ctx.createLinearGradient(ocPipX - 19, ocPipY - 7, ocPipX + 19, ocPipY + 7);
      pipGrad.addColorStop(0, '#fef08a');
      pipGrad.addColorStop(0.48, '#f59e0b');
      pipGrad.addColorStop(1, '#b45309');
      ctx.fillStyle = pipGrad;
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.7 + 0.3 * ocGlowP})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(ocPipX - 19, ocPipY - 7, 38, 13.5, 6.75);
      ctx.fill();
      ctx.stroke();

      // Tiny crisp lightning bolt vector + bold MAX text
      drawCanvasIcon(ctx, 'zap', ocPipX - 11.5, ocPipY - 0.2, 9.2, '#451a03', 2.4, '#ffffff');
      ctx.font = '900 8.5px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#451a03';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('MAX', ocPipX - 6.5, ocPipY + 0.4);
      ctx.restore();
    }

    // 5b. Target Priority Micro-Indicator on selected non-barracks, non-beacon towers (when set to Strong / Weak)
    if (
      isSelected &&
      tw.type !== 'barracks' &&
      !isBeacon &&
      tw.targetPriority &&
      tw.targetPriority !== 'first'
    ) {
      const isStrong = tw.targetPriority === 'strong';
      const prioIcon: IconName = isStrong ? 'dumbbell' : 'droplet';
      const label = isStrong
        ? translate(engine.lang, 'canvas.prio.strong')
        : translate(engine.lang, 'canvas.prio.weak');
      const prioFont = '900 9.5px system-ui, -apple-system, sans-serif';
      const prioIconSize = 10.5;
      const prioGap = 3.5;
      ctx.font = prioFont;
      const pillW = Math.max(
        54,
        Math.min(136, Math.ceil(ctx.measureText(label).width + prioIconSize + prioGap) + 14)
      );
      const pillH = 17;
      // Centered cleanly right above the stars inside the radial ring (zero collision with radial buttons!)
      const pillY = -6;

      ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
      ctx.beginPath();
      ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 8.5);
      ctx.fill();

      const pillGrad = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
      if (isStrong) {
        pillGrad.addColorStop(0, '#9a3412');
        pillGrad.addColorStop(1, '#7c2d12');
      } else {
        pillGrad.addColorStop(0, '#9f1239');
        pillGrad.addColorStop(1, '#881337');
      }
      ctx.fillStyle = pillGrad;
      ctx.strokeStyle = isStrong ? '#fde047' : '#fda4af';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 8.5);
      ctx.fill();
      ctx.stroke();

      this.drawCenteredIconLabel(prioIcon, label, 0, pillY + pillH / 2, {
        iconSize: prioIconSize,
        iconColor: isStrong ? '#fde047' : '#fda4af',
        textColor: isStrong ? '#fef9c3' : '#fff1f2',
        font: prioFont,
        gap: prioGap,
        strokeWidth: 2.5,
        maxTextWidth: pillW - prioIconSize - prioGap - 10,
      });
    }

    // 6. Lv.3 Specialization Emblem Plaque positioned cleanly above sprite top (clamped inside viewport)
    if (tw.level === 3) {
      const badgeMap: Record<string, { icon: IconName; labelKey: string; bg: string; rim: string }> = {
        'barracks:a': {
          icon: 'shieldBan',
          labelKey: 'canvas.badge.barracks.a',
          bg: '#7f1d1d',
          rim: '#f87171',
        },
        'barracks:b': {
          icon: 'bot',
          labelKey: 'canvas.badge.barracks.b',
          bg: '#0e7490',
          rim: '#67e8f9',
        },
        'archer:a': {
          icon: 'flame',
          labelKey: 'canvas.badge.archer.a',
          bg: '#991b1b',
          rim: '#fb923c',
        },
        'archer:b': {
          icon: 'scale',
          labelKey: 'canvas.badge.archer.b',
          bg: '#713f12',
          rim: '#fde047',
        },
        'mage:a': {
          icon: 'star',
          labelKey: 'canvas.badge.mage.a',
          bg: '#78350f',
          rim: '#fde047',
        },
        'mage:b': {
          icon: 'zap',
          labelKey: 'canvas.badge.mage.b',
          bg: '#4c1d95',
          rim: '#e879f9',
        },
        'artillery:a': {
          icon: 'bomb',
          labelKey: 'canvas.badge.artillery.a',
          bg: '#9a3412',
          rim: '#fb923c',
        },
        'artillery:b': {
          icon: 'wind',
          labelKey: 'canvas.badge.artillery.b',
          bg: '#854d0e',
          rim: '#fef08a',
        },
        'beacon:a': {
          icon: 'radio',
          labelKey: 'canvas.badge.beacon.a',
          bg: '#86198f',
          rim: '#f0abfc',
        },
        'beacon:b': {
          icon: 'coins',
          labelKey: 'canvas.badge.beacon.b',
          bg: '#854d0e',
          rim: '#fde047',
        },
      };
      const meta = badgeMap[`${tw.type}:${tw.branch}`] ?? {
        icon: 'star' as IconName,
        labelKey: 'ui.max',
        bg: '#581c87',
        rim: '#fde047',
      };
      const badgeLabel = translate(engine.lang, meta.labelKey);
      const bob = Math.sin(engine.time * 4 + tw.id) * 2;
      const topLocalY = (16 - h) * sizeScale;
      const badgeH = 18;
      const badgeY = Math.max(-tw.y + 14, topLocalY - 22) + bob;
      const badgeFont = '900 9.5px system-ui, -apple-system, sans-serif';
      const badgeIconSize = 10.5;
      const badgeGap = 3.5;
      ctx.font = badgeFont;
      const tm = ctx.measureText(badgeLabel);
      const bboxW =
        (Number.isFinite(tm.actualBoundingBoxLeft) ? tm.actualBoundingBoxLeft : 0) +
        (Number.isFinite(tm.actualBoundingBoxRight) ? tm.actualBoundingBoxRight : 0);
      const textW = Math.max(tm.width, bboxW);
      const badgeW = Math.max(
        52,
        Math.min(136, Math.ceil(textW + badgeIconSize + badgeGap) + 16)
      );
      const badgeCenterX = Math.max(
        8 + badgeW / 2 - tw.x,
        Math.min(LOGICAL_W - 8 - badgeW / 2 - tw.x, 0)
      );

      ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
      ctx.beginPath();
      ctx.roundRect(badgeCenterX - badgeW / 2 + 1, badgeY + 1.5, badgeW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = meta.bg;
      ctx.strokeStyle = meta.rim;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(badgeCenterX - badgeW / 2, badgeY, badgeW, badgeH, 6);
      ctx.fill();
      ctx.stroke();

      this.drawCenteredIconLabel(meta.icon, badgeLabel, badgeCenterX, badgeY + badgeH / 2, {
        iconSize: badgeIconSize,
        iconColor: meta.rim,
        textColor: '#ffffff',
        font: badgeFont,
        gap: badgeGap,
        strokeWidth: 2.5,
        iconFill: meta.icon === 'star' ? meta.rim : undefined,
        maxTextWidth: badgeW - badgeIconSize - badgeGap - 12,
      });
    }

    // 6b. Temu "$9.99" Flash Sale Bargain Tag pinned on bottom-right rim of every built tower
    if (engine.hasPolicy('temu_flash_sale')) {
      const temuLabel = translate(engine.lang, 'canvas.temuTag');
      const tagFont = '900 8.5px system-ui, -apple-system, sans-serif';
      ctx.save();
      ctx.translate(28 * sizeScale, 6.5);
      ctx.rotate(-0.14);
      ctx.font = tagFont;
      const tagW = Math.max(36, Math.min(74, Math.ceil(ctx.measureText(temuLabel).width) + 14));
      const tagH = 14.5;
      const tagX = -tagW * 0.3;
      const tagY = -tagH * 0.5;

      // Crisp sticker drop shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.54)';
      ctx.beginPath();
      ctx.roundRect(tagX + 1.2, tagY + 1.8, tagW, tagH, 4.2);
      ctx.fill();

      // Bright yellow-orange shopping price sticker fill
      const tagGrad = ctx.createLinearGradient(tagX, tagY, tagX, tagY + tagH);
      tagGrad.addColorStop(0, '#fef08a');
      tagGrad.addColorStop(0.38, '#facc15');
      tagGrad.addColorStop(1, '#fb923c');
      ctx.fillStyle = tagGrad;
      ctx.strokeStyle = '#c2410c';
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.roundRect(tagX, tagY, tagW, tagH, 4.2);
      ctx.fill();
      ctx.stroke();

      // Retail price-tag punch-hole pin on left side
      ctx.fillStyle = '#fff7ed';
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(tagX + 4.4, tagY + tagH * 0.5, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bold bargain price label
      ctx.fillStyle = '#450a0a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(temuLabel, tagX + 4 + (tagW - 6) * 0.5, tagY + tagH * 0.5 + 0.5, tagW - 10);
      ctx.restore();
    }

    // 7. Day 2 Boss Packet Sniffer Jammed Tower Overlay (glowing cyan wireframe cage + scanlines + pill)
    if ((tw.jamTimer ?? 0) > 0) {
      this.drawTowerJammedOverlay(tw, engine, w, h, sizeScale);
    }

    // 8. Day 7 Boss Orbital Regulator / Day 10 Titan Frozen Tower Overlay (translucent crystalline cyan-blue orbital stasis cage + lock reticle)
    const frozenLeft = getTowerFrozenTimer(tw);
    if (frozenLeft > 0) {
      this.drawTowerFrozenOverlay(tw, engine, w, h, sizeScale, frozenLeft);
    }

    // 9. Day 9 Slot Machine Fever Overlay: rising sparkling golden 777 casino sparks around buffed tower!
    if (slotFeverLeft > 0) {
      this.drawTowerSlotFeverOverlay(tw, engine, w, h, sizeScale, slotFeverLeft);
    }

    // 10. Day 9 Boss Dealer Loaded Dice Debuff Overlay: floating tilted crimson-ivory die pip & cursed shimmer!
    if (diceDebuffLeft > 0) {
      this.drawTowerDiceDebuffOverlay(tw, engine, w, h, sizeScale, diceDebuffLeft, frozenLeft > 0);
    }

    ctx.restore();
  }

  private drawTowerSlotFeverOverlay(
    tw: Tower,
    engine: GameEngine,
    _w: number,
    h: number,
    sizeScale: number,
    feverLeft: number
  ): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const alpha = Math.min(1, feverLeft * 2.2);
    const topLocalY = (16 - h) * sizeScale;

    ctx.save();
    ctx.globalAlpha = alpha;

    // 6 sparkling golden casino stars & tiny "777" glow sparks rising around the buffed tower!
    for (let s = 0; s < 6; s++) {
      const sf = (t * (1.35 + (s % 3) * 0.25) + s * 0.17 + tw.id * 0.41) % 1;
      const sx = Math.sin(t * 4.8 + s * 2.3 + tw.id) * (26 * sizeScale);
      const sy = 6 - sf * (h * sizeScale * 0.96);
      const sa = Math.sin(sf * Math.PI);
      if (s % 2 === 0) {
        this.drawFourPointStar(sx, sy, (3.4 + (s % 3) * 0.8) * sa, `rgba(254, 240, 138, ${0.95 * sa})`);
      } else {
        ctx.fillStyle = `rgba(250, 204, 21, ${0.92 * sa})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.0 * sa, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Compact gleaming "777" fever micro-spark badge hovering cleanly at upper-left flank
    const bob = Math.sin(t * 7.2 + tw.id * 1.4) * 2.2;
    const fx = -26 * sizeScale;
    const fy = (16 - h * 0.72) * sizeScale + bob;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.fillStyle = 'rgba(69, 10, 10, 0.92)';
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-15, -7.5, 30, 15, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.font = '900 8.5px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('777', 0, 0.6);
    this.drawFourPointStar(13.5, -6.2, 3.4, '#ffffff');
    ctx.restore();

    // Subtle upward golden fever shimmer crown at tower top
    const crownPulse = 0.55 + 0.45 * Math.sin(t * 8.5 + tw.id);
    this.drawFourPointStar(0, topLocalY - 3, 5.4 * crownPulse, 'rgba(255, 253, 224, 0.92)');
    ctx.restore();
  }

  private drawTowerDiceDebuffOverlay(
    tw: Tower,
    engine: GameEngine,
    _w: number,
    h: number,
    sizeScale: number,
    diceLeft: number,
    hasFrozen: boolean
  ): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const alpha = Math.min(1, diceLeft * 2.4);
    const pulse = 0.8 + 0.2 * Math.sin(t * 8.4 + tw.id);
    const topLocalY = (16 - h) * sizeScale;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Subtle crimson cursed halo over tower body
    const curseGrad = ctx.createRadialGradient(0, topLocalY * 0.45, 4, 0, topLocalY * 0.45, 34 * sizeScale);
    curseGrad.addColorStop(0, `rgba(220, 38, 38, ${0.24 * pulse})`);
    curseGrad.addColorStop(0.68, `rgba(153, 27, 27, ${0.14 * pulse})`);
    curseGrad.addColorStop(1, 'rgba(127, 29, 29, 0)');
    ctx.fillStyle = curseGrad;
    ctx.beginPath();
    ctx.arc(0, topLocalY * 0.45, 34 * sizeScale, 0, Math.PI * 2);
    ctx.fill();

    // Floating tilted crimson-and-ivory Loaded Die icon + countdown bar above tower!
    const extraOffset = ((tw.jamTimer ?? 0) > 0 ? 20 : 0) + (hasFrozen ? 21 : 0);
    const baseY = (tw.level === 3 ? topLocalY - 42 : topLocalY - 22) - extraOffset;
    const dy = Math.max(-tw.y + 14, baseY) + Math.sin(t * 6.0 + tw.id) * 2.0;

    // Sleek crimson debuff pill housing a crisp mini 3D crimson die pip + timer
    const pillW = 54;
    const pillH = 19;
    ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, dy - pillH / 2 + 1.5, pillW, pillH, 6.5);
    ctx.fill();

    ctx.fillStyle = '#450a0a';
    ctx.strokeStyle = '#f87171';
    ctx.lineWidth = 1.65;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, dy - pillH / 2, pillW, pillH, 6.5);
    ctx.fill();
    ctx.stroke();

    // Mini tilted crimson-gold loaded die with crisp ivory pips on left side of pill
    ctx.save();
    ctx.translate(-14.5, dy - 0.5);
    ctx.rotate(Math.sin(t * 4.5 + tw.id) * 0.22 - 0.12);
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect(-5.6, -5.6, 11.2, 11.2, 2.2);
    ctx.fill();
    ctx.stroke();
    // 5-pip casino die face dots
    ctx.fillStyle = '#fffbeb';
    for (const [px, py] of [
      [-2.6, -2.6],
      [2.6, -2.6],
      [0, 0],
      [-2.6, 2.6],
      [2.6, 2.6],
    ]) {
      ctx.beginPath();
      ctx.arc(px, py, 1.05, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Debuff countdown text
    ctx.fillStyle = '#fecaca';
    ctx.font = '900 9.5px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${diceLeft.toFixed(1)}s`, -4, dy - 0.5);

    // Thin decaying crimson debuff bar along bottom of pill
    const dRatio = Math.max(0, Math.min(1, diceLeft / 4.0));
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-pillW / 2 + 5, dy + pillH / 2 - 2.6, (pillW - 10) * dRatio, 1.8);
    ctx.restore();
  }

  private drawTowerJammedOverlay(
    tw: Tower,
    engine: GameEngine,
    w: number,
    h: number,
    sizeScale: number
  ): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const jamLeft = tw.jamTimer ?? 0;
    const alpha = Math.min(1, jamLeft * 2.4);
    const cageW = Math.max(54, Math.round(w * sizeScale * 0.88));
    const topLocalY = (16 - h) * sizeScale;
    const cageTop = topLocalY - 3;
    const cageBottom = 14;
    const cageH = Math.max(52, cageBottom - cageTop);
    const halfW = cageW / 2;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Translucent cyan scan-interference field box
    ctx.fillStyle = 'rgba(6, 182, 212, 0.16)';
    ctx.beginPath();
    ctx.roundRect(-halfW, cageTop, cageW, cageH, 6);
    ctx.fill();

    // Clipped flickering horizontal scanlines + sweeping oscilloscope scanner bar
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-halfW, cageTop, cageW, cageH, 6);
    ctx.clip();

    const scanStep = Math.floor(t * 24);
    for (let i = 0; i < 6; i++) {
      const fy = hash01(scanStep * 5.1 + tw.id * 13 + i * 7.3);
      const sy = cageTop + fy * cageH;
      const flickerA = 0.28 + hash01(scanStep + i * 11) * 0.45;
      ctx.fillStyle = `rgba(103, 232, 249, ${flickerA})`;
      ctx.fillRect(-halfW, sy, cageW, i % 2 === 0 ? 1.6 : 1.1);
    }

    // Sweeping glowing scanner beam
    const sweepY = cageTop + ((t * 72 + tw.id * 19) % cageH);
    const sweepGrad = ctx.createLinearGradient(0, sweepY - 9, 0, sweepY + 9);
    sweepGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
    sweepGrad.addColorStop(0.5, 'rgba(103, 232, 249, 0.65)');
    sweepGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(-halfW, sweepY - 9, cageW, 18);

    // Mini teal oscilloscope waveform pulsing across tower center
    const waveY = cageTop + cageH * 0.52;
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = -halfW + 3; x <= halfW - 3; x += 4) {
      const amp = Math.sin(x * 0.35 + t * 22 + tw.id) * 4.2;
      if (x === -halfW + 3) ctx.moveTo(x, waveY + amp);
      else ctx.lineTo(x, waveY + amp);
    }
    ctx.stroke();
    ctx.restore();

    // Glowing cyan/teal wireframe scan cage perimeter & vertical ribs
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.45)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-halfW * 0.42, cageTop);
    ctx.lineTo(-halfW * 0.42, cageBottom);
    ctx.moveTo(halfW * 0.42, cageTop);
    ctx.lineTo(halfW * 0.42, cageBottom);
    ctx.stroke();

    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = -t * 24;
    ctx.beginPath();
    ctx.roundRect(-halfW, cageTop, cageW, cageH, 6);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crisp corner bracket reticles
    const br = 9;
    ctx.strokeStyle = '#a5f3fc';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(-halfW, cageTop + br);
    ctx.lineTo(-halfW, cageTop);
    ctx.lineTo(-halfW + br, cageTop);
    // Top-right
    ctx.moveTo(halfW - br, cageTop);
    ctx.lineTo(halfW, cageTop);
    ctx.lineTo(halfW, cageTop + br);
    // Bottom-left
    ctx.moveTo(-halfW, cageBottom - br);
    ctx.lineTo(-halfW, cageBottom);
    ctx.lineTo(-halfW + br, cageBottom);
    // Bottom-right
    ctx.moveTo(halfW - br, cageBottom);
    ctx.lineTo(halfW, cageBottom);
    ctx.lineTo(halfW, cageBottom - br);
    ctx.stroke();

    // Crisp pill label `canvas.jammed` ("SNIFFED" / "已静音") floating above tower
    const jamLabel = translate(engine.lang, 'canvas.jammed');
    const jamFont = '900 9.5px system-ui, -apple-system, sans-serif';
    const jamIconSize = 10.5;
    const jamGap = 3.5;
    ctx.font = jamFont;
    const pillW = Math.max(
      58,
      Math.min(132, Math.ceil(ctx.measureText(jamLabel).width + jamIconSize + jamGap) + 14)
    );
    const pillH = 18;
    const basePillY = tw.level === 3 ? topLocalY - 43 : topLocalY - 23;
    const pillY = Math.max(-tw.y + 12, basePillY) + Math.sin(t * 7 + tw.id) * 1.5;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.65)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#083344';
    ctx.strokeStyle = Math.sin(t * 14) > 0 ? '#67e8f9' : '#22d3ee';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    // Tiny remaining silence bar along bottom of pill
    const jamRatio = Math.max(0, Math.min(1, jamLeft / 3.2));
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(-pillW / 2 + 5, pillY + pillH - 2.6, (pillW - 10) * jamRatio, 1.8);

    this.drawCenteredIconLabel('radio', jamLabel, 0, pillY + pillH / 2 - 0.5, {
      iconSize: jamIconSize,
      iconColor: '#67e8f9',
      textColor: '#ecfeff',
      font: jamFont,
      gap: jamGap,
      strokeWidth: 2.3,
      maxTextWidth: pillW - jamIconSize - jamGap - 10,
    });

    ctx.restore();
  }

  private drawTowerFrozenOverlay(
    tw: Tower,
    engine: GameEngine,
    w: number,
    h: number,
    sizeScale: number,
    frozenLeft: number
  ): void {
    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const alpha = Math.min(1, frozenLeft * 2.4);
    const pulse = 0.85 + 0.15 * Math.sin(t * 7.5 + tw.id);
    const cageW = Math.max(58, Math.round(w * sizeScale * 0.94));
    const topLocalY = (16 - h) * sizeScale;
    const cageTop = topLocalY - 5;
    const cageBottom = 15;
    const cageH = Math.max(56, cageBottom - cageTop);
    const halfW = cageW / 2;
    const cy = (cageTop + cageBottom) * 0.5;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Frosty icy-cyan rime base ring around tower feet
    const frostFoot = ctx.createRadialGradient(0, 8, 6, 0, 8, halfW + 12);
    frostFoot.addColorStop(0, `rgba(186, 230, 253, ${0.42 * pulse})`);
    frostFoot.addColorStop(0.65, `rgba(56, 189, 248, ${0.24 * pulse})`);
    frostFoot.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = frostFoot;
    ctx.beginPath();
    ctx.ellipse(0, 9, halfW + 12, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Faint vertical sapphire orbital stasis beam thread anchoring tower from above
    const beamGrad = ctx.createLinearGradient(0, cageTop - 52, 0, cageBottom);
    beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    beamGrad.addColorStop(0.45, `rgba(125, 211, 252, ${0.22 * pulse})`);
    beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0.05)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(-halfW * 0.72, cageTop - 52, cageW * 0.72, cageH + 52);

    // Translucent crystalline cyan-blue octagonal orbital stasis shell
    const cut = 11;
    const traceCrystalCage = () => {
      ctx.beginPath();
      ctx.moveTo(-halfW + cut, cageTop);
      ctx.lineTo(halfW - cut, cageTop);
      ctx.lineTo(halfW, cageTop + cut);
      ctx.lineTo(halfW, cageBottom - cut);
      ctx.lineTo(halfW - cut, cageBottom);
      ctx.lineTo(-halfW + cut, cageBottom);
      ctx.lineTo(-halfW, cageBottom - cut);
      ctx.lineTo(-halfW, cageTop + cut);
      ctx.closePath();
    };

    const iceGrad = ctx.createLinearGradient(-halfW, cageTop, halfW, cageBottom);
    iceGrad.addColorStop(0, `rgba(224, 242, 254, ${0.38 * pulse})`);
    iceGrad.addColorStop(0.42, `rgba(56, 189, 248, ${0.26 * pulse})`);
    iceGrad.addColorStop(1, `rgba(29, 78, 216, ${0.34 * pulse})`);
    traceCrystalCage();
    ctx.fillStyle = iceGrad;
    ctx.fill();

    // Clipped diagonal crystalline ice facets & shimmering frost glints inside the stasis block
    ctx.save();
    traceCrystalCage();
    ctx.clip();
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.44)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-halfW, cageTop + cageH * 0.34);
    ctx.lineTo(halfW * 0.65, cageTop);
    ctx.moveTo(-halfW * 0.45, cageBottom);
    ctx.lineTo(halfW, cageTop + cageH * 0.46);
    ctx.moveTo(-halfW, cageBottom - cageH * 0.28);
    ctx.lineTo(halfW * 0.35, cageBottom);
    ctx.stroke();

    // Sweeping crystalline specular band
    const sheenX = -halfW - 22 + ((t * 58 + tw.id * 17) % (cageW + 44));
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.moveTo(sheenX, cageTop);
    ctx.lineTo(sheenX + 12, cageTop);
    ctx.lineTo(sheenX - 4, cageBottom);
    ctx.lineTo(sheenX - 16, cageBottom);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Gleaming outer ice-crystal stasis border
    traceCrystalCage();
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // Orbiting sapphire-cyan orbital lock reticle over tower center
    const retR = Math.min(halfW * 0.78, 24);
    ctx.save();
    ctx.translate(0, cy);
    ctx.rotate(t * 1.65);
    ctx.strokeStyle = `rgba(186, 230, 253, ${0.92 * pulse})`;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, retR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4 converging orbital lock-on chevrons
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(retR + 6, -3);
      ctx.lineTo(retR + 1, 0);
      ctx.lineTo(retR + 6, 3);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Crisp snowflake + freeze countdown bar pill floating cleanly above tower
    const secLabel = `${frozenLeft.toFixed(1)}s`;
    const freezeFont = '900 9.5px monospace';
    const pillW = 54;
    const pillH = 18;
    const extraOffset = (tw.jamTimer ?? 0) > 0 ? 20 : 0;
    const basePillY = (tw.level === 3 ? topLocalY - 43 : topLocalY - 24) - extraOffset;
    const pillY = Math.max(-tw.y + 12, basePillY) + Math.sin(t * 6.5 + tw.id) * 1.4;

    ctx.fillStyle = 'rgba(2, 6, 23, 0.68)';
    ctx.beginPath();
    ctx.roundRect(-pillW / 2 + 1, pillY + 1.5, pillW, pillH, 6);
    ctx.fill();

    ctx.fillStyle = '#0c4a6e';
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 6);
    ctx.fill();
    ctx.stroke();

    const freezeRatio = Math.max(0, Math.min(1, frozenLeft / 3.5));
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-pillW / 2 + 5, pillY + pillH - 2.6, (pillW - 10) * freezeRatio, 1.8);

    this.drawCenteredIconLabel('snowflake', secLabel, 0, pillY + pillH / 2 - 0.5, {
      iconSize: 10.5,
      iconColor: '#e0f2fe',
      textColor: '#f0f9ff',
      font: freezeFont,
      gap: 3.5,
      strokeWidth: 2.3,
    });
    ctx.restore();
  }

  private drawTowerLv2Foundation(tw: Tower, engine: GameEngine, sizeScale: number): void {
    const ctx = this.ctx;
    const rx = 38 * sizeScale;
    const ry = 19 * sizeScale;

    // Ornate carved stone curb
    ctx.fillStyle = '#64748b';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 7, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner stone bevel ring with ashlar joints
    ctx.fillStyle = '#94a3b8';
    ctx.strokeStyle = tw.level === 3 ? '#facc15' : '#eab308';
    ctx.lineWidth = tw.level === 3 ? 2.2 : 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 4.5, rx - 3, ry - 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radial stone block seams
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (rx - 10), 4.5 + Math.sin(a) * (ry - 5));
      ctx.lineTo(Math.cos(a) * (rx - 2), 4.5 + Math.sin(a) * (ry - 1.5));
      ctx.stroke();
    }

    // 4 gleaming golden studs at cardinal points
    const glint = 0.75 + 0.25 * Math.sin(engine.time * 4 + tw.id);
    for (const a of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
      ctx.fillStyle = `rgba(254, 240, 138, ${glint})`;
      ctx.strokeStyle = '#713f12';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * (rx - 3.5), 4.5 + Math.sin(a) * (ry - 2.2), 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  private drawTowerLv2Banners(tw: Tower, engine: GameEngine, w: number): void {
    const ctx = this.ctx;
    const flutter = Math.sin(engine.time * 4.8 + tw.id) * 2;
    const bannerFill =
      tw.level === 3
        ? tw.branch === 'a'
          ? (tw.type as string) === 'beacon'
            ? '#a21caf'
            : '#b91c1c'
          : tw.type === 'barracks'
            ? '#0891b2'
            : tw.type === 'archer' || tw.type === 'artillery' || (tw.type as string) === 'beacon'
              ? '#ca8a04'
              : '#7e22ce'
        : '#d97706';

    const offsetX = Math.max(26, w * 0.41);
    for (const side of [-1, 1]) {
      const bx = side * offsetX;
      const by = -4;
      ctx.save();
      ctx.translate(bx, by);
      // Small brass banner pole
      ctx.strokeStyle = '#713f12';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.lineTo(0, -14);
      ctx.stroke();
      // Golden finial ball
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, -15, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Fluttering gold-trimmed swallowtail pennant
      ctx.fillStyle = bannerFill;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(side * 12, -10 + flutter * 0.4);
      ctx.lineTo(side * 9, -5 + flutter * 0.7);
      ctx.lineTo(side * 12, 0 + flutter);
      ctx.lineTo(0, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawTowerLv3GroundAura(tw: Tower, engine: GameEngine, sizeScale: number): void {
    const ctx = this.ctx;
    const t = engine.time;
    const rx = 43 * sizeScale;
    const ry = 21.5 * sizeScale;

    if (tw.type === 'barracks' && tw.branch === 'b') {
      // @bot Scrapers: animated cyan speed-aura ring + expanding buff ripple!
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.9)';
      ctx.fillStyle = 'rgba(6, 182, 212, 0.22)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating dashed speed-aura tech ring
      ctx.save();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -t * 28;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx + 5, ry + 2.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Gentle expanding cyan haste pulse ripple
      const rf = (t * 0.72 + tw.id * 0.23) % 1;
      ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - rf) * 0.42})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx + rf * 34, ry + rf * 17, 0, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    if (tw.type === 'artillery' && tw.branch === 'a') {
      // YOLO Bomber: orange-amber caution hazard ring
      ctx.fillStyle = 'rgba(249, 115, 22, 0.22)';
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = t * 18;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx + 4, ry + 2, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (tw.type === 'artillery' && tw.branch === 'b') {
      // Spin Shockwave: expanding golden acoustic shockwave ground ring
      const sf = (t * 0.85 + tw.id * 0.4) % 1;
      ctx.fillStyle = 'rgba(250, 204, 21, 0.2)';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = `rgba(254, 240, 138, ${(1 - sf) * 0.6})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx + sf * 24, ry + sf * 12, 0, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    if ((tw.type as string) === 'beacon' && tw.branch === 'a') {
      // Trend Booster: vibrant golden-magenta pulsing PR broadcast ground halo + expanding wave!
      const bf = (t * 0.8 + tw.id * 0.27) % 1;
      ctx.fillStyle = 'rgba(192, 38, 211, 0.24)';
      ctx.strokeStyle = '#f0abfc';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = `rgba(254, 240, 138, ${(1 - bf) * 0.72})`;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx + bf * 28, ry + bf * 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    if ((tw.type as string) === 'beacon' && tw.branch === 'b') {
      // Venture Vault: opulent golden-emerald dividend halo + orbiting coin glints!
      ctx.fillStyle = 'rgba(234, 179, 8, 0.24)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 6, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const a = t * 1.5 + (i * Math.PI) / 2 + tw.id;
        this.drawFourPointStar(Math.cos(a) * rx, 6 + Math.sin(a) * ry, 4.4, '#fef08a');
      }
      return;
    }

    // Default signature branch aura rings
    const palette: Record<string, { fill: string; stroke: string }> = {
      'barracks:a': { fill: 'rgba(220, 38, 38, 0.24)', stroke: '#f87171' },
      'archer:a': {
        fill: `rgba(239, 68, 68, ${0.22 + tw.rampStacks * 0.035})`,
        stroke: tw.rampStacks >= 3 ? '#fef08a' : '#f97316',
      },
      'archer:b': { fill: 'rgba(234, 179, 8, 0.22)', stroke: '#fde047' },
      'mage:a': { fill: 'rgba(250, 204, 21, 0.24)', stroke: '#fde047' },
      'mage:b': { fill: 'rgba(168, 85, 247, 0.28)', stroke: '#e879f9' },
    };
    const p = palette[`${tw.type}:${tw.branch}`] ?? {
      fill: 'rgba(168, 85, 247, 0.26)',
      stroke: '#fde047',
    };

    ctx.fillStyle = p.fill;
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(0, 6, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  private drawTowerLv3BackOverlay(tw: Tower, engine: GameEngine, _w: number, h: number): void {
    const t = engine.time;
    const topY = 16 - h;

    // Back-half of orbiting cyan @bot drone (barracks B)
    if (tw.type === 'barracks' && tw.branch === 'b') {
      const ang = t * 2.5 + tw.id;
      if (Math.sin(ang) < 0) {
        this.drawBotDrone(Math.cos(ang) * 34, topY + 22 + Math.sin(ang) * 11, t, 0.86);
      }
    }

    // Back-half of orbiting golden stars (mage A)
    if (tw.type === 'mage' && tw.branch === 'a') {
      const orbY = topY + h * 0.16;
      for (let i = 0; i < 3; i++) {
        const ang = t * 2.4 + (i * Math.PI * 2) / 3 + tw.id;
        if (Math.sin(ang) < 0) {
          const sx = Math.cos(ang) * 24;
          const sy = orbY + Math.sin(ang) * 8 + Math.cos(ang * 2) * 2;
          this.drawFivePointStar(sx, sy, 5.2, '#f59e0b', '#78350f');
        }
      }
    }
  }

  private drawTowerLv3FrontOverlay(tw: Tower, engine: GameEngine, w: number, h: number): void {
    const ctx = this.ctx;
    const t = engine.time;
    const topY = 16 - h;

    // 1. BARRACKS A (VOUCHED Knights): crimson ban-shield crest & forged iron trim
    if (tw.type === 'barracks' && tw.branch === 'a') {
      // Forged dark-iron spiked parapet shoulder trim
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6;
      for (const sx of [-w * 0.38, w * 0.38]) {
        ctx.beginPath();
        ctx.moveTo(sx - 5, topY + h * 0.56);
        ctx.lineTo(sx, topY + h * 0.45);
        ctx.lineTo(sx + 5, topY + h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Iron trim bar across battlements
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-w * 0.42, topY + h * 0.54, w * 0.84, 5, 2);
      ctx.fill();
      ctx.stroke();

      // Prominent crimson VOUCHED ban-shield crest mounted on the front keep!
      const cy = topY + h * 0.65;
      ctx.save();
      ctx.translate(0, cy);
      // Kite shield backing
      ctx.fillStyle = '#991b1b';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-12, -11);
      ctx.lineTo(12, -11);
      ctx.lineTo(11, 3);
      ctx.lineTo(0, 13);
      ctx.lineTo(-11, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Steel rim
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // Crisp white prohibition circle + slash
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(0, -1, 6.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-4.3, -5.3);
      ctx.lineTo(4.3, 3.3);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // 2. BARRACKS B (@bot Scrapers): glowing cyan bot drone orbiting the roof + antenna beacon
    if (tw.type === 'barracks' && tw.branch === 'b') {
      // Glowing cyan rooftop beacon crystal
      const pulse = 0.65 + 0.35 * Math.sin(t * 7 + tw.id);
      ctx.fillStyle = `rgba(34, 211, 238, ${0.42 * pulse})`;
      ctx.beginPath();
      ctx.arc(0, topY + 6, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#67e8f9';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, topY + 6, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Orbiting track faint ellipse
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, topY + 22, 34, 11, 0, 0, Math.PI);
      ctx.stroke();

      // Front-half of orbiting cyan bot drone
      const ang = t * 2.5 + tw.id;
      if (Math.sin(ang) >= 0) {
        this.drawBotDrone(Math.cos(ang) * 34, topY + 22 + Math.sin(ang) * 11, t, 1.05);
      }
      return;
    }

    // 3. ARCHER A (4.0x Gatling): heated red glow & rapid muzzle flash sparks
    if (tw.type === 'archer' && tw.branch === 'a') {
      const mx = w * 0.34;
      const my = topY + h * 0.19;
      const heat = 0.45 + (tw.rampStacks / 6) * 0.55;
      const heatPulse = 0.78 + 0.22 * Math.sin(t * 14 + tw.id);

      // Glowing red-hot barrel heat aura
      const glow = ctx.createRadialGradient(mx, my, 2, mx, my, 18 + tw.rampStacks * 1.4);
      glow.addColorStop(0, `rgba(254, 202, 202, ${0.72 * heat * heatPulse})`);
      glow.addColorStop(0.45, `rgba(239, 68, 68, ${0.58 * heat})`);
      glow.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mx, my, 18 + tw.rampStacks * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Heated red rotary barrel vent stripes
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(mx - 10, my - 4);
      ctx.lineTo(mx + 2, my - 4);
      ctx.moveTo(mx - 10, my + 2);
      ctx.lineTo(mx + 2, my + 2);
      ctx.stroke();

      // Rising subtle heat shimmer sparks
      for (let i = 0; i < 2; i++) {
        const sf = (t * 2.8 + i * 0.5 + tw.id) % 1;
        const sx = mx - 2 + Math.sin(t * 9 + i * 3) * 5;
        const sy = my - 6 - sf * 18;
        ctx.fillStyle = `rgba(251, 146, 60, ${(1 - sf) * 0.85})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2 * (1 - sf * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Rapid comic starburst muzzle flash sparks whenever firing!
      if (tw.recoil > 0.15) {
        const flashR = 8 + tw.recoil * 11;
        ctx.save();
        ctx.translate(mx + 7, my - 1);
        ctx.rotate(tw.shotsFired * 1.1);
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const r = i % 2 === 0 ? flashR : flashR * 0.42;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, flashR * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }

    // 4. ARCHER B (Trademark Sniper): golden crosshair scope glint & brass scope
    if (tw.type === 'archer' && tw.branch === 'b') {
      const sx = w * 0.25;
      const sy = topY + h * 0.15;
      const glint = 0.55 + 0.45 * Math.sin(t * 5.2 + tw.id);

      // Mounted golden sniper scope housing
      ctx.fillStyle = '#ca8a04';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(sx - 12, sy - 4, 22, 8, 3);
      ctx.fill();
      ctx.stroke();

      // Golden crosshair scope ring
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(sx + 10, sy, 7.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(sx + 10, sy - 10);
      ctx.lineTo(sx + 10, sy + 10);
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + 20, sy);
      ctx.stroke();

      // Gleaming 4-point golden lens glint
      this.drawFourPointStar(sx + 10, sy, 5 + glint * 6.5, '#fef08a');
      this.drawFourPointStar(sx + 10, sy, 2.5 + glint * 3, '#ffffff');
      return;
    }

    // 5. MAGE A (30s Star Funnel): orbiting golden stars around the crystal!
    if (tw.type === 'mage' && tw.branch === 'a') {
      const orbY = topY + h * 0.16;
      const readyStun = tw.shotsFired % 3 === 2;

      // Subtle golden funnel halo ring above orb
      ctx.strokeStyle = readyStun ? '#fef08a' : 'rgba(250, 204, 21, 0.72)';
      ctx.lineWidth = readyStun ? 2.4 : 1.6;
      ctx.beginPath();
      ctx.ellipse(0, orbY - 13, 14, 4.2, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Front-half of 3 orbiting golden GitHub stars
      for (let i = 0; i < 3; i++) {
        const ang = t * 2.4 + (i * Math.PI * 2) / 3 + tw.id;
        if (Math.sin(ang) >= 0) {
          const sx = Math.cos(ang) * 24;
          const sy = orbY + Math.sin(ang) * 8 + Math.cos(ang * 2) * 2;
          const r = readyStun ? 7.2 : 6.2;
          this.drawFivePointStar(sx, sy, r, '#fde047', '#78350f');
          // Tiny trailing stardust dot
          const ta = ang - 0.35;
          ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
          ctx.beginPath();
          ctx.arc(Math.cos(ta) * 24, orbY + Math.sin(ta) * 8, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return;
    }

    // 6. MAGE B (Plaintext Arc): crackling violet Tesla arcs around the spire!
    if (tw.type === 'mage' && tw.branch === 'b') {
      const orbY = topY + h * 0.16;
      const hornY = topY + h * 0.24;
      const hornX = w * 0.34;

      // Twin glowing violet Tesla horn caps
      for (const side of [-1, 1]) {
        ctx.fillStyle = '#e879f9';
        ctx.strokeStyle = '#3b0764';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(side * hornX, hornY, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Quantized ~15fps deterministic crackling Tesla arcs between horns & crystal orb
      const step = Math.floor(t * 15) + tw.id * 13;
      const drawMiniArc = (x1: number, y1: number, x2: number, y2: number, seed: number) => {
        const mx1 = x1 + (x2 - x1) * 0.35 + (hash01(seed) - 0.5) * 11;
        const my1 = y1 + (y2 - y1) * 0.35 + (hash01(seed + 1) - 0.5) * 11;
        const mx2 = x1 + (x2 - x1) * 0.68 + (hash01(seed + 2) - 0.5) * 11;
        const my2 = y1 + (y2 - y1) * 0.68 + (hash01(seed + 3) - 0.5) * 11;

        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(mx1, my1);
        ctx.lineTo(mx2, my2);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      };

      drawMiniArc(-hornX, hornY, 0, orbY, step * 7);
      drawMiniArc(hornX, hornY, 0, orbY, step * 7 + 4);
      if (step % 3 !== 0) {
        drawMiniArc(-hornX, hornY, hornX, hornY - 12, step * 7 + 9);
      }
      return;
    }

    // 7. ARTILLERY A (YOLO Bomber): glowing orange warning embers & triple smoke puffs!
    if (tw.type === 'artillery' && tw.branch === 'a') {
      const mx = w * 0.16;
      const my = topY + h * 0.16;
      const glowPulse = 0.65 + 0.35 * Math.sin(t * 10 + tw.id);

      // Fiery orange barrel mouth glow
      const mg = ctx.createRadialGradient(mx, my, 2, mx, my, 17);
      mg.addColorStop(0, `rgba(254, 215, 170, ${0.85 * glowPulse})`);
      mg.addColorStop(0.5, `rgba(249, 115, 22, ${0.62 * glowPulse})`);
      mg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, 17, 0, Math.PI * 2);
      ctx.fill();

      // Triple staggered smoke puffs rising out of the YOLO mortar!
      for (let p = 0; p < 3; p++) {
        const pf = (t * 1.35 + p * 0.33 + tw.id * 0.2) % 1;
        const px = mx + 4 + pf * 14 + Math.sin(t * 4 + p * 2.1) * 4;
        const py = my - 4 - pf * 26;
        const pr = (4 + pf * 7.5) * (1 + tw.recoil * 0.35);
        ctx.fillStyle = `rgba(71, 85, 105, ${(1 - pf) * 0.62})`;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(251, 146, 60, ${(1 - pf) * 0.35})`;
        ctx.beginPath();
        ctx.arc(px - 1, py + 1, pr * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing orange warning embers drifting upward
      for (let e = 0; e < 4; e++) {
        const ef = (t * 1.9 + e * 0.25 + tw.id * 0.17) % 1;
        const ex = mx - 6 + ((e * 7) % 16) + Math.sin(t * 7 + e * 2.4) * 5;
        const ey = my - ef * 32;
        ctx.fillStyle = e % 2 === 0 ? `rgba(251, 146, 60, ${1 - ef})` : `rgba(254, 240, 138, ${1 - ef})`;
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2 * (1 - ef * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    // 8. ARTILLERY B (Spin Shockwave): heavy golden shockwave barrel ring!
    if (tw.type === 'artillery' && tw.branch === 'b') {
      const mx = w * 0.16;
      const my = topY + h * 0.17;
      const pulse = 0.5 + 0.5 * Math.sin(t * 5.8 + tw.id);

      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(-0.68); // aligned perpendicular to the angled mortar mouth

      // Heavy forged gold shockwave collar around muzzle
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 7.2, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 7.2, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, -0.8, 15.5, 6.4, 0, Math.PI, Math.PI * 2);
      ctx.stroke();

      // Expanding golden sonic wave ring lifting off the muzzle
      const wf = (t * 1.45 + tw.id * 0.3) % 1;
      ctx.strokeStyle = `rgba(254, 240, 138, ${(1 - wf) * 0.85})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -4 - wf * 14, 13 + wf * 9, 5 + wf * 3.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Golden glint on collar rim
      this.drawFourPointStar(-14, 0, 3.5 + pulse * 3, '#fef9c3');
      ctx.restore();
      return;
    }

    // 9. BEACON A (Trend Booster): glowing magenta-gold broadcast dish waves rising from spire!
    if ((tw.type as string) === 'beacon' && tw.branch === 'a') {
      const dishY = topY + h * 0.16;
      const pulse = 0.6 + 0.4 * Math.sin(t * 6.5 + tw.id);
      ctx.save();
      for (let i = 0; i < 2; i++) {
        const wf = (t * 1.45 + i * 0.5 + tw.id * 0.2) % 1;
        const rad = 11 + wf * 22;
        ctx.strokeStyle =
          i === 0
            ? `rgba(240, 171, 252, ${(1 - wf) * 0.92})`
            : `rgba(254, 240, 138, ${(1 - wf) * 0.9})`;
        ctx.lineWidth = 2.4 * (1 - wf * 0.45);
        ctx.beginPath();
        ctx.arc(0, dishY, rad, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();
      }
      this.drawFourPointStar(0, dishY - 4, 4.2 + pulse * 2.8, '#fef08a');
      ctx.restore();
      return;
    }

    // 10. BEACON B (Venture Vault): gleaming golden dividend coins & crown glint rising from spire!
    if ((tw.type as string) === 'beacon' && tw.branch === 'b') {
      const topDishY = topY + h * 0.16;
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const cf = (t * 1.15 + i * 0.33 + tw.id * 0.19) % 1;
        const cx = (i - 1) * 12 + Math.sin(t * 4.5 + i * 2) * 3;
        const cy = topDishY + 4 - cf * 24;
        const ca = Math.sin(cf * Math.PI);
        ctx.fillStyle = `rgba(250, 204, 21, ${0.95 * ca})`;
        ctx.strokeStyle = `rgba(120, 53, 15, ${0.9 * ca})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = `rgba(254, 249, 195, ${0.95 * ca})`;
        ctx.beginPath();
        ctx.arc(cx - 1, cy - 1, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawBotDrone(x: number, y: number, time: number, scale: number): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y + Math.sin(time * 9) * 1.8);
    ctx.scale(scale, scale);

    // Thruster glow beneath drone
    ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 7, 5, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rounded mechanical drone body
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-7.5, -5.5, 15, 11, 4.5);
    ctx.fill();
    ctx.stroke();

    // Glowing cyan visor eyes
    ctx.fillStyle = '#67e8f9';
    ctx.fillRect(-4.5, -2, 3.2, 3.2);
    ctx.fillRect(1.3, -2, 3.2, 3.2);

    // Tiny antenna with blinking tip
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -5.5);
    ctx.lineTo(0, -10);
    ctx.stroke();
    ctx.fillStyle = Math.sin(time * 12) > 0 ? '#fef08a' : '#22d3ee';
    ctx.beginPath();
    ctx.arc(0, -10.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  private computeMeleeLunge(
    lungeTimer: number,
    engaged: boolean,
    attackTimer: number,
    attackCooldown: number
  ): number {
    if (lungeTimer > 0) {
      const p = Math.min(1, lungeTimer / 0.2);
      return Math.sin(p * Math.PI * 0.5);
    }
    if (engaged && attackCooldown > 0 && attackTimer > 0) {
      const sinceStrike = attackCooldown - attackTimer;
      if (sinceStrike >= 0 && sinceStrike < 0.2) {
        const frac = 1 - sinceStrike / 0.2;
        return Math.sin(frac * Math.PI * 0.5);
      }
    }
    return 0;
  }

  private drawMeleeSlashArc(dir: number, radius: number, centerY: number, intensity: number, color: string): void {
    if (intensity < 0.35) return;
    const ctx = this.ctx;
    const alpha = Math.min(1, (intensity - 0.35) / 0.65);
    const sweepScale = 0.92 + (1 - alpha) * 0.22;
    const rOut = radius * sweepScale;
    const rIn = rOut * 0.68;

    ctx.save();
    ctx.globalAlpha = alpha * 0.92;
    ctx.translate(dir * (radius * 0.5), centerY);
    if (dir < 0) ctx.scale(-1, 1);

    // Tapered comic crescent slash silhouette
    ctx.fillStyle = color;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, rOut, -Math.PI * 0.42, Math.PI * 0.36);
    ctx.arc(-rOut * 0.24, 0, rIn, Math.PI * 0.32, -Math.PI * 0.38, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hot white inner specular slash edge
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8 * alpha + 0.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1.2, 0, rOut - 2.2, -Math.PI * 0.32, Math.PI * 0.26);
    ctx.stroke();
    ctx.restore();
  }

  private drawHeroSonicSlash(dir: number, lungeTimer: number, fallbackIntensity: number): void {
    const ctx = this.ctx;
    // Progress 0 at instant of megaphone strike -> 1 as sonic shockwave expands out
    const activeByTimer = lungeTimer > 0.08;
    const progress = activeByTimer
      ? Math.max(0, Math.min(1, 1 - (lungeTimer - 0.08) / 0.16))
      : Math.max(0, Math.min(1, 1 - fallbackIntensity));
    const alpha = activeByTimer ? Math.max(0.25, 1 - progress * 0.72) : Math.min(1, fallbackIntensity);
    const baseR = 26 + progress * 14;

    ctx.save();
    ctx.translate(dir * (18 + progress * 8), -26);
    if (dir < 0) ctx.scale(-1, 1);

    // 1. Punchy tapered comic crescent swipe (crimson -> blazing gold core)
    ctx.save();
    ctx.globalAlpha = alpha * 0.92;
    const cresGrad = ctx.createLinearGradient(0, -baseR, baseR, baseR);
    cresGrad.addColorStop(0, '#fde047');
    cresGrad.addColorStop(0.5, '#f97316');
    cresGrad.addColorStop(1, '#ef4444');
    ctx.fillStyle = cresGrad;
    ctx.strokeStyle = 'rgba(69, 10, 10, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, baseR, -Math.PI * 0.44, Math.PI * 0.38);
    ctx.arc(-baseR * 0.28, 0, baseR * 0.72, Math.PI * 0.33, -Math.PI * 0.39, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hot white razor highlight along crescent front
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4 * alpha;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1.5, 0, baseR - 2.5, -Math.PI * 0.34, Math.PI * 0.28);
    ctx.stroke();
    ctx.restore();

    // 2. Twin megaphone sonic shockwave arcs radiating outward ("(((")
    for (let w = 0; w < 2; w++) {
      const wr = baseR + 7 + w * 11 + progress * (8 + w * 6);
      const wa = Math.max(0, alpha * (w === 0 ? 0.9 : 0.65));
      ctx.save();
      ctx.globalAlpha = wa;
      ctx.strokeStyle = w === 0 ? '#fef08a' : '#fca5a5';
      ctx.lineWidth = (w === 0 ? 3.2 : 2.1) * alpha + 0.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(2, 0, wr, -Math.PI * 0.31, Math.PI * 0.27);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Comic kinetic burst ticks + impact sparkle star
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    for (const ang of [-0.46, 0.02, 0.42]) {
      const r0 = baseR + 4;
      const r1 = baseR + 13 + progress * 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
      ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
      ctx.stroke();
    }
    this.drawFourPointStar(baseR * 0.92, -baseR * 0.28, 6.5 * alpha, '#ffffff');
    ctx.restore();

    ctx.restore();
  }

  private drawGuardCrescentSlash(
    dir: number,
    radius: number,
    centerY: number,
    lungeTimer: number,
    fallbackIntensity: number,
    variant: Guard['variant']
  ): void {
    const ctx = this.ctx;
    const activeByTimer = lungeTimer > 0.08;
    const progress = activeByTimer
      ? Math.max(0, Math.min(1, 1 - (lungeTimer - 0.08) / 0.14))
      : Math.max(0, Math.min(1, 1 - fallbackIntensity));
    const alpha = activeByTimer ? Math.max(0.28, 1 - progress * 0.68) : Math.min(1, fallbackIntensity);
    const rOut = radius * (0.98 + progress * 0.34);
    const rIn = rOut * 0.62;

    const palette =
      variant === 'vouched'
        ? { outer: '#ef4444', mid: '#fca5a5', spark: '#fef08a' }
        : variant === 'bot' || (variant as string) === 'holo'
          ? { outer: '#06b6d4', mid: '#67e8f9', spark: '#ecfeff' }
          : { outer: '#f59e0b', mid: '#fef08a', spark: '#ffffff' };

    ctx.save();
    ctx.translate(dir * (10 + progress * 5), centerY);
    if (dir < 0) ctx.scale(-1, 1);

    // Outer glow arc
    ctx.save();
    ctx.globalAlpha = alpha * 0.45;
    ctx.strokeStyle = palette.outer;
    ctx.lineWidth = 6 * alpha;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, rOut, -Math.PI * 0.42, Math.PI * 0.36);
    ctx.stroke();
    ctx.restore();

    // Snappy filled comic crescent blade arc
    ctx.save();
    ctx.globalAlpha = alpha * 0.95;
    const grad = ctx.createLinearGradient(0, -rOut, rOut, rOut);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.45, palette.mid);
    grad.addColorStop(1, palette.outer);
    ctx.fillStyle = grad;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(0, 0, rOut, -Math.PI * 0.46, Math.PI * 0.4);
    ctx.arc(-rOut * 0.28, 0, rIn, Math.PI * 0.34, -Math.PI * 0.41, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // White-hot leading razor edge
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.9 * alpha;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1, 0, rOut - 1.8, -Math.PI * 0.34, Math.PI * 0.28);
    ctx.stroke();

    // Tiny impact glint star + comic speed ticks
    ctx.strokeStyle = palette.spark;
    ctx.lineWidth = 1.4;
    for (const ang of [-0.35, 0.28]) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * (rOut + 2), Math.sin(ang) * (rOut + 2));
      ctx.lineTo(Math.cos(ang) * (rOut + 8), Math.sin(ang) * (rOut + 8));
      ctx.stroke();
    }
    this.drawFourPointStar(rOut * 0.88, -rOut * 0.2, 4.8 * alpha, palette.spark);
    ctx.restore();

    ctx.restore();
  }

  private drawSelectionHalo(radius: number, time: number, isVip: boolean): void {
    const ctx = this.ctx;
    const pulse = 1 + Math.sin(time * 6.5) * 0.05;
    const rx = Math.max(22, radius * 1.44);
    const ry = rx * 0.5;
    const primary = isVip ? '#fef08a' : '#38bdf8';
    const accent = isVip ? '#f59e0b' : '#fde047';
    const fill = isVip ? 'rgba(250, 204, 21, 0.26)' : 'rgba(56, 189, 248, 0.22)';

    ctx.save();
    ctx.translate(0, 4);

    // Soft glowing ground fill
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * pulse, ry * pulse, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rotating dashed outer tactical lock ring
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -time * 36;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * pulse, ry * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crisp inner focus rim
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.84, ry * 0.84, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 4 orbiting diamond reticle markers around perimeter
    for (let i = 0; i < 4; i++) {
      const a = time * 1.8 + (i * Math.PI) / 2;
      const px = Math.cos(a) * rx * pulse;
      const py = Math.sin(a) * ry * pulse;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(px, py - 4);
      ctx.lineTo(px + 3.5, py);
      ctx.lineTo(px, py + 4);
      ctx.lineTo(px - 3.5, py);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawSelectionCaret(y: number, time: number, isVip: boolean): void {
    const ctx = this.ctx;
    const bob = Math.sin(time * 8) * 3;
    ctx.save();
    ctx.translate(0, y + bob);
    ctx.fillStyle = isVip ? '#fef08a' : '#38bdf8';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.lineTo(6, -7);
    ctx.lineTo(0, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawDyingUnits(): void {
    if (this.dyingUnits.length === 0) return;
    const ctx = this.ctx;
    for (const d of this.dyingUnits) {
      const ratio = Math.max(0, Math.min(1, d.life / d.maxLife));
      const img = assets.get(d.key);
      ctx.save();
      ctx.translate(d.x, d.y);
      if (d.isBoss) {
        const ringR = (1 - ratio) * 95 + 16;
        ctx.strokeStyle = `rgba(250, 204, 21, ${ratio * 0.85})`;
        ctx.lineWidth = 4 * ratio + 1;
        ctx.beginPath();
        ctx.arc(0, -28, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = Math.min(1, ratio * 1.45);
      ctx.rotate(d.rot);
      const shrink = 0.65 + ratio * 0.35;
      ctx.scale(d.facing < 0 ? -shrink : shrink, shrink);
      if (img) {
        const h = (img.height / img.width) * d.spriteW;
        ctx.drawImage(img, -d.spriteW / 2, 7 - h, d.spriteW, h);
        if (ratio > 0.6) {
          this.drawHitFlashOverlay(d.key, img, -d.spriteW / 2, 7 - h, d.spriteW, h, 0.9, 0.2);
        }
      } else {
        ctx.fillStyle = d.isBoss ? '#f59e0b' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(0, -18, d.isBoss ? 26 : 14, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawHero(engine: GameEngine): void {
    const h = engine.hero;
    const ctx = this.ctx;
    const heroId = getHeroId(h);
    const invulnTimer = getHeroInvulnTimer(h);
    const tauntTimer = getHeroTauntTimer(h);
    const heroKey: AssetKey =
      heroId === 'pr_queen'
        ? ('hero-queen' as AssetKey)
        : heroId === 'intern'
          ? ('hero-intern' as AssetKey)
          : heroId === 'ai_bot'
            ? ('hero-bot' as AssetKey)
            : heroId === 'vc_whale'
              ? ('hero-whale' as AssetKey)
              : h.stance === 'vip'
                ? 'hero-vip'
                : 'hero-rage';
    const heroWalkKey: AssetKey =
      heroId === 'pr_queen'
        ? ('hero-queen-walk' as AssetKey)
        : heroId === 'intern'
          ? ('hero-intern-walk' as AssetKey)
          : heroId === 'ai_bot'
            ? ('hero-bot-walk' as AssetKey)
            : heroId === 'vc_whale'
              ? ('hero-whale-walk' as AssetKey)
              : h.stance === 'vip'
                ? 'hero-vip-walk'
                : 'hero-rage-walk';
    const img = assets.get(heroKey);
    const isAiBot = heroId === 'ai_bot';
    const isVcWhale = heroId === 'vc_whale';

    ctx.save();
    ctx.translate(h.x, h.y);

    // Escorting VIP sparkle tether + floating hearts & stars when bowing beside a Golden VIP!
    if (h.stance === 'vip' && h.escortingVipId !== null) {
      const vip = engine.vips.find((v) => v.id === h.escortingVipId && !v.fleeing);
      if (vip) {
        const dx = vip.x - h.x;
        const dy = vip.y - h.y;
        ctx.save();
        ctx.strokeStyle =
          heroId === 'pr_queen' ? 'rgba(103, 232, 249, 0.62)' : 'rgba(254, 240, 138, 0.5)';
        ctx.lineWidth = heroId === 'pr_queen' ? 2.8 : 2.5;
        ctx.setLineDash([5, 5]);
        ctx.lineDashOffset = -engine.time * 24;
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(dx, dy - 16);
        ctx.stroke();
        ctx.restore();

        // Rising heart & golden star particles floating right between Hero & the Golden VIP
        for (let i = 0; i < 4; i++) {
          const pf = (engine.time * 0.95 + i * 0.25) % 1;
          const px = dx * (0.25 + (i % 3) * 0.25) + Math.sin(engine.time * 4 + i * 2) * 8;
          const py = dy * 0.45 - 24 - pf * 36;
          ctx.save();
          ctx.globalAlpha = Math.sin(pf * Math.PI);
          if (i % 2 === 0) {
            this.drawMiniHeart(px, py, 5.2, heroId === 'pr_queen' ? '#f43f5e' : '#fb7185');
          } else {
            this.drawFivePointStar(px, py, 5.2, '#fde047', '#854d0e');
          }
          ctx.restore();
        }
      }
    }

    // Ring-light apology halo (authentic studio LED ring-light!)
    if (h.apologyAuraTimer > 0) {
      const r = 34 + Math.sin(engine.time * 10) * 3.5;
      const fade = Math.min(1, h.apologyAuraTimer / 0.8);
      ctx.save();
      ctx.globalAlpha = fade;
      // Soft studio glow behind ring
      const rg = ctx.createRadialGradient(0, -34, r * 0.55, 0, -34, r + 14);
      rg.addColorStop(0, 'rgba(254, 249, 195, 0)');
      rg.addColorStop(0.7, 'rgba(254, 240, 138, 0.45)');
      rg.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, -34, r + 14, 0, Math.PI * 2);
      ctx.fill();

      // Double bright LED ring
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(0, -34, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, -34, r, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating studio star glints on ring
      for (let i = 0; i < 4; i++) {
        const a = engine.time * 2.2 + (i * Math.PI) / 2;
        this.drawFourPointStar(Math.cos(a) * r, -34 + Math.sin(a) * r, 6.5, '#ffffff');
      }
      ctx.restore();
    }

    // Stance floor ring (Gold when escorting VIP, Red when raging, Hero-themed idle)
    const heroRoadTheme = getRoadTheme(engine.getStage());
    if (heroRoadTheme === 'furnace' || heroRoadTheme === 'meta' || heroRoadTheme === 'casino') {
      this.drawFurnaceUnitRim(
        24,
        28,
        -22,
        h.stance === 'vip' || isVcWhale || heroRoadTheme === 'casino' ? 'gold' : 'blue'
      );
    }
    const ringPulse = 1 + Math.sin(engine.time * 5.5) * 0.05;
    ctx.strokeStyle =
      invulnTimer > 0
        ? '#fde047'
        : h.stance === 'vip'
          ? '#facc15'
          : h.stance === 'rage'
            ? heroId === 'pr_queen' || isAiBot
              ? '#22d3ee'
              : isVcWhale
                ? '#facc15'
                : '#ef4444'
            : heroId === 'pr_queen'
              ? '#fb7185'
              : heroId === 'intern'
                ? '#f59e0b'
                : isAiBot
                  ? '#22d3ee'
                  : isVcWhale
                    ? '#10b981'
                    : '#38bdf8';
    ctx.fillStyle =
      invulnTimer > 0
        ? 'rgba(250, 204, 21, 0.34)'
        : h.stance === 'vip'
          ? 'rgba(250, 204, 21, 0.28)'
          : h.stance === 'rage'
            ? heroId === 'pr_queen' || isAiBot
              ? 'rgba(34, 211, 238, 0.24)'
              : isVcWhale
                ? 'rgba(250, 204, 21, 0.26)'
                : 'rgba(239, 68, 68, 0.22)'
            : heroId === 'pr_queen'
              ? 'rgba(244, 63, 94, 0.20)'
              : heroId === 'intern'
                ? 'rgba(245, 158, 11, 0.22)'
                : isAiBot
                  ? 'rgba(34, 211, 238, 0.24)'
                  : isVcWhale
                    ? 'rgba(16, 185, 129, 0.24)'
                    : 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 4, 25 * ringPulse, 11.5 * ringPulse, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // AI Bot faint cyan hover thruster glow & holographic exhaust cone beneath hovering chassis
    if (isAiBot) {
      const hoverPulse = 0.78 + 0.22 * Math.sin(engine.time * 12);
      const thrGlow = this.getGlowSprite('aibot-thruster-cyan', 64, [
        [0, 'rgba(224, 242, 254, 0.72)'],
        [0.45, 'rgba(34, 211, 238, 0.36)'],
        [1, 'rgba(6, 182, 212, 0)'],
      ]);
      if (thrGlow) {
        ctx.save();
        ctx.globalAlpha = hoverPulse;
        ctx.drawImage(thrGlow, -26, -12, 52, 28);
        ctx.restore();
      }
      ctx.save();
      ctx.fillStyle = `rgba(103, 232, 249, ${0.55 * hoverPulse})`;
      ctx.beginPath();
      ctx.moveTo(-7, -4);
      ctx.lineTo(0, 4 + hoverPulse * 3);
      ctx.lineTo(7, -4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // PR Queen glamorous golden-cyan double VIP charm ring & orbiting sparkles when escorting VIP
    if (heroId === 'pr_queen' && h.stance === 'vip') {
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
      ctx.lineWidth = 1.9;
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -engine.time * 28;
      ctx.beginPath();
      ctx.ellipse(0, 4, 33 * ringPulse, 15.5 * ringPulse, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 4; i++) {
        const a = engine.time * 2.1 + (i * Math.PI) / 2;
        this.drawFourPointStar(
          Math.cos(a) * 33,
          4 + Math.sin(a) * 15.5,
          4.4,
          i % 2 === 0 ? '#fde047' : '#67e8f9'
        );
      }
      ctx.restore();
    }

    // Intern pulsing golden taunt shockwave ripples at feet while invulnTimer > 0 || tauntTimer > 0
    if (invulnTimer > 0 || tauntTimer > 0) {
      const tauntFade = Math.min(1, Math.max(invulnTimer, tauntTimer) * 2);
      const rp = (engine.time * 1.8) % 1;
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(1 - rp) * 0.85 * tauntFade})`;
      ctx.lineWidth = 2.8 - rp * 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 4, 24 + rp * 44, 11 + rp * 21, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const isMoving =
      Math.hypot(h.targetX - h.x, h.targetY - h.y) > 4 ||
      (h.stance === 'vip' && h.escortingVipId !== null);
    const heroLungeTimer = getLungeTimer(h);
    const lunge = this.computeMeleeLunge(heroLungeTimer, h.stance === 'rage', h.attackTimer, 0.76);
    const roadTheme = getRoadTheme(engine.getStage());
    if (isMoving && !engine.paused && !isAiBot) {
      this.emitFootDust('hero', h.x, h.y, h.walkPhase, h.facing, roadTheme, false);
    }

    const walkFrame = isMoving && lunge < 0.25 ? this.getWalkStripFrame(heroWalkKey, h.walkPhase) : null;
    const stridePulse = isMoving ? Math.abs(Math.sin(h.walkPhase)) : 0;
    const idleBreath = isMoving ? 0 : Math.sin(engine.time * 3.4) * 0.02;
    const walkLean = isMoving ? h.facing * (0.045 + Math.sin(h.walkPhase) * 0.03) : 0;
    const aiHoverLift = isAiBot ? 6 + Math.sin(engine.time * 5.6) * 3.0 : 0;
    const hop = isAiBot ? aiHoverLift : isMoving ? stridePulse * (walkFrame ? 3.2 : 5.5) : 0;
    const runSquashX = isAiBot
      ? 1 - idleBreath * 0.35
      : isMoving
        ? 1.03 - stridePulse * 0.055
        : 1 - idleBreath * 0.6;
    const runSquashY = isAiBot
      ? 1 + idleBreath * 0.5
      : isMoving
        ? 0.97 + stridePulse * 0.06
        : 1 + idleBreath;

    ctx.save();
    ctx.translate(
      h.facing * lunge * (heroId === 'pr_queen' || isAiBot || isVcWhale ? 5 : 11),
      -hop - lunge * 2.5
    );
    ctx.rotate(walkLean + h.facing * lunge * (heroId === 'pr_queen' || isAiBot || isVcWhale ? 0.06 : 0.14));
    ctx.scale(runSquashX * (1 + lunge * 0.08), runSquashY * (1 - lunge * 0.04));
    // Flip direction cleanly (hero-rage faces left by default; hero-vip, hero-queen, hero-intern, hero-bot & hero-whale face right by default)
    const naturalDir = heroId === 'theo' ? (h.stance === 'vip' ? 1 : -1) : 1;
    if (h.facing !== naturalDir) ctx.scale(-1, 1);

    if (walkFrame) {
      const refHt = img && img.width > 0 ? (img.height / img.width) * 64 : 76;
      const cellDraw = Math.round(refHt * (256 / 212));
      const footPad = Math.round(cellDraw * (10 / 256));
      const dx = -cellDraw / 2;
      const dy = 8 + footPad - cellDraw;
      ctx.drawImage(
        walkFrame.img,
        walkFrame.sx,
        walkFrame.sy,
        walkFrame.sw,
        walkFrame.sh,
        dx,
        dy,
        cellDraw,
        cellDraw
      );
      if (h.hitFlash > 0.2) {
        this.drawHitFlashOverlay(heroWalkKey, walkFrame.img, dx, dy, cellDraw, cellDraw, h.hitFlash, 0.2, {
          sx: walkFrame.sx,
          sy: walkFrame.sy,
          sw: walkFrame.sw,
          sh: walkFrame.sh,
        });
      }
    } else if (img) {
      const w = 64;
      const ht = (img.height / img.width) * w;
      ctx.drawImage(img, -w / 2, 8 - ht, w, ht);
      if (h.hitFlash > 0.2) {
        this.drawHitFlashOverlay(heroKey, img, -w / 2, 8 - ht, w, ht, h.hitFlash, 0.2);
      }
    } else if (isAiBot) {
      // Adorable hovering chrome-and-cyan AI Bot fallback silhouette
      ctx.fillStyle = h.hitFlash > 0.2 ? '#ffffff' : '#cbd5e1';
      ctx.strokeStyle = '#0e7490';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-16, -42, 32, 30, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-11, -34, 22, 12, 5);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(-7, -30, 5, 4);
      ctx.fillRect(2, -30, 5, 4);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -48, 12, 3.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isVcWhale) {
      // Stylish chibi tech-billionaire VC Whale fallback silhouette (navy fleece vest + gold watch + cash stack!)
      ctx.fillStyle = h.hitFlash > 0.2 ? '#ffffff' : '#1e3a8a';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-15, -38, 30, 34, 10);
      ctx.fill();
      ctx.stroke();
      // Crisp white collared shirt stripe
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-4, -36, 8, 18);
      // Green-gold cash stack held in hand
      ctx.fillStyle = '#22c55e';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.fillRect(10, -24, 13, 8);
      ctx.strokeRect(10, -24, 13, 8);
    } else {
      ctx.fillStyle =
        h.hitFlash > 0.2
          ? '#f8fafc'
          : heroId === 'pr_queen'
            ? '#be123c'
            : heroId === 'intern'
              ? '#0d9488'
              : '#111827';
      ctx.strokeStyle = heroId === 'pr_queen' ? '#22d3ee' : heroId === 'intern' ? '#fbbf24' : '#0f172a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -22, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Melee slash arc (Theo / Intern) OR cyan cast/plasma flash (PR Queen / AI Bot) OR golden cash toss flash (VC Whale)
    if (heroId === 'pr_queen' || isAiBot || isVcWhale) {
      if (heroLungeTimer > 0.08) {
        const flashA = Math.min(1, heroLungeTimer * 3.5);
        this.drawFourPointStar(
          h.facing * 20,
          -28 - hop,
          10 * flashA + 3,
          isVcWhale ? `rgba(250, 204, 21, ${flashA})` : `rgba(103, 232, 249, ${flashA})`
        );
        if (isAiBot || isVcWhale) {
          this.drawFourPointStar(
            h.facing * 20,
            -28 - hop,
            6 * flashA + 1.5,
            isVcWhale ? `rgba(74, 222, 128, ${flashA})` : `rgba(255, 255, 255, ${flashA})`
          );
        }
      }
    } else if (heroLungeTimer > 0.08 || (lunge > 0.35 && h.stance === 'rage')) {
      this.drawHeroSonicSlash(h.facing, heroLungeTimer, lunge);
    }

    // Intern gleaming golden invulnerability shield dome & "MY BAD!" taunt pulse when invulnTimer > 0!
    if (invulnTimer > 0) {
      const domeFade = Math.min(1, invulnTimer * 2.2);
      const domePulse = 0.86 + 0.14 * Math.sin(engine.time * 10);
      const domeY = -28;
      const domeR = 37;

      ctx.save();
      ctx.globalAlpha = domeFade;
      ctx.translate(0, domeY);

      const domeGrad = ctx.createRadialGradient(-6, -10, 6, 0, 0, domeR);
      domeGrad.addColorStop(0, `rgba(255, 253, 232, ${0.14 * domePulse})`);
      domeGrad.addColorStop(0.65, `rgba(250, 204, 21, ${0.26 * domePulse})`);
      domeGrad.addColorStop(0.95, `rgba(254, 240, 138, ${0.42 * domePulse})`);
      domeGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, domeR, 0, Math.PI * 2);
      ctx.fill();

      // Solid gleaming outer gold shield rim
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * domePulse})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, domeR - 1, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating inner golden shield dash ring + 4 orbiting shield stars
      ctx.save();
      ctx.rotate(engine.time * 2.4);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, domeR - 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        this.drawFourPointStar(Math.cos(a) * domeR, Math.sin(a) * domeR, 5.2, '#fef9c3');
      }
      ctx.restore();

      // Crisp pulsing comic "MY BAD!" taunt badge above shield dome
      const badgeBob = Math.sin(engine.time * 11) * 2.4;
      const by = -domeR - 18 + badgeBob;
      ctx.fillStyle = '#991b1b';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-30, by - 8, 60, 16, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef9c3';
      ctx.font = '900 9px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MY BAD!', 0, by + 0.5);

      ctx.restore();
    }

    // Hero HP bar + mini XP bar & localized Hero Nameplate pill
    const heroBarY = isAiBot ? -76 : -70;
    this.drawHealthBar(0, heroBarY, 46, h.hp / h.maxHp, invulnTimer > 0 ? '#facc15' : '#22c55e');
    const xpRatio = h.level >= 5 ? 1 : Math.min(1, h.xp / Math.max(1, h.nextXp));
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(-23, heroBarY + 7, 46, 3);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-23, heroBarY + 7, 46 * xpRatio, 3);

    const heroNameKey = `hero.${heroId}.name`;
    const localizedName = translate(engine.lang, heroNameKey);
    const displayName =
      localizedName !== heroNameKey
        ? localizedName
        : heroId === 'pr_queen'
          ? 'PR Queen'
          : heroId === 'intern'
            ? 'Intern'
            : heroId === 'ai_bot'
              ? 'AI Bot'
              : isVcWhale
                ? 'VC Whale'
                : 'Theo';
    const plateLabel = `${displayName} Lv${h.level}`;
    const plateFont = '800 9px system-ui, -apple-system, sans-serif';
    ctx.font = plateFont;
    const plateW = Math.max(58, Math.min(116, Math.ceil(ctx.measureText(plateLabel).width) + 14));

    if (heroId === 'pr_queen') {
      const qGrad = ctx.createLinearGradient(-plateW / 2, 11, plateW / 2, 26);
      qGrad.addColorStop(0, '#4c0519');
      qGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = qGrad;
      ctx.strokeStyle = h.stance === 'vip' ? '#facc15' : '#22d3ee';
    } else if (heroId === 'intern') {
      ctx.fillStyle = invulnTimer > 0 ? '#451a03' : '#0f2428';
      ctx.strokeStyle = invulnTimer > 0 ? '#fef08a' : h.stance === 'vip' ? '#facc15' : '#f59e0b';
    } else if (isAiBot) {
      const bGrad = ctx.createLinearGradient(-plateW / 2, 11, plateW / 2, 26);
      bGrad.addColorStop(0, '#082f49');
      bGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bGrad;
      ctx.strokeStyle = h.stance === 'vip' ? '#facc15' : '#38bdf8';
    } else if (isVcWhale) {
      // Gleaming golden-emerald billionaire nameplate!
      const wGrad = ctx.createLinearGradient(-plateW / 2, 11, plateW / 2, 26);
      wGrad.addColorStop(0, '#064e3b');
      wGrad.addColorStop(0.55, '#78350f');
      wGrad.addColorStop(1, '#451a03');
      ctx.fillStyle = wGrad;
      ctx.strokeStyle = '#fde047';
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = h.stance === 'vip' ? '#facc15' : '#475569';
    }
    ctx.lineWidth = isVcWhale ? 1.7 : 1.5;
    ctx.beginPath();
    ctx.roundRect(-plateW / 2, 11, plateW, 15, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle =
      h.stance === 'vip' || invulnTimer > 0 || isVcWhale
        ? '#fef08a'
        : heroId === 'pr_queen'
          ? '#cffafe'
          : heroId === 'intern'
            ? '#fef3c7'
            : isAiBot
              ? '#e0f2fe'
              : '#e2e8f0';
    ctx.font = plateFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(plateLabel, 0, 18.5, plateW - 8);

    ctx.restore();
  }

  private drawGuard(g: Guard, engine: GameEngine): void {
    const ctx = this.ctx;
    const isHolo = isHoloGuard(g);

    if (isHolo) {
      // AI Bot's Holographic Clone: translucent cyan hovering mini-bot (globalAlpha = 0.82) + scanline shimmer + subtle zap arc when shooting!
      const t = engine.time;
      const botImg = assets.get('hero-bot' as AssetKey);
      const hoverY = -5 + Math.sin(t * 6.4 + g.id * 1.3) * 2.6;
      const zapTimer = getGuardZapTimer(g);
      const lungeTimer = getLungeTimer(g);
      const isFiring = zapTimer > 0.02 || lungeTimer > 0.08;
      const fadeOut = g.tempLife !== undefined ? Math.min(1, Math.max(0.25, g.tempLife / 0.85)) : 1;

      ctx.save();
      ctx.translate(g.x, g.y);

      // Glowing cyan holographic projector pad beneath feet
      const projGlow = this.getGlowSprite('holo-proj-cyan', 64, [
        [0, 'rgba(165, 243, 252, 0.56)'],
        [0.52, 'rgba(34, 211, 238, 0.24)'],
        [1, 'rgba(6, 182, 212, 0)'],
      ]);
      if (projGlow) {
        ctx.save();
        ctx.globalAlpha = fadeOut * (0.76 + 0.24 * Math.sin(t * 10 + g.id));
        ctx.drawImage(projGlow, -22, -8, 44, 24);
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = fadeOut;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.92)';
      ctx.fillStyle = 'rgba(6, 182, 212, 0.22)';
      ctx.lineWidth = 1.7;
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = -t * 22;
      ctx.beginPath();
      ctx.ellipse(0, 3, 15.5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Translucent holographic mini-bot sprite (globalAlpha = 0.82) + cyan holographic shimmer scanlines
      ctx.save();
      ctx.globalAlpha = 0.82 * fadeOut;
      ctx.translate(0, hoverY);
      const glitchX = Math.sin(t * 34 + g.id * 7) > 0.94 ? (g.id % 2 === 0 ? 1.6 : -1.6) : 0;
      ctx.translate(glitchX, 0);
      if (g.facing < 0) ctx.scale(-1, 1);

      const w = 39;
      let h = 44;
      if (botImg && botImg.complete && botImg.naturalWidth > 0) {
        h = (botImg.height / botImg.width) * w;
        const bodyHolo = this.getGlowSprite('holo-body-cyan', 64, [
          [0, 'rgba(103, 232, 249, 0.42)'],
          [0.55, 'rgba(34, 211, 238, 0.22)'],
          [1, 'rgba(6, 182, 212, 0)'],
        ]);
        if (bodyHolo) {
          ctx.drawImage(bodyHolo, -w * 0.72, 4 - h * 1.05, w * 1.44, h * 1.15);
        }
        ctx.drawImage(botImg, -w / 2, 4 - h, w, h);
        // Translucent cyan holographic wireframe rim around clone silhouette
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(0, 4 - h * 0.52, w * 0.44, h * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // Crisp vector holographic mini-bot fallback
        ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
        ctx.strokeStyle = '#a5f3fc';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(-11, -30, 22, 22, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ecfeff';
        ctx.fillRect(-6, -22, 4, 3);
        ctx.fillRect(2, -22, 4, 3);
      }

      // Animated horizontal holographic scanline shimmer bars
      const scanY = 4 - h + ((t * 48 + g.id * 11) % Math.max(16, h));
      ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
      ctx.fillRect(-w * 0.42, scanY, w * 0.84, 1.8);
      ctx.fillStyle = 'rgba(103, 232, 249, 0.42)';
      for (let sy = 4 - h + 4; sy < 2; sy += 6) {
        ctx.fillRect(-w * 0.36, sy, w * 0.72, 0.9);
      }
      ctx.restore();

      // Subtle holographic cyan zap arc when shooting ground or flying enemies!
      if (isFiring) {
        const zapStrength = Math.max(Math.min(1, zapTimer * 4), Math.min(1, lungeTimer * 4));
        const engagedTarget =
          g.engagedEnemyId !== null ? engine.enemies.find((e) => e.id === g.engagedEnemyId) : null;
        let tx = g.facing * 42;
        let ty = -22 + hoverY;
        if (engagedTarget) {
          tx = engagedTarget.x - g.x;
          ty = engagedTarget.y - g.y - (isEnemyFlying(engagedTarget) ? 38 : 16);
        } else {
          // Nearest enemy (including flying drones!) within holo zap range (120px)
          let bestD = 128;
          for (const en of engine.enemies) {
            const d = Math.hypot(en.x - g.x, en.y - g.y);
            if (d < bestD) {
              bestD = d;
              tx = en.x - g.x;
              ty = en.y - g.y - (isEnemyFlying(en) ? 38 : 16);
            }
          }
        }
        const sx = g.facing * 12;
        const sy = -18 + hoverY;
        const mx1 = sx + (tx - sx) * 0.35 + Math.sin(t * 42 + g.id) * 5;
        const my1 = sy + (ty - sy) * 0.35 + Math.cos(t * 36 + g.id) * 5;
        const mx2 = sx + (tx - sx) * 0.7 - Math.sin(t * 38 + g.id) * 4.5;
        const my2 = sy + (ty - sy) * 0.7 + Math.sin(t * 44 + g.id) * 4.5;

        ctx.save();
        ctx.globalAlpha = zapStrength * fadeOut;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(mx1, my1);
        ctx.lineTo(mx2, my2);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 1.7;
        ctx.stroke();
        this.drawFourPointStar(sx, sy, 4.8 * zapStrength, '#ecfeff');
        this.drawFourPointStar(tx, ty, 5.2 * zapStrength, '#67e8f9');
        ctx.restore();
      }

      // Crisp cyan holo HP bar (or subtle remaining-lifetime bar) above clone
      if (g.hp < g.maxHp) {
        this.drawHealthBar(0, -45 + hoverY, 26, g.hp / g.maxHp, '#22d3ee');
      } else if (g.tempLife !== undefined) {
        this.drawHealthBar(0, -45 + hoverY, 24, Math.min(1, g.tempLife / 9), '#67e8f9');
      }

      ctx.restore();
      return;
    }

    const img = assets.get('guard-fan');
    ctx.save();
    ctx.translate(g.x, g.y);

    // Ground shadow
    const guardRoadTheme = getRoadTheme(engine.getStage());
    if (guardRoadTheme === 'furnace' || guardRoadTheme === 'meta' || guardRoadTheme === 'casino') {
      this.drawFurnaceUnitRim(15, 18, -14, guardRoadTheme === 'casino' ? 'gold' : 'blue');
    }
    ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 3, 14, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle specialization variant aura ring under Lv.3 / Fan guards
    if (g.variant === 'vouched') {
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
      ctx.fillStyle = 'rgba(220, 38, 38, 0.2)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 3, 16, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (g.variant === 'bot') {
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.88)';
      ctx.fillStyle = 'rgba(6, 182, 212, 0.22)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 3, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (g.variant === 'fan') {
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 3, 14, 6.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    const engagedTarget =
      g.engagedEnemyId !== null ? engine.enemies.find((e) => e.id === g.engagedEnemyId) : null;
    const isMoving = engagedTarget
      ? Math.hypot(engagedTarget.x + 16 - g.x, engagedTarget.y - g.y) > 10
      : Math.hypot(g.homeX - g.x, g.homeY - g.y) > 3;
    const isStunned = (g.stunTimer ?? 0) > 0;
    const inMelee = g.engagedEnemyId !== null && !g.salutingVip && !isMoving && !isStunned;
    const guardLungeTimer = getLungeTimer(g);
    const lunge = this.computeMeleeLunge(guardLungeTimer, inMelee, g.attackTimer, g.attackCooldown);
    const guardMoving = isMoving && !g.salutingVip && !isStunned && lunge < 0.25;
    if (guardMoving && !engine.paused) {
      this.emitFootDust(`g-${g.id}`, g.x, g.y, g.walkPhase, g.facing, getRoadTheme(engine.getStage()), false);
    }
    const walkFrame = guardMoving ? this.getWalkStripFrame('guard-fan-walk', g.walkPhase) : null;
    const stridePulse = guardMoving ? Math.abs(Math.sin(g.walkPhase)) : 0;
    const idleBreath = guardMoving ? 0 : Math.sin(engine.time * 3.8 + g.id) * 0.022;
    const walkLean = guardMoving ? g.facing * (0.04 + Math.sin(g.walkPhase) * 0.03) : 0;
    const hop = guardMoving ? stridePulse * (walkFrame ? 2.4 : 3.8) : 0;
    const runSquashX = guardMoving ? 1.03 - stridePulse * 0.05 : 1 - idleBreath * 0.5;
    const runSquashY = guardMoving ? 0.97 + stridePulse * 0.055 : 1 + idleBreath;

    ctx.save();
    ctx.translate(g.facing * lunge * 9.5, -hop - lunge * 2);
    ctx.rotate(walkLean + g.facing * lunge * 0.15);
    ctx.scale(runSquashX * (1 + lunge * 0.07), runSquashY * (1 - lunge * 0.04));
    if (g.facing > 0) ctx.scale(-1, 1);
    if (g.salutingVip) ctx.rotate(-0.18);

    const w = g.variant === 'vouched' ? 43 : 36;
    if (walkFrame) {
      const refHt = img && img.width > 0 ? (img.height / img.width) * w : w;
      const cellDraw = Math.round(refHt * (256 / 212));
      const footPad = Math.round(cellDraw * (10 / 256));
      const dx = -cellDraw / 2;
      const dy = 5 + footPad - cellDraw;
      ctx.drawImage(
        walkFrame.img,
        walkFrame.sx,
        walkFrame.sy,
        walkFrame.sw,
        walkFrame.sh,
        dx,
        dy,
        cellDraw,
        cellDraw
      );
      if (g.hitFlash > 0.25) {
        this.drawHitFlashOverlay('guard-fan-walk', walkFrame.img, dx, dy, cellDraw, cellDraw, g.hitFlash, 0.25, {
          sx: walkFrame.sx,
          sy: walkFrame.sy,
          sw: walkFrame.sw,
          sh: walkFrame.sh,
        });
      }
    } else if (img) {
      const h = (img.height / img.width) * w;
      ctx.drawImage(img, -w / 2, 5 - h, w, h);
      if (g.hitFlash > 0.25) {
        this.drawHitFlashOverlay('guard-fan', img, -w / 2, 5 - h, w, h, g.hitFlash, 0.25);
      }
    } else {
      ctx.fillStyle = g.hitFlash > 0.25 ? '#f8fafc' : '#4c1d95';
      ctx.beginPath();
      ctx.arc(0, -12, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (guardLungeTimer > 0.08 || lunge > 0.42) {
      this.drawGuardCrescentSlash(g.facing, 17, -16, guardLungeTimer, lunge, g.variant);
    }

    // Tiny bot visor glint above @bot Scraper guards
    if (g.variant === 'bot' && !g.salutingVip) {
      this.drawFourPointStar(0, -37 + Math.sin(engine.time * 7 + g.id) * 1.5, 4, '#67e8f9');
    }

    if (g.salutingVip) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-12, -54.5, 24, 21, 7.5);
      ctx.fill();
      ctx.stroke();
      drawCanvasIcon(ctx, 'userCheck', 0, -44, 15, '#fde047', 2.4);
    } else if (g.hp < g.maxHp) {
      this.drawHealthBar(0, -41, 26, g.hp / g.maxHp, g.variant === 'vouched' ? '#f87171' : '#38bdf8');
    }

    // Orbiting dizzy golden stars when stunned by Day 5 Boss Judge's gavel wave!
    if ((g.stunTimer ?? 0) > 0) {
      const syBase = -48;
      for (let i = 0; i < 3; i++) {
        const a = engine.time * 6.4 + (i * Math.PI * 2) / 3;
        const sx = Math.cos(a) * 11;
        const sy = syBase + Math.sin(a) * 3.8;
        this.drawFivePointStar(sx, sy, 3.6, '#fde047', '#713f12');
      }
    }

    ctx.restore();
  }

  private drawVip(v: VipUnit, engine: GameEngine, isSelected: boolean): void {
    const ctx = this.ctx;
    const img = assets.get('vip-exec');
    const t = engine.time;

    ctx.save();
    ctx.translate(v.x, v.y);

    const vipRoadTheme = getRoadTheme(engine.getStage());
    const isFurnace =
      vipRoadTheme === 'furnace' ||
      vipRoadTheme === 'studio' ||
      vipRoadTheme === 'meta' ||
      vipRoadTheme === 'casino';

    // Stage 3: Warm golden midnight rim bounce so Golden VIP & red carpet pop vividly on dark obsidian
    if (isFurnace && !v.fleeing) {
      this.drawFurnaceUnitRim(24, 28, -22, 'gold');
    }

    // Animated selection halo when player taps VIP to inspect
    if (isSelected) {
      this.drawSelectionHalo(22, t, true);
    }

    // Radiant golden spotlight cone descending onto active Golden VIP
    if (!v.fleeing) {
      const cone = ctx.createLinearGradient(0, -120, 0, 12);
      cone.addColorStop(0, 'rgba(254, 240, 138, 0)');
      cone.addColorStop(0.55, v.escortedByHero ? 'rgba(254, 240, 138, 0.22)' : 'rgba(250, 204, 21, 0.13)');
      cone.addColorStop(1, v.escortedByHero ? 'rgba(250, 204, 21, 0.3)' : 'rgba(250, 204, 21, 0.18)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(-14, -115);
      ctx.lineTo(14, -115);
      ctx.lineTo(32, 10);
      ctx.lineTo(-32, 10);
      ctx.closePath();
      ctx.fill();
    }

    // Plush Sparkling Red Carpet + Gold Fringe + Heart/Star Particles when Lord Theo escorts!
    if (v.escortedByHero && !v.fleeing) {
      ctx.save();
      if (isFurnace) {
        const carpetGlow = ctx.createRadialGradient(0, 5, 10, 0, 5, 68);
        carpetGlow.addColorStop(0, 'rgba(250, 204, 21, 0.32)');
        carpetGlow.addColorStop(0.55, 'rgba(239, 68, 68, 0.24)');
        carpetGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = carpetGlow;
        ctx.beginPath();
        ctx.ellipse(0, 5, 68, 28, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Carpet drop shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.beginPath();
      ctx.roundRect(-48, -3, 96, 22, 5);
      ctx.fill();

      // Golden fringe tassels on left & right ends
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      for (let f = -4; f <= 12; f += 4) {
        ctx.beginPath();
        ctx.moveTo(-53, f);
        ctx.lineTo(-47, f);
        ctx.moveTo(47, f);
        ctx.lineTo(53, f);
        ctx.stroke();
      }

      // Plush crimson velvet runner
      const rGrad = ctx.createLinearGradient(0, -6, 0, 15);
      rGrad.addColorStop(0, '#ef4444');
      rGrad.addColorStop(0.5, '#b91c1c');
      rGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = rGrad;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-47, -6, 94, 21, 4);
      ctx.fill();
      ctx.stroke();

      // Inner gilded edge stripes
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.78)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-43, -2);
      ctx.lineTo(43, -2);
      ctx.moveTo(-43, 11);
      ctx.lineTo(43, 11);
      ctx.stroke();

      // Animated travelling gold shimmer sweep across the carpet
      const sweepX = -42 + ((t * 68 + v.id * 23) % 84);
      ctx.fillStyle = 'rgba(254, 249, 195, 0.35)';
      ctx.beginPath();
      ctx.moveTo(sweepX - 6, -5);
      ctx.lineTo(sweepX + 4, -5);
      ctx.lineTo(sweepX - 2, 14);
      ctx.lineTo(sweepX - 12, 14);
      ctx.closePath();
      ctx.fill();

      // Twinkling carpet sparkles
      for (let s = 0; s < 4; s++) {
        const sp = Math.max(0, Math.sin(t * 7 + s * 1.8));
        if (sp < 0.25) continue;
        const sx = -34 + s * 22;
        const sy = s % 2 === 0 ? -4 : 12;
        this.drawFourPointStar(sx, sy, 3.2 + sp * 3.5, '#fef9c3');
      }
      ctx.restore();
    }

    // Golden VIP spotlight floor ring!
    const ringPulse = 1 + Math.sin(t * 6 + v.id) * 0.06;
    ctx.strokeStyle = v.fleeing ? '#ef4444' : '#facc15';
    ctx.fillStyle = v.fleeing ? 'rgba(239, 68, 68, 0.22)' : 'rgba(250, 204, 21, 0.28)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 4, 23 * ringPulse, 10.5 * ringPulse, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const vipDir = v.fleeing ? -1 : (v.facing ?? 1);
    if (!engine.paused) {
      this.emitFootDust(`v-${v.id}`, v.x, v.y, v.walkPhase, vipDir, getRoadTheme(engine.getStage()), v.fleeing);
    }
    const walkFrame = this.getWalkStripFrame('vip-exec-walk', v.walkPhase);
    const stridePulse = Math.abs(Math.sin(v.walkPhase));
    const hop = stridePulse * (walkFrame ? (v.fleeing ? 4.2 : 2.5) : 4.2);
    const vipLean = vipDir * (v.fleeing ? 0.075 : 0.025) + Math.sin(v.walkPhase) * (v.fleeing ? 0.045 : 0.025);
    const runSquashX = 1.028 - stridePulse * 0.05;
    const runSquashY = 0.972 + stridePulse * 0.055;
    ctx.save();
    ctx.translate(0, -hop);
    ctx.rotate(vipLean);
    ctx.scale(runSquashX, runSquashY);
    if (vipDir < 0) ctx.scale(-1, 1);
    if (walkFrame) {
      const refHt = img && img.width > 0 ? (img.height / img.width) * 54 : 68;
      const cellDraw = Math.round(refHt * (256 / 212));
      const footPad = Math.round(cellDraw * (10 / 256));
      ctx.drawImage(
        walkFrame.img,
        walkFrame.sx,
        walkFrame.sy,
        walkFrame.sw,
        walkFrame.sh,
        -cellDraw / 2,
        6 + footPad - cellDraw,
        cellDraw,
        cellDraw
      );
    } else if (img) {
      const w = 54;
      const h = (img.height / img.width) * w;
      ctx.drawImage(img, -w / 2, 6 - h, w, h);
    } else {
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(0, -18, 15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Floating heart & golden star particles shimmering around escorted VIP
    if (v.escortedByHero && !v.fleeing) {
      for (let i = 0; i < 3; i++) {
        const pf = (t * 0.85 + i * 0.33 + v.id) % 1;
        const px = Math.cos(i * 2.1 + t * 2.5) * 26;
        const py = -16 - pf * 42;
        ctx.save();
        ctx.globalAlpha = Math.sin(pf * Math.PI);
        if (i === 1) {
          this.drawMiniHeart(px, py, 5, '#fb7185');
        } else {
          this.drawFivePointStar(px, py, 5, '#fde047', '#854d0e');
        }
        ctx.restore();
      }
    }

    // VIP payout tag (auto-sized for all 18 languages)
    const vipTagText = v.fleeing
      ? translate(engine.lang, 'canvas.run')
      : v.escortedByHero
        ? translate(engine.lang, 'canvas.vip2x')
        : translate(engine.lang, 'canvas.vip');
    const vipTagIcon: IconName = v.fleeing
      ? 'alertTriangle'
      : v.escortedByHero
        ? 'crown'
        : 'briefcase';
    const vipFont = 'bold 10px system-ui, -apple-system, sans-serif';
    const vipIconSize = 11;
    const vipGap = 4;
    ctx.font = vipFont;
    const vipTagW = Math.max(
      58,
      Math.min(138, Math.ceil(ctx.measureText(vipTagText).width + vipIconSize + vipGap) + 14)
    );
    ctx.fillStyle = v.fleeing ? '#991b1b' : v.escortedByHero ? '#a16207' : '#854d0e';
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-vipTagW / 2, -68, vipTagW, 17, 6);
    ctx.fill();
    ctx.stroke();
    this.drawCenteredIconLabel(vipTagIcon, vipTagText, 0, -59.5, {
      iconSize: vipIconSize,
      iconColor: '#fde047',
      textColor: '#fef08a',
      font: vipFont,
      gap: vipGap,
      strokeWidth: 2.2,
      maxTextWidth: vipTagW - vipIconSize - vipGap - 10,
    });

    if (isSelected) {
      this.drawSelectionCaret(-74, t, true);
    }

    ctx.restore();
  }

  private drawEnemy(e: Enemy, engine: GameEngine, isSelected: boolean): void {
    const ctx = this.ctx;
    const key = `enemy-${e.kind}` as AssetKey;
    const img = assets.get(key);
    const t = engine.time;
    const isFlying = isEnemyFlying(e);
    const isOrbital = (e.kind as string) === 'orbital';
    const isAlgo = (e.kind as string) === 'algo';
    const isDealer = isEnemyDealer(e);
    const isTitan = isEnemyTitan(e);
    const isStealth = isEnemyStealth(e);
    const isTanker = isEnemyTanker(e);
    const isCamouflaged = isEnemyCamouflaged(e);
    const eliteAffix = getEnemyEliteAffix(e);
    const burnTimer = getEnemyBurnTimer(e);
    const markedTimer = getEnemyMarkedTimer(e);
    const glitchedTimer = getEnemyGlitchedTimer(e);
    const flyLift = isFlying
      ? -26 + Math.sin(t * 7 + e.id) * 4
      : isTitan
        ? -10 + Math.sin(t * 4.0 + e.id) * 4.5
        : isAlgo
          ? -9 + Math.sin(t * 4.5 + e.id) * 4.2
          : isOrbital
            ? -6 + Math.sin(t * 4.2 + e.id) * 3.5
            : 0;

    ctx.save();
    ctx.translate(e.x, e.y);

    // Animated selection halo when player taps Enemy to inspect
    if (isSelected) {
      this.drawSelectionHalo(e.radius, t, false);
    }

    // Stage 3/4/7/8/9: Subtle rim light behind every chibi enemy so outlines pop crisply on dark roads
    const curRoadTheme = getRoadTheme(engine.getStage());
    if (
      !isCamouflaged &&
      (curRoadTheme === 'furnace' ||
        curRoadTheme === 'studio' ||
        curRoadTheme === 'moon' ||
        curRoadTheme === 'meta' ||
        curRoadTheme === 'casino')
    ) {
      this.drawFurnaceUnitRim(
        e.radius * (e.isBoss ? 1.15 : isTanker ? 1.25 : 1.05),
        e.radius * (e.isBoss ? 1.35 : isTanker ? 1.22 : 1.18),
        (e.isBoss ? -34 : isTanker ? -26 : -18) + flyLift,
        curRoadTheme === 'studio' || curRoadTheme === 'casino' ? 'gold' : 'blue'
      );
    }

    // Ground shadow (flying enemies cast a soft dark elliptical shadow directly on the road at (e.x, e.y + 6)!)
    if (isFlying) {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.42)';
      ctx.beginPath();
      ctx.ellipse(0, 6, e.radius * 0.94, e.radius * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle cyan altitude beacon ring on road shadow so players read exact ground lane footprint
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.36)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.ellipse(0, 6, e.radius * 1.12, e.radius * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (isTanker) {
      // Heavy Scandal Billboard Truck undercarriage shadow + glowing red-amber billboard glare beneath its wheels!
      const glarePulse = 0.82 + 0.18 * Math.sin(t * 9.5 + e.id * 1.7);
      const tankerGlare = this.getGlowSprite('tanker-billboard-glare', 96, [
        [0, 'rgba(251, 146, 60, 0.46)'],
        [0.45, 'rgba(239, 68, 68, 0.30)'],
        [0.78, 'rgba(245, 158, 11, 0.14)'],
        [1, 'rgba(15, 23, 42, 0)'],
      ]);
      if (tankerGlare) {
        ctx.save();
        ctx.globalAlpha = glarePulse;
        ctx.drawImage(
          tankerGlare,
          -e.radius * 1.85,
          5 - e.radius * 0.86,
          e.radius * 3.7,
          e.radius * 1.72
        );
        ctx.restore();
      }

      // Dark wheel shadow footprint
      ctx.fillStyle = 'rgba(15, 23, 42, 0.52)';
      ctx.beginPath();
      ctx.ellipse(0, 5, e.radius * 1.32, e.radius * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glowing red-amber billboard LED underglow reflection beneath wheels
      ctx.fillStyle = `rgba(239, 68, 68, ${0.22 * glarePulse})`;
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.68 * glarePulse})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 5, e.radius * 1.36, e.radius * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = isCamouflaged
        ? 'rgba(15, 23, 42, 0.16)'
        : e.isBoss
          ? 'rgba(15, 23, 42, 0.5)'
          : 'rgba(15, 23, 42, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 0.98, e.radius * 0.49, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Elite Enemy Affix vivid glowing ground aura ring (swift: electric cyan, armored: metallic gold-silver, vampiric: crimson-violet)
    if (eliteAffix) {
      const ePulse = 0.84 + 0.16 * Math.sin(t * 7.2 + e.id * 1.3);
      const auraRx = e.radius * (isTanker ? 1.48 : 1.32);
      const auraRy = e.radius * (isTanker ? 0.66 : 0.65);

      if (eliteAffix === 'swift') {
        const swiftGlow = this.getGlowSprite('elite-aura-swift', 96, [
          [0, 'rgba(34, 211, 238, 0.42)'],
          [0.5, 'rgba(6, 182, 212, 0.22)'],
          [1, 'rgba(8, 51, 68, 0)'],
        ]);
        if (swiftGlow) {
          ctx.save();
          ctx.globalAlpha = ePulse;
          ctx.drawImage(swiftGlow, -auraRx * 1.35, 4 - auraRy * 1.45, auraRx * 2.7, auraRy * 2.9);
          ctx.restore();
        }
        ctx.fillStyle = `rgba(6, 182, 212, ${0.22 * ePulse})`;
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, 4, auraRx, auraRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.92)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -t * 42;
        ctx.beginPath();
        ctx.ellipse(0, 4, auraRx * 0.84, auraRy * 0.84, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < 3; i++) {
          const a = t * 3.1 + (i * Math.PI * 2) / 3;
          this.drawFourPointStar(Math.cos(a) * auraRx, 4 + Math.sin(a) * auraRy, 3.6, '#67e8f9');
        }
      } else if (eliteAffix === 'armored') {
        const armorGlow = this.getGlowSprite('elite-aura-armored', 96, [
          [0, 'rgba(254, 240, 138, 0.40)'],
          [0.52, 'rgba(203, 213, 225, 0.24)'],
          [1, 'rgba(30, 41, 59, 0)'],
        ]);
        if (armorGlow) {
          ctx.save();
          ctx.globalAlpha = ePulse;
          ctx.drawImage(armorGlow, -auraRx * 1.35, 4 - auraRy * 1.45, auraRx * 2.7, auraRy * 2.9);
          ctx.restore();
        }
        ctx.fillStyle = `rgba(148, 163, 184, ${0.24 * ePulse})`;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 4, auraRx, auraRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 4, auraRx * 0.84, auraRy * 0.84, 0, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
          const a = t * 1.05 + (i * Math.PI) / 2;
          const rx = Math.cos(a) * auraRx;
          const ry = 4 + Math.sin(a) * auraRy;
          ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#f1f5f9';
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(rx, ry, 2.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else {
        // vampiric: vivid crimson-violet aura + rising siphon droplets
        const vampGlow = this.getGlowSprite('elite-aura-vampiric', 96, [
          [0, 'rgba(244, 63, 94, 0.42)'],
          [0.52, 'rgba(168, 85, 247, 0.24)'],
          [1, 'rgba(59, 7, 100, 0)'],
        ]);
        if (vampGlow) {
          ctx.save();
          ctx.globalAlpha = ePulse;
          ctx.drawImage(vampGlow, -auraRx * 1.35, 4 - auraRy * 1.45, auraRx * 2.7, auraRy * 2.9);
          ctx.restore();
        }
        ctx.fillStyle = `rgba(136, 19, 55, ${0.28 * ePulse})`;
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, 4, auraRx, auraRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 5]);
        ctx.lineDashOffset = t * 24;
        ctx.beginPath();
        ctx.ellipse(0, 4, auraRx * 0.84, auraRy * 0.84, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < 3; i++) {
          const pf = (t * 1.35 + i * 0.33 + e.id * 0.19) % 1;
          const vx = Math.cos(i * 2.1 + t * 1.8 + e.id) * auraRx * 0.82;
          const vy = 2 - pf * 24;
          ctx.fillStyle = i % 2 === 0 ? `rgba(251, 113, 133, ${1 - pf})` : `rgba(216, 180, 254, ${1 - pf})`;
          ctx.beginPath();
          ctx.arc(vx, vy, 2.3 * (1 - pf * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Undercover Mole Camouflage: subtle pulsing cyan stealth dashed silhouette ring at feet
    if (isCamouflaged) {
      const stealthPulse = 0.65 + 0.35 * Math.sin(t * 5.6 + e.id * 1.7);
      ctx.save();
      ctx.fillStyle = `rgba(6, 182, 212, ${0.14 * stealthPulse})`;
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.84 * stealthPulse})`;
      ctx.lineWidth = 1.9;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = -t * 18;
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 1.24, e.radius * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Distinct Boss ground auras (Blogger, Sniffer, GDPR, Streamer, Judge)
    if (e.isBoss) {
      if (e.kind === 'blogger') {
        // Fiery golden-orange viral ring + orbiting receipt sparks
        const pulse = 0.85 + 0.15 * Math.sin(t * 7.2 + e.id);
        ctx.fillStyle = `rgba(234, 88, 12, ${0.26 * pulse})`;
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.94)';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.28, e.radius * 0.64, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.lineWidth = 1.9;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -t * 32;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.1, e.radius * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < 6; i++) {
          const a = t * 1.65 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.28;
          const sy = 4 + Math.sin(a) * e.radius * 0.64;
          if (i % 2 === 0) {
            this.drawFourPointStar(sx, sy, 5.2, '#fde047');
          } else {
            ctx.fillStyle = '#fb923c';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      } else if (e.kind === 'sniffer') {
        // Glowing teal oscilloscope scan ring + rotating radar sweep
        const pulse = 0.85 + 0.15 * Math.sin(t * 6.5 + e.id);
        ctx.fillStyle = `rgba(13, 148, 136, ${0.24 * pulse})`;
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.94)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.28, e.radius * 0.64, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Dashed outer telemetry scan perimeter
        ctx.save();
        ctx.strokeStyle = 'rgba(45, 212, 191, 0.85)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 6]);
        ctx.lineDashOffset = t * 28;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.42, e.radius * 0.71, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Rotating teal radar sweep wedge
        const sweepA = t * 2.6;
        ctx.save();
        ctx.translate(0, 4);
        ctx.scale(1, 0.5);
        ctx.fillStyle = 'rgba(103, 232, 249, 0.28)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, e.radius * 1.26, sweepA, sweepA + 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Mini oscilloscope signal nodes around ring
        for (let i = 0; i < 4; i++) {
          const a = -t * 1.35 + (i * Math.PI * 2) / 4;
          const sx = Math.cos(a) * e.radius * 1.28;
          const sy = 4 + Math.sin(a) * e.radius * 0.64;
          ctx.fillStyle = '#a5f3fc';
          ctx.strokeStyle = '#0f766e';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (e.kind === 'streamer') {
        // Day 4 Boss (Live Fact-Checker): Vibrant magenta-red pulsing "LIVE" broadcast ring!
        const pulse = 0.82 + 0.18 * Math.sin(t * 7.8 + e.id);
        ctx.fillStyle = `rgba(219, 39, 119, ${0.26 * pulse})`;
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.96)';
        ctx.lineWidth = 2.9;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.3, e.radius * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Expanding "LIVE" broadcast signal wave ripple
        const waveP = (t * 1.15 + e.id * 0.23) % 1;
        ctx.strokeStyle = `rgba(244, 114, 182, ${(1 - waveP) * 0.82})`;
        ctx.lineWidth = 2.2 - waveP * 1.1;
        ctx.beginPath();
        ctx.ellipse(
          0,
          4,
          e.radius * (1.1 + waveP * 0.65),
          e.radius * (0.55 + waveP * 0.32),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Inner dashed magenta-gold livestream ticker ring
        ctx.save();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.88)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -t * 36;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.12, e.radius * 0.56, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Orbiting glowing crimson REC dots & pink-gold broadcast stars
        for (let i = 0; i < 6; i++) {
          const a = t * 1.75 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.3;
          const sy = 4 + Math.sin(a) * e.radius * 0.65;
          if (i % 2 === 0) {
            ctx.fillStyle = '#ef4444';
            ctx.strokeStyle = '#ffe4e6';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            this.drawFourPointStar(sx, sy, 4.8, '#f472b6');
          }
        }
      } else if (e.kind === 'judge') {
        // Day 5 Boss (Grand Judge): Majestic golden courtroom aura!
        const pulse = 0.86 + 0.14 * Math.sin(t * 5.2 + e.id);
        const auraGlow = this.getGlowSprite(
          'judge-court-aura',
          128,
          [
            [0, 'rgba(254, 240, 138, 0.38)'],
            [0.52, 'rgba(234, 179, 8, 0.20)'],
            [1, 'rgba(180, 83, 9, 0)'],
          ],
          0.1
        );
        if (auraGlow) {
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.drawImage(auraGlow, -e.radius * 1.8, 4 - e.radius * 0.92, e.radius * 3.6, e.radius * 1.84);
          ctx.restore();
        }

        ctx.fillStyle = `rgba(180, 83, 9, ${0.24 * pulse})`;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.1;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.32, e.radius * 0.66, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.strokeStyle = 'rgba(254, 249, 195, 0.85)';
        ctx.lineWidth = 1.7;
        ctx.setLineDash([10, 6]);
        ctx.lineDashOffset = t * 20;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.15, e.radius * 0.58, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < 8; i++) {
          const a = t * 0.95 + (i * Math.PI * 2) / 8;
          const sx = Math.cos(a) * e.radius * 1.32;
          const sy = 4 + Math.sin(a) * e.radius * 0.66;
          this.drawFivePointStar(sx, sy, i % 2 === 0 ? 4.8 : 3.5, '#fef08a', '#78350f');
        }
      } else if ((e.kind as string) === 'shark') {
        // Day 6 Boss (Short-Seller Shark): Menacing crimson-and-gold Wall-Street stock-ticker aura!
        const pulse = 0.82 + 0.18 * Math.sin(t * 7.2 + e.id);
        const sharkAura = this.getGlowSprite(
          'shark-ticker-aura',
          128,
          [
            [0, 'rgba(239, 68, 68, 0.42)'],
            [0.52, 'rgba(185, 28, 28, 0.22)'],
            [1, 'rgba(15, 23, 42, 0)'],
          ],
          0.1
        );
        if (sharkAura) {
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.drawImage(
            sharkAura,
            -e.radius * 1.85,
            4 - e.radius * 0.95,
            e.radius * 3.7,
            e.radius * 1.9
          );
          ctx.restore();
        }

        // Deep charcoal-crimson Wall-Street ticker oval
        ctx.fillStyle = `rgba(127, 29, 29, ${0.30 * pulse})`;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.34, e.radius * 0.67, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Fast-scrolling golden stock-ticker dash ring
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.92)';
        ctx.lineWidth = 2.0;
        ctx.setLineDash([9, 5]);
        ctx.lineDashOffset = -t * 48;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.16, e.radius * 0.58, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Orbiting crimson downward stock-crash triangles & golden ticker stars
        for (let i = 0; i < 6; i++) {
          const a = t * 1.45 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.34;
          const sy = 4 + Math.sin(a) * e.radius * 0.67;
          if (i % 2 === 0) {
            ctx.fillStyle = '#ef4444';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(sx - 4.4, sy - 3.2);
            ctx.lineTo(sx + 4.4, sy - 3.2);
            ctx.lineTo(sx, sy + 4.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            this.drawFourPointStar(sx, sy, 4.5, '#fde047');
          }
        }
      } else if (isOrbital) {
        // Day 7 Ultimate Boss (Orbital Regulator): Hovering sapphire-and-gold orbital halo rings & cosmic telemetry satellites!
        const pulse = 0.84 + 0.16 * Math.sin(t * 5.8 + e.id);
        const orbitalGlow = this.getGlowSprite(
          'orbital-cosmic-aura',
          128,
          [
            [0, 'rgba(56, 189, 248, 0.42)'],
            [0.48, 'rgba(37, 99, 235, 0.24)'],
            [0.82, 'rgba(250, 204, 21, 0.12)'],
            [1, 'rgba(15, 23, 42, 0)'],
          ],
          0.08
        );
        if (orbitalGlow) {
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.drawImage(
            orbitalGlow,
            -e.radius * 1.9,
            4 - e.radius * 0.98,
            e.radius * 3.8,
            e.radius * 1.96
          );
          ctx.restore();
        }

        // Cosmic sapphire gravity well base ring
        ctx.fillStyle = `rgba(30, 58, 138, ${0.30 * pulse})`;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.38, e.radius * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Twin tilted golden & sapphire orbital halo rings hovering around the boss chassis
        ctx.save();
        ctx.translate(0, -24 + flyLift * 0.5);
        ctx.rotate(0.24);
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.88)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([12, 6]);
        ctx.lineDashOffset = -t * 34;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.radius * 1.48, e.radius * 0.52, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        ctx.save();
        ctx.translate(0, -24 + flyLift * 0.5);
        ctx.rotate(-0.24);
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.86)';
        ctx.lineWidth = 1.9;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = t * 28;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.radius * 1.34, e.radius * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // 4 orbiting sapphire & gold orbital probe pips + star sparkles
        for (let i = 0; i < 4; i++) {
          const a = t * 1.55 + (i * Math.PI * 2) / 4;
          const sx = Math.cos(a) * e.radius * 1.38;
          const sy = 4 + Math.sin(a) * e.radius * 0.68;
          if (i % 2 === 0) {
            ctx.fillStyle = '#38bdf8';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            this.drawFourPointStar(sx, sy, 5.2, '#fde047');
          }
        }
      } else if (isAlgo) {
        // Day 8 Ultimate Boss (The Algorithm): Hovering iridescent obsidian-gold data-rune rings & cyber-matrix halo!
        const pulse = 0.84 + 0.16 * Math.sin(t * 6.4 + e.id);
        const algoGlow = this.getGlowSprite(
          'algo-matrix-aura',
          128,
          [
            [0, 'rgba(232, 121, 249, 0.44)'],
            [0.46, 'rgba(126, 34, 206, 0.26)'],
            [0.78, 'rgba(250, 204, 21, 0.16)'],
            [1, 'rgba(9, 7, 26, 0)'],
          ],
          0.08
        );
        if (algoGlow) {
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.drawImage(
            algoGlow,
            -e.radius * 2.0,
            4 - e.radius * 1.04,
            e.radius * 4.0,
            e.radius * 2.08
          );
          ctx.restore();
        }

        // Deep obsidian-violet cyber-rune floor ring with gleaming gold trim
        ctx.fillStyle = `rgba(46, 16, 101, ${0.38 * pulse})`;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.42, e.radius * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Twin counter-tilted hovering iridescent obsidian-gold data-rune rings around the floating pyramid
        ctx.save();
        ctx.translate(0, -28 + flyLift * 0.6);
        ctx.rotate(0.28);
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.92)';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([11, 5]);
        ctx.lineDashOffset = -t * 38;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.radius * 1.54, e.radius * 0.54, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        ctx.save();
        ctx.translate(0, -28 + flyLift * 0.6);
        ctx.rotate(-0.28);
        ctx.strokeStyle = 'rgba(232, 121, 249, 0.88)';
        ctx.lineWidth = 2.0;
        ctx.setLineDash([7, 6]);
        ctx.lineDashOffset = t * 32;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.radius * 1.38, e.radius * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // 6 orbiting golden data-rune diamonds & electric cyan glitch sparks
        for (let i = 0; i < 6; i++) {
          const a = t * 1.65 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.42;
          const sy = 4 + Math.sin(a) * e.radius * 0.7;
          if (i % 2 === 0) {
            ctx.fillStyle = '#09061d';
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(sx, sy - 4.8);
            ctx.lineTo(sx + 4.2, sy);
            ctx.lineTo(sx, sy + 4.8);
            ctx.lineTo(sx - 4.2, sy);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            this.drawFourPointStar(sx, sy, 5.0, i % 3 === 0 ? '#67e8f9' : '#f0abfc');
          }
        }
      } else if (isDealer) {
        // Day 9 Boss (The House Boss): Crimson-gold roulette aura + orbiting golden casino chips & diamond stars!
        const pulse = 0.84 + 0.16 * Math.sin(t * 6.8 + e.id);
        const dealerGlow = this.getGlowSprite(
          'dealer-roulette-aura',
          128,
          [
            [0, 'rgba(250, 204, 21, 0.42)'],
            [0.48, 'rgba(220, 38, 38, 0.26)'],
            [1, 'rgba(15, 6, 8, 0)'],
          ],
          0.08
        );
        if (dealerGlow) {
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.drawImage(
            dealerGlow,
            -e.radius * 1.9,
            4 - e.radius * 0.98,
            e.radius * 3.8,
            e.radius * 1.96
          );
          ctx.restore();
        }

        // Crimson-velvet & gold roulette floor wheel
        ctx.fillStyle = `rgba(127, 29, 29, ${0.34 * pulse})`;
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3.1;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.38, e.radius * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spinning alternating crimson/gold roulette pocket dash ring
        ctx.save();
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.92)';
        ctx.lineWidth = 2.1;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -t * 42;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.18, e.radius * 0.59, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 6 orbiting golden poker chips & ruby casino diamonds
        for (let i = 0; i < 6; i++) {
          const a = t * 1.5 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.38;
          const sy = 4 + Math.sin(a) * e.radius * 0.68;
          if (i % 2 === 0) {
            ctx.fillStyle = '#dc2626';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(sx, sy, 4.0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            this.drawFourPointStar(sx, sy, 4.8, '#fde047');
          }
        }
      } else if (isTitan) {
        // Day 10 Grand Final Boss (Cloud Titan): Hovering celestial thundercloud aura & crackling golden lightning halo!
        const pulse = 0.85 + 0.15 * Math.sin(t * 5.6 + e.id);
        const titanGlow = this.getGlowSprite(
          'titan-thunder-aura',
          128,
          [
            [0, 'rgba(255, 253, 224, 0.46)'],
            [0.44, 'rgba(56, 189, 248, 0.30)'],
            [0.78, 'rgba(29, 78, 216, 0.18)'],
            [1, 'rgba(12, 39, 84, 0)'],
          ],
          0.08
        );
        if (titanGlow) {
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.drawImage(
            titanGlow,
            -e.radius * 2.1,
            4 - e.radius * 1.08,
            e.radius * 4.2,
            e.radius * 2.16
          );
          ctx.restore();
        }

        // Swirling celestial thundercloud base cushion directly beneath the hovering Titan
        for (let c = 0; c < 7; c++) {
          const ca = (c / 7) * Math.PI * 2 + t * 0.8;
          const cx = Math.cos(ca) * e.radius * 1.05;
          const cy = 2 + Math.sin(ca) * e.radius * 0.48;
          const cr = 11.5 + (c % 2) * 3.5;
          ctx.fillStyle =
            c % 2 === 0
              ? `rgba(224, 242, 254, ${0.42 * pulse})`
              : `rgba(56, 189, 248, ${0.34 * pulse})`;
          ctx.beginPath();
          ctx.arc(cx, cy, cr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Royal celestial sapphire-and-gold storm ring at feet
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.9;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.44, e.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Radiant crackling golden lightning halo floating behind/around the Titan's crown!
        ctx.save();
        ctx.translate(0, -34 + flyLift * 0.65);
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.94)';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([12, 6]);
        ctx.lineDashOffset = -t * 36;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.radius * 1.56, e.radius * 0.56, -0.18, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(125, 211, 252, 0.90)';
        ctx.lineWidth = 1.9;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = t * 30;
        ctx.beginPath();
        ctx.ellipse(0, 0, e.radius * 1.40, e.radius * 0.48, 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // 6 orbiting celestial golden lightning stars & azure storm orbs
        for (let i = 0; i < 6; i++) {
          const a = t * 1.55 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.44;
          const sy = 4 + Math.sin(a) * e.radius * 0.72;
          if (i % 2 === 0) {
            this.drawFourPointStar(sx, sy, 5.6, '#fef08a');
          } else {
            ctx.fillStyle = '#7dd3fc';
            ctx.strokeStyle = '#1d4ed8';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      } else {
        // Gold-crimson judicial ring for GDPR Enforcer
        ctx.fillStyle = 'rgba(153, 27, 27, 0.28)';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.26, e.radius * 0.63, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(239, 68, 68, 0.88)';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.ellipse(0, 4, e.radius * 1.1, e.radius * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
          const a = t * 1.1 + (i * Math.PI * 2) / 6;
          const sx = Math.cos(a) * e.radius * 1.26;
          const sy = 4 + Math.sin(a) * e.radius * 0.63;
          this.drawFivePointStar(sx, sy, 4.4, '#fde047', '#7f1d1d');
        }
      }
    }

    // Ring-Light Spotlight vulnerability halo at feet (+30% incoming damage!)
    if ((e.spotlightDebuffTimer ?? 0) > 0) {
      const spotFade = Math.min(1, (e.spotlightDebuffTimer ?? 0) * 2.5);
      const glPulse = 0.85 + 0.15 * Math.sin(t * 11 + e.id);
      ctx.save();
      ctx.globalAlpha = spotFade;
      ctx.fillStyle = `rgba(255, 253, 232, ${0.28 * glPulse})`;
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * glPulse})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 1.22, e.radius * 0.61, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Hype Beacon Marked (e.markedTimer > 0): crisp magenta-gold target reticle ring beneath enemy!
    if (markedTimer > 0) {
      const markFade = Math.min(1, markedTimer * 2.5);
      const mPulse = 0.85 + 0.15 * Math.sin(t * 9.5 + e.id);
      const mrX = e.radius * 1.26;
      const mrY = e.radius * 0.63;
      ctx.save();
      ctx.globalAlpha = markFade;
      ctx.fillStyle = `rgba(232, 121, 249, ${0.18 * mPulse})`;
      ctx.strokeStyle = `rgba(240, 171, 252, ${0.94 * mPulse})`;
      ctx.lineWidth = 2.1;
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -t * 28;
      ctx.beginPath();
      ctx.ellipse(0, 4, mrX, mrY, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);

      // 4 crisp golden target reticle notches around foot ellipse
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (mrX - 4.5), 4 + Math.sin(a) * (mrY - 2.4));
        ctx.lineTo(Math.cos(a) * (mrX + 3.5), 4 + Math.sin(a) * (mrY + 2.0));
        ctx.stroke();
      }
      ctx.restore();
    }

    // Golden-amber receipt haste chevrons & speed sparks around feet when buffed by Viral Blogger!
    if ((e.hasteTimer ?? 0) > 0) {
      const hasteFade = Math.min(1, (e.hasteTimer ?? 0) * 2.2);
      const dir = e.facing ?? 1;
      ctx.save();
      ctx.globalAlpha = hasteFade;

      // Subtle glowing amber speed ring at feet
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.82)';
      ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 1.16, e.radius * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Animated golden-amber speed chevrons trailing behind feet
      for (let c = 0; c < 3; c++) {
        const phase = (t * 4.6 + c * 0.33 + e.id * 0.17) % 1;
        const cx = -dir * (e.radius * 0.5 + phase * 18);
        const cy = 2 - (c % 2) * 5;
        const ca = (1 - phase) * 0.92;
        ctx.strokeStyle = c % 2 === 0 ? `rgba(254, 240, 138, ${ca})` : `rgba(251, 146, 60, ${ca})`;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - dir * 4.5, cy - 4);
        ctx.lineTo(cx + dir * 2, cy);
        ctx.lineTo(cx - dir * 4.5, cy + 4);
        ctx.stroke();
      }

      // Tiny rising golden sparks around ankles
      for (let s = 0; s < 3; s++) {
        const sf = (t * 2.8 + s * 0.34 + e.id * 0.31) % 1;
        const sx = Math.cos(s * 2.3 + t * 3 + e.id) * (e.radius * 0.78);
        const sy = 2 - sf * 18;
        ctx.fillStyle = `rgba(253, 224, 71, ${(1 - sf) * 0.9})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2 * (1 - sf * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Enraged / slow status rings
    if (e.enraged) {
      const rp = 1 + Math.sin(t * 12 + e.id) * 0.08;
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.92)';
      ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 1.2 * rp, e.radius * 0.62 * rp, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rising fiery rage embers around enraged enemy
      for (let f = 0; f < 3; f++) {
        const ff = (t * 2.1 + f * 0.33 + e.id * 0.2) % 1;
        const fx = Math.cos(f * 2.2 + e.id) * e.radius * 0.85;
        const fy = -6 - ff * 32;
        ctx.fillStyle = f % 2 === 0 ? `rgba(239, 68, 68, ${1 - ff})` : `rgba(251, 146, 60, ${1 - ff})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 2.6 * (1 - ff * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (e.slowTimer > 0) {
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.9)';
      ctx.fillStyle = 'rgba(168, 85, 247, 0.16)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 1.12, e.radius * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const soakedTimer = getEnemySoakedTimer(e);
    const confusedTimer = getEnemyConfusedTimer(e);

    // Champagne Soaked ground aqua-champagne foam shimmer ring
    if (soakedTimer > 0) {
      const soakFade = Math.min(1, soakedTimer * 2.2);
      ctx.save();
      ctx.globalAlpha = soakFade;
      ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
      ctx.strokeStyle = 'rgba(254, 249, 195, 0.88)';
      ctx.lineWidth = 1.9;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = t * 18;
      ctx.beginPath();
      ctx.ellipse(0, 4, e.radius * 1.18, e.radius * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    const isMelee = e.engagedByGuardId !== null || e.engagedByHero;
    const isMoving = e.stunTimer <= 0 && confusedTimer <= 0 && !isMelee;
    let meleeDir = 1;
    if (e.engagedByHero && engine.hero.alive) {
      meleeDir = engine.hero.x >= e.x ? 1 : -1;
    } else if (e.engagedByGuardId !== null) {
      const gd = engine.guards.find((g) => g.id === e.engagedByGuardId && g.alive);
      if (gd) meleeDir = gd.x >= e.x ? 1 : -1;
    }
    const attackCd = e.engagedByHero ? 1.0 : 1.05;
    const lunge = this.computeMeleeLunge(getLungeTimer(e), isMelee && e.stunTimer <= 0, e.attackTimer, attackCd);
    const unitFacing = isMelee ? meleeDir : (e.facing ?? 1);
    if (isMoving && !engine.paused && !isFlying && !isOrbital && !isAlgo && !isTitan && !isCamouflaged) {
      this.emitFootDust(
        `e-${e.id}`,
        e.x,
        e.y,
        e.walkPhase,
        unitFacing,
        getRoadTheme(engine.getStage()),
        e.isBoss || isTanker
      );
    }
    const walkKey = `enemy-${e.kind}-walk` as AssetKey;
    const walkFrame =
      isMoving || isFlying || isAlgo || isTitan ? this.getWalkStripFrame(walkKey, e.walkPhase) : null;
    const stridePulse = isMoving ? Math.abs(Math.sin(e.walkPhase)) : 0;
    const idleBreath = isMoving ? 0 : Math.sin(t * 3.4 + e.id) * 0.018;
    const baseForwardLean = isFlying
      ? unitFacing * 0.075 + Math.sin(t * 6.5 + e.id) * 0.035
      : isMoving
        ? unitFacing *
          (isTanker
            ? 0.014
            : isStealth
              ? 0.055
              : e.kind === 'fork' || e.kind === 'troll'
                ? 0.07
                : e.isBoss
                  ? 0.025
                  : 0.04)
        : 0;
    const walkLean =
      baseForwardLean +
      (isMoving && !isFlying ? Math.sin(e.walkPhase) * (isTanker ? 0.014 : e.isBoss ? 0.025 : 0.035) : 0);
    const truckRumble = isTanker && !engine.paused ? Math.sin(t * 24 + e.id) * 0.75 : 0;
    const hop = isFlying || isOrbital || isAlgo || isTitan
      ? 0
      : isTanker
        ? (isMoving ? stridePulse * 1.15 : 0) + truckRumble
        : isMoving
          ? stridePulse *
            (walkFrame
              ? e.isBoss
                ? 2.2
                : e.kind === 'fork' || e.kind === 'troll'
                  ? 4.0
                  : 2.8
              : e.isBoss
                ? 3
                : 5)
          : 0;
    const hitSquash = e.hitFlash > 0.3 ? 1 + (e.hitFlash - 0.3) * 0.14 : 1;
    const runSquashX = isFlying
      ? 1 + Math.sin(t * 14 + e.id) * 0.02
      : isTanker
        ? 1 + (isMoving ? Math.sin(e.walkPhase * 2) * 0.015 : 0)
        : isMoving
          ? (e.isBoss ? 1.035 : 1.03) - stridePulse * 0.055
          : 1 - idleBreath * 0.5;
    const runSquashY = isFlying
      ? 1 - Math.sin(t * 14 + e.id) * 0.02
      : isTanker
        ? 1 - (isMoving ? Math.sin(e.walkPhase * 2) * 0.015 : 0)
        : isMoving
          ? (e.isBoss ? 0.965 : 0.97) + stridePulse * 0.06
          : 1 + idleBreath;

    ctx.save();
    if (isCamouflaged) {
      ctx.globalAlpha *= 0.42;
    }
    ctx.translate(meleeDir * lunge * (e.isBoss ? 12 : isTanker ? 10 : 8.5), flyLift - hop - lunge * 2);
    ctx.rotate(walkLean + meleeDir * lunge * (e.isBoss ? 0.1 : isTanker ? 0.07 : 0.15));
    ctx.scale(
      runSquashX * hitSquash * (1 + lunge * 0.06),
      runSquashY * (1 / hitSquash) * (1 - lunge * 0.03)
    );
    if (unitFacing < 0) ctx.scale(-1, 1);

    const spriteW = e.isBoss
      ? isTitan
        ? 104
        : isAlgo
          ? 100
          : isOrbital || isDealer
            ? 98
            : e.kind === 'judge' || (e.kind as string) === 'shark'
              ? 96
              : 92
      : isTanker
        ? 78
        : isFlying
          ? 50
          : isStealth
            ? 48
            : e.kind === 'auditor' || e.kind === 'veteran' || e.kind === 'lawyer'
              ? 54
              : 46;
    if (walkFrame) {
      const refHt = img && img.width > 0 ? (img.height / img.width) * spriteW : spriteW * 1.15;
      const cellDraw = Math.round(refHt * (256 / 212));
      const footPad = Math.round(cellDraw * (10 / 256));
      const dx = -cellDraw / 2;
      const dy = 7 + footPad - cellDraw;
      ctx.drawImage(
        walkFrame.img,
        walkFrame.sx,
        walkFrame.sy,
        walkFrame.sw,
        walkFrame.sh,
        dx,
        dy,
        cellDraw,
        cellDraw
      );
      if (e.hitFlash > 0.25) {
        this.drawHitFlashOverlay(walkKey, walkFrame.img, dx, dy, cellDraw, cellDraw, e.hitFlash, 0.25, {
          sx: walkFrame.sx,
          sy: walkFrame.sy,
          sw: walkFrame.sw,
          sh: walkFrame.sh,
        });
      }
    } else if (img) {
      const h = (img.height / img.width) * spriteW;
      ctx.drawImage(img, -spriteW / 2, 7 - h, spriteW, h);
      if (e.hitFlash > 0.25) {
        this.drawHitFlashOverlay(key, img, -spriteW / 2, 7 - h, spriteW, h, e.hitFlash, 0.25);
      }
    } else {
      // Graceful distinct chibi fallback silhouettes while sprites finish loading
      const flash = e.hitFlash > 0.25;
      if (e.kind === 'troll') {
        ctx.fillStyle = flash ? '#ffffff' : '#0891b2';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -18, e.radius * 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Mini selfie smartphone rectangle in front
        ctx.fillStyle = '#67e8f9';
        ctx.fillRect(10, -28, 7, 11);
        ctx.strokeRect(10, -28, 7, 11);
      } else if (e.kind === 'lawyer') {
        ctx.fillStyle = flash ? '#ffffff' : '#1e3a8a';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-13, -34, 26, 36, 9);
        ctx.fill();
        ctx.stroke();
        // Red tie & golden briefcase
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-2, -24, 4, 11);
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#fef08a';
        ctx.fillRect(9, -15, 12, 9);
        ctx.strokeRect(9, -15, 12, 9);
      } else if (e.kind === 'streamer') {
        ctx.fillStyle = flash ? '#ffffff' : '#be185d';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, -34, e.radius * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Headphones arc
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, -40, e.radius * 0.72, Math.PI, 0);
        ctx.stroke();
      } else if (e.kind === 'judge') {
        ctx.fillStyle = flash ? '#ffffff' : '#1e1b4b';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, -36, e.radius * 0.94, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // White powdered wig cap & golden gavel head
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(0, -54, 15, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#eab308';
        ctx.fillRect(14, -46, 15, 9);
      } else if ((e.kind as string) === 'shark') {
        // Wall-Street Short-Seller Shark mogul fallback silhouette
        ctx.fillStyle = flash ? '#ffffff' : '#1e293b';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, -36, e.radius * 0.94, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Shark dorsal fin & crimson power tie
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(-6, -64);
        ctx.lineTo(6, -78);
        ctx.lineTo(10, -58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-3, -38, 6, 18);
      } else if (isFlying) {
        // Flying Paparazzi Drone fallback silhouette (charcoal quadcopter + crimson camera lens + cyan rotors)
        ctx.fillStyle = flash ? '#ffffff' : '#1e293b';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -16, 15, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Spinning cyan rotor blurs
        ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.beginPath();
        ctx.ellipse(-15, -24, 9, 2.6, 0, 0, Math.PI * 2);
        ctx.ellipse(15, -24, 9, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        // Oversized glowing red camera lens
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(8, -14, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (isDealer) {
        // Day 9 Boss The House Boss fallback silhouette (crimson-gold tuxedo + tall black top hat with glowing diamond!)
        ctx.fillStyle = flash ? '#ffffff' : '#991b1b';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, -36, e.radius * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Tall Vegas black top hat + crimson band + gold diamond emblem
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(0, -58, 22, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(-14, -84, 28, 26, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-14, -64, 28, 5);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(0, -78);
        ctx.lineTo(5, -72);
        ctx.lineTo(0, -66);
        ctx.lineTo(-5, -72);
        ctx.closePath();
        ctx.fill();
      } else if (isTitan) {
        // Day 10 Grand Final Boss Cloud Titan fallback silhouette (marble-gold thunder god atop sapphire storm cloud + golden trident!)
        ctx.fillStyle = flash ? '#ffffff' : '#e0f2fe';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -42, e.radius * 0.94, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Golden celestial laurel halo above brow
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, -76, 22, 6.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Blazing golden lightning trident silhouette
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(22, -16);
        ctx.lineTo(22, -74);
        ctx.moveTo(14, -62);
        ctx.lineTo(14, -74);
        ctx.moveTo(30, -62);
        ctx.lineTo(30, -74);
        ctx.moveTo(14, -62);
        ctx.lineTo(30, -62);
        ctx.stroke();
      } else if (isAlgo) {
        // Day 8 Ultimate Boss The Algorithm fallback silhouette (iridescent obsidian-gold pyramid + blazing magenta eye!)
        ctx.fillStyle = flash ? '#ffffff' : '#1a1033';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -82);
        ctx.lineTo(36, -14);
        ctx.lineTo(-36, -14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Blazing magenta all-seeing eye core
        ctx.fillStyle = '#e879f9';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, -40, 14, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, -40, 4.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (isOrbital) {
        // Day 7 Ultimate Boss Orbital Regulator fallback silhouette
        ctx.fillStyle = flash ? '#ffffff' : '#e2e8f0';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -38, e.radius * 0.94, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.roundRect(-14, -48, 28, 11, 5);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, -68, 22, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (isStealth) {
        // Stylized Undercover Mole spy trenchcoat + fedora fallback silhouette
        ctx.fillStyle = flash ? '#ffffff' : '#1e293b';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-12, 2);
        ctx.lineTo(-9, -24);
        ctx.lineTo(9, -24);
        ctx.lineTo(12, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Upturned trenchcoat collar & glowing cyan spy sunglasses
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(0, -29, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(-5, -31, 11, 3.5);
        // Classic wide-brim detective fedora hat
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(0, -35, 14, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(-8, -44, 16, 10, 4);
        ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(-8, -37.5, 16, 2.5);
      } else if (isTanker) {
        // Imposing Scandal Billboard Truck fallback silhouette (armored cab + blazing LED scandal billboard + heavy wheels!)
        ctx.fillStyle = flash ? '#ffffff' : '#1e293b';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(-34, -48, 46, 36, 5);
        ctx.fill();
        ctx.stroke();
        // Glowing red-amber scandal LED billboard screen on truck side
        const ledGrad = ctx.createLinearGradient(-30, -44, 8, -16);
        ledGrad.addColorStop(0, '#ef4444');
        ledGrad.addColorStop(1, '#f59e0b');
        ctx.fillStyle = flash ? '#ffffff' : ledGrad;
        ctx.fillRect(-30, -44, 38, 28);
        // Bold golden "!" alert bar on billboard
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(-13, -40, 4.5, 12);
        ctx.beginPath();
        ctx.arc(-10.75, -23, 2.5, 0, Math.PI * 2);
        ctx.fill();
        // Front armored truck cab + glowing headlight
        ctx.fillStyle = flash ? '#ffffff' : '#334155';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(10, -34, 22, 24, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(18, -30, 11, 8);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(29, -18, 4, 5);
        // Heavy treaded rubber wheels
        for (const wx of [-22, -4, 20]) {
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(wx, -6, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else {
        const bossFallback =
          e.kind === 'blogger' ? '#ea580c' : e.kind === 'sniffer' ? '#0891b2' : '#b91c1c';
        ctx.fillStyle = flash ? '#ffffff' : e.isBoss ? bossFallback : '#0f766e';
        ctx.beginPath();
        ctx.arc(0, -18, e.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Signature enemy accents: Troll cyan phone-screen glow, Lawyer warm golden briefcase glint, & Stealth camo shimmer
    if (isCamouflaged) {
      const shimmerPulse = 0.52 + 0.48 * Math.sin(t * 7.4 + e.id * 2.3);
      ctx.save();
      ctx.globalAlpha = 0.68 * shimmerPulse;
      // Subtle floating cyan stealth silhouette contour arcs around translucent body
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 5]);
      ctx.lineDashOffset = -t * 22;
      ctx.beginPath();
      ctx.ellipse(0, -20 - hop, e.radius * 0.92, e.radius * 1.25, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      this.drawFourPointStar(
        Math.cos(t * 2.4 + e.id) * 14,
        -26 + Math.sin(t * 3.1 + e.id) * 8,
        3.6 * shimmerPulse,
        '#a5f3fc'
      );
      ctx.restore();
    }
    if (e.kind === 'troll') {
      const phoneGlow = this.getGlowSprite('troll-phone-cyan', 48, [
        [0, 'rgba(207, 250, 254, 0.72)'],
        [0.45, 'rgba(34, 211, 238, 0.34)'],
        [1, 'rgba(6, 182, 212, 0)'],
      ]);
      const flicker = 0.72 + 0.28 * Math.sin(t * 14 + e.id * 2.1);
      const px = unitFacing * 15;
      const py = -22 - hop;
      if (phoneGlow) {
        ctx.save();
        ctx.globalAlpha = flicker;
        ctx.drawImage(phoneGlow, px - 18, py - 18, 36, 36);
        ctx.restore();
      }
      ctx.fillStyle = `rgba(165, 243, 252, ${0.82 * flicker})`;
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.kind === 'lawyer') {
      const briefGlow = this.getGlowSprite('lawyer-briefcase-gold', 48, [
        [0, 'rgba(254, 249, 195, 0.70)'],
        [0.45, 'rgba(250, 204, 21, 0.32)'],
        [1, 'rgba(217, 119, 6, 0)'],
      ]);
      const glint = 0.55 + 0.45 * Math.sin(t * 5.2 + e.id * 1.7);
      const bx = unitFacing * 12;
      const by = -11 - hop * 0.6;
      if (briefGlow) {
        ctx.save();
        ctx.globalAlpha = glint * 0.85;
        ctx.drawImage(briefGlow, bx - 16, by - 16, 32, 32);
        ctx.restore();
      }
      if (glint > 0.72) {
        this.drawFourPointStar(bx, by, 4.4 * glint, '#fef08a');
      }
    } else if (isDealer) {
      // Day 9 Boss Dealer signature playing-card shimmer: 3 orbiting gleaming red-white-gold playing cards!
      for (let c = 0; c < 3; c++) {
        const a = t * 2.1 + (c * Math.PI * 2) / 3;
        const cx = Math.cos(a) * (e.radius * 1.15);
        const cy = -36 + Math.sin(a) * 14 - hop * 0.4;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(t * 4 + c * 1.7) * 0.35);
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(-5.2, -7.2, 10.4, 14.4, 2);
        ctx.fill();
        ctx.stroke();
        // Crisp red diamond / black spade center pip
        ctx.fillStyle = c % 2 === 0 ? '#dc2626' : '#0f172a';
        ctx.beginPath();
        ctx.moveTo(0, -3.4);
        ctx.lineTo(2.8, 0);
        ctx.lineTo(0, 3.4);
        ctx.lineTo(-2.8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else if (isTitan) {
      // Day 10 Grand Final Boss Cloud Titan crackling miniature golden-blue lightning arcs around shoulders!
      const lStep = Math.floor(t * 16) + e.id * 9;
      if (lStep % 2 === 0) {
        const side = lStep % 4 === 0 ? 1 : -1;
        const sx = side * 26;
        const sy = -54 + flyLift;
        const ex = side * 42;
        const ey = -28 + flyLift;
        const mx = (sx + ex) * 0.5 + (hash01(lStep * 13.7) - 0.5) * 14;
        const my = (sy + ey) * 0.5 + (hash01(lStep * 7.9) - 0.5) * 14;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.90)';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(mx, my);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }
    }

    // Day 5 Boss Judge: Translucent rotating golden scales barrier shield when bossShieldTimer > 0!
    if (e.kind === 'judge' && (e.bossShieldTimer ?? 0) > 0) {
      const shieldFade = Math.min(1, (e.bossShieldTimer ?? 0) * 2.2);
      const shieldPulse = 0.86 + 0.14 * Math.sin(t * 8.5);
      const scy = -38;
      const sr = e.radius * 1.48;
      ctx.save();
      ctx.globalAlpha = shieldFade;
      ctx.translate(0, scy);

      // Translucent golden barrier dome wash
      const domeGrad = ctx.createRadialGradient(0, -8, 8, 0, 0, sr);
      domeGrad.addColorStop(0, `rgba(254, 249, 195, ${0.14 * shieldPulse})`);
      domeGrad.addColorStop(0.68, `rgba(250, 204, 21, ${0.24 * shieldPulse})`);
      domeGrad.addColorStop(1, 'rgba(217, 119, 6, 0.04)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();

      // Rotating outer & inner golden scales barrier arcs
      ctx.save();
      ctx.rotate(t * 1.35);
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * shieldPulse})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([18, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3 orbiting golden scales-of-justice shield nodes
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const nx = Math.cos(a) * sr;
        const ny = Math.sin(a) * sr;
        ctx.fillStyle = '#78350f';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(nx, ny, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawCanvasIcon(ctx, 'scale', nx, ny, 9.5, '#fef9c3', 2.2);
      }
      ctx.restore();

      // Counter-rotating inner golden shimmer ring
      ctx.save();
      ctx.rotate(-t * 1.9);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.78)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([10, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.84, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    // Day 6 Boss Shark: Blazing crimson-and-gold Margin Call shield barrier when bossShieldTimer > 0!
    if ((e.kind as string) === 'shark' && (e.bossShieldTimer ?? 0) > 0) {
      const shieldFade = Math.min(1, (e.bossShieldTimer ?? 0) * 2.2);
      const shieldPulse = 0.85 + 0.15 * Math.sin(t * 9.2);
      const scy = -38;
      const sr = e.radius * 1.48;
      ctx.save();
      ctx.globalAlpha = shieldFade;
      ctx.translate(0, scy);

      const domeGrad = ctx.createRadialGradient(0, -8, 8, 0, 0, sr);
      domeGrad.addColorStop(0, `rgba(254, 226, 226, ${0.14 * shieldPulse})`);
      domeGrad.addColorStop(0.68, `rgba(239, 68, 68, ${0.26 * shieldPulse})`);
      domeGrad.addColorStop(1, 'rgba(153, 27, 27, 0.04)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(-t * 1.55);
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * shieldPulse})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([16, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.save();
      ctx.rotate(t * 2.1);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.88)';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.84, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    // Day 7 Boss Orbital Regulator: Glowing blue plasma shield dome when bossShieldTimer > 0!
    if (isOrbital && (e.bossShieldTimer ?? 0) > 0) {
      const shieldFade = Math.min(1, (e.bossShieldTimer ?? 0) * 2.2);
      const shieldPulse = 0.85 + 0.15 * Math.sin(t * 9.8);
      const scy = -40 + flyLift;
      const sr = e.radius * 1.52;
      ctx.save();
      ctx.globalAlpha = shieldFade;
      ctx.translate(0, scy);

      const domeGrad = ctx.createRadialGradient(-8, -10, 8, 0, 0, sr);
      domeGrad.addColorStop(0, `rgba(224, 242, 254, ${0.18 * shieldPulse})`);
      domeGrad.addColorStop(0.58, `rgba(56, 189, 248, ${0.30 * shieldPulse})`);
      domeGrad.addColorStop(0.92, `rgba(37, 99, 235, ${0.42 * shieldPulse})`);
      domeGrad.addColorStop(1, 'rgba(30, 58, 138, 0.04)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();

      // Rotating luminous cyan-blue hexagonal shield rim
      ctx.save();
      ctx.rotate(t * 1.45);
      ctx.strokeStyle = `rgba(186, 230, 253, ${0.95 * shieldPulse})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([18, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const nx = Math.cos(a) * sr;
        const ny = Math.sin(a) * sr;
        ctx.fillStyle = '#0c4a6e';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(nx, ny, 5.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Counter-rotating inner royal-sapphire plasma arc
      ctx.save();
      ctx.rotate(-t * 2.1);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.88)';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.84, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // Day 8 Boss The Algorithm: Glowing magenta-gold cyber shield dome when bossShieldTimer > 0!
    if (isAlgo && (e.bossShieldTimer ?? 0) > 0) {
      const shieldFade = Math.min(1, (e.bossShieldTimer ?? 0) * 2.2);
      const shieldPulse = 0.84 + 0.16 * Math.sin(t * 10.4);
      const scy = -44 + flyLift;
      const sr = e.radius * 1.56;
      ctx.save();
      ctx.globalAlpha = shieldFade;
      ctx.translate(0, scy);

      const domeGrad = ctx.createRadialGradient(-8, -10, 8, 0, 0, sr);
      domeGrad.addColorStop(0, `rgba(250, 232, 255, ${0.18 * shieldPulse})`);
      domeGrad.addColorStop(0.55, `rgba(232, 121, 249, ${0.30 * shieldPulse})`);
      domeGrad.addColorStop(0.88, `rgba(250, 204, 21, ${0.36 * shieldPulse})`);
      domeGrad.addColorStop(1, 'rgba(88, 28, 135, 0.04)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();

      // Rotating faceted hexagonal magenta-gold matrix barrier
      ctx.save();
      ctx.rotate(t * 1.55);
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * shieldPulse})`;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([16, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const nx = Math.cos(a) * sr;
        const ny = Math.sin(a) * sr;
        ctx.fillStyle = '#3b0764';
        ctx.strokeStyle = i % 2 === 0 ? '#fde047' : '#67e8f9';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(nx, ny - 5.5);
        ctx.lineTo(nx + 4.8, ny);
        ctx.lineTo(nx, ny + 5.5);
        ctx.lineTo(nx - 4.8, ny);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Counter-rotating inner neon magenta cyber-rune arc
      ctx.save();
      ctx.rotate(-t * 2.25);
      ctx.strokeStyle = 'rgba(240, 171, 252, 0.90)';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([10, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.84, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // Day 9 Boss Dealer: Phase 2 Golden Casino Chip Shield Dome when bossShieldTimer > 0!
    if (isDealer && (e.bossShieldTimer ?? 0) > 0) {
      const shieldFade = Math.min(1, (e.bossShieldTimer ?? 0) * 2.2);
      const shieldPulse = 0.85 + 0.15 * Math.sin(t * 9.5);
      const scy = -40;
      const sr = e.radius * 1.54;
      ctx.save();
      ctx.globalAlpha = shieldFade;
      ctx.translate(0, scy);

      const domeGrad = ctx.createRadialGradient(-6, -8, 8, 0, 0, sr);
      domeGrad.addColorStop(0, `rgba(255, 253, 224, ${0.18 * shieldPulse})`);
      domeGrad.addColorStop(0.58, `rgba(250, 204, 21, ${0.28 * shieldPulse})`);
      domeGrad.addColorStop(0.9, `rgba(220, 38, 38, ${0.34 * shieldPulse})`);
      domeGrad.addColorStop(1, 'rgba(127, 29, 29, 0.04)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();

      // Rotating poker-chip notched golden shield perimeter + 4 orbiting golden casino chips!
      ctx.save();
      ctx.rotate(t * 1.45);
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.96 * shieldPulse})`;
      ctx.lineWidth = 3.4;
      ctx.setLineDash([14, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const nx = Math.cos(a) * sr;
        const ny = Math.sin(a) * sr;
        ctx.fillStyle = i % 2 === 0 ? '#b91c1c' : '#065f46';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(nx, ny, 7.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(nx, ny, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      ctx.rotate(-t * 2.0);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.86)';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.84, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // Day 10 Grand Final Boss Cloud Titan: Phase 2 Divine Sapphire Shield Dome when bossShieldTimer > 0!
    if (isTitan && (e.bossShieldTimer ?? 0) > 0) {
      const shieldFade = Math.min(1, (e.bossShieldTimer ?? 0) * 2.2);
      const shieldPulse = 0.85 + 0.15 * Math.sin(t * 10.2);
      const scy = -46 + flyLift;
      const sr = e.radius * 1.58;
      ctx.save();
      ctx.globalAlpha = shieldFade;
      ctx.translate(0, scy);

      const domeGrad = ctx.createRadialGradient(-8, -10, 8, 0, 0, sr);
      domeGrad.addColorStop(0, `rgba(255, 255, 255, ${0.20 * shieldPulse})`);
      domeGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.32 * shieldPulse})`);
      domeGrad.addColorStop(0.84, `rgba(29, 78, 216, ${0.40 * shieldPulse})`);
      domeGrad.addColorStop(0.96, `rgba(250, 204, 21, ${0.36 * shieldPulse})`);
      domeGrad.addColorStop(1, 'rgba(12, 39, 84, 0.04)');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.fill();

      // Rotating imperial-gold & divine sapphire lightning barrier rim + 6 lightning nodes
      ctx.save();
      ctx.rotate(t * 1.4);
      ctx.strokeStyle = `rgba(186, 230, 253, ${0.96 * shieldPulse})`;
      ctx.lineWidth = 3.4;
      ctx.setLineDash([16, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const nx = Math.cos(a) * sr;
        const ny = Math.sin(a) * sr;
        ctx.fillStyle = '#1d4ed8';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.arc(nx, ny, 6.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        this.drawFourPointStar(nx, ny, 4.4, '#fef9c3');
      }
      ctx.restore();

      ctx.save();
      ctx.rotate(-t * 2.15);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.92)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // Glitched status (e.glitchedTimer > 0): brief cyan-magenta horizontal RGB scanline flicker shimmer over enemy!
    if (glitchedTimer > 0) {
      const gFade = Math.min(1, glitchedTimer * 2.4);
      const gTick = Math.floor(t * 20) + e.id * 7;
      const bodyH = e.isBoss ? 86 : 44;
      const bodyW = e.isBoss ? 68 : 34;
      const baseY = flyLift - 4;
      ctx.save();
      ctx.globalAlpha = gFade;
      const sliceCount = e.isBoss ? 6 : 4;
      for (let s = 0; s < sliceCount; s++) {
        const u = (s + 0.5) / sliceCount;
        const sy = baseY - u * bodyH;
        const shift = (hash01(gTick * 11.3 + s * 17.9) - 0.5) * (e.isBoss ? 22 : 13);
        const sw = bodyW * (0.55 + hash01(gTick * 5.7 + s * 13.1) * 0.6);
        const sh = e.isBoss ? 3.2 : 2.3;
        // Cyan RGB offset scanline
        ctx.fillStyle = `rgba(34, 211, 238, ${0.72 * gFade})`;
        ctx.fillRect(shift - sw / 2 - 2.5, sy - sh / 2, sw, sh);
        // Magenta RGB offset scanline
        ctx.fillStyle = `rgba(232, 121, 249, ${0.72 * gFade})`;
        ctx.fillRect(shift - sw / 2 + 2.5, sy - sh / 2 + 1.2, sw, sh);
      }
      ctx.restore();
    }

    // Subtle spinning cyan rotor wisps & red camera glint on flying drones
    if (isFlying) {
      const glint = 0.55 + 0.45 * Math.sin(t * 14 + e.id * 2.3);
      ctx.save();
      ctx.strokeStyle = `rgba(103, 232, 249, ${0.48 * glint})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(-12, -26 + flyLift, 9, 2.4, 0, 0, Math.PI * 2);
      ctx.ellipse(12, -26 + flyLift, 9, 2.4, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(239, 68, 68, ${0.72 * glint})`;
      ctx.beginPath();
      ctx.arc(unitFacing * 10, -14 + flyLift, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Burn status (e.burnTimer > 0): flickering tiny orange-gold plasma flames dancing along burning enemies!
    if (burnTimer > 0) {
      const burnFade = Math.min(1, burnTimer * 2.2);
      const flameScale = e.isBoss ? 1.45 : 1;
      const flameBaseY = flyLift - (e.isBoss ? 12 : 4);
      const heatGlow = this.getGlowSprite('burn-heat-aura', 64, [
        [0, 'rgba(254, 240, 138, 0.42)'],
        [0.48, 'rgba(249, 115, 22, 0.28)'],
        [1, 'rgba(234, 88, 12, 0)'],
      ]);
      ctx.save();
      ctx.globalAlpha = burnFade;
      if (heatGlow) {
        const gr = (e.isBoss ? 48 : 26) * (0.9 + 0.1 * Math.sin(t * 18 + e.id));
        ctx.drawImage(heatGlow, -gr, flameBaseY - gr * 1.15, gr * 2, gr * 2);
      }
      const flameCount = e.isBoss ? 7 : 5;
      for (let f = 0; f < flameCount; f++) {
        const ph = (t * (3.8 + (f % 3) * 0.7) + f * 0.27 + e.id * 0.19) % 1;
        const spread = (f / Math.max(1, flameCount - 1) - 0.5) * e.radius * 1.5;
        const fx = spread + Math.sin(t * 14 + f * 2.1 + e.id) * 3.2;
        const fy = flameBaseY - ph * (e.isBoss ? 52 : 28);
        const fh = (7.5 + (f % 2) * 3.5) * flameScale * (1 - ph * 0.55);
        const fw = fh * 0.48;

        // Outer molten-orange flame tongue
        ctx.fillStyle = `rgba(249, 115, 22, ${(1 - ph * 0.6) * 0.92})`;
        ctx.beginPath();
        ctx.moveTo(fx - fw, fy);
        ctx.quadraticCurveTo(fx - fw * 0.7, fy - fh * 0.6, fx, fy - fh);
        ctx.quadraticCurveTo(fx + fw * 0.7, fy - fh * 0.6, fx + fw, fy);
        ctx.quadraticCurveTo(fx, fy + fw * 0.65, fx - fw, fy);
        ctx.closePath();
        ctx.fill();

        // Bright golden-white plasma flame core
        ctx.fillStyle = `rgba(254, 240, 138, ${(1 - ph * 0.5) * 0.95})`;
        ctx.beginPath();
        ctx.moveTo(fx - fw * 0.48, fy - 0.5);
        ctx.quadraticCurveTo(fx, fy - fh * 0.72, fx + fw * 0.48, fy - 0.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Sparkling champagne droplets & aqua foam shimmer around soaked enemies!
    if (soakedTimer > 0) {
      const soakFade = Math.min(1, soakedTimer * 2.2);
      const dropScale = e.isBoss ? 1.38 : 1;
      ctx.save();
      ctx.globalAlpha = soakFade;
      for (let d = 0; d < 5; d++) {
        const pf = (t * 1.55 + d * 0.21 + e.id * 0.13) % 1;
        const dx = Math.cos(d * 1.7 + t * 2.4 + e.id) * e.radius * 0.85 * dropScale;
        const dy = flyLift - 4 - pf * (e.isBoss ? 58 : 34);
        const dr = (2.1 + (d % 2) * 1.0) * (1 - pf * 0.35);
        ctx.fillStyle = d % 2 === 0 ? 'rgba(254, 249, 195, 0.86)' : 'rgba(186, 247, 255, 0.86)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      const spTw = Math.max(0, Math.sin(t * 7 + e.id));
      if (spTw > 0.35) {
        this.drawFourPointStar(
          e.radius * 0.68,
          flyLift - (e.isBoss ? 44 : 24),
          3.8 * spTw,
          `rgba(255, 253, 232, ${0.9 * soakFade})`
        );
      }
      ctx.restore();
    }

    if (lunge > 0.45) {
      this.drawMeleeSlashArc(meleeDir, e.isBoss ? 26 : 16, (e.isBoss ? -34 : -18) + flyLift, lunge, e.isBoss ? '#fde047' : '#fb923c');
    }

    // Clean HP bar + crisp vector Air / Armor / MR / Elite / Camo / Rage / LIVE / Spotlight / Marked status readability
    const barY =
      (e.isBoss
        ? isTitan
          ? -114
          : isAlgo
            ? -110
            : isOrbital || isDealer
              ? -106
              : e.kind === 'judge' || (e.kind as string) === 'shark'
                ? -102
                : -98
        : isTanker
          ? -76
          : -58) + flyLift;
    const barW = e.isBoss ? 74 : isTanker ? 54 : eliteAffix ? 44 : 36;
    const hpColor = e.isBoss
      ? e.kind === 'blogger'
        ? '#f97316'
        : e.kind === 'sniffer'
          ? '#06b6d4'
          : e.kind === 'streamer'
            ? '#ec4899'
            : e.kind === 'judge'
              ? '#eab308'
              : (e.kind as string) === 'shark'
                ? '#ef4444'
                : isOrbital || isTitan
                  ? '#38bdf8'
                  : isAlgo
                    ? '#e879f9'
                    : isDealer
                      ? '#f59e0b'
                      : '#dc2626'
      : e.enraged
        ? '#f97316'
        : isFlying
          ? '#38bdf8'
          : isTanker
            ? '#f59e0b'
            : eliteAffix === 'swift'
              ? '#22d3ee'
              : eliteAffix === 'vampiric'
                ? '#e11d48'
                : '#ef4444';
    ctx.save();
    if (isCamouflaged) {
      ctx.globalAlpha = 0.68;
    }
    this.drawHealthBar(0, barY, barW, Math.max(0, e.hp / e.maxHp), hpColor);
    if (eliteAffix) {
      // Subtle gleaming metallic gold/affix trim around elite HP bar
      ctx.strokeStyle =
        eliteAffix === 'swift' ? '#67e8f9' : eliteAffix === 'armored' ? '#fef08a' : '#f472b6';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(-barW / 2 - 1, barY - 1, barW + 2, 7.5, 3);
      ctx.stroke();
    }
    ctx.restore();

    // Crisp tiny Elite Crown & Affix Pip perched cleanly right above HP bar so players spot elites instantly!
    let topBadgeStackY = barY;
    if (eliteAffix) {
      const ey = barY - 10;
      const affixColor =
        eliteAffix === 'swift' ? '#22d3ee' : eliteAffix === 'armored' ? '#fde047' : '#fb7185';
      const affixBg =
        eliteAffix === 'swift' ? '#083344' : eliteAffix === 'armored' ? '#334155' : '#4c0519';
      const affixIcon: IconName =
        eliteAffix === 'swift' ? 'wind' : eliteAffix === 'armored' ? 'shield' : 'droplet';
      ctx.save();
      // Compact sleek obsidian pill housing [Elite Crown + Affix Pip]
      ctx.fillStyle = 'rgba(15, 23, 42, 0.90)';
      ctx.strokeStyle = affixColor;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.roundRect(-16.5, ey - 6.5, 33, 13, 6.5);
      ctx.fill();
      ctx.stroke();

      // Golden Elite Crown icon
      drawCanvasIcon(ctx, 'crown', -7.2, ey, 10.5, '#fde047', 2.2, 'rgba(234, 179, 8, 0.45)');

      // Glowing Affix Pip circle + vector emblem
      ctx.fillStyle = affixBg;
      ctx.strokeStyle = affixColor;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(7.8, ey, 5.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawCanvasIcon(ctx, affixIcon, 7.8, ey, 7.2, affixColor, 2.3);
      ctx.restore();
      topBadgeStackY = ey - 6;
    }

    // Undercover Mole Camouflaged tiny eye-off shimmer badge above HP bar!
    if (isCamouflaged) {
      const eyePulse = 0.62 + 0.38 * Math.sin(t * 7.2 + e.id);
      const cy = topBadgeStackY - 9;
      ctx.save();
      ctx.globalAlpha = 0.72 + 0.24 * eyePulse;
      ctx.fillStyle = 'rgba(8, 51, 68, 0.84)';
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.95 * eyePulse})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-10.5, cy - 6.5, 21, 13, 6.5);
      ctx.fill();
      ctx.stroke();
      drawCanvasIcon(ctx, 'eyeOff', 0, cy, 9.5, '#67e8f9', 2.2);
      ctx.restore();
      topBadgeStackY = cy - 6;
    }

    // Hype Beacon Marked target reticle crest perched cleanly above/beside HP bar!
    if (markedTimer > 0) {
      const mPulse = 0.8 + 0.2 * Math.sin(t * 10 + e.id);
      const rx = barW / 2 + (e.magicResist >= 0.25 ? 21 : 10) + ((e.spotlightDebuffTimer ?? 0) > 0 ? 12 : 0);
      const ry = barY + 2;
      ctx.save();
      ctx.fillStyle = `rgba(134, 25, 143, ${0.88 * mPulse})`;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rx, ry, 5.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#f0abfc';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(rx - 7.5, ry);
      ctx.lineTo(rx - 3.5, ry);
      ctx.moveTo(rx + 3.5, ry);
      ctx.lineTo(rx + 7.5, ry);
      ctx.moveTo(rx, ry - 7.5);
      ctx.lineTo(rx, ry - 3.5);
      ctx.moveTo(rx, ry + 3.5);
      ctx.lineTo(rx, ry + 7.5);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(rx, ry, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Day 4 Boss Streamer: Vibrant pulsing "LIVE" broadcast crown accent above Boss HP bar!
    if (e.kind === 'streamer') {
      const livePulse = 0.65 + 0.35 * Math.sin(t * 9.5);
      const ly = barY - 12;
      ctx.save();
      ctx.fillStyle = '#9d174d';
      ctx.strokeStyle = '#fbcfe8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-24, ly - 6.5, 48, 13, 6.5);
      ctx.fill();
      ctx.stroke();

      // Blinking crimson LIVE recording dot
      ctx.fillStyle = `rgba(239, 68, 68, ${livePulse})`;
      ctx.beginPath();
      ctx.arc(-14, ly, 3.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 8.5px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('LIVE', 4.5, ly + 0.4);
      ctx.restore();
    } else if (e.kind === 'judge') {
      // Day 5 Boss Judge: gleaming miniature golden crown / gavel crest accent above Boss HP bar
      drawCanvasIcon(ctx, 'crown', 0, barY - 12, 13, '#fde047', 2.2, 'rgba(234, 179, 8, 0.35)');
    } else if ((e.kind as string) === 'shark') {
      // Day 6 Boss Shark: sleek miniature crimson-and-gold Wall-Street stock-crash ticker badge!
      const sy = barY - 12;
      ctx.save();
      ctx.fillStyle = '#18181b';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-22, sy - 6.5, 44, 13, 6);
      ctx.fill();
      ctx.stroke();
      // Jagged downward red stock-crash sparkline
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-14, sy - 2.5);
      ctx.lineTo(-6, sy - 1);
      ctx.lineTo(-1, sy - 3);
      ctx.lineTo(6, sy + 1.5);
      ctx.lineTo(13, sy + 3);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(15, sy + 3.5);
      ctx.lineTo(10, sy + 0.2);
      ctx.lineTo(11.8, sy + 4.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (isOrbital) {
      // Day 7 Ultimate Boss Orbital Regulator: miniature cosmic sapphire-and-gold orbital ring crest above HP bar!
      const oy = barY - 12;
      ctx.save();
      ctx.fillStyle = '#0c1f4a';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-22, oy - 6.5, 44, 13, 6.5);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, oy, 13, 4.2, -0.22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, oy, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(11.5, oy - 2.2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (isAlgo) {
      // Day 8 Ultimate Boss The Algorithm: miniature obsidian-gold cyber-pyramid + blazing magenta eye crest!
      const ay = barY - 12;
      ctx.save();
      ctx.fillStyle = '#14082b';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-22, ay - 6.5, 44, 13, 6.5);
      ctx.fill();
      ctx.stroke();

      // Golden cyber-pyramid silhouette + magenta eye dot
      ctx.fillStyle = '#3b0764';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, ay - 5.2);
      ctx.lineTo(7.5, ay + 4.4);
      ctx.lineTo(-7.5, ay + 4.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f0abfc';
      ctx.beginPath();
      ctx.arc(0, ay + 0.6, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Flanking cyan glitch pips
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(-15, ay - 1, 4.5, 2);
      ctx.fillRect(10.5, ay - 1, 4.5, 2);
      ctx.restore();
    } else if (isDealer) {
      // Day 9 Boss Dealer: crimson-gold "♦ 777 ♦" Vegas High-Roller crest above HP bar!
      const dy = barY - 12;
      ctx.save();
      ctx.fillStyle = '#450a0a';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-24, dy - 6.5, 48, 13, 6.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      for (const sx of [-16, 16]) {
        ctx.beginPath();
        ctx.moveTo(sx, dy - 3.6);
        ctx.lineTo(sx + 3.0, dy);
        ctx.lineTo(sx, dy + 3.6);
        ctx.lineTo(sx - 3.0, dy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 8.5px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('777', 0, dy + 0.5);
      ctx.restore();
    } else if (isTitan) {
      // Day 10 Grand Final Boss Cloud Titan: celestial sapphire-gold thunderbolt & laurel crest!
      const ty = barY - 12;
      ctx.save();
      ctx.fillStyle = '#0c2754';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-24, ty - 6.5, 48, 13, 6.5);
      ctx.fill();
      ctx.stroke();
      drawCanvasIcon(ctx, 'zap', 0, ty, 10.5, '#fef08a', 2.4, '#38bdf8');
      this.drawFourPointStar(-14.5, ty, 3.4, '#7dd3fc');
      this.drawFourPointStar(14.5, ty, 3.4, '#7dd3fc');
      ctx.restore();
    }

    // Ring-Light Spotlight vulnerability glare icon above/beside HP bar (+30% DMG taken!)
    if ((e.spotlightDebuffTimer ?? 0) > 0) {
      const spPulse = 0.8 + 0.2 * Math.sin(t * 12 + e.id);
      const ix = barW / 2 + (e.magicResist >= 0.25 ? 21 : 10);
      const iy = barY + 2;
      ctx.save();
      ctx.fillStyle = `rgba(255, 253, 232, ${0.35 * spPulse})`;
      ctx.beginPath();
      ctx.arc(ix, iy, 8.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.arc(ix, iy, 5.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      this.drawFourPointStar(ix, iy, 4.4 * spPulse, '#ffffff');
      ctx.restore();
    }

    // Physical Armor shield badge (left of HP bar)
    if (e.armor >= 0.3) {
      this.drawMiniArmorBadge(-barW / 2 - 8, barY + 3, e.armor >= 0.5);
    }
    // Crisp miniature cyan-sky Air Unit badge/chevron beside HP bar so players immediately read "AIR UNIT!"
    if (isFlying) {
      const airX = -barW / 2 - (e.armor >= 0.3 ? 21 : 9);
      this.drawMiniAirBadge(airX, barY + 3);
    }
    // Magic Resist arcane diamond badge (right of HP bar)
    if (e.magicResist >= 0.25) {
      this.drawMiniMrBadge(barW / 2 + 8, barY + 3, e.magicResist >= 0.5);
    }
    // Enraged crimson anger pip (above HP bar, auto-sized for all 18 languages)
    if (e.enraged) {
      const rageLabel = translate(engine.lang, 'canvas.rage');
      const rageFont = '900 8.5px system-ui, -apple-system, sans-serif';
      const rageY = topBadgeStackY - 14;
      ctx.save();
      ctx.font = rageFont;
      const rageW = Math.max(28, Math.min(92, Math.ceil(ctx.measureText(rageLabel).width) + 10));
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-rageW / 2, rageY, rageW, 12, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(rageLabel, 0, rageY + 6, rageW - 6);
      ctx.restore();
      topBadgeStackY = rageY;
    }

    // Orbiting dizzy golden stars when stunned!
    if (e.stunTimer > 0) {
      const syBase = topBadgeStackY - 10;
      for (let i = 0; i < 3; i++) {
        const a = t * 6.2 + (i * Math.PI * 2) / 3;
        const sx = Math.cos(a) * 14;
        const sy = syBase + Math.sin(a) * 4.5;
        this.drawFivePointStar(sx, sy, 4.2, '#fde047', '#713f12');
      }
    }

    // Orbiting golden '?' confusion stars above PR-confused paused enemies!
    if (confusedTimer > 0) {
      const confFade = Math.min(1, confusedTimer * 2.4);
      const cyBase = topBadgeStackY - (e.stunTimer > 0 ? 22 : 13);
      ctx.save();
      ctx.globalAlpha = confFade;
      ctx.font = '900 12px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < 3; i++) {
        const a = -t * 4.2 + (i * Math.PI * 2) / 3;
        const qx = Math.cos(a) * (e.isBoss ? 24 : 16);
        const qy = cyBase + Math.sin(a) * 5.2;
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 2.8;
        ctx.strokeText('?', qx, qy);
        ctx.fillStyle = '#fef08a';
        ctx.fillText('?', qx, qy);
        this.drawFourPointStar(
          Math.cos(a + 1.05) * (e.isBoss ? 22 : 14),
          cyBase + Math.sin(a + 1.05) * 4.6,
          3.4,
          '#67e8f9'
        );
      }
      ctx.restore();
    }

    if (isSelected) {
      const caretY = topBadgeStackY - (e.stunTimer > 0 || confusedTimer > 0 ? 24 : 8);
      this.drawSelectionCaret(caretY, t, false);
    }

    ctx.restore();
  }

  private drawMiniArmorBadge(x: number, y: number, heavy: boolean): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = heavy ? '#cbd5e1' : '#94a3b8';
    ctx.strokeStyle = heavy ? '#facc15' : '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-5, -5.5);
    ctx.lineTo(5, -5.5);
    ctx.lineTo(4.6, 1.2);
    ctx.lineTo(0, 6);
    ctx.lineTo(-4.6, 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Shield specular highlight
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-2.5, -3.5, 2, 3.5);
    ctx.restore();
  }

  private drawMiniMrBadge(x: number, y: number, heavy: boolean): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = heavy ? '#34d399' : '#a78bfa';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(5.2, 0);
    ctx.lineTo(0, 6);
    ctx.lineTo(-5.2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Inner bright core
    ctx.fillStyle = '#ecfdf5';
    ctx.beginPath();
    ctx.arc(0, 0, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawMiniAirBadge(x: number, y: number): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Crisp miniature cyan-sky diamond/wing emblem
    ctx.fillStyle = '#0c4a6e';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Upward aerodynamic twin air-chevron wings
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-3.4, 0.6);
    ctx.lineTo(0, -3.0);
    ctx.lineTo(3.4, 0.6);
    ctx.moveTo(-2.6, 3.3);
    ctx.lineTo(0, 0.8);
    ctx.lineTo(2.6, 3.3);
    ctx.stroke();
    ctx.restore();
  }

  private drawSuctionBeams(engine: GameEngine): void {
    const ctx = this.ctx;
    const stage = engine.getStage();
    const isFurnace = getRoadTheme(stage) === 'furnace';
    const signPos = stage.castleSignPos;
    for (const b of engine.suctionBeams) {
      const alpha = Math.min(1, b.life / 0.45);
      ctx.save();
      ctx.globalAlpha = alpha;
      const sx = signPos.x;
      const sy = signPos.y - 4;
      const mx = (sx + b.targetX) * 0.5;
      const my = Math.min(sy, b.targetY) - 68;

      // Stage 3: Electric midnight bloom aura behind purple/gold suction beam
      if (isFurnace) {
        ctx.strokeStyle = b.isVip ? 'rgba(250, 204, 21, 0.24)' : 'rgba(217, 70, 239, 0.28)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(mx, my, b.targetX, b.targetY);
        ctx.stroke();
      }

      // Soft outer vacuum energy glow
      ctx.strokeStyle = b.isVip ? 'rgba(250, 204, 21, 0.35)' : 'rgba(192, 132, 252, 0.38)';
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, b.targetX, b.targetY);
      ctx.stroke();

      // Core hose stream
      ctx.strokeStyle = b.isVip ? '#facc15' : '#c084fc';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, b.targetX, b.targetY);
      ctx.stroke();

      // Animated data pulse dots racing toward castle manifold
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 11]);
      ctx.lineDashOffset = engine.time * 115;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(mx, my, b.targetX, b.targetY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Flowing telemetry orbs traveling along quadratic curve from target -> castle
      for (let i = 0; i < 3; i++) {
        const u = (engine.time * 1.9 + i * 0.33) % 1;
        // u=0 at target, u=1 at castle
        const inv = 1 - u;
        const px = inv * inv * b.targetX + 2 * inv * u * mx + u * u * sx;
        const py = inv * inv * b.targetY + 2 * inv * u * my + u * u * sy;
        ctx.fillStyle = b.isVip ? '#fef08a' : '#f5d0fe';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Suction ring on victim
      ctx.strokeStyle = b.isVip ? '#fde047' : '#e879f9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.targetX, b.targetY, 10 + Math.sin(engine.time * 16) * 2.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawSniperSightlines(engine: GameEngine): void {
    const ctx = this.ctx;
    for (const tw of engine.towers) {
      if (tw.type !== 'archer' || tw.level !== 3 || tw.branch !== 'b') continue;
      const stat = getTowerStat(tw.type, tw.level, tw.branch);
      const prio = tw.targetPriority ?? 'first';
      // Match sniper's exact targeting priority (first / strong / weak) within range
      let best: Enemy | null = null;
      for (const e of engine.enemies) {
        if (Math.hypot(e.x - tw.x, e.y - tw.y) > stat.range) continue;
        if (!best) {
          best = e;
          continue;
        }
        if (prio === 'strong') {
          if (e.hp > best.hp || (e.hp === best.hp && e.dist > best.dist)) best = e;
        } else if (prio === 'weak') {
          if (e.hp < best.hp || (e.hp === best.hp && e.dist > best.dist)) best = e;
        } else if (e.dist > best.dist) {
          best = e;
        }
      }
      if (!best) continue;

      const sx = tw.x + 18;
      const sy = tw.y - 84;
      const tx = best.x;
      const ty = best.y - (best.isBoss ? 32 : 16);

      ctx.save();
      // Subtle shimmering gold laser aiming lock-on line
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.38)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = -engine.time * 32;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiny golden target reticle pip locked onto enemy
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(tx, ty, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(tx, ty, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private evalProjectilePos(p: Projectile, tNorm: number): Vec2 {
    const t = Math.max(0, Math.min(1, tNorm));
    return {
      x: p.startX + (p.targetX - p.startX) * t,
      y: p.startY + (p.targetY - p.startY) * t - Math.sin(t * Math.PI) * p.arcHeight,
    };
  }

  private drawWhaleCashProjectile(p: Projectile, tCur: number, isLv5: boolean): void {
    const ctx = this.ctx;
    const prevPt = this.evalProjectilePos(p, Math.max(0, tCur - 0.16));
    const ang = Math.atan2(p.y - prevPt.y, p.x - prevPt.x);

    // Shimmering emerald-and-gold billionaire cash trail ribbon
    const trailGrad = ctx.createLinearGradient(prevPt.x, prevPt.y, p.x, p.y);
    trailGrad.addColorStop(0, 'rgba(34, 197, 94, 0)');
    trailGrad.addColorStop(0.52, 'rgba(250, 204, 21, 0.72)');
    trailGrad.addColorStop(1, 'rgba(254, 249, 195, 0.96)');
    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = isLv5 ? 5.2 : 4.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(prevPt.x, prevPt.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();

    // Trailing golden coin & dollar sparks
    for (let k = 1; k <= (isLv5 ? 3 : 2); k++) {
      const sp = this.evalProjectilePos(p, Math.max(0, tCur - k * 0.068));
      ctx.fillStyle = k % 2 === 1 ? '#fef08a' : '#4ade80';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(sp.x + (k % 2 === 0 ? 2.6 : -2.6), sp.y - 1.5, isLv5 ? 2.5 : 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Crisp flying golden-trimmed emerald dollar bill stack!
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(ang);
    const flutter = 0.72 + 0.28 * Math.abs(Math.cos(tCur * Math.PI * 5 + p.id));
    ctx.scale(1, flutter);

    if (isLv5) {
      // Lv.5 Golden Coin Splash aura halo around cash projectile!
      ctx.fillStyle = 'rgba(250, 204, 21, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const billGrad = ctx.createLinearGradient(-10, -5.5, 10, 5.5);
    billGrad.addColorStop(0, '#dcfce7');
    billGrad.addColorStop(0.42, '#4ade80');
    billGrad.addColorStop(0.75, '#16a34a');
    billGrad.addColorStop(1, '#facc15');
    ctx.fillStyle = billGrad;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-10, -5.5, 20, 11, 2.2);
    ctx.fill();
    ctx.stroke();

    // Gold currency strap band around center of bill stack
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-3.2, -5.2, 6.4, 10.4);

    // Crisp dark-emerald "$" emblem
    ctx.fillStyle = '#064e3b';
    ctx.font = '900 8.5px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 0, 0.4);
    ctx.restore();

    this.drawFourPointStar(p.x, p.y, isLv5 ? 6.6 : 5.0, '#fef08a');
  }

  private drawProjectiles(engine: GameEngine): void {
    const ctx = this.ctx;
    const curHeroId = getHeroId(engine.hero);
    const whaleLv5 = curHeroId === 'vc_whale' && engine.hero.level >= 5;
    for (const p of engine.projectiles) {
      if (p.progress < 0) continue;
      const tCur = Math.min(1, p.progress);
      ctx.save();

      if (p.sourceTowerId === undefined && curHeroId === 'vc_whale' && (p.kind === 'arrow' || p.kind === 'magic')) {
        this.drawWhaleCashProjectile(p, tCur, whaleLv5 || p.splashRadius > 0);
        ctx.restore();
        continue;
      }

      if (p.kind === 'mortar' || p.kind === 'yolo') {
        // Dynamic ground shadow under parabolic shell (scales with height)
        const gx = p.startX + (p.targetX - p.startX) * tCur;
        const gy = p.startY + (p.targetY - p.startY) * tCur;
        const altitudeFrac = Math.sin(tCur * Math.PI);
        const shadowScale = 1.15 - altitudeFrac * 0.45;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
        ctx.beginPath();
        ctx.ellipse(gx, gy, 9 * shadowScale, 4.5 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();

        // Subtle landing warning ring as shell descends
        if (tCur > 0.55) {
          const warnA = ((tCur - 0.55) / 0.45) * 0.45;
          ctx.strokeStyle = p.kind === 'yolo' ? `rgba(251, 146, 60, ${warnA})` : `rgba(239, 68, 68, ${warnA})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(p.targetX, p.targetY, p.splashRadius * 0.45, p.splashRadius * 0.24, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Analytical cartoon smoke puff trail along the parabolic arc!
        for (let k = 5; k >= 1; k--) {
          const tTrail = tCur - k * 0.055;
          if (tTrail <= 0) continue;
          const pt = this.evalProjectilePos(p, tTrail);
          const puffAlpha = (1 - k / 6) * 0.56;
          const puffR = (p.kind === 'yolo' ? 3.8 : 4.2) + k * 1.35;
          ctx.fillStyle =
            p.kind === 'yolo'
              ? k <= 2
                ? `rgba(251, 146, 60, ${puffAlpha})`
                : `rgba(100, 116, 139, ${puffAlpha * 0.85})`
              : `rgba(203, 213, 225, ${puffAlpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, puffR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bomb body with fiery aura, dark outline, specular glint & sparking fuse
        const r = p.kind === 'yolo' ? 7.4 : 8.6;
        const fieryHalo = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, r * 2.1);
        fieryHalo.addColorStop(0, 'rgba(251, 146, 60, 0.55)');
        fieryHalo.addColorStop(0.55, 'rgba(239, 68, 68, 0.26)');
        fieryHalo.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = fieryHalo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = p.kind === 'yolo' ? '#ea580c' : '#292524';
        ctx.strokeStyle = p.kind === 'yolo' ? '#fef08a' : '#f97316';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Specular shine on bomb
        ctx.fillStyle = p.kind === 'yolo' ? '#fed7aa' : '#fdba74';
        ctx.beginPath();
        ctx.arc(p.x - r * 0.3, p.y - r * 0.3, r * 0.28, 0, Math.PI * 2);
        ctx.fill();

        // Sparking lit fuse tip
        this.drawFourPointStar(p.x + r * 0.55, p.y - r * 0.75, 5.2, '#fef08a');

        // Bold comedic "WONTFIX" stamp tag riding on the Blame Mortar arc!
        ctx.save();
        ctx.translate(p.x, p.y - r - 9);
        ctx.rotate(Math.sin(tCur * Math.PI * 2 + p.id) * 0.12);
        ctx.fillStyle = 'rgba(28, 10, 10, 0.92)';
        ctx.strokeStyle = p.kind === 'yolo' ? '#fef08a' : '#fb923c';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(-21, -6.5, 42, 12, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.font = '900 7.5px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WONTFIX', 0, 0);
        ctx.restore();
      } else if (p.kind === 'magic') {
        const isStarShot = Boolean(p.stunDuration);
        const isQueenSpinShot = !isStarShot && p.sourceTowerId === undefined && (p.slowAmount ?? 0) > 0;
        const isAiBotBolt =
          !isStarShot &&
          !isQueenSpinShot &&
          p.sourceTowerId === undefined &&
          getHeroId(engine.hero) === 'ai_bot';

        if (isAiBotBolt) {
          // Crisp holographic cyan-white plasma bolt fired by AI Bot (ground & anti-air!)
          const prevPt = this.evalProjectilePos(p, Math.max(0, tCur - 0.16));
          const ang = Math.atan2(p.y - prevPt.y, p.x - prevPt.x);

          // Luminous cyan holographic plasma tail streak
          const boltGrad = ctx.createLinearGradient(prevPt.x, prevPt.y, p.x, p.y);
          boltGrad.addColorStop(0, 'rgba(6, 182, 212, 0)');
          boltGrad.addColorStop(0.55, 'rgba(34, 211, 238, 0.72)');
          boltGrad.addColorStop(1, 'rgba(224, 242, 254, 0.96)');
          ctx.strokeStyle = boltGrad;
          ctx.lineWidth = 4.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(prevPt.x, prevPt.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          // Tiny holographic glitch trail pixels
          for (let k = 1; k <= 3; k++) {
            const sp = this.evalProjectilePos(p, Math.max(0, tCur - k * 0.065));
            ctx.fillStyle = k === 1 ? '#ffffff' : 'rgba(103, 232, 249, 0.85)';
            ctx.fillRect(sp.x - 1.6 + (k % 2 === 0 ? 2 : -2), sp.y - 1.6, 3.2, 2.2);
          }

          // Sleek oriented cyan-white plasma bolt core + mini holographic hex glint
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(ang);
          ctx.fillStyle = 'rgba(34, 211, 238, 0.42)';
          ctx.beginPath();
          ctx.ellipse(0, 0, 12, 6.2, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#22d3ee';
          ctx.strokeStyle = '#0c4a6e';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(9.5, 0);
          ctx.lineTo(-2, -4.2);
          ctx.lineTo(-7.5, 0);
          ctx.lineTo(-2, 4.2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(1.5, 0, 4.6, 1.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          this.drawFourPointStar(p.x, p.y, 6.2, '#e0f2fe');
          ctx.restore();
          continue;
        }

        // Purple / golden / cyan PR Spin Memo orb trail ribbon
        for (let k = 5; k >= 1; k--) {
          const tTrail = tCur - k * 0.06;
          if (tTrail <= 0) continue;
          const pt = this.evalProjectilePos(p, tTrail);
          const a = (1 - k / 6) * 0.65;
          const tr = (isStarShot ? 5.2 : 4.8) * (1 - k * 0.13);
          ctx.fillStyle = isStarShot
            ? `rgba(250, 204, 21, ${a})`
            : isQueenSpinShot
              ? `rgba(34, 211, 238, ${a})`
              : `rgba(217, 70, 239, ${a})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, tr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Tiny crisp floating buzzword tag ('AI', '10x', 'OSS', '0ms', or 'PR' for PR Queen Spin Memo!)
        const buzzwords = ['AI', '10x', 'OSS', '0ms'] as const;
        const buzz = isQueenSpinShot ? 'PR' : buzzwords[Math.abs(p.id) % buzzwords.length];
        const tagPt = this.evalProjectilePos(p, Math.max(0, tCur - 0.085));
        ctx.save();
        ctx.translate(tagPt.x, tagPt.y - 10);
        const tagW = buzz.length >= 3 ? 25 : 20;
        ctx.fillStyle = isStarShot
          ? 'rgba(69, 26, 3, 0.9)'
          : isQueenSpinShot
            ? 'rgba(8, 51, 68, 0.92)'
            : 'rgba(46, 16, 101, 0.9)';
        ctx.strokeStyle = isStarShot ? '#fde047' : isQueenSpinShot ? '#22d3ee' : '#e879f9';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(-tagW / 2, -6, tagW, 11.5, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isStarShot ? '#fef9c3' : isQueenSpinShot ? '#cffafe' : '#f5d0fe';
        ctx.font = '900 8px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(buzz, 0, 0);
        ctx.restore();

        if (isStarShot) {
          // 30s Star Funnel golden stun+siphon star projectile!
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(engine.time * 12);
          this.drawFivePointStar(0, 0, 8.5, '#fde047', '#78350f');
          ctx.restore();
        } else if (isQueenSpinShot) {
          // Crisp cyan Spin Memo glowing tablet pulse orb
          ctx.fillStyle = 'rgba(34, 211, 238, 0.36)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#67e8f9';
          ctx.strokeStyle = '#164e63';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 5.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          this.drawFourPointStar(p.x, p.y, 6.2, '#ffffff');
        } else {
          // Outer soft magenta glow + glowing arcane orb core
          ctx.fillStyle = 'rgba(217, 70, 239, 0.34)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#e879f9';
          ctx.strokeStyle = '#581c87';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x - 1.5, p.y - 1.5, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (p.kind === 'sniper') {
        // Crisp gold laser tracer line from muzzle to sniper round!
        const outerW = p.crit ? 6.5 : 4.2;
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.lineWidth = outerW + 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.startX, p.startY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = outerW;
        ctx.beginPath();
        ctx.moveTo(p.startX, p.startY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = p.crit ? 2.4 : 1.5;
        ctx.beginPath();
        ctx.moveTo(p.startX, p.startY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Blazing golden sniper round head
        this.drawFourPointStar(p.x, p.y, p.crit ? 11 : 8, '#fef08a');
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.crit ? 4.2 : 3.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Hot-Take Quote-Tweet Dart (arrow) with directional cyan streak + mini white chat-bubble tail/bars!
        const prevPt = this.evalProjectilePos(p, Math.max(0, tCur - 0.14));
        const ang = Math.atan2(p.y - prevPt.y, p.x - prevPt.x);

        // Motion trail streak
        const trailGrad = ctx.createLinearGradient(prevPt.x, prevPt.y, p.x, p.y);
        trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        trailGrad.addColorStop(1, 'rgba(125, 211, 252, 0.85)');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(prevPt.x, prevPt.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Trailing tweet sparks
        for (let k = 1; k <= 2; k++) {
          const sp = this.evalProjectilePos(p, Math.max(0, tCur - k * 0.08));
          ctx.fillStyle = k === 1 ? '#fef08a' : '#7dd3fc';
          ctx.beginPath();
          ctx.arc(sp.x + (k === 1 ? 2 : -2), sp.y - 1.5, 1.7, 0, Math.PI * 2);
          ctx.fill();
        }

        // Sleek oriented quote-tweet dart with mini white chat-bubble tail & text bars
        ctx.translate(p.x, p.y);
        ctx.rotate(ang);

        // Mini white chat-bubble tail attached cleanly to the dart shaft
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(-14.5, -4.4, 11.5, 8.8, 2.6);
        ctx.fill();
        ctx.stroke();
        // Tiny speech-bubble corner pointer nib
        ctx.beginPath();
        ctx.moveTo(-12.5, 4);
        ctx.lineTo(-15.5, 6.8);
        ctx.lineTo(-9.5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Two crisp mini quote-tweet bars inside the bubble
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(-12.5, -2.2, 7.5, 1.5);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-12.5, 0.8, 5.2, 1.5);

        // Sleek sharp dart arrowhead
        ctx.fillStyle = '#38bdf8';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(9, 0);
        ctx.lineTo(-3.5, -4.2);
        ctx.lineTo(-1.5, 0);
        ctx.lineTo(-3.5, 4.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  private drawComedyEffects(engine: GameEngine): void {
    const effects = engine.comedyEffects;
    if (!Array.isArray(effects) || effects.length === 0) return;

    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;

    for (const fx of effects) {
      const ratio = Math.max(0, Math.min(1, fx.life / Math.max(0.001, fx.maxLife)));
      const prog = 1 - ratio;

      if (fx.kind === 'bill') {
        // Spinning crisp green-gold mini $ bills fluttering upward with alpha fade
        const alpha = Math.min(1, ratio * 2.1);
        const rot = fx.rot ?? 0;
        const flutterY = 0.48 + 0.52 * Math.abs(Math.cos(rot * 1.8));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(fx.x, fx.y);
        ctx.rotate(rot);
        ctx.scale(1, flutterY);

        // Bill body
        const billGrad = ctx.createLinearGradient(-8, -5, 8, 5);
        billGrad.addColorStop(0, '#bbf7d0');
        billGrad.addColorStop(0.5, '#4ade80');
        billGrad.addColorStop(1, '#22c55e');
        ctx.fillStyle = billGrad;
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(-8.5, -4.8, 17, 9.6, 1.8);
        ctx.fill();
        ctx.stroke();

        // Gold inner trim frame
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 0.9;
        ctx.strokeRect(-6.5, -3.1, 13, 6.2);

        // Crisp mini $ emblem
        ctx.fillStyle = '#14532d';
        ctx.font = '900 7.5px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 0.4);
        ctx.restore();
      } else if (fx.kind === 'paper') {
        // Tumbling crisp white mini "TERM SHEET" paper sheets scattering when a VIP gets spooked
        const alpha = Math.min(1, ratio * 2.1);
        const rot = fx.rot ?? 0;
        const tumbleX = 0.56 + 0.44 * Math.abs(Math.sin(rot * 1.6));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(fx.x, fx.y);
        ctx.rotate(rot);
        ctx.scale(tumbleX, 1);

        // Crisp paper sheet with folded corner
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-6.5, -8.5);
        ctx.lineTo(3.2, -8.5);
        ctx.lineTo(6.5, -5.2);
        ctx.lineTo(6.5, 8.5);
        ctx.lineTo(-6.5, 8.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Tiny dog-ear fold crease
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(3.2, -8.5);
        ctx.lineTo(3.2, -5.2);
        ctx.lineTo(6.5, -5.2);
        ctx.closePath();
        ctx.fill();

        // Tiny red/crimson "TERM SHEET" title strip + dark text lines inside
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-4.5, -6.2, 6.2, 1.8);
        ctx.fillStyle = '#475569';
        ctx.fillRect(-4.5, -2.8, 8.8, 1.2);
        ctx.fillRect(-4.5, -0.3, 8.2, 1.2);
        ctx.fillRect(-4.5, 2.2, 7.2, 1.2);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-4.5, 4.9, 5.4, 1.1);
        ctx.restore();
      } else if (fx.kind === 'jamBeam') {
        // Jagged glowing teal oscilloscope/lightning beam connecting (x, y) -> (toX, toY)
        if (fx.toX === undefined || fx.toY === undefined) continue;
        const x1 = fx.x;
        const y1 = fx.y;
        const x2 = fx.toX;
        const y2 = fx.toY;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / dist;
        const ny = dx / dist;
        const segs = Math.max(8, Math.min(16, Math.round(dist / 22)));
        const stepSeed = Math.floor(t * 28);

        const pts: Vec2[] = [];
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          let off = 0;
          if (i > 0 && i < segs) {
            const env = Math.sin(u * Math.PI);
            const osc = Math.sin(u * Math.PI * 5 + t * 34) * 9;
            const jitter = (hash01(stepSeed * 17.3 + i * 11.7 + x1) - 0.5) * 14;
            off = (osc + jitter) * env;
          }
          pts.push({
            x: x1 + dx * u + nx * off,
            y: y1 + dy * u + ny * off,
          });
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const tracePath = () => {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
        };

        // Wide teal glow aura
        tracePath();
        ctx.strokeStyle = `rgba(20, 184, 166, ${0.4 * ratio})`;
        ctx.lineWidth = 10 * ratio + 2;
        ctx.stroke();

        // Electric cyan beam body
        tracePath();
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.95 * ratio})`;
        ctx.lineWidth = 3.2;
        ctx.stroke();

        // Crisp white-ice center filament
        tracePath();
        ctx.strokeStyle = `rgba(236, 254, 255, ${0.95 * ratio})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Emitter spark & target oscilloscope impact burst
        this.drawFourPointStar(x1, y1, 6.5 * ratio + 2, `rgba(165, 243, 252, ${ratio})`);
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.85 * ratio})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x2, y2, 10 + prog * 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (fx.kind === 'receiptPulse') {
        // Expanding orange-gold glowing ring with tiny paper sparkles radiating to radius
        const targetR = fx.radius ?? 155;
        const ease = 1 - Math.pow(1 - prog, 2.2);
        const curR = 14 + ease * (targetR - 14);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Warm viral shockwave wash
        const ringGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.65), 0, 0, curR);
        ringGrad.addColorStop(0, 'rgba(249, 115, 22, 0)');
        ringGrad.addColorStop(0.8, `rgba(251, 146, 60, ${0.22 * fade})`);
        ringGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = ringGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Outer fiery orange-gold expanding ring
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.94 * fade})`;
        ctx.lineWidth = 4.2 * fade + 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        // Inner golden highlight ring
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.86 * fade})`;
        ctx.lineWidth = 1.8 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        // Radiating tiny receipt paper slips & golden sparkles around the ring
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2 + prog * 0.7;
          const px = Math.cos(ang) * curR;
          const py = Math.sin(ang) * curR;
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(px, py);
          ctx.rotate(ang + prog * 3.2);
          ctx.fillStyle = '#fffbeb';
          ctx.strokeStyle = '#ea580c';
          ctx.lineWidth = 0.9;
          ctx.fillRect(-3.8, -4.8, 7.6, 9.6);
          ctx.strokeRect(-3.8, -4.8, 7.6, 9.6);
          ctx.fillStyle = '#f97316';
          ctx.fillRect(-2.4, -2.5, 4.8, 1.1);
          ctx.fillRect(-2.4, 0.2, 3.8, 1.1);
          ctx.restore();

          if (i % 2 === 0) {
            this.drawFourPointStar(
              Math.cos(ang + 0.35) * (curR * 0.96),
              Math.sin(ang + 0.35) * (curR * 0.96),
              4.2 * fade + 1,
              `rgba(254, 240, 138, ${fade})`
            );
          }
        }
        ctx.restore();
      } else if (fx.kind === 'coolantBurst') {
        // Expanding cyan-white frosty shockwave ring with mist particles radiating to radius
        const targetR = fx.radius ?? 250;
        const ease = 1 - Math.pow(1 - prog, 2.4);
        const curR = 18 + ease * (targetR - 18);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Frosty cyan blast halo
        const iceGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.62), 0, 0, curR);
        iceGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        iceGrad.addColorStop(0.76, `rgba(103, 232, 249, ${0.26 * fade})`);
        iceGrad.addColorStop(0.95, `rgba(224, 242, 254, ${0.34 * fade})`);
        iceGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
        ctx.fillStyle = iceGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Primary frosty cyan-white shockwave ring
        ctx.strokeStyle = `rgba(103, 232, 249, ${0.95 * fade})`;
        ctx.lineWidth = 5 * fade + 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(240, 249, 255, ${0.92 * fade})`;
        ctx.lineWidth = 2.2 * fade + 0.7;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        // Radiating coolant mist puffs & icy crystal glints
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2 + prog * 0.45;
          const dist = curR * (0.78 + (i % 3) * 0.1);
          const mx = Math.cos(ang) * dist;
          const my = Math.sin(ang) * dist;
          const mistR = 5 + prog * 9;
          ctx.fillStyle = `rgba(224, 242, 254, ${0.42 * fade})`;
          ctx.beginPath();
          ctx.arc(mx, my, mistR, 0, Math.PI * 2);
          ctx.fill();
          if (i % 2 === 0) {
            this.drawFourPointStar(
              Math.cos(ang) * curR,
              Math.sin(ang) * curR,
              5.5 * fade + 1.5,
              `rgba(240, 249, 255, ${fade})`
            );
          }
        }
        ctx.restore();
      } else if (fx.kind === 'faceFlip') {
        // Expanding golden opera/spotlight double-ring + spinning gold/crimson half-mask spark burst
        const targetR = fx.radius ?? 68;
        const ease = 1 - Math.pow(1 - prog, 2.3);
        const curR = 12 + ease * (targetR - 12);
        const fade = Math.min(1, ratio * 1.85);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Warm theatrical spotlight wash
        const spotGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, curR * 1.08);
        spotGrad.addColorStop(0, `rgba(254, 249, 195, ${0.42 * fade})`);
        spotGrad.addColorStop(0.55, `rgba(250, 204, 21, ${0.22 * fade})`);
        spotGrad.addColorStop(0.84, `rgba(220, 38, 38, ${0.14 * fade})`);
        spotGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = spotGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 1.08, 0, Math.PI * 2);
        ctx.fill();

        // Outer golden opera spotlight ring
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.95 * fade})`;
        ctx.lineWidth = 3.8 * fade + 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        // Mid crimson opera accent ring
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.62 * fade})`;
        ctx.lineWidth = 1.8 * fade + 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.89, 0, Math.PI * 2);
        ctx.stroke();

        // Inner bright champagne-gold spotlight ring
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.92 * fade})`;
        ctx.lineWidth = 2.0 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.77, 0, Math.PI * 2);
        ctx.stroke();

        // Central spinning gold/crimson Bian Lian half-mask emblem (flips cleanly mid-air)
        const maskAlpha = Math.max(0, 1 - prog * 1.25);
        if (maskAlpha > 0.04) {
          const flipScaleX = Math.cos(prog * Math.PI * 3.5);
          const maskR = 11.5 * (0.85 + Math.sin(Math.min(1, prog * 2.2) * Math.PI) * 0.25);
          ctx.save();
          ctx.globalAlpha = maskAlpha;
          ctx.rotate(prog * 1.6);
          ctx.scale(Math.abs(flipScaleX) < 0.14 ? 0.14 * (flipScaleX < 0 ? -1 : 1) : flipScaleX, 1);

          // Left half: crimson rage mask
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.arc(0, 0, maskR, Math.PI * 0.5, Math.PI * 1.5);
          ctx.closePath();
          ctx.fill();

          // Right half: gleaming VIP gold mask
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(0, 0, maskR, -Math.PI * 0.5, Math.PI * 0.5);
          ctx.closePath();
          ctx.fill();

          // Crisp mask rim & center split seam
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(0, 0, maskR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, -maskR);
          ctx.lineTo(0, maskR);
          ctx.stroke();

          // Tiny expressive eyes (angry slanted brow left, smiling crescent right)
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(-maskR * 0.68, -maskR * 0.24);
          ctx.lineTo(-maskR * 0.24, -maskR * 0.04);
          ctx.stroke();
          ctx.strokeStyle = '#78350f';
          ctx.beginPath();
          ctx.arc(maskR * 0.44, -maskR * 0.06, maskR * 0.22, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
          ctx.restore();
        }

        // Spinning gold & crimson half-mask spark burst radiating around the double-ring
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 2 + prog * 2.4;
          const isGold = i % 2 === 0;
          const dist = curR * (0.72 + (i % 3) * 0.14);
          const sx = Math.cos(ang) * dist;
          const sy = Math.sin(ang) * dist;

          // Spinning mini half-mask crescent shard
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(sx, sy);
          ctx.rotate(ang + prog * 5.2);
          ctx.fillStyle = isGold ? '#facc15' : '#ef4444';
          ctx.strokeStyle = isGold ? '#fef9c3' : '#7f1d1d';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.arc(0, 0, 4.2 * (0.55 + 0.45 * ratio), -Math.PI * 0.5, Math.PI * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          // Alternating bright spotlight star glints on outer ring
          if (isGold) {
            this.drawFourPointStar(
              Math.cos(ang + 0.3) * (curR * 1.02),
              Math.sin(ang + 0.3) * (curR * 1.02),
              4.6 * fade + 1.2,
              `rgba(254, 240, 138, ${fade})`
            );
          }
        }
        ctx.restore();
      } else if (fx.kind === 'crickets') {
        // Subtle floating musical ♪ / night-cricket arc ripples + crisp pill floating above (fx.x, fx.y)
        const cricketsText = translate(engine.lang, 'canvas.crickets');
        const alpha = Math.min(1, prog * 5.5) * Math.min(1, ratio * 2.2);
        const floatY = -prog * 22;
        const swayX = Math.sin(prog * Math.PI * 3.5) * 4.5;
        const pillFont = '800 10.5px system-ui, -apple-system, sans-serif';

        ctx.save();
        ctx.font = pillFont;
        const pillW = Math.max(66, Math.min(170, Math.ceil(ctx.measureText(cricketsText).width) + 22));
        const pillH = 20;
        const cx = Math.max(pillW * 0.5 + 10, Math.min(LOGICAL_W - pillW * 0.5 - 10, fx.x + swayX));
        const cy = Math.max(24, fx.y - 12 + floatY);

        ctx.globalAlpha = alpha;
        ctx.translate(cx, cy);

        // Rhythmic night-cricket chirp arc ripples on both sides
        const chirpPulse = (t * 2.4) % 1;
        for (const side of [-1, 1]) {
          for (let ring = 0; ring < 2; ring++) {
            const rp = (chirpPulse + ring * 0.48) % 1;
            const arcFade = (1 - rp) * 0.72;
            const arcR = 7 + rp * 15;
            const baseAng = side > 0 ? 0 : Math.PI;
            ctx.strokeStyle = `rgba(186, 230, 253, ${arcFade})`;
            ctx.lineWidth = 1.5 - rp * 0.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(side * (pillW * 0.5 + 2), 0, arcR, baseAng - 0.52, baseAng + 0.52);
            ctx.stroke();
          }
        }

        // Subtle floating musical ♪ glyphs bobbing gently around the pill
        const notes: ReadonlyArray<{ ox: number; oy: number; phase: number; size: number }> = [
          { ox: -pillW * 0.5 - 12, oy: -6, phase: 0, size: 12 },
          { ox: pillW * 0.5 + 12, oy: -9, phase: 1.8, size: 11 },
          { ox: pillW * 0.24, oy: -18, phase: 3.4, size: 10 },
        ];
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const n of notes) {
          const bob = Math.sin(t * 4.2 + n.phase) * 3.5;
          const drift = Math.cos(t * 2.6 + n.phase) * 2.2;
          ctx.save();
          ctx.translate(n.ox + drift, n.oy + bob);
          ctx.rotate(Math.sin(t * 3 + n.phase) * 0.16);
          ctx.font = `700 ${n.size}px system-ui, -apple-system, sans-serif`;
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.lineWidth = 2.6;
          ctx.strokeText('♪', 0, 0);
          ctx.fillStyle = '#cbd5e1';
          ctx.fillText('♪', 0, 0);
          ctx.restore();
        }

        // Crisp pill shadow + midnight-slate body
        ctx.fillStyle = 'rgba(2, 6, 23, 0.52)';
        ctx.beginPath();
        ctx.roundRect(-pillW * 0.5 + 1.2, -pillH * 0.5 + 2, pillW, pillH, 10);
        ctx.fill();

        const pillGrad = ctx.createLinearGradient(0, -pillH * 0.5, 0, pillH * 0.5);
        pillGrad.addColorStop(0, 'rgba(30, 41, 59, 0.94)');
        pillGrad.addColorStop(1, 'rgba(15, 23, 42, 0.94)');
        ctx.fillStyle = pillGrad;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.88)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, 10);
        ctx.fill();
        ctx.stroke();

        // Deadpan crickets caption
        ctx.font = pillFont;
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cricketsText, 0, 0.6, pillW - 14);
        ctx.restore();
      } else if (fx.kind === 'cameraFlash') {
        // Crisp brief white camera-shutter flash + four white viewfinder corner brackets
        const r = fx.radius ?? 96;
        const flashAlpha = Math.max(0, 1 - prog * 2.15);
        const bracketAlpha = Math.min(1, ratio * 2.1);
        const frameScale = 1.12 - Math.min(1, prog * 3.6) * 0.18;
        const halfW = r * 0.88 * frameScale;
        const halfH = r * 0.64 * frameScale;
        const cornerLen = Math.max(14, r * 0.24);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Brief intense camera-shutter white flash burst
        if (flashAlpha > 0.01) {
          const flashGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.18);
          flashGrad.addColorStop(0, `rgba(255, 255, 255, ${0.88 * flashAlpha})`);
          flashGrad.addColorStop(0.52, `rgba(248, 250, 252, ${0.46 * flashAlpha})`);
          flashGrad.addColorStop(0.84, `rgba(226, 232, 240, ${0.16 * flashAlpha})`);
          flashGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = flashGrad;
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2);
          ctx.fill();

          // Crisp horizontal shutter flare glint
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.78 * flashAlpha})`;
          ctx.lineWidth = 2.4 * flashAlpha + 0.6;
          ctx.beginPath();
          ctx.moveTo(-halfW * 0.9, 0);
          ctx.lineTo(halfW * 0.9, 0);
          ctx.stroke();
        }

        // Four crisp white viewfinder corner brackets (dark backing + pure white foreground)
        const drawBrackets = () => {
          ctx.beginPath();
          // Top-left
          ctx.moveTo(-halfW, -halfH + cornerLen);
          ctx.lineTo(-halfW, -halfH);
          ctx.lineTo(-halfW + cornerLen, -halfH);
          // Top-right
          ctx.moveTo(halfW - cornerLen, -halfH);
          ctx.lineTo(halfW, -halfH);
          ctx.lineTo(halfW, -halfH + cornerLen);
          // Bottom-left
          ctx.moveTo(-halfW, halfH - cornerLen);
          ctx.lineTo(-halfW, halfH);
          ctx.lineTo(-halfW + cornerLen, halfH);
          // Bottom-right
          ctx.moveTo(halfW - cornerLen, halfH);
          ctx.lineTo(halfW, halfH);
          ctx.lineTo(halfW, halfH - cornerLen);
          ctx.stroke();
        };

        ctx.lineCap = 'square';
        ctx.lineJoin = 'miter';
        ctx.strokeStyle = `rgba(15, 23, 42, ${0.65 * bracketAlpha})`;
        ctx.lineWidth = 5;
        drawBrackets();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.98 * bracketAlpha})`;
        ctx.lineWidth = 2.5;
        drawBrackets();

        // Subtle center autofocus crosshair + tiny red capture dot inside top-left bracket
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.8 * bracketAlpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.lineTo(6, 0);
        ctx.moveTo(0, -6);
        ctx.lineTo(0, 6);
        ctx.stroke();

        ctx.fillStyle = `rgba(239, 68, 68, ${0.92 * bracketAlpha})`;
        ctx.beginPath();
        ctx.arc(-halfW + 10, -halfH + 10, 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (fx.kind === 'spotlightBeam') {
        // Blazing studio Ring-Light activation burst + crisp bokeh shimmer wave across radius
        const targetR = fx.radius ?? 220;
        const elapsed = Math.max(0, fx.maxLife - fx.life);
        const burstP = Math.min(1, elapsed / 0.65);
        const burstFade = Math.max(0, 1 - burstP);
        const tailFade = Math.min(1, ratio * 2.2);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Initial dazzling golden-white flash shockwave ring on activation
        if (burstFade > 0.02) {
          const curR = 24 + (1 - Math.pow(1 - burstP, 2.4)) * (targetR - 24);
          const flashGrad = ctx.createRadialGradient(0, 0, curR * 0.55, 0, 0, curR);
          flashGrad.addColorStop(0, 'rgba(255, 255, 240, 0)');
          flashGrad.addColorStop(0.8, `rgba(254, 249, 195, ${0.34 * burstFade})`);
          flashGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = flashGrad;
          ctx.beginPath();
          ctx.arc(0, 0, curR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 254, 240, ${0.96 * burstFade})`;
          ctx.lineWidth = 4.6 * burstFade + 1.2;
          ctx.beginPath();
          ctx.arc(0, 0, curR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(250, 204, 21, ${0.82 * burstFade})`;
          ctx.lineWidth = 2.0 * burstFade + 0.6;
          ctx.beginPath();
          ctx.arc(0, 0, curR * 0.88, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Subtle shimmering golden star glints orbiting the beam rim over the active duration
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + t * 0.85;
          const dist = targetR * (0.55 + (i % 2) * 0.32);
          const tw = 0.35 + 0.65 * Math.sin(t * 7.2 + i * 1.9);
          this.drawFourPointStar(
            Math.cos(ang) * dist,
            Math.sin(ang) * dist,
            (3.8 + tw * 3.2) * tailFade,
            `rgba(255, 253, 224, ${0.75 * tw * tailFade})`
          );
        }
        ctx.restore();
      } else if (fx.kind === 'paperStorm') {
        // Dramatic 10,000-page Legal Filibuster paper-cyclone burst + crimson wax-seal shockwave
        const targetR = fx.radius ?? 195;
        const elapsed = Math.max(0, fx.maxLife - fx.life);
        const burstP = Math.min(1, elapsed / 0.72);
        const burstFade = Math.max(0, 1 - burstP);
        const stormFade = Math.min(1, ratio * 2.4);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Initial red-wax-seal & parchment slam shockwave
        if (burstFade > 0.02) {
          const curR = 20 + (1 - Math.pow(1 - burstP, 2.2)) * (targetR - 20);
          ctx.strokeStyle = `rgba(220, 38, 38, ${0.92 * burstFade})`;
          ctx.lineWidth = 4.4 * burstFade + 1.2;
          ctx.beginPath();
          ctx.arc(0, 0, curR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(254, 243, 199, ${0.88 * burstFade})`;
          ctx.lineWidth = 2.0 * burstFade + 0.6;
          ctx.beginPath();
          ctx.arc(0, 0, curR * 0.9, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Elevated swirling legal paper sheets tumbling mid-air above the filibuster zone
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 2 - t * (1.25 + (i % 3) * 0.25);
          const dist = targetR * (0.24 + ((i * 0.19 + elapsed * 0.22) % 0.72));
          const px = Math.cos(ang) * dist;
          const py = Math.sin(ang) * dist * 0.85 - 12 - Math.sin(t * 4.5 + i) * 10;
          const flipX = 0.45 + 0.55 * Math.abs(Math.cos(t * 5.2 + i * 1.4));
          ctx.save();
          ctx.globalAlpha = stormFade * 0.86;
          ctx.translate(px, py);
          ctx.rotate(ang + t * 3.1 + i);
          ctx.scale(flipX, 1);
          ctx.fillStyle = '#fffdf5';
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 1.05;
          ctx.fillRect(-5.5, -7.2, 11, 14.4);
          ctx.strokeRect(-5.5, -7.2, 11, 14.4);
          ctx.fillStyle = '#b91c1c';
          ctx.fillRect(-3.6, -5.2, 6, 1.5);
          ctx.fillStyle = '#64748b';
          ctx.fillRect(-3.6, -2.2, 7.2, 1);
          ctx.fillRect(-3.6, 0.5, 6.2, 1);
          ctx.fillRect(-3.6, 3.2, 7, 1);
          ctx.restore();
        }
        ctx.restore();
      } else if (fx.kind === 'gavelWave') {
        // Authoritative Day 5 Boss Judge gavel shockwave: double gold-crimson rings + slamming gavel emblem + verdict stars!
        const targetR = fx.radius ?? 175;
        const ease = 1 - Math.pow(1 - prog, 2.3);
        const curR = 16 + ease * (targetR - 16);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Warm golden courtroom impact wash
        const waveGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.6), 0, 0, curR);
        waveGrad.addColorStop(0, 'rgba(234, 179, 8, 0)');
        waveGrad.addColorStop(0.75, `rgba(250, 204, 21, ${0.28 * fade})`);
        waveGrad.addColorStop(0.94, `rgba(220, 38, 38, ${0.22 * fade})`);
        waveGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = waveGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Outer imperial gold shockwave ring
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.96 * fade})`;
        ctx.lineWidth = 5.0 * fade + 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary courtroom crimson verdict ring
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.85 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        // 8 radial impact crack/verdict rays + orbiting golden stars
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.7 * fade})`;
        ctx.lineWidth = 2 * fade + 0.6;
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2 + prog * 0.3;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * curR * 0.72, Math.sin(ang) * curR * 0.72);
          ctx.lineTo(Math.cos(ang) * curR * 0.98, Math.sin(ang) * curR * 0.98);
          ctx.stroke();
          if (i % 2 === 0) {
            this.drawFivePointStar(
              Math.cos(ang) * curR,
              Math.sin(ang) * curR,
              5.4 * fade + 1.5,
              `rgba(254, 240, 138, ${fade})`,
              `rgba(120, 53, 15, ${fade})`
            );
          }
        }

        // Dramatic slamming golden gavel strike visual at center during first 55% of wave
        if (prog < 0.55) {
          const gAlpha = Math.min(1, (0.55 - prog) * 3.2);
          const slamRot = -0.95 + Math.min(1, prog / 0.18) * 1.15;
          ctx.save();
          ctx.globalAlpha = gAlpha;
          ctx.translate(0, -14);
          ctx.rotate(slamRot);
          // Hardwood & gold gavel handle
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(-22, -3, 24, 6, 2);
          ctx.fill();
          ctx.stroke();
          // Oversized gleaming golden gavel mallet head
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(-2, -13, 13, 26, 3.5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fef9c3';
          ctx.fillRect(1, -10, 3, 20);
          ctx.restore();
        }
        ctx.restore();
      } else if (fx.kind === 'legalHeal') {
        // Soothing emerald-gold Class-Action Lawyer / Streamer healing aura wave
        const targetR = fx.radius ?? 110;
        const ease = 1 - Math.pow(1 - prog, 2.1);
        const curR = 14 + ease * (targetR - 14);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Soft emerald-gold healing wash
        const healGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.45), 0, 0, curR);
        healGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
        healGrad.addColorStop(0.74, `rgba(52, 211, 153, ${0.24 * fade})`);
        healGrad.addColorStop(0.94, `rgba(250, 204, 21, ${0.22 * fade})`);
        healGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = healGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Double emerald + gold healing rings
        ctx.strokeStyle = `rgba(52, 211, 153, ${0.94 * fade})`;
        ctx.lineWidth = 3.4 * fade + 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.84 * fade})`;
        ctx.lineWidth = 1.8 * fade + 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        // Rising crisp emerald-gold '+' healing crosses orbiting the aura
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + prog * 0.9;
          const dist = curR * (0.62 + (i % 2) * 0.28);
          const cx = Math.cos(ang) * dist;
          const cy = Math.sin(ang) * dist - prog * 18;
          const s = 4.5 * (0.6 + 0.4 * fade);
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(cx, cy);
          ctx.fillStyle = i % 2 === 0 ? '#6ee7b7' : '#fef08a';
          ctx.strokeStyle = '#064e3b';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.roundRect(-s * 0.35, -s, s * 0.7, s * 2, 1);
          ctx.roundRect(-s, -s * 0.35, s * 2, s * 0.7, 1);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'champagneWave') {
        // Day 6 Champagne Cannon: expanding frothy golden-white champagne splash ring + fizz droplets!
        const targetR = fx.radius ?? 210;
        const ease = 1 - Math.pow(1 - prog, 2.3);
        const curR = 18 + ease * (targetR - 18);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Frothy champagne-gold radial blast band
        const champGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.56), 0, 0, curR);
        champGrad.addColorStop(0, 'rgba(255, 253, 240, 0)');
        champGrad.addColorStop(0.72, `rgba(254, 240, 138, ${0.30 * fade})`);
        champGrad.addColorStop(0.92, `rgba(255, 255, 255, ${0.44 * fade})`);
        champGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = champGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Frothy scalloped white-gold champagne foam puffs riding the shockwave crest
        for (let i = 0; i < 18; i++) {
          const ang = (i / 18) * Math.PI * 2 + prog * 0.4;
          const px = Math.cos(ang) * curR;
          const py = Math.sin(ang) * curR;
          const puffR = (7 + (i % 3) * 3.5) * (0.45 + 0.55 * fade);
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(255, 254, 245, ${0.68 * fade})`
              : `rgba(254, 240, 138, ${0.55 * fade})`;
          ctx.beginPath();
          ctx.arc(px, py, puffR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Primary sparkling gold & white double wave rings
        ctx.strokeStyle = `rgba(255, 253, 238, ${0.96 * fade})`;
        ctx.lineWidth = 4.6 * fade + 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(250, 204, 21, ${0.88 * fade})`;
        ctx.lineWidth = 2.2 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.9, 0, Math.PI * 2);
        ctx.stroke();

        // Sparkling golden fizz droplets & 4-point glints spraying outward
        for (let i = 0; i < 14; i++) {
          const ang = (i / 14) * Math.PI * 2 + prog * 0.85;
          const dist = curR * (0.68 + (i % 3) * 0.16);
          const dx = Math.cos(ang) * dist;
          const dy = Math.sin(ang) * dist - prog * 14;
          ctx.fillStyle = `rgba(254, 249, 195, ${0.85 * fade})`;
          ctx.strokeStyle = `rgba(234, 179, 8, ${0.85 * fade})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(dx, dy, 3.2 * fade + 1.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (i % 2 === 0) {
            this.drawFourPointStar(
              Math.cos(ang + 0.2) * (curR * 1.03),
              Math.sin(ang + 0.2) * (curR * 1.03),
              5.4 * fade + 1.4,
              `rgba(255, 254, 240, ${fade})`
            );
          }
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'spinStorm') {
        // PR Queen Ultimate: swirling glowing PR memo ribbons & dazzling flash sparkles!
        const targetR = fx.radius ?? 290;
        const ease = 1 - Math.pow(1 - prog, 2.0);
        const curR = 26 + ease * (targetR - 26);
        const fade = Math.min(1, ratio * 1.9);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Luminous cyan-magenta PR vortex glow
        const spinGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.35), 0, 0, curR);
        spinGrad.addColorStop(0, `rgba(103, 232, 249, ${0.18 * fade})`);
        spinGrad.addColorStop(0.68, `rgba(244, 63, 94, ${0.16 * fade})`);
        spinGrad.addColorStop(0.92, `rgba(254, 240, 138, ${0.24 * fade})`);
        spinGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = spinGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // 4 swirling glowing PR memo vortex ribbons
        ctx.lineCap = 'round';
        for (let arm = 0; arm < 4; arm++) {
          const baseA = (arm / 4) * Math.PI * 2 + prog * 3.8;
          ctx.strokeStyle =
            arm % 2 === 0
              ? `rgba(34, 211, 238, ${0.88 * fade})`
              : `rgba(251, 113, 133, ${0.82 * fade})`;
          ctx.lineWidth = (3.8 - (arm % 2) * 0.8) * fade + 1.1;
          ctx.beginPath();
          for (let s = 0; s <= 14; s++) {
            const u = s / 14;
            const ra = baseA + u * 2.1;
            const rr = curR * (0.14 + u * 0.86);
            const sx = Math.cos(ra) * rr;
            const sy = Math.sin(ra) * rr;
            if (s === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }

        // Tumbling glowing cyan-trimmed PR press-release memo cards & camera-flash sparkles
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2 + prog * 3.2;
          const dist = curR * (0.28 + ((i * 0.23 + prog * 0.45) % 0.7));
          const mx = Math.cos(ang) * dist;
          const my = Math.sin(ang) * dist;
          const flipX = 0.45 + 0.55 * Math.abs(Math.cos(t * 7 + i * 1.5));

          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(mx, my);
          ctx.rotate(ang + prog * 4.2);
          ctx.scale(flipX, 1);
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = i % 2 === 0 ? '#06b6d4' : '#f43f5e';
          ctx.lineWidth = 1.25;
          ctx.fillRect(-5.5, -7, 11, 14);
          ctx.strokeRect(-5.5, -7, 11, 14);
          ctx.fillStyle = i % 2 === 0 ? '#0891b2' : '#e11d48';
          ctx.fillRect(-3.8, -5, 7.6, 2);
          ctx.fillStyle = '#64748b';
          ctx.fillRect(-3.8, -1.5, 6.8, 1.1);
          ctx.fillRect(-3.8, 1.2, 5.6, 1.1);
          ctx.restore();

          if (i % 2 === 0) {
            this.drawFourPointStar(
              Math.cos(ang + 0.35) * (curR * 0.96),
              Math.sin(ang + 0.35) * (curR * 0.96),
              6.4 * fade + 1.5,
              i % 4 === 0 ? `rgba(255, 255, 255, ${fade})` : `rgba(254, 240, 138, ${fade})`
            );
          }
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'coffeeSplash') {
        // Intern Melee AoE: splashing iced-latte ring & tiny flying ice cubes!
        const targetR = fx.radius ?? 54;
        const ease = 1 - Math.pow(1 - prog, 2.4);
        const curR = 10 + ease * (targetR - 10);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Creamy iced-latte splash puddle wash
        const latteGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.3), 0, 0, curR);
        latteGrad.addColorStop(0, `rgba(254, 243, 199, ${0.34 * fade})`);
        latteGrad.addColorStop(0.65, `rgba(180, 108, 42, ${0.32 * fade})`);
        latteGrad.addColorStop(0.95, `rgba(120, 53, 15, ${0.26 * fade})`);
        latteGrad.addColorStop(1, 'rgba(120, 53, 15, 0)');
        ctx.fillStyle = latteGrad;
        ctx.beginPath();
        ctx.ellipse(0, 2, curR, curR * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();

        // Espresso-caramel outer splash ring + creamy foam inner arc
        ctx.strokeStyle = `rgba(146, 64, 14, ${0.92 * fade})`;
        ctx.lineWidth = 3.4 * fade + 1.0;
        ctx.beginPath();
        ctx.ellipse(0, 2, curR, curR * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(254, 243, 199, ${0.88 * fade})`;
        ctx.lineWidth = 1.8 * fade + 0.5;
        ctx.beginPath();
        ctx.ellipse(0, 2, curR * 0.84, curR * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Splashing latte droplets & tiny tumbling translucent ice cubes!
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + 0.35;
          const dist = curR * (0.72 + (i % 2) * 0.26);
          const ix = Math.cos(ang) * dist;
          const arcLift = Math.sin(prog * Math.PI) * (16 + (i % 3) * 5);
          const iy = Math.sin(ang) * dist * 0.72 - arcLift;

          if (i % 2 === 0) {
            // Crisp tiny tumbling ice cube
            ctx.save();
            ctx.globalAlpha = fade;
            ctx.translate(ix, iy);
            ctx.rotate(prog * 5.5 + i);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.88)';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.roundRect(-3.6, -3.6, 7.2, 7.2, 1.5);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-2.2, -2.2, 2.4, 1.6);
            ctx.restore();
          } else {
            // Caramel latte splash droplet
            ctx.fillStyle = `rgba(180, 108, 42, ${0.9 * fade})`;
            ctx.strokeStyle = `rgba(254, 243, 199, ${0.8 * fade})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.arc(ix, iy, 3.0 * fade + 1.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'internTaunt') {
        // Intern Ultimate ("Take The Blame!"): giant pulsing golden shockwave ring + comic exclamation burst!
        const targetR = fx.radius ?? 175;
        const ease = 1 - Math.pow(1 - prog, 2.3);
        const curR = 18 + ease * (targetR - 18);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Radiant golden shockwave wash
        const tauntGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.5), 0, 0, curR);
        tauntGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
        tauntGrad.addColorStop(0.75, `rgba(250, 204, 21, ${0.32 * fade})`);
        tauntGrad.addColorStop(0.95, `rgba(255, 255, 255, ${0.38 * fade})`);
        tauntGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = tauntGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Bold triple golden-white shockwave rings
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.98 * fade})`;
        ctx.lineWidth = 5.4 * fade + 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.92 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.7;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.9, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(249, 115, 22, ${0.8 * fade})`;
        ctx.lineWidth = 2.0 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        // 12 radial comic impact speed rays
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.82 * fade})`;
        ctx.lineWidth = 2.2 * fade + 0.7;
        ctx.lineCap = 'round';
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * curR * 0.68, Math.sin(ang) * curR * 0.68);
          ctx.lineTo(Math.cos(ang) * curR * 1.04, Math.sin(ang) * curR * 1.04);
          ctx.stroke();
        }

        // 6 bold comic exclamation '!' bursts flying outward!
        ctx.font = '900 18px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 - Math.PI / 6;
          const ex = Math.cos(ang) * (curR * 0.94);
          const ey = Math.sin(ang) * (curR * 0.94) - prog * 10;
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(ex, ey);
          ctx.rotate(ang + Math.PI / 2);
          ctx.strokeStyle = '#7c2d12';
          ctx.lineWidth = 3.6;
          ctx.strokeText('!', 0, 0);
          ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ef4444';
          ctx.fillText('!', 0, 0);
          ctx.restore();
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'shortLaser') {
        // Day 6 Boss Shark: jagged crimson crashing stock-chart lightning line toward Castle / Gold HUD!
        const stage = engine.getStage();
        const x1 = fx.x;
        const y1 = fx.y;
        const x2 = fx.toX ?? stage.castlePos.x;
        const y2 = fx.toY ?? stage.castlePos.y - 36;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / dist;
        const ny = dx / dist;
        const segs = Math.max(10, Math.min(20, Math.round(dist / 26)));
        const stepSeed = Math.floor(t * 24);

        // Stepped jagged Wall-Street crashing stock-chart zigzag points
        const pts: Vec2[] = [];
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          let off = 0;
          if (i > 0 && i < segs) {
            const env = Math.sin(u * Math.PI);
            const saw = (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 5);
            const jitter = (hash01(stepSeed * 19.1 + i * 13.7 + x1) - 0.5) * 14;
            off = (saw + jitter) * env;
          }
          pts.push({
            x: x1 + dx * u + nx * off,
            y: y1 + dy * u + ny * off,
          });
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'miter';

        const traceCrashLine = () => {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
        };

        // Menacing wide crimson outer glow
        traceCrashLine();
        ctx.strokeStyle = `rgba(220, 38, 38, ${0.44 * ratio})`;
        ctx.lineWidth = 11 * ratio + 2.5;
        ctx.stroke();

        // Razor-sharp red stock-crash laser body
        traceCrashLine();
        ctx.strokeStyle = `rgba(239, 68, 68, ${0.98 * ratio})`;
        ctx.lineWidth = 3.6;
        ctx.stroke();

        // Hot gold-white inner lightning core
        traceCrashLine();
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * ratio})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Emitter spark & crashing red arrowhead target impact ring
        this.drawFourPointStar(x1, y1, 7.5 * ratio + 2, `rgba(254, 240, 138, ${ratio})`);
        const ang = Math.atan2(dy, dx);
        ctx.save();
        ctx.translate(x2, y2);
        ctx.rotate(ang);
        ctx.fillStyle = `rgba(239, 68, 68, ${ratio})`;
        ctx.strokeStyle = `rgba(254, 240, 138, ${ratio})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.lineTo(-10, -8);
        ctx.lineTo(-6, 0);
        ctx.lineTo(-10, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = `rgba(239, 68, 68, ${0.88 * ratio})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(x2, y2, 10 + prog * 24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if ((fx.kind as string) === 'synergySpark') {
        // Tower Synergy Combo: crisp electric gold/cyan star-spark burst!
        const targetR = fx.radius ?? 42;
        const ease = 1 - Math.pow(1 - prog, 2.5);
        const curR = 6 + ease * (targetR - 6);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Electric gold & cyan concentric pop rings
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.96 * fade})`;
        ctx.lineWidth = 3.0 * fade + 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(56, 189, 248, ${0.92 * fade})`;
        ctx.lineWidth = 1.8 * fade + 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // 4 crisp criss-crossing electric gold/cyan spark needles
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const ang = (i * Math.PI) / 2 + Math.PI / 4 + prog * 0.45;
          ctx.strokeStyle =
            i % 2 === 0
              ? `rgba(254, 240, 138, ${0.95 * fade})`
              : `rgba(103, 232, 249, ${0.95 * fade})`;
          ctx.lineWidth = 2.0 * fade + 0.6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * curR * 0.24, Math.sin(ang) * curR * 0.24);
          ctx.lineTo(Math.cos(ang) * curR * 1.12, Math.sin(ang) * curR * 1.12);
          ctx.stroke();
        }

        // 6 radiating electric gold & cyan 4-point star-sparks + bright central flash
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + prog * 1.1;
          const sx = Math.cos(ang) * curR;
          const sy = Math.sin(ang) * curR;
          this.drawFourPointStar(
            sx,
            sy,
            (4.8 + (i % 2) * 1.8) * fade + 1,
            i % 2 === 0 ? `rgba(253, 224, 71, ${fade})` : `rgba(56, 189, 248, ${fade})`
          );
        }
        if (prog < 0.55) {
          this.drawFourPointStar(0, 0, 11 * (1 - prog * 1.7), '#ffffff');
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'thrusterBlast') {
        // Day 7 Rocket Thruster Blast: expanding blue-gold plasma rings + incandescent core flash + fiery ember burst!
        const targetR = fx.radius ?? 215;
        const ease = 1 - Math.pow(1 - prog, 2.3);
        const curR = 20 + ease * (targetR - 20);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Incandescent blue-white -> blazing orange-gold blast ring fill
        const blastGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.4), 0, 0, curR);
        blastGrad.addColorStop(0, `rgba(224, 242, 254, ${0.42 * fade})`);
        blastGrad.addColorStop(0.55, `rgba(56, 189, 248, ${0.24 * fade})`);
        blastGrad.addColorStop(0.82, `rgba(251, 146, 60, ${0.38 * fade})`);
        blastGrad.addColorStop(0.95, `rgba(254, 240, 138, ${0.46 * fade})`);
        blastGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.fillStyle = blastGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Outer blazing orange-gold shockwave ring + inner incandescent cyan-blue plasma ring
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.98 * fade})`;
        ctx.lineWidth = 5.4 * fade + 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(125, 211, 252, ${0.94 * fade})`;
        ctx.lineWidth = 3.2 * fade + 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.92 * fade})`;
        ctx.lineWidth = 1.8 * fade + 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // 18 fiery radial rocket ember bursts & spark streaks
        ctx.lineCap = 'round';
        for (let i = 0; i < 18; i++) {
          const ang = (i / 18) * Math.PI * 2 + prog * 0.35;
          const rOut = curR * (0.85 + (i % 3) * 0.09);
          const rIn = Math.max(8, rOut - 24 * fade - 8);
          ctx.strokeStyle =
            i % 3 === 0
              ? `rgba(186, 230, 253, ${0.92 * fade})`
              : i % 2 === 0
                ? `rgba(254, 240, 138, ${0.95 * fade})`
                : `rgba(249, 115, 22, ${0.92 * fade})`;
          ctx.lineWidth = 2.6 * fade + 0.8;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
          ctx.lineTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut);
          ctx.stroke();

          if (i % 2 === 0) {
            this.drawFourPointStar(
              Math.cos(ang) * rOut,
              Math.sin(ang) * rOut,
              5.4 * fade + 1.2,
              i % 4 === 0 ? `rgba(255, 255, 255, ${fade})` : `rgba(254, 240, 138, ${fade})`
            );
          }
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'aiSwarm') {
        // AI Bot Ultimate ("AI Swarm"): expanding cyan holographic hexagon grid + glitch sparkles!
        const targetR = fx.radius ?? 165;
        const ease = 1 - Math.pow(1 - prog, 2.2);
        const curR = 16 + ease * (targetR - 16);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Luminous holographic cyan field wash
        const holoGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.25), 0, 0, curR);
        holoGrad.addColorStop(0, `rgba(224, 242, 254, ${0.26 * fade})`);
        holoGrad.addColorStop(0.62, `rgba(34, 211, 238, ${0.22 * fade})`);
        holoGrad.addColorStop(0.92, `rgba(56, 189, 248, ${0.32 * fade})`);
        holoGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = holoGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        const traceHex = (rad: number, rot: number) => {
          ctx.beginPath();
          for (let v = 0; v < 6; v++) {
            const a = rot + (v * Math.PI) / 3;
            const hx = Math.cos(a) * rad;
            const hy = Math.sin(a) * rad;
            if (v === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
        };

        // 3 concentric rotating holographic hexagon grid rings + spokes
        traceHex(curR, prog * 0.85);
        ctx.strokeStyle = `rgba(103, 232, 249, ${0.96 * fade})`;
        ctx.lineWidth = 3.2 * fade + 1.0;
        ctx.stroke();

        traceHex(curR * 0.68, -prog * 1.15);
        ctx.strokeStyle = `rgba(224, 242, 254, ${0.82 * fade})`;
        ctx.lineWidth = 1.9 * fade + 0.6;
        ctx.stroke();

        traceHex(curR * 0.36, prog * 1.6);
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.75 * fade})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Honeycomb radial grid spokes + glowing vertex nodes & digital glitch bars
        ctx.strokeStyle = `rgba(165, 243, 252, ${0.52 * fade})`;
        ctx.lineWidth = 1.2;
        for (let v = 0; v < 6; v++) {
          const a = prog * 0.85 + (v * Math.PI) / 3;
          const vx = Math.cos(a) * curR;
          const vy = Math.sin(a) * curR;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * curR * 0.36, Math.sin(a) * curR * 0.36);
          ctx.lineTo(vx, vy);
          ctx.stroke();

          this.drawFourPointStar(vx, vy, 5.2 * fade + 1.4, `rgba(224, 242, 254, ${fade})`);
        }

        // Digital cyan/gold holographic glitch scan-bars & pixel sparkles
        for (let g = 0; g < 8; g++) {
          const ga = (g / 8) * Math.PI * 2 + prog * 1.8;
          const gd = curR * (0.45 + (g % 3) * 0.2);
          const gx = Math.cos(ga) * gd;
          const gy = Math.sin(ga) * gd;
          ctx.fillStyle =
            g % 3 === 0 ? `rgba(254, 240, 138, ${0.88 * fade})` : `rgba(103, 232, 249, ${0.88 * fade})`;
          ctx.fillRect(gx - 7, gy - 1.3, 14, 2.6);
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'orbitalFreeze') {
        // Day 7 Ultimate Boss Orbital Regulator: sapphire cryo-beam bolt to frozen tower + ice crystal shatter!
        const x1 = fx.x;
        const y1 = fx.y;
        const x2 = fx.toX ?? fx.x;
        const y2 = fx.toY ?? fx.y;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.hypot(dx, dy);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        if (dist > 6) {
          const nx = -dy / dist;
          const ny = dx / dist;
          const segs = Math.max(8, Math.min(18, Math.round(dist / 28)));
          const stepSeed = Math.floor(t * 22);
          const pts: Vec2[] = [];
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            let off = 0;
            if (i > 0 && i < segs) {
              const env = Math.sin(u * Math.PI);
              off = (hash01(stepSeed * 17.3 + i * 11.9 + x1) - 0.5) * 16 * env;
            }
            pts.push({ x: x1 + dx * u + nx * off, y: y1 + dy * u + ny * off });
          }

          const traceBeam = () => {
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          };

          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          // Wide icy sapphire outer beam glow
          traceBeam();
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.46 * fade})`;
          ctx.lineWidth = 12 * fade + 2.5;
          ctx.stroke();

          // Brilliant cyan-blue cryo core
          traceBeam();
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.98 * fade})`;
          ctx.lineWidth = 4.2 * fade + 1.2;
          ctx.stroke();

          // White-hot crystalline cryo filament
          traceBeam();
          ctx.strokeStyle = `rgba(240, 249, 255, ${0.96 * fade})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          this.drawFourPointStar(x1, y1, 8.5 * fade + 2, `rgba(186, 230, 253, ${fade})`);
        }

        // Explosive crystalline ice-shatter burst & faceted frost shards around frozen tower (or Phase 2 cryo nova when radius is large)!
        const targetBurst = fx.radius ?? 46;
        const burstR = 14 + prog * targetBurst;
        ctx.translate(x2, y2);
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.94 * fade})`;
        ctx.lineWidth = (targetBurst > 80 ? 4.4 : 3.0) * fade + 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, burstR, 0, Math.PI * 2);
        ctx.stroke();

        const shardCount = targetBurst > 80 ? 12 : 8;
        for (let i = 0; i < shardCount; i++) {
          const a = (i / shardCount) * Math.PI * 2 + prog * 0.45;
          const sd = 10 + prog * (targetBurst * 0.85 + (i % 2) * 14);
          const sx = Math.cos(a) * sd;
          const sy = Math.sin(a) * sd;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(a + prog * 2.5);
          ctx.fillStyle = i % 2 === 0 ? `rgba(224, 242, 254, ${0.92 * fade})` : `rgba(56, 189, 248, ${0.88 * fade})`;
          ctx.strokeStyle = `rgba(29, 78, 216, ${0.85 * fade})`;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(0, -6.5 * fade - 1.5);
          ctx.lineTo(3.2 * fade + 0.8, 0);
          ctx.lineTo(0, 6.5 * fade + 1.5);
          ctx.lineTo(-3.2 * fade - 0.8, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'droneFlash') {
        // Paparazzi Drone: bright white camera flash burst + dramatic starburst glare!
        const flashR = 14 + (1 - Math.pow(1 - prog, 2.4)) * (fx.radius ?? 56);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        const glare = ctx.createRadialGradient(0, 0, 2, 0, 0, flashR);
        glare.addColorStop(0, `rgba(255, 255, 255, ${0.98 * fade})`);
        glare.addColorStop(0.32, `rgba(224, 242, 254, ${0.72 * fade})`);
        glare.addColorStop(0.68, `rgba(254, 240, 138, ${0.26 * fade})`);
        glare.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = glare;
        ctx.beginPath();
        ctx.arc(0, 0, flashR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp expanding white shutter-aperture ring
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.92 * fade})`;
        ctx.lineWidth = 2.6 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, flashR * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        // Blinding 4-point primary & diagonal camera flash rays
        this.drawFourPointStar(0, 0, flashR * 0.92, `rgba(255, 255, 255, ${fade})`);
        ctx.save();
        ctx.rotate(Math.PI / 4);
        this.drawFourPointStar(0, 0, flashR * 0.56, `rgba(186, 230, 253, ${0.88 * fade})`);
        ctx.restore();
        ctx.restore();
      } else if ((fx.kind as string) === 'beaconPulse') {
        // Hype Beacon Lv.3A: expanding golden-magenta PR broadcast wave + sparkling trend stars!
        const targetR = fx.radius ?? 225;
        const ease = 1 - Math.pow(1 - prog, 2.1);
        const curR = 18 + ease * (targetR - 18);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        const waveGrad = ctx.createRadialGradient(0, 0, Math.max(1, curR * 0.48), 0, 0, curR);
        waveGrad.addColorStop(0, 'rgba(232, 121, 249, 0)');
        waveGrad.addColorStop(0.72, `rgba(232, 121, 249, ${0.22 * fade})`);
        waveGrad.addColorStop(0.94, `rgba(250, 204, 21, ${0.34 * fade})`);
        waveGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = waveGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Outer golden-magenta broadcast wave ring + inner harmonic ring
        ctx.strokeStyle = `rgba(240, 171, 252, ${0.94 * fade})`;
        ctx.lineWidth = 4.2 * fade + 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.90 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.8;
        ctx.setLineDash([12, 8]);
        ctx.lineDashOffset = -prog * 60;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 12 twinkling golden-magenta trend sparkles riding the broadcast wave crest
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + prog * 0.5;
          const sx = Math.cos(a) * curR;
          const sy = Math.sin(a) * curR;
          this.drawFourPointStar(
            sx,
            sy,
            (i % 2 === 0 ? 6.2 : 4.2) * fade + 1.0,
            i % 2 === 0 ? `rgba(254, 240, 138, ${fade})` : `rgba(240, 171, 252, ${fade})`
          );
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'overclockBurst') {
        // Lv.4 Tower Overclock: blazing golden lightning nova burst + ascending crown sparks!
        const targetR = fx.radius ?? 96;
        const ease = 1 - Math.pow(1 - prog, 2.4);
        const curR = 14 + ease * (targetR - 14);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y - 18);

        // Radiant golden-white core bloom
        const novaGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, curR);
        novaGrad.addColorStop(0, `rgba(255, 255, 255, ${0.90 * fade})`);
        novaGrad.addColorStop(0.35, `rgba(254, 240, 138, ${0.58 * fade})`);
        novaGrad.addColorStop(0.75, `rgba(245, 158, 11, ${0.26 * fade})`);
        novaGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
        ctx.fillStyle = novaGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Twin electric gold nova shockwave rings
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.98 * fade})`;
        ctx.lineWidth = 4.6 * fade + 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.90 * fade})`;
        ctx.lineWidth = 2.0 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // 8 jagged crackling golden lightning bolts radiating outward!
        const boltSeed = Math.floor(t * 24);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let b = 0; b < 8; b++) {
          const a = (b / 8) * Math.PI * 2 + prog * 0.25;
          const nx = -Math.sin(a);
          const ny = Math.cos(a);
          const len = curR * (0.9 + (b % 2) * 0.22);
          const p1x = Math.cos(a) * len * 0.36 + nx * (hash01(boltSeed * 7 + b * 11) - 0.5) * 14;
          const p1y = Math.sin(a) * len * 0.36 + ny * (hash01(boltSeed * 7 + b * 11) - 0.5) * 14;
          const p2x = Math.cos(a) * len * 0.72 + nx * (hash01(boltSeed * 13 + b * 19) - 0.5) * 14;
          const p2y = Math.sin(a) * len * 0.72 + ny * (hash01(boltSeed * 13 + b * 19) - 0.5) * 14;
          const ex = Math.cos(a) * len;
          const ey = Math.sin(a) * len;

          ctx.strokeStyle = `rgba(250, 204, 21, ${0.95 * fade})`;
          ctx.lineWidth = 3.2 * fade + 0.8;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(p1x, p1y);
          ctx.lineTo(p2x, p2y);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 255, 255, ${0.92 * fade})`;
          ctx.lineWidth = 1.2 * fade + 0.4;
          ctx.stroke();

          this.drawFourPointStar(ex, ey, 5.8 * fade + 1.2, `rgba(254, 249, 195, ${fade})`);
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'killswitchGlitch') {
        // Day 8 Emergency Kill-Switch: horizontal cyber scan-bar shatter + rewind arcs!
        const targetR = fx.radius ?? 220;
        const ease = 1 - Math.pow(1 - prog, 2.2);
        const curR = 24 + ease * (targetR - 24);
        const fade = Math.max(0, 1 - prog);
        const gSeed = Math.floor(t * 24);

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Stuttering crimson-cyan-magenta shockwave rings
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.95 * fade})`;
        ctx.lineWidth = 5.0 * fade + 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(34, 211, 238, ${0.92 * fade})`;
        ctx.lineWidth = 3.0 * fade + 0.8;
        ctx.setLineDash([18, 10]);
        ctx.lineDashOffset = prog * 110;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(232, 121, 249, ${0.90 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.6;
        ctx.lineDashOffset = -prog * 95;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 16 shattering horizontal cyan/magenta/crimson RGB cyber scan-bars
        for (let i = 0; i < 16; i++) {
          const ang = (i / 16) * Math.PI * 2 + (hash01(i * 13.7) - 0.5) * 0.25;
          const dist = curR * (0.28 + hash01(i * 23.1 + 3.1) * 0.72);
          const bx = Math.cos(ang) * dist + (hash01(gSeed + i * 7.3) - 0.5) * 14;
          const by = Math.sin(ang) * dist;
          const bw = (22 + (i % 4) * 14) * (0.55 + fade * 0.7);
          const bh = 2.6 + (i % 3) * 1.4;
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(34, 211, 238, ${0.9 * fade})`
              : i % 3 === 1
                ? `rgba(232, 121, 249, ${0.9 * fade})`
                : `rgba(248, 113, 113, ${0.86 * fade})`;
          ctx.fillRect(bx - bw / 2, by - bh / 2, bw, bh);
        }

        // Bold counter-clockwise rewind arcs + arrowheads around the blast zone
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let k = 0; k < 4; k++) {
          const aStart = (k * Math.PI) / 2 - prog * 1.8;
          const rArc = curR * 0.54;
          ctx.strokeStyle = k % 2 === 0 ? `rgba(103, 232, 249, ${0.94 * fade})` : `rgba(240, 171, 252, ${0.94 * fade})`;
          ctx.lineWidth = 3.2 * fade + 1.0;
          ctx.beginPath();
          ctx.arc(0, 0, rArc, aStart, aStart + 0.85);
          ctx.stroke();

          // Rewind chevron tip at aStart
          const tx = Math.cos(aStart) * rArc;
          const ty = Math.sin(aStart) * rArc;
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(aStart - Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(-6, -5);
          ctx.lineTo(0, 3);
          ctx.lineTo(6, -5);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'algoScramble') {
        // Day 8 Ultimate Boss The Algorithm: magenta-cyan glitch beam + scrambled rune sparks!
        const x1 = fx.x;
        const y1 = fx.y;
        const x2 = fx.toX ?? fx.x;
        const y2 = fx.toY ?? fx.y;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.hypot(dx, dy);
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        if (dist > 6) {
          const nx = -dy / dist;
          const ny = dx / dist;
          const segs = Math.max(8, Math.min(18, Math.round(dist / 26)));
          const stepSeed = Math.floor(t * 24);
          const pts: Vec2[] = [];
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            let off = 0;
            if (i > 0 && i < segs) {
              const env = Math.sin(u * Math.PI);
              off = (hash01(stepSeed * 19.1 + i * 13.3 + x1) - 0.5) * 18 * env;
            }
            pts.push({ x: x1 + dx * u + nx * off, y: y1 + dy * u + ny * off });
          }

          const traceBeam = (ox: number, oy: number) => {
            ctx.beginPath();
            ctx.moveTo(pts[0].x + ox, pts[0].y + oy);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x + ox, pts[i].y + oy);
          };

          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          // Wide magenta glitch halo
          traceBeam(0, 0);
          ctx.strokeStyle = `rgba(217, 70, 239, ${0.46 * fade})`;
          ctx.lineWidth = 12 * fade + 2.5;
          ctx.stroke();

          // Offset electric cyan chromatic glitch channel
          traceBeam(3, -2);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.92 * fade})`;
          ctx.lineWidth = 3.2 * fade + 1.0;
          ctx.stroke();

          // Primary blazing magenta-gold core
          traceBeam(-1.5, 1);
          ctx.strokeStyle = `rgba(240, 171, 252, ${0.96 * fade})`;
          ctx.lineWidth = 3.6 * fade + 1.0;
          ctx.stroke();

          traceBeam(0, 0);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          this.drawFourPointStar(x1, y1, 9 * fade + 2, `rgba(240, 171, 252, ${fade})`);
        }

        // Scrambled rune diamonds & glitch burst ring at target
        const targetBurst = fx.radius ?? 50;
        const burstR = 12 + prog * targetBurst;
        ctx.translate(x2, y2);
        ctx.strokeStyle = `rgba(232, 121, 249, ${0.94 * fade})`;
        ctx.lineWidth = 3.2 * fade + 0.8;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, burstR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + prog * 1.1;
          const sd = 10 + prog * (targetBurst * 0.9 + (i % 2) * 12);
          const rx = Math.cos(a) * sd;
          const ry = Math.sin(a) * sd;
          ctx.fillStyle = i % 3 === 0 ? `rgba(254, 240, 138, ${0.94 * fade})` : i % 2 === 0 ? `rgba(34, 211, 238, ${0.94 * fade})` : `rgba(240, 171, 252, ${0.94 * fade})`;
          ctx.beginPath();
          ctx.moveTo(rx, ry - 5.2 * fade - 1.2);
          ctx.lineTo(rx + 4.4 * fade + 1.0, ry);
          ctx.lineTo(rx, ry + 5.2 * fade + 1.2);
          ctx.lineTo(rx - 4.4 * fade - 1.0, ry);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'portalWarp') {
        // Swirling neon VR portal ring (minion warp / teleportation burst!)
        const targetR = fx.radius ?? 46;
        const env = Math.sin(prog * Math.PI);
        const curR = targetR * (0.35 + 0.65 * Math.sin(Math.min(1, prog * 1.4) * (Math.PI / 2)));
        const fade = Math.max(0, 1 - prog);

        ctx.save();
        ctx.translate(fx.x, fx.y - 10);

        const warpGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, curR);
        warpGrad.addColorStop(0, `rgba(255, 255, 255, ${0.78 * env})`);
        warpGrad.addColorStop(0.4, `rgba(34, 211, 238, ${0.46 * env})`);
        warpGrad.addColorStop(0.78, `rgba(232, 121, 249, ${0.34 * env})`);
        warpGrad.addColorStop(1, 'rgba(88, 28, 135, 0)');
        ctx.fillStyle = warpGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Twin counter-swirling neon cyan & magenta VR portal spiral rings
        ctx.save();
        ctx.rotate(prog * 5.2);
        ctx.strokeStyle = `rgba(103, 232, 249, ${0.95 * fade})`;
        ctx.lineWidth = 3.2 * fade + 1.0;
        ctx.setLineDash([12, 7]);
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.rotate(-prog * 6.5);
        ctx.strokeStyle = `rgba(240, 171, 252, ${0.92 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.8;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Swirling neon diamond warp sparks
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + prog * 4.2;
          const rSp = curR * (0.45 + prog * 0.65);
          this.drawFourPointStar(
            Math.cos(a) * rSp,
            Math.sin(a) * rSp,
            4.8 * fade + 1.0,
            i % 2 === 0 ? `rgba(165, 243, 252, ${fade})` : `rgba(245, 208, 254, ${fade})`
          );
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'heroMilestone') {
        // Hero Lv.3 / Lv.5 Milestone Talent: ascending golden-white level-up pillar & star burst!
        const fade = Math.max(0, 1 - prog);
        const pillarW = (34 + prog * 18) * (0.45 + 0.55 * fade);
        const pillarH = 150 + prog * 65;

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Majestic ascending golden-white radiant level-up pillar
        const beamGrad = ctx.createLinearGradient(0, 12, 0, -pillarH);
        beamGrad.addColorStop(0, `rgba(255, 255, 255, ${0.78 * fade})`);
        beamGrad.addColorStop(0.28, `rgba(254, 240, 138, ${0.62 * fade})`);
        beamGrad.addColorStop(0.7, `rgba(250, 204, 21, ${0.28 * fade})`);
        beamGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(-pillarW / 2, -pillarH, pillarW, pillarH + 10);

        // Bright slender white-gold core shaft
        const coreW = pillarW * 0.38;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.72 * fade})`;
        ctx.fillRect(-coreW / 2, -pillarH * 0.85, coreW, pillarH * 0.85 + 6);

        // Concentric expanding golden ground elevation rings
        const ringR = 18 + prog * (fx.radius ?? 76);
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * fade})`;
        ctx.lineWidth = 3.4 * fade + 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 4, ringR, ringR * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${0.88 * fade})`;
        ctx.lineWidth = 2.0 * fade + 0.6;
        ctx.beginPath();
        ctx.ellipse(0, 4 - prog * 46, ringR * 0.72, ringR * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Ascending golden & white-hot celebratory star burst!
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2 + prog * 1.4;
          const sx = Math.cos(a) * (14 + prog * 42);
          const sy = -18 - prog * (78 + (i % 3) * 26) + Math.sin(a) * 10;
          if (i % 2 === 0) {
            this.drawFivePointStar(sx, sy, 6.2 * fade + 1.5, '#fef08a', '#92400e');
          } else {
            this.drawFourPointStar(sx, sy, 6.8 * fade + 1.4, `rgba(255, 255, 255, ${fade})`);
          }
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'moleReveal') {
        // Undercover Mole Exposed: crisp dramatic golden-red "!" exclamation pop + expanding radar detection ping ring!
        const fade = Math.max(0, 1 - prog);
        const easeOut = 1 - Math.pow(1 - prog, 3);
        const maxR = fx.radius ?? 58;
        const pingR = 12 + easeOut * maxR;

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Expanding cyan-gold radar detection ping ring on the ground
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.92 * fade})`;
        ctx.fillStyle = `rgba(6, 182, 212, ${0.14 * fade})`;
        ctx.lineWidth = 3.0 * fade + 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 4, pingR, pingR * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Secondary crisp golden-red alert echo ring + cardinal radar detection ticks
        if (prog > 0.1) {
          const echoU = Math.min(1, (prog - 0.1) / 0.9);
          const echoR = 10 + (1 - Math.pow(1 - echoU, 2.4)) * (maxR * 0.88);
          const echoFade = Math.max(0, 1 - echoU);
          ctx.strokeStyle = `rgba(250, 204, 21, ${0.88 * echoFade})`;
          ctx.lineWidth = 2.1 * echoFade + 0.6;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          ctx.ellipse(0, 4, echoR, echoR * 0.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.9 * fade})`;
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 + prog * 0.55;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (pingR - 6), 4 + Math.sin(a) * (pingR * 0.5 - 3));
          ctx.lineTo(Math.cos(a) * (pingR + 5), 4 + Math.sin(a) * (pingR * 0.5 + 2.5));
          ctx.stroke();
        }

        // Dramatic elastic-popping golden-red "!" spy alert exclamation emblem overhead!
        const popScale =
          prog < 0.22
            ? 0.35 + (prog / 0.22) * 1.05
            : prog < 0.36
              ? 1.4 - ((prog - 0.22) / 0.14) * 0.34
              : 1.06 - (prog - 0.36) * 0.14;
        const popAlpha = Math.min(1, fade * 1.45);
        const popY = -44 - easeOut * 16;

        ctx.save();
        ctx.translate(0, popY);
        ctx.scale(popScale, popScale);
        ctx.globalAlpha = popAlpha;

        // Crisp 8-ray comic alert burst spikes behind "!"
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.86 * popAlpha})`;
        ctx.lineWidth = 2.1;
        for (let r = 0; r < 8; r++) {
          const ang = (r / 8) * Math.PI * 2;
          const rIn = 11 + easeOut * 5;
          const rOut = 18 + easeOut * 10;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
          ctx.lineTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut);
          ctx.stroke();
        }

        // Crisp tapered vector golden-red "!" exclamation mark
        const bangGrad = ctx.createLinearGradient(0, -18, 0, 14);
        bangGrad.addColorStop(0, '#fef08a');
        bangGrad.addColorStop(0.45, '#f97316');
        bangGrad.addColorStop(1, '#dc2626');
        ctx.fillStyle = bangGrad;
        ctx.strokeStyle = '#450a0a';
        ctx.lineWidth = 3.2;
        ctx.lineJoin = 'round';

        // Exclamation stem
        ctx.beginPath();
        ctx.moveTo(-4.8, -17);
        ctx.lineTo(4.8, -17);
        ctx.lineTo(2.8, 3.2);
        ctx.lineTo(-2.8, 3.2);
        ctx.closePath();
        ctx.stroke();
        ctx.fill();

        // Exclamation dot
        ctx.beginPath();
        ctx.arc(0, 10.5, 4.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fill();

        // Specular white-gold glint on top edge
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(-2.4, -14.5, 2.2, 6.5);
        ctx.restore();
        ctx.restore();
      } else if ((fx.kind as string) === 'truckBurst') {
        // Scandal Billboard Truck Explosion: fiery orange-gold chassis blast + flying metallic debris shards & mini "!" sparks!
        const fade = Math.max(0, 1 - prog);
        const easeOut = 1 - Math.pow(1 - prog, 2.6);
        const blastR = fx.radius ?? 68;

        ctx.save();
        ctx.translate(fx.x, fx.y - 16);

        // Initial intense white-gold thermal core flash
        if (prog < 0.42) {
          const flashFade = 1 - prog / 0.42;
          const coreR = (18 + easeOut * blastR * 0.62) * (0.65 + 0.35 * flashFade);
          const coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, coreR);
          coreGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * flashFade})`);
          coreGrad.addColorStop(0.38, `rgba(254, 240, 138, ${0.84 * flashFade})`);
          coreGrad.addColorStop(0.75, `rgba(249, 115, 22, ${0.52 * flashFade})`);
          coreGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.arc(0, 0, coreR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Expanding fiery orange-gold chassis shockwave rings
        const ringR = 14 + easeOut * blastR;
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.95 * fade})`;
        ctx.lineWidth = 4.2 * fade + 1.0;
        ctx.beginPath();
        ctx.ellipse(0, 14, ringR, ringR * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(254, 240, 138, ${0.9 * fade})`;
        ctx.lineWidth = 2.2 * fade + 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, ringR * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // Billowing fiery smoke & amber blast clouds
        for (let c = 0; c < 5; c++) {
          const ang = (c / 5) * Math.PI * 2 + 0.35;
          const cd = 10 + easeOut * (blastR * 0.48 + (c % 2) * 10);
          const cx = Math.cos(ang) * cd;
          const cy = Math.sin(ang) * cd * 0.65 - prog * 18;
          const cr = (13 - prog * 4) * (0.8 + (c % 2) * 0.25);
          ctx.fillStyle =
            c % 2 === 0
              ? `rgba(249, 115, 22, ${0.46 * fade})`
              : `rgba(71, 85, 105, ${0.44 * fade})`;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(2, cr), 0, Math.PI * 2);
          ctx.fill();
        }

        // 8 flying spinning metallic chassis & billboard debris shards on ballistic arcs
        for (let i = 0; i < 8; i++) {
          const seed = fx.x * 0.13 + fx.y * 0.07 + i * 19.7;
          const vx = (hash01(seed + 1.1) - 0.5) * 168;
          const vy = -65 - hash01(seed + 2.7) * 95;
          const dx = vx * prog;
          const dy = vy * prog + 130 * prog * prog;
          const rot = prog * (i % 2 === 0 ? 1 : -1) * (5 + (i % 3) * 2.5);
          const sw = 8 + (i % 3) * 3.5;
          const sh = 4.5 + (i % 2) * 2.2;

          ctx.save();
          ctx.globalAlpha = Math.min(1, fade * 1.25);
          ctx.translate(dx, dy);
          ctx.rotate(rot);
          ctx.fillStyle =
            i % 3 === 0 ? '#ef4444' : i % 3 === 1 ? '#94a3b8' : '#f59e0b';
          ctx.strokeStyle = i % 3 === 1 ? '#fef08a' : '#0f172a';
          ctx.lineWidth = 1.3;
          ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
          ctx.strokeRect(-sw / 2, -sh / 2, sw, sh);
          ctx.restore();
        }

        // Radiating golden sparks + 2 mini comic "!" pop sparks heralding the 3 runners spilling out
        for (let s = 0; s < 6; s++) {
          const sa = (s / 6) * Math.PI * 2 + prog * 0.7;
          const sd = 18 + easeOut * (blastR * 0.85);
          this.drawFourPointStar(
            Math.cos(sa) * sd,
            Math.sin(sa) * sd * 0.75 - prog * 14,
            5.2 * fade + 1.2,
            s % 2 === 0 ? `rgba(254, 240, 138, ${fade})` : `rgba(255, 255, 255, ${fade})`
          );
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, fade * 1.3);
        ctx.font = '900 13px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const side of [-1, 1]) {
          const bx = side * (16 + easeOut * 28);
          const by = -20 - easeOut * 26;
          ctx.strokeStyle = '#7f1d1d';
          ctx.lineWidth = 2.6;
          ctx.strokeText('!', bx, by);
          ctx.fillStyle = '#fef08a';
          ctx.fillText('!', bx, by);
        }
        ctx.restore();
        ctx.restore();
      } else if ((fx.kind as string) === 'comboMilestone') {
        // Hype Combo Milestone Jackpot (10x / 25x / 50x): rising golden-magenta starburst sparkle ring!
        const fade = Math.max(0, 1 - prog);
        const easeOut = 1 - Math.pow(1 - prog, 2.5);
        const targetR = fx.radius ?? 62;
        const riseY = -prog * 44;

        ctx.save();
        ctx.translate(fx.x, fx.y - 10);

        // Rotating 12-ray luminous golden starburst behind epicenter
        ctx.save();
        ctx.translate(0, riseY * 0.55);
        ctx.rotate(prog * 1.35);
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.65;
        for (let r = 0; r < 12; r++) {
          const ang = (r / 12) * Math.PI * 2;
          const len = (r % 2 === 0 ? 1.0 : 0.68) * (24 + easeOut * targetR * 0.82);
          ctx.strokeStyle = r % 2 === 0 ? '#fde047' : '#f0abfc';
          ctx.lineWidth = r % 2 === 0 ? 2.6 : 1.7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * 8, Math.sin(ang) * 8);
          ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
          ctx.stroke();
        }
        ctx.restore();

        // Primary rising expanding golden jackpot ring
        const r1 = 16 + easeOut * targetR;
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.95 * fade})`;
        ctx.lineWidth = 3.6 * fade + 0.9;
        ctx.beginPath();
        ctx.ellipse(0, riseY, r1, r1 * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary faster-rising magenta-cyan iridescent sparkle halo
        const r2 = 12 + easeOut * (targetR * 0.82);
        ctx.save();
        ctx.strokeStyle = `rgba(240, 171, 252, ${0.92 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.7;
        ctx.setLineDash([9, 6]);
        ctx.lineDashOffset = -prog * 42;
        ctx.beginPath();
        ctx.ellipse(0, riseY * 1.45 - 8, r2, r2 * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 12 spiraling rising starburst sparkles & jackpot confetti stars
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + prog * 2.1;
          const rad = 14 + easeOut * (targetR * (0.72 + (i % 3) * 0.16));
          const sx = Math.cos(a) * rad;
          const sy = riseY * (0.9 + (i % 3) * 0.32) + Math.sin(a) * (rad * 0.45) - 6;
          if (i % 3 === 0) {
            this.drawFivePointStar(sx, sy, 6.0 * fade + 1.6, '#fef08a', '#92400e');
          } else if (i % 3 === 1) {
            this.drawFourPointStar(sx, sy, 6.2 * fade + 1.4, `rgba(240, 171, 252, ${fade})`);
          } else {
            this.drawFourPointStar(sx, sy, 5.2 * fade + 1.2, `rgba(103, 232, 249, ${fade})`);
          }
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'slotJackpot') {
        // Day 9 Slot Machine Jackpot: bursting golden 777 star rings & falling metallic coins!
        const fade = Math.max(0, 1 - prog);
        const easeOut = 1 - Math.pow(1 - prog, 2.4);
        const maxR = fx.radius ?? 190;
        const ringR = 20 + easeOut * maxR;

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Radiant golden-crimson jackpot flash aura
        if (prog < 0.48) {
          const flashA = 1 - prog / 0.48;
          const g = ctx.createRadialGradient(0, 0, 6, 0, 0, ringR * 0.72);
          g.addColorStop(0, `rgba(255, 253, 224, ${0.82 * flashA})`);
          g.addColorStop(0.5, `rgba(250, 204, 21, ${0.44 * flashA})`);
          g.addColorStop(1, 'rgba(220, 38, 38, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, ringR * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        // Expanding golden & ruby star rings
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.96 * fade})`;
        ctx.lineWidth = 4.4 * fade + 1.0;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(239, 68, 68, ${0.88 * fade})`;
        ctx.lineWidth = 2.6 * fade + 0.8;
        ctx.setLineDash([12, 8]);
        ctx.lineDashOffset = -prog * 72;
        ctx.beginPath();
        ctx.arc(0, 0, ringR * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 10 orbiting jackpot five-point stars expanding on the ring
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2 + prog * 1.6;
          this.drawFivePointStar(
            Math.cos(a) * ringR,
            Math.sin(a) * ringR,
            6.5 * fade + 1.8,
            i % 2 === 0 ? '#fef08a' : '#facc15',
            '#991b1b'
          );
        }

        // 14 tumbling sparkling golden casino coins bursting out and falling with gravity!
        for (let c = 0; c < 14; c++) {
          const seed = fx.x * 0.09 + c * 23.7;
          const vx = (hash01(seed + 1.3) - 0.5) * 230;
          const vy = -95 - hash01(seed + 2.9) * 115;
          const cx = vx * prog;
          const cy = vy * prog + 190 * prog * prog;
          const spinX = 0.35 + 0.65 * Math.abs(Math.cos(prog * 14 + c * 1.1));
          ctx.save();
          ctx.globalAlpha = Math.min(1, fade * 1.25);
          ctx.translate(cx, cy);
          ctx.scale(spinX, 1);
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath();
          ctx.arc(-1.6, -1.6, 2.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Rising glowing golden "777" jackpot crest!
        const popScale = prog < 0.2 ? 0.5 + (prog / 0.2) * 0.72 : 1.22 - (prog - 0.2) * 0.22;
        ctx.save();
        ctx.globalAlpha = Math.min(1, fade * 1.35);
        ctx.translate(0, -34 - easeOut * 34);
        ctx.scale(popScale, popScale);
        ctx.font = '900 22px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 4.5;
        ctx.lineJoin = 'round';
        ctx.strokeText('7 7 7', 0, 0);
        ctx.fillStyle = '#fef08a';
        ctx.fillText('7 7 7', 0, 0);
        ctx.restore();
        ctx.restore();
      } else if ((fx.kind as string) === 'zeusBolt') {
        // Day 10 Zeus Cloud Strike / Cloud Titan: jagged blazing sky-to-target golden-blue lightning bolt + ground scorch flash!
        const tx = fx.toX ?? fx.x;
        const ty = fx.toY ?? fx.y;
        const fade = Math.max(0, 1 - prog);
        const easeOut = 1 - Math.pow(1 - prog, 2.6);
        const skyX = tx + (hash01(tx * 0.13 + ty * 0.07) - 0.5) * 46;
        const skyY = Math.min(-24, ty - 380);
        const dx = tx - skyX;
        const dy = ty - skyY;
        const segs = 12;
        const jitterSeed = Math.floor(t * 26) + Math.round(tx);

        const mainPts: Vec2[] = [];
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const off =
            i > 0 && i < segs
              ? (hash01(jitterSeed * 17.3 + i * 19.7 + ty) - 0.5) * 38 * Math.sin(u * Math.PI)
              : 0;
          mainPts.push({ x: skyX + dx * u + off, y: skyY + dy * u });
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Ground scorch crater glow & blinding impact flash
        const scorchR = (fx.radius ?? 62) * (0.55 + 0.55 * easeOut);
        const scorchGrad = ctx.createRadialGradient(tx, ty, 4, tx, ty, scorchR);
        scorchGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * fade})`);
        scorchGrad.addColorStop(0.28, `rgba(254, 240, 138, ${0.72 * fade})`);
        scorchGrad.addColorStop(0.62, `rgba(56, 189, 248, ${0.42 * fade})`);
        scorchGrad.addColorStop(1, 'rgba(29, 78, 216, 0)');
        ctx.fillStyle = scorchGrad;
        ctx.beginPath();
        ctx.ellipse(tx, ty, scorchR, scorchR * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();

        // Expanding golden-blue electric impact shock ring on the ground
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * fade})`;
        ctx.lineWidth = 3.8 * fade + 1.0;
        ctx.beginPath();
        ctx.ellipse(tx, ty, 14 + easeOut * scorchR, (14 + easeOut * scorchR) * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(125, 211, 252, ${0.90 * fade})`;
        ctx.lineWidth = 2.2 * fade + 0.7;
        ctx.beginPath();
        ctx.ellipse(tx, ty, 10 + easeOut * scorchR * 1.24, (10 + easeOut * scorchR * 1.24) * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Colossal jagged sky-to-target lightning bolt (sapphire outer glow + imperial gold arc + incandescent white core!)
        const traceBolt = () => {
          ctx.beginPath();
          ctx.moveTo(mainPts[0].x, mainPts[0].y);
          for (let i = 1; i < mainPts.length; i++) ctx.lineTo(mainPts[i].x, mainPts[i].y);
        };

        traceBolt();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.52 * fade})`;
        ctx.lineWidth = 18 * fade + 3.5;
        ctx.stroke();

        traceBolt();
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.96 * fade})`;
        ctx.lineWidth = 7.2 * fade + 1.8;
        ctx.stroke();

        traceBolt();
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.98 * fade})`;
        ctx.lineWidth = 2.8 * fade + 0.9;
        ctx.stroke();

        // 2 jagged secondary fork branches peeling off mid-bolt
        for (const bIdx of [4, 7]) {
          const origin = mainPts[bIdx];
          const dir = bIdx === 4 ? -1 : 1;
          const midX = origin.x + dir * (24 + hash01(jitterSeed + bIdx * 9.1) * 18);
          const midY = origin.y + 34;
          const endX = midX + dir * (16 + hash01(jitterSeed + bIdx * 15.3) * 20);
          const endY = midY + 42;
          ctx.strokeStyle = `rgba(125, 211, 252, ${0.88 * fade})`;
          ctx.lineWidth = 3.2 * fade + 0.8;
          ctx.beginPath();
          ctx.moveTo(origin.x, origin.y);
          ctx.lineTo(midX, midY);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.92 * fade})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Blazing starburst flash right at ground scorch impact point
        this.drawFourPointStar(tx, ty - 6, 18 * fade + 4, `rgba(255, 255, 255, ${fade})`);
        this.drawFourPointStar(tx, ty - 6, 12 * fade + 3, `rgba(254, 240, 138, ${fade})`);
        ctx.restore();
      } else if ((fx.kind as string) === 'buyoutRain') {
        // VC Whale [4] Hostile Buyout: cascading green-gold dollar bills & expanding golden shock ring!
        const fade = Math.max(0, 1 - prog);
        const easeOut = 1 - Math.pow(1 - prog, 2.3);
        const maxR = fx.radius ?? 210;
        const curR = 20 + easeOut * maxR;

        ctx.save();
        ctx.translate(fx.x, fx.y);

        // Golden buyout wave glow wash
        const waveGrad = ctx.createRadialGradient(0, 0, curR * 0.52, 0, 0, curR);
        waveGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
        waveGrad.addColorStop(0.74, `rgba(34, 197, 94, ${0.22 * fade})`);
        waveGrad.addColorStop(0.94, `rgba(250, 204, 21, ${0.34 * fade})`);
        waveGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = waveGrad;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.fill();

        // Twin golden & emerald buyout shockwave rings
        ctx.strokeStyle = `rgba(254, 240, 138, ${0.96 * fade})`;
        ctx.lineWidth = 4.5 * fade + 1.0;
        ctx.beginPath();
        ctx.arc(0, 0, curR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(74, 222, 128, ${0.90 * fade})`;
        ctx.lineWidth = 2.4 * fade + 0.8;
        ctx.setLineDash([12, 8]);
        ctx.lineDashOffset = -prog * 64;
        ctx.beginPath();
        ctx.arc(0, 0, curR * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 18 cascading crisp green-gold dollar bills raining down across the buyout zone!
        for (let i = 0; i < 18; i++) {
          const seed = fx.x * 0.07 + fx.y * 0.11 + i * 29.3;
          const ang = (i / 18) * Math.PI * 2 + (hash01(seed + 1.1) - 0.5) * 0.35;
          const dist = (0.18 + hash01(seed + 2.3) * 0.82) * curR;
          const sway = Math.sin(prog * 9 + i * 1.7) * 14;
          const bx = Math.cos(ang) * dist + sway;
          const by = Math.sin(ang) * dist * 0.65 - (1 - prog) * (58 + (i % 4) * 20) + prog * 28;
          const rot = prog * (i % 2 === 0 ? 1 : -1) * 5.2 + i;
          const flutter = 0.45 + 0.55 * Math.abs(Math.cos(rot * 1.7));

          ctx.save();
          ctx.globalAlpha = Math.min(1, fade * 1.3);
          ctx.translate(bx, by);
          ctx.rotate(rot);
          ctx.scale(1, flutter);

          ctx.fillStyle = i % 3 === 0 ? '#fde047' : '#4ade80';
          ctx.strokeStyle = '#14532d';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.roundRect(-8.5, -4.6, 17, 9.2, 1.8);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 0.9;
          ctx.strokeRect(-6.4, -2.9, 12.8, 5.8);

          ctx.fillStyle = '#064e3b';
          ctx.font = '900 7.5px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('$', 0, 0.4);
          ctx.restore();
        }

        for (let s = 0; s < 8; s++) {
          const a = (s / 8) * Math.PI * 2 + prog * 1.2;
          this.drawFourPointStar(
            Math.cos(a) * curR,
            Math.sin(a) * curR,
            5.6 * fade + 1.4,
            s % 2 === 0 ? `rgba(254, 240, 138, ${fade})` : `rgba(134, 239, 172, ${fade})`
          );
        }
        ctx.restore();
      } else if ((fx.kind as string) === 'dealerDice') {
        // Day 9 Boss Dealer Loaded Dice: tumbling golden-red dice arc & crimson-gold impact sparks!
        const x1 = fx.x;
        const y1 = fx.y;
        const hasTarget = fx.toX !== undefined && fx.toY !== undefined;
        const x2 = fx.toX ?? fx.x;
        const y2 = fx.toY ?? fx.y;
        const flightT = Math.min(1, prog / 0.72);

        ctx.save();
        // Parabolic dotted gold-red toss arc preview
        if (hasTarget && prog < 0.8) {
          ctx.strokeStyle = `rgba(250, 204, 21, ${0.42 * (1 - prog / 0.8)})`;
          ctx.lineWidth = 1.8;
          ctx.setLineDash([5, 6]);
          ctx.beginPath();
          for (let s = 0; s <= 12; s++) {
            const u = s / 12;
            const px = x1 + (x2 - x1) * u;
            const py = y1 + (y2 - y1) * u - Math.sin(u * Math.PI) * 74;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Twin chunky tumbling golden-red casino dice arcing to target!
        if (prog < 0.88) {
          const diceAlpha = Math.min(1, (0.88 - prog) * 3.5);
          for (const dIdx of [-1, 1]) {
            const u = Math.max(0, Math.min(1, flightT - (dIdx > 0 ? 0.06 : 0)));
            const arcH = hasTarget ? 74 + dIdx * 10 : 54 + dIdx * 8;
            const dx = x1 + (x2 - x1) * u + dIdx * (hasTarget ? 11 * (1 - u * 0.3) : 14 * u);
            const dy = y1 + (y2 - y1) * u - Math.sin(u * Math.PI) * arcH + (hasTarget ? 0 : -14 * (1 - u));
            const rot = prog * (dIdx > 0 ? 11 : -13) + dIdx;

            ctx.save();
            ctx.globalAlpha = diceAlpha;
            ctx.translate(dx, dy);
            ctx.rotate(rot);

            // Die body (glossy ruby red with brushed gold chamfer)
            ctx.fillStyle = dIdx > 0 ? '#dc2626' : '#991b1b';
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(-8, -8, 16, 16, 3.2);
            ctx.fill();
            ctx.stroke();

            // Crisp ivory-gold dice pips
            ctx.fillStyle = '#fffbeb';
            const pips: ReadonlyArray<[number, number]> =
              dIdx > 0
                ? [
                    [-3.6, -3.6],
                    [3.6, -3.6],
                    [0, 0],
                    [-3.6, 3.6],
                    [3.6, 3.6],
                  ]
                : [
                    [-3.6, -3.6],
                    [3.6, -3.6],
                    [-3.6, 0],
                    [3.6, 0],
                    [-3.6, 3.6],
                    [3.6, 3.6],
                  ];
            for (const [px, py] of pips) {
              ctx.beginPath();
              ctx.arc(px, py, 1.35, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }

        // Impact crimson-gold burst ring & dice sparks at destination (x2, y2)
        if (prog >= 0.45) {
          const impU = Math.min(1, (prog - 0.45) / 0.55);
          const impFade = Math.max(0, 1 - impU);
          const impR = 12 + (1 - Math.pow(1 - impU, 2.2)) * (fx.radius ?? 56);

          ctx.translate(x2, y2);
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.95 * impFade})`;
          ctx.lineWidth = 3.6 * impFade + 0.8;
          ctx.beginPath();
          ctx.ellipse(0, 4, impR, impR * 0.52, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(254, 240, 138, ${0.90 * impFade})`;
          ctx.lineWidth = 2.0 * impFade + 0.6;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          ctx.ellipse(0, 4, impR * 0.78, impR * 0.4, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          for (let s = 0; s < 8; s++) {
            const a = (s / 8) * Math.PI * 2 + impU * 1.4;
            const sd = 10 + impU * impR * 0.95;
            this.drawFourPointStar(
              Math.cos(a) * sd,
              Math.sin(a) * sd * 0.65 - impU * 14,
              5.0 * impFade + 1.2,
              s % 2 === 0 ? `rgba(254, 240, 138, ${impFade})` : `rgba(248, 113, 113, ${impFade})`
            );
          }
        }
        ctx.restore();
      }
    }
  }

  private drawLaserTracers(): void {
    const ctx = this.ctx;
    for (const tr of this.laserTracers) {
      const a = Math.max(0, tr.life / tr.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.lineCap = 'round';

      ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
      ctx.lineWidth = (tr.crit ? 8 : 5) * a;
      ctx.beginPath();
      ctx.moveTo(tr.x1, tr.y1);
      ctx.lineTo(tr.x2, tr.y2);
      ctx.stroke();

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = (tr.crit ? 3.5 : 2.2) * a;
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = (tr.crit ? 1.6 : 1) * a;
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawLightning(engine: GameEngine): void {
    const ctx = this.ctx;
    for (const arc of engine.lightningArcs) {
      const a = arc.life / arc.maxLife;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Build jagged polyline once so outer glow, mid arc, and white core match cleanly
      const poly: Vec2[] = [];
      arc.points.forEach((pt, idx) => {
        if (idx === 0) {
          poly.push(pt);
        } else {
          const prev = arc.points[idx - 1];
          const mx1 = prev.x + (pt.x - prev.x) * 0.35 + (Math.random() - 0.5) * 16;
          const my1 = prev.y + (pt.y - prev.y) * 0.35 + (Math.random() - 0.5) * 16;
          const mx2 = prev.x + (pt.x - prev.x) * 0.7 + (Math.random() - 0.5) * 16;
          const my2 = prev.y + (pt.y - prev.y) * 0.7 + (Math.random() - 0.5) * 16;
          poly.push({ x: mx1, y: my1 }, { x: mx2, y: my2 }, pt);
        }
      });

      const tracePoly = () => {
        ctx.beginPath();
        poly.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      };

      ctx.strokeStyle = 'rgba(192, 132, 252, 0.38)';
      ctx.lineWidth = 10;
      tracePoly();

      ctx.strokeStyle = arc.color;
      ctx.lineWidth = 4.6;
      tracePoly();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.9;
      tracePoly();

      // Electric node flash bursts at each jump target
      for (let i = 1; i < arc.points.length; i++) {
        const node = arc.points[i];
        this.drawFourPointStar(node.x, node.y, 11 * a, '#f5d0fe');
      }
      ctx.restore();
    }
  }

  private drawFallingDeletes(engine: GameEngine): void {
    const ctx = this.ctx;
    const isFurnace = getRoadTheme(engine.getStage()) === 'furnace';
    for (const d of engine.fallingDeletes) {
      ctx.save();
      if (!d.impacted) {
        const frac = Math.min(1, d.elapsed / d.impactTime);
        if (isFurnace) {
          // Extra electric crimson bloom halo on Stage 3 obsidian stone
          const cGlow = ctx.createRadialGradient(d.x, d.y, 10, d.x, d.y, d.radius * 1.25);
          cGlow.addColorStop(0, `rgba(248, 113, 113, ${0.22 + frac * 0.26})`);
          cGlow.addColorStop(0.6, `rgba(220, 38, 38, ${0.12 + frac * 0.16})`);
          cGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
          ctx.fillStyle = cGlow;
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, d.radius * 1.25, d.radius * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        // Pulsing crimson landing target zone + converging crosshair ring
        ctx.fillStyle = `rgba(239, 68, 68, ${0.14 + frac * 0.32})`;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.radius * frac, d.radius * 0.55 * frac, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Outer warning perimeter
        ctx.strokeStyle = `rgba(254, 202, 202, ${0.4 + frac * 0.5})`;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.radius, d.radius * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Growing drop shadow directly under plummeting keycap
        ctx.fillStyle = `rgba(15, 23, 42, ${0.2 + frac * 0.45})`;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 4, 26 + frac * 34, 12 + frac * 16, 0, 0, Math.PI * 2);
        ctx.fill();

        // Falling giant crimson DELETE keyboard keycap with dramatic speed lines!
        const dropY = d.y - (1 - frac * frac) * 440;
        ctx.strokeStyle = `rgba(254, 202, 202, ${0.35 + frac * 0.45})`;
        ctx.lineWidth = 2.5;
        for (const sx of [-42, -16, 18, 42]) {
          ctx.beginPath();
          ctx.moveTo(d.x + sx, dropY - 26);
          ctx.lineTo(d.x + sx, dropY - 90 - frac * 55);
          ctx.stroke();
        }
        this.drawDeleteKeycap(d.x, dropY, 1, 1);
      } else {
        const post = d.elapsed - d.impactTime;
        const fade = Math.max(0, 1 - post / (d.fadeTime - d.impactTime));

        // Dramatic radial crimson impact crack lines underneath the slammed keycap!
        ctx.save();
        ctx.translate(d.x, d.y + 4);
        ctx.globalAlpha = Math.min(1, fade * 1.4);
        this.drawGroundCrackLines(Math.round(d.x + d.y), d.radius * 0.98, 0.56, Math.max(0.2, fade));
        ctx.restore();

        // Multi-ring expanding crimson shockwave during first 0.52s of impact!
        if (post < 0.52) {
          const sf = post / 0.52;
          const inv = 1 - sf;
          ctx.save();
          // Blazing crimson-white flash core
          if (sf < 0.28) {
            const flashA = (1 - sf / 0.28) * 0.55;
            const fg = ctx.createRadialGradient(d.x, d.y, 10, d.x, d.y, d.radius * 1.15);
            fg.addColorStop(0, `rgba(255, 255, 255, ${flashA})`);
            fg.addColorStop(0.45, `rgba(239, 68, 68, ${flashA * 0.9})`);
            fg.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.ellipse(d.x, d.y, d.radius * 1.15, d.radius * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          // Primary outer crimson shockwave ring
          ctx.strokeStyle = `rgba(239, 68, 68, ${inv * 0.95})`;
          ctx.lineWidth = 6 * inv + 1.5;
          ctx.beginPath();
          ctx.ellipse(
            d.x,
            d.y + 4,
            d.radius * (0.35 + sf * 0.9),
            d.radius * 0.56 * (0.35 + sf * 0.9),
            0,
            0,
            Math.PI * 2
          );
          ctx.stroke();

          // Secondary inner white-hot shockwave ring
          ctx.strokeStyle = `rgba(254, 226, 226, ${inv * 0.85})`;
          ctx.lineWidth = 2.8 * inv;
          ctx.beginPath();
          ctx.ellipse(
            d.x,
            d.y + 4,
            d.radius * (0.2 + sf * 0.72),
            d.radius * 0.56 * (0.2 + sf * 0.72),
            0,
            0,
            Math.PI * 2
          );
          ctx.stroke();
          ctx.restore();
        }

        // Brief impact bounce squash on the giant DELETE keycap
        const bounce = post < 0.16 ? 1 + Math.sin((post / 0.16) * Math.PI) * 0.14 : 1;
        this.drawDeleteKeycap(d.x, d.y - 16, fade, bounce);
      }
      ctx.restore();
    }
  }

  private drawDeleteKeycap(x: number, y: number, alpha: number, squashX: number): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(squashX, 1 / Math.sqrt(squashX));

    // 3D sculpted keycap base skirt
    ctx.fillStyle = '#7f1d1d';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-54, -26, 108, 60, 12);
    ctx.fill();
    ctx.stroke();

    // Sculpted crimson top cap face
    const capGrad = ctx.createLinearGradient(0, -32, 0, 14);
    capGrad.addColorStop(0, '#ef4444');
    capGrad.addColorStop(1, '#b91c1c');
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.roundRect(-47, -33, 94, 47, 9);
    ctx.fill();
    ctx.stroke();

    // Glossy top specular edge
    ctx.strokeStyle = 'rgba(254, 202, 202, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-38, -29);
    ctx.lineTo(38, -29);
    ctx.stroke();

    // Bold DELETE legend + 4:00 AM satirical corner sub-legend
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 17px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DELETE', 0, -12);

    ctx.fillStyle = '#fecaca';
    ctx.font = 'bold 8.5px monospace';
    ctx.fillText('04:00 AM', 0, 5);
    ctx.restore();
  }

  private drawParticles(engine: GameEngine): void {
    if (engine.particles.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    for (const p of engine.particles) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = a;
      if (p.ring) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3.5 * a + 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.2 - a * 0.6), 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, p.size * a), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawRendererSparks(): void {
    if (this.sparks.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.lineCap = 'round';
    for (const s of this.sparks) {
      const a = Math.max(0, s.life / s.maxLife);
      if (s.kind === 'spark') {
        const ang = Math.atan2(s.vy, s.vx);
        const len = s.size * (1.4 + a * 1.2);
        ctx.globalAlpha = a;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.2 * a + 0.6;
        ctx.beginPath();
        ctx.moveTo(s.x - Math.cos(ang) * len, s.y - Math.sin(ang) * len);
        ctx.lineTo(s.x + Math.cos(ang) * len * 0.5, s.y + Math.sin(ang) * len * 0.5);
        ctx.stroke();
      } else if (s.kind === 'star') {
        ctx.globalAlpha = a;
        this.drawFourPointStar(s.x, s.y, s.size * (0.6 + a * 0.8), s.color);
      } else {
        ctx.globalAlpha = a * 0.45;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1.35 - a * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawFloatingTexts(engine: GameEngine): void {
    const ctx = this.ctx;
    for (const f of engine.floatingTexts) {
      const age = f.maxLife - f.life;
      const pop = age < 0.14 ? 0.72 + Math.sin((age / 0.14) * Math.PI * 0.65) * 0.42 : 1;
      const a = Math.min(1, f.life / (f.maxLife * 0.4));
      const sz = Math.round(14 * (f.scale ?? 1));
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = `800 ${sz}px system-ui, -apple-system, sans-serif`;
      const halfW = Math.min((LOGICAL_W - 20) / 2, (ctx.measureText(f.text).width * pop) / 2 + 4);
      const halfH = (sz * pop) / 2 + 3;
      const clampedX = Math.max(10 + halfW, Math.min(LOGICAL_W - 10 - halfW, f.x));
      const clampedY = Math.max(58 + halfH, Math.min(LOGICAL_H - 12 - halfH, f.y));

      ctx.translate(clampedX, clampedY);
      ctx.scale(pop, pop);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      ctx.strokeText(f.text, 0, 0);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);
      ctx.restore();
    }
  }

  private drawTopWorldOverlays(engine: GameEngine): void {
    const ctx = this.ctx;
    const placedBoxes: OverlayBox[] = [];

    // Reserve Boss HP banner region so speech bubbles never collide with top Boss bar
    const hasBoss = engine.enemies.some((e) => e.isBoss);
    if (hasBoss) {
      const bannerW = 540;
      const bannerH = 48;
      const left = LOGICAL_W / 2 - bannerW / 2;
      placedBoxes.push({
        x1: left - 6,
        y1: this.bossBannerY - 4,
        x2: left + bannerW + 6,
        y2: this.bossBannerY + bannerH + 6,
      });
    }

    // Reserve active Wave Intro Ribbon region so speech bubbles stay cleanly separated
    const activeWaveBanner = getWaveBanner(engine);
    if (activeWaveBanner) {
      const wbY = hasBoss ? Math.min(224, this.bossBannerY + 58) : Math.min(224, Math.max(this.bossBannerY + 10, 96));
      placedBoxes.push({
        x1: LOGICAL_W / 2 - 220,
        y1: wbY - 6,
        x2: LOGICAL_W / 2 + 220,
        y2: wbY + 62,
      });
    }

    // Reserve upper-right Live Hype Combo Streak Pill region when active so bubbles never overlap it
    const activeCombo = getEngineCombo(engine);
    if (!engine.gameOver && activeCombo.count >= 3 && activeCombo.timer > 0) {
      placedBoxes.push({
        x1: LOGICAL_W - 226,
        y1: 64,
        x2: LOGICAL_W - 10,
        y2: 128,
      });
    }

    // 1. Always-readable Fake Delete Rug countdown/GB pills (drawn AFTER towers & units!)
    for (const rug of engine.fakeRugs) {
      const frac = Math.min(1, rug.elapsed / rug.duration);
      const gb = (2.4 + frac * 39.2).toFixed(1);
      const remain = Math.max(0, rug.duration - rug.elapsed).toFixed(0);
      const quakeAmp = frac > 0.8 ? 6.5 : frac > 0.55 ? 2.2 : 0;
      const shakeX = quakeAmp > 0 ? Math.sin(engine.time * 48 + rug.id) * quakeAmp : 0;
      const shakeY = quakeAmp > 0 ? Math.cos(engine.time * 42 + rug.id) * (quakeAmp * 0.45) : 0;
      const domeY = -frac * 25;

      const label = `${gb}GB · ${remain}s`;
      const pillW = 104;
      const pillH = 27;
      const anchorX = rug.x + shakeX;
      const desiredTop = rug.y + shakeY + domeY - 38;
      const boxLeft = Math.max(10, Math.min(LOGICAL_W - 10 - pillW, anchorX - pillW / 2));
      const boxTop = Math.max(58, Math.min(LOGICAL_H - 12 - pillH, desiredTop));
      const boxCenterX = boxLeft + pillW / 2;
      const urgent = frac > 0.78;
      const pulseBorder = urgent && Math.sin(engine.time * 16) > 0;

      ctx.save();
      // Drop shadow for crisp separation above Lv.3 tower badges (e.g. p5 4.0x)
      ctx.fillStyle = 'rgba(2, 6, 23, 0.58)';
      ctx.beginPath();
      ctx.roundRect(boxLeft + 1.5, boxTop + 2.5, pillW, pillH, 8);
      ctx.fill();

      // Main dark-slate pressure pill
      ctx.fillStyle = urgent ? '#2b090f' : '#0f172a';
      ctx.strokeStyle = urgent ? (pulseBorder ? '#fef08a' : '#f87171') : '#facc15';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.roundRect(boxLeft, boxTop, pillW, pillH, 8);
      ctx.fill();
      ctx.stroke();

      // Tiny downward pointer tick anchoring pill visually to the rug dome
      const tipX = Math.max(boxLeft + 12, Math.min(boxLeft + pillW - 12, anchorX));
      ctx.fillStyle = urgent ? '#2b090f' : '#0f172a';
      ctx.beginPath();
      ctx.moveTo(tipX - 4, boxTop + pillH - 1);
      ctx.lineTo(tipX, boxTop + pillH + 5);
      ctx.lineTo(tipX + 4, boxTop + pillH - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(tipX - 4.5, boxTop + pillH - 3, 9, 3);

      // Mini pressure progress strip inside pill
      ctx.fillStyle = 'rgba(51, 65, 85, 0.92)';
      ctx.beginPath();
      ctx.roundRect(boxLeft + 8, boxTop + 20, pillW - 16, 3.5, 2);
      ctx.fill();
      ctx.fillStyle = urgent ? '#ef4444' : frac > 0.5 ? '#f97316' : '#facc15';
      ctx.beginPath();
      ctx.roundRect(boxLeft + 8, boxTop + 20, Math.max(2, (pillW - 16) * frac), 3.5, 2);
      ctx.fill();

      ctx.fillStyle = urgent ? '#fecaca' : '#fef08a';
      ctx.font = 'bold 11.5px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, boxCenterX, boxTop + 11);
      ctx.restore();

      placedBoxes.push({
        x1: boxLeft,
        y1: boxTop,
        x2: boxLeft + pillW,
        y2: boxTop + pillH + 5,
      });
    }

    // 2. Always-readable, ZERO-clipping Speech Bubbles (Hero -> VIPs -> Boss -> Enemies)
    const h = engine.hero;
    if (h.alive && h.bubbleText) {
      const heroId = getHeroId(h);
      const hBg =
        h.stance === 'vip'
          ? '#fef9c3'
          : heroId === 'pr_queen'
            ? '#ecfeff'
            : heroId === 'intern'
              ? '#fef3c7'
              : heroId === 'ai_bot'
                ? '#e0f2fe'
                : heroId === 'vc_whale'
                  ? '#fef9c3'
                  : '#fee2e2';
      const hBorder =
        h.stance === 'vip'
          ? '#a16207'
          : heroId === 'pr_queen'
            ? '#0e7490'
            : heroId === 'intern'
              ? '#b45309'
              : heroId === 'ai_bot'
                ? '#0284c7'
                : heroId === 'vc_whale'
                  ? '#047857'
                  : '#0f172a';
      this.drawSpeechBubble(h.x, h.y - (heroId === 'ai_bot' ? 92 : 86), h.bubbleText, hBg, placedBoxes, hBorder);
    }

    for (const v of engine.vips) {
      if (!v.bubbleText) continue;
      this.drawSpeechBubble(v.x, v.y - 80, v.bubbleText, '#fef3c7', placedBoxes, '#854d0e');
    }

    // Draw Boss bubbles first so they never yield space to lesser minions
    for (const e of engine.enemies) {
      if (!e.isBoss || !e.bubbleText) continue;
      const isOrbital = (e.kind as string) === 'orbital';
      const isAlgo = (e.kind as string) === 'algo';
      const isDealer = isEnemyDealer(e);
      const isTitan = isEnemyTitan(e);
      const barY = isTitan
        ? -116
        : isAlgo
          ? -112
          : isOrbital || isDealer
            ? -108
            : e.kind === 'judge' || (e.kind as string) === 'shark'
              ? -102
              : -98;
      const bubbleOffset = e.enraged || e.stunTimer > 0 || getEnemyConfusedTimer(e) > 0 ? 28 : 18;
      const bBg =
        e.kind === 'blogger'
          ? '#ffedd5'
          : e.kind === 'sniffer'
            ? '#cffafe'
            : e.kind === 'streamer'
              ? '#fce7f3'
              : e.kind === 'judge' || isDealer
                ? '#fef3c7'
                : (e.kind as string) === 'shark'
                  ? '#fee2e2'
                  : isOrbital || isTitan
                    ? '#e0f2fe'
                    : isAlgo
                      ? '#fae8ff'
                      : '#dbeafe';
      const bBorder =
        e.kind === 'blogger'
          ? '#9a3412'
          : e.kind === 'sniffer'
            ? '#155e75'
            : e.kind === 'streamer'
              ? '#be185d'
              : e.kind === 'judge'
                ? '#92400e'
                : (e.kind as string) === 'shark' || isDealer
                  ? '#991b1b'
                  : isOrbital || isTitan
                    ? '#1d4ed8'
                    : isAlgo
                      ? '#a21caf'
                      : '#1e3a8a';
      this.drawSpeechBubble(e.x, e.y + barY - bubbleOffset, e.bubbleText, bBg, placedBoxes, bBorder);
    }
    for (const e of engine.enemies) {
      if (e.isBoss || !e.bubbleText) continue;
      const barY = isEnemyTanker(e) ? -76 : -58 - (isEnemyFlying(e) ? 26 : 0);
      const bubbleOffset = e.enraged || e.stunTimer > 0 || getEnemyEliteAffix(e) !== null ? 28 : 16;
      this.drawSpeechBubble(e.x, e.y + barY - bubbleOffset, e.bubbleText, '#ffffff', placedBoxes, '#0f172a');
    }
  }

  private drawBossHealthBanner(engine: GameEngine): void {
    const bosses = engine.enemies.filter((e) => e.isBoss);
    if (bosses.length === 0) return;

    // Pick the boss furthest along the lane (most urgent threat)
    let boss = bosses[0];
    for (let i = 1; i < bosses.length; i++) {
      if (bosses[i].dist > boss.dist) boss = bosses[i];
    }

    const ctx = this.ctx;
    const t = engine.time;
    const maxHp = Math.max(1, boss.maxHp);
    const hp = Math.max(0, boss.hp);
    const hpRatio = Math.max(0, Math.min(1, hp / maxHp));
    const trailRatio = Math.max(hpRatio, this.bossHpTrails.get(boss.id) ?? hpRatio);
    const phase2 = hpRatio <= 0.5;

    const shortKey = `boss.${boss.kind}.short`;
    const shortName = translate(engine.lang, shortKey);
    const fullKey = `enemy.${boss.kind}.name`;
    const fullName = translate(engine.lang, fullKey);
    const altKey = `enemy.${boss.kind}`;
    const altName = translate(engine.lang, altKey);
    const baseName =
      shortName !== shortKey
        ? shortName
        : fullName !== fullKey
          ? fullName
          : altName !== altKey
            ? altName
            : boss.kind.toUpperCase();
    const bossTitle = bosses.length > 1 ? `${baseName} ×${bosses.length}` : baseName;
    const hpText = `${Math.ceil(hp).toLocaleString()} / ${Math.ceil(maxHp).toLocaleString()} ${translate(engine.lang, 'stat.hp')}`;
    const tagText = phase2 ? translate(engine.lang, 'canvas.phase2') : '';
    const titleFont = '900 12.5px system-ui, -apple-system, sans-serif';
    const hpFont = 'bold 11.5px monospace';
    const tagFont = '900 9.5px system-ui, -apple-system, sans-serif';
    const tagIconSize = 9.5;
    const tagGap = 3;

    ctx.save();
    ctx.font = titleFont;
    const rawTitleW = ctx.measureText(bossTitle).width;
    ctx.font = hpFont;
    const hpW = ctx.measureText(hpText).width;
    let tagW = 0;
    if (phase2) {
      ctx.font = tagFont;
      tagW = Math.min(130, Math.ceil(ctx.measureText(tagText).width + tagIconSize + tagGap) + 12);
    }
    const headerNeededW = rawTitleW + (phase2 ? 7 + tagW : 0) + 16 + hpW;
    const bannerW = Math.max(396, Math.min(560, Math.ceil(headerNeededW) + 66));
    const bannerH = 48;
    const left = Math.round(LOGICAL_W / 2 - bannerW / 2);
    const top = Math.round(this.bossBannerY);

    const isBloggerBoss = boss.kind === 'blogger';
    const isSnifferBoss = boss.kind === 'sniffer';
    const isStreamerBoss = boss.kind === 'streamer';
    const isJudgeBoss = boss.kind === 'judge';
    const isSharkBoss = (boss.kind as string) === 'shark';
    const isOrbitalBoss = (boss.kind as string) === 'orbital';
    const isAlgoBoss = (boss.kind as string) === 'algo';
    const isDealerBoss = isEnemyDealer(boss);
    const isTitanBoss = isEnemyTitan(boss);
    const isJudgeShielded =
      (isJudgeBoss || isSharkBoss || isOrbitalBoss || isAlgoBoss || isDealerBoss || isTitanBoss) &&
      (boss.bossShieldTimer ?? 0) > 0;

    // Soft ambient glow behind banner (themed per Boss!)
    const glow = ctx.createRadialGradient(
      LOGICAL_W / 2,
      top + bannerH / 2,
      30,
      LOGICAL_W / 2,
      top + bannerH / 2,
      bannerW * 0.58
    );
    glow.addColorStop(
      0,
      isJudgeShielded
        ? isSharkBoss
          ? 'rgba(239, 68, 68, 0.50)'
          : isOrbitalBoss || isTitanBoss
            ? 'rgba(56, 189, 248, 0.56)'
            : isAlgoBoss
              ? 'rgba(232, 121, 249, 0.58)'
              : isDealerBoss
                ? 'rgba(250, 204, 21, 0.56)'
                : 'rgba(250, 204, 21, 0.45)'
        : phase2
          ? 'rgba(239, 68, 68, 0.34)'
          : isBloggerBoss
            ? 'rgba(249, 115, 22, 0.36)'
            : isSnifferBoss
              ? 'rgba(6, 182, 212, 0.36)'
              : isStreamerBoss
                ? 'rgba(236, 72, 153, 0.40)'
                : isJudgeBoss
                  ? 'rgba(234, 179, 8, 0.38)'
                  : isSharkBoss
                    ? 'rgba(220, 38, 38, 0.44)'
                    : isOrbitalBoss
                      ? 'rgba(37, 99, 235, 0.46)'
                      : isAlgoBoss
                        ? 'rgba(217, 70, 239, 0.50)'
                        : isDealerBoss
                          ? 'rgba(245, 158, 11, 0.48)'
                          : isTitanBoss
                            ? 'rgba(56, 189, 248, 0.52)'
                            : 'rgba(220, 38, 38, 0.34)'
    );
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(left - 24, top - 10, bannerW + 48, bannerH + 20);

    // Outer drop shadow
    ctx.fillStyle = 'rgba(2, 6, 23, 0.65)';
    ctx.beginPath();
    ctx.roundRect(left + 2, top + 4, bannerW, bannerH, 12);
    ctx.fill();

    // Boss metallic plaque body
    const bgGrad = ctx.createLinearGradient(left, top, left, top + bannerH);
    if (isBloggerBoss) {
      bgGrad.addColorStop(0, phase2 ? '#450a0a' : '#7c2d12');
      bgGrad.addColorStop(0.55, '#431407');
      bgGrad.addColorStop(1, '#1c0a04');
    } else if (isSnifferBoss) {
      bgGrad.addColorStop(0, phase2 ? '#164e63' : '#155e75');
      bgGrad.addColorStop(0.55, '#083344');
      bgGrad.addColorStop(1, '#04141d');
    } else if (isStreamerBoss) {
      bgGrad.addColorStop(0, phase2 ? '#831843' : '#9d174d');
      bgGrad.addColorStop(0.55, '#500724');
      bgGrad.addColorStop(1, '#1f0411');
    } else if (isJudgeBoss) {
      bgGrad.addColorStop(0, phase2 ? '#451a03' : '#1e1b4b');
      bgGrad.addColorStop(0.55, '#1e1b38');
      bgGrad.addColorStop(1, '#0c0a1d');
    } else if (isSharkBoss) {
      // Wall-Street charcoal-pinstripe & crimson stock-crash executive plaque
      bgGrad.addColorStop(0, phase2 ? '#5f0b12' : '#27272a');
      bgGrad.addColorStop(0.52, '#3b0a12');
      bgGrad.addColorStop(1, '#110608');
    } else if (isOrbitalBoss) {
      // Majestic Cosmic Space-Agency sapphire-indigo orbital command plaque
      bgGrad.addColorStop(0, phase2 ? '#1e1b4b' : '#0f285e');
      bgGrad.addColorStop(0.52, '#0c1d44');
      bgGrad.addColorStop(1, '#050b1c');
    } else if (isAlgoBoss) {
      // Ultimate Cyber-Matrix Overlord iridescent obsidian-violet command plaque
      bgGrad.addColorStop(0, phase2 ? '#4a044e' : '#2e1065');
      bgGrad.addColorStop(0.52, '#18082e');
      bgGrad.addColorStop(1, '#070312');
    } else if (isDealerBoss) {
      // Vegas High-Roller crimson-velvet & deep-obsidian casino plaque!
      bgGrad.addColorStop(0, phase2 ? '#7f1d1d' : '#6b0f1a');
      bgGrad.addColorStop(0.52, '#3b0712');
      bgGrad.addColorStop(1, '#120408');
    } else if (isTitanBoss) {
      // Celestial Mythic Tech-Olympus royal sapphire & imperial gold temple plaque!
      bgGrad.addColorStop(0, phase2 ? '#1e3a8a' : '#16357a');
      bgGrad.addColorStop(0.52, '#0c1f4a');
      bgGrad.addColorStop(1, '#050c24');
    } else {
      bgGrad.addColorStop(0, phase2 ? '#450a0a' : '#7f1d1d');
      bgGrad.addColorStop(0.55, '#3b0712');
      bgGrad.addColorStop(1, '#160509');
    }
    ctx.fillStyle = bgGrad;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.roundRect(left, top, bannerW, bannerH, 12);
    ctx.fill();
    ctx.stroke();

    // Subtle thematic plaque interior watermarks
    if (isSharkBoss) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left + 2, top + 2, bannerW - 4, bannerH - 4, 10);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (let px = left + 10; px < left + bannerW; px += 12) {
        ctx.beginPath();
        ctx.moveTo(px, top);
        ctx.lineTo(px, top + bannerH);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.24)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const chartSteps = 18;
      for (let s = 0; s <= chartSteps; s++) {
        const u = s / chartSteps;
        const cx = left + 46 + u * (bannerW - 56);
        const cy =
          top +
          10 +
          u * 14 +
          Math.sin(s * 2.1 + t * 5.2) * 3.2 +
          (s % 2 === 0 ? -2.2 : 2.2);
        if (s === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
      ctx.restore();
    } else if (isOrbitalBoss) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left + 2, top + 2, bannerW - 4, bannerH - 4, 10);
      ctx.clip();
      // Subtle deep-space telemetry starfield & golden orbital trajectory curve
      for (let st = 0; st < 14; st++) {
        const sx = left + 48 + hash01(st * 29.1 + 3.4) * (bannerW - 60);
        const sy = top + 5 + hash01(st * 19.7 + 7.2) * (bannerH - 10);
        const tw = 0.35 + 0.65 * Math.sin(t * 4.2 + st * 1.7);
        ctx.fillStyle = st % 3 === 0 ? `rgba(254, 240, 138, ${0.42 * tw})` : `rgba(186, 230, 253, ${0.46 * tw})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(left + bannerW * 0.56, top + bannerH * 0.85, bannerW * 0.44, 24, -0.06, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (isAlgoBoss) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left + 2, top + 2, bannerW - 4, bannerH - 4, 10);
      ctx.clip();
      // Cyber-Matrix subtle vertical data grid & drifting neon cyan/magenta matrix bits
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.10)';
      ctx.lineWidth = 1;
      for (let gx = left + 48; gx < left + bannerW - 8; gx += 20) {
        ctx.beginPath();
        ctx.moveTo(gx, top);
        ctx.lineTo(gx, top + bannerH);
        ctx.stroke();
      }
      for (let m = 0; m < 10; m++) {
        const mx = left + 52 + ((hash01(m * 31.3 + 2.7) * (bannerW - 64) + t * 22) % (bannerW - 64));
        const my = top + 6 + hash01(m * 17.9 + 5.1) * (bannerH - 12);
        ctx.fillStyle = m % 2 === 0 ? 'rgba(103, 232, 249, 0.30)' : 'rgba(240, 171, 252, 0.30)';
        ctx.fillRect(mx, my, 8, 1.8);
      }
      ctx.restore();
    } else if (isDealerBoss) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left + 2, top + 2, bannerW - 4, bannerH - 4, 10);
      ctx.clip();
      // Subtle Vegas diamond filigree & chasing golden marquee rim dots
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.14)';
      ctx.lineWidth = 1;
      for (let dx = left + 52; dx < left + bannerW - 10; dx += 26) {
        const dy = top + bannerH * 0.5;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 14);
        ctx.lineTo(dx + 11, dy);
        ctx.lineTo(dx, dy + 14);
        ctx.lineTo(dx - 11, dy);
        ctx.closePath();
        ctx.stroke();
      }
      for (let b = 0; b < 14; b++) {
        const bx = left + 52 + b * ((bannerW - 64) / 13);
        const lit = Math.sin(t * 7.5 - b * 0.85) > 0;
        ctx.fillStyle = lit ? 'rgba(254, 249, 195, 0.72)' : 'rgba(202, 138, 4, 0.25)';
        ctx.beginPath();
        ctx.arc(bx, top + 4.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (isTitanBoss) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left + 2, top + 2, bannerW - 4, bannerH - 4, 10);
      ctx.clip();
      // Subtle Celestial Olympus golden Greek-key trim + twinkling divine storm glints
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.24)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([7, 4, 2.5, 4]);
      ctx.beginPath();
      ctx.moveTo(left + 46, top + 4.5);
      ctx.lineTo(left + bannerW - 10, top + 4.5);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let st = 0; st < 10; st++) {
        const sx = left + 52 + hash01(st * 37.1 + 4.2) * (bannerW - 64);
        const sy = top + 7 + hash01(st * 21.3 + 1.9) * (bannerH - 14);
        const tw = 0.35 + 0.65 * Math.sin(t * 5.2 + st * 1.9);
        this.drawFourPointStar(
          sx,
          sy,
          2.6 * tw + 0.8,
          st % 2 === 0 ? `rgba(254, 240, 138, ${0.46 * tw})` : `rgba(125, 211, 252, ${0.48 * tw})`
        );
      }
      ctx.restore();
    }

    // Gleaming metallic outer border
    const goldGrad = ctx.createLinearGradient(left, top, left + bannerW, top + bannerH);
    if (isSnifferBoss) {
      goldGrad.addColorStop(0, '#a5f3fc');
      goldGrad.addColorStop(0.35, '#06b6d4');
      goldGrad.addColorStop(0.65, '#cffafe');
      goldGrad.addColorStop(1, '#0e7490');
    } else if (isStreamerBoss) {
      goldGrad.addColorStop(0, '#fbcfe8');
      goldGrad.addColorStop(0.35, '#ec4899');
      goldGrad.addColorStop(0.65, '#fde047');
      goldGrad.addColorStop(1, '#be185d');
    } else if (isSharkBoss) {
      goldGrad.addColorStop(0, '#fef08a');
      goldGrad.addColorStop(0.32, '#ef4444');
      goldGrad.addColorStop(0.65, '#fde047');
      goldGrad.addColorStop(1, '#b91c1c');
    } else if (isOrbitalBoss) {
      goldGrad.addColorStop(0, '#e0f2fe');
      goldGrad.addColorStop(0.32, '#38bdf8');
      goldGrad.addColorStop(0.66, '#fde047');
      goldGrad.addColorStop(1, '#1d4ed8');
    } else if (isAlgoBoss) {
      goldGrad.addColorStop(0, '#67e8f9');
      goldGrad.addColorStop(0.32, '#e879f9');
      goldGrad.addColorStop(0.68, '#fde047');
      goldGrad.addColorStop(1, '#a21caf');
    } else if (isDealerBoss) {
      goldGrad.addColorStop(0, '#fef9c3');
      goldGrad.addColorStop(0.32, '#facc15');
      goldGrad.addColorStop(0.65, '#ef4444');
      goldGrad.addColorStop(1, '#eab308');
    } else if (isTitanBoss) {
      goldGrad.addColorStop(0, '#ffffff');
      goldGrad.addColorStop(0.28, '#fde047');
      goldGrad.addColorStop(0.62, '#38bdf8');
      goldGrad.addColorStop(1, '#facc15');
    } else {
      goldGrad.addColorStop(0, '#fef08a');
      goldGrad.addColorStop(0.35, '#eab308');
      goldGrad.addColorStop(0.65, '#fef9c3');
      goldGrad.addColorStop(1, '#ca8a04');
    }
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = isJudgeShielded ? 3.1 : 2.2;
    ctx.beginPath();
    ctx.roundRect(left + 0.8, top + 0.8, bannerW - 1.6, bannerH - 1.6, 11.5);
    ctx.stroke();

    // Left Boss Medallion (Blogger, Sniffer, GDPR, Streamer, Judge, Shark, Orbital, Algo, Dealer, Titan)
    const medX = left + 25;
    const medY = top + bannerH / 2;
    const medGrad = ctx.createRadialGradient(medX - 4, medY - 4, 2, medX, medY, 17);
    if (isBloggerBoss) {
      medGrad.addColorStop(0, '#f97316');
      medGrad.addColorStop(1, '#9a3412');
    } else if (isSnifferBoss) {
      medGrad.addColorStop(0, '#06b6d4');
      medGrad.addColorStop(1, '#164e63');
    } else if (isStreamerBoss) {
      medGrad.addColorStop(0, '#ec4899');
      medGrad.addColorStop(1, '#831843');
    } else if (isJudgeBoss) {
      medGrad.addColorStop(0, '#eab308');
      medGrad.addColorStop(1, '#78350f');
    } else if (isSharkBoss) {
      medGrad.addColorStop(0, '#dc2626');
      medGrad.addColorStop(0.6, '#450a0a');
      medGrad.addColorStop(1, '#18181b');
    } else if (isOrbitalBoss) {
      medGrad.addColorStop(0, '#38bdf8');
      medGrad.addColorStop(0.55, '#1d4ed8');
      medGrad.addColorStop(1, '#0b1636');
    } else if (isAlgoBoss) {
      medGrad.addColorStop(0, '#e879f9');
      medGrad.addColorStop(0.52, '#6b21a8');
      medGrad.addColorStop(1, '#09061d');
    } else if (isDealerBoss) {
      medGrad.addColorStop(0, '#dc2626');
      medGrad.addColorStop(0.58, '#7f1d1d');
      medGrad.addColorStop(1, '#180507');
    } else if (isTitanBoss) {
      medGrad.addColorStop(0, '#7dd3fc');
      medGrad.addColorStop(0.52, '#1d4ed8');
      medGrad.addColorStop(1, '#0c1f4a');
    } else {
      medGrad.addColorStop(0, '#dc2626');
      medGrad.addColorStop(1, '#7f1d1d');
    }
    ctx.fillStyle = medGrad;
    ctx.strokeStyle = isSnifferBoss
      ? '#67e8f9'
      : isStreamerBoss
        ? '#fbcfe8'
        : isOrbitalBoss
          ? '#7dd3fc'
          : isAlgoBoss
            ? '#f0abfc'
            : '#fde047';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(medX, medY, 16.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isSnifferBoss) {
      ctx.save();
      ctx.strokeStyle = 'rgba(165, 243, 252, 0.82)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -t * 14;
      ctx.beginPath();
      ctx.arc(medX, medY, 12.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      drawCanvasIcon(ctx, 'radio', medX, medY, 15, '#ecfeff', 2.2);
    } else if (isBloggerBoss) {
      for (let i = 0; i < 6; i++) {
        const a = t * 1.1 + (i * Math.PI * 2) / 6;
        this.drawFourPointStar(medX + Math.cos(a) * 12.2, medY + Math.sin(a) * 12.2, 2.6, '#fef08a');
      }
      drawCanvasIcon(ctx, 'megaphone', medX, medY, 15, '#fef9c3', 2.2);
    } else if (isStreamerBoss) {
      const recPulse = 0.6 + 0.4 * Math.sin(t * 9);
      ctx.strokeStyle = `rgba(251, 207, 232, ${0.45 + 0.4 * recPulse})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(medX, medY, 12.4, 0, Math.PI * 2);
      ctx.stroke();
      drawCanvasIcon(ctx, 'radio', medX, medY, 15, '#fff1f2', 2.2);
      ctx.fillStyle = `rgba(239, 68, 68, ${recPulse})`;
      ctx.beginPath();
      ctx.arc(medX + 10.5, medY - 10.5, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (isJudgeBoss) {
      for (let i = 0; i < 8; i++) {
        const a = t * 0.8 + (i * Math.PI * 2) / 8;
        this.drawFivePointStar(medX + Math.cos(a) * 12.4, medY + Math.sin(a) * 12.4, 2.3, '#fef9c3', '#78350f');
      }
      drawCanvasIcon(ctx, isJudgeShielded ? 'scale' : 'hammer', medX, medY, 15, '#fef9c3', 2.2);
    } else if (isSharkBoss) {
      // Rotating golden stock-ticker ring + crisp red crashing stock-chart arrow emblem!
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.78)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 3]);
      ctx.lineDashOffset = -t * 18;
      ctx.beginPath();
      ctx.arc(medX, medY, 12.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(medX - 8, medY - 5);
      ctx.lineTo(medX - 2.5, medY - 1);
      ctx.lineTo(medX + 0.5, medY - 4);
      ctx.lineTo(medX + 7, medY + 5);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(medX + 8.5, medY + 6.5);
      ctx.lineTo(medX + 8.2, medY + 0.5);
      ctx.lineTo(medX + 2.6, medY + 5.6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (isOrbitalBoss) {
      // Cosmic Space-Agency tilted golden orbital halo + globe/snowflake emblem!
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.88)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(medX, medY, 13.5, 5.2, -0.35 + Math.sin(t * 1.4) * 0.08, 0, Math.PI * 2);
      ctx.stroke();
      const satA = t * 2.2;
      this.drawFourPointStar(
        medX + Math.cos(satA) * 12.4,
        medY + Math.sin(satA) * 5.4,
        2.9,
        '#fef08a'
      );
      ctx.restore();
      drawCanvasIcon(ctx, isJudgeShielded ? 'snowflake' : 'globe', medX, medY, 15, '#e0f2fe', 2.2);
    } else if (isAlgoBoss) {
      // Cyber-Matrix Overlord golden cyber-pyramid + blazing magenta all-seeing eye + orbiting cyan glyph!
      ctx.save();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.84)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -t * 16;
      ctx.beginPath();
      ctx.arc(medX, medY, 12.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Golden cyber-pyramid + blazing magenta eye
      ctx.fillStyle = '#1e0b36';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(medX, medY - 9.5);
      ctx.lineTo(medX + 9.2, medY + 6.8);
      ctx.lineTo(medX - 9.2, medY + 6.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f0abfc';
      ctx.beginPath();
      ctx.ellipse(medX, medY + 1.2, 4.4, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(medX, medY + 1.2, 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (isDealerBoss) {
      // Vegas High-Roller rotating roulette ring + ruby casino diamond emblem!
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.88)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.lineDashOffset = -t * 20;
      ctx.beginPath();
      ctx.arc(medX, medY, 12.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(medX, medY - 8.5);
      ctx.lineTo(medX + 7.2, medY);
      ctx.lineTo(medX, medY + 8.5);
      ctx.lineTo(medX - 7.2, medY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(medX, medY - 4.2);
      ctx.lineTo(medX + 3.4, medY);
      ctx.lineTo(medX, medY + 4.2);
      ctx.lineTo(medX - 3.4, medY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (isTitanBoss) {
      // Celestial Mythic Olympus golden laurel ring + blazing lightning bolt emblem!
      ctx.save();
      for (let i = 0; i < 8; i++) {
        const a = t * 0.9 + (i * Math.PI * 2) / 8;
        this.drawFourPointStar(
          medX + Math.cos(a) * 12.6,
          medY + Math.sin(a) * 12.6,
          i % 2 === 0 ? 2.8 : 2.1,
          i % 2 === 0 ? '#fef08a' : '#7dd3fc'
        );
      }
      ctx.restore();
      drawCanvasIcon(ctx, 'zap', medX, medY, 16, '#fef9c3', 2.4, '#facc15');
    } else {
      for (let i = 0; i < 8; i++) {
        const a = t * 0.65 + (i * Math.PI * 2) / 8;
        this.drawFivePointStar(medX + Math.cos(a) * 12.2, medY + Math.sin(a) * 12.2, 2.3, '#fde047', '#713f12');
      }
      drawCanvasIcon(ctx, 'scale', medX, medY, 15, '#fef9c3', 2.2);
    }

    // Header Row: Boss Name + Phase 2 badge (left) and HP numbers (right)
    const barX = left + 49;
    const barW = bannerW - 63;
    const barY = top + 27;
    const barH = 13;

    const maxTitleW = Math.max(96, barW - hpW - (phase2 ? tagW + 20 : 12));
    const drawnTitleW = Math.min(rawTitleW, maxTitleW);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = titleFont;
    ctx.fillStyle = '#fef08a';
    ctx.fillText(bossTitle, barX, top + 14, maxTitleW);

    if (phase2) {
      const tagX = barX + drawnTitleW + 7;
      const pulse = 0.72 + 0.28 * Math.sin(t * 10);
      ctx.fillStyle = `rgba(220, 38, 38, ${0.85 * pulse})`;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(tagX, top + 7, tagW, 14, 5);
      ctx.fill();
      ctx.stroke();
      this.drawCenteredIconLabel('zap', tagText, tagX + tagW / 2, top + 14, {
        iconSize: tagIconSize,
        iconColor: '#fef08a',
        textColor: '#ffffff',
        font: tagFont,
        gap: tagGap,
        strokeWidth: 2.5,
        textOffsetY: 0.3,
        maxTextWidth: tagW - tagIconSize - tagGap - 8,
      });
    }

    // Crisp HP Numbers (right-aligned)
    ctx.font = hpFont;
    ctx.textAlign = 'right';
    ctx.fillStyle = phase2 ? '#fecaca' : '#dbeafe';
    ctx.fillText(hpText, barX + barW, top + 14);

    // Recessed HP Bar Track
    ctx.fillStyle = '#060a14';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 6);
    ctx.fill();
    ctx.stroke();

    // Clipped inner fills (damage trail + royal HP fill + animated sheen)
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(barX + 1, barY + 1, barW - 2, barH - 2, 5);
    ctx.clip();

    // Delayed white-gold impact damage trail
    if (trailRatio > hpRatio + 0.002) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.fillRect(barX + 1, barY + 1, (barW - 2) * trailRatio, barH - 2);
    }

    // Primary Boss-themed (or Phase 2 Crimson-Gold) HP Fill
    const fillW = (barW - 2) * hpRatio;
    if (fillW > 0.5) {
      const fillGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      if (phase2) {
        fillGrad.addColorStop(0, '#991b1b');
        fillGrad.addColorStop(0.55, '#dc2626');
        fillGrad.addColorStop(1, '#f59e0b');
      } else if (isBloggerBoss) {
        fillGrad.addColorStop(0, '#c2410c');
        fillGrad.addColorStop(0.55, '#f97316');
        fillGrad.addColorStop(1, '#fde047');
      } else if (isSnifferBoss) {
        fillGrad.addColorStop(0, '#0e7490');
        fillGrad.addColorStop(0.55, '#06b6d4');
        fillGrad.addColorStop(1, '#67e8f9');
      } else if (isStreamerBoss) {
        fillGrad.addColorStop(0, '#9d174d');
        fillGrad.addColorStop(0.55, '#ec4899');
        fillGrad.addColorStop(1, '#fda4af');
      } else if (isJudgeBoss) {
        fillGrad.addColorStop(0, '#b45309');
        fillGrad.addColorStop(0.55, '#eab308');
        fillGrad.addColorStop(1, '#fef08a');
      } else if (isSharkBoss) {
        fillGrad.addColorStop(0, '#7f1d1d');
        fillGrad.addColorStop(0.5, '#ef4444');
        fillGrad.addColorStop(0.84, '#f59e0b');
        fillGrad.addColorStop(1, '#fef08a');
      } else if (isOrbitalBoss) {
        fillGrad.addColorStop(0, '#1e3a8a');
        fillGrad.addColorStop(0.48, '#2563eb');
        fillGrad.addColorStop(0.82, '#38bdf8');
        fillGrad.addColorStop(1, '#fef08a');
      } else if (isAlgoBoss) {
        fillGrad.addColorStop(0, '#581c87');
        fillGrad.addColorStop(0.42, '#c026d3');
        fillGrad.addColorStop(0.76, '#22d3ee');
        fillGrad.addColorStop(1, '#fef08a');
      } else if (isDealerBoss) {
        fillGrad.addColorStop(0, '#991b1b');
        fillGrad.addColorStop(0.46, '#dc2626');
        fillGrad.addColorStop(0.78, '#eab308');
        fillGrad.addColorStop(1, '#fef08a');
      } else if (isTitanBoss) {
        fillGrad.addColorStop(0, '#1d4ed8');
        fillGrad.addColorStop(0.42, '#0284c7');
        fillGrad.addColorStop(0.74, '#facc15');
        fillGrad.addColorStop(1, '#fffef7');
      } else {
        fillGrad.addColorStop(0, '#991b1b');
        fillGrad.addColorStop(0.55, '#dc2626');
        fillGrad.addColorStop(1, '#facc15');
      }
      ctx.fillStyle = fillGrad;
      ctx.fillRect(barX + 1, barY + 1, fillW, barH - 2);

      // Animated travelling diagonal gleam across HP fill
      const sweepX = barX - 30 + ((t * 95) % (barW + 60));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.beginPath();
      ctx.moveTo(sweepX, barY);
      ctx.lineTo(sweepX + 18, barY);
      ctx.lineTo(sweepX + 6, barY + barH);
      ctx.lineTo(sweepX - 12, barY + barH);
      ctx.closePath();
      ctx.fill();

      // Top glossy specular strip
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.fillRect(barX + 1, barY + 1, fillW, 3.5);
    }
    ctx.restore();

    // Golden 50%-Phase Threshold Tick Mark + Diamond Pip!
    const midX = barX + barW * 0.5;
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(midX, barY - 2);
    ctx.lineTo(midX, barY + barH + 2);
    ctx.stroke();

    ctx.strokeStyle = phase2 ? '#f97316' : '#fef08a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(midX, barY - 2);
    ctx.lineTo(midX, barY + barH + 2);
    ctx.stroke();

    // Tiny gleaming 50% threshold diamond cap above the tick
    ctx.fillStyle = phase2 ? '#fb923c' : '#fde047';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(midX, barY - 6);
    ctx.lineTo(midX + 4, barY - 2);
    ctx.lineTo(midX, barY + 2);
    ctx.lineTo(midX - 4, barY - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  private drawPreviewRange(
    preview: NonNullable<RenderUIState['previewRange']>,
    stage: StageConfig,
    lang: Lang
  ): void {
    const ctx = this.ctx;
    const t = this.uiAnimTime;
    const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
    const { x, y, range } = preview;
    const isArtillery = Boolean(preview.isArtillery);
    const splashR =
      typeof preview.splashRadius === 'number' && preview.splashRadius > 0
        ? preview.splashRadius
        : isArtillery
          ? 72
          : 0;

    ctx.save();

    // Soft radial reach fill so outer tower boundary pops cleanly on meadow
    const fillGrad = ctx.createRadialGradient(x, y, Math.max(8, range * 0.12), x, y, range);
    if (isArtillery) {
      fillGrad.addColorStop(0, 'rgba(249, 115, 22, 0.04)');
      fillGrad.addColorStop(0.75, `rgba(249, 115, 22, ${0.11 + pulse * 0.04})`);
      fillGrad.addColorStop(1, `rgba(251, 146, 60, ${0.22 + pulse * 0.07})`);
    } else {
      fillGrad.addColorStop(0, 'rgba(56, 189, 248, 0.04)');
      fillGrad.addColorStop(0.75, `rgba(56, 189, 248, ${0.1 + pulse * 0.04})`);
      fillGrad.addColorStop(1, `rgba(125, 211, 252, ${0.2 + pulse * 0.06})`);
    }
    ctx.fillStyle = fillGrad;
    ctx.beginPath();
    ctx.arc(x, y, range, 0, Math.PI * 2);
    ctx.fill();

    // Soft glowing outer halo behind dashed range ring
    ctx.strokeStyle = isArtillery
      ? `rgba(251, 146, 60, ${0.26 + pulse * 0.16})`
      : `rgba(125, 211, 252, ${0.26 + pulse * 0.16})`;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(x, y, range, 0, Math.PI * 2);
    ctx.stroke();

    // Crisp pulsing animated dashed range boundary
    ctx.strokeStyle = isArtillery
      ? `rgba(251, 146, 60, ${0.84 + pulse * 0.16})`
      : `rgba(56, 189, 248, ${0.84 + pulse * 0.16})`;
    ctx.lineWidth = 2.8;
    ctx.setLineDash([11, 7]);
    ctx.lineDashOffset = -t * 36;
    ctx.beginPath();
    ctx.arc(x, y, range, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4 crisp tactical cardinal tick notches on perimeter
    ctx.strokeStyle = isArtillery ? '#fef08a' : '#e0f2fe';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * (range - 6), y + Math.sin(a) * (range - 6));
      ctx.lineTo(x + Math.cos(a) * (range + 4), y + Math.sin(a) * (range + 4));
      ctx.stroke();
    }

    // Subtle inner splash radius indicator + road-aligned sample blast ring for Artillery
    if (isArtillery && splashR > 0) {
      // Concentric inner splash-scale reference ring around pad
      if (splashR < range * 0.88) {
        ctx.fillStyle = `rgba(251, 146, 60, ${0.09 + pulse * 0.04})`;
        ctx.strokeStyle = `rgba(254, 215, 170, ${0.65 + pulse * 0.25})`;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 5]);
        ctx.lineDashOffset = t * 20;
        ctx.beginPath();
        ctx.arc(x, y, splashR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Sample blast preview ring snapped to nearest road spot inside artillery range
      const nearest = closestPointOnPaths(stage.sampledPaths, x, y);
      if (nearest.distToRoad <= range - 12 && nearest.distToRoad >= 24) {
        const dx = nearest.x - x;
        const dy = nearest.y - y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        // Push sample slightly outward along pad->road direction so it clears the radial menu cleanly
        const sampleDist = Math.min(range - splashR * 0.35, Math.max(dist, 98));
        const sx = x + (dx / dist) * sampleDist;
        const sy = y + (dy / dist) * sampleDist;

        const blastGrad = ctx.createRadialGradient(sx, sy, 4, sx, sy, splashR);
        blastGrad.addColorStop(0, `rgba(251, 146, 60, ${0.24 + pulse * 0.08})`);
        blastGrad.addColorStop(1, 'rgba(239, 68, 68, 0.04)');
        ctx.fillStyle = blastGrad;
        ctx.strokeStyle = `rgba(253, 186, 116, ${0.78 + pulse * 0.18})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -t * 24;
        ctx.beginPath();
        ctx.arc(sx, sy, splashR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        // Mini blast center crosshair
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx - 6, sy);
        ctx.lineTo(sx + 6, sy);
        ctx.moveTo(sx, sy - 6);
        ctx.lineTo(sx, sy + 6);
        ctx.stroke();
      }

      // Crisp "VIP AOE" micro-tag anchored cleanly on the outer range rim (never covered by radial menu or HUD)
      const tagText = translate(lang, 'canvas.vipAoe');
      const tagFont = '900 11px system-ui, -apple-system, sans-serif';
      const tagIconSize = 12.5;
      const tagGap = 4.5;
      ctx.font = tagFont;
      const tagW = Math.min(
        LOGICAL_W - 24,
        Math.ceil(ctx.measureText(tagText).width + tagIconSize + tagGap) + 18
      );
      const tagH = 22;
      const preferTopY = y - range - tagH / 2 - 4;
      const preferBotY = y + range + tagH / 2 + 4;
      const rawTagY = preferTopY >= 64 ? preferTopY : preferBotY <= LOGICAL_H - 18 ? preferBotY : Math.max(64, y - range + 16);
      const tagX = Math.max(12 + tagW / 2, Math.min(LOGICAL_W - 12 - tagW / 2, x));
      const tagY = Math.max(64 + tagH / 2, Math.min(LOGICAL_H - 14 - tagH / 2, rawTagY));

      // Drop shadow
      ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
      ctx.beginPath();
      ctx.roundRect(tagX - tagW / 2 + 1.5, tagY - tagH / 2 + 2, tagW, tagH, 11);
      ctx.fill();

      // Crimson-amber warning pill
      const tagGrad = ctx.createLinearGradient(tagX, tagY - tagH / 2, tagX, tagY + tagH / 2);
      tagGrad.addColorStop(0, '#9a3412');
      tagGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = tagGrad;
      ctx.strokeStyle = pulse > 0.5 ? '#fde047' : '#fb923c';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(tagX - tagW / 2, tagY - tagH / 2, tagW, tagH, 11);
      ctx.fill();
      ctx.stroke();

      this.drawCenteredIconLabel('alertTriangle', tagText, tagX, tagY, {
        iconSize: tagIconSize,
        iconColor: '#fde047',
        textColor: '#fef08a',
        font: tagFont,
        gap: tagGap,
        maxTextWidth: tagW - tagIconSize - tagGap - 14,
        strokeWidth: 2.3,
      });
    }

    ctx.restore();
  }

  private evalFlyingCoinPos(c: FlyingCoin, pRaw: number): Vec2 {
    const p = Math.max(0, Math.min(1, pRaw));
    if (
      !Number.isFinite(c.startX) ||
      !Number.isFinite(c.startY) ||
      !Number.isFinite(c.targetX) ||
      !Number.isFinite(c.targetY)
    ) {
      return { x: c.x, y: c.y };
    }
    const ease = 1 - Math.pow(1 - p, 2.2);
    const arcLift = Math.sin(p * Math.PI) * 58;
    return {
      x: c.startX + (c.targetX - c.startX) * ease,
      y: c.startY + (c.targetY - c.startY) * ease - arcLift,
    };
  }

  private drawFlyingCoins(engine: GameEngine): void {
    const coins = getFlyingCoins(engine);
    if (coins.length === 0) return;

    const ctx = this.ctx;
    ctx.save();

    for (const c of coins) {
      const p = Math.max(0, Math.min(1, c.progress));
      const pos = this.evalFlyingCoinPos(c, p);
      const fadeIn = Math.min(1, p / 0.1);
      const fadeOut = p > 0.88 ? Math.max(0, (1 - p) / 0.12) : 1;
      const alpha = fadeIn * fadeOut;
      if (alpha <= 0.02) continue;

      const baseR = c.amount >= 50 ? 9.5 : c.amount >= 20 ? 8.2 : 7;
      const popScale = p < 0.14 ? 0.65 + (p / 0.14) * 0.45 : p > 0.86 ? 1 - ((p - 0.86) / 0.14) * 0.35 : 1;
      const r = baseR * popScale;

      // 1. Faint golden sparkle trail following the exact parabolic arc
      for (let k = 4; k >= 1; k--) {
        const tp = p - k * 0.042;
        if (tp <= 0.01) continue;
        const tPos = this.evalFlyingCoinPos(c, tp);
        const ta = alpha * (1 - k / 5) * 0.52;
        ctx.fillStyle = k === 1 ? `rgba(254, 249, 195, ${ta})` : `rgba(250, 204, 21, ${ta * 0.85})`;
        ctx.beginPath();
        ctx.arc(tPos.x, tPos.y, Math.max(1.2, r * (0.48 - k * 0.08)), 0, Math.PI * 2);
        ctx.fill();
        if (k === 2 && Math.sin(p * 26 + c.startX) > 0.2) {
          this.drawFourPointStar(tPos.x, tPos.y, r * 0.65, `rgba(255, 255, 255, ${ta * 1.15})`);
        }
      }

      // 2. Soft golden bloom behind spinning coin
      const glow = ctx.createRadialGradient(pos.x, pos.y, 1, pos.x, pos.y, r * 2.1);
      glow.addColorStop(0, `rgba(254, 240, 138, ${0.42 * alpha})`);
      glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // 3. 3D-spinning golden coin with width modulation Math.cos(progress * 16)
      const spinCos = Math.cos(p * 16);
      const scaleX = Math.max(0.18, Math.abs(spinCos));
      const edgeShift = (spinCos >= 0 ? -1 : 1) * (1 - scaleX) * 2.2;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(pos.x, pos.y);

      // 3D metallic gold rim thickness behind coin face
      ctx.fillStyle = '#b45309';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(edgeShift, 0, r * scaleX, r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Main luminous gold medallion face
      ctx.save();
      ctx.scale(scaleX, 1);
      const coinGrad = ctx.createRadialGradient(-r * 0.28, -r * 0.3, r * 0.1, 0, 0, r);
      coinGrad.addColorStop(0, '#fef9c3');
      coinGrad.addColorStop(0.42, '#facc15');
      coinGrad.addColorStop(0.85, '#eab308');
      coinGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = coinGrad;
      ctx.strokeStyle = '#713f12';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Embossed inner ring & currency glyph when coin faces viewer
      if (scaleX > 0.36) {
        ctx.strokeStyle = 'rgba(254, 249, 195, 0.78)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#854d0e';
        ctx.font = `900 ${Math.round(r * 1.15)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 0.6);
      }

      // Specular glint highlight across upper-left face
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.28, -r * 0.32, r * 0.28, r * 0.14, -0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Periodic bright glint star when coin catches light head-on
      if (scaleX > 0.86) {
        this.drawFourPointStar(r * 0.45, -r * 0.55, 4.2, '#ffffff');
      }
      ctx.restore();
    }

    ctx.restore();
  }

  private drawWaveBanner(engine: GameEngine): void {
    const banner = getWaveBanner(engine);
    if (!banner) return;

    const ctx = this.ctx;
    const maxT = Math.max(0.4, banner.maxTimer || 2.2);
    const remain = Math.max(0, banner.timer);
    const elapsed = Math.max(0, maxT - remain);
    const inDur = Math.min(0.32, maxT * 0.22);
    const outDur = Math.min(0.38, maxT * 0.25);

    let alpha = 1;
    let slideY = 0;
    let scale = 1;
    if (elapsed < inDur) {
      const u = elapsed / inDur;
      const easeOut = 1 - Math.pow(1 - u, 3);
      alpha = easeOut;
      slideY = -(1 - easeOut) * 24;
      scale = 0.92 + easeOut * 0.08;
    } else if (remain < outDur) {
      const u = remain / outDur;
      const easeIn = u * u;
      alpha = easeIn;
      slideY = -(1 - easeIn) * 14;
      scale = 0.96 + easeIn * 0.04;
    }
    if (alpha <= 0.01) return;

    const hasBoss = engine.enemies.some((e) => e.isBoss);
    const baseTop = hasBoss
      ? Math.min(224, this.bossBannerY + 58)
      : Math.min(224, Math.max(this.bossBannerY + 10, 96));

    // Measure bilingual title + subtitle to auto-size the heraldic ribbon cleanly
    ctx.save();
    ctx.font = '900 18.5px system-ui, -apple-system, sans-serif';
    const titleW = ctx.measureText(banner.title || '').width;
    ctx.font = '700 12px system-ui, -apple-system, sans-serif';
    const subW = banner.subtitle ? ctx.measureText(banner.subtitle).width : 0;

    const ribbonW = Math.max(304, Math.min(620, Math.ceil(Math.max(titleW, subW)) + 104));
    const ribbonH = banner.subtitle ? 54 : 40;
    const cx = LOGICAL_W / 2;
    const cy = baseTop + ribbonH / 2 + slideY;

    const theme: {
      bgTop: string;
      bgMid: string;
      bgBot: string;
      tail: string;
      borderA: string;
      borderB: string;
      glow: string;
      titleCol: string;
      subCol: string;
      emblem: IconName;
    } =
      banner.tone === 'boss'
        ? {
            bgTop: '#991b1b',
            bgMid: '#6b0f1a',
            bgBot: '#3b0712',
            tail: '#5c0c14',
            borderA: '#fef08a',
            borderB: '#f59e0b',
            glow: 'rgba(239, 68, 68, 0.36)',
            titleCol: '#fef08a',
            subCol: '#fecaca',
            emblem: 'scale',
          }
        : banner.tone === 'endless'
          ? {
              bgTop: '#6b21a8',
              bgMid: '#4c1d95',
              bgBot: '#240b4c',
              tail: '#3b0764',
              borderA: '#f5d0fe',
              borderB: '#c084fc',
              glow: 'rgba(192, 132, 252, 0.36)',
              titleCol: '#fef08a',
              subCol: '#f5d0fe',
              emblem: 'infinity',
            }
          : {
              bgTop: '#1e293b',
              bgMid: '#152033',
              bgBot: '#090f1d',
              tail: '#0f172a',
              borderA: '#fde047',
              borderB: '#ca8a04',
              glow: 'rgba(250, 204, 21, 0.24)',
              titleCol: '#fef08a',
              subCol: '#e2e8f0',
              emblem: 'swords',
            };

    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const halfW = ribbonW / 2;
    const halfH = ribbonH / 2;
    const tailExt = 34;

    // Ambient halo glow behind ribbon
    const halo = ctx.createRadialGradient(0, 0, 24, 0, 0, halfW + tailExt);
    halo.addColorStop(0, theme.glow);
    halo.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(-halfW - tailExt - 10, -halfH - 16, ribbonW + tailExt * 2 + 20, ribbonH + 32);

    // Kingdom Rush swallowtail folded ribbon ends (left & right)
    for (const side of [-1, 1]) {
      const bx = side * (halfW - 6);
      const ex = side * (halfW + tailExt);
      const notchX = side * (halfW + tailExt - 12);

      // Tail drop shadow
      ctx.fillStyle = 'rgba(2, 6, 23, 0.5)';
      ctx.beginPath();
      ctx.moveTo(bx, -halfH + 11);
      ctx.lineTo(ex, -halfH + 11);
      ctx.lineTo(notchX, 5);
      ctx.lineTo(ex, halfH + 6);
      ctx.lineTo(bx, halfH + 6);
      ctx.closePath();
      ctx.fill();

      // Tail silk flap
      ctx.fillStyle = theme.tail;
      ctx.strokeStyle = theme.borderB;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(bx, -halfH + 8);
      ctx.lineTo(ex, -halfH + 8);
      ctx.lineTo(notchX, 3);
      ctx.lineTo(ex, halfH + 3);
      ctx.lineTo(bx, halfH + 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Dark 2.5D crease triangle tucked under main plaque
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.moveTo(side * halfW, halfH - 2);
      ctx.lineTo(side * (halfW - 10), halfH + 4);
      ctx.lineTo(side * (halfW - 10), halfH - 4);
      ctx.closePath();
      ctx.fill();
    }

    // Main plaque drop shadow
    ctx.fillStyle = 'rgba(2, 6, 23, 0.62)';
    ctx.beginPath();
    ctx.roundRect(-halfW + 2, -halfH + 4, ribbonW, ribbonH, 10);
    ctx.fill();

    // Rich heraldic ribbon body
    const bodyGrad = ctx.createLinearGradient(0, -halfH, 0, halfH);
    bodyGrad.addColorStop(0, theme.bgTop);
    bodyGrad.addColorStop(0.55, theme.bgMid);
    bodyGrad.addColorStop(1, theme.bgBot);
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.roundRect(-halfW, -halfH, ribbonW, ribbonH, 10);
    ctx.fill();
    ctx.stroke();

    // Animated diagonal sheen sweep clipped inside plaque
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-halfW + 1, -halfH + 1, ribbonW - 2, ribbonH - 2, 9);
    ctx.clip();
    const sheenU = Math.min(1, elapsed / Math.max(0.8, maxT * 0.72));
    const sx = -halfW - 50 + sheenU * (ribbonW + 100);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.moveTo(sx, -halfH);
    ctx.lineTo(sx + 34, -halfH);
    ctx.lineTo(sx + 10, halfH);
    ctx.lineTo(sx - 24, halfH);
    ctx.closePath();
    ctx.fill();
    // Subtle top specular highlight strip
    ctx.fillStyle = 'rgba(255, 255, 255, 0.11)';
    ctx.fillRect(-halfW, -halfH, ribbonW, 6);
    ctx.restore();

    // Brushed metallic gold / violet double trim
    const trimGrad = ctx.createLinearGradient(-halfW, -halfH, halfW, halfH);
    trimGrad.addColorStop(0, theme.borderA);
    trimGrad.addColorStop(0.5, theme.borderB);
    trimGrad.addColorStop(1, theme.borderA);
    ctx.strokeStyle = trimGrad;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-halfW + 0.8, -halfH + 0.8, ribbonW - 1.6, ribbonH - 1.6, 9.5);
    ctx.stroke();

    // Flanking heraldic vector emblems + gold corner rivets
    drawCanvasIcon(ctx, theme.emblem, -halfW + 26, 0, 18, theme.titleCol, 2.2);
    drawCanvasIcon(ctx, theme.emblem, halfW - 26, 0, 18, theme.titleCol, 2.2);

    for (const rx of [-halfW + 9, halfW - 9]) {
      for (const ry of [-halfH + 8, halfH - 8]) {
        ctx.fillStyle = theme.borderA;
        ctx.beginPath();
        ctx.arc(rx, ry, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp comic Title & Subtitle typography
    const maxBannerTextW = ribbonW - 92;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const titleY = banner.subtitle ? -9 : 1;
    ctx.font = '900 18.5px system-ui, -apple-system, sans-serif';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#020617';
    ctx.strokeText(banner.title, 0, titleY, maxBannerTextW);
    ctx.fillStyle = theme.titleCol;
    ctx.fillText(banner.title, 0, titleY, maxBannerTextW);

    if (banner.subtitle) {
      ctx.font = '700 12px system-ui, -apple-system, sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#020617';
      ctx.strokeText(banner.subtitle, 0, 12.5, maxBannerTextW);
      ctx.fillStyle = theme.subCol;
      ctx.fillText(banner.subtitle, 0, 12.5, maxBannerTextW);
    }

    ctx.restore();
  }

  private syncStageEndFx(engine: GameEngine, dt: number): void {
    const showVictory = engine.victoryShown && !engine.endlessMode && !engine.gameOver;
    const showDefeat = engine.gameOver && engine.lives <= 0;
    const nextMode: 'none' | 'victory' | 'defeat' = showVictory
      ? 'victory'
      : showDefeat
        ? 'defeat'
        : 'none';

    const castlePos = engine.getStage().castlePos;

    if (nextMode !== this.stageFxMode) {
      this.stageFxMode = nextMode;
      this.fireworkRockets = [];
      this.fireworkSparks = [];
      this.defeatEmbers = [];
      this.fireworkCooldown = 0;
      this.emberSpawnAcc = 0;

      if (nextMode === 'victory') {
        // Immediate celebratory opening bursts squarely in both unobstructed side flanks around .result-card!
        this.explodeFirework(1135, 134, 'gold');
        this.explodeFirework(1038, 246, 'cyan');
        this.explodeFirework(158, 138, 'violet');
        this.explodeFirework(222, 260, 'gold');
        this.launchFirework('cyan', castlePos, true);
        this.launchFirework('violet', castlePos, false);
        this.fireworkCooldown = 0.36;
      } else if (nextMode === 'defeat') {
        // Seed initial rising embers & smoke in both visible side flanks around the Defeat modal
        for (let i = 0; i < 32; i++) {
          this.spawnDefeatEmber('ember', true, castlePos);
        }
        for (let i = 0; i < 16; i++) {
          this.spawnDefeatEmber('smoke', true, castlePos);
        }
      }
    }

    if (nextMode === 'victory') {
      this.fireworkCooldown -= dt;
      if (this.fireworkCooldown <= 0 && this.fireworkRockets.length < 6) {
        const palettes: Array<'gold' | 'cyan' | 'violet'> = ['gold', 'cyan', 'violet'];
        const pick = palettes[Math.floor(Math.random() * palettes.length)];
        this.launchFirework(pick, castlePos);
        this.fireworkCooldown = 0.38 + Math.random() * 0.34;
      }

      const activeRockets: FireworkRocket[] = [];
      for (const rk of this.fireworkRockets) {
        rk.progress += dt / rk.duration;
        const p = Math.min(1, rk.progress);
        const ease = 1 - Math.pow(1 - p, 2);
        rk.x = rk.startX + (rk.targetX - rk.startX) * p;
        rk.y = rk.startY + (rk.targetY - rk.startY) * ease;
        if (rk.progress >= 1) {
          this.explodeFirework(rk.targetX, rk.targetY, rk.palette);
        } else {
          activeRockets.push(rk);
        }
      }
      this.fireworkRockets = activeRockets;

      this.fireworkSparks = this.fireworkSparks.filter((s) => {
        s.life -= dt;
        if (s.kind !== 'ring' && s.kind !== 'bloom') {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vx *= Math.pow(0.28, dt);
          s.vy = s.vy * Math.pow(0.45, dt) + 84 * dt;
        }
        return s.life > 0;
      });
    } else if (nextMode === 'defeat') {
      this.emberSpawnAcc += dt * 38;
      while (this.emberSpawnAcc >= 1) {
        this.emberSpawnAcc -= 1;
        this.spawnDefeatEmber(Math.random() < 0.74 ? 'ember' : 'smoke', false, castlePos);
      }

      this.defeatEmbers = this.defeatEmbers.filter((em) => {
        em.life -= dt;
        const sway = Math.sin(this.uiAnimTime * (em.kind === 'smoke' ? 1.4 : 3.2) + em.phase);
        em.x += (em.vx + sway * (em.kind === 'smoke' ? 14 : 26)) * dt;
        em.y += em.vy * dt;
        if (em.kind === 'smoke') {
          em.size += 11 * dt;
        }
        return em.life > 0 && em.y > -40;
      });
    }
  }

  private launchFirework(
    palette: 'gold' | 'cyan' | 'violet',
    castlePos: Vec2,
    forceRight?: boolean
  ): void {
    // Frame bursts strictly in the visible side flanks outside the centered .result-card (x=315..965):
    // Right flank over Silicon-Valley fortress: x=985..1235; Left flank over meadow: x=55..290; y=72..320
    const overFortress = forceRight !== undefined ? forceRight : Math.random() < 0.58;
    const targetX = overFortress
      ? 985 + Math.random() * 250
      : 55 + Math.random() * 235;
    const targetY = 72 + Math.random() * 248;
    const startX = overFortress
      ? 1030 + Math.random() * 195
      : 70 + Math.random() * 210;
    const startY = overFortress ? castlePos.y + 45 : 530 + Math.random() * 110;

    this.fireworkRockets.push({
      x: startX,
      y: startY,
      startX,
      startY,
      targetX,
      targetY,
      progress: 0,
      duration: 0.42 + Math.random() * 0.24,
      palette,
    });
  }

  private explodeFirework(x: number, y: number, palette: 'gold' | 'cyan' | 'violet'): void {
    const colors =
      palette === 'gold'
        ? ['#fef9c3', '#fde047', '#f59e0b', '#ffffff']
        : palette === 'cyan'
          ? ['#ecfeff', '#67e8f9', '#38bdf8', '#fde047']
          : ['#fae8ff', '#e879f9', '#c084fc', '#fef08a'];

    // Punchy luminous radial glow halo at detonation core
    this.fireworkSparks.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 105 + Math.random() * 32,
      color: colors[1],
      life: 0.68,
      maxLife: 0.68,
      twinklePhase: 0,
      kind: 'bloom',
    });

    // Expanding celebratory shock ring
    this.fireworkSparks.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 76 + Math.random() * 26,
      color: colors[1],
      life: 0.58,
      maxLife: 0.58,
      twinklePhase: 0,
      kind: 'ring',
    });

    // Outer chrysanthemum burst (28 particles) + inner star ring (10 particles)
    const outerCount = 28;
    for (let i = 0; i < outerCount; i++) {
      const ang = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
      const spd = 120 + Math.random() * 105;
      const maxL = 0.95 + Math.random() * 0.48;
      this.fireworkSparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        size: 4.2 + Math.random() * 2.6,
        color: colors[i % colors.length],
        life: maxL,
        maxLife: maxL,
        twinklePhase: Math.random() * Math.PI * 2,
        kind: i % 4 === 0 ? 'star' : 'spark',
      });
    }
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + 0.18;
      const spd = 58 + Math.random() * 42;
      const maxL = 0.72 + Math.random() * 0.28;
      this.fireworkSparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 12,
        size: 5.5,
        color: '#ffffff',
        life: maxL,
        maxLife: maxL,
        twinklePhase: i,
        kind: 'star',
      });
    }

    // Cap particle pool cleanly for 60fps
    if (this.fireworkSparks.length > 340) {
      this.fireworkSparks.splice(0, this.fireworkSparks.length - 340);
    }
  }

  private spawnDefeatEmber(kind: 'ember' | 'smoke', prewarm: boolean, castlePos: Vec2): void {
    // Frame defeat smoke & glowing embers prominently across both unobstructed side flanks around .result-card
    const fromCastle = Math.random() < 0.68;
    const baseX = fromCastle
      ? 995 + Math.random() * 260
      : 45 + Math.random() * 250;
    const baseY = fromCastle
      ? castlePos.y + (Math.random() - 0.35) * 185
      : 430 + Math.random() * 250;

    const maxLife = kind === 'smoke' ? 2.5 + Math.random() * 1.4 : 1.7 + Math.random() * 1.5;
    const life = prewarm ? maxLife * (0.2 + Math.random() * 0.75) : maxLife;
    const age = maxLife - life;
    const vx = kind === 'smoke' ? -12 - Math.random() * 12 : -18 + Math.random() * 22;
    const vy = kind === 'smoke' ? -(32 + Math.random() * 24) : -(50 + Math.random() * 62);

    const emberColors = ['#fb923c', '#f97316', '#fde047', '#ef4444'];
    this.defeatEmbers.push({
      x: baseX + vx * age,
      y: baseY + vy * age,
      vx,
      vy,
      size: kind === 'smoke' ? 14 + Math.random() * 16 + age * 8 : 2.6 + Math.random() * 3.4,
      life,
      maxLife,
      phase: Math.random() * Math.PI * 2,
      kind,
      color: kind === 'smoke' ? '#1e293b' : emberColors[Math.floor(Math.random() * emberColors.length)],
    });

    if (this.defeatEmbers.length > 180) {
      this.defeatEmbers.shift();
    }
  }

  private drawComboStreakBadge(engine: GameEngine): void {
    const { count, timer } = getEngineCombo(engine);
    if (engine.gameOver || count < 3 || timer <= 0) return;

    const ctx = this.ctx;
    const t = engine.time > 0 ? engine.time : this.uiAnimTime;
    const tier: 0 | 1 | 2 = count >= 25 ? 2 : count >= 10 ? 1 : 0;
    const alpha = Math.min(1, timer / 0.55);
    if (alpha <= 0.01) return;

    const rawLabel = translate(engine.lang, 'combo.label');
    const label = rawLabel === 'combo.label' ? (engine.lang.startsWith('zh') ? '连击' : 'COMBO') : rawLabel;
    const countText = `x${count}`;

    const countFont = '900 20px system-ui, -apple-system, sans-serif';
    const labelFont = '800 11.5px system-ui, -apple-system, sans-serif';
    const iconSize = 15;

    ctx.save();
    ctx.font = countFont;
    const countW = ctx.measureText(countText).width;
    ctx.font = labelFont;
    const labelW = Math.min(86, ctx.measureText(label).width);

    const contentW = iconSize + 6 + countW + 6 + labelW;
    const pillW = Math.max(122, Math.min(204, Math.ceil(contentW) + 28));
    const pillH = 44;
    const baseScale = tier === 2 ? 1.1 : tier === 1 ? 1.05 : 1.0;
    const popBoost =
      this.comboPopTimer > 0
        ? Math.sin(Math.min(1, this.comboPopTimer / 0.22) * Math.PI) * (tier >= 1 ? 0.14 : 0.1)
        : 0;
    const scale = baseScale + popBoost;

    // Position cleanly in upper-right safe area below HUD controls (never overlaps top HUD, centered banners, or bottom wave button)
    const cx = Math.min(LOGICAL_W - 110, LOGICAL_W - 18 - (pillW * baseScale) / 2);
    const cy = 92;

    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const halfW = pillW / 2;
    const halfH = pillH / 2;

    // Subtle glowing milestone halo behind badge
    if (tier >= 1) {
      const glowPulse = 0.78 + 0.22 * Math.sin(t * (tier === 2 ? 9.5 : 6.2));
      const haloKey = tier === 2 ? 'combo-halo-magenta' : 'combo-halo-gold';
      const haloSprite = this.getGlowSprite(
        haloKey,
        96,
        tier === 2
          ? [
              [0, 'rgba(240, 171, 252, 0.42)'],
              [0.45, 'rgba(250, 204, 21, 0.24)'],
              [1, 'rgba(74, 4, 78, 0)'],
            ]
          : [
              [0, 'rgba(254, 240, 138, 0.36)'],
              [0.5, 'rgba(245, 158, 11, 0.20)'],
              [1, 'rgba(69, 26, 3, 0)'],
            ]
      );
      if (haloSprite) {
        ctx.save();
        ctx.globalAlpha = alpha * glowPulse;
        ctx.drawImage(haloSprite, -halfW - 22, -halfH - 18, pillW + 44, pillH + 36);
        ctx.restore();
      }
    }

    // Drop shadow
    ctx.fillStyle = 'rgba(2, 6, 23, 0.56)';
    ctx.beginPath();
    ctx.roundRect(-halfW + 1.5, -halfH + 3, pillW, pillH, 13);
    ctx.fill();

    // Rich dark-glass pill body gradient
    const bgGrad = ctx.createLinearGradient(0, -halfH, 0, halfH);
    if (tier === 2) {
      bgGrad.addColorStop(0, 'rgba(88, 28, 135, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(46, 16, 101, 0.94)');
      bgGrad.addColorStop(1, 'rgba(20, 8, 36, 0.96)');
    } else if (tier === 1) {
      bgGrad.addColorStop(0, 'rgba(113, 63, 18, 0.92)');
      bgGrad.addColorStop(0.55, 'rgba(69, 26, 3, 0.94)');
      bgGrad.addColorStop(1, 'rgba(24, 15, 10, 0.96)');
    } else {
      bgGrad.addColorStop(0, 'rgba(30, 41, 59, 0.90)');
      bgGrad.addColorStop(1, 'rgba(15, 23, 42, 0.94)');
    }
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.roundRect(-halfW, -halfH, pillW, pillH, 13);
    ctx.fill();

    // Crisp outer rim stroke
    const rimGrad = ctx.createLinearGradient(-halfW, -halfH, halfW, halfH);
    if (tier === 2) {
      rimGrad.addColorStop(0, '#f5d0fe');
      rimGrad.addColorStop(0.48, '#fde047');
      rimGrad.addColorStop(1, '#fb7185');
    } else if (tier === 1) {
      rimGrad.addColorStop(0, '#fef9c3');
      rimGrad.addColorStop(0.5, '#facc15');
      rimGrad.addColorStop(1, '#f59e0b');
    } else {
      rimGrad.addColorStop(0, '#67e8f9');
      rimGrad.addColorStop(0.6, '#38bdf8');
      rimGrad.addColorStop(1, '#facc15');
    }
    ctx.lineWidth = tier === 2 ? 2.2 : tier === 1 ? 1.9 : 1.5;
    ctx.strokeStyle = rimGrad;
    ctx.stroke();

    // Subtle top specular hairline
    ctx.strokeStyle = tier === 2 ? 'rgba(250, 232, 255, 0.42)' : 'rgba(254, 249, 195, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-halfW + 14, -halfH + 1.5);
    ctx.lineTo(halfW - 14, -halfH + 1.5);
    ctx.stroke();

    // Row 1: Tier icon + x{count} + localized combo label
    const rowY = -4.5;
    let cursorX = -contentW / 2;

    const badgeIcon: IconName = tier === 2 ? 'flame' : tier === 1 ? 'sparkles' : 'zap';
    const iconColor = tier === 2 ? '#fde047' : tier === 1 ? '#fde047' : '#38bdf8';
    drawCanvasIcon(ctx, badgeIcon, cursorX + iconSize / 2, rowY, iconSize, iconColor, 2.3);
    cursorX += iconSize + 6;

    ctx.font = countFont;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    if (tier === 2) {
      const txtGrad = ctx.createLinearGradient(0, rowY - 10, 0, rowY + 10);
      txtGrad.addColorStop(0, '#ffffff');
      txtGrad.addColorStop(0.55, '#fef08a');
      txtGrad.addColorStop(1, '#f0abfc');
      ctx.fillStyle = txtGrad;
    } else if (tier === 1) {
      ctx.fillStyle = '#fef08a';
    } else {
      ctx.fillStyle = '#e0f2fe';
    }
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.72)';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.strokeText(countText, cursorX, rowY + 0.5);
    ctx.fillText(countText, cursorX, rowY + 0.5);
    cursorX += countW + 6;

    ctx.font = labelFont;
    ctx.fillStyle = tier === 2 ? '#f5d0fe' : tier === 1 ? '#fde68a' : '#94a3b8';
    ctx.fillText(label, cursorX, rowY + 1.5, 86);

    // Row 2: Thin decaying combo timer bar underneath
    const barW = pillW - 24;
    const barH = 4;
    const barX = -barW / 2;
    const barY = halfH - 9;
    const timerRatio = Math.max(0, Math.min(1, timer / 4.2));

    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 2);
    ctx.fill();

    if (timerRatio > 0.01) {
      const fillGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      if (tier === 2) {
        fillGrad.addColorStop(0, '#f0abfc');
        fillGrad.addColorStop(0.55, '#fde047');
        fillGrad.addColorStop(1, '#fb7185');
      } else if (tier === 1) {
        fillGrad.addColorStop(0, '#fef08a');
        fillGrad.addColorStop(1, '#f59e0b');
      } else {
        fillGrad.addColorStop(0, '#38bdf8');
        fillGrad.addColorStop(1, '#fde047');
      }
      ctx.fillStyle = fillGrad;
      ctx.beginPath();
      ctx.roundRect(barX, barY, Math.max(3, barW * timerRatio), barH, 2);
      ctx.fill();
    }

    // Subtle twinkling milestone corner sparkles for 25x+ blazing magenta-gold fever!
    if (tier === 2) {
      const sp1 = 0.45 + 0.55 * Math.abs(Math.sin(t * 7.2));
      const sp2 = 0.45 + 0.55 * Math.abs(Math.cos(t * 6.4));
      this.drawFourPointStar(-halfW + 4, -halfH + 4, 4.8 * sp1, '#fef08a');
      this.drawFourPointStar(halfW - 4, halfH - 5, 4.2 * sp2, '#f0abfc');
    }

    ctx.restore();
  }

  private drawStageEndFx(engine: GameEngine): void {
    if (this.stageFxMode === 'none') return;
    const ctx = this.ctx;
    const castlePos = engine.getStage().castlePos;
    ctx.save();

    if (this.stageFxMode === 'victory') {
      // Rising firework comet trails
      for (const rk of this.fireworkRockets) {
        const prevP = Math.max(0, rk.progress - 0.18);
        const prevEase = 1 - Math.pow(1 - prevP, 2);
        const px = rk.startX + (rk.targetX - rk.startX) * prevP;
        const py = rk.startY + (rk.targetY - rk.startY) * prevEase;

        const tailGrad = ctx.createLinearGradient(px, py, rk.x, rk.y);
        tailGrad.addColorStop(0, 'rgba(254, 240, 138, 0)');
        tailGrad.addColorStop(1, 'rgba(254, 249, 195, 0.96)');
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 3.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(rk.x, rk.y);
        ctx.stroke();

        // Warm rocket head glow halo
        const rkGlow = ctx.createRadialGradient(rk.x, rk.y, 1, rk.x, rk.y, 16);
        rkGlow.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        rkGlow.addColorStop(0.5, 'rgba(253, 224, 71, 0.45)');
        rkGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = rkGlow;
        ctx.beginPath();
        ctx.arc(rk.x, rk.y, 16, 0, Math.PI * 2);
        ctx.fill();

        this.drawFourPointStar(rk.x, rk.y, 7, '#fef9c3');
      }

      // 1. Punchy detonation radial glow halos behind sparks
      for (const s of this.fireworkSparks) {
        if (s.kind !== 'bloom') continue;
        const a = Math.max(0, s.life / s.maxLife);
        const r = s.size * (0.55 + (1 - a) * 0.65);
        ctx.save();
        ctx.globalAlpha = a * 0.62;
        const bg = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, r);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(0.32, s.color);
        bg.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Festive chrysanthemum burst sparks, rings & glittering stars
      for (const s of this.fireworkSparks) {
        if (s.kind === 'bloom') continue;
        const a = Math.max(0, s.life / s.maxLife);
        if (s.kind === 'ring') {
          const expand = 1 - a;
          ctx.save();
          ctx.globalAlpha = a * 0.72;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 4 * a + 1.4;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * (0.25 + expand * 0.98), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (s.kind === 'star') {
          const twinkle = 0.7 + 0.3 * Math.sin(this.uiAnimTime * 18 + s.twinklePhase);
          ctx.save();
          ctx.globalAlpha = a * twinkle;
          // Soft star glow dot
          ctx.fillStyle = s.color;
          ctx.globalAlpha = a * twinkle * 0.35;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 1.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = a * twinkle;
          this.drawFourPointStar(s.x, s.y, s.size * (0.75 + a * 0.85), s.color);
          ctx.restore();
        } else {
          ctx.save();
          // Outer soft glow streak
          ctx.globalAlpha = a * 0.42;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 1.25 * a + 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 0.07, s.y - s.vy * 0.07);
          ctx.stroke();

          // Crisp hot inner spark streak
          ctx.globalAlpha = a * 0.96;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.62 * a + 1;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 0.06, s.y - s.vy * 0.06);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(1.2, s.size * 0.42 * a), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    } else if (this.stageFxMode === 'defeat') {
      // Smoldering ember furnace glow flickering across the ruined fortress & left battleground flank
      const flicker = 0.78 + 0.22 * Math.sin(this.uiAnimTime * 7.5);
      const ruinGlow = ctx.createRadialGradient(
        castlePos.x - 10,
        castlePos.y - 10,
        18,
        castlePos.x - 10,
        castlePos.y - 10,
        265
      );
      ruinGlow.addColorStop(0, `rgba(249, 115, 22, ${0.44 * flicker})`);
      ruinGlow.addColorStop(0.55, `rgba(185, 28, 28, ${0.24 * flicker})`);
      ruinGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = ruinGlow;
      ctx.fillRect(castlePos.x - 280, castlePos.y - 280, 560, 560);

      // Subtle smoldering left-flank fire glow so both flanks around Defeat modal feel alive
      const leftGlow = ctx.createRadialGradient(160, 560, 12, 160, 560, 210);
      leftGlow.addColorStop(0, `rgba(249, 115, 22, ${0.26 * flicker})`);
      leftGlow.addColorStop(0.6, `rgba(153, 27, 27, ${0.14 * flicker})`);
      leftGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 340, 380, 380);

      // Rising dark smoke plumes first, then bright glowing orange embers on top
      for (const em of this.defeatEmbers) {
        if (em.kind !== 'smoke') continue;
        const frac = 1 - em.life / em.maxLife;
        const alpha = Math.sin(frac * Math.PI) * 0.48;
        if (alpha <= 0.01) continue;
        const sg = ctx.createRadialGradient(em.x, em.y, 2, em.x, em.y, em.size);
        sg.addColorStop(0, `rgba(30, 41, 59, ${alpha})`);
        sg.addColorStop(0.65, `rgba(15, 23, 42, ${alpha * 0.75})`);
        sg.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(em.x, em.y, em.size, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const em of this.defeatEmbers) {
        if (em.kind !== 'ember') continue;
        const frac = 1 - em.life / em.maxLife;
        const pulse = 0.68 + 0.32 * Math.sin(this.uiAnimTime * 14 + em.phase);
        const alpha = Math.sin(frac * Math.PI) * pulse;
        if (alpha <= 0.02) continue;

        // Warm glowing ember halo
        ctx.fillStyle = `rgba(251, 146, 60, ${alpha * 0.48})`;
        ctx.beginPath();
        ctx.arc(em.x, em.y, em.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Crisp glowing cinder streak
        ctx.strokeStyle = em.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = em.size * 0.85;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(em.x, em.y);
        ctx.lineTo(em.x - em.vx * 0.065, em.y - em.vy * 0.065);
        ctx.stroke();

        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(em.x, em.y, em.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    ctx.restore();
  }

  private drawHealthBar(x: number, y: number, w: number, ratio: number, fill: string): void {
    const ctx = this.ctx;
    const h = 6;
    const clamped = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.beginPath();
    ctx.roundRect(x - w / 2 - 1.5, y - 1.5, w + 3, h + 3, 2.5);
    ctx.fill();

    if (clamped > 0) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y, w * clamped, h, 1.5);
      ctx.fill();
      // Subtle top gloss highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.fillRect(x - w / 2, y, w * clamped, 2);
    }
  }

  private drawSpeechBubble(
    speakerX: number,
    anchorY: number,
    text: string,
    bg: string,
    placedBoxes: OverlayBox[],
    borderColor = '#0f172a'
  ): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
    const boxW = Math.min(LOGICAL_W - 20, Math.max(66, Math.ceil(ctx.measureText(text).width) + 18));
    const boxH = 22;

    // Strictly clamp horizontally inside [10 .. LOGICAL_W - 10] and vertically inside [58 .. LOGICAL_H - 12]
    const minX = 10;
    const maxX = LOGICAL_W - 10;
    const minY = 58;
    const maxY = LOGICAL_H - 12;

    const boxLeft = Math.max(minX, Math.min(maxX - boxW, speakerX - boxW / 2));
    let boxTop = Math.max(minY, Math.min(maxY - boxH, anchorY - boxH));

    // Gently nudge vertically if intersecting an already-placed top readout (e.g. Fake Rug pill or Boss bar)
    for (let attempt = 0; attempt < 3; attempt++) {
      const candidate: OverlayBox = {
        x1: boxLeft,
        y1: boxTop,
        x2: boxLeft + boxW,
        y2: boxTop + boxH + 5,
      };
      const hit = placedBoxes.find((b) => boxesOverlap(candidate, b, 3));
      if (!hit) break;
      const aboveTop = hit.y1 - boxH - 8;
      if (aboveTop >= minY) {
        boxTop = aboveTop;
      } else {
        const belowTop = hit.y2 + 6;
        if (belowTop + boxH <= maxY) {
          boxTop = belowTop;
        } else {
          break;
        }
      }
    }

    const boxBottom = boxTop + boxH;
    const boxCenterX = boxLeft + boxW / 2;
    placedBoxes.push({
      x1: boxLeft,
      y1: boxTop,
      x2: boxLeft + boxW,
      y2: boxBottom + 5,
    });

    // Subtle bubble drop shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.roundRect(boxLeft + 1.5, boxTop + 2, boxW, boxH, 7);
    ctx.fill();

    ctx.fillStyle = bg;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(boxLeft, boxTop, boxW, boxH, 7);
    ctx.fill();
    ctx.stroke();

    // Comic pointer triangle clamped inside bubble base yet still pointing directly toward the speaker!
    const tailBaseX = Math.max(boxLeft + 12, Math.min(boxLeft + boxW - 12, speakerX));
    const tailTipX = Math.max(minX + 3, Math.min(maxX - 3, Math.max(boxLeft + 4, Math.min(boxLeft + boxW - 4, speakerX))));
    const tailTipY = Math.min(LOGICAL_H - 6, boxBottom + 6);
    ctx.beginPath();
    ctx.moveTo(tailBaseX - 4.5, boxBottom - 1);
    ctx.lineTo(tailTipX, tailTipY);
    ctx.lineTo(tailBaseX + 4.5, boxBottom - 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cover tail top seam cleanly inside rounded rect
    ctx.fillStyle = bg;
    ctx.fillRect(tailBaseX - 5, boxBottom - 3, 10, 3);

    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, boxCenterX, boxTop + boxH / 2);
    ctx.restore();
  }

  private drawFourPointStar(x: number, y: number, r: number, color: string): void {
    const ctx = this.ctx;
    const inner = r * 0.26;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(inner, -inner);
    ctx.lineTo(r, 0);
    ctx.lineTo(inner, inner);
    ctx.lineTo(0, r);
    ctx.lineTo(-inner, inner);
    ctx.lineTo(-r, 0);
    ctx.lineTo(-inner, -inner);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawFivePointStar(x: number, y: number, r: number, fill: string, stroke: string): void {
    const ctx = this.ctx;
    const inner = r * 0.44;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : inner;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawMiniHeart(x: number, y: number, s: number, color: string): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#881337';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.75);
    ctx.bezierCurveTo(-s * 1.25, 0, -s * 1.15, -s * 1.1, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 1.15, -s * 1.1, s * 1.25, 0, 0, s * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}
