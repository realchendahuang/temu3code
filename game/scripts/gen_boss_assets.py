#!/usr/bin/env python3
"""Generate Day 1 & Day 2 Boss sprites and 4-frame walk sprite sheets for
Temu3 Kingdom via magpie-image, matching the exact Kingdom Rush 2D bold-ink
chibi art style, boss scale, and 1024x256 sheet packing of enemy-gdpr.

Outputs under game/public/assets/:
  - enemy-blogger.webp       (static idle boss sprite, max 320x320 RGBA)
  - enemy-blogger-walk.webp  (4-frame horizontal walk sheet, 1024x256 RGBA)
  - enemy-sniffer.webp       (static idle boss sprite, max 320x320 RGBA)
  - enemy-sniffer-walk.webp  (4-frame horizontal walk sheet, 1024x256 RGBA)

Usage:
  python3 game/scripts/gen_boss_assets.py --phase static [--force] [key ...]
  python3 game/scripts/gen_boss_assets.py --phase walk   [--force] [key ...]
  python3 game/scripts/gen_boss_assets.py --phase all    [--force] [key ...]
"""

from __future__ import annotations

import argparse
import concurrent.futures
import subprocess
import sys
import time
from pathlib import Path

from PIL import Image

GAME_DIR = Path(__file__).resolve().parent.parent
RAW_STATIC_DIR = GAME_DIR / "raw-assets"
RAW_WALK_DIR = GAME_DIR / "raw-assets" / "walk-sheets"
ASSETS_DIR = GAME_DIR / "public" / "assets"

CELL_SIZE = 256
FOOT_MARGIN = 10
TARGET_H = 212

TRANSPARENT_RULES = (
    "Isolated single 2D game sprite on a 100% completely empty transparent alpha background — "
    "ZERO grass, ZERO ground, ZERO dirt patch, ZERO bushes, ZERO floor, ZERO background scenery, "
    "ZERO backdrop colors, ZERO checkerboard pattern, ZERO drop shadow extending outside the silhouette. "
    "Clean crisp bold dark-ink outer outline enclosing the entire sprite, zero text, zero letters, "
    "zero numbers, zero words, zero watermark."
)

STATIC_STYLE = (
    "2D hand-painted cartoon game sprite in classic Kingdom Rush tower defense style, "
    "bold clean dark ink outlines, vibrant warm cel-shaded colors, crisp readable heroic boss silhouette, "
    "centered cleanly inside the 1024x1024 frame with generous transparent padding around all edges so "
    "nothing is cropped. " + TRANSPARENT_RULES
)

SHEET_RULES = (
    "2D game animation sprite sheet arranged in an exact, clean 2x2 grid (2 columns, 2 rows, 4 equal quadrants) "
    "on a 100% completely empty transparent alpha background. "
    "STRICT GRID RULES: NO grid lines, NO borders, NO frames, NO boxes, NO numbers, NO arrows, NO text, "
    "NO letters, NO ground shadows, NO grass, NO floor, NO dust clouds, NO background scenery. "
    "Leave generous empty transparent space between the 4 poses AND around the outer edges of the canvas "
    "so limbs, cloaks, crowns, and held props NEVER touch neighboring quadrants or canvas borders. "
    "CRITICAL CONSISTENCY: Keep the EXACT same character design, proportions, face, outfit, colors, held props, "
    "bold Kingdom Rush dark-ink outline thickness, and identical scale across all 4 frames. "
    "ALL 4 frames MUST face strictly to the RIGHT, matching the reference image. "
    "ANIMATION CYCLE (reading order top-left -> top-right -> bottom-left -> bottom-right): "
    "Frame 1 (top-left): Right foot planted forward in wide marching stride contact, left boot trailing far back, torso leaning briskly forward. "
    "Frame 2 (top-right): Passing/lift stomp pose, front knee raised high off the ground, rear leg planted under hips, held prop raised slightly higher. "
    "Frame 3 (bottom-left): Opposite wide marching stride contact, left foot planted forward, right boot trailing far back, arms and props swung in opposite counter-balance. "
    "Frame 4 (bottom-right): Opposite passing/lift stomp pose, other knee raised high off the ground, preparing to stomp smoothly back into Frame 1."
)

