# py bake/voice.py <work folder> <piano sample file> : the dragon's voice, wings, fire, shell, bubbles (all worked out from noise and tones) and the piano notes, as two sound files with a table of where each starts
import sys, re, json, base64, subprocess, os, numpy as np
from scipy.signal import butter, sosfilt, lfilter, fftconvolve
import soundfile as sf
W, PIANO = sys.argv[1], sys.argv[2]; SR = 44100; R = np.random.default_rng(5); OUT = '../../showcase/wings/a/'
t = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def smooth(n, f): return lp(np.r_[R.standard_normal(n + SR)], f)[SR:] / (np.sqrt(f / SR) * 1.6)
def env(d, a, h, r): x = t(d); return np.clip(x / a, 0, 1) ** 1.5 * np.where(x < a + h, 1, np.exp(-(x - a - h) / r))
def hall(x, d=2.6, w=0.3, f=3200): n = int(d * SR); ir = lp(R.standard_normal(n), f) * np.exp(-np.arange(n) / SR * 5.2 / d * 1.3); ir[:int(.012 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum()); return np.r_[x, np.zeros(n)] + w * np.r_[fftconvolve(x, ir), 0]
def norm(x, p=0.8): return x / np.abs(x).max() * p
def svf(x, fc, q, B=96): # moving resonance, retuned every few samples
    y, zi = np.empty_like(x), np.zeros(2)
    for a in range(0, len(x), B): w = 2 * np.pi * min(fc[a], 9000) / SR; al = np.sin(w) / (2 * q); y[a:a + B], zi = lfilter([al, 0, -al], [1 + al, -2 * np.cos(w), 1 - al], x[a:a + B], zi=zi)
    return y
def roar(d=2.7, base=86):
    n = int(d * SR); x = t(d); k = x / d; f0 = base * (0.72 + 0.62 * np.sin(np.pi * np.clip(k * 1.25, 0, 1)) ** 0.8) * (1 + 0.035 * smooth(n, 9) + 0.05 * smooth(n, 40)); ph = np.cumsum(f0) / SR; saw = 2 * (ph % 1) - 1; pul = np.where((ph * 0.5) % 1 < 0.18, 1.0, -0.22); src = saw * 0.7 + pul * 0.9; rough = 1 + 0.75 * np.sign(np.sin(2 * np.pi * np.cumsum(27 + 9 * smooth(n, 5)) / SR)) * np.clip(0.6 + 0.5 * smooth(n, 12), 0, 1); br = R.standard_normal(n)
    src = src * lp(np.clip(rough, 0, 3), 220) + br * 0.55 * (0.5 + 0.5 * np.clip(smooth(n, 18), -1, 1)); op = np.sin(np.pi * np.clip(k * 1.1, 0, 1)) ** 0.6; y = svf(src, 260 + 330 * op, 2.2) * 1.5 + svf(src, 640 + 620 * op, 3.0) * 2.4 + svf(src, 1500 + 900 * op, 3.0) * 2.0 + svf(br, 3100 + 900 * op, 1.6) * 0.45; y += lp(src, 130) * 0.38 + np.sin(2 * np.pi * np.cumsum(f0 * 0.5) / SR) * 0.22
    y = np.tanh(y * 1.3) * env(d, 0.16, d - 1.25, 0.34) * np.clip((d - x) / 0.10, 0, 1); return norm(hall(hp(y, 38), 3.0, 0.42, 2600), 0.9)
def crack(): 
    n = int(1.5 * SR); y = np.zeros(n)
    for i in range(70): a = int(min(1.3, abs(R.normal(0, 0.16)) + (R.random() * 0.8 if i % 3 == 0 else 0)) * SR); m = int(R.uniform(.004, .03) * SR); f = R.uniform(700, 5200); c = bp(R.standard_normal(m + 400), f * .7, min(f * 1.5, 15000))[:m] * np.exp(-np.arange(m) / m * 5); y[a:a + m] += (c * R.uniform(.2, 1))[:max(0, n - a)][:m] if a + m <= n else 0
    x = t(1.5); y += np.sin(2 * np.pi * (52 * x + 20 * (1 - np.exp(-x * 14)))) * np.exp(-x * 5.5) * 0.55 + lp(R.standard_normal(n), 900) * np.exp(-x * 7) * 0.9; return norm(hall(np.tanh(y * 1.2), 2.4, 0.30), 0.9)
def wing(s): d = 0.62; n = int(d * SR); x = t(d); e = np.exp(-((x - 0.20) / 0.085) ** 2) + 0.35 * np.exp(-((x - 0.36) / 0.10) ** 2); nz = R.standard_normal(n); fl = 1 + 0.6 * np.sin(2 * np.pi * (34 + 4 * s) * x); y = lp(nz, 300 + 60 * s) * 3.4 * e + bp(nz, 380, 1700) * 1.3 * e * fl + np.sin(2 * np.pi * (62 - 5 * s) * x) * np.exp(-((x - 0.19) / 0.06) ** 2) * 0.9; return norm(y * np.clip((d - x) / 0.1, 0, 1), 0.6)
def loop(y, d, c): n, k = int(d * SR), int(c * SR); a = np.sqrt(np.linspace(0, 1, k)); y = y[:n + k].copy(); y[:k] = y[:k] * a + y[n:n + k] * a[::-1]; return y[:n]
def crackle(n, rate): c = np.zeros(n); [c.__setitem__(slice(a, a + m), c[a:a + m] + R.standard_normal(m) * np.exp(-np.arange(m) / m * 6) * R.uniform(.1, .8)) for a, m in ((int(R.random() * (n - 900)), int(R.uniform(60, 700))) for _ in range(int(rate * n / SR)))]; return hp(c, 1400)
def fire_(): d = 4.6; n = int(d * SR); nz = R.standard_normal(n); y = lp(nz, 260) * 3.4 * (1 + 0.35 * np.clip(smooth(n, 7), -2, 2)) + bp(nz, 300, 1300) * 0.9 * (1 + 0.4 * np.clip(smooth(n, 14), -2, 2)) + bp(nz, 1500, 6000) * 0.16 + crackle(n, 26) * 0.7; return norm(loop(y, 4.0, 0.5), 0.75)
def wind(): d = 6.8; n = int(d * SR); nz = R.standard_normal(n); y = lp(nz, 420) * 2.2 * (1 + 0.35 * np.clip(smooth(n, 0.8), -2, 2)) + bp(nz, 500, 1100) * 0.35 * (1 + 0.6 * np.clip(smooth(n, 1.3), -1.5, 2)); return norm(loop(y, 6.0, 0.7), 0.6)
def pop(i): d = 0.16; x = t(d); f = 1250 * 2 ** (R.uniform(-.35, .35)); y = np.sin(2 * np.pi * np.cumsum(f * (0.32 + 0.68 * np.exp(-x * 95))) / SR) * np.exp(-x * 46) + hp(R.standard_normal(len(x)), 1800) * np.exp(-x * 420) * 0.9 + np.sin(2 * np.pi * 190 * x) * np.exp(-x * 60) * 0.5; return norm(y, 0.75)
def beat(): d = 0.75; x = t(d); g = lambda a, f: np.where(x > a, np.sin(2 * np.pi * f * (x - a) + 5 * (1 - np.exp(-(x - a) * 26))) * np.exp(-np.clip(x - a, 0, 9) * 13), 0); return norm(lp(g(0.02, 47) + 0.65 * g(0.25, 40), 160), 0.85)
def rush(): d = 1.5; n = int(d * SR); x = t(d); nz = R.standard_normal(n); e = np.exp(-((x - 0.62) / 0.26) ** 2); return norm(hall(svf(nz, 260 + 1500 * e, 1.6) * e + lp(nz, 180) * 3 * e, 1.6, 0.25), 0.7)
def boom(): d = 1.3; x = t(d); return norm(hall(np.tanh(np.sin(2 * np.pi * (43 * x + 5 * (1 - np.exp(-x * 22)))) * np.exp(-x * 4.6) * 1.7), 2.2, 0.22, 1600), 0.85)
parts = {'roar': roar(), 'roar2': roar(1.9, 104), 'crack': crack(), 'wing0': wing(0), 'wing1': wing(1), 'wing2': wing(2), 'fire': fire_(), 'wind': wind(), 'beat': beat(), 'rush': rush(), 'boom': boom(), **{f'pop{i}': pop(i) for i in range(6)}}
def save(parts, name, rate, gap=0.12):
    y, tab = [np.zeros(int(gap * SR))], {}; p = gap
    for k, v in parts.items(): m = np.abs(v); e = len(v) - np.argmax(m[::-1] > m.max() * 0.0015) if k not in ('fire', 'wind') else len(v); v = v[:e]; tab[k] = [round(p, 4), round(len(v) / SR, 4)]; y += [v, np.zeros(int(gap * SR))]; p += len(v) / SR + int(gap * SR) / SR
    y = np.concatenate(y); sf.write(f'{W}/{name}.wav', y, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/{name}.wav', '-map_metadata', '-1', '-ac', '1', '-b:a', rate, '-id3v2_version', '0', '-write_id3v1', '0', '-fflags', '+bitexact', '-flags:a', '+bitexact', OUT + name + '.mp3'], check=True); print(name, round(len(y) / SR, 1), 's', os.path.getsize(OUT + name + '.mp3') // 1024, 'KB'); return tab
tabs = {'FX': save(parts, 'fx', '96k')}
s = open(PIANO, encoding='utf8').read(); d = json.loads(s[s.index(',') + 1:s.rindex(')')]); notes = {}
for m in (36, 42, 48, 54, 60, 66, 72, 78, 84):
    L = d['s'][str(m)]; open(f'{W}/n.ogg', 'wb').write(base64.b64decode(L[0])); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/n.ogg', '-ac', '1', '-ar', str(SR), f'{W}/n.wav'], check=True); y, _ = sf.read(f'{W}/n.wav'); y = y[np.argmax(np.abs(y) > 0.004 * np.abs(y).max()):][:int(3.4 * SR)]; k = int(0.5 * SR); y[-k:] *= np.linspace(1, 0, k) ** 2; notes[str(m)] = norm(y, 0.7); print(m, len(L), round(len(y) / SR, 2), end=' | ')
print(); tabs['PIANO'] = save(notes, 'piano', '80k'); open('src/table.js', 'w', newline='\n').write(''.join(f'export const {k} = {json.dumps(v)};\n' for k, v in tabs.items()))
