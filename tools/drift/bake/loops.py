# py bake/loops.py <folder with <piece>/take_N.wav> piece:take:seconds:page/name ... : cut where the music meets itself again, blend the seam, level, pack
import sys, subprocess, os, numpy as np, soundfile as sf
SRC, OUT = sys.argv[1], '../../showcase/'
for job in sys.argv[2:]:
    piece, k, want, n = job.split(':'); n = n.replace('/', '/a/'); y, sr = sf.read(f'{SRC}/{piece}/take_{k}.wav'); want = float(want); H = 512; m = y.mean(1); N = len(m) // H - 2; S = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(m, 2 * H)[::H][:N] * np.hanning(2 * H), axis=1))[:, 2:220]; L = np.log1p(S * 8); L -= L.mean(0); fps = sr / H
    A, W, best = int(0.4 * fps), int(7 * fps), (-9, 0); h = L[A:A + W].ravel(); h /= np.linalg.norm(h)
    for d in range(int((want - 9) * fps), int((want + 9) * fps)):
        if A + d + W >= N: break
        q = L[A + d:A + d + W].ravel(); c = h @ q / np.linalg.norm(q); best = max(best, (c, d))
    c, d = best; a = A * H; X = int(1.8 * sr); r = np.linspace(-400, 400, 81).astype(int); fine = max(r, key=lambda o: float(m[a:a + X] @ m[a + d * H + o:a + d * H + o + X])); e = a + d * H + fine; z = y[a:e].copy(); f = np.linspace(0, 1, X)[:, None]; z[:X] = z[:X] * np.sqrt(f) + y[e:e + X] * np.sqrt(1 - f); w = sr // 2; lv = np.array([np.sqrt((z[i:i + w] ** 2).mean()) for i in range(0, len(z) - w, w)]); lv = np.sqrt((lv[lv > lv.max() * 0.15] ** 2).mean()); z *= min(10 ** (-17.5 / 20) / lv, 0.97 / np.abs(z).max()); t = f'{SRC}/{piece}/loop.wav'; sf.write(t, z, sr); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t, '-map_metadata', '-1', '-ar', '44100', '-b:a', '96k', '-id3v2_version', '0', '-write_id3v1', '0', '-fflags', '+bitexact', '-flags:a', '+bitexact', OUT + n + '.mp3'], check=True); print(n, k, 'match', round(float(c), 2), 'length', round(len(z) / sr, 2), 's', os.path.getsize(OUT + n + '.mp3') // 1024, 'KB')
