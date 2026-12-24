import * as THREE from 'three';
import { Trail, loadDragon, buildDragon, samplePoints } from './dragon.js';
import { CLOUD, loadVolumes, cloudMat, shaftMat, causticMat } from './air.js';
import { buildSea, buildSky, rippleMat, buildSplash } from './sea.js';
import { buildSlabs, buildJellies, buildSnow, buildCinder, SLAB_H } from './deep.js';
import { Embers, wordTexture } from './embers.js';
import * as Post from './post.js';
import { Sound } from './audio.js';

const $ = s => document.querySelector(s), V = (x, y, z) => new THREE.Vector3(x, y, z);
const { clamp, lerp } = THREE.MathUtils, ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const Q = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const root = document.documentElement;

function fail() { root.classList.add('flat', 'ready'); }

async function boot() {
  const canvas = $('#c'); let r;
  try { r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { return fail(); }
  const gl = r.getContext(); if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return fail();
  const f32 = !!gl.getExtension('EXT_color_buffer_float'); gl.getExtension('OES_texture_float_linear');
  r.autoClear = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
  const info = gl.getExtension('WEBGL_debug_renderer_info'), gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  const soft = /swiftshader|llvmpipe|basic render/i.test(gpu); if (soft && !Q.has('force')) return fail();
  let tier = touch ? 0 : /intel|uhd|iris/i.test(gpu) && !/arc/i.test(gpu) ? 1 : 2; if (__DEV__ && Q.has('tier')) tier = +Q.get('tier');
  const T = [{ n: 288, msaa: 2, steps: 46, shaft: 12, vol: 0.40, px: 1.25e6, jel: 16, snow: 7000 }, { n: 512, msaa: 2, steps: 64, shaft: 18, vol: 0.42, px: 2.0e6, jel: 26, snow: 14000 }, { n: 1024, msaa: 4, steps: 92, shaft: 28, vol: 0.5, px: 5.2e6, jel: 34, snow: 26000 }][tier];

  let done = 0; const total = 10, bar = $('#load i'); const tick = () => { done++; bar.style.transform = `scaleX(${done / total})`; };
  const base = 'a/';
  const [vols, dbuf] = await Promise.all([loadVolumes(base, tick), fetch(base + 'dragon.bin').then(x => { if (!x.ok) throw 0; return x.arrayBuffer(); }).then(b => (tick(), b)), document.fonts ? document.fonts.load('300 40px Inter').catch(() => 0) : 0]);
  const dd = await loadDragon(dbuf); tick();

  const DL = 14.3586, DS = 1.55, trail = new Trail(DL, DS);
  const u = v => ({ value: v }), MOON = V(-0.64, 0.50, -0.36).normalize(), SUN = V(0.36, 0.085, -0.92).normalize();
  const U = {
    uT: u(0), uDawn: u(0), uUnder: u(0), uCinI: u(1), uFlash: u(0), uFlashP: u(V(0, 24, 0)), uMoon: u(MOON), uSun: u(SUN), uKeyDir: u(MOON.clone()), uKeyCol: u(V(1, 1, 1)), uCin: u(V(0, 0, 0)), uCam: u(V(0, 0, 0)), uRes: u(new THREE.Vector2(1, 1)),
    uSwell: u(0.5), uRip: u(null), uCaus: u(null), uTrail: u(trail.tex), uLen: u(trail.len), uScale: u(DS), uMirror: u(0), uShadow: u(0), uShM: u(new THREE.Matrix4()), uShT: u(null), uNoise: u(vols.noi), uSolid: u(1), uSpirit: u(0),
    uDen: u(vols.den), uLit: u(vols.lit), uDis: u(vols.dis), uCC: u(CLOUD.c), uCH: u(CLOUD.h), uHome: u(1), uFade: u(1), uDep: u(null), uInvVP: u(new THREE.Matrix4()), uVP: u(new THREE.Matrix4()), uFwd: u(V(0, 0, -1)), uNF: u(new THREE.Vector2(0.15, 2200)),
    uReflD: u(null), uReflC: u(null), uPrev: u(null), uHit: u(Array.from({ length: 24 }, () => new THREE.Vector4())), uHits: u(0), uEv: u(Array.from({ length: 48 }, () => new THREE.Vector4(0, 0, 0, -99))), uEvV: u(Array.from({ length: 48 }, () => new THREE.Vector4())),
    uDepL: u(null), uMain: u(null), uVol: u(null), uVolS: u(new THREE.Vector2()), uSrc: u(null), uPx: u(new THREE.Vector2()), uFirst: u(0), uAmt: u(1), uBloom: u(null), uFlow: u(null), uFadeIn: u(0), uWet: u(0), uAsp: u(1), uCross: u(0), uExpo: u(1), uBloomK: u(0.12), uRush: u(0), uBrush: u(new THREE.Vector4(-1, -1, 0, 0)), uBrushV: u(new THREE.Vector2()),
    uGrab: u(null), uCells: u(null), uHist: u(null), uWA: u(null), uWB: u(null), uWM: u(0), uCinR: u(0.16), uLow: u(0.2), uCap: u(new THREE.Vector2()), uDusk: u(0)
  };

  // ------------------------------------------------------------------ things in the world
  const sc = { main: new THREE.Scene(), refl: new THREE.Scene(), shad: new THREE.Scene(), add: new THREE.Scene(), glass: new THREE.Scene(), front: new THREE.Scene() };
  const dr = buildDragon(dd, U, T), dg = new THREE.Group(); dg.add(dr.skin, dr.hair);
  const sea = buildSea(U), sky = buildSky(U), splash = buildSplash(U), cinder = buildCinder(U), jel = buildJellies(U, T.jel), snow = buildSnow(U, T.snow), slabs = buildSlabs(U);
  const pts = samplePoints(dd, T.n), em = new Embers(r, U, T.n, !f32); U.uSA = u(pts.a); U.uSB = u(pts.b); U.uGrain.value = Math.sqrt(1048576 / (T.n * T.n)) * 0.5;
  const word = wordTexture(); U.uWordT.value = word;
  sc.main.add(dg, sea, sky); jel.renderOrder = 1; snow.renderOrder = 2; cinder.renderOrder = 3; em.back.renderOrder = 4; splash.obj.renderOrder = 5; sc.add.add(jel, snow, cinder, em.back, splash.obj); slabs.forEach(s => sc.glass.add(s)); sc.front.add(em.front);
  const cam = new THREE.PerspectiveCamera(36, 1, 0.15, 2200), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), shc = new THREE.OrthographicCamera(-15, 15, 15, -15, 1, 80);
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const quad = new THREE.Mesh(tri, null), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
  const run = (m, t) => { quad.material = m; r.setRenderTarget(t); if (t) U.uRes.value.set(t.width, t.height); r.render(qs, flat); };

  // ------------------------------------------------------------------ targets
  const HF = THREE.HalfFloatType, opt = { type: HF, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false }; const RT = (w, h, o) => new THREE.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), { ...opt, ...o });
  const depT = (w, h) => { const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); d.minFilter = d.magFilter = THREE.NearestFilter; return d; };
  const rep = { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping };
  const caus = RT(512, 512, { ...rep, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); let rip = [RT(512, 512), RT(512, 512)], flow = [RT(160, 90), RT(160, 90)]; const shT = RT(1536, 1536, { type: THREE.UnsignedByteType, depthBuffer: true }); shT.depthTexture = depT(1536, 1536);
  U.uShT.value = shT.depthTexture; U.uCaus.value = caus.texture;
  let G = null, W = 0, H = 0, scale = 1;
  function size() {
    W = innerWidth; H = innerHeight; const d = Math.min(devicePixelRatio || 1, 2), lim = Math.sqrt(T.px / (W * H * d * d)); const k = d * Math.min(1, lim) * scale; const w = Math.round(W * k), h = Math.round(H * k);
    if (G && G.w === w && G.h === h) return; if (G) Object.values(G).flat().forEach(t => t && t.dispose && t.dispose());
    r.setPixelRatio(1); r.setSize(w, h, false); cam.aspect = W / H; U.uAsp.value = W / H;
    const main = RT(w, h, { samples: T.msaa, depthBuffer: true }); main.depthTexture = depT(w, h); const refl = RT(w / 2, h / 2, { depthBuffer: true }); refl.depthTexture = depT(refl.width, refl.height); const bl = []; let bw = w, bh = h; for (let i = 0; i < 7; i++) { bw /= 2; bh /= 2; bl.push(RT(bw, bh)); }
    G = { w, h, main, refl, reflC: RT(w / 4, h / 4), lin: RT(w, h, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: f32 ? THREE.FloatType : HF, format: THREE.RedFormat }), vol: RT(w * T.vol, h * T.vol), comp: RT(w, h), grab: RT(w / 2, h / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), bl };
    U.uDepL.value = G.lin.texture; U.uReflD.value = G.refl.texture; U.uReflC.value = G.reflC.texture;
  }
  const M = { lin: Post.linMat(U), join: Post.joinMat(U), copy: Post.copyMat(U), down: Post.downMat(U), up: Post.upMat(U), flow: Post.flowMat(U), fin: Post.finalMat(U), cloud: cloudMat(U, T.steps), cloudR: cloudMat(U, tier ? 40 : 24), shaft: shaftMat(U, T.shaft), caus: causticMat(U), rip: rippleMat(U) };

  // ------------------------------------------------------------------ the toys in the glass
  const cells = new Uint8Array(16 * 16 * 4), cellT = new THREE.DataTexture(cells, 16, 16, THREE.RGBAFormat); cellT.needsUpdate = true; U.uCells.value = cellT;
  const hist = new Uint8Array(64 * 32), histT = new THREE.DataTexture(hist, 64, 32, THREE.RedFormat); histT.minFilter = histT.magFilter = THREE.LinearFilter; histT.unpackAlignment = 1; U.uHist.value = histT;
  const popV = new Float32Array(256), keyV = new Float32Array(8), KEYS = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const WORDS = ['cloud', 'awan', '雲', 'nube', '구름', 'nuage', 'سحابة', 'облако', 'เมฆ', 'Wolke', 'mây', 'बादल'];
  const wt = WORDS.map(w => {
    const c = document.createElement('canvas'); c.width = 768; c.height = 384; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 768, 384); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let f = 210; const F = () => { x.font = `500 ${f}px Inter, "Segoe UI", "Noto Sans", system-ui, sans-serif`; }; F(); const m = x.measureText(w).width; if (m > 600) { f *= 600 / m; F(); } if ('filter' in x) x.filter = 'blur(7px)'; x.fillText(w, 384, 200);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return t;
  });
  const SY = [-19, -31, -43, -55], SX = [2.7, -2.7, 2.7, -2.7];

  // ------------------------------------------------------------------ the camera's way: [progress, eye, target, fov, sideways shift]
  const KEY = [
    [0.000, [0, 2.7, 76], [0, 9.4, 0], 32, 0.00], [0.050, [-1, 2.9, 71], [0, 10.0, 0], 32, 0.00], [0.120, [-9, 3.4, 54], [1, 9.2, 4], 36, 0.10], [0.200, [-10, 3.8, 50], [2, 8.0, 10], 38, 0.16], [0.270, [5, 5.0, 46], [0, 7.6, 25], 38, -0.28],
    [0.330, [9, 5.6, 42], [0, 7.4, 26], 36, -0.36], [0.390, [6, 5.0, 48], [0, 5.0, 26], 38, 0.0], [0.432, [1.5, 1.5, 45], [0, -0.6, 26], 42, 0.0], [0.452, [0.5, -1.8, 43], [0, -4.0, 25], 44, 0.0], [0.505, [-1, -13.5, 37], [0.5, -4.5, 21.5], 46, 0.12],
    [0.570, [3.8, SY[0] + 0.6, 36], [SX[0] * 0.25, SY[0], 20], 38, 0.0], [0.612, [2.2, SY[0] - 0.4, 35.6], [SX[0] * 0.25, SY[0] - 0.4, 20], 38, 0.0], [0.650, [-3.8, SY[1] + 0.6, 36], [SX[1] * 0.25, SY[1], 20], 38, 0.0], [0.690, [-2.2, SY[1] - 0.4, 35.6], [SX[1] * 0.25, SY[1] - 0.4, 20], 38, 0.0],
    [0.728, [3.8, SY[2] + 0.6, 36], [SX[2] * 0.25, SY[2], 20], 38, 0.0], [0.768, [2.2, SY[2] - 0.4, 35.6], [SX[2] * 0.25, SY[2] - 0.4, 20], 38, 0.0], [0.806, [-3.8, SY[3] + 0.6, 36], [SX[3] * 0.25, SY[3], 20], 38, 0.0], [0.846, [-2.2, SY[3] - 0.4, 35.6], [SX[3] * 0.25, SY[3] - 0.4, 20], 38, 0.0],
    [0.872, [-0.5, -34, 37], [0, -22, 20], 46, 0.0], [0.897, [0, -4.5, 42], [1, 6, 18], 48, 0.0], [0.912, [0, 2.4, 47], [2, 8.5, 10], 44, 0.0], [0.945, [0, 2.8, 58], [3.5, 9.5, 0], 38, 0.0], [1.000, [0, 3.0, 64], [4.0, 10.4, 0], 36, 0.0]];
  const herm = (g, p) => { let i = 0; while (i < KEY.length - 2 && p > KEY[i + 1][0]) i++; const a = KEY[Math.max(i - 1, 0)], b = KEY[i], c = KEY[i + 1], d = KEY[Math.min(i + 2, KEY.length - 1)], h = c[0] - b[0], t = clamp((p - b[0]) / h, 0, 1), y0 = g(b), y1 = g(c); let m0 = i ? (y1 - g(a)) / (c[0] - a[0]) * h : 0, m1 = i < KEY.length - 2 ? (g(d) - y0) / (d[0] - b[0]) * h : 0; const dl = y1 - y0; if (dl * m0 <= 0) m0 = 0; else m0 = Math.sign(dl) * Math.min(Math.abs(m0), 3 * Math.abs(dl)); if (dl * m1 <= 0) m1 = 0; else m1 = Math.sign(dl) * Math.min(Math.abs(m1), 3 * Math.abs(dl)); const t2 = t * t, t3 = t2 * t; return y0 * (2 * t3 - 3 * t2 + 1) + m0 * (t3 - 2 * t2 + t) + y1 * (3 * t2 - 2 * t3) + m1 * (t3 - t2); };
  const v3 = (k, p) => V(herm(q => q[k][0], p), herm(q => q[k][1], p), herm(q => q[k][2], p));

  // Where the dragon wants to be: a loop for every part of the story, blended by the scroll.
  const HOME = V(1.5, -4.6, 3.0).multiplyScalar(1.5).add(CLOUD.c);
  const loops = [
    [0.000, t => V(HOME.x + 3.4 * Math.cos(t * 0.8), HOME.y + 2.2 + 1.2 * Math.sin(t * 0.63), HOME.z - 2.5 + 3.0 * Math.sin(t * 0.8)), { min: 2.2, max: 7, gain: 1.4, turn: 1.7 }],
    [0.125, t => { const a = t * 0.50; return V(3 + 17 * Math.cos(a), 8.6 + 3.2 * Math.sin(a * 2 + 0.6), 11 + 17 * Math.sin(a)); }, { min: 5, max: 24, gain: 1.3, turn: 1.3 }],
    [0.250, t => { const a = t * 0.62; return V(8.2 * Math.sin(a), 8.3 + 2.6 * Math.sin(a * 2 + 0.5), 26.5 + 3.6 * Math.cos(a)); }, { min: 4, max: 24, gain: 1.4, turn: 1.7 }],
    [0.385, t => { const a = t * 0.80; return V(7.2 * Math.cos(a), 1.6 + 6.4 * Math.sin(a), 27 + 2.4 * Math.sin(a * 0.5)); }, { min: 5, max: 26, gain: 1.6, turn: 1.7 }],
    [0.450, t => { const a = t * 0.55; return V(8.5 * Math.cos(a), -5.4 + 1.2 * Math.sin(a * 2), 22 + 6.5 * Math.sin(a)); }, { min: 4, max: 24, gain: 1.4, turn: 1.6 }],
    [0.540, (t, p, cy) => { const a = t * 0.66; const sd = clamp((p - 0.54) / 0.078, 0, 3.999), k = Math.floor(sd), f = ss(0.72, 1, sd - k); return V(lerp(SX[k], SX[Math.min(k + 1, 3)], f) * 1.05 + 4.9 * Math.cos(a), cy + 2.7 * Math.sin(a * 0.5 + 0.7), 20 + 5.2 * Math.sin(a)); }, { min: 4, max: 30, gain: 1.6, turn: 1.9 }],
    [0.858, (t, p, cy) => { const a = t * 0.9; return V(4.4 * Math.cos(a), cy + 9, 21 + 4 * Math.sin(a)); }, { min: 7, max: 60, gain: 2.2, turn: 2.0 }],
    [0.905, t => { const a = t * 0.58; return V(4 + 12 * Math.sin(a), 10.5 + 4.6 * Math.sin(a * 2 + 0.4), 17 + 7 * Math.cos(a)); }, { min: 5, max: 34, gain: 1.5, turn: 1.6 }]];
  function goal(p, t, cy) {
    let i = 0; while (i < loops.length - 1 && p > loops[i + 1][0]) i++; const a = loops[i], b = loops[i + 1]; if (!b) return [a[1](t, p, cy), a[2]];
    const w = ss(b[0] - 0.022, b[0], p); return w > 0 ? [a[1](t, p, cy).lerp(b[1](t, p, cy), w), w > 0.5 ? b[2] : a[2]] : [a[1](t, p, cy), a[2]];
  }

  // ------------------------------------------------------------------ state, input
  let P = 0, Pt = 0, t = 40, last = 0, cinI = 1, hold = 0, holdT = 0, prevY = 0, evI = 0, wet = 0, cross = 0, flashT = 3, home = 1, solid = 1, spirit = 0, dawn = 0, wordOn = 0, wordTxt = '', rush = 0, fade = 0;
  const mouse = { x: 0, y: 0, px: 0, py: 0, sx: 0, sy: 0, vx: 0, vy: 0, on: false, down: false }; const cinP = V(0, 0, 0), sound = new Sound(base + 'score.mp3');
  const readScroll = () => { const m = root.scrollHeight - innerHeight; Pt = m > 0 ? clamp(scrollY / m, 0, 1) : 0; }; addEventListener('scroll', readScroll, { passive: true }); readScroll(); P = Pt;
  addEventListener('pointermove', e => { mouse.x = e.clientX / W * 2 - 1; mouse.y = 1 - e.clientY / H * 2; mouse.on = true; }, { passive: true });
  addEventListener('pointerdown', e => { if (e.target.closest('a,button,input,form')) return; mouse.x = e.clientX / W * 2 - 1; mouse.y = 1 - e.clientY / H * 2; mouse.on = mouse.down = true; touchToy(true); }, { passive: true });
  ['pointerup', 'pointercancel', 'blur'].forEach(n => addEventListener(n, () => { mouse.down = false; if (touch) mouse.on = false; }, { passive: true })); document.addEventListener('pointerleave', () => { mouse.on = false; }); addEventListener('contextmenu', e => { if (touch && !e.target.closest('a,input')) e.preventDefault(); });
  // The button says what is really happening: "Click for sound" until something is heard (browsers hold sound back until the first tap,
  // click or key), then "Sound on". A press does what the button said at that moment. Turning it off is remembered, on both showcase pages.
  const sb = $('#snd'), keep = v => { try { localStorage.setItem('sound', v); } catch {} }; let want = true, shown = '', pressed = null; try { want = localStorage.getItem('sound') !== 'off'; } catch {}
  const label = () => { const s = !want ? 'off' : sound.live ? 'live' : 'ask'; if (s === shown) return; shown = s; sb.className = s; sb.setAttribute('aria-pressed', s === 'live'); sb.lastElementChild.textContent = s === 'live' ? 'Sound on' : s === 'off' ? 'Sound off' : touch ? 'Tap for sound' : 'Click for sound'; };
  const wake = e => { if (e && (e.type === 'pointerdown' || e.type === 'keydown')) pressed = sb.contains(e.target) ? shown : null; if (want && !sound.live) sound.enable(true); }; ['pointerdown', 'pointerup', 'keydown', 'touchend'].forEach(n => addEventListener(n, wake, { capture: true, passive: true }));
  sb.addEventListener('click', () => { want = (pressed || shown) !== 'live'; pressed = null; keep(want ? 'on' : 'off'); if (want) sound.enable(true); else sound.enable(false); label(); });
  sound.told = label; label();
  document.addEventListener('visibilitychange', () => { last = 0; sound.rest(document.hidden); });
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); readScroll(); }, 120); });

  const say = $('#say'), form = $('#sayf');
  function setWord(s) { s = s.trim().slice(0, 18); if (!s) return; wordTxt = s; U.uWordN.value = 65536; word.write(s); }
  form.addEventListener('submit', e => { e.preventDefault(); if (say.value.trim()) { wordOn = Math.min(wordOn, 0.12); setWord(say.value); say.blur(); } });
  let sayT = 0; say.addEventListener('input', () => { clearTimeout(sayT); sayT = setTimeout(() => { if (say.value.trim()) { wordOn = Math.min(wordOn, 0.35); setWord(say.value); } }, 420); });
  setWord('Cloud Cinder');

  const slabM = SY.map(() => new THREE.Matrix4()), ptr = SY.map(() => V(9, 9, 0)); let lastCell = '';
  const rayAt = (o, d) => { const n = V(mouse.sx, mouse.sy, 0.5).unproject(cam); o.copy(cam.position); d.copy(n).sub(o).normalize(); };
  function touchToy(press) {
    const o = V(0, 0, 0), d = V(0, 0, 0); mouse.sx = press ? mouse.x : mouse.sx; mouse.sy = press ? mouse.y : mouse.sy; rayAt(o, d); let hit = '';
    for (let i = 0; i < 4; i++) {
      if (!slabs[i].visible) continue; const inv = slabM[i].clone().invert(), a = o.clone().applyMatrix4(inv), b = d.clone().transformDirection(inv), k = (SLAB_H.z * Math.sign(a.z) - a.z) / b.z; if (k < 0) continue; const x = a.x + b.x * k, y = a.y + b.y * k;
      ptr[i].set(x, y, 1); if (Math.abs(x) > SLAB_H.x || Math.abs(y) > SLAB_H.y) { ptr[i].z = 0; continue; } hit = i + ':';
      if (i === 2) { const CS = 0.66, ry = Math.floor(y / (CS * 0.866) + 0.5), ox = (((ry % 2) + 2) % 2) * 0.5, cx = Math.floor(x / CS - ox + 0.5); if (Math.abs((cx + ox) * CS) < SLAB_H.x - 0.42 && Math.abs(ry * CS * 0.866) < SLAB_H.y - 0.42) { const id = (ry + 8) * 16 + cx + 8; hit += id; if (hit !== lastCell || press) if (popV[id] < 0.3) { popV[id] = 1; sound.pop(); kick(slabM[i], x, y); } } }
      if (i === 3) { const n = Math.floor(x / 0.62 + 4); if (n >= 0 && n < 8 && Math.abs(y) < SLAB_H.y - 0.3) { hit += n; if (hit !== lastCell || press) { keyV[n] = 1; sound.tone(KEYS[n]); } } }
      if (i === 0 && press) { wm = 1; }
    }
    lastCell = hit; if (!touch) canvas.style.cursor = hit ? 'pointer' : '';
  }
  function kick() { boost = Math.max(boost, 0.12); }
  let capLow = 0, boost = 0, wi = 0, wm = 0, wnext = 1, hr = 0;
  function toys(dt) {
    for (let i = 0; i < 256; i++) { popV[i] = popV[i] > 0.02 ? popV[i] - dt * (popV[i] > 0.86 ? 0.5 : 0.10) : 0; cells[i * 4] = Math.round(clamp(popV[i] > 0.25 ? 0.75 + popV[i] * 0.25 : popV[i] * 3, 0, 1) * 255); }
    for (let i = 0; i < 8; i++) { keyV[i] *= Math.exp(-dt * 1.5); cells[i * 4 + 1] = Math.round(keyV[i] * 255); } cellT.needsUpdate = true;
    if (slabs[3].visible && !lastCell.startsWith('3:')) { const b = Math.floor(t * 2.6); if (b !== toys.b) { toys.b = b; const s = [0, 2, 4, 5, 4, 2, 7, 5, 3, 5, 6, 3, 1, 3, 4, 2], n = s[b % 16]; keyV[n] = Math.max(keyV[n], 0.62); } }
    if (slabs[2].visible && !lastCell.startsWith('2:') && Math.random() < dt * 1.1) { const y = Math.floor(Math.random() * 11) - 5, x = Math.floor(Math.random() * 7) - 3, id = (y + 8) * 16 + x + 8; if (popV[id] <= 0) popV[id] = 1; }
    wnext -= dt; if (wnext < 0 && wm === 0) wm = 1e-4; if (wm > 0) { wm = Math.max(wm, 1e-4) + dt * 1.15; if (wm >= 1) { wm = 0; wi = (wi + 1) % wt.length; wnext = 1.7; } } U.uWA.value = wt[wi]; U.uWB.value = wt[(wi + 1) % wt.length]; U.uWM.value = ss(0, 1, wm);
    hr += dt; if (hr > 0.055) {
      hr = 0; hist.copyWithin(64, 0, 64 * 31); const live = sound.read();
      for (let i = 0; i < 64; i++) { const x = Math.abs(i - 31.5) / 32; let h; if (live) h = Math.pow(sound.bins[Math.floor(2 + Math.pow(x, 1.7) * 210 + (i > 31 ? 1 : 0))] / 255, 1.6) * 1.15; else { const q = t * 1.7; h = 0.5 * Math.pow(Math.abs(Math.sin(i * 0.37 + q) * Math.sin(i * 0.81 - q * 1.9) * Math.sin(i * 0.13 + q * 0.6)), 0.8) + 0.5 * Math.pow(Math.max(0, Math.sin(q * 2.4)), 8) * Math.exp(-x * 5) + 0.12 * Math.random(); } hist[i] = clamp(h, 0, 1) * 255; }
      histT.needsUpdate = true;
    }
  }
  function hitWater(x, z, rad, amp) { const n = U.uHits.value; if (n >= 24) return; const a = (x - 0) / 72 + 0.5, b = (z - 20) / 72 + 0.5; if (a < 0.02 || a > 0.98 || b < 0.02 || b > 0.98) return; U.uHit.value[n].set(a, b, rad / 72, amp); U.uHits.value = n + 1; }

  // ------------------------------------------------------------------ one moment of the world
  const m4 = new THREE.Matrix4(), eul = new THREE.Euler(), qt = new THREE.Quaternion(), prevC = V(0, 0, 0); let ripAcc = 0, evAcc = 0;
  function world(dt) {
    t += dt; U.uT.value = t; P += (Pt - P) * (1 - Math.exp(-dt * (calm ? 30 : 4.6))); if (Math.abs(Pt - P) < 1e-5) P = Pt;
    const p = P, por = clamp(1.25 - cam.aspect, 0, 0.8);
    mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 9)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 9)); mouse.vx = (mouse.sx - mouse.px) / Math.max(dt, 1e-3); mouse.vy = (mouse.sy - mouse.py) / Math.max(dt, 1e-3); mouse.px = mouse.sx; mouse.py = mouse.sy;
    const e = v3(1, p), g = v3(2, p); let fov = herm(q => q[3], p), sh = herm(q => q[4], p);
    const inGlass = ss(0.53, 0.56, p) * (1 - ss(0.852, 0.868, p)); if (por > 0) { const dirv = e.clone().sub(g); dirv.multiplyScalar(1 + por * lerp(1.05, 0.55, inGlass)); const ey = e.y; e.copy(g).add(dirv); e.y = lerp(ey, e.y, inGlass); if (Math.sign(e.y) !== Math.sign(ey)) e.y = ey; fov *= 1 + por * 0.22; sh = 0; g.x *= lerp(1, 0.2, inGlass); g.y -= por * lerp(3.0, 1.9, inGlass) * (1 - ss(0.86, 0.9, p) * 0.3); }
    if (Math.abs(e.y) < 0.45) e.y = 0.45 * (e.y < 0 ? -1 : 1) + e.y * 0.0;
    if (!calm) { const k = Math.min(1, e.distanceTo(g) / 40); e.x += mouse.sx * 1.5 * k + Math.sin(t * 0.21) * 0.25 * k; e.y += (mouse.sy * 0.8 + Math.sin(t * 0.27 + 1) * 0.16) * k * (e.y > 2 || e.y < -3 ? 1 : 0.1); }
    const cy = v3(2, p).y; const [go, o] = goal(p, t, cy); const far = go.distanceTo(trail.p); const oo = far > 26 ? { ...o, max: Math.max(o.max, 48), turn: o.turn + 1.2 } : o;
    let left = dt; while (left > 1e-5) { const h = Math.min(left, 1 / 90); trail.step(go, h, oo); left -= h; } trail.write(0.34);
    const close = ss(0.262, 0.305, p) * (1 - ss(0.345, 0.385, p)); if (close > 0) { const hd = trail.local(0, V(0, 0, 0.4), V(0, 0, 0)); g.lerp(hd, close * 0.80); e.lerp(V(hd.x * 0.6 + 4, hd.y * 0.6 + 2.2, hd.z + 11.5), close * 0.42); }
    const under = e.y < 0; if (prevY !== 0 && under !== prevY < 0) { cross = 1; if (!under) wet = 0.55; sound.rush(under); } prevY = under ? -1 : 1; cross *= Math.exp(-dt * 2.3); wet = under ? wet * Math.exp(-dt * 9) : wet * Math.exp(-dt * (0.42 + wordOn * 3));
    cam.position.copy(e); cam.up.set(0, 1, 0); cam.lookAt(g); cam.fov = fov; cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -sh; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true);
    U.uCam.value.copy(e); m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); U.uVP.value.copy(m4); U.uInvVP.value.copy(m4).invert(); cam.getWorldDirection(U.uFwd.value); U.uUnder.value = under ? 1 : 0;
    rush += (clamp(Math.abs(Pt - P) * 26 * ss(0.38, 0.42, p) * (1 - ss(0.47, 0.5, p)) + Math.abs(Pt - P) * 26 * ss(0.855, 0.87, p) * (1 - ss(0.91, 0.93, p)), 0, 0.8) - rush) * (1 - Math.exp(-dt * 6)); U.uRush.value = calm ? 0 : rush;

    dawn = ss(0.862, 0.90, p); U.uDawn.value = dawn; const moonC = V(0.56, 0.70, 1.0).multiplyScalar(2.5), sunC = V(1.0, 0.55, 0.26).multiplyScalar(5.4); U.uKeyCol.value.copy(moonC).lerp(sunC, dawn); U.uKeyDir.value.copy(MOON).lerp(SUN, dawn).normalize();
    U.uExpo.value = lerp(lerp(1.42, 1.65, under ? 1 : 0), under ? 1.25 : 0.96, dawn); U.uBloomK.value = under ? 0.13 : lerp(0.12, 0.085, dawn); U.uLow.value += ((p > 0.375 && p < 0.44 ? 0.55 : p > 0.9 ? 0.62 : Math.max(0.25, capLow * 0.72)) - U.uLow.value) * (1 - Math.exp(-dt * 3)); U.uSwell.value = lerp(0.30, 0.62, Math.max(ss(0.30, 0.42, p), dawn));
    home = 1 - ss(0.085, 0.135, p); U.uHome.value = home;
    const wetDragon = ss(0.415, 0.445, p) * (1 - ss(0.882, 0.905, p)); solid += ((1 - wetDragon) - solid) * (1 - Math.exp(-dt * 1.9)); const w = ss(0.958, 0.985, p); wordOn += (w - wordOn) * (1 - Math.exp(-dt * (w > wordOn ? 0.9 : 2.2))); if (w === 0 && wordOn < 0.01) wordOn = 0;
    const sol = Math.min(solid, 1 - ss(0.0, 0.55, wordOn)); U.uSolid.value = clamp(sol, 0, 1); spirit = clamp(1 - solid, 0, 1); U.uSpirit.value = spirit * (1 - wordOn); U.uWord.value = wordOn; U.uDusk.value = ss(0.02, 0.75, wordOn);

    hold += ((mouse.down && !lastCell ? 1 : 0) - hold) * (1 - Math.exp(-dt * (mouse.down ? 2.2 : 3.5))); boost *= Math.exp(-dt * 3);
    const fl = 0.86 + 0.10 * Math.sin(t * 7.1) * Math.sin(t * 3.3) + 0.08 * Math.sin(t * 13.7 + 2); const want = lerp(lerp(1.0, 1.9, ss(0.08, 0.14, p)), 2.3, spirit) * lerp(1, 0.7, dawn); cinI += (want - cinI) * (1 - Math.exp(-dt * 3)); U.uCinI.value = cinI * fl * (1 + hold * 1.7) * (1 - wordOn * 0.8);
    trail.local(0, V(0.003, -0.424, 0.585), cinP); U.uCin.value.copy(cinP); U.uCinR.value = 0.165 * (1 + hold * 0.5) * (1 - ss(0.1, 0.8, wordOn));
    U.uShed.value = lerp(lerp(0.012, 0.050, ss(0.10, 0.16, p)) * (1 - 0.45 * close), 0.060, spirit) + hold * hold * 0.26; U.uSpeed.value = trail.speed; U.uLoose.value = lerp(1.0, 1.6, hold); U.uBoost.value = hold * 0.9 + boost; U.uPush.value = mouse.on && !calm ? 1 : 0; const f = V(mouse.vx, mouse.vy, 0); U.uStir.value.set(cam.matrixWorld.elements[0] * f.x + cam.matrixWorld.elements[4] * f.y, cam.matrixWorld.elements[1] * f.x + cam.matrixWorld.elements[5] * f.y, cam.matrixWorld.elements[2] * f.x + cam.matrixWorld.elements[6] * f.y).clampLength(0, 3); rayAt(U.uRayO.value, U.uRayD.value);
    const wz = v3(1, 1).z * (1 + por * 1.05), ww = (wz - 16) * Math.tan(fov * Math.PI / 360) * Math.min(cam.aspect, 1.78) * lerp(0.86, 0.56, clamp((cam.aspect - 0.6) / 0.9, 0, 1)); U.uWordM.value.makeScale(ww, ww, ww).setPosition(2.2 * (cam.aspect > 1 ? 1 : 0.9), por > 0 ? 11 : 10.4, 16);

    flashT -= dt; if (flashT < 0 && !under && dawn < 0.1) { flashT = lerp(5.5, 1.6, ss(0.05, 0.12, p)) * (0.6 + Math.random()); U.uFlashP.value.set((Math.random() - 0.5) * 20, 15 + Math.random() * 6, (Math.random() - 0.5) * 12); U.uFlash.value = lerp(0.5, 1.6, ss(0.04, 0.12, p)) * (1 - ss(0.3, 0.4, p) * 0.6); }
    U.uFlash.value *= Math.exp(-dt * (Math.random() < 0.3 ? 14 : 3.4)); if (U.uFlash.value < 0.002) U.uFlash.value = 0;

    evAcc += dt; ripAcc += dt; U.uHits.value = 0; const cr = [];
    for (let i = 1; i < 127; i++) { const a = trail.P[i].y, b = trail.P[i - 1].y; if (a * b < 0) { const f2 = a / (a - b); cr.push([lerp(trail.P[i].x, trail.P[i - 1].x, f2), lerp(trail.P[i].z, trail.P[i - 1].z, f2), i, Math.sign(b - a)]); } }
    if (evAcc > 0.045) { evAcc = 0; for (const c of cr) { const T3 = trail.T[c[2]], k = trail.speed, s = Math.min(1, k / 9) * (c[2] < 14 ? 1 : 0.35 + 0.4 * (1 - c[2] / 127)); U.uEv.value[evI].set(c[0] + (Math.random() - 0.5) * 0.5, 0, c[1] + (Math.random() - 0.5) * 0.5, t); U.uEvV.value[evI].set(-T3.x * k, -T3.y * k, -T3.z * k, s); evI = (evI + 1) % 48; } }
    if (!under || p > 0.4 && p < 0.52 || p > 0.86) { for (const c of cr) hitWater(c[0], c[1], 0.62, 0.050 * Math.min(1, trail.speed / 8) * (Math.sin(t * 9 + c[2]) * 0.6 + 0.5)); if (Math.random() < dt * 7) { const q = trail.P[Math.floor(Math.random() * 127)]; if (q.y > 0) hitWater(q.x + (Math.random() - 0.5) * 3, q.z + (Math.random() - 0.5) * 3, 0.28, -0.028); }
      if (mouse.on && U.uRayD.value.y < -0.004 && !under) { const k = -U.uRayO.value.y / U.uRayD.value.y; const sp = Math.min(1, Math.hypot(mouse.vx, mouse.vy)); if (k < 90 && sp > 0.04) hitWater(U.uRayO.value.x + U.uRayD.value.x * k, U.uRayO.value.z + U.uRayD.value.z * k, 0.5 + k * 0.008, -0.05 * sp); } }

    for (let i = 0; i < 4; i++) { const near = Math.abs(cy - SY[i]) < 13 && inGlass > 0.01; slabs[i].visible = near; if (!near) continue; const s = SX[i] < 0 ? -1 : 1; eul.set(0.05 * Math.sin(t * 0.31 + i) - mouse.sy * 0.05, s * -0.30 + 0.10 * Math.sin(t * 0.23 + i * 2) + mouse.sx * 0.10, 0.025 * Math.sin(t * 0.27 + i)); qt.setFromEuler(eul); const k = por > 0 ? 0.80 : 1; slabM[i].compose(V(SX[i] * (por > 0 ? 0.0 : 1), SY[i] + 0.22 * Math.sin(t * 0.4 + i * 1.3) + (por > 0 ? 0.9 : 0), 20), qt, V(k, k, k)); const uu = slabs[i].material.uniforms; uu.uM.value.copy(slabM[i]); uu.uMi.value.copy(slabM[i]).invert(); uu.uPtr.value.copy(ptr[i]); uu.uOn.value = mouse.on ? 1 : 0; }
    let act = -1, bd = 1e9; for (let i = 0; i < 4; i++) if (slabs[i].visible) { const d = Math.abs(cy - SY[i]); if (d < bd) { bd = d; act = i; } } U.uSide.value = act >= 0 ? 1 : 0; if (act >= 0) { U.uSlab.value.copy(slabM[act]).invert(); U.uSlabH.value.copy(SLAB_H); if (mouse.on) touchToy(false); toys(dt); } else if (lastCell) { lastCell = ''; canvas.style.cursor = ''; }
    U.uCross.value = calm ? 0 : cross; U.uWet.value = calm ? 0 : wet; sound.water(under ? 1 : 0); fade = Math.min(1, fade + dt / 1.6); U.uFadeIn.value = fade * fade * (3 - 2 * fade);
    ui(p);
  }

  // ------------------------------------------------------------------ one picture of it
  function simulate(dt) {
    {
      em.step(run, Math.min(dt, 1 / 24)); const n = Math.max(1, Math.min(3, Math.round(dt * 90))); for (let i = 0; i < n; i++) { U.uPrev.value = rip[0].texture; run(M.rip, rip[1]); rip.reverse(); U.uHits.value = 0; }
      U.uPrev.value = flow[0].texture; U.uDt.value = dt; const k = mouse.on && !calm ? 0.05 : 0; U.uBrush.value.set(mouse.sx * 0.5 + 0.5, mouse.sy * 0.5 + 0.5, 0, 0); U.uBrushV.value.set(clamp(mouse.vx * k, -0.4, 0.4), clamp(mouse.vy * k, -0.4, 0.4)); run(M.flow, flow[1]); flow.reverse();
    }
  }
  function draw() {
    const under = U.uUnder.value > 0.5, sky3 = !under; r.info.reset();
    U.uRip.value = rip[0].texture; U.uFlow.value = flow[0].texture; if (under) run(M.caus, caus);
    const showD = U.uSolid.value > 0.01 || U.uSpirit.value > 0.01; dg.visible = showD;
    if (sky3 && showD && tier > 0) { const c = trail.P[50]; shc.position.copy(c).addScaledVector(U.uKeyDir.value, 40); shc.up.set(0, 1, 0); shc.lookAt(c); shc.updateMatrixWorld(true); U.uShM.value.multiplyMatrices(shc.projectionMatrix, shc.matrixWorldInverse); U.uShadow.value = 1; sc.shad.add(dg); r.setRenderTarget(shT); r.setClearColor(0, 1); r.clear(); U.uShT.value = null; r.render(sc.shad, shc); U.uShT.value = shT.depthTexture; U.uShadow.value = 0; }
    if (sky3) {
      U.uMirror.value = 1; sc.refl.add(dg, cinder, em.back); r.setRenderTarget(G.refl); U.uRes.value.set(G.refl.width, G.refl.height); r.setClearColor(0, 0); r.clear(); const sd = U.uSide.value; U.uSide.value = 0; r.render(sc.refl, cam); U.uSide.value = sd; U.uDep.value = G.refl.depthTexture; run(M.cloudR, G.reflC); U.uMirror.value = 0; sc.add.add(cinder, em.back);
    }
    sc.main.add(dg); U.uRes.value.set(G.w, G.h); r.setRenderTarget(G.main); r.setClearColor(0, 1); r.clear(); sea.visible = !under || cam.position.y > -26; r.render(sc.main, cam);
    U.uDep.value = G.main.depthTexture; run(M.lin, G.lin); run(under ? M.shaft : M.cloud, G.vol);
    U.uMain.value = G.main.texture; U.uVol.value = G.vol.texture; U.uVolS.value.set(G.vol.width, G.vol.height); run(M.join, G.comp);
    jel.visible = snow.visible = under; splash.obj.visible = t - lastEv() < 5; r.setRenderTarget(G.comp); U.uRes.value.set(G.w, G.h); r.render(sc.add, cam);
    if (U.uSide.value > 0.5) { U.uSrc.value = G.comp.texture; run(M.copy, G.grab); U.uGrab.value = G.grab.texture; r.setRenderTarget(G.comp); U.uRes.value.set(G.w, G.h); r.render(sc.glass, cam); r.render(sc.front, cam); }
    let s = G.comp; for (let i = 0; i < G.bl.length; i++) { U.uSrc.value = s.texture; U.uPx.value.set(1 / s.width, 1 / s.height); U.uFirst.value = i ? 0 : 1; run(M.down, G.bl[i]); s = G.bl[i]; }
    for (let i = G.bl.length - 1; i > 0; i--) { U.uSrc.value = G.bl[i].texture; U.uPx.value.set(1 / G.bl[i].width, 1 / G.bl[i].height); U.uAmt.value = 0.92; run(M.up, G.bl[i - 1]); }
    U.uBloom.value = G.bl[0].texture; U.uSrc.value = G.comp.texture; U.uRes.value.set(G.w, G.h); quad.material = M.fin; r.setRenderTarget(null); r.render(qs, flat);
  }
  const lastEv = () => U.uEv.value.reduce((a, e) => Math.max(a, e.w), -99);

  // ------------------------------------------------------------------ words over the picture
  const caps = [...document.querySelectorAll('[data-a]')].map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b, on: null, side: el.classList.contains('l') ? -1 : el.classList.contains('r') ? 1 : 0 })); const meter = $('#rail i');
  function ui(p) { let cl = 0, cr = 0; for (const c of caps) { const f = 0.012, o = Math.min(c.a <= 0 ? 1 : ss(c.a, c.a + f, p), c.b >= 1 ? 1 : 1 - ss(c.b - f, c.b, p)); const v = o > 0.01; if (c.side < 0) cl = Math.max(cl, o); else if (c.side > 0) cr = Math.max(cr, o); if (v !== c.on) { c.on = v; c.el.classList.toggle('on', v); c.el.inert = !v; } if (v) { c.el.style.opacity = o.toFixed(3); const y = p < (c.a + c.b) / 2 ? (1 - o) * 26 : (o - 1) * 26; c.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`; } } const tall = innerWidth < innerHeight || innerWidth < 761; U.uCap.value.set(tall ? 0 : cl * 0.50, tall ? 0 : cr * 0.50); capLow = tall ? Math.max(cl, cr) : 0; meter.style.transform = `scaleY(${p.toFixed(4)})`; }

  // ------------------------------------------------------------------ run
  size(); { const s = goal(P, t, v3(2, P).y)[0]; trail.reset(s, V(0.6, 0.1, 0.7)); prevY = v3(1, P).y < 0 ? -1 : 1; solid = P > 0.43 && P < 0.89 ? 0 : 1; for (let i = 0; i < 480; i++) { t += 1 / 60; const [g, o] = goal(P, t, v3(2, P).y); trail.step(g, 1 / 60, o); } trail.write(0.34); em.first = true; }
  let acc = 0, cnt = 0, good = 0, raf = 0, frozen = false;
  function tune(dt) { acc += dt; cnt++; if (cnt < 45) return; const ms = acc / cnt * 1000; acc = cnt = 0; if (ms > 21 && scale > 0.5) { scale = Math.max(0.5, scale * (ms > 34 ? 0.78 : 0.88)); good = 0; size(); } else if (ms < 17.2 && scale < 1) { if (++good > 9) { scale = Math.min(1, scale * 1.10); good = 0; size(); } } else good = 0; }
  function frame(now) { raf = requestAnimationFrame(frame); if (frozen) return; const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60; last = now; world(dt); simulate(dt); draw(); if (now > 6000) tune(dt); }
  world(1 / 60); simulate(1 / 60); draw(); fade = 0; tick(); root.classList.add('ready'); setTimeout(wake, 300); raf = requestAnimationFrame(frame);
  if (__DEV__) window.__sc = {
    async at(p, sec = 5, m, o = {}) { frozen = true; if (m) { mouse.x = m[0]; mouse.y = m[1]; mouse.on = true; } else { mouse.on = false; mouse.x = mouse.y = 0; } mouse.down = !!o.down; if (o.scale) { scale = o.scale; } size(); scrollTo({ top: p * (root.scrollHeight - innerHeight), behavior: 'instant' }); Pt = p; if (!o.glide) { P = p; } const k = Math.round(sec * 60); for (let i = 0; i < k; i++) { if (i > 30) fade = 1; world(1 / 60); simulate(1 / 60); if (i > k - 3) draw(); } gl.finish(); return { p: P, cam: cam.position.toArray().map(x => +x.toFixed(2)), head: trail.p.toArray().map(x => +x.toFixed(1)), solid, spirit, res: [G.w, G.h] }; },
    async bench(p, n = 90) { frozen = true; Pt = P = p; const px = new Uint8Array(4), t0 = performance.now(); for (let i = 0; i < n; i++) { world(1 / 60); simulate(1 / 60); draw(); if (i % 10 === 9) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return +((performance.now() - t0) / n).toFixed(2); },
    grains(m = 24) { const o = []; for (let i = 0; i < m; i++) { const a = new Float32Array(4), b = new Float32Array(4), x = (i * 97) % T.n, y = (i * 53) % T.n; r.readRenderTargetPixels(em.a, x, y, 1, 1, a, undefined, 0); r.readRenderTargetPixels(em.a, x, y, 1, 1, b, undefined, 1); o.push([...a, ...b].map(v => +v.toFixed(2)).join(' ')); } return o; }, go() { frozen = false; last = 0; }, dbg(k, x, y) { const rt = G[k], b = new (rt.texture.type === HF ? Uint16Array : Float32Array)(4); r.readRenderTargetPixels(rt, rt.width * x | 0, rt.height * y | 0, 1, 1, b); return [...b].map(v => rt.texture.type === HF ? +THREE.DataUtils.fromHalfFloat(v).toFixed(4) : v); }, sea, gpu, tier, U, trail, r, setWord, sound, get scale() { return scale; }, info: () => ({ ...r.info.render })
  };
}
boot().catch(e => { if (__DEV__) console.error(e); fail(); });
