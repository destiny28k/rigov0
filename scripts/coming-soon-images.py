# Makes the branded "Photos coming soon" placeholders (1536x1024) used for series without real photos.
# Usage: python scripts/coming-soon-images.py <rigov2 folder> <output folder>   (edit the list at the bottom)
import sys, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
root, out = sys.argv[1], sys.argv[2]
FONT = root + "/app/fonts/Satoshi-Variable.woff2"
def font(size, weight):
    f = ImageFont.truetype(FONT, size); f.set_variation_by_axes([weight]); return f
W, H = 1536, 1024
BG = (27, 23, 20)
def make(name, subtitle, fname):
    im = Image.new("RGB", (W, H), BG)
    # soft warm glow, like a light switched on in a dark room
    glow = Image.new("L", (W, H), 0); g = ImageDraw.Draw(glow)
    for r in range(520, 0, -4):
        g.ellipse((W/2 - r*1.25, H*0.46 - r, W/2 + r*1.25, H*0.46 + r), fill=int(70 * (1 - r/520) ** 1.6))
    glow = glow.filter(ImageFilter.GaussianBlur(40))
    im = Image.composite(Image.new("RGB", (W, H), (120, 96, 70)), im, glow)
    d = ImageDraw.Draw(im)
    logo = Image.open(root + "/public/images/rigo-logo-white.png").convert("RGBA")
    lw = 150; logo = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
    im.paste(logo, (90, 80), logo)
    def center(text, y, f, fill, spacing=0):
        if spacing:
            widths = [d.textlength(ch, font=f) for ch in text]; total = sum(widths) + spacing * (len(text) - 1); x = (W - total) / 2
            for ch, w in zip(text, widths): d.text((x, y), ch, font=f, fill=fill); x += w + spacing
        else:
            d.text(((W - d.textlength(text, font=f)) / 2, y), text, font=f, fill=fill)
    center(name, 330, font(150, 400), (245, 240, 232))
    if subtitle: center(subtitle.upper(), 520, font(30, 500), (200, 186, 168), spacing=10)
    d.line((W/2 - 60, 610, W/2 + 60, 610), fill=(170, 140, 100), width=2)
    center("PHOTOS COMING SOON", 650, font(34, 500), (230, 222, 210), spacing=9)
    im.save(f"{out}/{fname}.png", optimize=True)
for name, sub, fn in [("Olive", "Series", "coming-soon-olive"), ("Neo", "Series", "coming-soon-neo"), ("Magic", "Series", "coming-soon-magic"),
                      ("Blaze", "Series", "coming-soon-blaze"), ("Unik Back Choke", "Series", "coming-soon-unik-back-choke"),
                      ("Xylo", "Series", "coming-soon-xylo"), ("UFO", "Series", "coming-soon-ufo"), ("Stadium Light", "", "coming-soon-stadium-light")]:
    make(name, sub, fn); print(fn)
