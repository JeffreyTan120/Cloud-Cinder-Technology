// Below the surface: four slabs of glass, each a small working toy of one app, jellyfish and drifting plankton.
import * as THREE from 'three';
import { HEAD, WATER, PATH } from './glsl.js';

export const SLAB_H = new THREE.Vector3(2.75, 3.55, 0.36);
const BLEND = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };

export function buildSlabs(U) {
  const g = new THREE.BoxGeometry(SLAB_H.x * 2.02, SLAB_H.y * 2.02, SLAB_H.z * 2.3), out = [];
  for (let k = 0; k < 4; k++) {
    const m = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, side: THREE.FrontSide, transparent: true, blending: THREE.NoBlending, defines: { KIND: k },
      uniforms: Object.assign({}, U, { uM: { value: new THREE.Matrix4() }, uMi: { value: new THREE.Matrix4() }, uPtr: { value: new THREE.Vector3(0, 0, 0) }, uOn: { value: 0 } }),
      vertexShader: `uniform mat4 projectionMatrix, viewMatrix, uM; in vec3 position; out vec3 vL; void main() { vL = position; gl_Position = projectionMatrix * viewMatrix * uM * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */`${HEAD}${WATER}
in vec3 vL; layout(location = 0) out vec4 o; uniform mat4 uM, uMi, uVP; uniform sampler2D uGrab, uDepL, uCells, uHist, uWA, uWB; uniform vec3 uPtr; uniform float uOn, uWM;
const vec3 H = vec3(${SLAB_H.x.toFixed(3)}, ${SLAB_H.y.toFixed(3)}, ${SLAB_H.z.toFixed(3)}); const float RR = 0.17;
float sd(vec3 p) { vec3 q = abs(p) - H + RR; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - RR; }
vec3 nr(vec3 p) { vec2 e = vec2(0.004, 0.0); return normalize(vec3(sd(p + e.xyy) - sd(p - e.xyy), sd(p + e.yxy) - sd(p - e.yxy), sd(p + e.yyx) - sd(p - e.yyx))); }
vec3 back(vec3 p, vec3 d, float lod) {
  vec3 P = (uM * vec4(p, 1.0)).xyz, D = normalize(mat3(uM) * d); vec3 Q = P + D * 6.5; vec4 c = uVP * vec4(Q, 1.0); vec2 u = c.xy / c.w * 0.5 + 0.5;
  vec3 w = waterIn(D, -P.y); float in_ = c.w > 0.0 ? 1.0 : 0.0; vec2 e = smoothstep(vec2(0.0), vec2(0.06), u) * smoothstep(vec2(1.0), vec2(0.94), u); return mix(w, textureLod(uGrab, clamp(u, 0.0, 1.0), lod).rgb, in_ * e.x * e.y);
}
vec3 env(vec3 d, float y) { vec3 c = waterIn(d, y) * 1.3; float s = smoothstep(0.55, 0.80, d.y) * smoothstep(0.55, 0.15, abs(d.x + 0.2)); c += uKeyCol * vec3(0.10, 0.22, 0.26) * s * exp(-y * 0.018) * 1.4; c += vec3(0.10, 0.20, 0.25) * smoothstep(0.90, 0.985, abs(d.x)) * 0.8; return c; }
#if KIND == 2
const float CS = 0.66;
vec2 cellOf(vec2 p, out vec2 f) { float ry = p.y / (CS * 0.866), r = floor(ry + 0.5); float ox = mod(r, 2.0) * 0.5; float cx = floor(p.x / CS - ox + 0.5); f = vec2(p.x - (cx + ox) * CS, p.y - r * CS * 0.866); return vec2(cx, r); }
float popped(vec2 c) { if (abs(c.x) > 7.0 || abs(c.y) > 7.0) return 1.0; return texelFetch(uCells, ivec2(c + 8.0), 0).r; }
bool inside(vec2 c) { float ox = mod(c.y, 2.0) * 0.5; return abs((c.x + ox) * CS) < H.x - 0.42 && abs(c.y * CS * 0.866) < H.y - 0.42; }
#endif
#if KIND == 3
const float KW = 0.62;
#endif
float uPxW = 0.02;
vec3 inner(vec2 p, inout float dark) {
  vec3 c = vec3(0.0);
#if KIND == 0
  vec2 u = p / vec2(2.45, 1.225) * 0.5 + 0.5; if (all(lessThan(abs(u - 0.5), vec2(0.5)))) {
    float m = uWM, a = texture(uWA, u).r, b = texture(uWB, u).r, f = a * pow(1.0 - m, 0.55) + b * pow(m, 0.55); float t = smoothstep(0.44, 0.56, f), hal = f * f; c += vec3(1.0, 0.80, 0.56) * t * 1.9 + EMBER * hal * 0.65; dark = max(dark, t * 0.7); }
  float r = length(p); for (int i = 0; i < 3; i++) { float R = 1.9 + float(i) * 0.26, w = abs(r - R - 0.02 * sin(atan(p.y, p.x) * 6.0 + uT * (0.6 + float(i) * 0.3))); float a = atan(p.y, p.x) + uT * (0.12 + 0.07 * float(i)) * (i == 1 ? -1.0 : 1.0); c += vec3(0.55, 0.80, 0.95) * smoothstep(0.012, 0.0, w) * (0.10 + 0.55 * pow(0.5 + 0.5 * sin(a * 2.0), 6.0)); }
#endif
#if KIND == 1
  float best = -9.0; float W = H.x - 0.42;
  if (abs(p.x) < W) { float x = p.x / W, en = exp(-x * x * 3.2), px = uPxW; int i0 = int(clamp(ceil((p.y - 1.56 * en - 0.05 + 2.75) / 4.7 * 29.0), 0.0, 30.0)); for (int i = i0; i < min(i0 + 13, 30); i++) { float k = float(i) / 29.0, y0 = -2.75 + k * 4.7; float h = textureLod(uHist, vec2(x * 0.5 + 0.5, (float(i) + 0.5) / 32.0), 0.0).r; float y = y0 + h * en * 1.55; 
      if (p.y < y) { float d = y - p.y; c = mix(vec3(1.0, 0.62, 0.28), vec3(0.50, 0.80, 1.0), k) * (smoothstep(px, 0.0, d) * (0.55 + 2.6 * h * en) + 0.05 * exp(-d * 6.0) * h) * smoothstep(1.0, 0.86, abs(x)); dark = 0.55 * smoothstep(1.0, 0.8, abs(x)); break; }
      float up = p.y - y; if (up < px * 1.0) { c = mix(vec3(1.0, 0.62, 0.28), vec3(0.50, 0.80, 1.0), k) * (1.0 - up / px) * (0.55 + 2.6 * h * en) * smoothstep(1.0, 0.86, abs(x)); break; } } }
#endif
#if KIND == 2
  vec2 f, id = cellOf(p, f); if (inside(id)) { float q = popped(id); float r = length(f) / (CS * 0.43); float fl = smoothstep(0.85, 1.0, q); c += EMBER * 2.6 * fl * exp(-r * r * 2.0); c += vec3(0.35, 0.62, 0.72) * 0.05 * (1.0 - q) * smoothstep(1.0, 0.2, r); }
#endif
#if KIND == 3
  float n = floor(p.x / KW + 4.0), fx = fract(p.x / KW + 4.0) - 0.5; if (n >= 0.0 && n < 8.0 && p.y > -H.y + 0.35 && p.y < H.y - 0.35) { float v = texelFetch(uCells, ivec2(int(n), 0), 0).g; float y = (p.y + H.y) / (2.0 * H.y);
    float rise = 1.0 - v, beam = exp(-abs(y - rise * 1.1 - 0.05) * 9.0); c += mix(EMBER * 2.0, vec3(1.0, 0.7, 0.38) * 2.0, y) * v * v * (exp(-y * 2.2) * 1.3 + beam * 1.5) * smoothstep(0.5, 0.30, abs(fx)); }
#endif
  return c;
}
void main() {
  vec3 ro = (uMi * vec4(uCam, 1.0)).xyz, rd = normalize(vL - ro); float t = max(length(vL - ro) - 0.35, 0.0); bool hit = false;
  for (int i = 0; i < 40; i++) { float d = sd(ro + rd * t); if (d < 0.0012) { hit = true; break; } t += d; if (t > 200.0) break; }
  vec3 p = ro + rd * t; if (!hit) discard; float Z = dot((uM * vec4(p, 1.0)).xyz - uCam, vec3(uFwd)); 
  if (texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r < Z) discard;
  uPxW = 0.011 + t * 1.3 / (uRes.y * 1.45); vec3 n = nr(p); vec3 N = n; float gloss = 1.0, lod = 0.6; float cut = 0.0;
  if (abs(n.z) > 0.96) {
#if KIND == 2
    vec2 f, id = cellOf(p.xy, f); if (inside(id)) { float q = popped(id), r = length(f) / (CS * 0.43); if (r < 1.0) { float sgn = sign(n.z); float k = mix(1.25, 0.10, q); vec2 w = q > 0.1 ? 0.30 * q * vec2(vn(f * 11.0 + id * 7.0) - 0.5, vn(f * 11.0 + id * 3.0 + 9.0) - 0.5) : vec2(0.0); N = normalize(vec3(f / (CS * 0.43) * k * smoothstep(0.0, 1.0, r) + w, sgn)); } else { float e = smoothstep(1.16, 1.0, r); N = normalize(vec3(-f / (CS * 0.43) * e * 0.5, n.z)); } }
#endif
#if KIND == 3
    float n0 = floor(p.x / KW + 4.0), fx = fract(p.x / KW + 4.0) - 0.5; if (n0 >= 0.0 && n0 < 8.0 && abs(p.y) < H.y - 0.28) { float e = smoothstep(0.38, 0.49, abs(fx)); float v = texelFetch(uCells, ivec2(int(n0), 0), 0).g; N = normalize(vec3(sign(fx) * e * 0.95, -0.06 * v, n.z)); cut = smoothstep(0.476, 0.492, abs(fx));
      bool bk = n0 != 2.0 && n0 != 6.0 && n0 != 7.0; float bx = p.x / KW + 4.0 - (floor(p.x / KW + 4.5)); float nb = floor(p.x / KW + 4.5); bk = nb == 1.0 || nb == 2.0 || nb == 4.0 || nb == 5.0 || nb == 6.0; if (bk && p.y > -0.55 && abs(bx) < 0.27) { float ee = max(smoothstep(0.19, 0.27, abs(bx)), smoothstep(-0.42, -0.55, p.y)); N = normalize(vec3(sign(bx) * smoothstep(0.17, 0.27, abs(bx)) * 1.1, -smoothstep(-0.40, -0.55, p.y), n.z)); lod = 3.6; cut = 0.55; } }
#endif
#if KIND == 0
    lod = 1.4;
#endif
  }
  float nv = max(dot(N, -rd), 0.02), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0); float y = -(uM * vec4(p, 1.0)).y; mat3 W = mat3(uM); vec3 rf = reflect(rd, N);
  vec3 wR = normalize(W * rf), wN = normalize(W * N), wV = normalize(W * rd); vec3 refl = env(wR, y);
  vec3 c = vec3(0.0), em = vec3(0.0); float dk = 0.0;
  for (int k = 0; k < 3; k++) {
    float ior = 1.40 + float(k) * 0.055; vec3 d = refract(rd, N, 1.0 / ior); vec3 q = p + d * 0.02; float tt = 0.0;
    if (k == 1 && d.z != 0.0) { float tz = -p.z / d.z; if (tz > 0.0) { vec2 hp = (p + d * tz).xy; em = inner(hp, dk); } }
    for (int i = 0; i < 26; i++) { float s = -sd(q); if (s < 0.002) break; q += d * s; tt += s; }
    vec3 n2 = nr(q); vec3 e = refract(d, -n2, ior); vec3 b;
    if (dot(e, e) < 0.1) { vec3 r = reflect(d, -n2); for (int i = 0; i < 18; i++) { q += r * 0.01; float s = -sd(q); if (s < 0.002) break; q += r * s; tt += s; } vec3 n3 = nr(q), e2 = refract(r, -n3, ior); b = dot(e2, e2) < 0.1 ? env(normalize(W * r), y) * 0.7 : back(q, e2, lod + 1.0); }
    else b = back(q, e, lod);
    c[k] = (b * exp(-vec3(0.10, 0.030, 0.045) * tt))[k];
  }
  c *= 1.0 - 0.75 * dk; c *= 1.0 - cut * 0.55; c = mix(c, refl, F); c += em;
  vec3 wp = (uM * vec4(p, 1.0)).xyz, lc = uCin - wp; float d2 = dot(lc, lc); vec3 ln = lc / sqrt(d2);
  c += EMBER * uCinI * (1.6 * pow(max(dot(wR, ln), 0.0), 160.0) + 0.10 * pow(max(dot(wR, ln), 0.0), 12.0) + 0.05 * sat(dot(wN, ln)) * (1.0 - abs(n.z))) / (d2 * 0.25 + 1.5);
  float ed = 1.0 - smoothstep(0.55, 0.999, abs(n.z)); c += vec3(0.16, 0.34, 0.40) * ed * (0.10 + 0.55 * sat(wN.y * 0.5 + 0.35)) * exp(-y * 0.012);
  float hv = exp(-dot(p.xy - uPtr.xy, p.xy - uPtr.xy) * 1.8) * uPtr.z; c += vec3(1.0, 0.75, 0.5) * 0.030 * hv * uOn;
  o = vec4(medium(c, wp), 1.0);
}`.replace('uniform vec3 uPtr;', 'uniform vec3 uPtr, uFwd;') });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; out.push(o);
  }
  return out;
}

export function buildJellies(U, n) {
  const pos = [], idx = [], S = 30, R = 14; const push = (a, b, c, d) => (pos.push(a, b, c, d), pos.length / 4 - 1);
  for (let i = 0; i <= R; i++) for (let j = 0; j <= S; j++) push(j / S, i / R, 0, 0);
  for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j; idx.push(a, a + 1, a + S + 1, a + 1, a + S + 2, a + S + 1); }
  const strip = (k, u, w, kind) => { const M = 26, o = pos.length / 4; for (let i = 0; i <= M; i++) { push(u, i / M, -w, kind); push(u, i / M, w, kind); } for (let i = 0; i < M; i++) { const a = o + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } };
  for (let k = 0; k < 18; k++) strip(k, k / 18, 1, 1); for (let k = 0; k < 5; k++) strip(k, k / 5, 1, 2);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('aP', new THREE.BufferAttribute(new Float32Array(pos), 4)); g.setIndex(idx); g.instanceCount = n;
  const A = new Float32Array(n * 4), B = new Float32Array(n * 2); let q = 17; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const a = i * 2.399 + rnd(), r = 8.5 + 15 * Math.sqrt(rnd()); A.set([Math.cos(a) * r, -7 - 56 * ((i + rnd() * 0.8) / n), 20 + Math.sin(a) * r - 4, 0.55 + 1.15 * rnd() * rnd()], i * 4); B.set([rnd() * 10, rnd()], i * 2); }
  g.setAttribute('aI', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('aJ', new THREE.InstancedBufferAttribute(B, 2));
  const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, side: THREE.DoubleSide, ...BLEND,
    vertexShader: /* glsl */`${HEAD}
uniform mat4 projectionMatrix, viewMatrix; in vec4 aP, aI; in vec2 aJ; out vec3 vP, vN; out vec4 vK; out float vZ;
float beat(float x) { x = fract(x); return smoothstep(0.0, 0.28, x) * smoothstep(1.0, 0.34, x); }
vec3 bell(float u, float v, float ph) { float a = u * 6.28318; float pu = beat(ph - v * 0.16); float r = sin(min(v, 0.80) / 0.80 * 1.60) * (1.0 + 0.16 * (1.0 - pu) * v) * mix(1.0, 0.82, pu * v); r *= 1.0 - 0.10 * smoothstep(0.8, 1.0, v); float sc = 1.0 + 0.035 * sin(a * 16.0) * smoothstep(0.65, 1.0, v); float y = cos(v * 1.75) * 0.72 * mix(0.92, 1.12, pu) - 0.12 * smoothstep(0.8, 1.0, v); return vec3(cos(a) * r * sc, y, sin(a) * r * sc); }
void main() {
  float ph = uT * (0.24 + 0.10 * aJ.y) + aJ.x, lift = beat(ph) * 0.35; vec3 p, n = vec3(0, 1, 0);
  if (aP.w < 0.5) { p = bell(aP.x, aP.y, ph); vec3 a = bell(aP.x + 0.01, max(aP.y, 0.03), ph) - bell(aP.x - 0.01, max(aP.y, 0.03), ph), b = bell(aP.x, aP.y + 0.02, ph) - bell(aP.x, max(aP.y - 0.02, 0.0), ph); n = normalize(cross(b, a) + 1e-6); }
  else { float v = aP.y, k = aP.w; float a = aP.x * 6.28318 + 0.2; vec3 r = k < 1.5 ? bell(aP.x, 0.97, ph) : vec3(cos(a) * 0.20, 0.10, sin(a) * 0.20); float len = k < 1.5 ? 2.6 + 1.9 * fract(aP.x * 7.3) : 2.1; float dl = ph * 6.28 - v * 4.5; p = r; p.y -= v * len * mix(1.0, 0.86, beat(ph - v * 0.4));
    vec2 sw = vec2(sin(dl + aP.x * 9.0), cos(dl * 0.8 + aP.x * 5.0)) * v * (k < 1.5 ? 0.26 : 0.15); p.xz += sw - r.xz * v * (k < 1.5 ? 0.35 : -0.2); vec3 t = vec3(-sin(a), 0.0, cos(a)); float w = k < 1.5 ? 0.013 * (1.0 - v * 0.7) : 0.12 * (1.0 - v) * (1.0 + 0.6 * sin(v * 38.0 + aP.x * 20.0 - uT * 1.4)); p += t * w * aP.z; if (k > 1.5) p.xz += normalize(r.xz) * 0.05 * sin(v * 45.0) * aP.z; n = normalize(vec3(r.x, 0.0, r.z)); }
  float tl = 0.35 * sin(aJ.x * 3.0 + uT * 0.11); float c = cos(tl), s = sin(tl); p.xy = mat2(c, s, -s, c) * p.xy; n.xy = mat2(c, s, -s, c) * n.xy;
  vec3 w = aI.xyz + p * aI.w; w.y += lift + 0.7 * sin(uT * 0.17 + aJ.x); w.x += 0.8 * sin(uT * 0.09 + aJ.x * 2.0);
  vP = w; vN = n; vK = vec4(aP.x, aP.y, aP.w, aJ.y); vec4 q = viewMatrix * vec4(w, 1.0); vZ = -q.z; gl_Position = projectionMatrix * q;
}`,
    fragmentShader: /* glsl */`${HEAD}${WATER}
in vec3 vP, vN; in vec4 vK; in float vZ; uniform sampler2D uDepL; layout(location = 0) out vec4 o;
void main() {
  if (texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r < vZ) discard; vec3 V = normalize(uCam - vP), N = normalize(vN); float nv = abs(dot(N, V)), fr = pow(1.0 - nv, 2.4); float a = vK.x * 6.28318, v = vK.y; vec3 tint = mix(vec3(0.10, 0.44, 0.62), vec3(0.34, 0.30, 0.66), vK.w); vec3 c; float al;
  float lit = exp(vP.y * 0.040); vec3 lc = uCin - vP; vec3 em = EMBER * uCinI * 0.55 / (dot(lc, lc) + 2.5);
  if (vK.z < 0.5) { float st = pow(0.5 + 0.5 * cos(a * 16.0), 10.0) * smoothstep(0.15, 0.6, v); float org = smoothstep(0.10, 0.0, abs(length(vec2(cos(a * 2.0) * 0.5 + 0.5, 1.0)) * v - 0.42)); c = tint * (0.07 + 1.05 * fr + 0.30 * st + 0.38 * org * smoothstep(0.6, 0.3, v)) + vec3(0.5, 0.8, 0.9) * 0.55 * smoothstep(0.955, 1.0, v); al = 0.10 + 0.40 * fr; }
  else if (vK.z < 1.5) { c = tint * 0.85 * (1.0 - v) * (0.7 + 0.5 * sin(v * 60.0)); al = 0.25 * (1.0 - v); } else { c = mix(tint, vec3(0.75, 0.80, 0.95), 0.4) * 0.30 * (1.0 - v) * (0.4 + fr); al = 0.18 * (1.0 - v); }
  c = c * (0.30 + 0.9 * lit) + em * (al + 0.15); float t = length(vP - uCam); vec3 T = exp(-ABSORB * t * 1.25); float nf = smoothstep(1.2, 4.0, vZ); o = vec4(c * T, al * 0.8) * nf;
}` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
}

export function buildSnow(U, n) {
  const g = new THREE.BufferGeometry(); g.setDrawRange(0, n);
  const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, ...BLEND, blendDst: THREE.OneFactor,
    vertexShader: /* glsl */`${HEAD}${WATER}${PATH}
uniform mat4 projectionMatrix, viewMatrix; out vec3 vC; out float vZ, vB;
void main() {
  uint n = uint(gl_VertexID) * 5u; vec3 r = vec3(hu(n), hu(n + 1u), hu(n + 2u)); float k = hu(n + 3u), k2 = hu(n + 4u); const float B = 34.0;
  vec3 p = r * B + vec3(sin(uT * 0.13 + k * 40.0), -uT * (0.05 + 0.10 * k), cos(uT * 0.11 + k2 * 40.0)) * vec3(0.9, 1.0, 0.9); p = uCam + mod(p - uCam + B * 0.5, B) - B * 0.5;
  float g = 0.0; for (int i = 0; i < 9; i++) { vec3 q = texelFetch(uTrail, ivec2(i * 15, 0), 0).xyz - p; g += exp(-dot(q, q) * 0.30); }
  vec4 c = viewMatrix * vec4(p, 1.0); vZ = -c.z; float sz = 0.006 + 0.018 * k * k * k, s = uRes.y * projectionMatrix[1][1] * sz / max(vZ, 0.1); float coc = 0.004 * uRes.y * smoothstep(7.0, 0.8, vZ) * (0.4 + k2); float mn = uRes.y / 1080.0; float z = max(s + coc, mn); vB = smoothstep(2.0, 8.0, coc);
  float a = s * s / (z * z) * exp(-vZ * 0.05) * smoothstep(17.0, 13.0, length(p - uCam)) * smoothstep(0.0, -0.6, p.y) * smoothstep(0.4, 1.2, vZ);
  vec3 lc = uCin - p; vec3 li = uKeyCol * vec3(0.10, 0.26, 0.32) * (0.15 + caustic(p)) * exp(p.y * 0.05) + vec3(0.004, 0.012, 0.016) + EMBER * uCinI * 0.8 / (dot(lc, lc) + 1.0) + vec3(0.10, 0.85, 1.05) * g * (0.25 + 2.6 * step(0.6, k2));
  vC = li * a * 2.4; gl_PointSize = clamp(z * 2.0, 1.0, 70.0); gl_Position = a > 0.002 && c.z < -0.2 ? projectionMatrix * c : vec4(2.0, 2.0, 2.0, 1.0);
}`,
    fragmentShader: `precision highp float; in vec3 vC; in float vZ, vB; uniform sampler2D uDepL; layout(location = 0) out vec4 o; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; if (texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r < vZ) discard; o = vec4(vC * mix(exp(-r * 3.0) * 1.6, 0.6 + 0.5 * smoothstep(0.5, 0.95, r), vB) * smoothstep(1.0, 0.82, r), 0.0); }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; return o;
}

