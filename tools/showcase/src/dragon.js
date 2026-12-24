// The dragon: a head that steers toward a goal, a body that follows the head's trail, the solid skin and hair.
import * as THREE from 'three';
import { HEAD, SKY, WATER, PATH } from './glsl.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const N = 128;

export class Trail {
  constructor(len, scale) {
    this.scale = scale; this.len = len * scale;
    this.data = new Float32Array(N * 4 * 3);
    this.tex = new THREE.DataTexture(this.data, N, 3, THREE.RGBAFormat, THREE.FloatType);
    this.tex.needsUpdate = true;
    this.p = V(); this.dir = V(0, 0, 1); this.up = V(0, 1, 0); this.speed = 4;
    this.pts = []; this.t = 0; this.P = []; this.T = []; this.U = [];
    for (let i = 0; i < N; i++) { this.P.push(V()); this.T.push(V()); this.U.push(V()); }
  }
  reset(p, dir) {
    this.p.copy(p); this.dir.copy(dir).normalize(); this.pts.length = 0;
    for (let i = 0; i < 300; i++) this.pts.push({ p: p.clone().addScaledVector(this.dir, -i * 0.14), u: V(0, 1, 0) });
  }
  step(goal, dt, o) {
    const to = V().subVectors(goal, this.p), d = to.length(); this.t += dt;
    const want = Math.min(o.max, Math.max(o.min, d * o.gain));
    this.speed += (want - this.speed) * (1 - Math.exp(-dt * 2.2));
    if (d > 1e-3) {
      to.multiplyScalar(1 / d);
      const c = THREE.MathUtils.clamp(this.dir.dot(to), -1, 1), a = Math.acos(c), m = (o.turn + this.speed * 0.045) * dt;
      if (a > 1e-4) {
        const ax = V().crossVectors(this.dir, to);
        if (ax.lengthSq() < 1e-8) ax.set(0, 1, 0);
        this.dir.applyAxisAngle(ax.normalize(), Math.min(a, m) * (a > 0.35 ? 1 : a / 0.35)).normalize();
      }
      const side = V().crossVectors(this.dir, V(0, 1, 0)); const l = side.length();
      const u = this.up.addScaledVector(this.dir, -this.up.dot(this.dir)).normalize();
      if (l > 0.05) {
        const flat = V().crossVectors(side, this.dir).normalize();
        const bank = V().crossVectors(this.dir, to).dot(flat);
        flat.addScaledVector(side.normalize(), THREE.MathUtils.clamp(-bank * 1.1, -0.75, 0.75)).normalize();
        u.lerp(flat, (1 - Math.exp(-dt * 2.4)) * Math.min(1, l * 1.6)).normalize();
      }
    }
    this.p.addScaledVector(this.dir, this.speed * dt);
    if (!this.pts.length || this.pts[0].p.distanceToSquared(this.p) > 0.0196) {
      const q = this.pts.length > 420 ? this.pts.pop() : { p: V(), u: V() };
      q.p.copy(this.p); q.u.copy(this.up); this.pts.unshift(q);
    }
  }
  write(wag) {
    const ds = this.len / (N - 1), a = V(), ua = V(); let k = 0, acc = 0, prev = this.p, pu = this.up, seg = prev.distanceTo(this.pts[0].p);
    for (let i = 0; i < N; i++) {
      const s = i * ds;
      while (acc + seg < s && k < this.pts.length - 1) { acc += seg; prev = this.pts[k].p; pu = this.pts[k].u; k++; seg = prev.distanceTo(this.pts[k].p); }
      const f = seg > 1e-6 ? Math.min(1, (s - acc) / seg) : 0;
      this.P[i].lerpVectors(prev, this.pts[k].p, f); this.U[i].lerpVectors(pu, this.pts[k].u, f).normalize();
    }
    // smooth the trail's corners, then let a slow swimming wave run down the body
    for (let r = 0; r < 3; r++) for (let i = 1; i < N - 1; i++) { a.copy(this.P[i - 1]).add(this.P[i + 1]).multiplyScalar(0.5); this.P[i].lerp(a, 0.5); }
    for (let i = 0; i < N; i++) this.T[i].subVectors(this.P[Math.min(i + 1, N - 1)], this.P[Math.max(i - 1, 0)]).normalize();
    for (let i = 0; i < N; i++) {
      const s = i / (N - 1), amp = wag * Math.min(1, s * 3.2) * (0.35 + 0.65 * s), ph = s * 13.5 - this.t * 2.5;
      a.crossVectors(this.T[i], this.U[i]).normalize();
      ua.copy(this.P[i]).addScaledVector(a, Math.sin(ph) * amp).addScaledVector(this.U[i], Math.cos(ph * 0.83 + 1) * amp * 0.65);
      this.P[i].copy(ua);
    }
    for (let i = 0; i < N; i++) this.T[i].subVectors(this.P[Math.min(i + 1, N - 1)], this.P[Math.max(i - 1, 0)]).normalize();
    const D = this.data;
    for (let i = 0; i < N; i++) {
      const u = this.U[i].addScaledVector(this.T[i], -this.U[i].dot(this.T[i])).normalize();
      D.set([this.P[i].x, this.P[i].y, this.P[i].z, 0], i * 4);
      D.set([this.T[i].x, this.T[i].y, this.T[i].z, 0], (N + i) * 4);
      D.set([u.x, u.y, u.z, 0], (2 * N + i) * 4);
    }
    this.tex.needsUpdate = true;
  }
  local(s, off, out) {
    const f = Math.min(N - 1.001, s * this.scale / this.len * (N - 1)), i = Math.floor(f), g = f - i;
    const P = this.P[i], T = this.T[i], U = this.U[i], R = V().crossVectors(T, U);
    return out.copy(P).lerp(this.P[i + 1], g).addScaledVector(R, off.x * this.scale).addScaledVector(U, off.y * this.scale).addScaledVector(T, -off.z * this.scale);
  }
}

