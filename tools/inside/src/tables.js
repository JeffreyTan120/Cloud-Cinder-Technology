// Hydrogen's own solutions of the Schrodinger equation, tabulated: one strip per state, distance across, angle down.
export const STATES = [[2, 1, 0], [3, 2, 0], [4, 3, 2], [3, 2, 1], [5, 4, 2], [4, 2, 0], [5, 3, 1], [6, 5, 3]], TW = 192, TH = 64;
const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const lag = (k, a, x) => { let p = 1, q = 1 + a - x; if (!k) return p; for (let i = 1; i < k; i++) { const s = ((2 * i + 1 + a - x) * q - (i + a) * p) / (i + 1); p = q; q = s; } return q; };
const leg = (l, m, x) => { let p = 1; const s = Math.sqrt(Math.max(0, 1 - x * x)); for (let i = 1; i <= m; i++) p *= -(2 * i - 1) * s; if (l === m) return p; let q = x * (2 * m + 1) * p; for (let i = m + 2; i <= l; i++) { const t = ((2 * i - 1) * x * q - (i + m - 1) * p) / (i - m); p = q; q = t; } return q; };
export function orbitals() {
  const d = new Float32Array(TW * TH * STATES.length), E = [];
  STATES.forEach(([n, l, m], s) => {
    const R = r => Math.exp(-r / n) * Math.pow(2 * r / n, l) * lag(n - l - 1, 2 * l + 1, 2 * r / n); let tot = 0, c = 0, rm = 1; const cum = []; for (let i = 0; i < 4000; i++) { const r = i * n * n * 4 / 4000; tot += (R(r) * r) ** 2; cum.push(tot); } for (let i = 0; i < 4000; i++) if (cum[i] > tot * 0.995) { rm = i * n * n * 4 / 4000; break; }
    let mx = 0; for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const r = i / (TW - 1) * rm * 1.12, v = R(r) * leg(l, m, Math.cos(j / (TH - 1) * Math.PI)); d[(s * TH + j) * TW + i] = v; if (Math.abs(v) > mx) mx = Math.abs(v); }
    for (let k = s * TH * TW; k < (s + 1) * TH * TW; k++) d[k] /= mx; E.push(-0.5 / (n * n));
  }); return { d, E };
}
