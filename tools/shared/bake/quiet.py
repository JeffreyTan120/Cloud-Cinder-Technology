# py bake/quiet.py <work folder> : (run in tools/shared) the small sounds of the train and the planet, made from noise and sine waves -> showcase/train/a/fx2.mp3 + table2.js
import sys, json, subprocess, os, numpy as np, soundfile as sf; from scipy.signal import butter, sosfilt, sosfiltfilt
SR = 44100; rng = np.random.default_rng(11); W = sys.argv[1]; os.makedirs(W, exist_ok=True)
def bp(x, lo, hi, n=2):
    s = butter(n, [max(lo, 5) / (SR / 2), min(hi, 21000) / (SR / 2)], 'band', output='sos'); return sosfilt(s, x)
def lp(x, f, n=2): return sosfilt(butter(n, f / (SR / 2), output='sos'), x)
def loop(f, d, x=.5): # a loop whose end melts into its beginning
    n, m = int(d * SR), int(x * SR); a = f(n + m); w = np.linspace(0, 1, m) ; b = a[:n].copy(); b[:m] = a[:m] * np.sqrt(w) + a[n:n + m] * np.sqrt(1 - w); return b
def norm(x, p): return x / np.abs(x).max() * p
S = {}
def rail(n):
    t = np.arange(n) / SR; z = rng.standard_normal(n); r = lp(z, 120, 3) * 2.2 + bp(rng.standard_normal(n), 180, 520) * .10 * (1 + .3 * np.sin(2 * np.pi * t / 4)); r = r / np.abs(r).max() * .42
    for k in np.arange(0, t[-1], 2.0):
        for o, a in ((0, 1), (.17, .82), (.62, .55), (.79, .46)):
            i = int((k + .30 + o) * SR); m = int(.28 * SR)
            if i + m > n: continue
            e = np.arange(m) / SR; h = np.sin(2 * np.pi * (74 * e + 9 * np.exp(-e * 40) / 4)) * np.exp(-e * 22) * .5 + bp(rng.standard_normal(m), 240, 900) * np.exp(-e * 60) * .30; r[i:i + m] += h * a * .55 * np.minimum(1, e * 400)
    return r
S['rail'] = norm(loop(rail, 8.0, .28), .8)
def tunnel(n): t = np.arange(n) / SR; x = bp(rng.standard_normal(n), 60, 420, 2) + .5 * bp(rng.standard_normal(n), 90, 150, 2); return x * (1 + .25 * np.sin(2 * np.pi * t * .5))
S['tunnel'] = norm(loop(tunnel, 6.0), .7)
def crickets(n):
    t = np.arange(n) / SR; x = np.zeros(n)
    for f, r, ph, a in ((4150, 1.02, .0, 1), (4480, .81, .4, .55), (3880, .63, .7, .4)):
        c = (t * r + ph) % 1; g = np.clip(np.sin(np.pi * np.clip(c / .42, 0, 1)), 0, 1) ** .7; p = .5 + .5 * np.sin(2 * np.pi * 27 * t); x += np.sin(2 * np.pi * f * t) * g * p ** 2 * a
    return x + bp(rng.standard_normal(n), 300, 1500) * .03
S['night'] = norm(loop(crickets, 6.0), .5)
def grass(n): t = np.arange(n) / SR; x = bp(rng.standard_normal(n), 900, 5200, 1); return x * (.55 + .45 * np.sin(2 * np.pi * t / 3.5) * np.sin(2 * np.pi * t / 1.75 + 1))
S['grass'] = norm(loop(grass, 7.0), .6)
def click(a, b):
    n = int(.12 * SR); e = np.arange(n) / SR; return (bp(rng.standard_normal(n), 1500, 6000) * np.exp(-e * 260) * .8 + np.sin(2 * np.pi * a * e) * np.exp(-e * 90) * .5 + np.sin(2 * np.pi * b * e) * np.exp(-e * 140) * .25)
S['click0'] = norm(click(980, 2300), .7); S['click1'] = norm(click(820, 1900), .7)
for i in range(4):
    n = int(.16 * SR); e = np.arange(n) / SR; S[f'step{i}'] = norm(bp(rng.standard_normal(n), 350 + 60 * i, 2600) * np.exp(-e * 38) * np.minimum(1, e * 120) + .5 * np.sin(2 * np.pi * (105 + 8 * i) * e) * np.exp(-e * 45), .5)
def rub(k):
    n = int(.36 * SR); e = np.arange(n) / SR; f = 820 + 260 * k; g = np.sin(np.pi * np.clip(e / .36, 0, 1)) ** .8; x = bp(rng.standard_normal(n), 500, 1700, 2) * .8; s = np.sin(2 * np.pi * (f * e + 90 * e * e)) * .05; return (x + s) * g
for i in range(3): S[f'rub{i}'] = norm(rub(i), .45)
n = int(.9 * SR); e = np.arange(n) / SR; S['flap'] = norm(sum(bp(rng.standard_normal(n), 500, 3500) * np.exp(-((e - .05 - .075 * k) / .016) ** 2) * (1 - k / 11) for k in range(10)), .5)
out, T, at = [], {}, .12; gap = np.zeros(int(.12 * SR)); out.append(gap)
for k, x in S.items():
    if k in ('rail', 'tunnel', 'night', 'grass'): x = np.concatenate([x, x[:int(.12 * SR)]]); d = len(x) / SR - .12
    else: d = len(x) / SR
    T[k] = [round(at, 4), round(d, 4)]; out += [x, gap]; at += len(x) / SR + .12
a = np.concatenate(out); sf.write(f'{W}/fx2.wav', a, SR); O = '../../showcase/train/a/fx2.mp3'; os.makedirs(os.path.dirname(O), exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/fx2.wav', '-ac', '1', '-b:a', '80k', '-map_metadata', '-1', '-fflags', '+bitexact', O], check=True)
open('table2.js', 'w').write('export const FX2 = ' + json.dumps(T) + ';\n'); print(round(at, 1), 's', os.path.getsize(O) // 1024, 'KB', T)
