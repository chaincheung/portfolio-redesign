#!/usr/bin/env python3
"""
Option 3 — isometric crypto-alert hero composite (saved 2026-07-18).

Settings locked at last approved iteration:
  - Skew: rotate 45° + Y-squash 0.55
  - Extrusion: 12px (50% of original 24)
  - Cards: +25% vs base plate sizes
  - Chart (Jimothy): +25% vs base 1100×700
  - No dotted connectors
  - Soft navy shadow: blur-then-iso skew
  - Composition: chart mid, world focal overlap, orbit on edges

Outputs:
  public/images/hero/crypto-alert-hero-iso.png
  public/images/projects/crypto-alert-system/hero-iso-composite.png

Preview: /project/crypto-alert-system/hero/3
"""

from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

ROOT = Path(__file__).resolve().parents[1]
ASSETS = Path.home() / ".cursor/projects/Users-johncheung-portfolio-redesign/assets"
HERO = ROOT / "public/images/hero/crypto-alert-hero-iso.png"
PROJ = ROOT / "public/images/projects/crypto-alert-system/hero-iso-composite.png"

ISO_Y_SQUASH = 0.55
EXTRUDE = 12
SHADOW_PRE_BLUR = 14
SHADOW_OPACITY = 120
CARD_SCALE = 1.25
CHART_SCALE = 1.25


def find_chart():
    for name in (
        "Screenshot_2026-07-17_at_10.37.30_PM-14abacc7-9820-4074-b8d2-5bd6d9e9d6b1.png",
        "Screenshot_2026-07-17_at_10.37.30_PM-27930ac5-a8c4-4c42-863d-5516f5a921ce.png",
    ):
        p = ASSETS / name
        if p.exists():
            return p
    raise FileNotFoundError("Jimothy chart screenshot not found in assets")


SRC = {
    "chart": None,  # set in main
    "world": ASSETS / "Screenshot_2026-07-17_at_10.41.17_PM-3caed850-2dc8-4ed6-b8e3-4043b5cec482.png",
    "febu": ASSETS / "Screenshot_2026-07-17_at_10.39.38_PM-797fc2f7-87f6-4981-9a0e-a3e451722a5f.png",
    "ansem": ASSETS / "Screenshot_2026-07-17_at_10.40.47_PM-dfb1239b-47f7-4194-b365-f792eed208af.png",
    "world-pump": ASSETS / "Screenshot_2026-07-17_at_10.41.38_PM-2f6b84f4-fe98-4dbd-a2ef-943b8e2a7d20.png",
    "rif": ASSETS / "Screenshot_2026-07-17_at_10.38.03_PM-c2e1aee9-ec88-4044-8b85-dac3f317adf9.png",
    "soldiers": ASSETS / "Screenshot_2026-07-17_at_10.40.03_PM-4d99c8ba-223e-4e14-80c7-f00647220df9.png",
}


def trim(im, pad=4):
    arr = np.asarray(im.convert("RGB"))
    L = 0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]
    sat = arr.astype(np.float32).std(2)
    ys, xs = np.where((L > 12) | (sat > 7))
    if len(xs) == 0:
        return im
    return im.crop(
        (
            max(0, xs.min() - pad),
            max(0, ys.min() - pad),
            min(arr.shape[1], xs.max() + pad),
            min(arr.shape[0], ys.max() + pad),
        )
    )


