# py bake/voice.py <work folder> <piano sample file, or - to leave the piano alone> : rain, wind, a purr, soft doors, drops, bubbles (all worked out from noise and tones) and the piano notes, as two sound files with a table of where each starts
import sys, re, json, base64, subprocess, os, numpy as np
from scipy.signal import butter, sosfilt, lfilter, fftconvolve
import soundfile as sf
W, PIANO = sys.argv[1], sys.argv[2]; SR = 44100; R = np.random.default_rng(5); OUT = '../../showcase/drift/a/'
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
def loop(y, d, c): n, k = int(d * SR), int(c * SR); a = np.sqrt(np.linspace(0, 1, k)); y = y[:n + k].copy(); y[:k] = y[:k] * a + y[n:n + k] * a[::-1]; return y[:n]
def wind(): d = 6.8; n = int(d * SR); nz = R.standard_normal(n); y = lp(nz, 420) * 2.2 * (1 + 0.35 * np.clip(smooth(n, 0.8), -2, 2)) + bp(nz, 500, 1100) * 0.35 * (1 + 0.6 * np.clip(smooth(n, 1.3), -1.5, 2)); return norm(loop(y, 6.0, 0.7), 0.6)
def pop(i): d = 0.16; x = t(d); f = 1250 * 2 ** (R.uniform(-.35, .35)); y = np.sin(2 * np.pi * np.cumsum(f * (0.32 + 0.68 * np.exp(-x * 95))) / SR) * np.exp(-x * 46) + hp(R.standard_normal(len(x)), 1800) * np.exp(-x * 420) * 0.9 + np.sin(2 * np.pi * 190 * x) * np.exp(-x * 60) * 0.5; return norm(y, 0.75)
def rain(): # thousands of tiny drops over a soft hush
    d = 6.8; n = int(d * SR); nz = R.standard_normal(n); y = bp(nz, 700, 5200) * 0.16 * (1 + 0.12 * np.clip(smooth(n, 1.2), -2, 2)) + lp(nz, 500) * 0.35
    for _ in range(2600): a, m = int(R.random() * (n - 2200)), int(R.uniform(500, 2000)); x = np.arange(m) / SR; f = R.uniform(900, 3800); y[a:a + m] += np.sin(2 * np.pi * (f * x + f * 1.6 * x * x)) * np.exp(-x * R.uniform(160, 420)) * R.uniform(0.02, 0.22) ** 1.3
    return norm(loop(lp(y, 7000), 6.0, 0.7), 0.6)
def purr(): # a small, warm rattle that swells with each breath
    d = 4.6; n = int(d * SR); x = t(d); e = 0.55 + 0.45 * np.sin(2 * np.pi * x / 2.0); g = (1 + np.sin(2 * np.pi * 24 * x + 0.5 * np.sin(2 * np.pi * x / 2.0))) ** 3 / 8; return norm(loop(lp((bp(R.standard_normal(n), 90, 520) * 2 + np.sin(2 * np.pi * 96 * x)) * g * e, 700), 4.0, 0.4), 0.6)
def breath(): d = 3.4; n = int(d * SR); x = t(d); e = 0.8 * np.exp(-((x - 0.75) / 0.36) ** 2); o = np.exp(-((x - 2.05) / 0.48) ** 2); nz = R.standard_normal(n); return norm(bp(nz, 500, 1700, 1) * e + bp(nz, 260, 1000, 1) * o, 0.5)
def door(): d = 2.6; n = int(d * SR); x = t(d); nz = R.standard_normal(n); e = np.exp(-((x - 0.9) / 0.42) ** 2); y = svf(nz, 240 + 520 * e, 0.9) * e * 0.5 + sum(np.sin(2 * np.pi * f * x + i) * v for i, (f, v) in enumerate(((146.83, 0.5), (220, 0.4), (293.66, 0.28), (440, 0.12)))) * np.clip(x / 0.5, 0, 1) ** 2 * np.exp(-np.clip(x - 0.7, 0, 9) * 2.6) * 0.8; return norm(hall(lp(y, 2200), 2.4, 0.4), 0.55)
def drip(i): d = 1.2; x = t(d); f = (293.66, 369.99, 440.0)[i]; return norm(hall((np.sin(2 * np.pi * f * x) * np.exp(-x * 5) + 0.30 * np.sin(2 * np.pi * f * 3.93 * x) * np.exp(-x * 17) + 0.25 * np.sin(2 * np.pi * np.cumsum(f * 2 * (1 + 0.5 * np.exp(-x * 60))) / SR) * np.exp(-x * 26)) * np.clip(x / 0.004, 0, 1), 2.2, 0.35), 0.6)
parts = {'rain': rain(), 'wind': wind(), 'purr': purr(), 'breath': breath(), 'door': door(), **{f'drip{i}': drip(i) for i in range(3)}, **{f'pop{i}': pop(i) for i in range(6)}}
def save(parts, name, rate, gap=0.12):
    y, tab = [np.zeros(int(gap * SR))], {}; p = gap
    for k, v in parts.items(): m = np.abs(v); e = len(v) - np.argmax(m[::-1] > m.max() * 0.0015) if k not in ('rain', 'wind', 'purr') else len(v); v = v[:e]; tab[k] = [round(p, 4), round(len(v) / SR, 4)]; y += [v, np.zeros(int(gap * SR))]; p += len(v) / SR + int(gap * SR) / SR
    y = np.concatenate(y); sf.write(f'{W}/{name}.wav', y, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/{name}.wav', '-map_metadata', '-1', '-ac', '1', '-b:a', rate, '-id3v2_version', '0', '-write_id3v1', '0', '-fflags', '+bitexact', '-flags:a', '+bitexact', OUT + name + '.mp3'], check=True); print(name, round(len(y) / SR, 1), 's', os.path.getsize(OUT + name + '.mp3') // 1024, 'KB'); return tab
tabs = {'FX': save(parts, 'fx', '96k')}
if PIANO == '-': o = open('src/table.js').read(); open('src/table.js', 'w', newline='\n').write(f'export const FX = {json.dumps(tabs["FX"])};\n' + o[o.index('export const PIANO'):]); sys.exit()
s = open(PIANO, encoding='utf8').read(); d = json.loads(s[s.index(',') + 1:s.rindex(')')]); notes = {}
for m in (36, 42, 48, 54, 60, 66, 72, 78, 84):
    L = d['s'][str(m)]; open(f'{W}/n.ogg', 'wb').write(base64.b64decode(L[0])); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{W}/n.ogg', '-ac', '1', '-ar', str(SR), f'{W}/n.wav'], check=True); y, _ = sf.read(f'{W}/n.wav'); y = y[np.argmax(np.abs(y) > 0.004 * np.abs(y).max()):][:int(3.4 * SR)]; k = int(0.5 * SR); y[-k:] *= np.linspace(1, 0, k) ** 2; notes[str(m)] = norm(y, 0.7); print(m, len(L), round(len(y) / SR, 2), end=' | ')
print(); tabs['PIANO'] = save(notes, 'piano', '80k'); open('src/table.js', 'w', newline='\n').write(''.join(f'export const {k} = {json.dumps(v)};\n' for k, v in tabs.items()))
