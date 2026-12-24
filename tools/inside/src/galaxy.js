import { COM } from './common.js';
const LP = 'const float L0 = -6.9, L1 = 0.62, W = 3.1; ';
// The pattern of a spiral galaxy in log-polar space, computed once: arms, young stars, glowing gas, dust.
export const GALBAKE = /* glsl */`${COM}${LP}
float arms(float ph) { return 0.5 + 0.5 * cos(ph); }
void main() { float th = (v.x * 0.5 + 0.5) * 2.0 * PI, lr = mix(L0, L1, v.y * 0.5 + 0.5), r = exp(lr); vec2 w = vec2(cos(th), sin(th)); vec3 q = vec3(w * 1.9, lr * 3.4 + 5.0);
  float n1 = fbm(q * 1.0, 4), n2 = fbm(q * vec3(3.1, 3.1, 4.6) + 3.0, 7), n3 = fbm(q * vec3(1.7, 1.7, 2.6) + 11.0, 6); float ph = 2.0 * th + n1 * 2.3 + n2 * 0.55; float a = pow(arms(ph), 3.0), a2 = pow(arms(ph * 1.5 + 1.0 + n1 * 2.0), 5.0) * 0.55 * smoothstep(0.22, 0.7, r); a = max(a, a2);
  float cl = smoothstep(-0.12, 0.62, n2 + 0.25 * n3), yng = a * cl * cl * (0.6 + 2.2 * smoothstep(0.25, 0.6, n2)); float hn = fbm(q * vec3(6.0, 6.0, 9.0) + 21.0, 4), hii = smoothstep(0.20, 0.52, hn) * smoothstep(0.10, 0.8, a) * cl;
  float dl = pow(arms(ph + 1.25), 3.0) + 0.55 * pow(arms(ph * 2.0 + 2.0 + n3 * 5.0), 6.0), fil = rid(q * vec3(2.2, 2.2, 3.4) + 9.0 + n2 * 0.5, 7); float du = (dl * 1.35 + 0.10) * pow(sat(fil * 1.25), 3.0) * 2.0; o = vec4(a, yng, hii, du); }`;
export const GALAXY = /* glsl */`${COM}${LP}
uniform sampler2D uGal;
vec4 pat(vec2 p, float r) { float lr = log(r), th = atan(p.y, p.x) + lr * W + uT * 0.03; return textureLod(uGal, vec2(th / (2.0 * PI), (lr - L0) / (L1 - L0)), 0.0); }
void main() {
  vec2 q = uv(); float u = max(uU, -0.4), D = 3.1 * exp(-u * 4.3), az = 0.4 + u * 0.7 + uLook.x * 1.3, el = clamp(mix(0.92, 0.36, smoothstep(0.0, 1.0, u)) + uLook.y * 0.8, 0.07, 1.5); vec3 ro = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)) * D, f = normalize(-ro), rr = normalize(cross(f, vec3(0.28, 1, 0))), up = cross(rr, f), rd = normalize(f * 1.75 + rr * q.x + up * q.y);
  vec3 col = vec3(0.0), T = vec3(1.0); float ex = 1.0 / (1.0 + 0.16 / D), tp = -ro.y / rd.y, rp = tp > 0.0 ? length((ro + rd * tp).xz) : 9.0, H = 0.050 * min(rp, 1.5) + 0.0010; 
  float t0 = (H - ro.y) / rd.y, t1 = (-H - ro.y) / rd.y; if (t0 > t1) { float x = t0; t0 = t1; t1 = x; } t0 = max(t0, 0.0); t1 = min(t1, tp + D * 3.0);
  if (t1 > t0 && rp < 2.4) { const int M = GSTEPS; float dt = (t1 - t0) / float(M), t = t0 + dt * dith(gl_FragCoord.xy), L = min(dt / H, 0.5); vec4 k0 = vec4(0.0);
    for (int i = 0; i < M; i++) { vec3 p = ro + rd * t; float r = max(length(p.xz), 1e-4), y = p.y / H, z = exp(-y * y * 3.0), ed = smoothstep(1.62, 0.55, r + 0.12 * sin(atan(p.z, p.x) * 3.0)); vec4 k = pat(p.xz, r); k0 = k;
      vec3 e = vec3(1.0, 0.54, 0.24) * (0.30 * exp(-r * 4.2) + 0.016 / (r + 0.008)) * (0.18 + 0.95 * k.x) + vec3(0.24, 0.48, 1.0) * k.y * 3.4 * exp(-r * 1.25) * smoothstep(0.05, 0.42, r) + vec3(1.0, 0.14, 0.24) * k.z * 2.6 * smoothstep(0.10, 0.36, r) * exp(-r * 0.9); vec3 ab = k.w * exp(-y * y * 9.0) * vec3(0.60, 1.0, 1.60) * 5.0 * smoothstep(1.5, 0.8, r);
      col += T * e * z * ed * L * 0.95 * ex; T *= exp(-ab * L * ed); t += dt; } }
  float b = length(cross(ro, rd)); col += vec3(1.0, 0.66, 0.36) * (0.015 / (b + 0.05 * D + 0.002) * exp(-b * 5.0) + 0.55 * exp(-b * b / (0.0008 * D * D))) * ex * mix(T, vec3(1.0), 0.3); vec3 st = vec3(0.0);
  if (tp > 0.0 && rp < 1.7) { vec2 p = (ro + rd * tp).xz; vec4 k = pat(p, max(rp, 1e-4)); vec2 g = p / D * 90.0; float S = exp2(floor(log2(D))); for (int j = 0; j < 2; j++) { float s = 70.0 / S * float(1 + j); vec2 i = floor(p * s); vec3 h = h3(vec3(i, 50.0 + float(j))); vec2 fr = (p * s - i - 0.2 - 0.6 * h.xy); st += mix(vec3(1.0, 0.7, 0.45), vec3(0.65, 0.82, 1.2), k.y) * exp(-dot(fr, fr) * 260.0) * pow(h.z, 10.0) * (0.3 + 2.0 * k.x) * smoothstep(1.5, 0.6, rp); } col += st * T * 0.9; }
  col += T * stars(rd, px() / 1.75, 0.16) * 0.7 + T * vec3(0.0016, 0.0024, 0.005);
  for (int i = 0; i < 9; i++) { vec3 h = h3(vec3(i, 71, 5)), g = h3(vec3(i, 72, 6)); vec3 gd = normalize(vec3(h.x * 2.6 - 1.3, h.y * 1.6 - 0.8, -1.0)); gd = normalize(rr * gd.x + up * gd.y - f * gd.z); vec3 dd = rd - gd; vec2 l = rot(g.x * 6.28) * vec2(dot(dd, rr), dot(dd, up)); l.y *= 1.5 + 3.0 * g.y; float R = 0.004 + 0.009 * g.z; col += T * mix(vec3(1.0, 0.7, 0.45), vec3(0.6, 0.8, 1.1), g.y) * 0.26 * exp(-length(l) / R * 2.2) * smoothstep(0.4, 0.0, u); }
  o = vec4(max(col * (1.0 + 0.6 * uHold), 0.0), 1.0);
}`;
