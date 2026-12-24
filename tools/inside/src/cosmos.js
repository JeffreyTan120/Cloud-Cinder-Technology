// The young universe: a random field with the measured spectrum of matter, and the push it gives every grain (Zel'dovich).
export const CN = 64;
function fft(re, im, o, s, n, tw) {
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const a = o + i * s, c = o + j * s; let t = re[a]; re[a] = re[c]; re[c] = t; t = im[a]; im[a] = im[c]; im[c] = t; } }
  for (let L = 2; L <= n; L <<= 1) { const h = L >> 1, st = n / L; for (let i = 0; i < n; i += L) for (let k = 0; k < h; k++) { const wr = tw[k * st * 2], wi = tw[k * st * 2 + 1], a = o + (i + k) * s, b = a + h * s, xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } }
}
function* fft3(re, im) { const n = CN, tw = new Float64Array(n); for (let i = 0; i < n / 2; i++) { tw[i * 2] = Math.cos(2 * Math.PI * i / n); tw[i * 2 + 1] = Math.sin(2 * Math.PI * i / n); } for (let a = 0; a < n; a++) { for (let b = 0; b < n; b++) fft(re, im, (a * n + b) * n, 1, n, tw); yield; } for (let a = 0; a < n; a++) { for (let b = 0; b < n; b++) fft(re, im, a * n * n + b, n, n, tw); yield; } for (let a = 0; a < n; a++) { for (let b = 0; b < n; b++) fft(re, im, a * n + b, n * n, n, tw); yield; } }
export function* cosmos() {
  const n = CN, M = n * n * n; let s = 20261224; const R = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const a = [0, 1].map(() => [new Float32Array(M), new Float32Array(M)]), wr = new Float32Array(M), wi = new Float32Array(M);
  for (let i = 0; i < M; i++) wr[i] = Math.sqrt(-2 * Math.log(R() + 1e-12)) * Math.cos(2 * Math.PI * R()); yield; yield* fft3(wr, wi);
  const K = i => i < n / 2 ? i : i - n, box = 300;
  for (let z = 0; z < n; z++) { yield; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = (z * n + y) * n + x, kx = K(x), ky = K(y), kz = K(z), k2 = kx * kx + ky * ky + kz * kz; if (!k2 || x === n / 2 || y === n / 2 || z === n / 2) continue; const k = Math.sqrt(k2) * 2 * Math.PI / box, q = k / 0.21, T = Math.log(1 + 2.34 * q) / (2.34 * q) * Math.pow(1 + 3.89 * q + (16.1 * q) ** 2 + (5.46 * q) ** 3 + (6.71 * q) ** 4, -0.25);
    const A = Math.sqrt(k) * T * Math.exp(-k2 / 170), dr = wr[i] * A, di = wi[i] * A, f = 1 / k2, px = [-di * kx * f, dr * kx * f], py = [-di * ky * f, dr * ky * f], pz = [-di * kz * f, dr * kz * f]; a[0][0][i] = px[0] - py[1]; a[0][1][i] = px[1] + py[0]; a[1][0][i] = pz[0] - di; a[1][1][i] = pz[1] + dr;
  } }
  for (const v of a) yield* fft3(v[0], v[1]); let sd = 0; const D = a[1][1]; for (let i = 0; i < M; i++) sd += D[i] * D[i]; sd = Math.sqrt(sd / M); const g = -1 / sd / (2 * Math.PI), d = new Float32Array(M * 4);
  for (let i = 0; i < M; i++) { d[i * 4] = a[0][0][i] * g; d[i * 4 + 1] = a[0][1][i] * g; d[i * 4 + 2] = a[1][0][i] * g; const e = D[i] / sd; d[i * 4 + 3] = e; }
  yield; const m = 48, cnt = new Float32Array(m * m * m), w = v => ((v % 1) + 1) % 1; for (let i = 0; i < M; i++) { const x = w((i % n + 0.5) / n + d[i * 4] * 1.2), y = w((Math.floor(i / n) % n + 0.5) / n + d[i * 4 + 1] * 1.2), z = w((Math.floor(i / n / n) + 0.5) / n + d[i * 4 + 2] * 1.2); cnt[((z * m | 0) * m + (y * m | 0)) * m + (x * m | 0)]++; } yield; let best = 0, c = [0, 0, 0]; for (let z = 0; z < m; z++) { yield; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { let s = 0; for (let k = 0; k < 27; k++) s += cnt[(((z + (k / 9 | 0) + m - 1) % m) * m + (y + (k / 3 | 0) % 3 + m - 1) % m) * m + (x + k % 3 + m - 1) % m]; if (s > best) { best = s; c = [(x + 0.5) / m, (y + 0.5) / m, (z + 0.5) / m]; } } } return { d, c };
}
export const WEBV = /* glsl */`
uniform vec2 uRes, uLook; uniform float uU, uT, uHold, uSide, uGain; uniform vec3 uC; uniform sampler3D uPsi; out vec3 c;
uvec3 pcg(uvec3 x) { x = x * 1664525u + 1013904223u; x.x += x.y * x.z; x.y += x.z * x.x; x.z += x.x * x.y; x ^= x >> 16u; x.x += x.y * x.z; x.y += x.z * x.x; x.z += x.x * x.y; return x; }
void main() {
  int S = int(uSide), i = gl_VertexID; ivec3 g = ivec3(i % S, (i / S) % S, i / (S * S)); vec3 h = vec3(pcg(uvec3(g) + 5u)) / 4294967296.0, q = (vec3(g) + h) / uSide; vec4 k = textureLod(uPsi, q, 0.0); vec3 e = 1.5 / vec3(64.0);
  float gr = 0.18 + 1.05 * smoothstep(-0.30, 0.50, uU) + 0.25 * uHold + 0.02 * sin(uT * 0.5); const float E = 1.0 / 64.0; vec3 jx = (textureLod(uPsi, q + vec3(E, 0, 0), 0.0).xyz - textureLod(uPsi, q - vec3(E, 0, 0), 0.0).xyz) * 32.0 * gr + vec3(1, 0, 0), jy = (textureLod(uPsi, q + vec3(0, E, 0), 0.0).xyz - textureLod(uPsi, q - vec3(0, E, 0), 0.0).xyz) * 32.0 * gr + vec3(0, 1, 0), jz = (textureLod(uPsi, q + vec3(0, 0, E), 0.0).xyz - textureLod(uPsi, q - vec3(0, 0, E), 0.0).xyz) * 32.0 * gr + vec3(0, 0, 1); float rho = 1.0 / (abs(dot(jx, cross(jy, jz))) + 0.03); vec3 x = q + k.xyz * gr, t = uC; x = fract(x - t + 0.5) - 0.5;
  float lin = log2(rho) * 0.30, r = length(x); float D = 0.44 * exp(-max(uU, -0.4) * 2.0), az = 0.7 + uU * 1.1 + uT * 0.02 + uLook.x * 1.4, el = 0.25 + uLook.y; vec3 ro = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)) * D, f = normalize(-ro), rr = normalize(cross(f, vec3(0, 1, 0))), up = cross(rr, f), v = x - ro; vec3 s = vec3(dot(v, rr), dot(v, up), dot(v, f));
  float m = min(uRes.x, uRes.y); if (s.z < 0.004) { gl_Position = vec4(9); gl_PointSize = 0.0; c = vec3(0); return; } gl_Position = vec4(s.xy * 1.35 * m / uRes / s.z, 0.0, 1.0);
  float d2 = dot(v, v), sz = 0.00052 * (0.5 + h.x) * m / s.z, w = clamp(sz, 1.4, 14.0); gl_PointSize = w; float den = smoothstep(-0.25, 1.1, lin), hot = smoothstep(0.75, 1.5, lin); float slab = exp(-pow((s.z - D) / (0.055 + 0.30 * D), 2.0));
  vec3 col = mix(vec3(0.035, 0.10, 0.24), vec3(0.95, 0.34, 0.08), smoothstep(0.10, 0.90, lin)); col = mix(col, vec3(1.0, 0.74, 0.45) * 1.5, hot); float fl = 9.0 * min(1.0, 0.10 / d2) * sz * sz / (w * w);
  c = col * (0.012 + 1.1 * den * den * den + 1.5 * hot) * slab * fl * uGain * smoothstep(0.50, 0.38, r) * smoothstep(0.004, 0.05, s.z);
}`;
export const WEBF = /* glsl */`in vec3 c; out vec4 o; void main() { vec2 p = gl_PointCoord * 2.0 - 1.0; float d = dot(p, p); if (d > 1.0) discard; o = vec4(c * exp(-d * 2.6), 1.0); }`;
