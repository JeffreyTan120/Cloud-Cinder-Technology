# py bake/peaks_pack.py <work folder>: h.bin and s.bin -> peaks_h.webp (16-bit height, 512) and peaks_n.webp (slope x, slope z, shade, shadow height, 1024)
import sys, os, numpy as np
from PIL import Image
D = sys.argv[1]; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../showcase/wings/a/'); R = 1024
h = np.fromfile(D + '/h.bin', np.float32).reshape(R, R, 4); s = np.fromfile(D + '/s.bin', np.float32).reshape(R, R, 4); H = h[..., 0] + h[..., 3]; print('km', H.min(), H.max(), 'slope', np.abs(h[..., 1:3]).max(), 'ao', s[..., 1].min(), s[..., 1].max())
q = H.reshape(512, 2, 512, 2).mean((1, 3)); v = np.clip(q / 4.0 * 65535, 0, 65535).astype(np.uint16); Image.fromarray(np.dstack([v & 255, v >> 8, v * 0]).astype(np.uint8)).save(O + 'peaks_h.webp', lossless=True, quality=100, method=6)
e = lambda a: np.clip(np.sign(a) * np.sqrt(np.abs(a) / 3.0) * 0.5 + 0.5, 0, 1); T = [e(h[..., 1]), e(h[..., 2]), np.clip(s[..., 1], 0, 1), np.clip((s[..., 0] - H) / 0.8 * 0.5 + 0.5, 0, 1)]
Image.fromarray((np.vstack(T) * 255).astype(np.uint8)).save(O + 'peaks_n.webp', quality=78, method=6); i = np.unravel_index(H.argmax(), H.shape); print('top at', i, [os.path.getsize(O + f) // 1024 for f in ('peaks_h.webp', 'peaks_n.webp')], 'KB')
for t in (1.2, 1.5, 1.8, 2.1): print('above', t, round(float((H > t).mean()), 3))
Image.fromarray((np.clip(H / H.max(), 0, 1) * 255).astype(np.uint8)).save(D + '/h.png')
