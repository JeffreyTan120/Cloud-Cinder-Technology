// The only texture in the page is made here, at start, by the graphics card: tiling 3D noise (gradient, gradient, cells, billows).
export const NOISE = /* glsl */`in vec2 v; out vec4 o; uniform float uZ, uS;
uvec3 pcg(uvec3 x) { x = x * 1664525u + 1013904223u; x.x += x.y * x.z; x.y += x.z * x.x; x.z += x.x * x.y; x ^= x >> 16u; x.x += x.y * x.z; x.y += x.z * x.x; x.z += x.x * x.y; return x; }
vec3 h(ivec3 p, int m, uint s) { p = ((p % m) + m) % m; return vec3(pcg(uvec3(p) + s * 977u)) / 4294967296.0; }
float per(vec3 p, int m, uint s) { ivec3 i = ivec3(floor(p)); vec3 f = fract(p), w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); float r = 0.0;
  for (int k = 0; k < 8; k++) { ivec3 c = ivec3(k & 1, (k >> 1) & 1, k >> 2); vec3 g = normalize(h(i + c, m, s) * 2.0 - 1.0), t = mix(1.0 - w, w, vec3(c)); r += dot(g, f - vec3(c)) * t.x * t.y * t.z; } return r * 1.55; }
float wor(vec3 p, int m, uint s) { ivec3 i = ivec3(floor(p)); vec3 f = fract(p); float d = 9.0; for (int k = 0; k < 27; k++) { ivec3 c = ivec3(k % 3, (k / 3) % 3, k / 9) - 1; vec3 r = vec3(c) + h(i + c, m, s) - f; d = min(d, dot(r, r)); } return sqrt(d); }
void main() { vec3 p = vec3(gl_FragCoord.xy, uZ + 0.5) / uS * 8.0; float w0 = wor(p, 8, 5u);
  float w = 1.0 - (wor(p * 0.5, 4, 9u) * 0.55 + w0 * 0.30 + wor(p * 2.0, 16, 11u) * 0.15); o = vec4(per(p, 8, 1u), per(p, 8, 2u), w0, w); }`;
