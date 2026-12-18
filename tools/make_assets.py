#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real ballot-calendar-wheel UI: dark green background,
#4ade80 accent, segmented wheel with days-to-election center,
milestone timeline rows and document checklist. Deterministic:
fixed fictional demo values, no randomness.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (7, 16, 9)
PANEL = (16, 34, 20)
LINE = (38, 80, 47)
GREEN = (74, 222, 128)
GREEN2 = (34, 197, 94)
DARKGREEN = (22, 163, 74)
PALE = (134, 239, 172)
TEXT = (233, 249, 238)
MUTED = (157, 191, 166)
YELLOW = (250, 204, 21)
RED = (248, 113, 113)

# (date, label, when) — same values as the demo.
MILESTONES = [
    ("2026-05-07", "Registration / transfer closing", "in 22d"),
    ("2026-06-06", "Check registration status", "in 52d"),
    ("2026-08-15", "Campaign period starts", "in 122d"),
    ("2026-09-04", "Confirm polling place", "in 142d"),
    ("2026-09-27", "Travel / absence plan", "in 165d"),
    ("2026-10-04", "Election day (1st round)", "in 172d"),
    ("2026-10-25", "Possible second round", "in 193d"),
    ("2026-12-03", "Justification window ends", "in 232d"),
    ("2027-01-02", "Regularize pending issues", "in 262d"),
]
DOCS = [
    ("Official photo ID", True, True),
    ("Proof of new residence", True, False),
    ("Previous voter title", False, True),
    ("Polling place note", False, False),
]
SEG_COLORS = [GREEN, GREEN2, PALE, DARKGREEN, GREEN2, GREEN, PALE, DARKGREEN, GREEN2]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_wheel(d, cx, cy, r, highlight=-1):
    n = len(MILESTONES)
    seg = 360 / n
    d.ellipse([cx - r - 34, cy - r - 34, cx + r + 34, cy + r + 34],
              outline=LINE, width=2)
    for i in range(n):
        a0 = -90 + i * seg + 3
        a1 = -90 + (i + 1) * seg - 3
        width = 40 if i == 5 else 30
        if i == highlight:
            width += 12
        d.arc([cx - r, cy - r, cx + r, cy + r], a0, a1,
              fill=SEG_COLORS[i], width=width)
        mid = math.radians((a0 + a1) / 2)
        lx, ly = cx + (r + 52) * math.cos(mid), cy + (r + 52) * math.sin(mid)
        label = MILESTONES[i][0][5:]
        tw = d.textlength(label, font=font(15))
        d.text((lx - tw / 2, ly - 9), label, font=font(15), fill=MUTED)
    d.ellipse([cx - 92, cy - 92, cx + 92, cy + 92], fill=(10, 26, 15),
              outline=LINE, width=2)
    d.text((cx, cy - 42), "172", font=font(62, True), fill=GREEN, anchor="ma")
    d.text((cx, cy + 30), "days until election", font=font(16), fill=MUTED, anchor="ma")
    d.text((cx, cy + 54), "2026-10-04", font=font(18, True), fill=TEXT, anchor="ma")


def draw_frame(w=1280, h=800, highlight=-1):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -280, w + 180, 300], fill=(20, 83, 45, 90))
    d.ellipse([-280, 320, 320, 780], fill=(13, 43, 22, 80))
    # wheel mark
    draw_wheel_mark(d, 80, 76, 34)
    d.text((132, 40), "ARA 1549 · Election Calendar BR", font=font(38, True), fill=TEXT)
    d.text((134, 90), "Election calendar, voter deadlines and documents planner",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=GREEN)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(10, 36, 18))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # stats
    stats = [("172", "Days until election"), ("2026-10-04", "Election day"),
             ("50%", "Document readiness"), ("22d", "To next milestone")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 140, x + sw, 228], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 156), v, font=font(34, True), fill=GREEN)
        d.text((x + 20, 202), k, font=font(15), fill=MUTED)
    # wheel panel (left)
    rounded(d, [48, 248, 500, 712], 22, fill=PANEL, outline=LINE, width=2)
    d.text((72, 264), "The ballot wheel", font=font(20, True), fill=TEXT)
    draw_wheel(d, 274, 478, 126, highlight=highlight)
    d.text((274, 684), "Registration window (estimate): still open",
           font=font(15), fill=MUTED, anchor="ma")
    # timeline (right)
    rounded(d, [516, 248, w - 48, 712], 22, fill=PANEL, outline=LINE, width=2)
    d.text((540, 264), "Milestone timeline", font=font(20, True), fill=TEXT)
    y = 298
    for i, (date, label, when) in enumerate(MILESTONES[:6]):
        hot = i == highlight
        rounded(d, [540, y, w - 72, y + 40], 14,
                fill=(22, 52, 30) if hot else (10, 24, 13),
                outline=GREEN if hot else LINE, width=2 if hot else 1)
        d.rectangle([540, y + 5, 546, y + 35], fill=GREEN if i == 5 else DARKGREEN)
        d.text((560, y + 10), date, font=font(16, True), fill=GREEN)
        d.text((672, y + 10), label, font=font(16), fill=TEXT)
        tw = d.textlength(when, font=font(15))
        d.text((w - 92 - tw, y + 11), when, font=font(15), fill=MUTED)
        y += 48
    # checklist strip
    y += 6
    d.text((540, y), "Document checklist", font=font(18, True), fill=TEXT)
    y += 32
    x = 540
    for label, required, have in DOCS:
        tw = int(d.textlength(label, font=font(15))) + 52
        if x + tw > w - 72:
            x = 540
            y += 46
        rounded(d, [x, y, x + tw, y + 40], 14, fill=(10, 24, 13),
                outline=RED if (required and not have) else LINE, width=2)
        d.rectangle([x + 12, y + 11, x + 30, y + 29], outline=GREEN, width=2,
                    fill=GREEN if have else None)
        if have:
            d.text((x + 15, y + 9), "✓", font=font(16, True), fill=(10, 36, 18))
        d.text((x + 40, y + 11), label, font=font(15), fill=TEXT)
        x += tw + 12
    d.text((48, 736),
           "Local only · 127.0.0.1:15490 · estimates only — confirm official dates with TSE/TRE/cartório eleitoral",
           font=font(16), fill=MUTED)
    return img


def draw_wheel_mark(d, cx, cy, r):
    for i, color in enumerate([GREEN, GREEN2, PALE, DARKGREEN]):
        d.arc([cx - r, cy - r, cx + r, cy + r], -90 + i * 90 + 6,
              -90 + (i + 1) * 90 - 6, fill=color, width=13)
    d.ellipse([cx - 15, cy - 15, cx + 15, cy + 15], fill=(10, 26, 15),
              outline=LINE, width=2)
    d.line([cx - 7, cy, cx - 2, cy + 6], fill=GREEN, width=4)
    d.line([cx - 2, cy + 6, cx + 8, cy - 7], fill=GREEN, width=4)


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(highlight=0).save(ASSETS / "print.png")
    frames = []
    for i in range(18):  # highlight walks the wheel segments
        frames.append(draw_frame(highlight=i % 9).resize((768, 480))
                      .convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=130, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