BOSSES: list[dict] = [
    {
        "key": "enemy-blogger",
        "max_dim": (320, 320),
        "static_prompt": (
            f"{STATIC_STYLE} "
            "Full-body imposing, broad-shouldered mighty chibi cartoon BOSS character (bulky heroic Kingdom Rush boss scale) "
            "marching powerfully to the RIGHT. "
            "A fiery viral tech blogger teardown boss: chunky dark charcoal-obsidian armored streetwear hoodie with bold glowing "
            "orange-gold trim, layered fiery amber-gold shoulder pads, a billowing dark-and-gold lined cloak trailing behind, "
            "and a prominent glowing golden trending-crown emblem badge pinned on his chest. "
            "Expressive fired-up fierce chibi face with furrowed brows, intense determined eyes, fiery smug grin, spiky dark hair, "
            "and a crisp glowing golden flame-crown crest floating cleanly just above his hood. "
            "In his near hand he clutches a giant unrolled glowing warm-gold parchment receipt scroll decorated ONLY with simple "
            "wavy horizontal ink bars and a red wax stamp (STRICTLY ZERO readable text, ZERO letters, ZERO numbers). "
            "In his raised forward hand he hoists high a chunky blazing orange-gold-and-crimson megaphone with a flashing glowing "
            "smartphone mounted on top, bursting with crisp tiny cartoon golden spark flashes. "
            "Heavy dark trousers, gold-buckled belt, chunky heavy dark-and-gold combat boots in a dynamic marching stance facing RIGHT, "
            "full boots completely visible, crisp cel-shaded orange-gold viral aura sparks hugging cleanly inside bold ink edges."
        ),
        "walk_action": (
            "Mighty imposing fiery viral tech blogger BOSS stomping powerfully to the RIGHT, matching the EXACT "
            "dark charcoal hoodie with glowing orange-gold trim, fiery amber-gold shoulder pads, glowing golden trending-crown "
            "chest badge, floating golden flame-crown crest, fierce expressive face, billowing dark-and-gold cloak, "
            "giant unrolled glowing golden receipt scroll (ONLY wavy ink bars and red seal, ZERO text/letters), "
            "raised flashing orange-gold megaphone-phone with crisp spark accents, and heavy combat boots from the reference image. "
            "Heavy boots clearly taking thunderous alternating marching strides with high knee lifts on passing frames while the cloak billows."
        ),
    },
    {
        "key": "enemy-sniffer",
        "max_dim": (320, 320),
        "static_prompt": (
            f"{STATIC_STYLE} "
            "Full-body imposing, broad-shouldered mighty chibi cartoon BOSS character (bulky heroic Kingdom Rush boss scale) "
            "marching powerfully to the RIGHT. "
            "A hardcore cyber-fantasy packet sniffer hacker network-engineer boss: deep heavy midnight-navy hooded cloak with "
            "glowing cyan-teal circuit-rune trim, bulky dark-steel armored cyber-pauldrons with glowing teal core vents, "
            "a billowing dark circuit-lined cloak trailing behind, dark tech utility belt with glowing cyan LED pouches, "
            "and heavy armored dark-steel boots accented in glowing teal. "
            "Under the deep hood shadow he wears oversized glowing bright teal-cyan cyber goggles/visor with crisp twin lens shine "
            "and a dark high-collar tech mask with a sharp confident smirk peeking above. "
            "In his forward raised hand he wields a massive glowing cyan-teal oscilloscope and metallic shark-fin packet-analyzer war-staff "
            "— topped with a sleek steel shark-fin antenna blade framing a glowing bright cyan oscilloscope orb showing ONLY a crisp "
            "bright waveform zig-zag line (STRICTLY ZERO text, ZERO letters, ZERO numbers) — with two bold-inked coiled cyan-and-dark "
            "ethernet cables with tiny clear plug tips dangling cleanly from the staff head. "
            "His near armored gauntlet grips a compact glowing teal radar-dish buckler/cable coil at his side. "
            "Dynamic authoritative marching stance facing RIGHT, full boots completely visible, crisp cel-shaded cyan-teal accents."
        ),
        "walk_action": (
            "Mighty imposing cyber-fantasy packet sniffer hacker BOSS marching powerfully to the RIGHT, matching the EXACT "
            "deep midnight-navy hooded cloak with glowing cyan-teal circuit trim, oversized glowing teal cyber goggles/visor, "
            "dark-steel and cyan armored shoulder pauldrons, billowing circuit-trimmed cloak, utility belt, heavy armored boots, "
            "compact teal gauntlet-buckler/coil, and massive glowing cyan oscilloscope shark-fin packet-analyzer staff with dangling "
            "ethernet cables (waveform line only, ZERO text/letters) from the reference image. "
            "Heavy armored boots clearly taking thunderous alternating marching stomps with high knee lifts on passing frames while "
            "the cloak and dangling ethernet cables swing naturally."
        ),
    },
]


