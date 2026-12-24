// The skeleton: recorded moves, blended, with the neck, jaw and wings answering the visitor on top.
import * as THREE from 'three'; import { MeshoptDecoder } from 'meshoptimizer/decoder';

export async function unpack(buf) {
  const [raw] = await Promise.all([new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), MeshoptDecoder.ready]);
  const n = new DataView(raw).getUint32(0, true), M = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, n))), at = ([o, l]) => new Uint8Array(raw, 4 + n + o, l);
  const wide = (u, sets) => { const c = u.length / 2, a = new Int16Array(c), t = c / sets; for (let i = 0; i < c; i++) a[i] = u[i] | u[i + c] << 8; for (let s = 0; s < sets; s++) for (let i = 1; i < t; i++) a[s * t + i] += a[s * t + i - 1]; return a; };
  M.Q = wide(at(M.q), M.names.length * 4); M.M = wide(at(M.m), 3);
  M.mesh = name => { const p = M.parts.find(x => x.name === name), v = new Uint8Array(p.verts * 24), ix = new Uint8Array(p.idx * 4); MeshoptDecoder.decodeVertexBuffer(v, p.verts, 24, at(p.v)); MeshoptDecoder.decodeIndexBuffer(ix, p.idx, 4, at(p.i));
    const g = new THREE.BufferGeometry(), N = p.verts, P = new Int16Array(N * 3), S = new Int8Array(N * 4), T = new Uint16Array(N * 2), J = new Uint8Array(N * 4), W = new Uint8Array(N * 4), a16 = new Int16Array(v.buffer), u16 = new Uint16Array(v.buffer), i8 = new Int8Array(v.buffer);
    for (let i = 0; i < N; i++) { const h = i * 12, b = i * 24; for (let c = 0; c < 3; c++) { P[i * 3 + c] = a16[h + c]; S[i * 4 + c] = i8[b + 8 + c]; } T[i * 2] = u16[h + 6]; T[i * 2 + 1] = u16[h + 7]; for (let c = 0; c < 4; c++) { J[i * 4 + c] = v[b + 16 + c]; W[i * 4 + c] = v[b + 20 + c]; } }
    const A = (k, a, s, z) => g.setAttribute(k, new THREE.BufferAttribute(a, s, z)); A('aPos', P, 3, true); A('aNrm', S, 4, true); A('aUv', T, 2, true); A('aJ', J, 4, false); A('aW', W, 4, true); g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix.buffer), 1)); return g; };
  return M;
}

