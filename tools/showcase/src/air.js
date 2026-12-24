// What fills the space: the cloud above the sea, the light shafts below it.
import * as THREE from 'three';
import { HEAD, SKY, WATER, FSQ } from './glsl.js';

export const CLOUD = { c: new THREE.Vector3(0, 16.2, 0), h: new THREE.Vector3(25.263, 18.474, 18.868).multiplyScalar(0.75) };

async function sheet(url) {
  const im = new Image(); im.src = url; await im.decode();
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  return { d: x.getImageData(0, 0, im.width, im.height).data, w: im.width };
}
function unpack(s, W, H, D, cols, put, y0 = 0) {
  for (let k = 0; k < D; k++) {
    const ox = (k % cols) * W, oy = y0 + Math.floor(k / cols) * H;
    for (let j = 0; j < H; j++) { let q = ((oy + j) * s.w + ox) * 4, o = (k * H + j) * W; for (let i = 0; i < W; i++, q += 4, o++) put(o, s.d[q]); }
  }
}
function vol(a, W, H, D, f, wrap) {
  const t = new THREE.Data3DTexture(a, W, H, D); t.format = f; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1;
  t.wrapS = t.wrapT = t.wrapR = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t;
}
export async function loadVolumes(base, tick) {
  const names = ['cloud_d', 'cloud_m', 'cloud_s', 'cloud_a', 'cloud_e', 'cloud_f', 'n'];
  const S = await Promise.all(names.map(n => sheet(base + n + '.webp').then(s => (tick(), s))));
  const den = new Uint8Array(192 * 144 * 144); unpack(S[0], 192, 144, 144, 12, (o, v) => { den[o] = v; });
  const lit = new Uint8Array(96 * 72 * 72 * 4); for (let c = 0; c < 4; c++) unpack(S[1 + c], 96, 72, 72, 12, (o, v) => { lit[o * 4 + c] = v; });
  const dis = new Uint8Array(96 * 72 * 72); unpack(S[5], 96, 72, 72, 12, (o, v) => { dis[o] = v; });
  const noi = new Uint8Array(64 * 64 * 64 * 2); unpack(S[6], 64, 64, 64, 8, (o, v) => { noi[o * 2] = v; }); unpack(S[6], 64, 64, 64, 8, (o, v) => { noi[o * 2 + 1] = v; }, 512);
  return { den: vol(den, 192, 144, 144, THREE.RedFormat), lit: vol(lit, 96, 72, 72, THREE.RGBAFormat), dis: vol(dis, 96, 72, 72, THREE.RedFormat), noi: vol(noi, 64, 64, 64, THREE.RGFormat, true) };
}

const RAY = /* glsl */`
in vec2 vUv; uniform sampler2D uDep; uniform mat4 uInvVP; uniform float uMirror; layout(location = 0) out vec4 o;
void ray(out vec3 ro, out vec3 rd, out float far) {
  float z = texture(uDep, vUv).r; vec4 a = uInvVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0), b = uInvVP * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  ro = uCam; vec3 e = a.xyz / a.w, f = b.xyz / b.w; rd = normalize(f - ro); far = z >= 1.0 ? 900.0 : length(e - ro);
}`;

