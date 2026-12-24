// Up to a million grains, each simulated on the graphics card: they are the dragon's skin, its sparks and its words.
import * as THREE from 'three';
import { HEAD, WATER, PATH, FSQ } from './glsl.js';

const SURF = /* glsl */`
uniform sampler2D uSA, uSB;
void surf(ivec2 id, out vec3 P, out vec3 N, out vec3 T, out float hair) {
  vec4 a = texelFetch(uSA, id, 0), b = texelFetch(uSB, id, 0); vec3 n = b.xyz * 2.0 - 1.004; float m = b.w * 255.0; hair = step(127.5, m); float leg = mod(m, 128.0) / 102.0;
  vec3 off = a.yzw; if (leg > 0.02) off = legSwing(off, leg, (off.x > 0.0 ? 0.0 : 1.0) + (a.x > 4.5 ? 2.0 : 0.0));
  if (hair > 0.5) { float r = length(off.xy), fl = smoothstep(0.16, 0.9, r) * (1.0 - leg), ph = uT * 3.1 - a.x * 2.2 + off.x * 3.0; off += vec3(sin(ph), 0.6 * cos(ph * 0.8 + 1.3), 0.4 * sin(ph * 0.6)) * fl * 0.16; }
  vec3 U; P = body(a.x, off, T, U); vec3 R = cross(T, U); N = normalize(R * n.x + U * n.y - T * n.z);
}`;