const q1 = new THREE.Quaternion(), e1 = new THREE.Euler(), v1 = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), m1 = new THREE.Matrix4();
export class Rig {
  constructor(M) {
    this.M = M; const n = this.n = M.names.length; this.id = Object.fromEntries(M.names.map((x, i) => [x, i])); this.clip = Object.fromEntries(M.clips.map(([k, d, f, o]) => [k, { d, f, o }]));
    this.q = Array.from({ length: n }, () => new THREE.Quaternion()); this.g = Array.from({ length: n }, () => new THREE.Matrix4()); this.pos = new THREE.Vector3(); this.inv = M.names.map((_, i) => new THREE.Matrix4().fromArray(M.ibm, i * 16));
    this.data = new Float32Array(n * 12); this.tex = new THREE.DataTexture(this.data, 3, n, THREE.RGBAFormat, THREE.FloatType); this.act = []; this.world = new THREE.Matrix4(); this.look = { x: 0, y: 0 }; this.jaw = 0; this.tail = { x: 0, y: 0 }; this.fold = 0;
  }
  // play a move, fading from whatever is going on; once = stop on the last frame
  play(name, fade = 0.5, o = {}) { const top = this.act[this.act.length - 1]; if (top && top.name === name && !o.again) { Object.assign(top, o.rate ? { rate: o.rate } : {}); return top; } const a = { name, t: o.at || 0, w: this.act.length ? 0 : 1, fade, rate: o.rate || 1, once: !!o.once }; this.act.push(a); if (this.act.length > 5) this.act.splice(1, 1); return a; }
  get now() { return this.act[this.act.length - 1]; }
  update(dt) {
    const { M, n } = this, A = this.act; if (!A.length) return; let k = 1;
    for (let i = A.length - 1; i >= 0; i--) { const a = A[i], c = this.clip[a.name]; a.t += dt * a.rate; if (a.once) a.t = Math.min(a.t, c.d); else a.t = (a.t % c.d + c.d) % c.d; if (i === A.length - 1) a.w = Math.min(1, a.w + dt / Math.max(a.fade, 1e-3)); const s = a.w * a.w * (3 - 2 * a.w); a.k = i ? k * s : k; k -= a.k; }
    while (A.length > 1 && A[1].w >= 1) A.shift(); if (A.length > 1 && A[A.length - 1].w >= 1) A.splice(0, A.length - 1);
    const T = M.total, Q = M.Q, q = this.q; for (const x of q) x.set(0, 0, 0, 0); this.pos.set(0, 0, 0);
    for (const a of A) { if (a.k < 1e-4) continue; const c = this.clip[a.name], f = Math.min(a.t * M.fps, c.f - 1.001), i = c.o + Math.floor(f), t = f - Math.floor(f), s = a.k / 32767;
      for (let j = 0; j < n; j++) { const b = j * 4 * T, x = Q[b + i] + (Q[b + i + 1] - Q[b + i]) * t, y = Q[b + T + i] + (Q[b + T + i + 1] - Q[b + T + i]) * t, z = Q[b + 2 * T + i] + (Q[b + 2 * T + i + 1] - Q[b + 2 * T + i]) * t, w = Q[b + 3 * T + i] + (Q[b + 3 * T + i + 1] - Q[b + 3 * T + i]) * t, r = q[j], d = r.x * x + r.y * y + r.z * z + r.w * w < 0 ? -s : s; r.x += x * d; r.y += y * d; r.z += z * d; r.w += w * d; }
      const m = a.k * 8 / 32767; this.pos.x += (M.M[i] + (M.M[i + 1] - M.M[i]) * t) * m; this.pos.y += (M.M[T + i] + (M.M[T + i + 1] - M.M[T + i]) * t) * m; this.pos.z += (M.M[2 * T + i] + (M.M[2 * T + i + 1] - M.M[2 * T + i]) * t) * m; }
    for (const x of q) x.normalize();
    for (let j = 0; j < n; j++) { const p = M.parent[j], r = M.rest[j]; if (j) v1.set(r[0], r[1], r[2]); else v1.copy(this.pos); m1.compose(v1, q[j], ONE); if (p < 0) this.g[j].copy(m1); else this.g[j].multiplyMatrices(this.g[p], m1); this.extra(j); }
    for (let j = 0; j < n; j++) { const e = m1.multiplyMatrices(this.g[j], this.inv[j]).elements, o = j * 12; for (let r = 0; r < 3; r++) { this.data[o + r * 4] = e[r]; this.data[o + r * 4 + 1] = e[4 + r]; this.data[o + r * 4 + 2] = e[8 + r]; this.data[o + r * 4 + 3] = e[12 + r]; } } this.tex.needsUpdate = true;
  }
  // turning a joint about the model's own axes, in place
  turn(j, x, y, z) { const e = this.g[j].elements, px = e[12], py = e[13], pz = e[14]; e[12] = e[13] = e[14] = 0; m1.makeRotationFromEuler(e1.set(x, y, z, 'YXZ')); this.g[j].premultiply(m1); e[12] = px; e[13] = py; e[14] = pz; }
  extra(j) { const nm = this.M.names[j]; if (nm.startsWith('neck') || nm === 'head') { const k = nm === 'head' ? 0.28 : 0.15; this.turn(j, this.look.y * k, this.look.x * k, 0); } else if (nm === 'jaw' && this.jaw > 0) { const h = this.g[this.id.head].elements; v1.set(h[0], h[1], h[2]).normalize(); const e = this.g[j].elements, px = e[12], py = e[13], pz = e[14]; e[12] = e[13] = e[14] = 0; m1.makeRotationAxis(v1, this.jaw * 0.62); this.g[j].premultiply(m1); e[12] = px; e[13] = py; e[14] = pz; } else if (nm.startsWith('tail')) this.turn(j, this.tail.y * 0.1, this.tail.x * 0.1, 0); }
  // a point of the resting body, carried along by one bone
  skin(name, out) { const j = this.id[name]; return out.applyMatrix4(this.inv[j]).applyMatrix4(this.g[j]).applyMatrix4(this.world); }
  joint(name, out, local) { out.setFromMatrixPosition(this.g[this.id[name]]); if (local) { v1.copy(local).transformDirection(this.g[this.id[name]]); out.addScaledVector(v1, local.length()); } return out.applyMatrix4(this.world); }
}
