"""Renders the material swatch textures (procedural, no photos). Run: python3 tools/make-textures.py"""
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(7)
N = 160
def save(name, arr):
    Image.fromarray(np.clip(arr, 0, 255).astype('uint8')).save(f'assets/materials/{name}.jpg', quality=82)
def flat(rgb, grain=3):
    a = np.ones((N, N, 3)) * rgb + rng.normal(0, grain, (N, N, 1))
    return a
def wood(light, dark, rings=9, wave=14, noise=10):
    y, x = np.mgrid[0:N, 0:N]
    warp = np.sin(x / wave * 0.5 + rng.uniform(0, 6)) * 5 + np.sin(x / 31.0) * 7
    t = (np.sin((y + warp) / N * rings * np.pi * 2) + 1) / 2
    fine = Image.fromarray((rng.random((N, N)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.6))
    fine = np.asarray(fine) / 255.0
    streak = np.asarray(Image.fromarray((rng.random((N, 8)) * 255).astype('uint8')).resize((N, N), Image.BILINEAR)) / 255.0
    m = np.clip(t * 0.55 + streak * 0.35 + fine * 0.1, 0, 1)[..., None]
    a = np.array(light) * (1 - m) + np.array(dark) * m
    return a + rng.normal(0, noise * 0.3, (N, N, 1))
def gloss(rgb):
    y, x = np.mgrid[0:N, 0:N]
    s = np.exp(-((x - y * 1.0 - 20) / 18.0) ** 2) * 90
    return np.ones((N, N, 3)) * rgb + s[..., None]
save('white', flat((243, 241, 236)))
save('grey', flat((136, 140, 146)))
save('black', flat((38, 39, 43)))
save('natural', wood((222, 194, 150), (196, 160, 112), rings=6))
save('raw', wood((205, 172, 126), (172, 134, 90), rings=7))
save('birch', wood((233, 210, 166), (205, 175, 125), rings=11))
save('oak', wood((201, 163, 103), (150, 108, 58), rings=8))
save('mdf', flat((196, 170, 132), grain=6))
save('hardboard', flat((150, 106, 66), grain=7))
save('gloss', gloss((247, 247, 245)))
save('hpl', flat((230, 232, 234), grain=2))
save('solid', gloss((236, 234, 228)))
