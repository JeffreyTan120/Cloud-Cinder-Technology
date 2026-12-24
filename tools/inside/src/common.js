// Shared by every scene: hashes, baked noise, black-body light, stars.
export const CORE = /* glsl */`
uniform vec2 uRes, uLook, uPtr; uniform float uT, uU, uHold, uQ; uniform sampler3D uN3;
const float PI = 3.14159265;
#define sat(x) clamp(x, 0.0, 1.0)
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
uvec3 pcg(uvec3 x) { x = x * 1664525u + 1013904223u; x.x += x.y * x.z; x.y += x.z * x.x; x.z += x.x * x.y; x ^= x >> 16u; x.x += x.y * x.z; x.y += x.z * x.x; x.z += x.x * x.y; return x; }
vec3 h3(vec3 p) { return vec3(pcg(uvec3(ivec3(floor(p)) + 32768))) * (1.0 / 4294967296.0); }
float h1(float n) { return h3(vec3(n, 7.0, 3.0)).x; }
vec4 N(vec3 p) { return textureLod(uN3, p * 0.125, 0.0); }
float ns(vec3 p) { return textureLod(uN3, p * 0.125, 0.0).x; }
float fbm(vec3 p, int n) { float a = 0.5, s = 0.0; for (int i = 0; i < n; i++) { s += a * ns(p); p = p * 2.03 + vec3(1.7, 9.2, 4.1); a *= 0.5; } return s; }
float rid(vec3 p, int n) { float a = 0.5, s = 0.0, w = 1.0; for (int i = 0; i < n; i++) { float x = 1.0 - abs(ns(p)) * 1.6; x *= x; s += a * x * w; w = sat(x * 1.4); p = p * 2.07 + vec3(3.1, 1.3, 7.7); a *= 0.5; } return s; }
float dith(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))) + uT * 7.0 * 0.61803); }
vec3 bb(float T, float T0) { vec3 k = vec3(23587.0, 26160.0, 30942.0); return exp(k * -1.0 / T + 23587.0 / T0) * vec3(1.0, 1.678, 3.885); }
vec3 bbn(float T) { vec3 c = bb(T, T); return c / max(c.r, max(c.g, c.b)); }
float px() { return 2.0 / min(uRes.x, uRes.y); }
// Stars on the sphere of directions: three depths, true colours, never smaller than a pixel.
vec3 stars(vec3 d, float w, float den) {
  vec3 a = abs(d), c = vec3(0.0); vec2 q; float f; if (a.x > a.y && a.x > a.z) { q = d.yz / a.x; f = d.x > 0.0 ? 1.0 : 2.0; } else if (a.y > a.z) { q = d.xz / a.y; f = d.y > 0.0 ? 3.0 : 4.0; } else { q = d.xy / a.z; f = d.z > 0.0 ? 5.0 : 6.0; }
  for (int k = 0; k < 3; k++) { float s = 26.0 * float(1 << k) * 1.3; vec2 g = q * s, i = floor(g); vec3 h = h3(vec3(i, f * 7.0 + float(k) * 31.0)), e = h3(vec3(i + 91.0, f + float(k) * 13.0)); if (e.z > den) continue; vec2 r = (g - i - 0.15 - 0.7 * h.xy) / s; float R = max(w * 0.68, 0.00035), m = pow(h.z, 16.0) * 9.0 + 0.018; c += bbn(mix(2800.0, 11000.0, e.x * e.x)) * m * exp(-dot(r, r) / (R * R)) * min(1.0, 0.00000055 / (R * R) + 0.10) * 3.0; }
  return c;
}
`;
export const COM = 'in vec2 v; out vec4 o; ' + CORE + 'vec2 uv() { return (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y); }\n';
