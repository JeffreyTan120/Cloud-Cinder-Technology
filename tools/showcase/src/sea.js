// The sea: its surface seen from above and below, ripples, splashes, the sky behind it.
import * as THREE from 'three';
import { HEAD, SKY, WATER, FSQ } from './glsl.js';

export function buildSea(U) {
  const R = 150, A = 220, pos = new Float32Array((R + 1) * A * 3), idx = [];
  for (let i = 0; i <= R; i++) {
    const r = 0.05 + Math.pow(i / R, 3.1) * 1500;
    for (let j = 0; j < A; j++) { const a = (j + (i & 1) * 0.5) / A * Math.PI * 2, o = (i * A + j) * 3; pos[o] = Math.cos(a) * r; pos[o + 1] = 0; pos[o + 2] = Math.sin(a) * r; }
  }
  for (let i = 0; i < R; i++) for (let j = 0; j < A; j++) { const a = i * A + j, b = i * A + (j + 1) % A, c = a + A, d = b + A; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: U,
    vertexShader: /* glsl */`${HEAD}${WATER}
uniform mat4 projectionMatrix, viewMatrix; in vec3 position; out vec3 vP; out vec2 vX;
void main() {
  vec3 p = position; p.xz += uCam.xz; float d = length(position.xz); vX = p.xz;
  float k = smoothstep(260.0, 30.0, d); p.y = waveH(p.xz, 7).z * k; vec2 u = ripUV(p.xz); p.y += textureLod(uRip, u, 0.0).r * ripW(u) * smoothstep(80.0, 40.0, d);
  vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,
    fragmentShader: /* glsl */`${HEAD}${SKY}${WATER}
in vec3 vP; in vec2 vX; uniform sampler2D uReflD, uReflC; layout(location = 0) out vec4 o;
void main() {
  vec3 V = normalize(vP - uCam); float dist = length(vP - uCam);
  int n = dist < 40.0 ? 22 : dist < 160.0 ? 17 : 11; vec3 w = waveH(vX, n);
  vec2 ru = ripUV(vX); float rw = ripW(ru); vec2 e = vec2(1.0 / 512.0, 0.0);
  float h0 = texture(uRip, ru).r; vec2 rg = vec2(texture(uRip, ru + e).r - texture(uRip, ru - e).r, texture(uRip, ru + e.yx).r - texture(uRip, ru - e.yx).r) * 512.0 / (2.0 * RIPC.z) * rw;
  float calmP = smoothstep(0.30, 0.72, fbm(vX * vec2(0.022, 0.045) + vec2(uT * 0.02, 0.0))); vec2 gr = w.xy * mix(1.0, 0.45, smoothstep(30.0, 400.0, dist)) * mix(0.45, 1.5, calmP) + rg;
  if (uUnder > 0.5) {
    vec3 N = normalize(vec3(gr.x * 1.6, -1.0, gr.y * 1.6)); vec3 rf = refract(V, N, 1.33); float f = 1.0; vec3 c;
    vec3 R = reflect(V, N); vec3 deep = waterIn(R, -uCam.y * 0.6);
    if (dot(rf, rf) > 0.1) { float cs = abs(dot(rf, N)); f = 0.02 + 0.98 * pow(1.0 - cs, 5.0); vec3 s = sky(normalize(rf), 0.0) * mix(7.0, 1.25, uDawn); c = mix(s, deep, f); } else c = deep;
    c += uKeyCol * vec3(0.4, 0.75, 0.85) * 0.05 * smoothstep(0.02, 0.35, length(gr)) * (0.3 + pow(max(dot(V, normalize(uKeyDir + vec3(0, .6, 0))), 0.0), 3.0));
    vec3 lc = uCin - vP; c += EMBER * uCinI * 0.22 / (dot(lc, lc) + 2.0) * (0.4 + 6.0 * pow(sat(dot(N, normalize(normalize(lc) - V))), 24.0));
    o = vec4(medium(c, vP), 1.0); return;
  }
  vec3 N = normalize(vec3(-gr.x, 1.0, -gr.y)); float nv = max(dot(N, -V), 0.012); float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  vec3 R = reflect(V, N); R.y = abs(R.y) + 0.002; vec3 s = vec3(0.0);
  float rough = smoothstep(20.0, 500.0, dist);
  for (int i = 0; i < 3; i++) { vec3 r = R; r.y += (float(i) - 0.6) * 0.055 * rough; r.y = abs(r.y); s += sky(normalize(r), -1.0); } s /= 3.0;
  vec2 uv = gl_FragCoord.xy / uRes; vec2 off = vec2(-gr.x * 0.55, -abs(gr.y) * 1.0 - gr.y * 0.6) * (0.35 + 14.0 / (dist + 26.0)) * 0.5;
  float jt = ign(gl_FragCoord.xy); vec4 dr = vec4(0.0), cl = vec4(0.0); float sp = 0.004 + 0.020 * smoothstep(8.0, 220.0, dist);
  for (int i = 0; i < 6; i++) { float k = (float(i) + jt) / 6.0 - 0.5; vec2 q = uv + off + vec2(k * sp * 0.22, k * sp * 2.0 - sp * 0.4); q = clamp(q, 0.001, 0.999); dr += texture(uReflD, q); cl += texture(uReflC, q); }
  dr /= 6.0; cl /= 6.0; s = s * (1.0 - dr.a) + dr.rgb; s = s * cl.a + cl.rgb;
  vec3 deep = mix(vec3(0.0018, 0.0062, 0.0090), vec3(0.020, 0.040, 0.052), uDawn);
  vec3 lc = uCin - vP; float d2 = dot(lc, lc); vec3 ln = lc / sqrt(d2); vec3 R2 = reflect(V, N);
  deep += EMBER * vec3(1.0, 1.1, 1.0) * uCinI * 0.050 / (d2 + 6.0) * max(ln.y, 0.0);
  deep += uKeyCol * vec3(0.05, 0.16, 0.17) * sat(w.z * 1.6 + 0.12 + h0 * rw) * mix(0.10, 0.30, uDawn);
  vec3 c = mix(deep, s, F);
  c += EMBER * uCinI * (0.55 * pow(max(dot(R2, ln), 0.0), 420.0) + 0.030 * pow(max(dot(R2, ln), 0.0), 26.0)) / (d2 * 0.16 + 3.0) * (0.2 + F) * 6.0;
  float sdt = max(dot(R2, uKeyDir), 0.0); float gl = pow(sdt, mix(1400.0, 420.0, rough)) + 0.045 * pow(sdt, 60.0); c += min(uKeyCol * gl * mix(1.5, 3.4, uDawn) * (0.25 + F), vec3(14.0));
  c += vec3(0.6, 0.75, 1.0) * uFlash * 0.010 * F * 2.0;
  o = vec4(medium(c, vP), 1.0);
}` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
}

export function buildSky(U) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const m = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3, uniforms: U, depthWrite: false, depthTest: true, depthFunc: THREE.LessEqualDepth,
    vertexShader: `uniform mat4 uInvVP; in vec3 position; out vec3 vD; void main() { vec4 a = uInvVP * vec4(position.xy, 1.0, 1.0), b = uInvVP * vec4(position.xy, -1.0, 1.0); vD = a.xyz / a.w - b.xyz / b.w; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: `${HEAD}${SKY}${WATER} in vec3 vD; layout(location = 0) out vec4 o; void main() { vec3 d = normalize(vD); o = vec4(uUnder > 0.5 ? waterIn(d, -uCam.y - d.y * 11.0) : sky(d, 1.0), 1.0); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
}

export const rippleMat = U => new THREE.RawShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: FSQ, uniforms: U, depthTest: false, depthWrite: false,
  fragmentShader: `precision highp float; in vec2 vUv; uniform sampler2D uPrev; uniform vec4 uHit[24]; uniform int uHits; layout(location = 0) out vec4 o;
void main() {
  vec2 e = vec2(1.0 / 512.0, 0.0); vec4 c = texture(uPrev, vUv);
  float s = texture(uPrev, vUv + e).r + texture(uPrev, vUv - e).r + texture(uPrev, vUv + e.yx).r + texture(uPrev, vUv - e.yx).r;
  float v = c.g + (s * 0.25 - c.r) * 0.62; v *= 0.9915; float h = (c.r + v) * 0.9985;
  for (int i = 0; i < uHits; i++) { float d = length(vUv - uHit[i].xy) / uHit[i].z; h += uHit[i].w * exp(-d * d) * (1.0 - d * d); }
  o = vec4(clamp(h, -1.2, 1.2), clamp(v, -1.0, 1.0), 0.0, 1.0);
}` });

// Drops thrown up where the dragon crosses the surface, bubbles below it.
export function buildSplash(U) {
  const EV = 48, K = 150, n = EV * K, g = new THREE.BufferGeometry();
  const id = new Float32Array(n * 2); for (let i = 0; i < n; i++) { id[i * 2] = Math.floor(i / K); id[i * 2 + 1] = i; }
  g.setAttribute('aId', new THREE.BufferAttribute(id, 2)); g.setDrawRange(0, n);
  const m = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3, uniforms: U, transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: /* glsl */`${HEAD}
uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uEv[${EV}], uEvV[${EV}]; in vec2 aId; out vec4 vC; out float vZ;
void main() {
  vec4 e = uEv[int(aId.x)], ev = uEvV[int(aId.x)]; uint s = uint(aId.y) * 7u; float r1 = hu(s), r2 = hu(s + 1u), r3 = hu(s + 2u), r4 = hu(s + 3u);
  float t = uT - e.w - r4 * 0.10, life = 0.6 + r3 * 1.3; float a = r1 * 6.283; vec3 p; float al;
  if (uUnder > 0.5) {
    life = 1.2 + r3 * 2.4; vec3 v = vec3(cos(a) * r2 * 1.4, -1.0 - 5.5 * r3, sin(a) * r2 * 1.4) + ev.xyz * 0.30;
    p = e.xyz + v * (1.0 - exp(-t * 2.2)) / 2.2 + vec3(0.18 * sin(t * 5.0 + r1 * 20.0), t * (0.5 + r2), 0.18 * cos(t * 4.3 + r2 * 20.0)); al = 0.55;
  } else {
    float cone = 0.7 + 2.6 * r2 * r2; vec3 v = vec3(cos(a) * cone, 2.4 + 7.0 * r3 * (1.0 - r2 * 0.5), sin(a) * cone) * (0.35 + 0.65 * ev.w) + ev.xyz * vec3(0.24, 0.10, 0.24);
    p = e.xyz + v * t - vec3(0, 4.9 * t * t, 0); al = p.y < 0.0 ? 0.0 : 0.75;
  }
  float f = t / life; al *= t > 0.0 && f < 1.0 ? smoothstep(0.0, 0.05, f) * (1.0 - f) : 0.0;
  vec4 c = viewMatrix * vec4(p, 1.0); gl_Position = al > 0.0 && c.z < -0.3 ? projectionMatrix * c : vec4(2.0, 2.0, 2.0, 1.0); vZ = -c.z;
  float px = uRes.y * projectionMatrix[1][1] * 0.5 * (uUnder > 0.5 ? 0.030 + 0.05 * r4 * r4 : 0.020 + 0.035 * r4 * r4) / max(vZ, 0.1); gl_PointSize = clamp(px * 2.0, 1.5, 60.0); al *= min(1.0, px * px * 2.0);
  vec3 lc = uCin - p; vec3 li = uUnder > 0.5 ? uKeyCol * vec3(0.10, 0.25, 0.30) * exp(p.y * 0.07) : uKeyCol * 0.20 + mix(vec3(0.02), vec3(0.16, 0.13, 0.14), uDawn);
  vC = vec4((li + EMBER * uCinI * 0.7 / (dot(lc, lc) + 1.0)) * al, 1.0);
}`,
    fragmentShader: `precision highp float; in vec4 vC; in float vZ; uniform sampler2D uDepL; uniform vec2 uRes; uniform float uUnder; layout(location = 0) out vec4 o;
void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; float d = texture(uDepL, gl_FragCoord.xy / uRes).r; if (d < vZ) discard;
  float k = uUnder > 0.5 ? 0.25 + 1.5 * smoothstep(0.5, 1.0, r) * smoothstep(1.0, 0.86, r) + 2.0 * smoothstep(0.16, 0.0, length(q - vec2(-0.35, -0.35))) : exp(-r * 2.6) * 1.8; o = vec4(vC.rgb * k, 0.0); }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; return { obj: o, EV };
}
