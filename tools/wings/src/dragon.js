// The dragon's skin: baked scales, light through the wings, fire under the skin.
import * as THREE from 'three'; import { HEAD, SHADOW, FSQ } from './glsl.js';

const VERT = /* glsl */`${HEAD}
uniform mat4 projectionMatrix, viewMatrix, uWorld, uShM; uniform sampler2D uBones; uniform float uShadow, uMirror, uMirX;
in vec3 aPos; in vec4 aNrm, aJ, aW; in vec2 aUv; out vec3 vP, vN, vB; out vec2 vU;
void main() {
  vec3 p = aPos * 4.2; vec4 q = vec4(p, 1.0); vec3 P = vec3(0.0), N = vec3(0.0);
  for (int i = 0; i < 4; i++) { float w = aW[i]; if (w <= 0.0) continue; int j = int(aJ[i] + 0.5); vec4 a = texelFetch(uBones, ivec2(0, j), 0), b = texelFetch(uBones, ivec2(1, j), 0), c = texelFetch(uBones, ivec2(2, j), 0); P += w * vec3(dot(a, q), dot(b, q), dot(c, q)); N += w * vec3(dot(a.xyz, aNrm.xyz), dot(b.xyz, aNrm.xyz), dot(c.xyz, aNrm.xyz)); }
  vP = (uWorld * vec4(P, 1.0)).xyz; vN = mat3(uWorld) * N; vB = p; vU = aUv; vec3 e = vP; if (uMirror > -900.0) e.y = 2.0 * uMirror - e.y; if (uMirX > -900.0) e.x = 2.0 * uMirX - e.x;
  gl_Position = uShadow > 0.5 ? uShM * vec4(vP, 1.0) : projectionMatrix * viewMatrix * vec4(e, 1.0);
}`;
const FRAG = /* glsl */`${HEAD}${SHADOW}
in vec3 vP, vN, vB; in vec2 vU; uniform sampler2D uCol, uNrm; uniform float uShadow, uSide, uMirror, uMirX, uBirth; layout(location = 0) out vec4 o;
vec2 cell(vec3 p) { vec3 i = floor(p), f = p - i; float a = 9.0, b = 9.0; for (int k = 0; k < 27; k++) { vec3 g = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0; vec3 r = g + h33(i + g) * 0.9 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
void main() {
  if (uSide * (vP.z - uGate.z) < 0.0 && uSide != 0.0) discard; if ((uMirror > -900.0 && vP.y < uMirror) || (uMirX > -900.0 && vP.x > uMirX)) discard;
  vec4 tc = texture(uCol, vU);
  #ifdef WING
  if (tc.a < 0.42) discard;
  #endif
  if (uShadow > 0.5) { o = vec4(1.0); return; }
  vec4 tn = texture(uNrm, vU); vec3 V = normalize(uCam - vP), N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vU), uy = dFdy(vU); vec3 a = cross(dy, N), b = cross(N, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float im = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); vec2 nm = (tn.xy * 2.0 - 1.0);
  N = normalize(N + (T * nm.x - B * nm.y) * im * 1.15);
  vec3 alb = lin(tc.rgb); float lum = dot(alb, vec3(0.3, 0.5, 0.2)), em = tn.z * tn.z, rough, thick = 1.0, ao = 1.0; vec3 F0, glow = vec3(0.0);
  float pulse = 0.72 + 0.28 * sin(uT * 2.1 - vB.z * 1.3);
  #ifdef WING
  alb = mix(vec3(lum), alb, 0.35) * vec3(1.05, 0.86, 0.78) * 1.35; rough = 0.52; F0 = vec3(0.04); thick = sat(1.0 - lum * 5.0); em = smoothstep(0.16, 0.95, tn.z); em *= em;
  glow = mix(vec3(1.0, 0.18, 0.02), vec3(1.0, 0.52, 0.16), em) * em * (0.9 + 2.6 * uHeat + 1.2 * uBirth) * pulse * 1.55;
  #else
  float bel = smoothstep(0.10, 0.34, lum); alb = mix(vec3(lum), alb, 0.5) * vec3(1.10, 0.96, 0.90) * 1.25 + 0.004; rough = clamp(mix(0.30, 0.62, tn.w), 0.24, 0.7); F0 = vec3(0.055); ao = mix(0.45, 1.0, smoothstep(0.02, 0.16, lum));
  vec3 q = vB * vec3(30.0, 24.0, 24.0); vec2 c = cell(q); float crack = mix(smoothstep(0.13, 0.0, c.y - c.x), 0.13, smoothstep(0.35, 1.1, length(fwidth(q)))); float chest = exp(-dot((vB - vec3(0.0, 1.42, 0.62)) * vec3(1.6, 1.0, 1.0), (vB - vec3(0.0, 1.42, 0.62)) * vec3(1.6, 1.0, 1.0)) * 7.0), neck = smoothstep(0.35, 0.05, length(vB.xy - vec2(0.0, 1.95))) * smoothstep(0.55, 1.0, vB.z) * smoothstep(1.9, 1.5, vB.z);
  float hz = sat(chest * 1.1 + neck * smoothstep(0.35, 1.0, uHeat + 0.25 * sin(vB.z * 6.0 - uT * 9.0) * uHeat)); float ht = max(uHeat, uBirth); glow = mix(vec3(1.0, 0.14, 0.01), vec3(1.0, 0.55, 0.18), crack) * (crack * (0.22 + 5.5 * ht) + 0.42 * ht * hz) * hz;
  glow += EMBER * crack * uBirth * uBirth * 0.8; float eye = smoothstep(0.35, 0.8, tn.z); glow += mix(vec3(1.0, 0.30, 0.03), vec3(1.0, 0.72, 0.32), eye) * eye * 5.0;
  #endif
  vec3 dn = fwidth(N); rough = sqrt(sqrt(min(pow(rough, 4.0) + min(dot(dn, dn) * 0.25, 0.25), 1.0)));
  vec3 L = uSunD, H = normalize(L + V); float nl = dot(N, L), nv = max(dot(N, V), 0.03), sh = shadowAt(vP, normalize(vN) * sign(dot(normalize(vN), L)), 0.0035), a2 = rough * rough; a2 *= a2; float nh = max(dot(N, H), 0.0), D = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0)); vec3 F = F0 + (1.0 - F0) * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  vec3 col = uSunC * sh * max(nl, 0.0) * (alb / PI * 1.7 + F * min(D, 12.0) * 0.27 / max(max(nl, 0.0) + nv, 0.15));
  #ifdef WING
  float back = max(-nl, 0.0), fw = pow(max(dot(-V, L), 0.0), 3.0); col += uSunC * mix(vec3(0.60, 0.105, 0.022), vec3(0.95, 0.30, 0.07), 1.0 - thick) * (back * 0.42 + 0.35 * fw) * mix(1.0, 0.24, thick * thick) * mix(0.5, 1.0, sh) * (0.35 + 9.0 * lum);
  col += envc(-N) * alb * 0.6;
  #endif
  vec3 R = reflect(-V, N); float fr = pow(1.0 - nv, 5.0); col += (alb * envc(N) * 1.1 + envc(R) * (F0 + (1.0 - rough) * fr * 0.75) * 0.9) * ao;
  col += fireLight(vP, N, alb + 0.05) * ao; col += glow; col = haze(col, vP); if (!(col.r + col.g + col.b < 900.0)) col = vec3(0.0); o = vec4(col, 1.0);
}`;
export function packGrey(r, tex, tiles, size) { // grey tiles -> one RGBA texture on the card
  const rt = new THREE.WebGLRenderTarget(size, size, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 8, depthBuffer: false });
  const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FSQ, depthTest: false, depthWrite: false, uniforms: { a: { value: tex }, n: { value: tiles } }, fragmentShader: `precision highp float; precision highp sampler2D; in vec2 vUv; uniform sampler2D a; uniform float n; out vec4 o; float g(float k) { return textureLod(a, vec2(vUv.x, (k + vUv.y) / n), 0.0).r; } void main() { o = vec4(g(0.0), g(1.0), g(2.0), n > 3.5 ? g(3.0) : 1.0); }` });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const s = new THREE.Scene(), q = new THREE.Mesh(g, m); q.frustumCulled = false; s.add(q); r.setRenderTarget(rt); r.render(s, new THREE.Camera()); r.setRenderTarget(null); tex.dispose(); return rt.texture;
}
export function makeDragon(M, rig, U, tex, lod) {
  const own = { ...U, uBones: { value: rig.tex }, uWorld: { value: rig.world }, uBirth: { value: 0 } }, mk = (g, c, n, d) => { const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, defines: d, uniforms: { ...own, uCol: { value: c }, uNrm: { value: n } } }); const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o; };
  const o = new THREE.Group(); o.add(mk(M.mesh('body' + lod), tex.body, tex.bodyN, {}), mk(M.mesh('wing0'), tex.wing, tex.wingN, { WING: 1 })); o.birth = own.uBirth; return o;
}