def has_transparent_corners(img: Image.Image) -> bool:
    if img.mode != "RGBA":
        return False
    w, h = img.size
    corners = [
        img.getpixel((4, 4))[3],
        img.getpixel((w - 5, 4))[3],
        img.getpixel((4, h - 5))[3],
        img.getpixel((w - 5, h - 5))[3],
    ]
    return all(a < 20 for a in corners)


def border_opaque_pixels(img: Image.Image, thresh: int = 25) -> int:
    """Count opaque pixels touching the 2px outer frame border (catches cropped sprites)."""
    a = img.getchannel("A")
    w, h = img.size
    px = a.load()
    cnt = 0
    for x in range(w):
        if px[x, 0] > thresh or px[x, 1] > thresh:
            cnt += 1
        if px[x, h - 1] > thresh or px[x, h - 2] > thresh:
            cnt += 1
    for y in range(2, h - 2):
        if px[0, y] > thresh or px[1, y] > thresh:
            cnt += 1
        if px[w - 1, y] > thresh or px[w - 2, y] > thresh:
            cnt += 1
    return cnt


def process_static(raw_path: Path, out_path: Path, max_dim: tuple[int, int]) -> tuple[bool, str]:
    img = Image.open(raw_path).convert("RGBA")
    if not has_transparent_corners(img):
        return False, "opaque corners"
    edge_hits = border_opaque_pixels(img)
    if edge_hits > 12:
        return False, f"sprite touches raw canvas edge ({edge_hits} border px)"

    alpha = img.getchannel("A")
    bbox = alpha.point(lambda a: 255 if a > 12 else 0).getbbox()
    if not bbox:
        return False, "empty image"
    bw = bbox[2] - bbox[0]
    bh = bbox[3] - bbox[1]
    if bw < 200 or bh < 200:
        return False, f"bbox too small ({bw}x{bh})"

    pad = 6
    x0 = max(0, bbox[0] - pad)
    y0 = max(0, bbox[1] - pad)
    x1 = min(img.width, bbox[2] + pad)
    y1 = min(img.height, bbox[3] + pad)
    img = img.crop((x0, y0, x1, y1))
    img.thumbnail(max_dim, Image.Resampling.LANCZOS)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "WEBP", quality=88, method=6)
    kb = out_path.stat().st_size / 1024.0
    return True, f"ok ({img.size[0]}x{img.size[1]}, {kb:.1f} KB, edge_hits={edge_hits})"


