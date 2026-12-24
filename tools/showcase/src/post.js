// The lens: joining the layers, bloom, tone curve, grain, water on the glass.
import * as THREE from 'three';
import { HEAD, FSQ } from './glsl.js';

const mat = (U, fs, extra = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FSQ, fragmentShader: fs, uniforms: U, depthTest: false, depthWrite: false, ...extra });
const O = 'in vec2 vUv; layout(location = 0) out vec4 o;\n';

export const linMat = U => mat(U, `precision highp float; precision highp sampler2D; ${O} uniform sampler2D uDep; uniform vec2 uNF; void main() { float z = texelFetch(uDep, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0; o = vec4(2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), 0.0, 0.0, 1.0); }`);

export const joinMat = U => mat(U, `precision highp float; precision highp sampler2D; ${O} uniform sampler2D uMain, uVol, uDepL; uniform vec2 uVolS; uniform float uDusk;
void main() {
  vec3 m = texelFetch(uMain, ivec2(gl_FragCoord.xy), 0).rgb; float d = texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r;
  vec2 p = vUv * uVolS - 0.5, b = floor(p); vec4 s = vec4(0.0); float w = 0.0; vec2 f = p - b;
  for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 q = (b + vec2(i, j) + 0.5) / uVolS; float e = texture(uDepL, q).r; vec2 k = vec2(i, j) - f; float g = exp(-dot(k, k) * 0.75) / (0.0004 + abs(min(e, 400.0) - min(d, 400.0)) / min(d, 400.0)); s += texture(uVol, q) * g; w += g; }
  s /= w; vec3 c = m * s.a + s.rgb; o = vec4(c * mix(vec3(1.0), vec3(0.20, 0.23, 0.36) + 0.10 * clamp(dot(c, vec3(0.333)) - 1.4, 0.0, 3.0), uDusk), 1.0); }`);

export const copyMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uSrc; void main() { o = vec4(texture(uSrc, vUv).rgb, 1.0); }`);

export const downMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(texture(uSrc, vUv + vec2(x, y) * uPx).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.10) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`);

export const upMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return texture(uSrc, vUv + vec2(x, y) * uPx).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`,
  { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });

export const flowMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uPrev; uniform vec4 uBrush; uniform vec2 uBrushV; uniform float uAsp, uDt;
void main() { vec2 v = texture(uPrev, vUv).rg; v = texture(uPrev, vUv - v * 0.010).rg * exp(-uDt * 2.6); vec2 d = (vUv - uBrush.xy) * vec2(uAsp, 1.0); v += uBrushV * exp(-dot(d, d) / 0.0042); o = vec4(clamp(v, -1.0, 1.0), 0.0, 1.0); }`);

export const finalMat = U => mat(U, `${HEAD}${O} uniform sampler2D uSrc, uBloom, uFlow; uniform float uFadeIn, uWet, uAsp, uCross, uExpo, uBloomK, uRush, uLow; uniform vec2 uCap;
vec3 hill(vec3 c) { c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; vec3 a = c * (c + 0.0245786) - 0.000090537, b = c * (0.983729 * c + 0.4329510) + 0.238081; return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * (a / b), 0.0, 1.0); }
vec3 enc(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, x)); }
vec2 drops(vec2 uv, out float m) {
  vec2 r = vec2(0.0); m = 0.0;
  for (int k = 0; k < 3; k++) { float s = 5.0 + 6.0 * float(k); vec2 g = vec2(uv.x * uAsp, uv.y) * vec2(s, s * 0.55); float col = floor(g.x), cr = h21(vec2(col, float(k) * 7.0 + 1.0)); g.y += uT * (0.10 + 0.55 * cr * cr) + cr * 9.0; vec2 c = floor(g), f = fract(g) - 0.5; float h = h21(c + float(k) * 31.0);
    if (h > uWet) continue; vec2 o2 = (h22(c + 3.0) - 0.5) * vec2(0.6, 0.5); vec2 d = (f - o2) * vec2(1.0, 1.75); float rd = 0.10 + 0.22 * fract(h * 61.0), l = length(d + vec2(0.05 * sin(f.y * 17.0 + h * 40.0), 0.0)); float w = smoothstep(rd, rd * 0.72, l); r -= d / rd * w * 0.050; m = max(m, w); }
  return r;
}
void main() {
  vec2 uv = vUv, c = uv - 0.5; vec2 fl = texture(uFlow, uv).rg; uv -= fl * 0.030; float dm = 0.0; if (uWet > 0.004) uv += drops(vUv, dm);
  if (uCross > 0.002) { float n = fbm(vec2(vUv.x * uAsp * 3.0, vUv.y * 3.0 - uT * 2.6)), n2 = fbm(vec2(vUv.x * uAsp * 7.0 + 4.0, vUv.y * 7.0 - uT * 4.2)); uv += (vec2(n, n2) - 0.5) * 0.16 * uCross; }
  float ca = 0.0011 + dot(c, c) * 0.0042 + length(fl) * 0.006 + uRush * dot(c, c) * 0.022; vec2 dir = c + fl * 0.6; vec3 s = vec3(0.0);
  if (uRush > 0.01) { vec3 w = vec3(0.0); for (int i = 0; i < 9; i++) { float k = (float(i) + ign(gl_FragCoord.xy)) / 9.0; vec2 q = uv - c * k * 0.13 * uRush; vec3 g = vec3(1.2 - k, 1.0 - abs(k - 0.5), 0.2 + k); s += texture(uSrc, q).rgb * g; w += g; } s /= w; }
  else s = vec3(texture(uSrc, uv + dir * ca).r, texture(uSrc, uv).g, texture(uSrc, uv - dir * ca).b);
  vec3 b = texture(uBloom, uv).rgb; s = mix(s, b, uBloomK) + b * uBloomK * 0.55;
  if (uCross > 0.002) { float n = fbm(vec2(vUv.x * uAsp * 5.0, vUv.y * 5.0 - uT * 3.4) + fl), f2 = fbm(vec2(vUv.x * uAsp * 16.0, vUv.y * 16.0 - uT * 7.0)); float fo = smoothstep(0.62 - 0.34 * uCross, 0.92 - 0.30 * uCross, n * 0.75 + f2 * 0.42); s = mix(s, uKeyCol * mix(vec3(0.16, 0.24, 0.26), vec3(0.24, 0.22, 0.18), uDawn) * (0.35 + 0.9 * f2), fo * uCross); }
  s *= 1.0 + dm * 0.10; s *= 1.0 - 0.42 * smoothstep(0.25, 1.05, length(c * vec2(min(uAsp, 2.1) / 1.6, 1.0)) * 1.5);
  s *= 1.0 - uLow * smoothstep(0.42, 0.02, vUv.y); { float ye = smoothstep(0.52, 0.10, abs(vUv.y - 0.5)); s *= 1.0 - ye * (uCap.x * smoothstep(0.50, 0.12, vUv.x) + uCap.y * smoothstep(0.50, 0.88, vUv.x)); }
  s = enc(hill(s * uExpo)); s = mix(vec3(dot(s, vec3(0.2126, 0.7152, 0.0722))), s, 1.06);
  float g = h21(gl_FragCoord.xy + fract(uT * 7.13) * 311.0) + h21(gl_FragCoord.yx + fract(uT * 5.71) * 177.0) - 1.0; s += g * 0.020 * (1.0 - 0.6 * s); s *= uFadeIn; o = vec4(s, 1.0);
}`);
