export interface SharePosterData {
  kind: 'victory' | 'defeat' | 'endless_over';
  endingId?: 'saint' | 'unhinged' | 'spin';
  dir: 'ltr' | 'rtl';
  stageName: string;
  difficultyLabel: string;
  ironBadgeText?: string; // optional metallic crimson-steel Iron Crest pill beside stage/difficulty
  modeBadgeText?: string; // optional Boss Rush Crown or Daily Challenge date badge beside ironBadgeText
  waveText: string;
  seriesStarsText?: string; // optional e.g. '★ 30/36' or '36 / 36' (Golden Apex Prestige tint when earned > 24, radiant Apex 36★ Crown shimmer at >= 36)
  stars: number; // 0..3
  badgeText: string; // e.g. ending badge or defeat rank
  titleText: string; // big headline
  quoteText: string; // story ending / epilogue quote (1-2 lines)
  metrics: Array<{ label: string; value: string; accent?: 'gold' | 'crimson' | 'purple' | 'cyan' }>; // 4 key stats
  mvpTowerText?: string; // optional post-match MVP tower highlight line below metrics (e.g. 'MVP · 暴论加特林 ⚡')
  relicBadgeText?: string; // optional PR Relic badge rendered cleanly beside MVP pill (100% backward compatible when omitted)
  footerUrl: string; // e.g. 'temu3code.com/game/'
  footerNote: string; // e.g. 'CC0 · Zero Tracking'
  portraitSrc: string; // e.g. './assets/hero-vip.webp' or './assets/hero-rage.webp'
  castleSrc?: string; // optional './assets/castle-t3.webp'
}

type MetricAccent = 'gold' | 'crimson' | 'purple' | 'cyan';
type OutcomeEmblem = 'saint' | 'unhinged' | 'spin' | 'defeat' | 'endless';

interface PosterTheme {
  emblem: OutcomeEmblem;
  bgCenter: string;
  bgMid: string;
  bgEdge: string;
  glowPrimary: string;
  glowSecondary: string;
  accent: string;
  accentBright: string;
  accentDeep: string;
  accentTint: string;
  accentBorder: string;
  goldLight: string;
  goldMid: string;
  goldDark: string;
  titleTop: string;
  titleBottom: string;
  ringGlow: string;
  sparkleColor: string;
  defaultMetricAccent: MetricAccent;
}

interface AccentPalette {
  barStart: string;
  barEnd: string;
  valueColor: string;
  glow: string;
  border: string;
}

const POSTER_W = 1200;
const POSTER_H = 630;
const BRAND_NAME = 'Temu3 Kingdom';
const DEFAULT_FILENAME = 'temu3-kingdom-report.png';

const FONT_DISPLAY =
  '"SF Pro Rounded", "Avenir Next", "Trebuchet MS", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans Arabic", "Segoe UI", system-ui, -apple-system, sans-serif';
const FONT_BODY =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans Arabic", "Segoe UI", system-ui, sans-serif';
const FONT_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "SF Pro Rounded", monospace';

const LTR_ISOLATE_START = '\u2066';
const ISOLATE_END = '\u2069';

const METRIC_PALETTES: Record<MetricAccent, AccentPalette> = {
  gold: {
    barStart: '#fef08a',
    barEnd: '#eab308',
    valueColor: '#fef08a',
    glow: 'rgba(250, 204, 21, 0.22)',
    border: 'rgba(250, 204, 21, 0.34)',
  },
  crimson: {
    barStart: '#fda4af',
    barEnd: '#ef4444',
    valueColor: '#fca5a5',
    glow: 'rgba(244, 63, 94, 0.22)',
    border: 'rgba(248, 113, 113, 0.34)',
  },
  purple: {
    barStart: '#e9d5ff',
    barEnd: '#a855f7',
    valueColor: '#d8b4fe',
    glow: 'rgba(168, 85, 247, 0.24)',
    border: 'rgba(192, 132, 252, 0.34)',
  },
  cyan: {
    barStart: '#a5f3fc',
    barEnd: '#06b6d4',
    valueColor: '#67e8f9',
    glow: 'rgba(34, 211, 238, 0.22)',
    border: 'rgba(56, 189, 248, 0.34)',
  },
};

function resolveTheme(data: SharePosterData): PosterTheme {
  if (data.kind === 'defeat') {
    return {
      emblem: 'defeat',
      bgCenter: '#230d15',
      bgMid: '#130b14',
      bgEdge: '#07060a',
      glowPrimary: 'rgba(239, 68, 68, 0.30)',
      glowSecondary: 'rgba(245, 158, 11, 0.14)',
      accent: '#f87171',
      accentBright: '#fecaca',
      accentDeep: '#991b1b',
      accentTint: 'rgba(127, 29, 29, 0.42)',
      accentBorder: 'rgba(248, 113, 113, 0.62)',
      goldLight: '#fde68a',
      goldMid: '#d97706',
      goldDark: '#78350f',
      titleTop: '#ffffff',
      titleBottom: '#fecaca',
      ringGlow: 'rgba(239, 68, 68, 0.34)',
      sparkleColor: '#fca5a5',
      defaultMetricAccent: 'crimson',
    };
  }

  if (data.kind === 'endless_over') {
    return {
      emblem: 'endless',
      bgCenter: '#0a1f33',
      bgMid: '#0a1524',
      bgEdge: '#050911',
      glowPrimary: 'rgba(6, 182, 212, 0.30)',
      glowSecondary: 'rgba(56, 189, 248, 0.16)',
      accent: '#22d3ee',
      accentBright: '#cffafe',
      accentDeep: '#0e7490',
      accentTint: 'rgba(8, 51, 68, 0.56)',
      accentBorder: 'rgba(34, 211, 238, 0.62)',
      goldLight: '#fef08a',
      goldMid: '#eab308',
      goldDark: '#92400e',
      titleTop: '#ffffff',
      titleBottom: '#bae6fd',
      ringGlow: 'rgba(34, 211, 238, 0.34)',
      sparkleColor: '#67e8f9',
      defaultMetricAccent: 'cyan',
    };
  }

  if (data.endingId === 'saint') {
    return {
      emblem: 'saint',
      bgCenter: '#0b2421',
      bgMid: '#0b1820',
      bgEdge: '#060a10',
      glowPrimary: 'rgba(16, 185, 129, 0.30)',
      glowSecondary: 'rgba(250, 204, 21, 0.18)',
      accent: '#34d399',
      accentBright: '#d1fae5',
      accentDeep: '#047857',
      accentTint: 'rgba(6, 78, 59, 0.54)',
      accentBorder: 'rgba(52, 211, 153, 0.66)',
      goldLight: '#fef9c3',
      goldMid: '#facc15',
      goldDark: '#a16207',
      titleTop: '#ffffff',
      titleBottom: '#d1fae5',
      ringGlow: 'rgba(52, 211, 153, 0.34)',
      sparkleColor: '#fde047',
      defaultMetricAccent: 'gold',
    };
  }

  if (data.endingId === 'unhinged') {
    return {
      emblem: 'unhinged',
      bgCenter: '#201033',
      bgMid: '#150d24',
      bgEdge: '#07060d',
      glowPrimary: 'rgba(168, 85, 247, 0.32)',
      glowSecondary: 'rgba(244, 63, 94, 0.22)',
      accent: '#c084fc',
      accentBright: '#f3e8ff',
      accentDeep: '#7e22ce',
      accentTint: 'rgba(88, 28, 135, 0.50)',
      accentBorder: 'rgba(192, 132, 252, 0.66)',
      goldLight: '#fef08a',
      goldMid: '#f59e0b',
      goldDark: '#92400e',
      titleTop: '#ffffff',
      titleBottom: '#f5d0fe',
      ringGlow: 'rgba(192, 132, 252, 0.36)',
      sparkleColor: '#fb7185',
      defaultMetricAccent: 'purple',
    };
  }

  // Default victory: 'spin' (warm gold-amber)
  return {
    emblem: 'spin',
    bgCenter: '#231b12',
    bgMid: '#131624',
    bgEdge: '#070a12',
    glowPrimary: 'rgba(250, 204, 21, 0.28)',
    glowSecondary: 'rgba(249, 115, 22, 0.18)',
    accent: '#fde047',
    accentBright: '#fef9c3',
    accentDeep: '#b45309',
    accentTint: 'rgba(120, 53, 15, 0.44)',
    accentBorder: 'rgba(250, 204, 21, 0.68)',
    goldLight: '#fef9c3',
    goldMid: '#facc15',
    goldDark: '#a16207',
    titleTop: '#ffffff',
    titleBottom: '#fef08a',
    ringGlow: 'rgba(250, 204, 21, 0.34)',
    sparkleColor: '#fde047',
    defaultMetricAccent: 'gold',
  };
}

function isolateLtr(text: string): string {
  return `${LTR_ISOLATE_START}${text}${ISOLATE_END}`;
}

function isSafeLocalSrc(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/') || trimmed.startsWith('blob:')) return true;
  if (/^https?:\/\//i.test(trimmed)) {
    if (typeof window === 'undefined' || !window.location) return false;
    try {
      const parsed = new URL(trimmed, window.location.href);
      return parsed.origin === window.location.origin;
    } catch {
      return false;
    }
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return false;
  return true;
}

function loadLocalImage(src?: string): Promise<HTMLImageElement | null> {
  if (!src || !isSafeLocalSrc(src) || typeof Image === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    let settled = false;
    const img = new Image();
    img.decoding = 'async';
    const done = (result: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(result);
    };
    const timer = setTimeout(() => done(null), 2500);
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        done(img);
      } else {
        done(null);
      }
    };
    img.onerror = () => done(null);
    try {
      img.src = src;
    } catch {
      done(null);
    }
  });
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function isCjkOrBreakableChar(ch: string): boolean {
  const code = ch.codePointAt(0);
  if (code === undefined) return false;
  return (
    (code >= 0x2e80 && code <= 0x2eff) || // CJK Radicals Supplement
    (code >= 0x3000 && code <= 0x303f) || // CJK Symbols & Punctuation
    (code >= 0x3040 && code <= 0x309f) || // Hiragana
    (code >= 0x30a0 && code <= 0x30ff) || // Katakana
    (code >= 0x3400 && code <= 0x4dbf) || // CJK Extension A
    (code >= 0x4e00 && code <= 0x9fff) || // CJK Unified Ideographs
    (code >= 0xac00 && code <= 0xd7af) || // Hangul Syllables
    (code >= 0xf900 && code <= 0xfaff) || // CJK Compatibility Ideographs
    (code >= 0xff00 && code <= 0xffef) || // Halfwidth & Fullwidth Forms
    (code >= 0x20000 && code <= 0x2ebef) // CJK Extensions B-F
  );
}

const NO_LINE_START = new Set(
  Array.from('。、，．！？：；）》」』】〉》”’…—·.,!?;:)]}%‰°')
);
const NO_LINE_END = new Set(Array.from('（《「『【〈《“‘([{'));