export async function loadDragon(buf) {
  const raw = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new Uint32Array(raw, 0, 1)[0], meta = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, n)));
  const base = 4 + n, types = { int16: Int16Array, int8: Int8Array, uint16: Uint16Array, uint8: Uint8Array, uint32: Uint32Array }, out = {};
  for (const k in meta) { const [o, t, c] = meta[k]; out[k] = new types[t](raw, base + o, c); }
  return out;
}

const VERT = /* glsl */`${HEAD}${PATH}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uShadow; uniform mat4 uShM;
in vec4 aPos, aNrm, aLeg;
#ifdef HAIR
in vec2 aUv;
#else
in vec4 aCol;
#endif
out vec3 vP, vN, vOff, vT; out float vS, vLeg, vHead; out vec4 vCol; out vec2 vU;
void main() {
  float s = (aPos.x * 0.5 + 0.5) * 16.0; vec3 off = aPos.yzw * 3.0; vec3 nr = aNrm.xyz; float w = aLeg.x, id = floor(aLeg.y * 255.0 / 60.0 + 0.5);
  vOff = off; vS = s; vLeg = w; vHead = aNrm.w;
  if (w > 0.01) { off = legSwing(off, w, id); nr = legSwing(nr, w, id); }
  #ifdef HAIR
  float r = aLeg.w * 1.3, fl = smoothstep(0.16, 0.9, r) * (1.0 - w);
  float ph = uT * 3.1 - s * 2.2 + off.x * 3.0;
  off += vec3(sin(ph), 0.6 * cos(ph * 0.8 + 1.3), 0.4 * sin(ph * 0.6)) * fl * 0.16;
  vU = aUv; vCol = vec4(1.0);
  #else
  vCol = aCol; vU = vec2(0.0);
  #endif
  vec3 T, U; vec3 p = body(s, off, T, U); vec3 R = cross(T, U);
  vP = p; vN = normalize(R * nr.x + U * nr.y - T * nr.z); vT = T;
  if (uMirror > 0.5) p.y = -p.y;
  gl_Position = uShadow > 0.5 ? uShM * vec4(p, 1.0) : projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const FRAG = /* glsl */`${HEAD}${SKY}${WATER}