def generate_static_one(boss: dict, force: bool = False) -> tuple[str, bool, str]:
    key = boss["key"]
    raw_path = RAW_STATIC_DIR / f"{key}.png"
    out_path = ASSETS_DIR / f"{key}.webp"

    if out_path.is_file() and not force:
        im = Image.open(out_path).convert("RGBA")
        if has_transparent_corners(im):
            return key, True, f"cached ({im.size[0]}x{im.size[1]})"

    RAW_STATIC_DIR.mkdir(parents=True, exist_ok=True)
    last_err = "unknown"
    for attempt in range(1, 4):
        if raw_path.exists():
            raw_path.unlink()
        cmd = [
            "magpie-image",
            "draw",
            boss["static_prompt"],
            "--bg",
            "transparent",
            "--quality",
            "high",
            "--complexity",
            "high",
            "--size",
            "1024x1024",
            "-o",
            str(raw_path),
        ]
        try:
            proc = subprocess.run(cmd, capture_output=True, text=True, timeout=240)
            if proc.returncode != 0 or not raw_path.is_file():
                last_err = f"attempt {attempt}: rc={proc.returncode} stderr={proc.stderr.strip()[:160]}"
                time.sleep(2 * attempt)
                continue
            ok, msg = process_static(raw_path, out_path, boss["max_dim"])
            if ok:
                return key, True, f"attempt {attempt}: {msg}"
            last_err = f"attempt {attempt} gate failed: {msg}"
            time.sleep(2)
        except Exception as exc:
            last_err = f"attempt {attempt} exc: {exc}"
            time.sleep(2 * attempt)

    return key, False, last_err


def find_split_seam(alpha_band: list[int], start: int, end: int) -> int:
    """Find the lowest-alpha row/col index near the middle of an image."""
    best_idx = (start + end) // 2
    best_score = float("inf")
    mid = (start + end) / 2.0
    for idx in range(start, end):
        score = alpha_band[idx] + abs(idx - mid) * 0.05
        if score < best_score:
            best_score = score
            best_idx = idx
    return best_idx


def alpha_bbox(im: Image.Image, thresh: int = 20) -> tuple[int, int, int, int] | None:
    a = im.getchannel("A")
    mask = a.point(lambda v: 255 if v > thresh else 0)
    return mask.getbbox()


def torso_center_x(cropped: Image.Image) -> float:
    """Compute horizontal center-of-mass of the upper 65% of opaque pixels so
    swinging feet/props never cause horizontal head jitter between frames."""
    w, h = cropped.size
    upper_h = max(1, int(h * 0.65))
    a = cropped.getchannel("A").crop((0, 0, w, upper_h))
    px = a.load()
    total = 0.0
    wx = 0.0
    for y in range(upper_h):
        for x in range(w):
            v = px[x, y]
            if v > 25:
                total += v
                wx += x * v
    if total <= 0:
        return w / 2.0
    return wx / total


def frame_diff(a: Image.Image, b: Image.Image) -> float:
    """Normalized mean absolute RGBA diff between two equal-sized frames (0..1)."""
    pa = a.tobytes()
    pb = b.tobytes()
    if len(pa) != len(pb) or not pa:
        return 0.0
    step = 16
    s = 0
    cnt = 0
    for i in range(0, len(pa), step):
        s += abs(pa[i] - pb[i])
        cnt += 1
    return s / (cnt * 255.0)


