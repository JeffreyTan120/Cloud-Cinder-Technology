# py bake/room_pack.py <folder of room.py> <work folder> : the four light pictures as webp (two sizes) and the plain mesh for room_pack.mjs
import sys, numpy as np; from PIL import Image
R, W = sys.argv[1:3]; O = '../../showcase/train/a/'; rng = np.random.default_rng(3); MAX = {'lamp': 5.0, 'window': 1.6, 'phone': 1.6, 'sun': 5.0}; WIDE = {'lamp': 3000, 'window': 2000, 'phone': 1000, 'sun': 2000}
for k, m in MAX.items():
    a = np.load(f'{R}/room_{k}.npy')[..., :3].astype(np.float32); h, w, _ = a.shape
    for tag, f in (('', 1.0), ('_s', 0.5)):
        W2 = round(WIDE[k] * f); H2 = round(W2 * h / w); lo = np.minimum(a, m * 1.6); ch = [np.asarray(Image.fromarray(lo[..., c]).resize((W2, H2), Image.LANCZOS)) for c in range(3)]; e = np.clip(np.stack(ch, -1) / m, 0, 1) ** (1 / 3) * 255; e = np.clip(e + rng.random(e.shape) - .5, 0, 255).round().astype(np.uint8); p = f'{O}r_{k}{tag}.webp'; Image.fromarray(e).save(p, quality=92 if k == 'lamp' else 88, method=6); import os; print(p, W2, H2, os.path.getsize(p) // 1024, 'KB')
z = np.load(f'{R}/room.npz'); v = z['v']; P = np.stack([v[:, 1], v[:, 2] - float(z['table']), v[:, 0]], 1) * 10; q = np.zeros((len(P), 4), np.int16); q[:, :3] = np.round(P / 30 * 32767); q.tofile(f'{W}/v.bin'); z['f'].astype(np.uint32).tofile(f'{W}/f.bin'); print(len(P), len(z['f']), P.min(0), P.max(0), 'lamp', z['lamp'], 'cup', z['cup'], 'cam', z['cam'], 'win', z['window'])
