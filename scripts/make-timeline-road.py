"""Generate the transparent timeline road from the same curve the page uses.

Reads src/lib/timeline-road.json and writes
public/assets/img/art/timeline-road.webp.
"""
from __future__ import annotations

import json
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SPEC = json.loads((ROOT / "src/lib/timeline-road.json").read_text(encoding="utf-8"))
OUT = ROOT / "public/assets/img/art/timeline-road.webp"

W, H = 720, 3840
A, BENDS, PHASE, HALF = (SPEC[k] for k in ("amplitude", "bends", "phase", "halfWidth"))
random.seed(2016)

BASE = (208, 163, 96, 255)
LIGHT = (229, 190, 132)
MID = (193, 144, 78)
DARK = (164, 112, 58)
EDGE = (146, 96, 47)


def cx(y: float) -> float:
    t = y / H
    return W * (0.5 + A * math.sin(math.pi * 2 * BENDS * t + PHASE))


def jitter(x: float, seed: float) -> float:
    # Hand-painted edge wobble; deterministic and continuous along y.
    return (
        math.sin(x * 0.031 + seed) * 3.2
        + math.sin(x * 0.087 + seed * 2.3) * 1.6
        + math.sin(x * 0.19 + seed * 4.1) * 0.7
    )


def road_outline():
    left, right = [], []
    for y in range(-12, H + 13, 3):
        yy = max(0, min(H, y))
        spread = W * HALF
        left.append((cx(yy) - spread + jitter(y, 1.7), y))
        right.append((cx(yy) + spread + jitter(y, 4.2), y))
    return left, right


left_edge, right_edge = road_outline()
mask = Image.new("L", (W, H), 0)
md = ImageDraw.Draw(mask)
md.polygon(left_edge + list(reversed(right_edge)), fill=255)
# Rounded ends.
for y in (0, H):
    r = W * HALF - 3
    md.ellipse((cx(y) - r, y - r, cx(y) + r, y + r), fill=255)

canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))

# Broad gouache fill, slightly wider toward the centre.
canvas.paste(Image.new("RGBA", (W, H), BASE), (0, 0), mask)

detail = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(detail)

# Soft lighter path down the middle.
band = []
for y in range(0, H + 1, 8):
    band.append((cx(y) - W * HALF * 0.46, y))
for y in range(H, -1, -8):
    band.append((cx(y) + W * HALF * 0.46, y))
d.polygon(band, fill=LIGHT + (64,))
detail = detail.filter(ImageFilter.GaussianBlur(10))
d = ImageDraw.Draw(detail)

# Dry-brush streaks following the road.
for _ in range(5200):
    y = random.uniform(0, H)
    t = y / H
    slope = A * math.pi * 2 * BENDS * math.cos(math.pi * 2 * BENDS * t + PHASE)
    off = random.uniform(-0.94, 0.94) * W * HALF
    xx = cx(y) + off
    length = random.uniform(10, 76)
    width = random.uniform(1.0, 4.8)
    col = random.choice((LIGHT, LIGHT, MID, MID, DARK))
    alpha = random.randint(24, 76)
    dx = slope * length
    # Keep streaks inside the road; clipped by the mask afterwards.
    d.line((xx, y, xx + dx, y + length), fill=col + (alpha,), width=max(1, round(width)))

# Speckled grit and pebbles.
for _ in range(3600):
    y = random.uniform(0, H)
    off = random.uniform(-0.95, 0.95) * W * HALF
    xx = cx(y) + off
    r = random.uniform(0.7, 2.6)
    col = random.choice((DARK, EDGE, LIGHT, (238, 207, 156)))
    d.ellipse((xx - r, y - r, xx + r, y + r), fill=col + (random.randint(36, 110),))

# Darker, uneven shoulders.
for side, seed in ((-1, 1.7), (1, 4.2)):
    pts = []
    for y in range(0, H + 1, 4):
        pts.append((cx(y) + side * (W * HALF - 5) + jitter(y, seed), y))
    d.line(pts, fill=EDGE + (128,), width=7, joint="curve")
    pts2 = [(x + side * 7, y) for x, y in pts]
    d.line(pts2, fill=DARK + (52,), width=5, joint="curve")

# Clip details to the road and composite.
detail.putalpha(Image.composite(detail.getchannel("A"), Image.new("L", (W, H), 0), mask))
canvas = Image.alpha_composite(canvas, detail)

# Fine paper grain so the road sits in the printed page rather than on top of it.
grain = Image.effect_noise((W, H), 22).convert("L")
grain_rgba = Image.merge("RGBA", (grain, grain, grain, Image.new("L", (W, H), 0)))
grain_rgba.putalpha(Image.composite(Image.new("L", (W, H), 18), Image.new("L", (W, H), 0), mask))
canvas = Image.alpha_composite(canvas, grain_rgba)

# Slightly feather the outer edge so it reads as paint on paper.
alpha = canvas.getchannel("A").filter(ImageFilter.GaussianBlur(0.6))
canvas.putalpha(alpha)

OUT.parent.mkdir(parents=True, exist_ok=True)
canvas.save(OUT, "WEBP", quality=86, method=6)
print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size / 1024:.0f} KB)")
