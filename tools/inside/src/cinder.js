import { COM } from './common.js';
// A piece of burning charcoal: checked by the heat, white with ash, breathing.
export const CINDER = /* glsl */`${COM}
float D, Fi = 0.0;
float wob(float y) { return 0.11 * sin(y * 2.3 + 0.7 * sin(y * 4.1)) + 0.02 * sin(y * 17.0) + 0.006 * sin(y * 61.0); }
float body(vec3 p) { vec3 q = p - vec3(0.10, -0.02, -0.98); q.xy *= rot(0.16); q = abs(q) - vec3(1.30, 0.62, 0.60); return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - 0.34 - 0.17 * ns(p * 1.05 + 5.2) - 0.050 * ns(p * 3.3); }
vec2 map(vec3 p) {
  float b = body(p); if (b > 0.30) return vec2(b - 0.12, 0.0); float dp = max(-b, 0.0); vec3 e = vec3(ns(p * 1.6 + 1.0), ns(p * 1.6 + 4.7), ns(p * 1.9 + 8.1));
  vec3 w = p * vec3(1.55, 2.3, 1.7) + 0.34 * e + vec3(0.5, 0.63, 0.31); w.x += floor(w.y) * 0.43; w.z += floor(w.y) * 0.31; vec3 f = min(fract(w), 1.0 - fract(w)) / vec3(1.55, 2.3, 1.7);
  float k = 0.030 * (1.0 + 1.1 * e.x) * (1.0 - sat(dp * 1.3)), c = min(f.x, min(f.y, f.z)) - k; vec3 w2 = p * 5.1 + 0.5 * e.zxy; w2.x += floor(w2.y) * 0.37; vec3 f2 = min(fract(w2), 1.0 - fract(w2)) / 5.1; c = min(c, min(f2.x, f2.y) - 0.006 * (1.0 - sat(dp * 7.0)) * smoothstep(-0.25, 0.3, e.y));
  float m = abs(p.x - wob(p.y)) - 0.060 * exp(-abs(p.y) * 0.8) * (1.0 - 0.45 * sat(dp * 0.9)); c = min(c, m);
  float d = -(-b + c - sqrt((b + c) * (b + c) + 0.0004)) * 0.5; d = max(b, -c) + 0.004; 
  if (d > 0.05 + 0.02 * D) return vec2(d - 0.012, dp); d -= 0.016 * fbm(p * 7.0, 3) + 0.004 * ns(p * 41.0); if (Fi > 0.5) d -= 0.0016 * ns(p * 130.0) + 0.0007 * ns(p * 410.0); return vec2(d, dp);
}
vec3 nor(vec3 p, float e) { vec2 k = vec2(1, -1); return normalize(k.xyy * map(p + k.xyy * e).x + k.yyx * map(p + k.yyx * e).x + k.yxy * map(p + k.yxy * e).x + k.xxx * map(p + k.xxx * e).x); }
float heat(vec3 p) { float n = fbm(p * 0.9 + vec3(0.0, uT * 0.10, uT * 0.06), 3), br = 0.5 + 0.5 * sin(uT * 0.7 + p.x * 1.3 + n * 5.0); return 0.62 + 0.75 * n + 0.16 * br + uHold * 0.55; }
void main() {
  vec2 q = uv(); D = 3.7 * (1.0 + 0.34 * smoothstep(1.0, 0.6, uRes.x / uRes.y) * exp(-max(uU, 0.0) * 9.0)) * exp(-max(uU, -0.3) * 6.0); float far = sat(D * 0.4); vec3 ta = vec3(0.0, 0.0, 0.0), ro = vec3(sin(uLook.x * 0.8 + 0.42 * far) * D, (0.16 + uLook.y * 0.5) * D, cos(uLook.x * 0.8 + 0.42 * far) * D) ; ro.z -= 0.55 * smoothstep(1.2, 0.0, D);
  ta.z = -0.55 * smoothstep(1.2, 0.0, D) - 0.4; vec3 f = normalize(ta - ro), r = normalize(cross(f, vec3(0, 1, 0))), up = cross(r, f), rd = normalize(f * 2.1 + r * q.x + up * q.y);
  float t = max(0.0, length(ro - vec3(0, 0, -1)) - 2.3), hit = 0.0, deep = 0.0; vec2 m = vec2(0.0); float pxl = px() * 0.35; for (int i = 0; i < 84; i++) { m = map(ro + rd * t); if (m.x < pxl * t + 0.0002 + 0.0012 * float(i > 56)) { hit = 1.0; break; } deep = max(deep, m.y); t += m.x * 0.80; if (t > 9.0) break; }
  vec3 col = vec3(0.0); 
  vec2 s = q + vec2(uLook.x, uLook.y) * -0.5; float bed = fbm(vec3(s * vec2(1.1, 2.2), uT * 0.05), 3); col += bb(1150.0 + 380.0 * bed, 1500.0) * exp(-max(0.0, s.y + 0.95 + 0.2 * bed) * 3.4) * 0.55 + vec3(0.006, 0.008, 0.013) * (1.0 + s.y * 0.6);
  for (int i = 0; i < 16; i++) { vec3 h = h3(vec3(i, 3, 9)), g = h3(vec3(i, 5, 2)); vec2 c = vec2((h.x * 2.0 - 1.0) * 1.9, -1.05 + h.y * h.y * 1.3) ; c += 0.02 * vec2(sin(uT * 0.3 + g.x * 9.0), cos(uT * 0.4 + g.y * 9.0)); float R = 0.05 + 0.13 * h.z, l = length(s - c) / R; col += bb(1250.0 + 450.0 * g.x, 1500.0) * (0.05 + 0.13 * g.y) * (0.75 + 0.25 * sin(uT * (0.5 + g.z) + g.x * 40.0)) * (smoothstep(1.0, 0.90, l) * (0.55 + 0.45 * smoothstep(0.6, 0.97, l))); }
  col = mix(col, bb(1130.0 + 130.0 * sat(uU * 3.0), 1500.0) * 0.8, smoothstep(0.02, 0.30, deep));
  if (hit > 0.5) {
    vec3 p = ro + rd * t; float e = max(0.0016 * min(t, 2.0), 0.00012); if (D < 0.6) Fi = 1.0; vec3 n = nor(p, e); Fi = 0.0; float dp = m.y, ao = sat(0.35 + 2.2 * map(p + n * 0.16).x / 0.16) * sat(0.4 + 1.6 * map(p + n * 0.05).x / 0.05);
    float h = heat(p), fr = fbm(p * 5.0 + 2.0, 4), ash = smoothstep(0.02, 0.30, fbm(p * 2.2 + 7.0, 3) + 0.30 * n.y + 0.10 * fr) * (1.0 - smoothstep(0.02, 0.10, dp)); vec3 alb = mix(vec3(0.016, 0.015, 0.015), vec3(0.40, 0.385, 0.37) * (0.8 + 0.9 * fr), ash);
    vec3 L1 = normalize(vec3(-0.55, 0.75, 0.55)); float sh = sat(0.5 + 4.0 * map(p + L1 * 0.22).x); vec3 li = vec3(0.42, 0.55, 0.80) * 0.60 * sat(dot(n, L1)) * sh + vec3(0.05, 0.06, 0.09) * ao * (0.6 + 0.4 * n.y) + bb(1450.0, 1500.0) * 0.55 * sat(0.3 - n.y) * ao + bb(1500.0, 1500.0) * 0.30 * pow(sat(dot(n, normalize(vec3(0.9, -0.2, -0.45)))), 2.0);
    col = alb * li + vec3(0.6, 0.7, 0.9) * 0.05 * pow(sat(dot(reflect(rd, n), L1)), 24.0) * sh * (1.0 - ash);
    float patchy = smoothstep(0.10, 0.42, fbm(p * 1.25 + vec3(0, uT * 0.03, 11.0), 3) + (h - 0.6) * 0.35) * (1.0 - 0.75 * ash); float in_ = smoothstep(0.015, 0.36, dp); float T = 780.0 + 900.0 * h * max(in_, patchy * 0.62) + 200.0 * in_ + 190.0 * fr; T = 1560.0 - 70.0 * log(1.0 + exp((1560.0 - T) / 70.0)); vec3 em = bb(T, 1500.0) * (0.75 + 1.1 * fr); col += em * max(in_, patchy * 0.55 + 0.02);
    col += bb(1480.0, 1500.0) * (0.20 + 0.3 * uHold) * exp(-abs(p.x - wob(p.y)) * 9.0) * exp(-dp * 9.0) * exp(-abs(p.y) * 1.4) * (0.4 + alb.r * 2.0);
  }
  float fn = fbm(vec3(q * 1.1, uT * 0.15), 4); vec3 fog = bb(1370.0 + 230.0 * fn, 1500.0) * 1.1; float inn = smoothstep(0.16, 0.012, D); col = mix(col, fog, inn * 0.88);
  o = vec4(max(col, 0.0), 1.0);
}`;
