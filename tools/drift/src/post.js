// The lens: joining the layers, bloom, tone curve, grain, water on the glass.
import * as THREE from 'three';
import { HEAD, FSQ } from './glsl.js';

const mat = (U, fs, extra = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FSQ, fragmentShader: fs, uniforms: U, depthTest: false, depthWrite: false, ...extra });
const O = 'in vec2 vUv; layout(location = 0) out vec4 o;\n';

export const linMat = U => mat(U, `precision highp float; precision highp sampler2D; ${O} uniform sampler2D uDep; uniform vec2 uNF; void main() { float z = texelFetch(uDep, ivec2(gl_FragCoord.xy), 0).r * 2.0 - 1.0; o = vec4(2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), 0.0, 0.0, 1.0); }`);

export const joinMat = U => mat(U, `precision highp float; precision highp sampler2D; ${O} uniform sampler2D uMain, uVol, uDepL, uCl; uniform vec2 uVolS; uniform float uHasV, uHasC;
vec3 ok(vec3 c) { return any(isnan(c)) || any(isinf(c)) ? vec3(0.0) : clamp(c, 0.0, 200.0); }
vec4 up(sampler2D t, float d) { vec2 p = vUv * uVolS - 0.5, b = floor(p); vec4 s = vec4(0.0); float w = 0.0; vec2 f = p - b; for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) { vec2 q = (b + vec2(i, j) + 0.5) / uVolS; float e = texture(uDepL, q).r; vec2 k = vec2(i, j) - f; float g = exp(-dot(k, k) * 0.75) / (0.0004 + abs(min(e, 3000.0) - min(d, 3000.0)) / min(d, 3000.0)); s += texture(t, q) * g; w += g; } return s / w; }
void main() {
  vec3 m = ok(texelFetch(uMain, ivec2(gl_FragCoord.xy), 0).rgb); float d = uHasV + uHasC > 0.5 ? texelFetch(uDepL, ivec2(gl_FragCoord.xy), 0).r : 1.0; vec4 s; if (uHasV > 0.5) { s = up(uVol, d); m = m * s.a + s.rgb; } if (uHasC > 0.5) { s = up(uCl, d); m = m * s.a + s.rgb; } o = vec4(ok(m), 1.0); }`);

export const copyMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uSrc; void main() { o = vec4(texture(uSrc, vUv).rgb, 1.0); }`);

export const downMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(texture(uSrc, vUv + vec2(x, y) * uPx).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.10) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`);

export const upMat = U => mat(U, `precision highp float; ${O} uniform sampler2D uSrc; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return texture(uSrc, vUv + vec2(x, y) * uPx).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`,
  { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });

export const finalMat = U => mat(U, `${HEAD}${O} uniform sampler2D uSrc, uBloom; uniform float uFadeIn, uAsp, uExpo, uBloomK, uRush, uLow, uWipe, uFx; uniform vec2 uCap, uRushC; uniform vec3 uGrade;
vec3 hill(vec3 c) { c = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; vec3 a = c * (c + 0.0245786) - 0.000090537, b = c * (0.983729 * c + 0.4329510) + 0.238081; return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * (a / b), 0.0, 1.0); }
vec3 enc(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, x)); }
float L(vec2 q) { return dot(texture(uSrc, q).rgb, vec3(0.3, 0.6, 0.1)); }
vec3 aa(vec2 uv) { vec2 px = 1.0 / uRes; vec3 m = texture(uSrc, uv).rgb; if (uFx < 0.5) return m; float n = L(uv + vec2(0, px.y)), s = L(uv - vec2(0, px.y)), e = L(uv + vec2(px.x, 0)), w = L(uv - vec2(px.x, 0)), c = dot(m, vec3(0.3, 0.6, 0.1)); float hi = max(max(n, s), max(e, max(w, c))), lo = min(min(n, s), min(e, min(w, c))); if (hi - lo < max(0.03, hi * 0.14)) return m; vec2 d = vec2(n - s, w - e); d = vec2(-(n - s), e - w) * 1.0; d = vec2(s - n, e - w); d = normalize(vec2(d.x, d.y) + 1e-6) * px; return 0.25 * (texture(uSrc, uv + d * 0.6).rgb + texture(uSrc, uv - d * 0.6).rgb + texture(uSrc, uv + d * 1.4).rgb + texture(uSrc, uv - d * 1.4).rgb) * 0.7 + m * 0.3; }
void main() {
  vec2 uv = vUv, c = uv - 0.5; float ca = 0.0008 + dot(c, c) * 0.0032; vec3 s;
  if (uRush > 0.01) { vec2 r = uv - uRushC; vec3 w = vec3(0.0); s = vec3(0.0); for (int i = 0; i < 11; i++) { float k = (float(i) + ign(gl_FragCoord.xy)) / 11.0; vec3 g = vec3(1.2 - k, 1.0 - abs(k - 0.5), 0.2 + k); s += texture(uSrc, uv - r * k * 0.16 * uRush).rgb * g; w += g; } s /= w; }
  else { s = aa(uv); s.r = mix(s.r, texture(uSrc, uv + c * ca).r, 0.8); s.b = mix(s.b, texture(uSrc, uv - c * ca).b, 0.8); }
  vec3 b = texture(uBloom, uv).rgb; s = mix(s, b, uBloomK) + b * uBloomK * 0.5;
  if (uWipe > 0.001) { vec2 q = vec2(c.x * uAsp, c.y) * 1.3; float a = fbm(q * 1.5 + vec2(uT * 0.10, -uT * 0.16) + fbm(q * 2.3 - uT * 0.12) * 1.1), k = uWipe * 2.0 - 0.95 * (1.0 - a) - 0.30 * length(q); float in_ = smoothstep(0.0, 0.55, k); vec3 w = mix(vec3(0.46, 0.33, 0.27), vec3(1.05, 0.80, 0.60), sat(a * 1.5 - 0.25)) * 0.95; s = mix(s, w, in_); }
  s *= uGrade; s *= 1.0 - 0.36 * smoothstep(0.30, 1.05, length(c * vec2(min(uAsp, 2.1) / 1.6, 1.0)) * 1.5);
  s *= 1.0 - uLow * smoothstep(0.46, 0.02, vUv.y); { float ye = smoothstep(0.50, 0.04, abs(vUv.y - 0.5)); s *= 1.0 - ye * (uCap.x * smoothstep(0.54, 0.16, vUv.x) + uCap.y * smoothstep(0.46, 0.84, vUv.x)); }
  s = enc(hill(s * uExpo)); s = mix(vec3(dot(s, vec3(0.2126, 0.7152, 0.0722))), s, 1.07); float g = h21(gl_FragCoord.xy + fract(uT * 7.13) * 311.0) + h21(gl_FragCoord.yx + fract(uT * 5.71) * 177.0) - 1.0; s += g * 0.018 * (1.0 - 0.6 * s); s *= uFadeIn; o = vec4(s, 1.0);
}`);