export const cloudMat = (U, steps) => new THREE.RawShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: FSQ, uniforms: U, depthTest: false, depthWrite: false, defines: { STEPS: steps },
  fragmentShader: /* glsl */`${HEAD}${SKY}${WATER}${RAY}
uniform sampler3D uDen, uLit, uDis, uNoise; uniform vec3 uCC, uCH; uniform float uHome, uFade;
float hg(float c, float g) { float k = 1.0 + g * g - 2.0 * g * c; return (1.0 - g * g) / (k * sqrt(k)) * 0.25; }
void main() {
  vec3 ro, rd; float far; ray(ro, rd, far);
  if (uMirror > 0.5) { ro.y = -ro.y; rd.y = -rd.y; }
  vec3 inv = 1.0 / rd, t0 = (uCC - uCH - ro) * inv, t1 = (uCC + uCH - ro) * inv, mn = min(t0, t1), mx = max(t0, t1);
  float a = max(max(mn.x, mn.y), max(mn.z, 0.0)), b = min(min(mx.x, mx.y), min(mx.z, far)); 
  vec3 sum = vec3(0.0); float T = 1.0; float tw = 0.0, w = 0.0;
  if (b > a && uFade > 0.0) {
    float mu = dot(rd, uKeyDir), ph = mix(1.0, 0.72 + 1.3 * hg(mu, 0.62) + 0.35 * hg(mu, -0.25), mix(0.45, 1.0, uDawn));
    float t = a + ign(gl_FragCoord.xy) * 0.5, base = 0.26 + 0.0011 * a;
    vec3 amb = mix(vec3(0.021, 0.034, 0.060), vec3(0.115, 0.115, 0.215), uDawn), key = uKeyCol * ph * 0.62;
    for (int i = 0; i < STEPS; i++) {
      if (t > b || T < 0.012) break;
      vec3 p = ro + rd * t, q = (p - uCC) / uCH; vec3 wob = vec3(sin(p.y * 0.21 + uT * 0.23), sin(p.x * 0.17 + uT * 0.19), sin(p.x * 0.15 + p.y * 0.12 - uT * 0.21)) * 0.012;
      vec3 c = (q + wob) * 0.5 + 0.5;
      float sd = texture(uDis, c).r * 18.0;
      if (sd > 1.1) { t += sd * 0.72; continue; }
      float d = pow(texture(uDen, c).r, 1.43);
      float dt = base;
      if (d > 0.004) {
        vec2 n = texture(uNoise, p * 0.062 + vec3(0.0, -uT * 0.004, 0.0)).rg; float n2 = texture(uNoise, p * 0.21 + vec3(uT * 0.006)).g;
        float er = (1.0 - n.r) * 0.55 + (1.0 - n2) * 0.30; d = sat((d - er * 0.62 * (1.0 - d * 0.75)) * 1.9);
        if (d > 0.003) {
          vec4 L = texture(uLit, c); L *= L; float sg = d * 3.4 * uFade, st = exp(-sg * dt);
          float lk = mix(pow(L.r, 1.25), L.g, uDawn); float edge = 1.0 - exp(-d * 5.0 - 0.35);
          vec3 S = key * lk * mix(1.0, edge, 0.35) + amb * L.b + vec3(0.42, 0.27, 0.36) * uDawn * L.r * 0.95;
          vec3 v = uCin - p; float r2 = dot(v, v);
          S += EMBER * uCinI * (L.a * 0.62 * uHome + (1.0 - uHome * 0.75) * L.b * 1.5 / (r2 + 3.0));
          v = uFlashP - p; S += vec3(0.62, 0.74, 1.0) * uFlash * 34.0 * exp(-0.13 * length(v)) / (dot(v, v) + 16.0) * (0.35 + L.b);
          sum += T * S * (1.0 - st); w += T * (1.0 - st); tw += t * T * (1.0 - st); T *= st;
        }
      }
      t += dt * (d > 0.003 ? 1.0 : 1.35);
    }
  }
  if (w > 1e-3) { vec3 m = medium(sum / w, uCam + (uMirror > 0.5 ? vec3(rd.x, -rd.y, rd.z) : rd) * (tw / w)) ; sum = m * w; }
  if (uMirror < 0.5) sum += cinderGlow(ro, rd, min(far, 400.0), 0.0085 * (1.0 - uDawn * 0.6)) * mix(T, 1.0, 0.12);
  o = vec4(sum, T);
}` });

export const shaftMat = (U, steps) => new THREE.RawShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: FSQ, uniforms: U, depthTest: false, depthWrite: false, defines: { STEPS: steps },
  fragmentShader: /* glsl */`${HEAD}${WATER}${RAY}
void main() {
  vec3 ro, rd; float far; ray(ro, rd, far); far = min(far, 46.0);
  if (rd.y > 0.0) far = min(far, -ro.y / rd.y);
  float dt = far / float(STEPS), t = dt * ign(gl_FragCoord.xy + 3.0), s = 0.0; float mu = max(dot(rd, normalize(uKeyDir + vec3(0, 0.75, 0))), 0.0);
  for (int i = 0; i < STEPS; i++) { vec3 p = ro + rd * t; float c = caustic(p) * 0.9; s += (0.03 + c * c * c * 9.0) * exp(p.y * 0.060 - t * 0.040) * dt; t += dt; }
  vec3 col = uKeyCol * mix(vec3(0.16, 0.62, 0.78), vec3(0.80, 0.72, 0.42), uDawn) * s * 0.022 * (0.45 + 2.6 * pow(mu, 2.0));
  vec3 g = cinderGlow(ro, rd, far, 0.030); col += g * vec3(1.0, 0.95, 1.1);
  o = vec4(col, 1.0);
}` });

export const causticMat = U => new THREE.RawShaderMaterial({
  glslVersion: THREE.GLSL3, vertexShader: FSQ, uniforms: U, depthTest: false, depthWrite: false,
  fragmentShader: /* glsl */`${HEAD}
in vec2 vUv; layout(location = 0) out vec4 o;
void main() {
  vec3 H = vec3(0.0); vec2 k[14] = vec2[14](vec2(1,2), vec2(-2,1), vec2(3,1), vec2(-1,3), vec2(2,-3), vec2(4,2), vec2(-3,-4), vec2(5,-1), vec2(-4,4), vec2(1,-6), vec2(6,3), vec2(-7,2), vec2(3,7), vec2(-5,-7));
  for (int i = 0; i < 14; i++) { float l = length(k[i]), a = 0.030 / pow(l, 1.12); float p = dot(k[i], vUv) * 6.28318 + uT * sqrt(l) * 0.75 + float(i) * 2.1; float s = -sin(p) * a * 39.5; H += s * vec3(k[i].x * k[i].x, k[i].y * k[i].y, k[i].x * k[i].y); }
  float D = 0.40, j = abs((1.0 + D * H.x) * (1.0 + D * H.y) - D * D * H.z * H.z);
  o = vec4(vec3(clamp(0.16 / (j + 0.085), 0.0, 2.2) * 0.62), 1.0);
}` });
