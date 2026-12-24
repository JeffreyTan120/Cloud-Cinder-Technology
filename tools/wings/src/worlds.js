// The five skies, in the order of the flight.
import * as THREE from 'three'; import { makeNest } from './nest.js'; import { makeLanterns } from './lanterns.js'; import { makePulse } from './pulse.js'; import { makePop } from './pop.js'; import { makeKeys } from './keys.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
export const pal = o => ({ sunD: V(0, 1, 0), sunC: V(1, 1, 1), up: V(0.1, 0.1, 0.1), dn: V(0.05, 0.05, 0.05), fogC: V(), fogK: 0.0001, fogS: 0, ...o });
function sky(ctx, P, day) { // light of the mountains at one moment of the morning
  const pk = ctx.peaks, m = (a, b) => a.map((v, i) => mix(v, b[i], day)); P.sunD.set(pk.sun.x, mix(0.02, 0.150, day), pk.sun.z).normalize(); P.sunC.set(...m([0.30, 0.085, 0.030], [6.2, 2.95, 1.25])); P.up.set(...m([0.018, 0.030, 0.072], [0.155, 0.195, 0.345])); P.dn.set(...m([0.010, 0.012, 0.024], [0.23, 0.15, 0.135])); P.fogC.set(...m([0.03, 0.035, 0.06], [0.45, 0.30, 0.24])); P.fogK = 0.00035; P.expo = mix(2.1, 1.02, day); P.bloom = 0.06; pk.own.uDay.value = day;
}
export async function WORLDS(ctx) {
  const { peaks } = ctx, off = peaks.own.uOff.value; off.set(431 / 1024 * 2400 + 1.2, 720 / 1024 * 2400 + 1.2); const nest = makeNest(ctx); peaks.root.add(nest.root); const top = nest.y;
  const first = { root: peaks.root, pal: pal(), flow: 0, nest: top, vol: 1, fall: p => top * (1 - ss(0.118, 0.175, p)), before(S) { peaks.own.uPath.value = this.gone ? -1e6 : 48; sky(ctx, this.pal, this.day || 0); nest.root.position.z = this.flow; nest.root.updateMatrixWorld(true); nest.show(!this.gone && this.flow < 900); }, update(dt, S) { this.day = ss(0.055, 0.205, S.sp) * 0.92; nest.update(dt, S); }, low(e) { return this === ctx.first ? peaks.at(e.x, e.z, this.flow) + 1.2 : undefined; } }; ctx.first = first;
  const dawn = { root: peaks.root, pal: pal(), flow: 1400, vol: 1, lift: 0.6, heading: 0, before() { peaks.own.uPath.value = -1e6; sky(ctx, this.pal, 1); this.pal.up.multiplyScalar(1.7); this.pal.dn.multiplyScalar(1.9); nest.show(false); }, update() {} };
  ctx.pal = pal; const lanterns = await makeLanterns(ctx); ctx.tick(1); const pulse = makePulse(ctx), pop = await makePop(ctx); ctx.tick(1); const keys = makeKeys(ctx);
  return [first, lanterns, pulse, pop, keys, dawn];
}