function splitGraphemes(text: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locales?: string | string[],
      options?: { granularity?: 'grapheme' | 'word' | 'sentence' }
    ) => { segment(input: string): Iterable<{ segment: string }> };
  };
  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    try {
      const seg = new IntlWithSegmenter.Segmenter(undefined, { granularity: 'grapheme' });
      const out: string[] = [];
      for (const item of seg.segment(text)) {
        out.push(item.segment);
      }
      return out;
    } catch {
      // Fallback below
    }
  }
  return Array.from(text);
}

function tokenizeParagraph(paragraph: string): string[] {
  const chars = splitGraphemes(paragraph.replace(/\s+/g, ' ').trim());
  const rawTokens: string[] = [];
  let buffer = '';

  const flushBuffer = () => {
    if (buffer) {
      rawTokens.push(buffer);
      buffer = '';
    }
  };

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === ' ') {
      flushBuffer();
      if (rawTokens.length > 0 && rawTokens[rawTokens.length - 1] !== ' ') {
        rawTokens.push(' ');
      }
      continue;
    }

    if (isCjkOrBreakableChar(ch)) {
      flushBuffer();
      rawTokens.push(ch);
      continue;
    }

    buffer += ch;
    if ((ch === '-' || ch === '/') && i + 1 < chars.length && chars[i + 1] !== ' ') {
      flushBuffer();
    }
  }
  flushBuffer();

  // Merge punctuation that should stay attached to neighbors (kinsoku basics)
  const merged: string[] = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const tok = rawTokens[i];
    if (tok !== ' ' && NO_LINE_START.has(tok) && merged.length > 0 && merged[merged.length - 1] !== ' ') {
      merged[merged.length - 1] += tok;
      continue;
    }
    if (tok !== ' ' && NO_LINE_END.has(tok) && i + 1 < rawTokens.length && rawTokens[i + 1] !== ' ') {
      rawTokens[i + 1] = tok + rawTokens[i + 1];
      continue;
    }
    merged.push(tok);
  }
  return merged;
}

function truncateLineWithEllipsis(
  ctx: CanvasRenderingContext2D,
  line: string,
  maxWidth: number
): string {
  const ellipsis = '…';
  const trimmed = line.trimEnd();
  if (ctx.measureText(trimmed + ellipsis).width <= maxWidth) {
    return trimmed + ellipsis;
  }
  const graphemes = splitGraphemes(trimmed);
  while (graphemes.length > 0) {
    graphemes.pop();
    const candidate = graphemes.join('').trimEnd() + ellipsis;
    if (ctx.measureText(candidate).width <= maxWidth) {
      return candidate;
    }
  }
  return ellipsis;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): { lines: string[]; truncated: boolean } {
  const cleaned = text.trim();
  if (!cleaned) return { lines: [], truncated: false };

  const paragraphs = cleaned.split(/\r?\n/);
  const lines: string[] = [];
  let truncated = false;

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx++) {
    const para = paragraphs[pIdx].trim();
    if (!para) continue;
    const tokens = tokenizeParagraph(para);
    let current = '';

    for (let tIdx = 0; tIdx < tokens.length; tIdx++) {
      const tok = tokens[tIdx];
      if (!current && tok === ' ') continue;

      const candidate = current + tok;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
        continue;
      }

      if (current.trim().length > 0) {
        lines.push(current.trimEnd());
        if (lines.length >= maxLines) {
          lines[maxLines - 1] = truncateLineWithEllipsis(ctx, lines[maxLines - 1], maxWidth);
          return { lines, truncated: true };
        }
        current = tok === ' ' ? '' : tok;
        // Handle single token wider than maxWidth on fresh line
        if (current && ctx.measureText(current).width > maxWidth) {
          const splitResult = breakLongToken(ctx, current, maxWidth, lines, maxLines);
          if (splitResult.hitLimit) return { lines, truncated: true };
          current = splitResult.remainder;
        }
      } else {
        // Single token wider than maxWidth on empty line
        const splitResult = breakLongToken(ctx, tok, maxWidth, lines, maxLines);
        if (splitResult.hitLimit) return { lines, truncated: true };
        current = splitResult.remainder;
      }
    }

    if (current.trim().length > 0) {
      lines.push(current.trimEnd());
      if (lines.length >= maxLines) {
        const hasMoreParagraphs = paragraphs.slice(pIdx + 1).some((p) => p.trim().length > 0);
        if (hasMoreParagraphs) {
          lines[maxLines - 1] = truncateLineWithEllipsis(ctx, lines[maxLines - 1], maxWidth);
          truncated = true;
        }
        return { lines: lines.slice(0, maxLines), truncated };
      }
    }
  }

  return { lines, truncated };
}

function breakLongToken(
  ctx: CanvasRenderingContext2D,
  token: string,
  maxWidth: number,
  lines: string[],
  maxLines: number
): { remainder: string; hitLimit: boolean } {
  const graphemes = splitGraphemes(token);
  let piece = '';
  for (let i = 0; i < graphemes.length; i++) {
    const ch = graphemes[i];
    const next = piece + ch;
    if (ctx.measureText(next).width <= maxWidth || piece.length === 0) {
      piece = next;
    } else {
      lines.push(piece);
      if (lines.length >= maxLines) {
        lines[maxLines - 1] = truncateLineWithEllipsis(ctx, lines[maxLines - 1], maxWidth);
        return { remainder: '', hitLimit: true };
      }
      piece = ch;
    }
  }
  return { remainder: piece, hitLimit: false };
}

function fitSingleLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  weight: number | string,
  family: string,
  maxSize: number,
  minSize: number
): { text: string; fontSize: number; width: number } {
  const clean = text.replace(/\s+/g, ' ').trim();
  let size = maxSize;
  while (size >= minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    const width = ctx.measureText(clean).width;
    if (width <= maxWidth) {
      return { text: clean, fontSize: size, width };
    }
    size -= 0.5;
  }
  ctx.font = `${weight} ${minSize}px ${family}`;
  const truncated = truncateLineWithEllipsis(ctx, clean, maxWidth);
  return { text: truncated, fontSize: minSize, width: ctx.measureText(truncated).width };
}

function fitWrappedBlock(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
  weight: number | string,
  family: string,
  maxSize: number,
  minSize: number,
  step = 1.5
): { lines: string[]; fontSize: number; truncated: boolean } {
  let size = maxSize;
  while (size >= minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    const wrapped = wrapText(ctx, text, maxWidth, maxLines);
    if (!wrapped.truncated) {
      return { lines: wrapped.lines, fontSize: size, truncated: false };
    }
    size -= step;
  }
  ctx.font = `${weight} ${minSize}px ${family}`;
  const finalWrapped = wrapText(ctx, text, maxWidth, maxLines);
  return { lines: finalWrapped.lines, fontSize: minSize, truncated: finalWrapped.truncated };
}