export function buildCinder(U) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
  const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, ...BLEND, blendDst: THREE.OneFactor, side: THREE.DoubleSide,
    vertexShader: `uniform mat4 projectionMatrix, viewMatrix; uniform vec3 uCin; uniform float uMirror, uCinR; in vec3 position; out vec2 vQ; out float vZ; void main() { vQ = position.xy; vec3 c = uCin; if (uMirror > 0.5) c.y = -c.y; vec4 q = viewMatrix * vec4(c, 1.0); vZ = -q.z; q.xy += position.xy * uCinR * 9.0; gl_Position = projectionMatrix * q; }`,
    fragmentShader: `${HEAD} in vec2 vQ; in float vZ; uniform sampler2D uDepL; uniform float uMirror, uCinR; layout(location = 0) out vec4 o;
void main() { float r = length(vQ) * 9.0; if (r > 9.0) discard; float s = 1.0; if (uMirror < 0.5) s = clamp((texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r - vZ + 1.6 * uCinR) / (1.6 * uCinR), 0.0, 1.0);
  float a = atan(vQ.y, vQ.x); float f = fbm(vec2(a * 1.6 + 7.0, r * 0.8 - uT * 1.6)) ; float core = smoothstep(1.08, 0.80, r) * (0.75 + 0.5 * fbm(vQ * 26.0 + vec2(0.0, -uT * 0.6))); float cor = exp(-max(r - 0.85, 0.0) * mix(3.2, 1.1, f)) * step(0.7, r);
  vec3 c = vec3(1.0, 0.70, 0.36) * core * 5.0 + EMBER * cor * 1.7 + EMBER * 0.10 * exp(-r * 0.62) * smoothstep(9.0, 5.0, r); o = vec4(c * s * min(uCinI, 3.0) * 0.55, 0.0); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
}
