// The small warm lights the cinder gives off.
import * as THREE from 'three'; import { HEAD } from './glsl.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export class Motes {
  constructor(U, sparks) {
    const S = this.S = { n: sparks, i: 0, P: new Float32Array(sparks * 3), V: new Float32Array(sparks * 3), D: new Float32Array(sparks * 4), life: new Float32Array(sparks).fill(-1) }, h = new THREE.InstancedBufferGeometry(); h.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); h.setIndex([0, 1, 2, 0, 2, 3]); S.at = [['iP', S.P, 3], ['iV', S.V, 3], ['iD', S.D, 4]].map(([k, a, c]) => { const b = new THREE.InstancedBufferAttribute(a, c); b.setUsage(THREE.DynamicDrawUsage); h.setAttribute(k, b); return b; }); h.instanceCount = sparks;
    this.so = new THREE.Mesh(h, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, vertexShader: /* glsl */`${HEAD}
uniform mat4 projectionMatrix, viewMatrix; uniform float uMirror, uMirX, uSide; in vec3 position, iP, iV; in vec4 iD; out vec2 vQ; out vec4 vC; void main() { vec3 p = iP; vec3 v = iV; if (uMirror > -900.0) { p.y = 2.0 * uMirror - p.y; v.y = -v.y; } if (uMirX > -900.0) { p.x = 2.0 * uMirX - p.x; v.x = -v.x; } vec4 c = viewMatrix * vec4(p, 1.0); vec2 d = (mat3(viewMatrix) * v).xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0, 1); float w = clamp(iD.y, -c.z * 0.0011, -c.z * 0.0034); float k = iD.y / w; vQ = position.xy; vC = vec4(iD.x, iD.z, k * k, iD.w); c.xy += (d * position.y * (1.0 + min(l * 0.03 / w, 7.0)) + vec2(d.y, -d.x) * position.x) * w; gl_Position = iD.x <= 0.0 || (uSide != 0.0 && (iP.z - uGate.z) * uSide < 0.0) ? vec4(2, 2, 2, 1) : projectionMatrix * c; }`,
      fragmentShader: /* glsl */`${HEAD}
in vec2 vQ; in vec4 vC; layout(location = 0) out vec4 o; void main() { float r = dot(vQ, vQ); if (r > 1.0) discard; float a = vC.x; vec3 c = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.62, 0.25), a); o = vec4(c * (1.0 - r) * vC.z * a * 9.0 * (0.6 + 0.4 * sin(uT * 3.0 + vC.y * 60.0)) * vC.w, 0.0); }` })); this.so.frustumCulled = false; this.so.renderOrder = 9;
  }
  spark(p, v, life, size, bright = 1) { const S = this.S, i = S.i; S.i = (i + 1) % S.n; S.P.set([p.x, p.y, p.z], i * 3); S.V.set([v.x, v.y, v.z], i * 3); S.life[i] = life; S.D.set([1, size, Math.random(), bright], i * 4); S.L = S.L || new Float32Array(S.n); S.L[i] = life; }
  clear() { this.S.life.fill(-1); this.S.D.fill(0); this.S.at.forEach(a => { a.needsUpdate = true; }); }
  update(dt, wind, t) {
    const S = this.S, L = S.L; if (L) { for (let i = 0; i < S.n; i++) { if (S.life[i] <= 0) { S.D[i * 4] = 0; continue; } S.life[i] -= dt; const j = i * 3, k = Math.exp(-dt * 1.1); S.V[j] = S.V[j] * k + wind.x * dt * 0.8 + Math.sin(t * 3 + i) * dt * 1.6; S.V[j + 1] = S.V[j + 1] * k + dt * (0.7 + Math.cos(t * 2.3 + i * 1.7) * 1.5); S.V[j + 2] = S.V[j + 2] * k + Math.sin(t * 2.7 + i * 2.1) * dt * 1.6; S.P[j] += S.V[j] * dt; S.P[j + 1] += S.V[j + 1] * dt; S.P[j + 2] += (S.V[j + 2] + wind.z * 0.55) * dt; S.D[i * 4] = Math.max(0, Math.min(1, S.life[i] / L[i] * 1.4)); } S.at.forEach(a => { a.needsUpdate = true; }); }
  }
}