function drawBackground(
  ctx: CanvasRenderingContext2D,
  theme: PosterTheme,
  isRtl: boolean,
  castleImg: HTMLImageElement | null
): void {
  // Base rich radial slate/navy backdrop
  const focalX = isRtl ? POSTER_W * 0.72 : POSTER_W * 0.28;
  const baseGrad = ctx.createRadialGradient(
    focalX,
    POSTER_H * 0.44,
    36,
    POSTER_W * 0.5,
    POSTER_H * 0.5,
    POSTER_W * 0.78
  );
  baseGrad.addColorStop(0, theme.bgCenter);
  baseGrad.addColorStop(0.55, theme.bgMid);
  baseGrad.addColorStop(1, theme.bgEdge);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  // Atmospheric accent glow behind character medallion
  const portraitGlowX = isRtl ? 994 : 206;
  const g1 = ctx.createRadialGradient(portraitGlowX, 305, 16, portraitGlowX, 305, 360);
  g1.addColorStop(0, theme.glowPrimary);
  g1.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  // Secondary complementary glow toward opposite corner
  const secondGlowX = isRtl ? 210 : 990;
  const g2 = ctx.createRadialGradient(secondGlowX, 175, 10, secondGlowX, 175, 430);
  g2.addColorStop(0, theme.glowSecondary);
  g2.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  // Subtle editorial dot matrix texture inside inner frame
  ctx.save();
  roundRectPath(ctx, 26, 26, POSTER_W - 52, POSTER_H - 52, 14);
  ctx.clip();

  ctx.fillStyle = 'rgba(226, 232, 240, 0.032)';
  for (let y = 44; y < POSTER_H - 36; y += 26) {
    for (let x = 44; x < POSTER_W - 36; x += 26) {
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  // Subtle decorative castle watermark (right in LTR, left in RTL)
  if (castleImg) {
    const targetH = 384;
    const scale = targetH / castleImg.naturalHeight;
    const drawW = castleImg.naturalWidth * scale;
    const drawH = targetH;
    const drawY = 122;
    ctx.save();
    ctx.globalAlpha = 0.11;
    if (isRtl) {
      ctx.translate(215, drawY + drawH / 2);
      ctx.scale(-1, 1);
      ctx.drawImage(castleImg, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.drawImage(castleImg, POSTER_W - drawW + 22, drawY, drawW, drawH);
    }
    ctx.restore();

    // Soft readability veil over castle watermark so foreground typography stays crisp
    const scrimGrad = isRtl
      ? ctx.createLinearGradient(26, 0, 440, 0)
      : ctx.createLinearGradient(POSTER_W - 26, 0, POSTER_W - 440, 0);
    scrimGrad.addColorStop(0, 'rgba(6, 10, 18, 0.12)');
    scrimGrad.addColorStop(0.55, 'rgba(6, 10, 18, 0.48)');
    scrimGrad.addColorStop(1, 'rgba(6, 10, 18, 0)');
    ctx.fillStyle = scrimGrad;
    ctx.fillRect(26, 26, POSTER_W - 52, POSTER_H - 52);
  }

  // Delicate deterministic starlight sparkles
  const sparkles: Array<[number, number, number, number]> = [
    [isRtl ? 792 : 408, 128, 4.5, 0.45],
    [isRtl ? 1120 : 80, 128, 5, 0.52],
    [isRtl ? 866 : 334, 152, 3.5, 0.38],
    [isRtl ? 1118 : 82, 492, 3.5, 0.34],
    [isRtl ? 96 : 1104, 118, 4, 0.34],
    [isRtl ? 172 : 1028, 224, 3, 0.24],
    [isRtl ? 856 : 344, 468, 4, 0.36],
  ];
  for (const [sx, sy, sr, alpha] of sparkles) {
    drawFourPointSparkle(ctx, sx, sy, sr, theme.sparkleColor, alpha);
  }

  // Subtle top/bottom vignette for depth
  const vig = ctx.createRadialGradient(
    POSTER_W / 2,
    POSTER_H / 2,
    POSTER_H * 0.42,
    POSTER_W / 2,
    POSTER_H / 2,
    POSTER_W * 0.65
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(2, 4, 10, 0.44)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);

  ctx.restore();
}

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
  alpha: number
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx, cy, cx + r, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + r);
  ctx.quadraticCurveTo(cx, cy, cx - r, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDoubleGoldFrame(ctx: CanvasRenderingContext2D, theme: PosterTheme): void {
  // Metallic outer frame gradient
  const goldGrad = ctx.createLinearGradient(18, 18, POSTER_W - 18, POSTER_H - 18);
  goldGrad.addColorStop(0, theme.goldLight);
  goldGrad.addColorStop(0.24, theme.goldMid);
  goldGrad.addColorStop(0.5, theme.goldDark);
  goldGrad.addColorStop(0.76, theme.goldMid);
  goldGrad.addColorStop(1, theme.goldLight);

  // Outer frame
  ctx.save();
  roundRectPath(ctx, 18, 18, POSTER_W - 36, POSTER_H - 36, 20);
  ctx.lineWidth = 2;
  ctx.strokeStyle = goldGrad;
  ctx.stroke();

  // Inner subtle hairline frame
  roundRectPath(ctx, 26, 26, POSTER_W - 52, POSTER_H - 52, 14);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.30)';
  ctx.stroke();

  // Top & bottom center ornamental accent bars
  const barW = 148;
  const barX = (POSTER_W - barW) / 2;
  const topBarGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  topBarGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
  topBarGrad.addColorStop(0.5, theme.goldLight);
  topBarGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = topBarGrad;
  ctx.fillRect(barX, 17, barW, 2.5);
  ctx.fillRect(barX, POSTER_H - 19.5, barW, 2.5);

  // Precision corner ticks & diamond rivets
  const corners: Array<{ x: number; y: number; dx: number; dy: number }> = [
    { x: 32, y: 32, dx: 1, dy: 1 },
    { x: POSTER_W - 32, y: 32, dx: -1, dy: 1 },
    { x: 32, y: POSTER_H - 32, dx: 1, dy: -1 },
    { x: POSTER_W - 32, y: POSTER_H - 32, dx: -1, dy: -1 },
  ];
  const tickLen = 20;
  ctx.strokeStyle = theme.goldLight;
  ctx.lineWidth = 1.75;
  ctx.lineCap = 'round';
  ctx.fillStyle = theme.goldLight;

  for (const c of corners) {
    ctx.beginPath();
    ctx.moveTo(c.x, c.y + c.dy * tickLen);
    ctx.lineTo(c.x, c.y);
    ctx.lineTo(c.x + c.dx * tickLen, c.y);
    ctx.stroke();

    // Small diamond rivet inside corner
    const rx = c.x + c.dx * 7;
    const ry = c.y + c.dy * 7;
    ctx.beginPath();
    ctx.moveTo(rx, ry - 2.6);
    ctx.lineTo(rx + 2.6, ry);
    ctx.lineTo(rx, ry + 2.6);
    ctx.lineTo(rx - 2.6, ry);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawMiniCastleIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string
): void {
  const s = size / 16;
  ctx.save();
  ctx.translate(cx - 8 * s, cy - 8 * s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(2 * s, 14 * s);
  ctx.lineTo(2 * s, 4 * s);
  ctx.lineTo(4.5 * s, 4 * s);
  ctx.lineTo(4.5 * s, 6.2 * s);
  ctx.lineTo(6.7 * s, 6.2 * s);
  ctx.lineTo(6.7 * s, 3.5 * s);
  ctx.lineTo(9.3 * s, 3.5 * s);
  ctx.lineTo(9.3 * s, 6.2 * s);
  ctx.lineTo(11.5 * s, 6.2 * s);
  ctx.lineTo(11.5 * s, 4 * s);
  ctx.lineTo(14 * s, 4 * s);
  ctx.lineTo(14 * s, 14 * s);
  ctx.closePath();
  ctx.fill();

  // Castle gate arch cutout
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(8 * s, 11.4 * s, 2 * s, Math.PI, 0, false);
  ctx.lineTo(10 * s, 14.1 * s);
  ctx.lineTo(6 * s, 14.1 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawWaveSparkIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string
): void {
  const r = size * 0.45;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + r * 0.2);
  ctx.lineTo(cx - r * 0.35, cy - r * 0.7);
  ctx.lineTo(cx + r * 0.2, cy + r * 0.65);
  ctx.lineTo(cx + r, cy - r * 0.3);
  ctx.stroke();
  ctx.restore();
}

function drawMiniIronCrestIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
): void {
  const r = size * 0.48;
  ctx.save();
  ctx.translate(cx, cy);

  // Forged steel shield silhouette
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.84, -r * 0.62);
  ctx.lineTo(r * 0.74, r * 0.16);
  ctx.quadraticCurveTo(0, r * 0.96, 0, r);
  ctx.quadraticCurveTo(0, r * 0.96, -r * 0.74, r * 0.16);
  ctx.lineTo(-r * 0.84, -r * 0.62);
  ctx.closePath();

  const fill = ctx.createLinearGradient(-r, -r, r, r);
  fill.addColorStop(0, '#f1f5f9');
  fill.addColorStop(0.45, '#94a3b8');
  fill.addColorStop(1, '#475569');
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = '#fecaca';
  ctx.stroke();

  // Inner crimson emblem chevron
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.54);
  ctx.lineTo(r * 0.44, -r * 0.28);
  ctx.lineTo(r * 0.36, r * 0.14);
  ctx.lineTo(0, r * 0.56);
  ctx.lineTo(-r * 0.36, r * 0.14);
  ctx.lineTo(-r * 0.44, -r * 0.28);
  ctx.closePath();
  ctx.fillStyle = '#dc2626';
  ctx.fill();

  // Crisp steel specular pinpoint
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, -r * 0.12, Math.max(1.1, r * 0.16), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMiniCrownIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
): void {
  const s = size * 0.48;
  ctx.save();
  ctx.translate(cx, cy);

  const grad = ctx.createLinearGradient(0, -s, 0, s);
  grad.addColorStop(0, '#fef9c3');
  grad.addColorStop(0.5, '#facc15');
  grad.addColorStop(1, '#d97706');
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.1;
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(-s * 0.92, s * 0.52);
  ctx.lineTo(-s * 0.82, -s * 0.45);
  ctx.lineTo(-s * 0.34, s * 0.04);
  ctx.lineTo(0, -s * 0.72);
  ctx.lineTo(s * 0.34, s * 0.04);
  ctx.lineTo(s * 0.82, -s * 0.45);
  ctx.lineTo(s * 0.92, s * 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.fillRect(-s * 0.86, s * 0.62, s * 1.72, Math.max(1.6, s * 0.22));
  ctx.restore();
}

function drawMiniRelicGemIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
): void {
  const r = size * 0.48;
  ctx.save();
  ctx.translate(cx, cy);

  // Outer faceted amethyst-gold relic gem silhouette
  const gemGrad = ctx.createLinearGradient(-r, -r, r, r);
  gemGrad.addColorStop(0, '#fae8ff');
  gemGrad.addColorStop(0.42, '#c084fc');
  gemGrad.addColorStop(0.78, '#a855f7');
  gemGrad.addColorStop(1, '#facc15');
  ctx.fillStyle = gemGrad;
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.15;
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.86, -r * 0.2);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.86, -r * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Upper bright specular crown facet
  ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.86);
  ctx.lineTo(r * 0.44, -r * 0.2);
  ctx.lineTo(-r * 0.44, -r * 0.2);
  ctx.closePath();
  ctx.fill();

  // Horizontal waist crease line
  ctx.strokeStyle = 'rgba(254, 249, 195, 0.72)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(-r * 0.72, -r * 0.2);
  ctx.lineTo(r * 0.72, -r * 0.2);
  ctx.stroke();

  ctx.restore();
}

function drawMiniCalendarIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
): void {
  const r = size * 0.46;
  ctx.save();
  ctx.translate(cx, cy);

  // Calendar frame
  roundRectPath(ctx, -r, -r * 0.8, r * 2, r * 1.75, 2.2);
  ctx.fillStyle = '#082f49';
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = '#67e8f9';
  ctx.stroke();

  // Header strip
  roundRectPath(ctx, -r + 0.5, -r * 0.78, r * 2 - 1, r * 0.56, 1.5);
  ctx.fillStyle = '#38bdf8';
  ctx.fill();

  // Top binding pins
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-r * 0.42, -r * 1.02);
  ctx.lineTo(-r * 0.42, -r * 0.56);
  ctx.moveTo(r * 0.42, -r * 1.02);
  ctx.lineTo(r * 0.42, -r * 0.56);
  ctx.stroke();

  // Crisp golden spark dot marking today's challenge
  drawFourPointSparkle(ctx, 0, r * 0.34, r * 0.42, '#fde047', 1);
  ctx.restore();
}

