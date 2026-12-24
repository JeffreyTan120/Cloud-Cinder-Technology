// Shared shader code: constants, noise, sky, water, the dragon's path and the medium between the eye and a point.
export const HEAD = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D;
uniform float uT, uDawn, uUnder, uCinI, uFlash;
uniform vec3 uMoon, uSun, uKeyDir, uKeyCol, uCin, uCam, uFlashP;
uniform vec2 uRes;
#define PI 3.14159265
#define sat(x) clamp(x, 0.0, 1.0)
const vec3 EMBER = vec3(1.0, 0.42, 0.115);
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float hu(uint v) { return float(pcg(v)) * (1.0 / 4294967295.0); }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p) { float n = h21(p); return vec2(n, h21(p + n * 17.3)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, r = 0.0; for (int i = 0; i < 5; i++) { r += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return r; }
`;

export const SKY = /* glsl */`
#define HAS_SKY
float starLayer(vec3 d, float k, float cut) {
  vec3 a = abs(d); vec2 q; float f;
  if (a.y > a.x && a.y > a.z) { q = d.xz / a.y; f = 1.0; } else if (a.x > a.z) { q = d.zy / a.x; f = 2.0; } else { q = d.xy / a.z; f = 3.0; }
  q = q * k + f * 71.0; vec2 c = floor(q); float h = h21(c + 0.5);
  if (h < cut) return 0.0;
  vec2 o = h22(c + 9.7) - 0.5; float r = length(fract(q) - 0.5 - o * 0.7);
  float b = pow(h21(c + 3.3), 6.0) * 2.2 + 0.18;
  return b * smoothstep(0.11, 0.0, r) * (0.75 + 0.25 * sin(uT * (1.0 + 3.0 * h21(c + 5.0)) + h * 90.0));
}
vec3 skyN(vec3 d, float q) {
  float y = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0125, 0.0215, 0.0345), vec3(0.0014, 0.0028, 0.0070), pow(sat(y * 1.5), 0.45));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.55, 0.70, 1.0) * (0.022 * pow(m, 5.0) + 0.10 * pow(m, 70.0) + 0.9 * pow(m, 1500.0));
  if (q > -0.5) c += vec3(1.0, 1.05, 1.15) * 9.0 * smoothstep(0.99972, 0.99984, m); else c -= vec3(0.55, 0.70, 1.0) * 0.85 * pow(m, 1500.0);
  if (q > 0.5) {
    float band = exp(-pow((dot(d, normalize(vec3(0.5, 0.55, 0.65)))) * 3.2, 2.0));
    float mw = band * fbm(d.xy * 5.0 + d.z * 3.0);
    c += vec3(0.020, 0.024, 0.036) * mw * smoothstep(0.02, 0.4, y);
    c += vec3(0.80, 0.90, 1.1) * (starLayer(d, 90.0, 0.955 - 0.03 * band) + 0.45 * starLayer(d, 190.0, 0.95 - 0.06 * band)) * smoothstep(0.02, 0.22, y);
    float az = atan(d.x, -d.z);
    float bank = fbm(vec2(az * 5.0 + uT * 0.004, y * 26.0)) * fbm(vec2(az * 11.0 - 4.0, y * 40.0 + 7.0));
    float w = smoothstep(0.17, 0.42, bank) * smoothstep(0.20, 0.02, y);
    c = mix(c, vec3(0.018, 0.027, 0.041) * (0.5 + 1.3 * bank) + vec3(0.03, 0.04, 0.06) * pow(sat(dot(normalize(d.xz + 1e-5), normalize(uMoon.xz)) * 0.5 + 0.5), 3.0), w * 0.75);
  }
  return c;
}
vec3 skyD(vec3 d, float q) {
  float y = max(d.y, 0.0);
  float s = max(dot(d, uSun), 0.0), az = pow(dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5, 4.0);
  vec3 hz = mix(vec3(0.135, 0.125, 0.195), vec3(0.98, 0.38, 0.105), az);
  vec3 md = mix(vec3(0.072, 0.090, 0.185), vec3(0.40, 0.205, 0.185), az);
  vec3 c = mix(hz, md, smoothstep(0.0, 0.17, y)); c = mix(c, vec3(0.022, 0.044, 0.125), smoothstep(0.06, 0.55, y));
  c += vec3(1.0, 0.46, 0.15) * (0.32 * pow(s, 9.0) + 0.8 * pow(s, 80.0));
  if (q > -0.5) c += vec3(1.0, 0.70, 0.38) * 3.0 * pow(s, 1400.0) + vec3(1.0, 0.78, 0.50) * 42.0 * smoothstep(0.99982, 0.99990, s);
  if (q > 0.5) {
    vec2 p = d.xz / (y + 0.10); float f = fbm(p * vec2(0.9, 2.1) + vec2(uT * 0.006, 2.0)); f *= fbm(p * vec2(2.6, 5.0) - 4.0) * 1.7;
    float w = smoothstep(0.26, 0.62, f) * smoothstep(0.03, 0.16, y);
    c = mix(c, mix(vec3(0.24, 0.17, 0.24), vec3(1.7, 0.72, 0.32), pow(s, 2.2)) * (0.55 + f), w * 0.72);
    float a2 = atan(d.x, -d.z), b = fbm(vec2(a2 * 7.0, y * 34.0 + 3.0)); w = smoothstep(0.5, 0.68, b) * smoothstep(0.13, 0.03, y);
    c = mix(c, mix(vec3(0.13, 0.11, 0.17), vec3(0.75, 0.27, 0.12), az), w * 0.65);
  }
  return c;
}
vec3 sky(vec3 d, float q) {
  vec3 a = vec3(0.0), b = vec3(0.0);
  if (uDawn < 0.998) a = skyN(d, q);
  if (uDawn > 0.002) b = skyD(d, q);
  return mix(a, b, uDawn < 0.002 ? 0.0 : uDawn > 0.998 ? 1.0 : uDawn);
}
`;

// The sea's surface: directional waves with drag, and what light does in the water.
export const WATER = /* glsl */`
uniform float uSwell; uniform sampler2D uRip, uCaus;
const vec3 RIPC = vec3(0.0, 20.0, 72.0);
vec3 waveH(vec2 x, int n) {
  vec2 g = vec2(0.0); float h = 0.0, k = 0.16, a = 0.115, th = 0.6;
  for (int i = 0; i < n; i++) {
    vec2 d = vec2(cos(th), sin(th)); float ph = dot(d, x) * k + uT * sqrt(9.8 * k) * 0.62 + float(i) * 1.7;
    float s = exp(sin(ph) - 1.0), c = s * cos(ph);
    h += a * (s - 0.45); g += d * (a * c * k); x -= d * c * a * 0.9;
    th += 2.399; k *= 1.31; a *= 0.745;
  }
  return vec3(g, h) * uSwell;
}
vec2 ripUV(vec2 x) { return (x - RIPC.xy) / RIPC.z + 0.5; }
float ripW(vec2 u) { vec2 e = smoothstep(vec2(0.5), vec2(0.42), abs(u - 0.5)); return e.x * e.y; }
const vec3 ABSORB = vec3(0.056, 0.030, 0.026);
vec3 waterIn(vec3 d, float depth) {
  vec3 top = mix(vec3(0.022, 0.150, 0.215), vec3(0.050, 0.33, 0.39), uDawn);
  float up = d.y * 0.5 + 0.5;
  vec3 c = top * exp(-max(depth, 0.0) * mix(vec3(0.16, 0.070, 0.055), vec3(0.10, 0.055, 0.050), uDawn)) * (0.12 + 0.88 * pow(up, 2.4));
  c += top * 1.4 * exp(-max(depth, 0.0) * 0.06) * pow(max(dot(d, normalize(uKeyDir + vec3(0, 0.9, 0))), 0.0), 7.0);
  return c * 0.62 + vec3(0.0010, 0.0062, 0.0118) * (0.5 + 0.8 * up);
}
vec3 cinderGlow(vec3 ro, vec3 rd, float t, float k) {
  vec3 q = ro - uCin; float b = dot(rd, q), c = dot(q, q), s = 1.0 / sqrt(max(c - b * b, 0.02));
  float l = s * (atan((t + b) * s) - atan(b * s)); return EMBER * uCinI * l * k * exp(-uUnder * 0.42 / s);
}
vec3 medium(vec3 col, vec3 P) {
  vec3 v = P - uCam; float t = length(v); v /= t;
  if (uUnder > 0.5) {
    vec3 T = exp(-ABSORB * t); col = col * T + waterIn(v, -uCam.y - v.y * min(t, 22.0) * 0.5) * (1.0 - exp(-t * 0.050));
    return col;
  }
  #ifdef HAS_SKY
  float f = 1.0 - exp(-t * t * 0.0000022); col = mix(col, sky(normalize(vec3(v.x, 0.012, v.z)), 0.0), f);
  #endif
  return col;
}
float caustic(vec3 P) {
  vec2 q = P.xz + uKeyDir.xz / max(uKeyDir.y + 0.75, 0.3) * P.y; return texture(uCaus, q * 0.062).r;
}
`;

export const PATH = /* glsl */`
uniform sampler2D uTrail; uniform float uLen, uScale;
void pathAt(float s, out vec3 P, out vec3 T, out vec3 U) {
  float f = clamp(s * uScale / uLen, 0.0, 1.0) * 126.999; int i = int(f); f -= float(i);
  P = mix(texelFetch(uTrail, ivec2(i, 0), 0).xyz, texelFetch(uTrail, ivec2(i + 1, 0), 0).xyz, f);
  T = normalize(mix(texelFetch(uTrail, ivec2(i, 1), 0).xyz, texelFetch(uTrail, ivec2(i + 1, 1), 0).xyz, f));
  U = mix(texelFetch(uTrail, ivec2(i, 2), 0).xyz, texelFetch(uTrail, ivec2(i + 1, 2), 0).xyz, f); U = normalize(U - T * dot(T, U));
}
vec3 body(float s, vec3 off, out vec3 T, out vec3 U) {
  vec3 P; pathAt(s, P, T, U); return P + (cross(T, U) * off.x + U * off.y - T * off.z) * uScale;
}
vec3 legSwing(vec3 off, float w, float id) {
  float a = w * (0.42 + 0.20 * sin(uT * 1.6 + id * 1.9)); float c = cos(a), s = sin(a);
  vec2 h = vec2(-0.05, 0.0), q = off.yz - h; return vec3(off.x, h + vec2(c * q.x + s * q.y, -s * q.x + c * q.y));
}
`;

export const FSQ = /* glsl */`in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