export class Embers {
  constructor(r, U, size, half) {
    this.size = size; this.U = U; const ty = half ? THREE.HalfFloatType : THREE.FloatType;
    const rt = () => new THREE.WebGLRenderTarget(size, size, { count: 2, type: ty, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false });
    this.a = rt(); this.b = rt(); this.first = true;
    Object.assign(U, { uP0: { value: null }, uV0: { value: null }, uDt: { value: 0 }, uInit: { value: 1 }, uShed: { value: 0.3 }, uSpeed: { value: 4 }, uWord: { value: 0 }, uWordT: { value: null }, uWordM: { value: new THREE.Matrix4() }, uWordN: { value: 1 },
      uRayO: { value: new THREE.Vector3() }, uRayD: { value: new THREE.Vector3(0, 0, -1) }, uPush: { value: 0 }, uStir: { value: new THREE.Vector3() }, uGrain: { value: 1 }, uSlab: { value: new THREE.Matrix4() }, uSlabH: { value: new THREE.Vector3() }, uSide: { value: 0 }, uLoose: { value: 1 }, uBoost: { value: 0 } });
    this.sim = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: FSQ, uniforms: U, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */`${HEAD}${PATH}${SURF}
uniform sampler2D uP0, uV0, uWordT; uniform float uDt, uInit, uShed, uSpeed, uWord, uPush, uWordN, uLoose, uBoost; uniform mat4 uWordM; uniform vec3 uRayO, uRayD, uStir;
layout(location = 0) out vec4 oP; layout(location = 1) out vec4 oV;
vec3 flow(vec3 p, float t) {
  vec3 q = p * 0.42 + vec3(0.0, -t * 0.22, t * 0.1); vec3 v = vec3(sin(q.z + t * 0.3) + cos(q.y), sin(q.x) + cos(q.z - t * 0.2), sin(q.y + 1.3) + cos(q.x));
  q = q.yzx * 2.3 + v * 0.7 + 4.1; v += 0.6 * vec3(sin(q.z) + cos(q.y), sin(q.x) + cos(q.z), sin(q.y) + cos(q.x));
  q = q.zxy * 2.1 + v * 0.5 - 2.7; v += 0.35 * vec3(sin(q.z) + cos(q.y), sin(q.x) + cos(q.z), sin(q.y) + cos(q.x)); return v;
}
void main() {
  ivec2 id = ivec2(gl_FragCoord.xy); uint n = uint(id.x + id.y * 2048) * 9u; float r1 = hu(n), r2 = hu(n + 1u), r3 = hu(n + 2u), r4 = hu(n + 3u);
  vec4 P = texelFetch(uP0, id, 0), W = texelFetch(uV0, id, 0); vec3 v = W.xyz, S, N, T; float hair; surf(id, S, N, T, hair); vec3 bv = -T * uSpeed;
  if (uInit > 0.5) { oP = vec4(S, r2); oV = vec4(bv, 0.0); return; }
  float dt = uDt, age = P.w; vec3 p = P.xyz; bool wet = p.y < 0.0; float hold = W.w;
  bool shed = r1 < uShed; float wk = smoothstep(r3 * 0.55, r3 * 0.55 + 0.45, uWord);
  if (wk > 0.0) {
    int k = int(r4 * uWordN); vec4 t = texelFetch(uWordT, ivec2(k % 256, k / 256), 0); vec3 g = (uWordM * vec4(t.xy, (r2 - 0.5) * 0.045, 1.0)).xyz;
    float tm = uT * 0.8 + r1 * 30.0; g += vec3(sin(tm), cos(tm * 1.1), sin(tm * 0.7)) * 0.03 * uWordM[0][0] * 0.12; vec3 d = g - p; float l = length(d);
    vec3 want = d * 2.6; float mx = 9.0 + 22.0 * r2; if (length(want) > mx) want *= mx / length(want);
    want += flow(p * 0.7, uT) * 1.6 * smoothstep(0.4, 7.0, l); v += (want - v) * (1.0 - exp(-dt * 4.5)) * wk; age = 0.25 + 0.2 * r2; hold = 1.0;
  } else if (shed || hold > 0.5) {
    float lf = mix(1.2, 6.5, r2 * r2) * (wet ? 1.5 : 1.0); age += dt / lf;
    if (age >= 1.0) { p = S + N * 0.02; v = bv * mix(0.15, 0.75, r3) + N * (0.3 + 1.6 * r4 * r4) + (vec3(r2, r3, r4) - 0.5) * 0.8; age = 0.0; hold = 0.0; }
    vec3 f = flow(p, uT) * (wet ? 0.45 : 0.95) * (0.35 + r4); f.y += wet ? 0.55 * r3 : mix(-1.5, 0.75, r4) * (0.6 + age);
    v += (f - v) * (1.0 - exp(-dt * (wet ? 1.9 : 0.85 + r3)));
  } else {
    vec3 d = S + N * r4 * 0.03 - p; float k = mix(6.0, 26.0, r2) / uLoose; v += (bv + d * k - v) * (1.0 - exp(-dt * mix(9.0, 22.0, r3)));
    if (dot(d, d) > 60.0) { p = S; v = bv; } age = 0.3 * r3; hold = 0.0;
  }
  vec3 o = p - uRayO; float al = dot(o, uRayD); vec3 c = o - uRayD * al; float cd = length(c), rr = 0.35 + 0.030 * al; if (al > 0.0) { float k = exp(-cd * cd / (rr * rr)) * uPush; v += (c / (cd + 0.05) * 5.0 + uStir * 5.0 + cross(uRayD, c) * 4.0) * k * dt * 7.0; }
  v += N * uBoost * (shed ? 7.0 : 1.5) * dt * r3;
  p += v * dt; oP = vec4(p, age); oV = vec4(v, hold);
}` });
    const g = new THREE.BufferGeometry(); g.setDrawRange(0, size * size);
    const mk = side => new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: U, transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, defines: { SIDE: side, SZ: size },
      vertexShader: /* glsl */`${HEAD}${WATER}${PATH}${SURF}
uniform mat4 projectionMatrix, viewMatrix, uSlab; uniform vec3 uSlabH; uniform sampler2D uP0, uV0; uniform float uShed, uSpirit, uGrain, uMirror, uWord, uSide, uSolid; out vec3 vC; out float vZ; out float vB; out float vA;
void main() {
  ivec2 id = ivec2(gl_VertexID % SZ, gl_VertexID / SZ); uint n = uint(id.x + id.y * 2048) * 9u; float r1 = hu(n), r2 = hu(n + 1u), r3 = hu(n + 2u), r4 = hu(n + 3u);
  vec4 Q = texelFetch(uP0, id, 0), W = texelFetch(uV0, id, 0); vec3 p = Q.xyz; float age = Q.w; bool free = r1 < uShed || W.w > 0.5; vec3 v = p - uCam; float dist = length(v); v /= dist;
  bool cut = false;
  #if SIDE > 0
  if (uSide > 0.5) { vec3 a = (uSlab * vec4(uCam, 1.0)).xyz, b = (uSlab * vec4(p, 1.0)).xyz, d = b - a, i = 1.0 / d, m0 = min((-uSlabH - a) * i, (uSlabH - a) * i), m1 = max((-uSlabH - a) * i, (uSlabH - a) * i); float t0 = max(m0.x, max(m0.y, m0.z)), t1 = min(m1.x, min(m1.y, m1.z)); bool front = t1 > t0 && t0 > 0.98; cut = SIDE == 1 ? front : !front; } else cut = SIDE == 2;
  #endif
  float wet = smoothstep(0.25, -0.35, p.y); vec3 c; float px = r2 * r2; float a; vA = 0.0;
  if (W.w > 0.5) { a = 0.95 * (0.35 + 0.65 * r3) * smoothstep(0.0, 0.5, uWord + 0.1); c = mix(vec3(1.0, 0.30, 0.05) * 1.15, vec3(1.0, 0.72, 0.36) * 4.2, pow(fract(r4 * 977.0), 3.0)) * (0.70 + 0.45 * sin(uT * (2.0 + 5.0 * r2) + r1 * 60.0)); a *= step(r3 * r1 * 1.6, 0.62); vA = 0.22 * uDawn; if (age > 0.5) a *= 1.0 - age; }
  else if (free) {
    float h = 1.0 - age; vec3 hot = mix(vec3(0.75, 0.075, 0.010), vec3(1.0, 0.46, 0.13), h) * (0.5 + 3.6 * h * h * h); vec3 bio = mix(vec3(0.030, 0.22, 0.42), vec3(0.42, 0.95, 1.15), h * h) * (0.35 + 1.5 * h * h);
    c = mix(hot, bio, wet * step(0.10, r4)); a = smoothstep(0.0, mix(0.20, 0.05, wet), age) * h * (0.45 + 0.55 * sin(uT * (3.0 + 9.0 * r3) + r1 * 50.0) * 0.6 + 0.2);
  } else {
    vec3 S, N, T; float hair; surf(id, S, N, T, hair); float f = dot(N, -v), rim = pow(1.0 - abs(f), 2.2), face = smoothstep(-0.05, 0.35, f);
    vec3 lc = uCin - p; float cl = uCinI / (dot(lc, lc) * 1.5 + 0.8); vec3 cold = mix(vec3(0.030, 0.23, 0.44), vec3(0.45, 0.92, 1.12), rim) * (0.16 + 1.25 * rim);
    float pulse = 0.65 + 0.55 * pow(0.5 + 0.5 * sin(texelFetch(uSA, id, 0).x * 1.5 - uT * 2.1), 6.0) * 2.0;
    vec3 warm = mix(vec3(0.95, 0.27, 0.05), vec3(1.0, 0.62, 0.25), rim) * (0.18 + 1.1 * rim); c = mix(warm, cold * pulse, wet) + EMBER * cl * 0.55; a = mix(face, 1.0, 0.05) * mix(1.0, 0.35, hair) * mix(1.0, 0.22, smoothstep(12.6, 13.9, texelFetch(uSA, id, 0).x)) * uSpirit * (0.10 + 0.90 * r3 * r3) * mix(0.34, 0.17, wet);
  }
  if (uMirror > 0.5) { cut = p.y < 0.0; p.y = -p.y; a *= 1.0 - smoothstep(0.0, 0.4, uWord); }
  if (uUnder > 0.5) c *= exp(-ABSORB * dist * 0.8);
  vec4 q = viewMatrix * vec4(p, 1.0); vZ = -q.z; float fr = free || W.w > 0.5 ? 1.0 : 0.62; float wsz = (0.010 + 0.022 * px) * fr; if (free && W.w < 0.5) wsz *= 1.0 + 1.3 * step(0.985, r4);
  float s = uRes.y * projectionMatrix[1][1] * wsz / max(vZ, 0.05), mn = uRes.y / 1080.0 * 1.25; float coc = free ? 0.0045 * uRes.y * smoothstep(9.0, 1.2, vZ) * (0.4 + r3) : 0.0; float z = s + coc; vB = smoothstep(2.0, 9.0, coc);
  a *= s * s / (max(z, mn) * max(z, mn)) * smoothstep(0.35, 1.3, vZ);
  gl_PointSize = clamp(max(z, mn) * 2.0, 1.0, 90.0); vC = c * a * uGrain; vA *= a; if (cut || a < 0.0015 || q.z > -0.3) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); else gl_Position = projectionMatrix * q;
}`,
      fragmentShader: `precision highp float; in vec3 vC; in float vZ; in float vB; in float vA; uniform sampler2D uDepL; uniform vec2 uRes; uniform float uMirror; layout(location = 0) out vec4 o;
void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; float s = 1.0; if (uMirror < 0.5) { float d = texture(uDepL, gl_FragCoord.xy / uRes).r; s = clamp((d - vZ) * 5.0 + 1.0, 0.0, 1.0); }
  float k = mix(exp(-r * 3.2) * 1.7, 0.55 + 0.6 * smoothstep(0.55, 0.95, r), vB) * smoothstep(1.0, 0.8, r); o = vec4(vC * k * s, min(vA * k * s, 1.0)); }` });
    this.back = new THREE.Points(g, mk(1)); this.front = new THREE.Points(g, mk(2)); this.back.frustumCulled = this.front.frustumCulled = false;
  }
  step(run, dt) {
    const U = this.U; U.uP0.value = this.a.textures[0]; U.uV0.value = this.a.textures[1]; U.uDt.value = dt; U.uInit.value = this.first ? 1 : 0; this.first = false;
    run(this.sim, this.b); [this.a, this.b] = [this.b, this.a]; U.uP0.value = this.a.textures[0]; U.uV0.value = this.a.textures[1];
  }
}

export function wordTexture() {
  const a = new Float32Array(256 * 256 * 4), t = new THREE.DataTexture(a, 256, 256, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true;
  const c = document.createElement('canvas'); c.width = 1536; c.height = 512; const x = c.getContext('2d', { willReadFrequently: true });
  t.write = s => {
    x.clearRect(0, 0, 1536, 512); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let f = 300; x.font = `300 ${f}px Inter, system-ui, sans-serif`; const w = x.measureText(s).width; if (w > 1440) { f *= 1440 / w; x.font = `300 ${f}px Inter, system-ui, sans-serif`; }
    x.fillText(s, 768, 262); const d = x.getImageData(0, 0, 1536, 512).data, p = []; for (let i = 0; i < 1536 * 512; i++) if (d[i * 4 + 3] > 120) p.push(i);
    if (!p.length) return 0; const n = 65536; for (let i = 0; i < n; i++) { const q = p[Math.floor((i + Math.random()) / n * p.length)]; a[i * 4] = ((q % 1536) + Math.random() - 768) / 768; a[i * 4 + 1] = (256 - Math.floor(q / 1536) - Math.random()) / 768; }
    t.needsUpdate = true; return Math.min(1440, x.measureText(s).width) / 1536;
  };
  return t;
}