def slice_and_pack(raw_path: Path, out_path: Path, ref_path: Path) -> tuple[bool, str]:
    im = Image.open(raw_path).convert("RGBA")
    w, h = im.size

    corners = [
        im.getpixel((4, 4))[3],
        im.getpixel((w - 5, 4))[3],
        im.getpixel((4, h - 5))[3],
        im.getpixel((w - 5, h - 5))[3],
    ]
    if max(corners) > 25:
        return False, f"opaque corners: {corners}"

    a_chan = im.getchannel("A")
    px = a_chan.load()
    col_sums = [0] * w
    row_sums = [0] * h
    for y in range(h):
        rs = 0
        for x in range(w):
            v = px[x, y]
            if v > 20:
                col_sums[x] += v
                rs += v
        row_sums[y] = rs

    sx = find_split_seam(col_sums, int(w * 0.42), int(w * 0.58))
    sy = find_split_seam(row_sums, int(h * 0.42), int(h * 0.58))
    seam_bleed = (col_sums[sx], row_sums[sy])
    if seam_bleed[0] > 4000 or seam_bleed[1] > 4000:
        return False, f"frames overlap across gutter seam={sx},{sy} bleed={seam_bleed}"

    quads = [
        im.crop((0, 0, sx, sy)),
        im.crop((sx, 0, w, sy)),
        im.crop((0, sy, sx, h)),
        im.crop((sx, sy, w, h)),
    ]

    crops: list[Image.Image] = []
    heights: list[int] = []
    for idx, q in enumerate(quads):
        bb = alpha_bbox(q, thresh=20)
        if not bb:
            return False, f"frame {idx} is empty"
        bw = bb[2] - bb[0]
        bh = bb[3] - bb[1]
        if bw < 60 or bh < 60:
            return False, f"frame {idx} too small: {bw}x{bh}"
        crop = q.crop(bb)
        crops.append(crop)
        heights.append(bh)

    if max(heights) / max(1, min(heights)) > 1.38:
        return False, f"inconsistent heights across frames: {heights}"

    sorted_h = sorted(heights)
    med_h = (sorted_h[1] + sorted_h[2]) / 2.0
    max_w_ratio = max(c.size[0] / med_h for c in crops)
    scale = min(TARGET_H / med_h, (CELL_SIZE - 16) / max(1.0, med_h * max_w_ratio))

    ref_im = Image.open(ref_path).convert("RGBA")
    ref_aspect = ref_im.size[0] / max(1, ref_im.size[1])

    norm_frames: list[Image.Image] = []
    strip = Image.new("RGBA", (CELL_SIZE * 4, CELL_SIZE), (0, 0, 0, 0))
    for idx, crop in enumerate(crops):
        nw = max(1, int(round(crop.size[0] * scale)))
        nh = max(1, int(round(crop.size[1] * scale)))
        if nw > CELL_SIZE - 8:
            shrink = (CELL_SIZE - 8) / nw
            nw = int(round(nw * shrink))
            nh = int(round(nh * shrink))
        if nh > CELL_SIZE - FOOT_MARGIN - 4:
            shrink = (CELL_SIZE - FOOT_MARGIN - 4) / nh
            nw = int(round(nw * shrink))
            nh = int(round(nh * shrink))

        resized = crop.resize((nw, nh), Image.Resampling.LANCZOS)
        cx = torso_center_x(resized)
        paste_x = int(round(CELL_SIZE / 2.0 - cx))
        paste_x = max(4, min(CELL_SIZE - nw - 4, paste_x))
        passing_lift = 3 if idx in (1, 3) else 0
        paste_y = CELL_SIZE - FOOT_MARGIN - nh - passing_lift
        paste_y = max(2, min(CELL_SIZE - nh - 2, paste_y))

        cell = Image.new("RGBA", (CELL_SIZE, CELL_SIZE), (0, 0, 0, 0))
        cell.alpha_composite(resized, (paste_x, paste_y))
        norm_frames.append(cell)
        strip.alpha_composite(cell, (idx * CELL_SIZE, 0))

    d02 = frame_diff(norm_frames[0], norm_frames[2])
    d01 = frame_diff(norm_frames[0], norm_frames[1])
    d13 = frame_diff(norm_frames[1], norm_frames[3])
    if d02 < 0.012 and d01 < 0.012:
        return False, f"frames look static (d01={d01:.4f}, d02={d02:.4f})"

    out_path.parent.mkdir(parents=True, exist_ok=True)
    strip.save(out_path, "WEBP", quality=90, method=6)
    kb = out_path.stat().st_size / 1024.0
    return (
        True,
        f"ok ({strip.size[0]}x{strip.size[1]}, {kb:.1f} KB, seam={sx},{sy} bleed={seam_bleed}, "
        f"heights={heights}, d01={d01:.3f}, d02={d02:.3f}, d13={d13:.3f}, refAR={ref_aspect:.2f})",
    )


