// The carved mountains of tools/inside, written out once (run by peaks_bake.mjs).
import { open } from '../../inside/src/gl.js'; import { NOISE } from '../../inside/src/noise.js'; import { COM } from '../../inside/src/common.js'; import { erode } from '../../inside/src/erode.js';
const c = document.createElement('canvas'), g = open(c), gl = g.gl, zz = t => new Promise(r => setTimeout(r, t));
const S = 128, P = g.prog(NOISE, null, 'noise'), T = g.tex({ w: S, h: S, d: S, wrap: 1, mip: 1, f: 'rgba16f' }), f = gl.createFramebuffer(); while (!P.done()) await zz(20);
for (let z = 0; z < S; z++) { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T.t, 0, z); g.draw(P, { f, vw: S, vh: S }, { uZ: z, uS: S }); } g.mip(T);
const R = 1024, it = erode(g, COM, T, R, [-0.6186, 0.1048, -0.7782], 1); let r; for (;;) { r = it.next(); if (r.done) break; gl.finish(); await zz(0); }
const out = async (t, n) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.t, 0); const a = new Float32Array(R * R * 4); gl.readPixels(0, 0, R, R, gl.RGBA, gl.FLOAT, a); await fetch('/save/' + n, { method: 'POST', body: a.buffer }); };
await out(r.value.h, 'h.bin'); await out(r.value.s, 's.bin');