def plate(path_or_im, fw, fh, radius=22, fill=(18, 28, 48, 255)):
    if isinstance(path_or_im, (str, Path)):
        im = trim(Image.open(path_or_im).convert("RGB"))
    else:
        im = trim(path_or_im.convert("RGB"))
    scale = min(fw / im.width, fh / im.height)
    nw, nh = max(1, int(im.width * scale)), max(1, int(im.height * scale))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    im = ImageEnhance.Brightness(im).enhance(1.12)
    im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.08)).enhance(1.08)
    base = Image.new("RGBA", (fw, fh), fill)
    mask = Image.new("L", (fw, fh), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, fw - 1, fh - 1), radius=radius, fill=255)
    base.putalpha(mask)
    base.paste(im.convert("RGBA"), ((fw - nw) // 2, max(4, (fh - nh) // 2 - 4)))
    base.putalpha(mask)
    rim = Image.new("RGBA", (fw, fh), (0, 0, 0, 0))
    ImageDraw.Draw(rim).rounded_rectangle(
        (1, 1, fw - 2, fh - 2), radius=max(1, radius - 1), outline=(255, 255, 255, 55), width=2
    )
    return Image.alpha_composite(base, rim)


def iso_tile_face(im):
    r = im.rotate(45, expand=True, resample=Image.Resampling.BICUBIC)
    rw, rh = r.size
    r = r.resize((rw, max(1, int(rh * ISO_Y_SQUASH))), Image.Resampling.LANCZOS)
    bbox = r.getbbox()
    return r.crop(bbox) if bbox else r


def extrude_down(face, depth=EXTRUDE):
    canvas = Image.new("RGBA", (face.size[0] + 4, face.size[1] + depth + 4), (0, 0, 0, 0))
    alpha = face.split()[-1]
    for i in range(depth, 0, -1):
        t = i / depth
        col = (int(18 + 22 * (1 - t)), int(28 + 30 * (1 - t)), int(48 + 40 * (1 - t)))
        layer = Image.new("RGBA", face.size, (*col, 255))
        layer.putalpha(alpha)
        canvas.alpha_composite(layer, (0, int(depth * i / depth)))
    canvas.alpha_composite(face, (0, 0))
    return canvas


def skewed_shadow(fw, fh, radius=22, pre_blur=SHADOW_PRE_BLUR, opacity=SHADOW_OPACITY):
    pad = pre_blur * 3 + 8
    mask = Image.new("L", (fw + pad * 2, fh + pad * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (pad, pad, pad + fw - 1, pad + fh - 1), radius=radius, fill=255
    )
    mask = mask.filter(ImageFilter.GaussianBlur(pre_blur))
    mask = mask.point(lambda p: int(p * opacity / 255))
    sh = Image.new("RGBA", mask.size, (12, 22, 55, 0))
    sh.putalpha(mask)
    return iso_tile_face(sh)


def make_iso(path_or_im, fw, fh, radius=22):
    face = iso_tile_face(plate(path_or_im, fw, fh, radius))
    slab = extrude_down(face)
    sh = skewed_shadow(fw, fh, radius=radius)
    ox, oy = 8, 14
    pad = 8
    cw = max(slab.size[0], sh.size[0] + ox) + pad * 2
    ch = max(slab.size[1], sh.size[1] + oy) + pad * 2
    canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    sx = (cw - slab.size[0]) // 2
    sy = (ch - slab.size[1]) // 2
    shx = sx + (slab.size[0] - sh.size[0]) // 2 + ox
    shy = sy + (slab.size[1] - sh.size[1]) // 2 + oy
    canvas.alpha_composite(sh, (shx, shy))
    canvas.alpha_composite(slab, (sx, sy))
    return canvas.crop(canvas.getbbox())


def sz(n, s=CARD_SCALE):
    return max(1, int(round(n * s)))


def main():
    SRC["chart"] = find_chart()
    W, H = 1920, 1080
    arr = np.zeros((H, W, 4), np.uint8)
    yy = np.linspace(0, 1, H)[:, None]
    xx = np.linspace(0, 1, W)[None, :]
    arr[:, :, 0] = (22 + 28 * xx + 18 * yy + 12 * xx * yy).astype(np.uint8)
    arr[:, :, 1] = (42 + 8 * (1 - xx) + 6 * yy * (1 - xx) - 10 * yy * xx).clip(0, 255).astype(np.uint8)
    arr[:, :, 2] = (78 + 28 * xx + 32 * yy).astype(np.uint8)
    arr[:, :, 3] = 255
    canvas = Image.fromarray(arr, "RGBA")

    blooms = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(blooms)
    for cx, cy, rx, ry, col in [
        (W * 0.55, H * 0.42, 700, 480, (90, 50, 160, 70)),
        (W * 0.22, H * 0.22, 480, 340, (40, 160, 170, 45)),
        (W * 0.78, H * 0.78, 420, 320, (70, 40, 140, 55)),
    ]:
        bd.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=col)
    canvas = Image.alpha_composite(canvas, blooms.filter(ImageFilter.GaussianBlur(110)))

    chart = make_iso(
        SRC["chart"], sz(1100, CHART_SCALE), sz(700, CHART_SCALE), radius=sz(28, CHART_SCALE)
    )
    world = make_iso(SRC["world"], sz(300), sz(400), radius=sz(24))
    febu = make_iso(SRC["febu"], sz(240), sz(240), sz(22))
    ansem = make_iso(SRC["ansem"], sz(240), sz(240), sz(22))
    soldiers = make_iso(SRC["soldiers"], sz(220), sz(220), sz(22))
    pump = make_iso(SRC["world-pump"], sz(230), sz(230), sz(22))
    rif = make_iso(SRC["rif"], sz(250), sz(250), sz(22))

    chart_xy = ((W - chart.width) // 2, 160)
    cx, cy = chart_xy
    cw, ch = chart.size

    layers = [
        (febu, cx + int(cw * 0.02), cy - int(febu.height * 0.42)),
        (ansem, cx + cw - ansem.width - int(cw * 0.04), cy - int(ansem.height * 0.48)),
        (soldiers, cx + cw - int(soldiers.width * 0.55), cy + int(ch * 0.22)),
        (pump, cx + int(cw * 0.06), cy + ch - int(pump.height * 0.72)),
        (world, (W - world.width) // 2 + 10, cy - int(world.height * 0.15)),
        (rif, cx + cw - int(rif.width * 0.78), cy + ch - int(rif.height * 0.70)),
    ]

    def paste(c, im, xy):
        x = max(12, min(W - im.width - 12, int(xy[0])))
        y = max(12, min(H - im.height - 12, int(xy[1])))
        c.alpha_composite(im, (x, y))

    canvas.alpha_composite(chart, chart_xy)
    for im, x, y in layers:
        paste(canvas, im, (x, y))

    final = canvas.convert("RGB")
    final = ImageEnhance.Brightness(final).enhance(1.08)
    final = ImageEnhance.Contrast(final).enhance(1.06)
    final = ImageEnhance.Color(final).enhance(1.1)

    HERO.parent.mkdir(parents=True, exist_ok=True)
    PROJ.parent.mkdir(parents=True, exist_ok=True)
    final.save(HERO, optimize=True, quality=94)
    final.save(PROJ, optimize=True, quality=94)
    print(f"wrote {HERO}")
    print(f"wrote {PROJ}")


if __name__ == "__main__":
    main()
