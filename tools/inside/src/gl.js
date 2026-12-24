// A very small WebGL 2 layer: programs that compile in the background, textures, targets, one draw call.
export function open(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) return null;
  const f32 = !!gl.getExtension('EXT_color_buffer_float'), f16 = f32 || !!gl.getExtension('EXT_color_buffer_half_float'); if (!f16) return null;
  gl.getExtension('OES_texture_float_linear'); const par = gl.getExtension('KHR_parallel_shader_compile'), dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const D = {};
  const g = { gl, f32, gpu: dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '' };
  const FS = '#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;\n';
  const QV = '#version 300 es\nout vec2 v;void main(){v=vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1);gl_Position=vec4(v,0,1);}';
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  g.prog = (fs, vs, name = '') => {
    const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, vs ? FS + vs : QV), b = sh(gl.FRAGMENT_SHADER, FS + fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p);
    const P = { p, u: null, t0: performance.now(), name }; P.done = () => { if (P.u) return true; if (par && !gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) return false; return P.init(); };
    P.init = () => {
      if (P.u) return true; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (__DEV__) console.error(name, (gl.getShaderInfoLog(a) || '') + (gl.getShaderInfoLog(b) || '') + (gl.getProgramInfoLog(p) || '')); P.bad = true; P.u = []; return true; }
      P.ms = Math.round(performance.now() - P.t0); P.u = []; let unit = 0; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); gl.useProgram(p);
      for (let i = 0; i < n; i++) { const x = gl.getActiveUniform(p, i), l = gl.getUniformLocation(p, x.name), k = x.name.replace('[0]', ''); let s; const smp = x.type === gl.SAMPLER_2D || x.type === gl.SAMPLER_3D;
        if (smp) { const w = unit++; gl.uniform1i(l, w); s = y => { gl.activeTexture(gl.TEXTURE0 + w); gl.bindTexture(y ? y.k : x.type === gl.SAMPLER_3D ? gl.TEXTURE_3D : gl.TEXTURE_2D, y ? y.t : null); }; }
        else s = { [gl.FLOAT]: y => x.size > 1 ? gl.uniform1fv(l, y) : gl.uniform1f(l, y), [gl.FLOAT_VEC2]: y => gl.uniform2fv(l, y), [gl.FLOAT_VEC3]: y => gl.uniform3fv(l, y), [gl.FLOAT_VEC4]: y => gl.uniform4fv(l, y), [gl.INT]: y => gl.uniform1i(l, y), [gl.INT_VEC4]: y => gl.uniform4iv(l, y), [gl.FLOAT_MAT3]: y => gl.uniformMatrix3fv(l, false, y) }[x.type];
        P.u.push([k, s]); }
      return true;
    }; return P;
  };
  g.tex = o => {
    const k = o.d ? gl.TEXTURE_3D : gl.TEXTURE_2D, t = gl.createTexture(), F = { r16f: [gl.R16F, gl.RED, gl.HALF_FLOAT], rg16f: [gl.RG16F, gl.RG, gl.HALF_FLOAT], rgba16f: [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT], rgba32f: [gl.RGBA32F, gl.RGBA, gl.FLOAT], r32f: [gl.R32F, gl.RED, gl.FLOAT], half: [gl.RGBA16F, gl.RGBA, gl.FLOAT], halfr: [gl.R16F, gl.RED, gl.FLOAT] }[o.f || 'rgba16f'];
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(k, t); const f = o.near ? gl.NEAREST : gl.LINEAR, w = o.wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(k, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(k, gl.TEXTURE_MIN_FILTER, o.mip ? gl.LINEAR_MIPMAP_LINEAR : f); gl.texParameteri(k, gl.TEXTURE_WRAP_S, w); gl.texParameteri(k, gl.TEXTURE_WRAP_T, w); if (o.d) gl.texParameteri(k, gl.TEXTURE_WRAP_R, w);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); if (o.d) gl.texImage3D(k, 0, F[0], o.w, o.h, o.d, 0, F[1], F[2], o.data || null); else gl.texImage2D(k, 0, F[0], o.w, o.h, 0, F[1], F[2], o.data || null); if (o.mip && o.data) gl.generateMipmap(k);
    return { t, k, w: o.w, h: o.h, d: o.d };
  };
  g.mip = T => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(T.k, T.t); gl.generateMipmap(T.k); };
  g.rt = (o, n = 1) => {
    const T = Array.from({ length: n }, () => g.tex(o)), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); T.forEach((x, i) => o.d ? gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, x.t, 0, 0) : gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x.t, 0)); gl.drawBuffers(T.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    return { f, tex: T, t: T[0], w: o.w, h: o.h, vw: o.w, vh: o.h, layer: z => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); T.forEach((x, i) => gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, x.t, 0, z)); }, free: () => { T.forEach(x => gl.deleteTexture(x.t)); gl.deleteFramebuffer(f); } };
  };
  // draw(program, target or null, uniforms, { n: vertices, points, blend })
  g.draw = (P, t, U, o = D) => {
    if (!P.init() || P.bad) return; gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.f : null); const w = t ? t.vw : canvas.width, h = t ? t.vh : canvas.height; gl.viewport(0, 0, w, h); gl.useProgram(P.p);
    for (const [k, s] of P.u) { if (k === 'uRes') s([w, h]); else if (U[k] !== undefined) s(U[k]); else if (__DEV__ && !P['w' + k]) { P['w' + k] = 1; console.warn('no uniform', P.name, k); } }
    if (o.blend) { gl.enable(gl.BLEND); if (o.blend === 2) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFunc(gl.ONE, gl.ONE); } else gl.disable(gl.BLEND); gl.drawArrays(o.points ? gl.POINTS : gl.TRIANGLES, 0, o.n || 3);
  };
  g.clear = (t, r = 0, a = 0) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.vw, t.vh); gl.clearColor(r, r, r, a); gl.clear(gl.COLOR_BUFFER_BIT); };
  return g;
}