def generate_walk_one(boss: dict, force: bool = False) -> tuple[str, bool, str]:
    key = boss["key"]
    ref_path = ASSETS_DIR / f"{key}.webp"
    raw_path = RAW_WALK_DIR / f"{key}-sheet.png"
    out_path = ASSETS_DIR / f"{key}-walk.webp"

    if not ref_path.is_file():
        return key, False, f"missing reference static sprite: {ref_path}"

    if out_path.is_file() and not force:
        return key, True, "cached"

    RAW_WALK_DIR.mkdir(parents=True, exist_ok=True)
    prompt = (
        f"{SHEET_RULES} "
        "DIRECTION: ALL 4 frames face strictly to the RIGHT. "
        f"CHARACTER & MOTION: {boss['walk_action']}"
    )

    last_err = "unknown"
    for attempt in range(1, 4):
        if raw_path.exists():
            raw_path.unlink()
        cmd = [
            "magpie-image",
            "draw",
            prompt,
            "-r",
            str(ref_path),
            "--bg",
            "transparent",
            "--quality",
            "high",
            "--complexity",
            "high",
            "--size",
            "1024x1024",
            "-o",
            str(raw_path),
        ]
        try:
            proc = subprocess.run(cmd, capture_output=True, text=True, timeout=240)
            if proc.returncode != 0 or not raw_path.is_file():
                last_err = f"attempt {attempt}: rc={proc.returncode} stderr={proc.stderr.strip()[:160]}"
                time.sleep(2 * attempt)
                continue
            ok, msg = slice_and_pack(raw_path, out_path, ref_path)
            if ok:
                return key, True, f"attempt {attempt}: {msg}"
            last_err = f"attempt {attempt} gate failed: {msg}"
            time.sleep(2)
        except Exception as exc:
            last_err = f"attempt {attempt} exc: {exc}"
            time.sleep(2 * attempt)

    return key, False, last_err


def run_phase(title: str, fn, targets: list[dict], force: bool) -> list[tuple[str, str]]:
    print(f"{title} ({len(targets)} targets, max_workers=2)...", flush=True)
    failures: list[tuple[str, str]] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        futs = {pool.submit(fn, item, force): item["key"] for item in targets}
        for fut in concurrent.futures.as_completed(futs):
            key, ok, info = fut.result()
            status = "PASS" if ok else "FAIL"
            print(f"  [{status}] {key}: {info}", flush=True)
            if not ok:
                failures.append((key, info))
    return failures


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--phase", choices=["static", "walk", "all"], default="all")
    parser.add_argument("--force", action="store_true")
    parser.add_argument("keys", nargs="*")
    args = parser.parse_args()

    targets = [b for b in BOSSES if not args.keys or b["key"] in args.keys]
    if not targets:
        print(f"No matching boss keys: {args.keys}", file=sys.stderr)
        return 2

    failures: list[tuple[str, str]] = []
    if args.phase in ("static", "all"):
        failures.extend(run_phase("Generating static boss sprites", generate_static_one, targets, args.force))
        if failures and args.phase == "all":
            print("Aborting walk phase due to static failures.", file=sys.stderr)
            return 1

    if args.phase in ("walk", "all"):
        failures.extend(run_phase("Generating 4-frame boss walk sheets", generate_walk_one, targets, args.force))

    print(f"Done with {len(failures)} failures.", flush=True)
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
