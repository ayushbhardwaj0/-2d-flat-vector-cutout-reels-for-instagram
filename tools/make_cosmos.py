"""Realistic deep-space backdrop (nebula + Milky Way band + coloured stars) as a PNG, procedural, no downloads.
usage: python3 tools/make_cosmos.py out.png [seed] [W H]"""
import sys, numpy as np
from PIL import Image, ImageFilter

out = sys.argv[1]; seed = int(sys.argv[2]) if len(sys.argv) > 2 else 7
W, H = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1440, 2560)
rng = np.random.default_rng(seed)

def noise(w, h, scale):
    g = rng.random((h // scale + 2, w // scale + 2)).astype(np.float32)
    im = Image.fromarray((g * 255).astype(np.uint8)).resize((w + scale * 2, h + scale * 2), Image.BICUBIC)
    return np.asarray(im, np.float32)[:h, :w] / 255

def fbm(w, h, oct=7, base=640):
    a = np.zeros((h, w), np.float32); amp = 1; tot = 0; s = base
    for _ in range(oct):
        a += amp * noise(w, h, max(2, s)); tot += amp; amp *= 0.55; s //= 2
    return a / tot

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
u, v = xx / W, yy / H
# base: very deep blue-black with a soft lift in the middle
img = np.zeros((H, W, 3), np.float32)
img += np.array([0.012, 0.014, 0.035])
# Milky Way band (diagonal), with dust lanes
d = (u - 0.5) * 0.85 + (v - 0.42) * 0.55
band = np.exp(-(d / 0.16) ** 2)
n1, n2, n3 = fbm(W, H, base=512), fbm(W, H, base=256), fbm(W, H, base=128)
glow = band * (0.55 + 0.9 * (n1 - 0.4))
img += glow[..., None] * np.array([0.30, 0.26, 0.34])
dust = np.clip((n2 - 0.52) * 4, 0, 1) * np.exp(-(d / 0.07) ** 2)
img *= (1 - 0.8 * dust)[..., None]
# nebula clouds: magenta / violet / teal / warm gold, shaped by noise
def cloud(cx, cy, r, col, k=1.0, nn=n1):
    m = np.exp(-(((u - cx) / r) ** 2 + ((v - cy) * (H / W) / r) ** 2))
    shape = np.clip((nn * 1.6 - 0.55), 0, 1) ** 1.6
    return (m * shape * k)[..., None] * np.array(col)
img += cloud(0.22, 0.24, 0.42, [0.55, 0.16, 0.62], 1.0, n1)
img += cloud(0.82, 0.30, 0.38, [0.12, 0.30, 0.70], 0.9, n3)
img += cloud(0.60, 0.62, 0.45, [0.70, 0.22, 0.42], 0.7, n2)
img += cloud(0.25, 0.80, 0.40, [0.10, 0.45, 0.55], 0.6, n1)
img += cloud(0.50, 0.40, 0.25, [0.95, 0.72, 0.40], 0.35, n3)   # warm divine core behind the deity
# bright filaments
fil = np.clip((n3 - 0.6) * 5, 0, 1) * np.clip(band + 0.3, 0, 1)
img += fil[..., None] * np.array([0.35, 0.30, 0.55]) * 0.5
img = np.asarray(Image.fromarray(np.clip(img * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2)), np.float32) / 255

# stars: many faint + dense in the band + a few bright with spikes
st = np.zeros((H, W), np.float32); cs = np.zeros((H, W, 3), np.float32)
def add_stars(n, bmin, bmax, inband=False):
    for _ in range(n):
        if inband:
            t = rng.random(); off = rng.normal(0, 0.09)
            x = int(t * W); y = int((0.42 + (off - (t - 0.5) * 0.85) / 0.55) * H)
        else:
            x, y = int(rng.random() * W), int(rng.random() * H)
        if 0 <= x < W and 0 <= y < H:
            b = rng.uniform(bmin, bmax); temp = rng.random()
            col = np.array([1.0, 0.85, 0.7]) if temp < 0.2 else np.array([0.75, 0.85, 1.0]) if temp < 0.55 else np.array([1, 1, 1])
            cs[y, x] += col * b
add_stars(9000, 0.25, 0.9); add_stars(14000, 0.2, 0.8, True)
starimg = np.asarray(Image.fromarray(np.clip(cs * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7)), np.float32) / 255 * 2.2
img += starimg
# bright stars with glow + 4-point spikes
for _ in range(55):
    x, y = rng.random() * W, rng.random() * H; b = rng.uniform(0.5, 1.2); r = rng.uniform(1.5, 3.5)
    x0, x1, y0, y1 = int(max(0, x - 60)), int(min(W, x + 60)), int(max(0, y - 60)), int(min(H, y + 60))
    X, Y = xx[y0:y1, x0:x1] - x, yy[y0:y1, x0:x1] - y
    g = np.exp(-(X * X + Y * Y) / (2 * r * r)) + 0.25 * np.exp(-(X * X + Y * Y) / (2 * (r * 5) ** 2))
    sp = (np.exp(-(Y / 0.9) ** 2) * np.exp(-np.abs(X) / 22) + np.exp(-(X / 0.9) ** 2) * np.exp(-np.abs(Y) / 22)) * 0.6
    col = np.array([0.8, 0.9, 1.0]) if rng.random() < 0.6 else np.array([1.0, 0.88, 0.72])
    img[y0:y1, x0:x1] += ((g + sp) * b)[..., None] * col
# gentle vignette + tone
vig = 1 - 0.55 * (((u - 0.5) * 1.3) ** 2 + ((v - 0.48) * 1.1) ** 2)
img *= np.clip(vig, 0.3, 1)[..., None]
img = 1 - np.exp(-img * 1.6)
Image.fromarray(np.clip(img * 255, 0, 255).astype(np.uint8)).save(out, quality=95)
print('wrote', out)
