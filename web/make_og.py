# Imágenes para compartir (1200x630) y favicons.
# Uso: python3 web/make_og.py <carpeta con SpaceGrotesk.ttf y JBMono.ttf (Google Fonts)>
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'site', 'img'); OUT = os.path.join(IMG, 'og'); os.makedirs(OUT, exist_ok=True)
FONTS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'web', 'fonts')
def font(name, size, wght):
    f = ImageFont.truetype(os.path.join(FONTS, name), size)
    try: f.set_variation_by_axes([wght])
    except Exception: pass
    return f
W, H = 1200, 630
BG = (10, 10, 10); TXT = (237, 237, 235); DIM = (160, 160, 156); ACC = (179, 224, 163)
SRC = {'home': ('v_full', 'PO Tools'), 'particles': ('v_particles', 'Particles'), 'dof': ('v_dof', 'DOF'), 'glass': ('v_glass_fluted', 'Glass'),
       'movie': ('v_movie_warm', 'Movie'), 'lens-fx': ('v_lens_full', 'Lens FX'), 'shots': ('v_full', 'Shots'),
       'palette': ('ui_palette', 'Palette'), 'po-bar': ('ui_installer_win', 'PO Bar')}
def cover(im):
    r = max(W / im.width, H / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2; return im.crop((x, y, x + W, y + H))
def contain(im):
    base = Image.new('RGB', (W, H), BG)
    r = min((W - 112) / im.width, 335 / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    base.paste(im, ((W - im.width) // 2, 112)); return base
def mark(d, x, y):
    d.ellipse((x, y, x + 40, y + 40), outline=TXT, width=2)
    d.ellipse((x + 31, y - 3, x + 43, y + 9), fill=ACC)
    f = font('JBMono.ttf', 13, 700); d.text((x + 20, y + 20), 'PO', font=f, fill=TXT, anchor='mm')
for slug, (src, name) in SRC.items():
    im = Image.open(os.path.join(IMG, src + '.webp')).convert('RGB')
    ui = src.startswith('ui_')
    base = contain(im) if ui else cover(im)
    # degradado oscuro abajo para que el texto se lea
    g = Image.new('L', (1, H)); [g.putpixel((0, y), int(235 * max(0, (y - H * .42) / (H * .58)) ** 1.3)) for y in range(H)]
    base = Image.composite(Image.new('RGB', (W, H), BG), base, g.resize((W, H)))
    d = ImageDraw.Draw(base)
    mark(d, 56, 50); d.text((108, 70), 'PO Tools', font=font('SpaceGrotesk.ttf', 24, 500), fill=TXT, anchor='lm')
    d.text((W - 56, 70), 'TOUCHDESIGNER', font=font('JBMono.ttf', 16, 500), fill=TXT, anchor='rm')
    big = font('SpaceGrotesk.ttf', 132 if len(name) < 9 else 116, 500)
    d.text((52, H - 92), name, font=big, fill=TXT, anchor='ls')
    d.text((58, H - 50), 'by Pao Olea  ·  tools.paoolea.com', font=font('JBMono.ttf', 18, 400), fill=DIM, anchor='ls')
    base.save(os.path.join(OUT, slug + '.jpg'), quality=86, optimize=True, progressive=True)
    print('og', slug)
# favicons: el mismo círculo "PO" del logo
def fav(size):
    s = size * 4; im = Image.new('RGBA', (s, s), BG + (255,)); d = ImageDraw.Draw(im)
    pad, w = s * .14, max(2, round(s * .06))
    d.ellipse((pad, pad, s - pad, s - pad), outline=TXT, width=w)
    r = s * .11; cx, cy = s - pad - r * .6, pad + r * .6; d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=ACC)
    d.text((s / 2, s / 2), 'PO', font=font('JBMono.ttf', round(s * .28), 700), fill=TXT, anchor='mm')
    return im.resize((size, size), Image.LANCZOS)
SITE = os.path.dirname(IMG)
fav(48).save(os.path.join(SITE, 'favicon-48.png')); fav(180).save(os.path.join(SITE, 'apple-touch-icon.png'))
fav(48).save(os.path.join(SITE, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
open(os.path.join(SITE, 'favicon.svg'), 'w').write(
 '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a0a0a"/>'
 '<circle cx="32" cy="32" r="22" fill="none" stroke="#ededeb" stroke-width="3.5"/><circle cx="49" cy="15" r="6.5" fill="#b3e0a3"/>'
 '<text x="32" y="38.5" text-anchor="middle" font-family="JetBrains Mono,Consolas,monospace" font-weight="700" font-size="17" fill="#ededeb">PO</text></svg>\n')
print('favicons')
