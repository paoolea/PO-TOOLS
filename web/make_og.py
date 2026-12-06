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
LOGO = Image.open(os.path.join(ROOT, 'web', 'logo_og.png')).convert('RGBA') if os.path.exists(os.path.join(ROOT, 'web', 'logo_og.png')) else None
def mark(base, x, y):
    # logo de PO Tools (web/logo_og.png, hecho desde site/img/logoPOTOOLS.svg)
    lg = LOGO.resize((60, round(60 * LOGO.height / LOGO.width)), Image.LANCZOS)
    base.paste(lg, (x, y), lg)
for slug, (src, name) in SRC.items():
    im = Image.open(os.path.join(IMG, src + '.webp')).convert('RGB')
    ui = src.startswith('ui_')
    base = contain(im) if ui else cover(im)
    # degradado oscuro abajo para que el texto se lea
    g = Image.new('L', (1, H)); [g.putpixel((0, y), int(235 * max(0, (y - H * .42) / (H * .58)) ** 1.3)) for y in range(H)]
    base = Image.composite(Image.new('RGB', (W, H), BG), base, g.resize((W, H)))
    d = ImageDraw.Draw(base)
    mark(base, 52, 46); d.text((124, 70), 'PO Tools', font=font('SpaceGrotesk.ttf', 24, 500), fill=TXT, anchor='lm')
    d.text((W - 56, 70), 'TOUCHDESIGNER', font=font('JBMono.ttf', 16, 500), fill=TXT, anchor='rm')
    big = font('SpaceGrotesk.ttf', 132 if len(name) < 9 else 116, 500)
    d.text((52, H - 92), name, font=big, fill=TXT, anchor='ls')
    d.text((58, H - 50), 'by Pao Olea  ·  tools.paoolea.com', font=font('JBMono.ttf', 18, 400), fill=DIM, anchor='ls')
    base.save(os.path.join(OUT, slug + '.jpg'), quality=86, optimize=True, progressive=True)
    print('og', slug)
print('og listo')
