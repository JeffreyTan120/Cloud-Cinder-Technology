// Sound: one score, muffled when the listener is under water, plus the small sounds of the glass toys.
export class Sound {
  constructor(url) { this.url = url; this.on = false; this.bins = new Uint8Array(512); this.under = 0; }
  get live() { return this.on && !!this.c && this.c.state === 'running' && this.heard; }
  async enable(v) {
    this.on = v;
    if (!this.c) {
      if (!v) return; const c = this.c = new (window.AudioContext || window.webkitAudioContext)();
      this.out = c.createGain(); this.out.gain.value = 1; const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; this.out.connect(lim); lim.connect(c.destination);
      this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 19000; this.lp.Q.value = 0.4; this.music = c.createGain(); this.music.gain.value = 0;
      this.an = c.createAnalyser(); this.an.fftSize = 1024; this.an.smoothingTimeConstant = 0.78; this.lp.connect(this.music); this.music.connect(this.out);
      this.rv = c.createConvolver(); const n = c.sampleRate * 2.6 | 0, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8); }
      this.rv.buffer = b; const rg = c.createGain(); rg.gain.value = 0.30; this.rv.connect(rg); rg.connect(this.out); this.fx = c.createGain(); this.fx.gain.value = 0.8; this.fx.connect(this.out); this.fx.connect(this.rv); this.noise = b;
      const a = this.el = new Audio(this.url); a.loop = true; a.preload = 'auto'; const s = c.createMediaElementSource(a); s.connect(this.lp); s.connect(this.an); const tell = () => this.told && this.told(); a.onplaying = () => { this.heard = true; tell(); }; a.onpause = () => { this.heard = false; tell(); }; c.onstatechange = tell; a.currentTime = 1.9; // the score opens with near silence
    }
    const g = this.music.gain, fade = (x, k) => { const t = this.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(x, t, k); };
    if (!v) { fade(0, 0.25); setTimeout(() => { if (!this.on) this.el.pause(); }, 1200); return; }
    this.c.resume().catch(() => {}); try { await this.el.play(); } catch { return; } if (this.on) fade(0.85, 0.15); else this.el.pause();
  }
  rest(v) { if (!this.c || !this.on) return; if (v) { this.el.pause(); this.c.suspend(); } else this.enable(true); }
  water(u) { if (this.c && Math.abs(u - this.under) > 0.01) { this.under = u; this.lp.frequency.setTargetAtTime(19000 * Math.pow(620 / 19000, u), this.c.currentTime, 0.12); } }
  read() { if (this.live) { this.an.getByteFrequencyData(this.bins); return true; } return false; }
  tone(f, len = 2.2, vol = 0.22) { if (!this.live) return; const c = this.c, t = c.currentTime; [[1, 1], [2.001, 0.42], [3.003, 0.16], [4.02, 0.07]].forEach(([m, a]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + 0.006); g.gain.exponentialRampToValueAtTime(1e-4, t + len / Math.sqrt(m)); o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + len); }); }
  pop() { if (!this.live) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = 380 + Math.random() * 260; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.4, t + 0.035); g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(1e-4, t + 0.07); o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + 0.08); }
  rush(down) { if (!this.live) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; f.type = 'bandpass'; f.Q.value = 0.6; f.frequency.setValueAtTime(down ? 2600 : 300, t); f.frequency.exponentialRampToValueAtTime(down ? 180 : 3200, t + 1.1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.75, t + 0.06); g.gain.exponentialRampToValueAtTime(1e-3, t + 2.0); s.connect(f); f.connect(g); g.connect(this.fx); s.start(t); }
}
