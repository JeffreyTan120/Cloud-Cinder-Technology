import { COM } from './common.js';
// A star whose surface boils at every scale, with a small dark world crossing in front of it.
export const STAR = /* glsl */`${COM}
const vec3 PP = vec3(0.34, 0.16, 2.1); const float PR = 0.018;
float gran(vec3 n, float s, float k) { vec3 p = n * s; vec3 w = vec3(ns(p * 0.8 + uT * 0.05), ns(p * 0.8 + 5.0), ns(p * 0.8 + 9.0 - uT * 0.04)) * 0.45; float a = N(p + w + vec3(0, 0, uT * 0.10)).z, b = N(p * 2.3 + w * 2.0 + 3.0 - vec3(uT * 0.15, 0, 0)).z; return 1.0 - smoothstep(0.20, 0.86, a) * 1.15 + 0.22 * (0.5 - b); }
void main() {
  vec2 q = uv(); float u = max(uU, -0.4), Dp = 15.0 * exp(-u * 5.55), az = uLook.x * 1.1 + 0.10 * (1.0 - u), el = uLook.y; vec3 dr = normalize(vec3(sin(az) - 0.05, sin(el) + 0.03, cos(az) * cos(el))), ro = PP + dr * Dp, ta = mix(PP, vec3(0.0, 0.05, 0.0), smoothstep(1.0, 8.0, Dp) * 0.92), f = normalize(ta - ro), rr = normalize(cross(f, vec3(0.05, 1, 0))), up = cross(rr, f), rd = normalize(f * 2.0 + rr * q.x + up * q.y);
  float b = dot(ro, rd), c2 = dot(ro, ro), h = b * b - c2 + 1.0; vec3 col = vec3(0.0); float th = 0.0;
  if (h > 0.0) {
    float t = -b - sqrt(h); vec3 n = ro + rd * t; n.xz *= rot(uT * 0.012); vec3 n0 = ro + rd * t; float mu = sat(dot(n0, -rd)); float s = 26.0 / max(t / 14.0, 0.02), k = log2(max(s, 1.0)), k0 = floor(k), fk = k - k0; fk = smoothstep(0.0, 1.0, fk); float g = mix(gran(n, exp2(k0), k0), gran(n, exp2(k0 + 1.0), k0 + 1.0), fk), g2 = gran(n, 9.0, 0.0);
    float la = n.y, band = exp(-pow((abs(la) - 0.32) / 0.22, 2.0)), sp = fbm(n * 2.6 + 1.7, 6) * band, sf = rid(n * 14.0, 4); float um = smoothstep(0.25, 0.36, sp + 0.02 * sf), pen = smoothstep(0.17, 0.27, sp + 0.05 * sf) - um * 0.4, pl = smoothstep(0.02, 0.30, fbm(n * 3.2 + vec3(0, 0, uT * 0.02) + 7.0, 6) + 0.05) * (0.4 + band);
    float Tm = 2380.0 + 420.0 * (g - 0.5) + 150.0 * (g2 - 0.5) + 330.0 * pl * (0.5 + 0.7 * sf) - 640.0 * um - 260.0 * pen; Tm *= 0.80 + 0.20 * pow(mu, 0.45); float fl = smoothstep(0.62, 0.95, sf) * pl; col = bb(Tm + 380.0 * fl * (0.6 + 1.2 * uHold), 2430.0) * 0.95; col *= mix(vec3(1.0, 0.62, 0.42), vec3(1.0), pow(mu, 0.35)); col += vec3(1.0, 0.32, 0.08) * pow(1.0 - mu, 5.0) * 0.7;
  } else {
    float tc = -b; vec3 c = ro + rd * tc; float l = length(c), e = l - 1.0; vec3 n = c / l; float px2 = px() / 2.0 * tc; float sp = rid(vec3(n * 26.0) + vec3(0, 0, uT * 0.12), 3); float hs = 0.010 + 0.020 * sp; float spi = smoothstep(hs + px2, hs * 0.2, e); col += bb(1900.0, 1850.0) * spi * 0.9;
    float am = smoothstep(0.05, 0.42, ns(n * 2.3 + vec3(2.0, 0.0, uT * 0.02)) + 0.35 * uHold); vec3 pq = n * 7.5 + n * e * -9.0 + vec3(ns(n * 9.0 + uT * 0.10), ns(n * 9.0 + 4.0), 0.0) * 0.7; float pr = pow(sat(rid(pq + vec3(0, uT * 0.06, 0), 5) * 1.25), 5.0) * am * smoothstep(0.34, 0.02, e) * 2.2; col += vec3(1.0, 0.24, 0.07) * pr * 1.7;
    float st = 0.45 + 0.9 * fbm(vec3(n * 3.6) + vec3(0, 0, uT * 0.012), 4) + 0.30 * ns(n * 13.0 + e * 0.4); float cor = 1.0 / pow(1.0 + e * 2.6, 4.2); col += vec3(1.0, 0.44, 0.18) * cor * 0.42 * sat(st) + vec3(1.0, 0.36, 0.12) * exp(-e * 26.0) * 0.55; col += stars(rd, px() / 2.0, 0.16) * smoothstep(0.1, 0.8, e) * 0.8;
  }
  vec3 oc = ro - PP; float bp = dot(oc, rd), hp = length(oc - rd * bp) ; float w = px() / 2.0 * Dp; if (bp < 0.0) { float m = smoothstep(PR - w, PR + w, hp), ring = exp(-max(hp - PR, 0.0) / (PR * 0.018 + w * 0.7)) * m; col = col * m * mix(vec3(1.0), vec3(0.55, 0.68, 1.0), ring * 0.8) + vec3(0.35, 0.62, 1.0) * ring * 0.9 * smoothstep(1.2, 0.15, Dp); }
  o = vec4(max(col, 0.0), 1.0);
}`;
