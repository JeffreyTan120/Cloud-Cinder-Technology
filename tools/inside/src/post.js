const O = 'in vec2 v; out vec4 o; ';
// Two scenes into one picture: the inner one opens from the centre while the outer one flies past the edges.
export const COMP = /* glsl */`${O}uniform sampler2D uA, uB; uniform vec2 uRes, uSa, uSb, uFa, uFb; uniform float uW, uRush, uT, uZa, uZb;
vec3 cub(sampler2D t, vec2 p, vec2 S, vec2 F) { vec2 x = p * S, c = floor(x - 0.5) + 0.5, f = x - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w = w1 + w2, a = c - 1.0, b = c + w2 / w, d = c + 2.0; vec2 lo = vec2(0.5), hi = S - 0.5;
  #define S2(X, Y) max(textureLod(t, clamp(vec2(X, Y), lo, hi) / F, 0.0).rgb, 0.0)
  vec3 r = S2(b.x, a.y) * w.x * w0.y + S2(a.x, b.y) * w0.x * w.y + S2(b.x, b.y) * w.x * w.y + S2(d.x, b.y) * w3.x * w.y + S2(b.x, d.y) * w.x * w3.y; return max(r / (w.x * w0.y + w0.x * w.y + w.x * w.y + w3.x * w.y + w.x * w3.y), 0.0); }
vec3 tm(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 clean(sampler2D t, vec2 p, vec2 S, vec2 F) { vec2 x = p * S, lo = vec2(0.5), hi = S - 0.5; const vec3 L = vec3(0.299, 0.587, 0.114);
  #define S3(D) tm(textureLod(t, clamp(x + (D), lo, hi) / F, 0.0).rgb)
  float m = dot(S3(vec2(0)), L), a = dot(S3(vec2(-1, -1)), L), b = dot(S3(vec2(1, -1)), L), c = dot(S3(vec2(-1, 1)), L), d = dot(S3(vec2(1, 1)), L), mn = min(m, min(min(a, b), min(c, d))), mx = max(m, max(max(a, b), max(c, d)));
  if (mx - mn < max(0.012, mx * 0.14)) return cub(t, p, S, F); vec2 g = vec2(c + d - a - b, a + c - b - d); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + c + d) * 0.03, 0.004)), -8.0, 8.0);
  vec3 A = 0.5 * (S3(g * -0.16667) + S3(g * 0.16667)), B = A * 0.5 + 0.25 * (S3(g * -0.5) + S3(g * 0.5)); float l = dot(B, L); if (l < mn || l > mx) B = A; return B / max(1.0 - max(B.r, max(B.g, B.b)), 0.004); }
float dh(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))) + uT * 4.3); }
vec3 pic(sampler2D t, vec2 p, vec2 S, vec2 F, float z) { p = (p - 0.5) / z + 0.5; if (uRush < 0.004) return clean(t, p, S, F); vec3 s = vec3(0.0); float j = dh(gl_FragCoord.xy), n = 0.0; for (int i = 0; i < 12; i++) { float k = (float(i) + j) / 12.0, w = 1.0 - 0.6 * k; s += min(textureLod(t, clamp((((p - 0.5) * (1.0 - uRush * k) + 0.5) * S), vec2(0.5), S - 0.5) / F, 0.0).rgb, 40.0) * w; n += w; } return s / n; }
void main() { vec2 p = gl_FragCoord.xy / uRes, q = (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y); float r = length(q) / length(uRes / min(uRes.x, uRes.y)); float m = uW <= 0.0 ? 0.0 : uW >= 1.0 ? 1.0 : smoothstep(0.0, 1.0, (uW * 1.9 - r * 0.9) / 1.0);
  vec3 c = vec3(0.0); if (m < 1.0) c += pic(uA, p, uSa, uFa, uZa) * (1.0 - m); if (m > 0.0) c += pic(uB, p, uSb, uFb, uZb) * m; o = vec4(c, 1.0); }`;
export const DOWN = /* glsl */`${O}uniform sampler2D uS; uniform vec2 uPx; uniform float uFirst;
vec3 t(float x, float y) { vec3 c = min(textureLod(uS, v * 0.5 + 0.5 + vec2(x, y) * uPx, 0.0).rgb, vec3(60.0)); return uFirst > 0.5 ? c / (1.0 + max(c.r, max(c.g, c.b)) * 0.08) : c; }
void main() { vec3 a = t(-2., 2.) + t(2., 2.) + t(-2., -2.) + t(2., -2.), b = t(0., 2.) + t(-2., 0.) + t(2., 0.) + t(0., -2.), c = t(-1., 1.) + t(1., 1.) + t(-1., -1.) + t(1., -1.); o = vec4(a * 0.03125 + b * 0.0625 + c * 0.125 + t(0., 0.) * 0.125, 1.0); }`;
export const UP = /* glsl */`${O}uniform sampler2D uS; uniform vec2 uPx; uniform float uAmt; vec3 t(float x, float y) { return textureLod(uS, v * 0.5 + 0.5 + vec2(x, y) * uPx, 0.0).rgb; }
void main() { vec3 c = t(0., 0.) * 4.0 + (t(-1., 0.) + t(1., 0.) + t(0., 1.) + t(0., -1.)) * 2.0 + t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.); o = vec4(c / 16.0 * uAmt, 1.0); }`;
export const FIN = /* glsl */`${O}uniform sampler2D uS, uBl; uniform vec2 uRes; uniform float uT, uFade, uBlK, uLow, uFlash, uCa;
vec3 hill(vec3 x) { x = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * x; vec3 a = x * (x + 0.0245786) - 0.000090537, b = x * (0.983729 * x + 0.4329510) + 0.238081; return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * (a / b), 0.0, 1.0); }
vec3 enc(vec3 x) { return mix(x * 12.92, 1.055 * pow(max(x, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, x)); }
float hh(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() { vec2 p = gl_FragCoord.xy / uRes, d = p - 0.5; float r2 = dot(d, d); vec2 k = d * r2 * uCa; vec3 c = vec3(textureLod(uS, p - k, 0.0).r, textureLod(uS, p, 0.0).g, textureLod(uS, p + k, 0.0).b), b = textureLod(uBl, p, 0.0).rgb;
  c = mix(c, b, uBlK); c = c * (1.0 - 0.55 * smoothstep(0.10, 0.62, r2)); c *= 1.0 - uLow * smoothstep(0.40, 0.0, p.y); c = mix(c, vec3(9.0, 7.6, 6.2), uFlash); c = enc(hill(c * uFade * 1.25));
  float g = hh(gl_FragCoord.xy + fract(uT) * 517.0) + hh(gl_FragCoord.xy + 71.0 + fract(uT) * 311.0) - 1.0; o = vec4(c + g * 0.013 * (1.0 - c * 0.6), 1.0); }`;
