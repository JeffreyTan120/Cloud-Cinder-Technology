import { COM } from './common.js';
export const GASBAKE = /* glsl */`${COM}
void main() { float th = (v.x * 0.5 + 0.5) * 2.0 * PI, r = mix(2.5, 14.0, v.y * 0.5 + 0.5); vec2 d = vec2(cos(th), sin(th)); vec4 k; for (int i = 0; i < 2; i++) { float s = float(i) * 5.0, wa = fbm(vec3(d * 1.3, r * 0.5 + s), 4); float n = fbm(vec3(d * 1.5, r * 1.5 + s + wa * 1.6), 7), m = fbm(vec3(d * 3.2 + 7.0, r * 5.0 + s + wa * 3.0), 6), l = rid(vec3(d * 2.2, r * 2.6 + s + wa * 2.0), 6); k[i] = sat(0.34 + 0.85 * n + 0.55 * m + 0.32 * (l - 0.45)); } o = k; }`;
// A black hole without a trick: every ray follows the geodesic of Schwarzschild's metric; speed and gravity shift the disc's light.
export const HOLE = /* glsl */`${COM}
uniform sampler2D uGas;
float gas(vec3 p, float r) { float om = sqrt(0.5 / (r * r * r)), P = 26.0, s = 0.0, th = atan(p.z, p.x); for (int k = 0; k < 2; k++) { float ph = fract(uT / P + 0.5 * float(k)), a = th - om * ((ph - 0.5) * P) * 3.0; vec4 g = textureLod(uGas, vec2(a / (2.0 * PI), (r - 2.5) / 11.5), 0.0); s += (1.0 - abs(2.0 * ph - 1.0)) * (k == 0 ? g.x : g.y); } return s; }
vec3 sky(vec3 d) { d.xy *= rot(0.35); float b = exp(-d.y * d.y * 12.0), n = fbm(d * 3.0 + 4.0, 5), du = smoothstep(0.25, 0.75, rid(d * 2.6, 5) + 0.3 * n) * exp(-d.y * d.y * 40.0); return stars(d, px() / 1.7, 0.10 + 0.16 * b) * 1.3 + vec3(0.95, 0.60, 0.36) * b * 0.070 * sat(0.45 + 1.7 * n) * (1.0 - 0.9 * du) + vec3(0.0014, 0.0022, 0.0045); }
void main() {
  vec2 q = uv(); float u = max(uU, -0.4), D = 40.0 * exp(-u * 2.75) + 0.05, az = 0.5 + u * 1.0 + uLook.x * 1.5, el = mix(0.26, 0.13, smoothstep(0.0, 0.8, u)) + uLook.y; vec3 ro = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)) * D, f = normalize(-ro), rr = normalize(cross(f, vec3(0.16, 1, 0))), up = cross(rr, f), rd = normalize(f * 1.7 + rr * q.x + up * q.y);
  vec3 p = ro, er = ro / D; float cr = dot(rd, er); vec3 v = er * cr + (rd - er * cr) / sqrt(1.0 - 1.0 / D); vec3 L = cross(p, v); float h2 = dot(L, L); vec3 col = vec3(0.0); float T = 1.0, j = dith(gl_FragCoord.xy); bool gone = false; const float R0 = 3.0, R1 = 13.5;
  if (h2 > 420.0) { col = sky(rd); o = vec4(col, 1.0); return; }
  if (D > 18.0) { float bq = dot(p, v), c = dot(p, p) - 256.0, h = bq * bq - dot(v, v) * c; if (h > 0.0) { float t = (-bq - sqrt(h)) / dot(v, v); if (t > 0.0) p += v * t; } }
  for (int i = 0; i < HSTEPS; i++) {
    float r2 = dot(p, p), r = sqrt(r2); if (r < 1.02) { gone = true; break; } if (r > 17.0 && dot(p, v) > 0.0) break; float hh = 0.028 * r + 0.035 * smoothstep(3.0, 6.0, r), ay = abs(p.y), ds = 0.13 * r; if (r < R1 + 2.0 && r > 2.6) ds = min(ds, 0.6 * hh + 0.55 * max(ay - hh * 1.6, 0.0)); if (i == 0) ds *= j;
    vec3 a = -1.5 * h2 * p / (r2 * r2 * r), v1 = v + a * ds * 0.5, pn = p + v1 * ds; float rn2 = dot(pn, pn); v = v1 - 1.5 * h2 * pn / (rn2 * rn2 * sqrt(rn2)) * ds * 0.5; 
    if (ay < hh * 2.4 && r > R0 * 0.96 && r < R1) { float rc = length(p.xz), z = p.y / hh, de = exp(-z * z * 1.6) * smoothstep(R0, R0 * 1.10, rc) * smoothstep(R1, R1 * 0.50, rc); if (de > 0.004) {
      float g0 = gas(p, rc), om = sqrt(0.5 / (rc * rc * rc)), g = sqrt(max(1.0 - 1.5 / rc, 0.02)) / (1.0 - om * L.y) / sqrt(1.0 - 1.0 / D); de *= 0.02 + 2.4 * g0 * g0 * g0; float x = pow(R0 / rc, 0.75) * g * (1.0 + 0.12 * uHold); vec3 e = bbn(clamp(5200.0 * x * (0.80 + 0.35 * g0), 900.0, 12000.0)) * pow(x, 2.6) * 4.6 * (0.35 + 1.1 * g0); float od = de * ds * 3.0; col += T * e * (1.0 - exp(-od)); T *= exp(-od * 0.8); if (T < 0.01) break; } }
    p = pn;
  }
  if (!gone && T > 0.01) col += T * sky(normalize(v)); o = vec4(max(col, 0.0), 1.0);
}`;
