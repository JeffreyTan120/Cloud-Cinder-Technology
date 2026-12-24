import { COM } from './common.js';
// Charcoal is stacked sheets of graphene: a hexagonal net of atoms, one atom thick, 0.142 nm from atom to atom.
export const CARBON = /* glsl */`${COM}
float Y;
vec2 tri(vec2 p) { const vec2 s = vec2(1.7320508, 3.0); vec2 a = p - s * floor(p / s + 0.5), b = p - s * 0.5 - s * floor((p - s * 0.5) / s + 0.5); return dot(a, a) < dot(b, b) ? a : b; }
vec2 f3(vec2 p) { p.x = abs(p.x); float k = dot(p, vec2(-0.5, 0.8660254)); if (k < 0.0) p -= 2.0 * k * vec2(-0.5, 0.8660254); return p; }
float seg(vec3 p) { p.y -= clamp(p.y, 0.0, 0.52); return length(p); }
float gA;
float sheet(vec3 p, float id, float R) {
  vec3 p0 = p; float a = id * 0.23 + 0.0; p.xz *= rot(a); if (mod(id, 2.0) > 0.5) p.z += 1.0; vec3 wv = vec3(sin(p.x * 1.1 + uT * 2.1 + id) * sin(p.z * 0.9 - uT * 1.7), sin(p.z * 1.2 - uT * 1.9 + id * 2.0) * sin(p.x * 0.8 + uT * 2.3), 0.0) * 0.045; p.xz += wv.xy; 
  vec2 A = tri(p.xz), B = tri(p.xz - vec2(0.0, 1.0)); float cut = 0.0; if (R > 0.0) { vec2 ca = p.xz - A, cb = p.xz - B; if (dot(ca, ca) < R * R) cut += 1.0; if (dot(cb, cb) < R * R) cut += 2.0; } float dA = cut == 1.0 || cut == 3.0 ? 0.95 : length(vec3(A, p.y)), dB = cut >= 2.0 ? 0.95 : length(vec3(B, p.y)); vec2 fa = f3(A), fb = f3(vec2(B.x, -B.y)); float bo = min(cut == 1.0 || cut == 3.0 ? 0.6 : seg(vec3(fa.x, fa.y, p.y)), cut >= 2.0 ? 0.6 : seg(vec3(fb.x, fb.y, p.y))) - 0.085, at = min(dA, dB); gA = at; at -= 0.29;
  float h = sat(0.5 + 0.5 * (bo - at) / 0.13); return mix(bo, at, h) - 0.13 * h * (1.0 - h);
}
float map(vec3 p) {
  float rr = dot(p.xz, p.xz); p.y += 0.5 * sin(p.x * 0.17 + 0.6) * sin(p.z * 0.21 + 1.1) * smoothstep(0.5, 60.0, rr) + 0.14 * sin(p.x * 0.55 + uT * 0.4) * sin(p.z * 0.47 - uT * 0.33) * smoothstep(0.2, 9.0, rr);
  float id = floor(p.y / 2.36 + 0.5); id = max(id, -40.0); float y = p.y - id * 2.36; float d = sheet(vec3(p.x, y, p.z), id, id > 0.5 ? 2.2 + 3.9 * id : 0.0);
  float od = 2.36 - abs(y) - 0.33; return min(d, max(od, 0.12));
}
vec3 nor(vec3 p, float e) { vec2 k = vec2(1, -1); return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e)); }
vec3 sky(vec3 d) { float b = sat(-d.y * 0.5 + 0.5); vec3 c = mix(vec3(0.030, 0.050, 0.085), bb(1500.0, 1500.0) * 0.9, b * b * b); c += vec3(0.55, 0.75, 1.0) * 1.6 * smoothstep(0.80, 0.98, dot(d, normalize(vec3(-0.5, 0.75, 0.3)))); return c; }
void main() {
  vec2 q = uv(); Y = 21.0 * exp(-max(uU, -0.4) * 3.05) + 0.0; float tl = 0.95 * smoothstep(0.4, 9.0, Y) + 0.42 * (1.0 - smoothstep(0.4, 9.0, Y)); float az = 0.6 + uU * 0.9 + uLook.x * 1.4; tl += uLook.y * 0.5;
  vec3 ro = vec3(sin(az) * sin(tl), cos(tl), cos(az) * sin(tl)) * Y; float Ro = length(ro.xz); vec3 ta = vec3(0.0), f = normalize(ta - ro), r = normalize(cross(f, vec3(sin(az + PI), 0.35, cos(az + PI)))), up = cross(r, f), rd = normalize(f * 1.75 + r * q.x + up * q.y);
  float t = 0.02 * dith(gl_FragCoord.xy), g = 0.0, hit = 0.0, pxl = px() * 0.4; for (int i = 0; i < 120; i++) { vec3 p = ro + rd * t; float d = map(p); if (d < pxl * t + 0.0006) { hit = 1.0; break; } g += exp(-gA * 4.2) * min(d, 0.3) / (1.0 + t * 0.03); t += d * 0.80; if (t > 60.0) break; }
  float pool = 0.5 + 0.9 * fbm(vec3(ro.xz * 0.05 + rd.xz * 2.4, uT * 0.08), 3); vec3 fogc = bb(1290.0 + 210.0 * pool + 120.0 * uHold, 1500.0) * (0.10 + 0.95 * pow(sat(-rd.y), 1.5)) + vec3(0.010, 0.014, 0.024), col = fogc;
  if (hit > 0.5) {
    vec3 p = ro + rd * t, n = nor(p, max(0.001 * t, 0.0008)), R = reflect(rd, n); float fr = 0.05 + 0.95 * pow(1.0 - sat(dot(n, -rd)), 5.0), ao = sat(0.25 + map(p + n * 0.35) / 0.42); vec3 L = normalize(vec3(-0.5, 0.75, 0.3));
    float w = exp(-pow(length(p.xz) - fract(uT * 0.18) * 26.0, 2.0) * 0.8) * exp(-fract(uT * 0.18) * 2.2); vec3 base = vec3(0.022, 0.025, 0.030);
    col = base * (vec3(0.75, 0.90, 1.15) * 1.7 * sat(dot(n, L)) * ao + bb(1450.0, 1500.0) * 3.2 * sat(0.35 - 0.65 * n.y) * (0.45 + 0.55 * ao)) + sky(R) * fr * ao * 0.9 + bb(1550.0, 1500.0) * 0.18 * pow(sat(1.0 - dot(n, -rd)), 2.5) * (0.5 - 0.5 * n.y); vec3 L2 = normalize(vec3(0.8, 0.35, -0.5)); col += vec3(0.30, 0.55, 1.0) * (0.9 * pow(sat(dot(R, L2)), 30.0) + 0.16 * pow(sat(1.0 - dot(n, -rd)), 3.0) * sat(n.y + 0.3)) * ao; col += bb(1700.0, 1500.0) * w * (0.10 + 0.9 * uHold) * 0.6;
    col = mix(fogc, col, exp(-t * 0.040 - t * t * 0.0009));
  }
  col += mix(bb(1520.0, 1500.0), vec3(0.45, 0.75, 1.1), 0.35 * sat(rd.y * 0.5 + 0.5)) * g * 0.045 * (1.0 + 2.0 * uHold); o = vec4(max(col, 0.0), 1.0);
}`;
