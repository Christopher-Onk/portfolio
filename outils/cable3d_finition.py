# Assemble objet et ombre, puis écrit les WebP : python cable3d_finition.py <dossier de sortie>
import sys
import numpy as np
from PIL import Image
load = lambda f: np.asarray(Image.open(f).convert('RGBA')).astype(float)
for n, o in (('A', 'faisceau'), ('T', 'gaine'), ('C', 'collier'), ('E', 'fiche')):
    a, b = load(f'r{n}.png'), load(f'r{n}-ombre.png')
    ao, h, w = a[..., 3] / 255, *a.shape[:2]
    s = np.where(ao < .97, (b[..., 3] / 255 - ao) / np.maximum(1 - ao, .03), 0)
    s = np.clip(s - .10, 0, 1) * .6
    s[:4], s[-4:] = s[4], s[-5]  # raccords sans liseré
    if n in 'AE':
        s = s * np.clip((w - 1 - np.arange(w)[None]) / (w * .09), 0, 1)
    if n == 'C':  # ne garder que le collier : le marquage du câble passe dessous
        y, k = np.arange(h)[:, None] / h * 30, np.clip((w - 1 - np.arange(w)[None]) / (w * .15), 0, 1)
        ao, s = ao * ((y > 8) & (y < 22.6)), s * k * np.clip((25 - y) / 3, 0, 1) * (y > 8)
    al = ao + (1 - ao) * s
    rgb = a[..., :3] * (ao / np.maximum(al, 1e-4))[..., None]
    im = Image.fromarray(np.dstack([rgb, al * 255]).round().clip(0, 255).astype('uint8'))
    if n == 'T':  # longueur répétée, marquage centré
        im = im.crop((0, round(h * 40 / 480), w, round(h * 370 / 480)))
    im.save(f'{sys.argv[1]}/{o}.webp', quality=88, method=6, alpha_quality=95)
