import { COM } from './common.js';
// The electron: |psi|^2 of real hydrogen states, coloured by phase, mixing and beating as the equation says it does.
export const ATOM = /* glsl */`${COM}
uniform sampler2D uOrb; uniform vec4 uSt; uniform vec2 uEn; uniform float uMx, uNs;
float psi(float r, float th, float s) { vec2 S = vec2(192.0, 64.0 * uNs); vec2 p = vec2(r * 191.0 + 0.5, s * 64.0 + 0.5 + clamp(th / PI, 0.0, 1.0) * 63.0) / S; return r > 1.0 ? 0.0 : textureLod(uOrb, p, 0.0).r; }
vec2 wave(vec3 p) { float r = length(p), th = acos(clamp(p.y / max(r, 1e-5), -1.0, 1.0)), ph = atan(p.z, p.x); r /= 1.12; float a = psi(r, th, uSt.x) * cos(uSt.y * ph) * cos(uMx * PI * 0.5), b = psi(r, th, uSt.z) * cos(uSt.w * ph) * sin(uMx * PI * 0.5); float wa = uEn.x * uT * 9.0, wb = uEn.y * uT * 9.0; return a * vec2(cos(wa), -sin(wa)) + b * vec2(cos(wb), -sin(wb)); }
void main() {
  vec2 q = uv(); float Dc = 3.5 * exp(-max(uU, -0.4) * 4.4), az = 0.5 + uT * 0.05 + uU * 0.8 + uLook.x * 1.5, el = 0.42 + 0.25 * sin(uU * 2.0) + uLook.y; vec3 ro = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)) * Dc, f = normalize(-ro), r = normalize(cross(f, vec3(0, 1, 0))), up = cross(r, f), rd = normalize(f * 1.9 + r * q.x + up * q.y);
  float gain = mix(0.10, 1.0, smoothstep(0.15, 2.4, Dc)), b = dot(ro, rd), c = dot(ro, ro) - 1.21, h = b * b - c; vec3 col = vec3(0.0); float T = 1.0;
  if (h > 0.0) {
    h = sqrt(h); float t0 = max(-b - h, 0.0), t1 = -b + h; const int M = STEPS; float dt = (t1 - t0) / float(M), t = t0 + dt * dith(gl_FragCoord.xy);
    for (int i = 0; i < M; i++) {
      vec3 p = ro + rd * t; vec2 w = wave(p); float d = dot(w, w); d = pow(d, 0.62); float r2 = length(p);
      float ph = w.x / max(length(w), 1e-4); vec3 cA = vec3(1.0, 0.42, 0.10), cB = vec3(0.10, 0.50, 0.95); float ps = w.y / max(length(w), 1e-4); vec3 k = (cA * max(ph, 0.0) + cB * max(-ph, 0.0) + vec3(0.72, 0.10, 0.30) * max(ps, 0.0) + vec3(0.05, 0.62, 0.62) * max(-ps, 0.0)) / (abs(ph) + abs(ps) + 1e-3) * 1.15; k = mix(k, vec3(1.0, 0.86, 0.70), smoothstep(0.45, 1.0, d) * 0.45);
      vec2 w2 = wave(p * 0.96 + vec3(-0.02, 0.035, 0.01)); float d2 = pow(dot(w2, w2), 0.62), sh = sat(0.55 + (d - d2) * 5.0);
      float a = d * d * 5.4 + d * 0.9; a *= mix(0.45, 1.0, gain); float s = smoothstep(0.015, 0.30, d); col += T * k * a * dt * (0.45 + 1.9 * sh) * (0.9 + 1.4 * uHold) * 0.85 * (0.35 + 0.65 * gain); T *= exp(-a * dt * 0.85 * s);
      vec3 ce = floor(p * 74.0 / max(Dc * 0.45, 0.14)), hh = h3(ce + floor(uT * 5.0 + h3(ce).x * 7.0) * 17.0); if (hh.x < d * 0.10) { col += T * (k * 1.25 + 0.12) * 1.2 * dt * 24.0 * smoothstep(0.0, 0.15, d) * gain; }
      t += dt;
    }
  }
  vec2 e = q; float l = length(e); float rr = 0.0052 / Dc * 1.9; col += T * (vec3(1.0, 0.80, 0.55) * 7.0 * exp(-l * l / (rr * rr + 0.000006)) * sat(0.25 + 0.6 * uU + smoothstep(1.2, 0.1, Dc)) + vec3(1.0, 0.45, 0.16) * 0.030 / (l * l * 40.0 + 0.02) * smoothstep(1.1, 0.05, Dc));
  vec3 bg = vec3(0.0025, 0.0045, 0.008) * (1.0 + 0.8 * fbm(vec3(q * 0.9, uT * 0.03), 3)); o = vec4(col + bg * T, 1.0);
}`;
