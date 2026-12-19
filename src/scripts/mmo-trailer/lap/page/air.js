// The air a diver falls through: thin lines of it tearing past, up and back
// along the way they came. Drawn on the finished picture (border.js,
// LAP_AFTER). Runs after border.js. The sheet's
// `air` is how strong: [[frame, 0-1], ...].
(() => {
  const { line } = globalThis.LAP_PATH, G = globalThis.LAP_GLSL;
  const random = (seed) => { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const r = random(23), LIFE = 7, N = 210, lines = Array.from({ length: N }, () => ({ off: r() * LIFE, on: r(), seed: r() * 999, size: 1.1 + 2.6 * r() ** 3, look: 0.35 + 0.65 * r() }));
  const pick = (a, k) => { const v = Math.sin(a * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  let L, buf, vao;
  globalThis.LAP_AFTER = async ({ gl, f, S, cam, any, onScreen, H, W }) => {
    const gain = S.air ? line(S.air, f) : 0; if (gain <= 0.01) return;
    if (!L) {
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('air: ' + gl.getShaderInfoLog(x)); return x; };
      L = gl.createProgram(); gl.attachShader(L, sh(gl.VERTEX_SHADER, G.STREAKS_V)); gl.attachShader(L, sh(gl.FRAGMENT_SHADER, G.STREAKS_F)); gl.linkProgram(L); buf = gl.createBuffer(); vao = gl.createVertexArray();
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); for (const [k, size, off] of [['c', 2, 0], ['ab', 4, 2], ['look', 4, 6], ['wide', 2, 10]]) { const l = gl.getAttribLocation(L, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 48, off * 4); } gl.bindVertexArray(null);
    }
    const F = any.t.frames, i = Math.max(1, Math.min(F.length - 2, any.i)), a = F[i - 1], b = F[i + 1], me = F[i].at, v = [(b.at[0] - a.at[0]) / 2, (b.world[1] - a.world[1]) / 2, (b.at[2] - a.at[2]) / 2], l = Math.hypot(...v), n = v.map((x) => x / l), up = [-n[1], n[0], 0];
    const list = [], corner = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const q of lines) {
      const t = f + q.off, age = t % LIFE, turn = Math.floor(t / LIFE) * 7.1 + q.seed, deep = pick(turn, 2) < 0.16 ? 1.2 + 1.6 * pick(turn, 3) : -0.6 - 9 * pick(turn, 3); // most of them behind, a few between the two of us
      let across = (pick(turn, 1) - 0.5) * (deep > 0 ? 5 : 9); if (Math.abs(across) < (deep > 0 ? 1.0 : 0.25)) across = Math.sign(across || 1) * (deep > 0 ? 1.0 : 0.25); // never over the face
      const along = 5 - age / LIFE * 10 + (pick(turn, 4) - 0.5) * 3, at = (d) => { const s = along - d * Math.min(1.6, l * 1.2); return [me[0] + n[0] * s + up[0] * across, me[1] + 0.9 + n[1] * s + up[1] * across, me[2] + deep]; };
      const A = onScreen(cam, at(-0.5)), B = onScreen(cam, at(0.5)); if (!A || !B) continue; const px = H / 2 / cam.tan[1] / B[2] / 170, k = Math.sin(Math.PI * Math.min(1, age / LIFE));
      list.push([A[0], 1 - A[1], B[0], 1 - B[1], 1, 0.98, 0.95, -gain * q.look * k * 0.95, Math.max(1, q.size * px), Math.max(1, q.size * px)]);
    }
    if (!list.length) return; const data = new Float32Array(list.length * 72); list.forEach((s, j) => corner.forEach((c, m) => data.set([...c, ...s], (j * 6 + m) * 12)));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(L); gl.uniform2f(gl.getUniformLocation(L, 'uRes'), W, H); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, list.length * 6); gl.bindVertexArray(null); gl.disable(gl.BLEND);
    const e = gl.getError(); if (e) throw new Error('air: WebGL error ' + e);
  };
})();
