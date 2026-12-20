# Makes the green "Cranio Patient" icons from the small brain line-art in icon-brain.b64 (run by the APK build).
import base64, io, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
brain = Image.open(io.BytesIO(base64.b64decode(open(os.path.join(HERE, 'icon-brain.b64')).read()))).convert('L')

def font(sz):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf']:
        if os.path.exists(p):
            return ImageFont.truetype(p, sz)
    return ImageFont.load_default(sz)

def art():
    g = Image.linear_gradient('L').resize((512, 512))
    c = ImageOps.colorize(g, (52, 178, 104), (20, 112, 56)).convert('RGBA')
    white = Image.new('RGBA', brain.size, (255, 255, 255, 255))
    c.paste(white, (99, 117), brain)
    glow = Image.new('RGBA', (512, 512), (0, 0, 0, 0))
    d = ImageDraw.Draw(glow)
    d.ellipse((226 - 30, 298 - 30, 226 + 30, 298 + 30), fill=(255, 175, 60, 120))
    glow = glow.filter(ImageFilter.GaussianBlur(9))
    c = Image.alpha_composite(c, glow)
    d = ImageDraw.Draw(c)
    d.ellipse((226 - 9, 298 - 9, 226 + 9, 298 + 9), fill=(255, 150, 30, 255))
    f = font(50)
    t = 'Cranio Patient'
    w = d.textlength(t, font=f)
    d.text(((512 - w) / 2, 405), t, font=f, fill=(255, 255, 255, 255))
    return c.convert('RGB')

A = art()
def save(im, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path)
save(A.resize((512, 512), Image.LANCZOS), os.path.join(ROOT, 'icon-512.png'))
save(A.resize((192, 192), Image.LANCZOS), os.path.join(ROOT, 'icon-192.png'))
m = Image.new('RGB', (512, 512), A.getpixel((256, 40)))
m.paste(A.resize((400, 400), Image.LANCZOS), (56, 56))
save(m, os.path.join(ROOT, 'icon-maskable-512.png'))
for dn, s in [('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)]:
    p = os.path.join(HERE, 'icons', 'mipmap-' + dn)
    sq = A.crop((20, 20, 492, 492)).resize((s, s), Image.LANCZOS)
    save(sq, os.path.join(p, 'ic_launcher.png'))
    big = m.resize((s * 4, s * 4), Image.LANCZOS)
    mk = Image.new('L', (s * 4, s * 4), 0)
    ImageDraw.Draw(mk).ellipse((0, 0, s * 4 - 1, s * 4 - 1), fill=255)
    r = Image.new('RGBA', (s * 4, s * 4), (0, 0, 0, 0))
    r.paste(big, (0, 0), mk)
    save(r.resize((s, s), Image.LANCZOS), os.path.join(p, 'ic_launcher_round.png'))
print('icons made')