in vec3 vP, vN, vOff, vT; in float vS, vLeg, vHead; in vec4 vCol; in vec2 vU;
uniform float uMirror, uShadow, uSolid, uSpirit, uScale; uniform mat4 uShM; uniform sampler2D uShT; uniform sampler3D uNoise;
layout(location = 0) out vec4 o;
vec3 lin(vec3 c) { return c * c * (c * 0.305306 + 0.682171) + c * 0.0125; }
float shadowAt(vec3 P, vec3 N) {
  vec4 q = uShM * vec4(P + N * 0.06, 1.0); vec3 c = q.xyz * 0.5 + 0.5; if (any(greaterThan(abs(c - 0.5), vec3(0.498)))) return 1.0;
  float a = ign(gl_FragCoord.xy) * 6.283, r = 0.0; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 6; i++) { float f = (float(i) + 0.5) / 6.0; vec2 d = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(f) * 0.0022; r += step(c.z - 0.0022, texture(uShT, c.xy + d).r); }
  return r / 6.0;
}
vec2 cell3(vec3 p) {
  vec3 i = floor(p), f = p - i; float a = 9.0, b = 9.0;
  for (int k = 0; k < 27; k++) { vec3 g = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0; vec3 c = i + g; float h = h21(c.xy + c.z * 37.1);
    vec3 r = g + vec3(h, fract(h * 57.3), fract(h * 113.7)) * 0.85 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return sqrt(vec2(a, b));
}
void main() {
  if (uMirror > 0.5 && vP.y < 0.0) discard;
  float diss = texture(uNoise, vec3(vOff.xy * 0.35, vS * 0.11)).r * 0.75 + texture(uNoise, vec3(vOff * 1.1 + vS)).g * 0.25;
  float gone = 1.0 - uSolid; float edge = diss - gone * 1.08 + 0.04;
  #ifdef HAIR
  float u = vU.x * 34.0, si = floor(u), hs = h21(vec2(si, 3.0)), hl = h21(vec2(si, 9.0));
  float v = vU.y, wd = mix(0.95, 0.10, smoothstep(0.05, 1.0, v / mix(0.62, 1.0, hl)));
  float a = smoothstep(0.0, max(fwidth(u) * 0.9, 0.02), wd * 0.5 - abs(fract(u) - 0.5 + (hs - 0.5) * 0.3 * v)); a *= step(v, mix(0.62, 1.0, hl));
  a = mix(a, wd * 0.8, sat(fwidth(u) - 0.55));
  if (a < 0.3) discard;
  #else
  float a = 1.0;
  #endif
  if (uSpirit < 0.02 && edge < 0.0) discard;
  if (uShadow > 0.5) { o = vec4(1.0); return; }
  vec3 V = normalize(uCam - vP), N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
  vec3 alb; float rough, spec = 0.05, met = 0.0, ao = 1.0; vec3 em = vec3(0.0);
  #ifdef HAIR
  alb = mix(vec3(0.115, 0.135, 0.165), vec3(0.60, 0.63, 0.67), smoothstep(0.0, 0.95, v)) * (0.62 + 0.6 * hs); rough = 0.5; ao = mix(0.35, 1.0, smoothstep(0.0, 0.5, v));
  #else
  alb = lin(vCol.rgb); float warm = sat((alb.r - alb.b) / (alb.r + 0.02) * 1.8), dist = length(uCam - vP);
  float rad = length(vOff.xy), fade = smoothstep(46.0, 10.0, dist), h = 0.0, hi = 0.0;
  if (vLeg < 0.35 && vHead < 0.55 && vS > 0.02 && rad < 0.36) {
    float ph = atan(vOff.x, vOff.y);
    if (abs(ph) > 2.25) { float k = vS / 0.105; float f = fract(k); h = smoothstep(0.0, 0.22, f) * (1.0 - 0.55 * f); hi = 1.0; }
    else { float k = 15.0; vec2 q = vec2(ph * k / 3.14159, vS / 0.098); float row = floor(q.y); q.x += mod(row, 2.0) * 0.5; vec2 f = vec2(fract(q.x) - 0.5, fract(q.y));
      vec2 g = f; float d1 = length(vec2(g.x * 1.15, (g.y - 0.15) * 0.92)); vec2 g2 = vec2(fract(q.x + 0.5) - 0.5, f.y + 1.0); float d2 = length(vec2(g2.x * 1.15, (g2.y - 0.15) * 0.92));
      h = d1 < 0.72 ? 1.0 - 0.75 * d1 : 0.42 - 0.3 * (d2 - 0.72); hi = h21(vec2(floor(q.x), row)); }
    alb *= 0.45 + 0.85 * h; alb *= 0.82 + 0.36 * hi; ao = 0.35 + 0.65 * h;
  } else { vec2 c = cell3(vec3(vOff.xy, vOff.z - vS) * (vHead > 0.55 ? 19.0 : 13.0)); h = smoothstep(0.0, 0.42, c.y - c.x) * 0.55; float g = mix(1.0, 0.35, warm); alb *= mix(1.0, 0.45 + 1.0 * h, g); h *= g * 0.8; ao = mix(1.0, 0.5 + 0.9 * h, g); }
  vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
  vec3 gr = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); float am = clamp(fade, 0.0, 1.0) * (1.0 - sat(fwidth(h) * 1.1));
  vec3 bn = abs(det) * N - gr * 0.030 * uScale * am; float bl = dot(bn, bn); if (bl > 1e-22) N = bn / sqrt(bl);
  rough = mix(0.36, 0.26, warm); spec = mix(0.05, 0.16, warm); met = warm * 0.75;
  vec3 dN = fwidth(N); rough = sqrt(sqrt(min(pow(rough, 4.0) + min(dot(dN, dN) * 0.35, 0.30), 1.0)));
  float e = vCol.a; em = lin(vCol.rgb) * e * e * 7.0 * (1.0 + uCinI * 0.05);
  #endif
  vec3 key = uKeyCol; float sh = uUnder > 0.5 ? 1.0 : shadowAt(vP, N);
  if (uUnder > 0.5) { float d = max(-vP.y, 0.0); key *= exp(-d * 0.075) * (0.25 + 2.4 * caustic(vP)); }
  vec3 L = uKeyDir, H = normalize(L + V); float nl = max(dot(N, L), 0.0), nv = max(dot(N, V), 0.02);
  vec3 F0 = mix(vec3(spec), alb, met); float a2 = rough * rough; a2 *= a2;
  vec3 df = alb * (1.0 - met), c;
  #ifdef HAIR
  vec3 Td = normalize(vT + N * 0.12 * (hs - 0.5)); float th = dot(Td, H), hsp = pow(sqrt(max(1.0 - th * th, 0.0)), 42.0) * 0.5;
  float sl = sqrt(max(1.0 - pow(dot(Td, L), 2.0), 0.0)); c = key * sh * (df * sl * 0.42 + hsp * 0.35);
  c += key * sh * alb * pow(max(dot(-V, L), 0.0), 3.0) * 0.55;
  #else
  float nh = max(dot(N, H), 0.0), D = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0)); vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  c = key * sh * nl * (df / PI * 1.6 + F * min(D, 14.0) * 0.28 / max(nl + nv, 0.12));
  #endif
  vec3 up = uUnder > 0.5 ? waterIn(vec3(0, 1, 0), -vP.y) * 1.6 : mix(vec3(0.030, 0.046, 0.075), vec3(0.24, 0.27, 0.42), uDawn);
  vec3 dn = uUnder > 0.5 ? waterIn(vec3(0, -1, 0), -vP.y) : mix(vec3(0.006, 0.010, 0.016), vec3(0.30, 0.17, 0.13), uDawn);
  c += (df + F0 * 0.5) * mix(dn, up, N.y * 0.5 + 0.5) * ao * 1.5;
  float fr = pow(1.0 - nv, 4.0); vec3 R = reflect(-V, N);
  vec3 env = uUnder > 0.5 ? waterIn(R, -vP.y) : sky(vec3(R.x, abs(R.y) + 0.03, R.z), -1.0); c += env * (F0 + fr * 0.55) * ao;
  vec3 lc = uCin - vP; float d2 = dot(lc, lc); vec3 lcn = lc / sqrt(d2); float wr = sat(dot(N, lcn) * 0.72 + 0.28);
  vec3 cl = EMBER * uCinI * 1.5 / (d2 + 0.45); if (uUnder > 0.5) cl *= exp(-ABSORB * sqrt(d2));
  float cs = pow(max(dot(N, normalize(lcn + V)), 0.0), 60.0);
  c += cl * (df * wr + F0 * cs * 4.0) * mix(0.55, 1.0, ao);
  vec3 fl = uFlashP - vP; c += vec3(0.6, 0.75, 1.0) * uFlash * (df * sat(dot(N, normalize(fl)) * 0.6 + 0.4)) * 60.0 / (dot(fl, fl) + 30.0);
  c += em;
  if (uSpirit > 0.0) {
    vec3 g = mix(vec3(0.05, 0.30, 0.52), vec3(0.35, 0.75, 1.0), fr); vec3 sp = g * (0.020 + 0.95 * fr * fr) + em * 0.6 + cl * 0.02;
    #ifdef HAIR
    sp *= 0.35;
    #endif
    c = mix(edge < 0.0 ? sp : c, sp, uSpirit * step(edge, 0.0));
  }
  float eg = smoothstep(0.075, 0.0, edge) * step(0.0, edge) * step(0.004, gone); vec3 egc = uUnder > 0.5 ? vec3(0.2, 0.75, 1.3) : EMBER * 2.5; c += egc * eg * 2.4;
  c = medium(c, vP); if (!(c.r + c.g + c.b < 400.0)) c = vec3(0.0);
  o = vec4(c, a);
}`;

export function buildDragon(d, U, opts) {
  const mk = (k, hair) => {
    const g = new THREE.BufferGeometry();
    const at = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(a, s, true));
    at('aPos', d[k + '_pos'], 4); at('aNrm', d[k + '_nrm'], 4); at('aLeg', d[k + '_leg'], 4);
    if (hair) at('aUv', d[k + '_uv'], 2); else at('aCol', d[k + '_col'], 4);
    g.setIndex(new THREE.BufferAttribute(d[k + '_idx'], 1));
    const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: U, side: THREE.DoubleSide, defines: hair ? { HAIR: 1 } : {} });
    if (hair) m.alphaToCoverage = opts.msaa > 0;
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
  };
  return { skin: mk('body', false), hair: mk('hair', true) };
}

// Points spread evenly over the dragon's surface, packed for the ember simulation.
export function samplePoints(d, size) {
  const n = size * size, A = new Float32Array(n * 4), B = new Uint8Array(n * 4);
  const parts = ['body', 'hair'], cdf = [], tri = []; let tot = 0;
  parts.forEach((k, w) => {
    const P = d[k + '_pos'], I = d[k + '_idx'], q = 1 / 32767;
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t] * 4, b = I[t + 1] * 4, c = I[t + 2] * 4, X = (i, j) => P[i + j] * q * (j ? 3 : 8);
      const e1 = [0, 1, 2, 3].map(j => X(b, j) - X(a, j)), e2 = [0, 1, 2, 3].map(j => X(c, j) - X(a, j));
      e1[3] -= e1[0]; e2[3] -= e2[0];
      const cx = e1[2] * e2[3] - e1[3] * e2[2], cy = e1[3] * e2[1] - e1[1] * e2[3], cz = e1[1] * e2[2] - e1[2] * e2[1];
      tot += Math.sqrt(cx * cx + cy * cy + cz * cz) * (w ? 0.22 : 1); cdf.push(tot); tri.push(w * 16777216 + t);
    }
  });
  let s = 1234567; const rnd = () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  let j = 0; const step = tot / n, M = cdf.length; const perm = new Uint32Array(n); for (let i = 0; i < n; i++) perm[i] = i;
  for (let i = n - 1; i > 0; i--) { const r = Math.floor(rnd() * (i + 1)), x = perm[i]; perm[i] = perm[r]; perm[r] = x; }
  for (let i = 0; i < n; i++) {
    const v = (i + rnd()) * step; while (j < M - 1 && cdf[j] < v) j++;
    const hair = tri[j] >= 16777216, t = hair ? tri[j] - 16777216 : tri[j], k = hair ? 'hair' : 'body';
    const P = d[k + '_pos'], Q = d[k + '_nrm'], L = d[k + '_leg'], I = d[k + '_idx'], a = I[t], b = I[t + 1], c = I[t + 2];
    let u = rnd(), w = rnd(); if (u + w > 1) { u = 1 - u; w = 1 - w; } const z = 1 - u - w, o = perm[i] * 4;
    for (let m = 0; m < 4; m++) { const x = (P[a * 4 + m] * z + P[b * 4 + m] * u + P[c * 4 + m] * w) / 32767; A[o + m] = m ? x * 3 : (x * 0.5 + 0.5) * 16; }
    for (let m = 0; m < 3; m++) B[o + m] = Math.round((Q[a * 4 + m] * z + Q[b * 4 + m] * u + Q[c * 4 + m] * w) + 128);
    B[o + 3] = Math.round(L[a * 4] * 0.4) + (hair ? 128 : 0);
  }
  const tx = (a, ty) => { const t = new THREE.DataTexture(a, size, size, THREE.RGBAFormat, ty); t.needsUpdate = true; return t; };
  return { a: tx(A, THREE.FloatType), b: tx(B, THREE.UnsignedByteType) };
}
