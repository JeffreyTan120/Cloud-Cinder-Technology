import { COM } from './common.js';
// Six protons and six neutrons, then the inside of one: three quarks held by strings of glue in a boiling sea.
export const QUARKS = /* glsl */`${COM}
uniform vec4 uNu[12]; uniform vec3 uQk[3]; float Dc, id_;
float map(vec3 p) { float d = 1e3; id_ = 0.0; for (int i = 0; i < 12; i++) { vec3 q = p - uNu[i].xyz; float s = length(q) - 0.60; if (s < 0.25) s += 0.020 * ns(q * 4.0 + uNu[i].w * 11.0 + uT * 0.5); if (s < d) id_ = float(i); float h = max(0.05 - abs(d - s), 0.0) / 0.05; d = min(d, s) - h * h * 0.0125; } return d; }
vec3 nor(vec3 p, float e) { vec2 k = vec2(1, -1); return normalize(k.xyy * map(p + k.xyy * e) + k.yyx * map(p + k.yyx * e) + k.yxy * map(p + k.yxy * e) + k.xxx * map(p + k.xxx * e)); }
float sg(vec3 p, vec3 a, vec3 b, out float h) { vec3 q = p - a, c = b - a; h = sat(dot(q, c) / dot(c, c)); return length(q - c * h); }
void main() {
  vec2 q = uv(); Dc = 7.6 * exp(-max(uU, -0.4) * 3.7) + 0.02; float in_ = smoothstep(2.6, 1.15, Dc); float az = 0.35 * sin(uT * 0.11) + uLook.x * 1.2 * mix(1.0, 1.5, in_) + 0.5 * uU, el = 0.12 + uLook.y;
  vec3 ro = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)) * Dc, ta = vec3(0.0, 0.0, -1.0 * smoothstep(2.0, 7.0, Dc)); ro += ta; vec3 f = normalize(ta - ro), r = normalize(cross(f, vec3(0, 1, 0))), up = cross(r, f), rd = normalize(f * 1.9 + r * q.x + up * q.y);
  vec3 col = vec3(0.0025, 0.0035, 0.0065) + vec3(0.9, 0.36, 0.10) * 0.10 * exp(-dot(q, q) * 1.2) * smoothstep(9.0, 4.0, Dc); float t = max(0.0, Dc - 1.5), hit = 0.0, gl = 0.0;
  if (in_ < 1.0) {
    for (int i = 0; i < 72; i++) { float d = map(ro + rd * t); if (d < 0.0015 * t + 0.0005) { hit = 1.0; break; } gl += exp(-d * 9.0) * min(d, 0.2); t += d * 0.9; if (t > 14.0) break; }
    if (hit > 0.5) {
      vec3 p = ro + rd * t, n = nor(p, 0.014); map(p); float k = id_, w = uNu[int(k)].w; vec3 c = p - uNu[int(k)].xyz; float pr = step(0.5, fract(k * 0.5 + 0.25)), nv = sat(dot(n, -rd)); 
      vec3 wq = c * 2.6 + vec3(N(c * 2.2 + vec3(0, uT * 0.25, w * 5.0)).xy, 0.0) * 1.1; float sw = rid(wq + w * 7.0 + vec3(0, 0, uT * 0.22), 4); vec3 hot = mix(vec3(0.10, 0.34, 0.75), vec3(1.0, 0.36, 0.08), pr), pale = mix(vec3(0.62, 0.86, 1.1), vec3(1.0, 0.78, 0.50), pr);
      float ao = sat(0.15 + map(p + n * 0.5) / 0.42); vec3 L = normalize(vec3(-0.45, 0.8, 0.5)); 
      col = hot * (0.05 + 1.35 * pow(sw, 3.0)) * (0.35 + 0.65 * nv) + pale * pow(sw, 7.0) * 2.2 + hot * 0.65 * pow(1.0 - nv, 2.6) * (0.4 + ao) + vec3(0.8, 0.9, 1.1) * (0.10 * sat(dot(n, L)) + 0.55 * pow(sat(dot(reflect(rd, n), L)), 40.0)) * ao; col *= 0.25 + 0.75 * ao;
    }
    col += vec3(1.0, 0.45, 0.16) * gl * 0.16; 
  }
  if (in_ > 0.0) {
    float b = dot(ro, rd), h = b * b - dot(ro, ro) + 0.52 + uHold * 0.9; vec3 v3 = vec3(0.0015, 0.0025, 0.006); float T = 1.0;
    if (h > 0.0) { h = sqrt(h); float t0 = max(-b - h, 0.0), t1 = -b + h; const int M = STEPS; float dt = (t1 - t0) / float(M); t = t0 + dt * dith(gl_FragCoord.xy); vec3 J = (uQk[0] + uQk[1] + uQk[2]) / 3.0;
      for (int i = 0; i < M; i++) { vec3 p = ro + rd * t; vec4 n = N(p * 4.6 + vec3(0, 0, uT * 0.6)); vec3 w = p + n.xyx * vec3(0.045, 0.045, -0.040) + N(p * 13.0 - uT * 0.9).yxy * 0.012; vec3 e = vec3(0.0);
        for (int k = 0; k < 3; k++) { vec3 c = k == 0 ? vec3(1.0, 0.16, 0.07) : k == 1 ? vec3(0.10, 0.85, 0.42) : vec3(0.14, 0.38, 1.0); float hh, d = sg(w, J, uQk[k], hh), dq = length(p - uQk[k]); float R = 0.018 + 0.008 * sin(hh * 9.0 - uT * 5.0); e += mix(vec3(1.0, 0.86, 0.66), c, smoothstep(0.15, 0.95, hh)) * (exp(-d * d / (R * R)) * 8.0 + 0.0024 / (d * d + 0.0012) * exp(-d * 9.0)); e += c * (0.0075 / (dq * dq + 0.0007) * exp(-dq * 7.5)) + vec3(1.0) * 26.0 * exp(-dq * dq * 1500.0); }
        float s = rid(p * 3.4 + vec3(uT * 0.13, 0, 0) + n.xyx * 0.4, 3), sh = smoothstep(0.76, 0.30, length(p)); e += (vec3(0.05, 0.10, 0.30) + vec3(0.65, 0.28, 0.08) * smoothstep(0.35, 0.95, n.z)) * pow(s, 7.0) * 3.4 * sh; col = col; v3 += T * e * dt * 1.55; T *= exp(-dt * (0.25 + 0.6 * s) * sh); t += dt; }
    }
    float l = length(q); v3 += vec3(1.0, 0.86, 0.70) * smoothstep(0.22, 0.02, Dc) * (0.6 + 5.0 * exp(-l * l * 2.0)); col = mix(col, v3 * smoothstep(0.045, 0.16, Dc), in_);
  }
  o = vec4(max(col, 0.0), 1.0);
}`;