function drawTopPillRow(
  ctx: CanvasRenderingContext2D,
  data: SharePosterData,
  theme: PosterTheme,
  isRtl: boolean
): void {
  const rowY = 46;
  const pillH = 36;
  const safeLeft = 54;
  const safeRight = POSTER_W - 54;
  const totalW = safeRight - safeLeft;

  const cleanModeBadge = (data.modeBadgeText ?? '').trim();
  const cleanIronBadge = (data.ironBadgeText ?? '').trim();
  const rawSeriesStars = (data.seriesStarsText ?? '').trim();
  const cleanSeriesStars = rawSeriesStars.replace(/^[★☆⭐]\s*/, '').trim();
  const activeOptionalCount =
    (cleanModeBadge ? 1 : 0) + (cleanIronBadge ? 1 : 0) + (cleanSeriesStars ? 1 : 0);
  const gap = activeOptionalCount >= 3 ? 9 : 12;

  // 1. Measure Brand Pill ("Temu3 Kingdom")
  ctx.save();
  ctx.direction = 'ltr';
  ctx.font = `800 14.5px ${FONT_DISPLAY}`;
  const brandTextW = ctx.measureText(BRAND_NAME).width;
  const brandIconW = 20;
  const brandW = Math.ceil(16 + brandIconW + 7 + brandTextW + 16);

  // 2. Measure Wave Pill
  ctx.direction = data.dir;
  const waveMaxW = activeOptionalCount >= 3 ? 190 : 240;
  const waveFit = fitSingleLine(ctx, data.waveText, waveMaxW, 800, FONT_DISPLAY, 13.5, 10.5);
  const waveW = Math.ceil(14 + 16 + 7 + waveFit.width + 15);

  // 2a. Optional Mode Badge Pill (Boss Rush Crown or Daily Challenge Date, 100% backward compatible when omitted)
  const isDailyModeBadge =
    cleanModeBadge.length > 0 &&
    (/\d{4}[-/.]\d{2}[-/.]\d{2}/.test(cleanModeBadge) ||
      /daily|今日|每日|днев|quotid|diari|tägl|günl|harian|hàng ngày/i.test(cleanModeBadge));
  let modeW = 0;
  let modeFit: { text: string; fontSize: number; width: number } | null = null;
  if (cleanModeBadge) {
    ctx.direction = data.dir;
    const modeCap = activeOptionalCount >= 3 ? 164 : 186;
    modeFit = fitSingleLine(ctx, cleanModeBadge, modeCap, 800, FONT_DISPLAY, 13, 9.8);
    modeW = Math.ceil(13 + 15 + 6 + modeFit.width + 14);
  }

  // 2b. Optional Iron Mode Crest Pill beside Stage + Difficulty (100% backward compatible when omitted)
  let ironW = 0;
  let ironFit: { text: string; fontSize: number; width: number } | null = null;
  if (cleanIronBadge) {
    ctx.direction = data.dir;
    const ironCap = activeOptionalCount >= 3 ? 128 : 152;
    ironFit = fitSingleLine(ctx, cleanIronBadge, ironCap, 800, FONT_DISPLAY, 13, 9.8);
    ironW = Math.ceil(13 + 15 + 6 + ironFit.width + 14);
  }

  // 2c. Optional Series Stars Progress Pill (e.g. "★ 28/36" or "36 / 36", golden Apex Prestige tint when > 24, extra-radiant Apex 36★ Crown shimmer at >= 36!)
  const seriesStarMatch = cleanSeriesStars.match(/(\d+)\s*\/\s*(\d+)/);
  const earnedSeriesStars = seriesStarMatch ? parseInt(seriesStarMatch[1], 10) : 0;
  const isApexPrestigeStars = Number.isFinite(earnedSeriesStars) && earnedSeriesStars > 24;
  const isApex36Crown = Number.isFinite(earnedSeriesStars) && earnedSeriesStars >= 36;
  let seriesW = 0;
  let seriesFit: { text: string; fontSize: number; width: number } | null = null;
  if (cleanSeriesStars) {
    ctx.direction = 'ltr';
    const seriesCap = activeOptionalCount >= 3 ? 124 : 152;
    seriesFit = fitSingleLine(
      ctx,
      isolateLtr(cleanSeriesStars),
      seriesCap,
      800,
      FONT_DISPLAY,
      13.5,
      10
    );
    seriesW = Math.ceil(
      13 + (isApex36Crown ? 31 : 15) + 6 + seriesFit.width + (isApex36Crown ? 22 : isApexPrestigeStars ? 18 : 14)
    );
  }

  // 3. Stage & Difficulty Pill occupies remaining space (gracefully fit with zero collision!)
  const stageDiffRaw = [data.stageName.trim(), data.difficultyLabel.trim()]
    .filter(Boolean)
    .join(' · ');
  const modeBudget = modeW > 0 ? modeW + gap : 0;
  const ironBudget = ironW > 0 ? ironW + gap : 0;
  const seriesBudget = seriesW > 0 ? seriesW + gap : 0;
  const remainingForStage =
    totalW - brandW - waveW - modeBudget - ironBudget - seriesBudget - gap * 2;
  const maxStageW = Math.max(96, remainingForStage);
  ctx.direction = data.dir;
  const stageFit = fitSingleLine(
    ctx,
    stageDiffRaw,
    Math.max(66, maxStageW - 30),
    700,
    FONT_BODY,
    13.5,
    10
  );
  const stageW = Math.min(maxStageW, Math.ceil(stageFit.width + 30));

  // Positions mirrored cleanly for RTL
  const brandX = isRtl ? safeRight - brandW : safeLeft;
  const stageX = isRtl ? brandX - gap - stageW : brandX + brandW + gap;
  const afterStageEdge = stageFit.text
    ? isRtl
      ? stageX - gap
      : stageX + stageW + gap
    : isRtl
      ? brandX - gap
      : brandX + brandW + gap;
  const modeX = isRtl ? afterStageEdge - modeW : afterStageEdge;
  const afterModeEdge =
    modeW > 0 ? (isRtl ? modeX - gap : modeX + modeW + gap) : afterStageEdge;
  const ironX = isRtl ? afterModeEdge - ironW : afterModeEdge;
  const afterIronEdge =
    ironW > 0 ? (isRtl ? ironX - gap : ironX + ironW + gap) : afterModeEdge;
  const seriesX = isRtl ? afterIronEdge - seriesW : afterIronEdge;
  const waveX = isRtl ? safeLeft : safeRight - waveW;

  // Draw Brand Pill
  roundRectPath(ctx, brandX, rowY, brandW, pillH, pillH / 2);
  const brandGrad = ctx.createLinearGradient(brandX, rowY, brandX, rowY + pillH);
  brandGrad.addColorStop(0, 'rgba(30, 41, 59, 0.94)');
  brandGrad.addColorStop(1, 'rgba(15, 23, 42, 0.96)');
  ctx.fillStyle = brandGrad;
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.58)';
  ctx.stroke();

  const brandIconCx = brandX + 16 + 8;
  drawMiniCastleIcon(ctx, brandIconCx, rowY + pillH / 2, 15, theme.goldLight);
  ctx.direction = 'ltr';
  ctx.font = `800 14.5px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#fef9c3';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(BRAND_NAME, brandX + 16 + brandIconW + 5, rowY + pillH / 2 + 0.5);

  // Draw Stage + Difficulty Pill
  if (stageFit.text) {
    roundRectPath(ctx, stageX, rowY, stageW, pillH, pillH / 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.stroke();

    ctx.direction = data.dir;
    ctx.font = `700 ${stageFit.fontSize}px ${FONT_BODY}`;
    ctx.fillStyle = '#dbe4f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(stageFit.text, stageX + stageW / 2, rowY + pillH / 2 + 0.5);
  }

  // Draw Optional Mode Badge Pill (Boss Rush Crown or Daily Challenge Date) cleanly beside Stage + Difficulty & Iron Crest
  if (modeFit && modeW > 0) {
    ctx.save();
    ctx.shadowColor = isDailyModeBadge ? 'rgba(56, 189, 248, 0.34)' : 'rgba(250, 204, 21, 0.34)';
    ctx.shadowBlur = 10;
    roundRectPath(ctx, modeX, rowY, modeW, pillH, pillH / 2);
    const modeFill = ctx.createLinearGradient(modeX, rowY, modeX, rowY + pillH);
    if (isDailyModeBadge) {
      modeFill.addColorStop(0, 'rgba(14, 116, 144, 0.90)');
      modeFill.addColorStop(0.45, 'rgba(12, 74, 110, 0.92)');
      modeFill.addColorStop(1, 'rgba(10, 22, 42, 0.96)');
    } else {
      modeFill.addColorStop(0, 'rgba(107, 33, 168, 0.90)');
      modeFill.addColorStop(0.45, 'rgba(88, 28, 135, 0.92)');
      modeFill.addColorStop(1, 'rgba(26, 12, 44, 0.96)');
    }
    ctx.fillStyle = modeFill;
    ctx.fill();
    ctx.shadowBlur = 0;

    const modeBorder = ctx.createLinearGradient(modeX, rowY, modeX + modeW, rowY + pillH);
    if (isDailyModeBadge) {
      modeBorder.addColorStop(0, '#a5f3fc');
      modeBorder.addColorStop(0.45, '#38bdf8');
      modeBorder.addColorStop(0.8, '#fef08a');
      modeBorder.addColorStop(1, '#0284c7');
    } else {
      modeBorder.addColorStop(0, '#fef9c3');
      modeBorder.addColorStop(0.45, '#facc15');
      modeBorder.addColorStop(0.78, '#e9d5ff');
      modeBorder.addColorStop(1, '#d97706');
    }
    ctx.lineWidth = 1.35;
    ctx.strokeStyle = modeBorder;
    ctx.stroke();

    // Subtle specular top hairline
    ctx.beginPath();
    ctx.moveTo(modeX + pillH * 0.45, rowY + 1.5);
    ctx.lineTo(modeX + modeW - pillH * 0.45, rowY + 1.5);
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = isDailyModeBadge
      ? 'rgba(224, 242, 254, 0.38)'
      : 'rgba(254, 249, 195, 0.40)';
    ctx.stroke();

    const modeIconCx = isRtl ? modeX + modeW - 20 : modeX + 20;
    if (isDailyModeBadge) {
      drawMiniCalendarIcon(ctx, modeIconCx, rowY + pillH / 2, 15);
    } else {
      drawMiniCrownIcon(ctx, modeIconCx, rowY + pillH / 2, 15);
    }

    ctx.direction = data.dir;
    ctx.font = `800 ${modeFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = isDailyModeBadge ? '#e0f2fe' : '#fef9c3';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const modeTextX = isRtl ? modeX + modeW - 33 : modeX + 33;
    ctx.fillText(modeFit.text, modeTextX, rowY + pillH / 2 + 0.5);
    ctx.restore();
  }

  // Draw Optional Metallic Crimson-Steel Iron Crest Pill right beside Stage + Difficulty (or Mode Badge)
  if (ironFit && ironW > 0) {
    ctx.save();
    ctx.shadowColor = 'rgba(220, 38, 38, 0.34)';
    ctx.shadowBlur = 10;
    roundRectPath(ctx, ironX, rowY, ironW, pillH, pillH / 2);
    const ironFill = ctx.createLinearGradient(ironX, rowY, ironX, rowY + pillH);
    ironFill.addColorStop(0, 'rgba(71, 85, 105, 0.92)');
    ironFill.addColorStop(0.32, 'rgba(127, 29, 29, 0.90)');
    ironFill.addColorStop(1, 'rgba(28, 13, 20, 0.96)');
    ctx.fillStyle = ironFill;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Brushed steel-crimson metallic border
    const ironBorder = ctx.createLinearGradient(ironX, rowY, ironX + ironW, rowY + pillH);
    ironBorder.addColorStop(0, '#e2e8f0');
    ironBorder.addColorStop(0.45, '#f87171');
    ironBorder.addColorStop(0.75, '#cbd5e1');
    ironBorder.addColorStop(1, '#ef4444');
    ctx.lineWidth = 1.35;
    ctx.strokeStyle = ironBorder;
    ctx.stroke();

    // Subtle steel specular hairline along top rim
    ctx.beginPath();
    ctx.moveTo(ironX + pillH * 0.45, rowY + 1.5);
    ctx.lineTo(ironX + ironW - pillH * 0.45, rowY + 1.5);
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
    ctx.stroke();

    const ironIconCx = isRtl ? ironX + ironW - 20 : ironX + 20;
    drawMiniIronCrestIcon(ctx, ironIconCx, rowY + pillH / 2, 15);

    ctx.direction = data.dir;
    ctx.font = `800 ${ironFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = '#fee2e2';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const ironTextX = isRtl ? ironX + ironW - 33 : ironX + 33;
    ctx.fillText(ironFit.text, ironTextX, rowY + pillH / 2 + 0.5);
    ctx.restore();
  }

  // Draw Optional Series Stars Progress Pill right next to Stage + Difficulty (or Iron Crest)
  if (seriesFit && seriesW > 0) {
    ctx.save();
    if (isApex36Crown) {
      ctx.shadowColor = 'rgba(254, 240, 138, 0.72)';
      ctx.shadowBlur = 18;
    } else if (isApexPrestigeStars) {
      ctx.shadowColor = 'rgba(250, 204, 21, 0.46)';
      ctx.shadowBlur = 12;
    }
    roundRectPath(ctx, seriesX, rowY, seriesW, pillH, pillH / 2);
    const starPillGrad = ctx.createLinearGradient(seriesX, rowY, seriesX, rowY + pillH);
    if (isApex36Crown) {
      // Extra-radiant Apex 36★ Grand Complete Crown gilded royal gradient!
      starPillGrad.addColorStop(0, 'rgba(250, 204, 21, 0.94)');
      starPillGrad.addColorStop(0.32, 'rgba(202, 138, 4, 0.92)');
      starPillGrad.addColorStop(0.68, 'rgba(133, 77, 14, 0.95)');
      starPillGrad.addColorStop(1, 'rgba(54, 28, 6, 0.98)');
    } else if (isApexPrestigeStars) {
      // Radiant Golden Apex Prestige tint for > 24 earned stars (up to 36 / 36!)
      starPillGrad.addColorStop(0, 'rgba(202, 138, 4, 0.80)');
      starPillGrad.addColorStop(0.42, 'rgba(133, 77, 14, 0.88)');
      starPillGrad.addColorStop(1, 'rgba(42, 22, 6, 0.96)');
    } else {
      starPillGrad.addColorStop(0, 'rgba(120, 53, 15, 0.56)');
      starPillGrad.addColorStop(1, 'rgba(30, 20, 12, 0.86)');
    }
    ctx.fillStyle = starPillGrad;
    ctx.fill();
    ctx.shadowBlur = 0;

    if (isApex36Crown) {
      // Diagonal radiant gold-ivory shimmer band clipped cleanly inside the 36★ Crown pill!
      ctx.save();
      roundRectPath(ctx, seriesX, rowY, seriesW, pillH, pillH / 2);
      ctx.clip();
      const shimmerGrad = ctx.createLinearGradient(
        seriesX + seriesW * 0.12,
        rowY,
        seriesX + seriesW * 0.88,
        rowY + pillH
      );
      shimmerGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      shimmerGrad.addColorStop(0.38, 'rgba(255, 253, 232, 0.24)');
      shimmerGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.44)');
      shimmerGrad.addColorStop(0.62, 'rgba(254, 240, 138, 0.22)');
      shimmerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(seriesX, rowY, seriesW, pillH);
      ctx.restore();

      const crownBorder = ctx.createLinearGradient(seriesX, rowY, seriesX + seriesW, rowY + pillH);
      crownBorder.addColorStop(0, '#ffffff');
      crownBorder.addColorStop(0.26, '#fef08a');
      crownBorder.addColorStop(0.52, '#facc15');
      crownBorder.addColorStop(0.76, '#ffffff');
      crownBorder.addColorStop(1, '#f59e0b');
      ctx.lineWidth = 1.9;
      ctx.strokeStyle = crownBorder;
      ctx.stroke();

      // Luminous top specular shimmer hairline
      ctx.beginPath();
      ctx.moveTo(seriesX + pillH * 0.42, rowY + 1.5);
      ctx.lineTo(seriesX + seriesW - pillH * 0.42, rowY + 1.5);
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
      ctx.stroke();
    } else if (isApexPrestigeStars) {
      const apexBorder = ctx.createLinearGradient(seriesX, rowY, seriesX + seriesW, rowY + pillH);
      apexBorder.addColorStop(0, '#fef9c3');
      apexBorder.addColorStop(0.35, '#facc15');
      apexBorder.addColorStop(0.68, '#ffffff');
      apexBorder.addColorStop(1, '#d97706');
      ctx.lineWidth = 1.55;
      ctx.strokeStyle = apexBorder;
      ctx.stroke();

      // Subtle gilded specular top hairline
      ctx.beginPath();
      ctx.moveTo(seriesX + pillH * 0.45, rowY + 1.5);
      ctx.lineTo(seriesX + seriesW - pillH * 0.45, rowY + 1.5);
      ctx.lineWidth = 0.95;
      ctx.strokeStyle = 'rgba(254, 249, 195, 0.58)';
      ctx.stroke();
    } else {
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.62)';
      ctx.stroke();
    }

    if (isApex36Crown) {
      // Gleaming Apex 36★ Crown + radiant star + dual four-point diamond shimmers!
      const crownCx = isRtl ? seriesX + seriesW - 19 : seriesX + 19;
      const starCx = isRtl ? seriesX + seriesW - 36 : seriesX + 36;
      drawMiniCrownIcon(ctx, crownCx, rowY + pillH / 2, 15.5);
      drawVectorStar(ctx, starCx, rowY + pillH / 2, 8.2, true);
      const sp1X = isRtl ? seriesX + 12 : seriesX + seriesW - 12;
      const sp2X = isRtl ? seriesX + seriesW - 8 : seriesX + 8;
      drawFourPointSparkle(ctx, sp1X, rowY + pillH / 2 - 6, 4.8, '#ffffff', 0.96);
      drawFourPointSparkle(ctx, sp1X + (isRtl ? 5 : -5), rowY + pillH / 2 + 6, 3.0, '#fef08a', 0.88);
      drawFourPointSparkle(ctx, sp2X, rowY + 6.5, 3.4, '#fef9c3', 0.9);
    } else {
      const starCx = isRtl ? seriesX + seriesW - 20 : seriesX + 20;
      drawVectorStar(ctx, starCx, rowY + pillH / 2, isApexPrestigeStars ? 8.1 : 7.6, true);
      if (isApexPrestigeStars) {
        // Gleaming Apex 4-point prestige sparkle perched beside the star
        const spX = isRtl ? seriesX + 11 : seriesX + seriesW - 11;
        drawFourPointSparkle(ctx, spX, rowY + pillH / 2 - 5, 3.8, '#fef9c3', 0.92);
      }
    }

    ctx.direction = 'ltr';
    ctx.font = `800 ${seriesFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = isApex36Crown ? '#ffffff' : isApexPrestigeStars ? '#fef9c3' : '#fef08a';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const textInset = isApex36Crown ? 49 : 33;
    const starTextX = isRtl ? seriesX + seriesW - textInset : seriesX + textInset;
    ctx.fillText(seriesFit.text, starTextX, rowY + pillH / 2 + 0.5);
    ctx.restore();
  }

  // Draw Wave Pill
  if (waveFit.text) {
    roundRectPath(ctx, waveX, rowY, waveW, pillH, pillH / 2);
    ctx.fillStyle = theme.accentTint;
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = theme.accentBorder;
    ctx.stroke();

    const waveIconCx = isRtl ? waveX + waveW - 21 : waveX + 21;
    drawWaveSparkIcon(ctx, waveIconCx, rowY + pillH / 2, 14, theme.accentBright);

    ctx.direction = data.dir;
    ctx.font = `800 ${waveFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = theme.accentBright;
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const waveTextX = isRtl ? waveX + waveW - 35 : waveX + 35;
    ctx.fillText(waveFit.text, waveTextX, rowY + pillH / 2 + 0.5);
  }

  ctx.restore();
}

function drawOutcomeCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  emblem: OutcomeEmblem,
  theme: PosterTheme
): void {
  ctx.save();
  ctx.strokeStyle = theme.accentBright;
  ctx.fillStyle = theme.accent;
  ctx.lineWidth = Math.max(1.8, radius * 0.14);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (emblem) {
    case 'saint': {
      // Halo arc + gleaming 4-point star
      ctx.beginPath();
      ctx.ellipse(cx, cy - radius * 0.42, radius * 0.56, radius * 0.22, 0, 0, Math.PI * 2);
      ctx.strokeStyle = theme.goldLight;
      ctx.stroke();

      drawFourPointSparkle(ctx, cx, cy + radius * 0.16, radius * 0.52, theme.accentBright, 1);
      break;
    }
    case 'unhinged': {
      // Electric lightning bolt
      const s = radius * 0.72;
      ctx.beginPath();
      ctx.moveTo(cx + s * 0.18, cy - s);
      ctx.lineTo(cx - s * 0.55, cy + s * 0.08);
      ctx.lineTo(cx + s * 0.04, cy + s * 0.08);
      ctx.lineTo(cx - s * 0.22, cy + s);
      ctx.lineTo(cx + s * 0.58, cy - s * 0.12);
      ctx.lineTo(cx - s * 0.02, cy - s * 0.12);
      ctx.closePath();
      ctx.fillStyle = theme.accentBright;
      ctx.fill();
      break;
    }
    case 'spin': {
      // Gilded 3-peak crown
      const s = radius * 0.68;
      ctx.beginPath();
      ctx.moveTo(cx - s, cy + s * 0.55);
      ctx.lineTo(cx - s * 0.85, cy - s * 0.42);
      ctx.lineTo(cx - s * 0.32, cy + s * 0.06);
      ctx.lineTo(cx, cy - s * 0.65);
      ctx.lineTo(cx + s * 0.32, cy + s * 0.06);
      ctx.lineTo(cx + s * 0.85, cy - s * 0.42);
      ctx.lineTo(cx + s, cy + s * 0.55);
      ctx.closePath();
      ctx.fillStyle = theme.goldLight;
      ctx.fill();
      ctx.fillRect(cx - s * 0.92, cy + s * 0.66, s * 1.84, Math.max(2, s * 0.2));
      break;
    }
    case 'defeat': {
      // Cracked shield / bold warning alert
      const s = radius * 0.7;
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.95);
      ctx.lineTo(cx + s * 0.92, cy + s * 0.72);
      ctx.lineTo(cx - s * 0.92, cy + s * 0.72);
      ctx.closePath();
      ctx.strokeStyle = theme.accentBright;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.34);
      ctx.lineTo(cx, cy + s * 0.22);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy + s * 0.46, Math.max(1.5, s * 0.12), 0, Math.PI * 2);
      ctx.fillStyle = theme.accentBright;
      ctx.fill();
      break;
    }
    case 'endless': {
      // Crisp geometric infinity loop
      const rx = radius * 0.44;
      const ry = radius * 0.34;
      ctx.strokeStyle = theme.accentBright;
      ctx.lineWidth = Math.max(2.2, radius * 0.16);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.bezierCurveTo(
        cx + rx * 0.75,
        cy - ry * 1.45,
        cx + rx * 1.95,
        cy - ry * 0.95,
        cx + rx * 1.95,
        cy
      );
      ctx.bezierCurveTo(
        cx + rx * 1.95,
        cy + ry * 0.95,
        cx + rx * 0.75,
        cy + ry * 1.45,
        cx,
        cy
      );
      ctx.bezierCurveTo(
        cx - rx * 0.75,
        cy - ry * 1.45,
        cx - rx * 1.95,
        cy - ry * 0.95,
        cx - rx * 1.95,
        cy
      );
      ctx.bezierCurveTo(
        cx - rx * 1.95,
        cy + ry * 0.95,
        cx - rx * 0.75,
        cy + ry * 1.45,
        cx,
        cy
      );
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

function drawPortraitFallback(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  theme: PosterTheme
): void {
  ctx.save();
  const shieldR = radius * 0.76;
  ctx.beginPath();
  ctx.moveTo(cx, cy - shieldR);
  ctx.lineTo(cx + shieldR * 0.82, cy - shieldR * 0.62);
  ctx.lineTo(cx + shieldR * 0.72, cy + shieldR * 0.22);
  ctx.quadraticCurveTo(cx, cy + shieldR * 0.98, cx, cy + shieldR);
  ctx.quadraticCurveTo(cx, cy + shieldR * 0.98, cx - shieldR * 0.72, cy + shieldR * 0.22);
  ctx.lineTo(cx - shieldR * 0.82, cy - shieldR * 0.62);
  ctx.closePath();

  const fill = ctx.createLinearGradient(cx, cy - shieldR, cx, cy + shieldR);
  fill.addColorStop(0, 'rgba(30, 41, 59, 0.92)');
  fill.addColorStop(1, 'rgba(15, 23, 42, 0.98)');
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = theme.goldMid;
  ctx.stroke();

  ctx.direction = 'ltr';
  ctx.font = `900 48px ${FONT_DISPLAY}`;
  ctx.fillStyle = theme.goldLight;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('T3', cx, cy + 2);
  ctx.restore();
}

function drawPortraitMedallionCard(
  ctx: CanvasRenderingContext2D,
  cardX: number,
  cardY: number,
  cardW: number,
  cardH: number,
  theme: PosterTheme,
  portraitImg: HTMLImageElement | null
): void {
  ctx.save();

  // Card body with subtle drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 22);
  const cardBg = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  cardBg.addColorStop(0, 'rgba(20, 29, 48, 0.92)');
  cardBg.addColorStop(0.6, 'rgba(12, 18, 32, 0.95)');
  cardBg.addColorStop(1, 'rgba(8, 12, 22, 0.98)');
  ctx.fillStyle = cardBg;
  ctx.fill();
  ctx.restore();

  // Clipped interior art
  ctx.save();
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 22);
  ctx.clip();

  const cx = cardX + cardW / 2;
  const cy = cardY + 184;
  const ringR = 114;

  // Radial sunburst rays inside medallion card
  const rayCount = 16;
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < rayCount; i++) {
    const startAngle = (i * Math.PI * 2) / rayCount;
    const endAngle = startAngle + Math.PI / rayCount;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 260, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.025)' : 'rgba(250, 204, 21, 0.025)';
    ctx.fill();
  }
  ctx.restore();

  // Radiant halo spotlight behind portrait
  const halo = ctx.createRadialGradient(cx, cy, 12, cx, cy, 152);
  halo.addColorStop(0, theme.ringGlow);
  halo.addColorStop(0.55, 'rgba(250, 204, 21, 0.08)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cardX, cardY, cardW, cardH);

  // Medallion backdrop disc
  const discGrad = ctx.createRadialGradient(cx, cy - 20, 14, cx, cy, ringR);
  discGrad.addColorStop(0, 'rgba(30, 41, 59, 0.82)');
  discGrad.addColorStop(0.7, 'rgba(11, 17, 30, 0.92)');
  discGrad.addColorStop(1, 'rgba(7, 10, 18, 0.96)');
  ctx.beginPath();
  ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
  ctx.fillStyle = discGrad;
  ctx.fill();

  // Double concentric medallion rings
  const ringGrad = ctx.createLinearGradient(cx - ringR, cy - ringR, cx + ringR, cy + ringR);
  ringGrad.addColorStop(0, theme.goldLight);
  ringGrad.addColorStop(0.45, theme.accent);
  ringGrad.addColorStop(1, theme.goldMid);
  ctx.beginPath();
  ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = ringGrad;
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.arc(cx, cy, ringR - 10, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.36)';
  ctx.stroke();
  ctx.restore();

  // Contact shadow beneath sprite feet
  const shadowGrad = ctx.createRadialGradient(cx, cy + 104, 6, cx, cy + 104, 72);
  shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.save();
  ctx.translate(cx, cy + 104);
  ctx.scale(1, 0.28);
  ctx.beginPath();
  ctx.arc(0, 0, 72, 0, Math.PI * 2);
  ctx.fillStyle = shadowGrad;
  ctx.fill();
  ctx.restore();

  // Character illustration (or graceful vector shield fallback)
  if (portraitImg) {
    const boxW = 242;
    const boxH = 266;
    const scale = Math.min(boxW / portraitImg.naturalWidth, boxH / portraitImg.naturalHeight);
    const drawW = portraitImg.naturalWidth * scale;
    const drawH = portraitImg.naturalHeight * scale;
    const drawX = cx - drawW / 2;
    const drawY = cy - drawH / 2 + 4;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
    ctx.restore();
  } else {
    drawPortraitFallback(ctx, cx, cy, ringR, theme);
  }

  // Bottom ceremonial crest plaque (pure vector — 100% locale-agnostic)
  const plateY = cardY + cardH - 68;
  const plateGrad = ctx.createLinearGradient(cardX, plateY, cardX, cardY + cardH);
  plateGrad.addColorStop(0, 'rgba(15, 23, 42, 0.35)');
  plateGrad.addColorStop(1, 'rgba(7, 10, 18, 0.85)');
  ctx.fillStyle = plateGrad;
  ctx.fillRect(cardX, plateY, cardW, 68);

  // Top hairline for bottom plaque
  const divGrad = ctx.createLinearGradient(cardX + 24, 0, cardX + cardW - 24, 0);
  divGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
  divGrad.addColorStop(0.5, 'rgba(250, 204, 21, 0.48)');
  divGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = divGrad;
  ctx.fillRect(cardX + 24, plateY, cardW - 48, 1.2);

  // Flanking art-deco wings & central glowing emblem
  const emblemCy = plateY + 34;
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.42)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, emblemCy);
  ctx.lineTo(cx - 32, emblemCy);
  ctx.moveTo(cx + 32, emblemCy);
  ctx.lineTo(cardX + cardW - 34, emblemCy);
  ctx.stroke();

  // Small ornamental diamonds flanking crest
  for (const offset of [-40, 40]) {
    ctx.fillStyle = theme.goldLight;
    ctx.beginPath();
    ctx.moveTo(cx + offset, emblemCy - 3.2);
    ctx.lineTo(cx + offset + 3.2, emblemCy);
    ctx.lineTo(cx + offset, emblemCy + 3.2);
    ctx.lineTo(cx + offset - 3.2, emblemCy);
    ctx.closePath();
    ctx.fill();
  }

  // Central crest circle
  ctx.beginPath();
  ctx.arc(cx, emblemCy, 21, 0, Math.PI * 2);
  ctx.fillStyle = theme.accentTint;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = theme.accentBorder;
  ctx.stroke();

  drawOutcomeCrest(ctx, cx, emblemCy, 15, theme.emblem, theme);

  ctx.restore(); // end clip

  // Outer card metallic gold border
  const borderGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  borderGrad.addColorStop(0, theme.goldLight);
  borderGrad.addColorStop(0.5, 'rgba(250, 204, 21, 0.38)');
  borderGrad.addColorStop(1, theme.accentBorder);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 22);
  ctx.lineWidth = 1.75;
  ctx.strokeStyle = borderGrad;
  ctx.stroke();

  ctx.restore();
}

function drawVectorStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  filled: boolean
): void {
  const innerR = outerR * 0.44;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  if (filled) {
    ctx.shadowColor = 'rgba(250, 204, 21, 0.55)';
    ctx.shadowBlur = 12;
    const grad = ctx.createLinearGradient(cx, cy - outerR, cx, cy + outerR);
    grad.addColorStop(0, '#fef9c3');
    grad.addColorStop(0.45, '#facc15');
    grad.addColorStop(1, '#d97706');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = '#fef08a';
    ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.stroke();
  }
  ctx.restore();
}

function drawContentColumn(
  ctx: CanvasRenderingContext2D,
  data: SharePosterData,
  theme: PosterTheme,
  colX: number,
  colY: number,
  colW: number,
  colH: number,
  isRtl: boolean
): void {
  ctx.save();

  // ---- Row 1: Stars (victory) or Emblem + Glowing Badge Pill ----
  const row1Cy = colY + 20;
  let badgeAreaStart: number;
  let badgeMaxW: number;

  if (data.kind === 'victory') {
    const clampedStars = Math.max(0, Math.min(3, Math.round(data.stars)));
    const starR = 14.5;
    const starStep = 34;
    const starsTotalW = starR * 2 + starStep * 2;

    for (let i = 0; i < 3; i++) {
      const sx = isRtl
        ? colX + colW - starR - i * starStep
        : colX + starR + i * starStep;
      drawVectorStar(ctx, sx, row1Cy, starR, i < clampedStars);
    }

    badgeMaxW = colW - starsTotalW - 18;
    badgeAreaStart = isRtl ? colX + colW - starsTotalW - 18 : colX + starsTotalW + 18;
  } else {
    const iconR = 18;
    const iconCx = isRtl ? colX + colW - iconR : colX + iconR;

    ctx.save();
    ctx.shadowColor = theme.ringGlow;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(iconCx, row1Cy, iconR, 0, Math.PI * 2);
    ctx.fillStyle = theme.accentTint;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = theme.accentBorder;
    ctx.stroke();
    drawOutcomeCrest(ctx, iconCx, row1Cy, 13, theme.emblem, theme);
    ctx.restore();

    badgeMaxW = colW - iconR * 2 - 14;
    badgeAreaStart = isRtl ? colX + colW - iconR * 2 - 14 : colX + iconR * 2 + 14;
  }

  // Glowing Badge Pill
  if (data.badgeText.trim()) {
    ctx.direction = data.dir;
    const badgeFit = fitSingleLine(
      ctx,
      data.badgeText,
      Math.max(120, badgeMaxW - 36),
      800,
      FONT_DISPLAY,
      15,
      11
    );
    const pillH = 36;
    const pillW = Math.min(badgeMaxW, Math.ceil(badgeFit.width + 36));
    const pillX = isRtl ? badgeAreaStart - pillW : badgeAreaStart;
    const pillY = row1Cy - pillH / 2;

    ctx.save();
    ctx.shadowColor = theme.ringGlow;
    ctx.shadowBlur = 16;
    roundRectPath(ctx, pillX, pillY, pillW, pillH, pillH / 2);
    const badgeGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
    badgeGrad.addColorStop(0, theme.accentTint);
    badgeGrad.addColorStop(1, 'rgba(15, 23, 42, 0.86)');
    ctx.fillStyle = badgeGrad;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = theme.accentBorder;
    ctx.stroke();

    // Small glowing status dot at pill start
    const dotX = isRtl ? pillX + pillW - 14 : pillX + 14;
    ctx.beginPath();
    ctx.arc(dotX, row1Cy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = theme.accent;
    ctx.fill();

    ctx.direction = data.dir;
    ctx.font = `800 ${badgeFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = theme.accentBright;
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const textX = isRtl ? pillX + pillW - 24 : pillX + 24;
    ctx.fillText(badgeFit.text, textX, row1Cy + 0.5);
    ctx.restore();
  }

  // ---- Row 2: Big Bold Wrapped Headline ----
  ctx.direction = data.dir;
  const titleFit = fitWrappedBlock(
    ctx,
    data.titleText,
    colW,
    2,
    900,
    FONT_DISPLAY,
    46,
    28,
    2
  );
  // Slight hero boost when headline fits on a single crisp line
  let titleFontSize = titleFit.fontSize;
  let titleLines = titleFit.lines;
  if (titleLines.length === 1 && titleFontSize === 46) {
    ctx.font = `900 48px ${FONT_DISPLAY}`;
    if (ctx.measureText(titleLines[0]).width <= colW) {
      titleFontSize = 48;
    }
  }
  const titleLineH = Math.round(titleFontSize * 1.18);
  const titleStartY = titleLines.length === 1 ? colY + 64 : colY + 56;
  const titleTotalH = Math.max(titleLineH, titleLines.length * titleLineH);

  ctx.save();
  ctx.direction = data.dir;
  ctx.font = `900 ${titleFontSize}px ${FONT_DISPLAY}`;
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.textBaseline = 'top';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 3;

  const titleGrad = ctx.createLinearGradient(0, titleStartY, 0, titleStartY + titleTotalH);
  titleGrad.addColorStop(0, theme.titleTop);
  titleGrad.addColorStop(1, theme.titleBottom);
  ctx.fillStyle = titleGrad;

  const textAnchorX = isRtl ? colX + colW : colX;
  for (let i = 0; i < titleLines.length; i++) {
    ctx.fillText(titleLines[i], textAnchorX, titleStartY + i * titleLineH);
  }
  ctx.restore();

  // ---- Row 3: Editorial Quote Box ----
  const cleanMvpText = (data.mvpTowerText ?? '').trim();
  const cleanRelicText = (data.relicBadgeText ?? '').trim();
  const hasMvpRow = cleanMvpText.length > 0 || cleanRelicText.length > 0;
  const mvpH = hasMvpRow ? 28 : 0;
  const mvpGap = hasMvpRow ? 10 : 0;
  const metricsH = hasMvpRow ? 88 : 98;
  const mvpY = colY + colH - mvpH + (hasMvpRow ? 4 : 0);
  const metricsY = hasMvpRow ? mvpY - mvpGap - metricsH : colY + colH - metricsH;
  const quoteSlotTop = titleStartY + titleTotalH + 16;
  const quoteSlotBottom = metricsY - (hasMvpRow ? 14 : 20);
  const quoteSlotH = Math.max(82, quoteSlotBottom - quoteSlotTop);

  const quotePadX = 24;
  const quoteAccentSpace = 14;
  const quoteInnerW = colW - quotePadX * 2 - quoteAccentSpace;

  ctx.direction = data.dir;
  let quoteFontSize = 20;
  let quoteLines: string[] = [];
  let quoteLineH = 29;

  for (let size = 20.5; size >= 13.5; size -= 1) {
    const lh = Math.round(size * 1.44);
    const maxLinesFit = Math.max(2, Math.min(4, Math.floor((quoteSlotH - 28) / lh)));
    ctx.font = `500 ${size}px ${FONT_BODY}`;
    const wrapped = wrapText(ctx, data.quoteText, quoteInnerW, maxLinesFit);
    quoteFontSize = size;
    quoteLines = wrapped.lines;
    quoteLineH = lh;
    if (!wrapped.truncated) break;
  }

  const quoteTextH = Math.max(quoteLineH, quoteLines.length * quoteLineH);
  const quoteBoxH = Math.min(quoteSlotH, Math.max(92, quoteTextH + 36));
  const quoteBoxY = quoteSlotTop + Math.round((quoteSlotH - quoteBoxH) * 0.36);

  ctx.save();
  roundRectPath(ctx, colX, quoteBoxY, colW, quoteBoxH, 14);
  const qBg = ctx.createLinearGradient(colX, quoteBoxY, colX + colW, quoteBoxY + quoteBoxH);
  qBg.addColorStop(0, 'rgba(15, 23, 42, 0.78)');
  qBg.addColorStop(1, 'rgba(9, 14, 26, 0.68)');
  ctx.fillStyle = qBg;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.stroke();

  // Accent bar along reading-start edge
  const barW = 4.5;
  const barX = isRtl ? colX + colW - 12 - barW : colX + 12;
  const barY = quoteBoxY + 14;
  const barH = quoteBoxH - 28;
  roundRectPath(ctx, barX, barY, barW, barH, 2.5);
  const barGrad = ctx.createLinearGradient(0, barY, 0, barY + barH);
  barGrad.addColorStop(0, theme.goldLight);
  barGrad.addColorStop(1, theme.accent);
  ctx.fillStyle = barGrad;
  ctx.fill();

  // Subtle decorative editorial quotation mark watermark anchored at trailing bottom corner
  ctx.save();
  roundRectPath(ctx, colX, quoteBoxY, colW, quoteBoxH, 14);
  ctx.clip();
  ctx.direction = 'ltr';
  ctx.font = `900 58px Georgia, serif`;
  ctx.fillStyle = theme.accent;
  ctx.globalAlpha = 0.13;
  ctx.textAlign = isRtl ? 'left' : 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(isRtl ? '“' : '”', isRtl ? colX + 18 : colX + colW - 18, quoteBoxY + quoteBoxH + 14);
  ctx.restore();

  // Wrapped quote text vertically centered inside box
  ctx.direction = data.dir;
  ctx.font = `500 ${quoteFontSize}px ${FONT_BODY}`;
  ctx.fillStyle = '#e2e8f0';
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.textBaseline = 'top';
  const quoteTextX = isRtl
    ? colX + colW - quotePadX - quoteAccentSpace
    : colX + quotePadX + quoteAccentSpace;
  const quoteTextTop =
    quoteBoxY + Math.round((quoteBoxH - quoteTextH) / 2) + Math.round((quoteLineH - quoteFontSize) * 0.2);

  for (let i = 0; i < quoteLines.length; i++) {
    ctx.fillText(quoteLines[i], quoteTextX, quoteTextTop + i * quoteLineH);
  }
  ctx.restore();

  // ---- Row 4: 4 Crisp Stat Metric Tiles ----
  drawMetricTiles(ctx, data, theme, colX, metricsY, colW, metricsH, isRtl);

  // ---- Row 5 (Optional): Crisp Subtle Gold MVP Tower + PR Relic Highlight Pills ----
  if (hasMvpRow) {
    drawMvpHighlightRow(
      ctx,
      cleanMvpText,
      cleanRelicText,
      data.dir,
      theme,
      colX,
      mvpY,
      colW,
      mvpH,
      isRtl
    );
  }

  ctx.restore();
}

function drawMvpHighlightRow(
  ctx: CanvasRenderingContext2D,
  mvpText: string,
  relicText: string,
  dir: 'ltr' | 'rtl',
  theme: PosterTheme,
  x: number,
  y: number,
  w: number,
  h: number,
  isRtl: boolean
): void {
  ctx.save();
  ctx.direction = dir;
  const iconSpace = 22;
  const padStart = 14;
  const padEnd = 16;
  const chromeW = padStart + iconSpace + padEnd;
  const pillGap = 10;
  const cy = y + h / 2;

  const hasMvp = mvpText.length > 0;
  const hasRelic = relicText.length > 0;
  if (!hasMvp && !hasRelic) {
    ctx.restore();
    return;
  }

  // Allocate width budgets cleanly so both MVP and PR Relic pills never overflow or clip in any locale
  let mvpMaxW = w;
  let relicMaxW = w;
  if (hasMvp && hasRelic) {
    ctx.font = `800 13.5px ${FONT_DISPLAY}`;
    const idealMvpW = Math.ceil(ctx.measureText(mvpText).width) + chromeW + 4;
    const idealRelicW = Math.ceil(ctx.measureText(relicText).width) + chromeW + 4;
    const availW = w - pillGap;
    if (idealMvpW + idealRelicW <= availW) {
      mvpMaxW = idealMvpW;
      relicMaxW = idealRelicW;
    } else {
      const mvpShare = Math.max(0.42, Math.min(0.62, idealMvpW / Math.max(1, idealMvpW + idealRelicW)));
      mvpMaxW = Math.floor(availW * mvpShare);
      relicMaxW = availW - mvpMaxW;
    }
  }

  const mvpFit = hasMvp
    ? fitSingleLine(ctx, mvpText, Math.max(76, mvpMaxW - chromeW), 800, FONT_DISPLAY, 13.5, 10)
    : null;
  const mvpPillW = mvpFit ? Math.min(mvpMaxW, Math.ceil(chromeW + mvpFit.width)) : 0;

  const relicFit = hasRelic
    ? fitSingleLine(ctx, relicText, Math.max(76, relicMaxW - chromeW), 800, FONT_DISPLAY, 13.5, 10)
    : null;
  const relicPillW = relicFit ? Math.min(relicMaxW, Math.ceil(chromeW + relicFit.width)) : 0;

  const totalPillsW = mvpPillW + relicPillW + (hasMvp && hasRelic ? pillGap : 0);
  const mvpPillX = isRtl ? x + w - mvpPillW : x;
  const relicPillX = hasMvp
    ? isRtl
      ? mvpPillX - pillGap - relicPillW
      : mvpPillX + mvpPillW + pillGap
    : isRtl
      ? x + w - relicPillW
      : x;

  // Subtle fading gold accent hairline trailing alongside the pills for balanced editorial framing
  const remainingW = w - totalPillsW - 14;
  if (remainingW > 24) {
    const endEdge = isRtl ? x + w - totalPillsW : x + totalPillsW;
    const lineStart = isRtl ? x : endEdge + 12;
    const lineEnd = isRtl ? endEdge - 12 : x + w;
    const ruleGrad = ctx.createLinearGradient(lineStart, cy, lineEnd, cy);
    if (isRtl) {
      ruleGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
      ruleGrad.addColorStop(1, 'rgba(250, 204, 21, 0.34)');
    } else {
      ruleGrad.addColorStop(0, 'rgba(250, 204, 21, 0.34)');
      ruleGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    }
    ctx.fillStyle = ruleGrad;
    ctx.fillRect(lineStart, cy - 0.6, lineEnd - lineStart, 1.2);
  }

  // 1. MVP Tower Gold Highlight Pill
  if (mvpFit && mvpPillW > 0) {
    ctx.save();
    ctx.shadowColor = 'rgba(250, 204, 21, 0.24)';
    ctx.shadowBlur = 12;
    roundRectPath(ctx, mvpPillX, y, mvpPillW, h, h / 2);
    const bgGrad = ctx.createLinearGradient(mvpPillX, y, mvpPillX + mvpPillW, y + h);
    bgGrad.addColorStop(0, 'rgba(120, 53, 15, 0.42)');
    bgGrad.addColorStop(0.55, 'rgba(30, 27, 46, 0.88)');
    bgGrad.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.restore();

    const borderGrad = ctx.createLinearGradient(mvpPillX, y, mvpPillX + mvpPillW, y + h);
    borderGrad.addColorStop(0, theme.goldLight);
    borderGrad.addColorStop(0.55, 'rgba(250, 204, 21, 0.62)');
    borderGrad.addColorStop(1, 'rgba(250, 204, 21, 0.26)');
    roundRectPath(ctx, mvpPillX, y, mvpPillW, h, h / 2);
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = borderGrad;
    ctx.stroke();

    const iconCx = isRtl ? mvpPillX + mvpPillW - padStart - 7 : mvpPillX + padStart + 7;
    drawMiniCrownIcon(ctx, iconCx, cy, 13.5);

    ctx.direction = dir;
    ctx.font = `800 ${mvpFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const textX = isRtl ? mvpPillX + mvpPillW - padStart - iconSpace : mvpPillX + padStart + iconSpace;
    ctx.fillText(mvpFit.text, textX, cy + 0.5);
  }

  // 2. Optional PR Relic Amethyst-Gold Jewel Badge Pill
  if (relicFit && relicPillW > 0) {
    ctx.save();
    ctx.shadowColor = 'rgba(192, 132, 252, 0.28)';
    ctx.shadowBlur = 12;
    roundRectPath(ctx, relicPillX, y, relicPillW, h, h / 2);
    const relicBg = ctx.createLinearGradient(relicPillX, y, relicPillX + relicPillW, y + h);
    relicBg.addColorStop(0, 'rgba(88, 28, 135, 0.54)');
    relicBg.addColorStop(0.55, 'rgba(30, 22, 52, 0.90)');
    relicBg.addColorStop(1, 'rgba(15, 23, 42, 0.94)');
    ctx.fillStyle = relicBg;
    ctx.fill();
    ctx.restore();

    const relicBorder = ctx.createLinearGradient(relicPillX, y, relicPillX + relicPillW, y + h);
    relicBorder.addColorStop(0, '#f5d0fe');
    relicBorder.addColorStop(0.52, '#c084fc');
    relicBorder.addColorStop(1, 'rgba(250, 204, 21, 0.55)');
    roundRectPath(ctx, relicPillX, y, relicPillW, h, h / 2);
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = relicBorder;
    ctx.stroke();

    const relicIconCx = isRtl ? relicPillX + relicPillW - padStart - 7 : relicPillX + padStart + 7;
    drawMiniRelicGemIcon(ctx, relicIconCx, cy, 13.5);

    ctx.direction = dir;
    ctx.font = `800 ${relicFit.fontSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = '#f5d0fe';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const relicTextX = isRtl
      ? relicPillX + relicPillW - padStart - iconSpace
      : relicPillX + padStart + iconSpace;
    ctx.fillText(relicFit.text, relicTextX, cy + 0.5);
  }

  ctx.restore();
}

function drawMetricTiles(
  ctx: CanvasRenderingContext2D,
  data: SharePosterData,
  theme: PosterTheme,
  x: number,
  y: number,
  w: number,
  h: number,
  isRtl: boolean
): void {
  const items = data.metrics.slice(0, 4);
  if (items.length === 0) return;

  const gap = 14;
  const count = items.length;
  const tileW = (w - gap * (count - 1)) / count;

  for (let i = 0; i < count; i++) {
    const item = items[i];
    const palette = METRIC_PALETTES[item.accent ?? theme.defaultMetricAccent];
    const slotIndex = isRtl ? count - 1 - i : i;
    const tx = x + slotIndex * (tileW + gap);

    ctx.save();

    // Tile base
    roundRectPath(ctx, tx, y, tileW, h, 14);
    const tileBg = ctx.createLinearGradient(tx, y, tx, y + h);
    tileBg.addColorStop(0, 'rgba(20, 30, 48, 0.88)');
    tileBg.addColorStop(1, 'rgba(9, 14, 26, 0.96)');
    ctx.fillStyle = tileBg;
    ctx.fill();

    // Clipped top glow & top accent bar
    ctx.save();
    roundRectPath(ctx, tx, y, tileW, h, 14);
    ctx.clip();

    const topGlow = ctx.createRadialGradient(tx + tileW / 2, y, 4, tx + tileW / 2, y, tileW * 0.65);
    topGlow.addColorStop(0, palette.glow);
    topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(tx, y, tileW, h);

    const barGrad = ctx.createLinearGradient(tx + 22, y, tx + tileW - 22, y);
    barGrad.addColorStop(0, palette.barStart);
    barGrad.addColorStop(1, palette.barEnd);
    roundRectPath(ctx, tx + 22, y + 1, tileW - 44, 3, 1.5);
    ctx.fillStyle = barGrad;
    ctx.fill();
    ctx.restore();

    // Tile border
    roundRectPath(ctx, tx, y, tileW, h, 14);
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = palette.border;
    ctx.stroke();

    // Metric value (LTR-isolated, tabular-friendly display)
    const valStr = isolateLtr(item.value.trim());
    ctx.direction = 'ltr';
    const valFit = fitSingleLine(ctx, valStr, tileW - 22, 800, FONT_MONO, 27, 15.5);
    ctx.font = `800 ${valFit.fontSize}px ${FONT_MONO}`;
    ctx.fillStyle = palette.valueColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = palette.glow;
    ctx.shadowBlur = 10;
    ctx.fillText(valFit.text, tx + tileW / 2, y + Math.round(h * 0.43));
    ctx.shadowBlur = 0;

    // Metric label
    ctx.direction = data.dir;
    const lblFit = fitSingleLine(ctx, item.label, tileW - 20, 700, FONT_BODY, 13, 10);
    ctx.font = `700 ${lblFit.fontSize}px ${FONT_BODY}`;
    ctx.fillStyle = '#9aa9be';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(lblFit.text, tx + tileW / 2, y + Math.round(h * 0.755));

    ctx.restore();
  }
}

function drawFooterStrip(
  ctx: CanvasRenderingContext2D,
  data: SharePosterData,
  theme: PosterTheme,
  isRtl: boolean
): void {
  const safeLeft = 54;
  const safeRight = POSTER_W - 54;
  const lineY = 542;
  const textY = 567;

  ctx.save();

  // Horizontal divider hairline
  const divGrad = ctx.createLinearGradient(safeLeft, lineY, safeRight, lineY);
  divGrad.addColorStop(0, 'rgba(250, 204, 21, 0.08)');
  divGrad.addColorStop(0.2, 'rgba(250, 204, 21, 0.34)');
  divGrad.addColorStop(0.8, 'rgba(250, 204, 21, 0.34)');
  divGrad.addColorStop(1, 'rgba(250, 204, 21, 0.08)');
  ctx.fillStyle = divGrad;
  ctx.fillRect(safeLeft, lineY, safeRight - safeLeft, 1);

  // URL pill on end side (right in LTR, left in RTL), always LTR-isolated
  const cleanUrl = data.footerUrl.trim();
  let urlOccupiedW = 0;
  if (cleanUrl) {
    ctx.direction = 'ltr';
    const urlFit = fitSingleLine(ctx, isolateLtr(cleanUrl), 420, 800, FONT_MONO, 14, 11);
    const pillW = Math.ceil(urlFit.width + 26);
    const pillH = 28;
    const pillX = isRtl ? safeLeft : safeRight - pillW;
    const pillY = textY - pillH / 2;
    urlOccupiedW = pillW + 20;

    roundRectPath(ctx, pillX, pillY, pillW, pillH, pillH / 2);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.11)';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.36)';
    ctx.stroke();

    ctx.font = `800 ${urlFit.fontSize}px ${FONT_MONO}`;
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(urlFit.text, pillX + pillW / 2, textY + 0.5);
  }

  // Footer note on start side (left in LTR, right in RTL)
  const cleanNote = data.footerNote.trim();
  if (cleanNote) {
    const dotR = 4;
    const dotCx = isRtl ? safeRight - dotR : safeLeft + dotR;

    ctx.save();
    ctx.shadowColor = theme.accent;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(dotCx, textY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = data.kind === 'defeat' ? '#fbbf24' : '#34d399';
    ctx.fill();
    ctx.restore();

    const maxNoteW = Math.max(160, safeRight - safeLeft - urlOccupiedW - 22);
    ctx.direction = data.dir;
    const noteFit = fitSingleLine(ctx, cleanNote, maxNoteW, 600, FONT_BODY, 13.5, 10.5);
    ctx.font = `600 ${noteFit.fontSize}px ${FONT_BODY}`;
    ctx.fillStyle = '#9aa9be';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    const noteX = isRtl ? safeRight - 16 : safeLeft + 16;
    ctx.fillText(noteFit.text, noteX, textY + 0.5);
  }

  ctx.restore();
}

export async function renderSharePosterCanvas(data: SharePosterData): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = POSTER_W;
  canvas.height = POSTER_H;
  canvas.dir = data.dir;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return canvas;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const [portraitImg, castleImg] = await Promise.all([
    loadLocalImage(data.portraitSrc),
    loadLocalImage(data.castleSrc),
  ]);

  const theme = resolveTheme(data);
  const isRtl = data.dir === 'rtl';

  // 1. Rich background, accent glows, dot texture, castle watermark
  drawBackground(ctx, theme, isRtl, castleImg);

  // 2. Outer double gold border frame with corner ticks
  drawDoubleGoldFrame(ctx, theme);

  // 3. Top pill row (Temu3 Kingdom + Stage/Difficulty + Wave)
  drawTopPillRow(ctx, data, theme, isRtl);

  // 4. Balanced Left/Right body (mirrored cleanly for RTL)
  const bodyY = 104;
  const bodyH = 420;
  const portraitW = 304;
  const gutter = 34;
  const contentW = POSTER_W - 108 - portraitW - gutter; // 754

  const portraitX = isRtl ? POSTER_W - 54 - portraitW : 54;
  const contentX = isRtl ? 54 : 54 + portraitW + gutter;

  drawPortraitMedallionCard(ctx, portraitX, bodyY, portraitW, bodyH, theme, portraitImg);
  drawContentColumn(ctx, data, theme, contentX, bodyY, contentW, bodyH, isRtl);

  // 5. Bottom footer strip
  drawFooterStrip(ctx, data, theme, isRtl);

  return canvas;
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const fallbackDataUrlToBlob = () => {
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1] ?? '';
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err);
      }
    };

    if (typeof canvas.toBlob !== 'function') {
      fallbackDataUrlToBlob();
      return;
    }

    try {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          fallbackDataUrlToBlob();
        }
      }, 'image/png');
    } catch {
      fallbackDataUrlToBlob();
    }
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore cleanup errors
      }
    }, 10_000);
  }
}

async function tryCopyPngToClipboard(blob: Blob): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof navigator.clipboard.write !== 'function' ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }
  try {
    const item = new ClipboardItem({ 'image/png': blob });
    const writePromise = navigator.clipboard.write([item]).then(
      () => true,
      () => false
    );
    const timeoutPromise = new Promise<boolean>((resolve) => {
      setTimeout(() => resolve(false), 450);
    });
    return await Promise.race([writePromise, timeoutPromise]);
  } catch {
    return false;
  }
}

export async function exportSharePosterPng(
  data: SharePosterData,
  filename?: string
): Promise<'copied' | 'downloaded'> {
  const safeFilename = (filename ?? '').trim() || DEFAULT_FILENAME;
  const canvas = await renderSharePosterCanvas(data);
  const blob = await canvasToPngBlob(canvas);

  triggerBlobDownload(blob, safeFilename);
  await tryCopyPngToClipboard(blob);

  return 'downloaded';
}
