// Draws a border frame by frame (border.mjs drives it). In a blank page, after
// path.js and glsl.js.
//
// Space here is the border's own: x metres along the way in (0 is where the
// runner's middle is on the frame `cross`), y up from the road, z to the side
// the lens is on. `worlds` stand one behind the other along x with `walls`
// between them; a pixel's ray starts in the world the lens is in and goes from
// world to world through the walls until something stops it.
(() => {
  const { line } = globalThis.LAP_PATH, G = globalThis.LAP_GLSL, W = 1920, H = 1080, ASPECT = W / H;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const random = (seed) => { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  // ------------------------------------------------------------------- card
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: false });
  gl.getExtension('EXT_color_buffer_float'); gl.getExtension('OES_texture_float_linear'); gl.disable(gl.DITHER);
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { const e = gl.getShaderInfoLog(x), n = Number(/0:(\d+)/.exec(e)?.[1]); throw new Error(e + '\n' + s.split('\n').slice(n - 1, n).join('\n')); } return x; };
  const VERT = '#version 300 es\nout vec2 uv; uniform float flip; void main(){ vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; uv=vec2(p.x,flip>.5?1.-p.y:p.y); gl_Position=vec4(p*2.-1.,0.,1.); }';
  const program = (v, f) => {
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = { at: gl.getUniformLocation(p, a.name), type: a.type }; }
    return { p, u };
  };
  const vao = gl.createVertexArray();
  const texture = (near) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, near ? gl.NEAREST : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, near ? gl.NEAREST : gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const target = (w, h, near = false, n = 1) => { const tex = [], f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); for (let i = 0; i < n; i++) { const t = texture(near); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0); tex.push(t); } gl.drawBuffers(tex.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); return { f, t: tex[0], tex, w, h }; };
  const use = (q, values, to) => {
    gl.useProgram(q.p); gl.bindVertexArray(vao); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : W, to ? to.h : H);
    let unit = 0;
    for (const [k, v] of Object.entries(values)) {
      const u = q.u[k]; if (!u) continue;
      if (u.type === gl.SAMPLER_2D) { const list = [].concat(v), n = list.map((t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); return unit++; }); gl.uniform1iv(u.at, n); } else if (u.type === gl.FLOAT) gl.uniform1fv(u.at, [].concat(v));
      else if (u.type === gl.INT) gl.uniform1iv(u.at, [].concat(v)); else if (u.type === gl.INT_VEC2) gl.uniform2iv(u.at, v); else if (u.type === gl.FLOAT_VEC2) gl.uniform2fv(u.at, v.flat()); else if (u.type === gl.FLOAT_VEC3) gl.uniform3fv(u.at, v.flat()); else if (u.type === gl.FLOAT_MAT3) gl.uniformMatrix3fv(u.at, false, v);
    }
    if (q.u.flip) gl.uniform1f(q.u.flip.at, to ? 0 : 1);
  };
  const run = (q, values, to) => { use(q, values, to); gl.drawArrays(gl.TRIANGLES, 0, 3); };

  // --------------------------------------------------------------- pictures
  const bytes = async (path) => { const r = await fetch('/' + path); if (!r.ok) throw new Error('missing ' + path); return r; };
  const load = async (path, { colour = false, near = false } = {}) => {
    const b = await createImageBitmap(await (await bytes(path)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }), t = texture(near);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, colour ? gl.SRGB8_ALPHA8 : gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, b); b.close(); return t;
  };
  /** the hub's 16-bit depth: a browser would cut it to 8, so it is unpacked here (hub/core/png.mjs's own way of writing) */
  const loadDepth = async (path) => {
    const a = new Uint8Array(await (await bytes(path)).arrayBuffer()), v = new DataView(a.buffer), w = v.getUint32(16), h = v.getUint32(20), parts = []; let at = 8;
    while (at < a.length) { const n = v.getUint32(at), k = String.fromCharCode(...a.subarray(at + 4, at + 8)); if (k === 'IDAT') parts.push(a.subarray(at + 8, at + 8 + n)); at += n + 12; }
    const raw = new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()), row = w * 2, out = new Float32Array(w * h), was = new Uint8Array(row);
    for (let y = 0; y < h; y++) { const o = y * (row + 1) + 1, up = raw[o - 1] === 2; for (let x = 0; x < row; x++) was[x] = up ? raw[o + x] + was[x] : raw[o + x]; for (let x = 0; x < w; x++) out[y * w + x] = was[x * 2] * 256 + was[x * 2 + 1]; }
    const t = texture(true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, w, h, 0, gl.RED, gl.FLOAT, out); return t;
  };
  const json = async (path) => (await bytes(path)).json();

  // ------------------------------------------------------------------- lens
  const turn = ([x, y, z, w], [a, b, c]) => { const tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx]; };
  /** a camera file in the border's own space: at(f) gives the eye, the turn as a 3 x 3, and the size of its picture */
  const track = (file, at, way) => {
    const own = ([x, y, z]) => [x * way[0] + z * way[1], y, -x * way[1] + z * way[0]], F = file.frames;
    return (f) => {
      const i = clamp(Math.floor(f), 0, F.length - 2), t = f - i, a = F[i], b = F[i + 1], s = a.q.reduce((m, v, k) => m + v * b.q[k], 0) < 0 ? -1 : 1, q = a.q.map((v, k) => v + (b.q[k] * s - v) * t), l = Math.hypot(...q), e = a.p.map((v, k) => v + (b.p[k] - v) * t - at[k]), tan = Math.tan((a.fov + (b.fov - a.fov) * t) * Math.PI / 360);
      const c = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((v) => own(turn(q.map((x) => x / l), v)));
      return { eye: own(e), q: c.flat(), axes: c, tan: [tan * ASPECT, tan] };
    };
  };
  const onScreen = (cam, p) => { const d = p.map((v, i) => v - cam.eye[i]), [x, y, z] = cam.axes.map((a) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2]); return z > -0.05 ? null : [0.5 + x / -z / cam.tan[0] / 2, 0.5 - y / -z / cam.tan[1] / 2, -z]; };

  // ------------------------------------------------------------------ setup
  let P, S, main, lead, takes, T, B;
  globalThis.LAP = {
    async setup(sheet, dir, samples) {
      S = sheet; takes = {};
      for (const name of new Set(S.worlds.flatMap((w) => [w.take].concat(w.body)).filter(Boolean))) {
        const m = await json(`${dir}/${name}/take.json`), s = S.takes[name], l = Math.hypot(...s.way), w = s.way.map((v) => v / l), o = m.frames[s.cross].world;
        const own = (p, i) => [(p[0] - o[0]) * w[0] + (p[2] - o[2]) * w[1], p[1] - m.frames[i].world[1], -(p[0] - o[0]) * w[1] + (p[2] - o[2]) * w[0]];
        takes[name] = { ...s, dir: `${dir}/${name}`, start: s.start ?? 0, frames: m.frames.map((f, i) => ({ ...f, at: own(f.world, i), bones: Object.fromEntries(Object.entries(f.bones ?? {}).map(([k, v]) => [k, own(v, i)])), ...(f.joints && { joints: Object.fromEntries(Object.entries(f.joints).map(([k, v]) => [k, own(v, i)])) }) })), track: track(await json(`${dir}/${name}/camera.json`), [0, 0, 0], w) };
      }
      // one lens for the whole border: each take's own while its runner leads, changing over on the frame `mid`, when both are at 0
      const cams = []; for (const name of [].concat(S.camera)) { const c = await json(`${dir}/${name}/camera-border.json`); cams.push({ at: track(c, c.at, c.dir), start: takes[name].start }); }
      lead = (f) => (cams.length > 1 && f >= S.mid ? 1 : 0); main = (f) => cams[lead(f)].at(f - cams[lead(f)].start); S.dir = dir;
      P = { vel: program(VERT, G.VEL), tile: program(VERT, G.TILE), clean: program(VERT, G.CLEAN), streak: program(VERT, G.STREAK), cut: program(VERT, G.CUT), morph: program(VERT, G.MORPH), form: program(VERT, G.FORM), alpha: program(VERT, G.ALPHA), blur: program(VERT, G.BLUR), copy: program(VERT, G.COPY), join: program(VERT, G.JOIN(S.worlds.length, S.walls.length).replaceAll('SUB', String(samples))), finish: program(VERT, G.FINISH), lines: program(G.STREAKS_V, G.STREAKS_F) };
      S.samples = samples;
      T = { vel: target(W, H, true), tile: target(80, 45, true), most: target(80, 45), clean: target(W, H), back: S.worlds.map(() => target(W, H)), body: S.worlds.map(() => target(W, H)), join: target(W, H, false, 2), soft: target(W / 4, H / 4), soft2: target(W / 4, H / 4), b: [0, 1, 2, 3].map((i) => [0, 1].map(() => target(W >> (i * 1.5 + 1), H >> (i * 1.5 + 1)))) };
      B = gl.createBuffer(); this.sparks = sparks(); return 'ok';
    },

    async frame(f) {
      const id = (n) => String(n).padStart(5, '0'), cam = main(f), loaded = [], keep = (t) => { loaded.push(t); return t; }, res = [W, H];
      const worlds = await Promise.all(S.worlds.map(async (w) => {
        const two = Array.isArray(w.body), change = two ? smooth(S.mid - (w.change ?? 5), S.mid + (w.change ?? 5), f) : 0, t = takes[two ? w.body[change < 0.5 ? 0 : 1] : w.body], i = f - t.start, D = t.dir, on = i >= 0 && i < t.frames.length;
        const j = w.take ? f - takes[w.take].start : 0; if (w.take && (j < 0 || j >= takes[w.take].frames.length)) throw new Error(`${w.take} has no picture for frame ${f}`);
        const other = two && change > 0 && change < 1 ? takes[w.body[change < 0.5 ? 1 : 0]] : null;
        const early = w.before && S.before && f < S.before.to && i >= 0 ? S.before : null; // who runs here until the change
        const [back, backZ, body, mask, depth, bare, normal, body2, was] = await Promise.all([
          w.near ? load(`${S.dir}/near/${id(f)}.jpg`, { colour: true }) : w.strip ? null : load(`${takes[w.take].dir}/played/${id(f - takes[w.take].start)}.jpg`, { colour: true }),
          w.near ? loadDepth(`${S.dir}/near-depth/${id(f)}.png`) : w.strip ? null : load(`${takes[w.take].dir}/depth/${id(f - takes[w.take].start)}.png`, { near: true }),
          on ? load(w.as === 'light' ? `${D}/light/${id(i)}.png` : `${D}/played/${id(i)}.jpg`, { colour: true }) : null, on ? load(`${D}/mask/${id(i)}.png`) : null, on ? load(`${D}/depth/${id(i)}.png`, { near: true }) : null,
          w.take ? load(`${takes[w.take].dir}/bare/${id(f - takes[w.take].start)}.jpg`, { colour: true }) : null, on ? load(`${D}/normal/${id(i)}.png`) : null, other ? load(`${other.dir}/light/${id(f - other.start)}.png`, { colour: true }) : null, early ? load(`${S.dir}/before/${id(f)}.png`, { colour: true }) : null]);
        const o = { w, back, backZ, body, mask, depth, bare, normal, t, hero: on ? t.frames[i] : null, i, body2, change, was }; for (const k of [back, backZ, body, mask, depth, bare, normal, body2, was]) if (k) keep(k); return o;
      }));
      gl.disable(gl.BLEND);
      const shutter = S.shutter ?? 0.5;
      worlds.forEach((o, n) => {
        if (o.w.take) { // the take was drawn with no shutter: streak it as its lens moved
          const k = takes[o.w.take], j = f - k.start, c = k.track(j), a = k.track(Math.max(0, j - shutter / 2)), b = k.track(j + shutter / 2), move = (q) => q.eye.map((v, i) => v - c.eye[i]);
          run(P.vel, { tDepth: o.backZ, uQ: c.q, uQ0: a.q, uQ1: b.q, uMove0: move(a), uMove1: move(b), uTan: c.tan, uRes: res }, T.vel);
          run(P.tile, { tA: T.vel.t, uStep: [24, 24], uMode: 0 }, T.tile); run(P.tile, { tA: T.tile.t, uStep: [1, 1], uMode: 1 }, T.most);
          run(P.clean, { tPlayed: o.back, tBare: o.bare, tMask: o.mask, uRes: res }, T.clean);
          run(P.streak, { tA: T.clean.t, tVel: T.vel.t, tMost: T.most.t, uRes: res, uSoft: line(o.w.feather ?? 0, f) }, T.back[n]);
        } else if (o.back) run(P.copy, { tA: o.back }, T.back[n]);
        if (o.body) { if (o.body2) run(P.morph, { tA: o.change < 0.5 ? o.body : o.body2, tB: o.change < 0.5 ? o.body2 : o.body, uT: o.change }, T.body[n]); else if (o.was) run(P.form, { tA: o.was, tB: o.body, uRes: res, ...limbs(o, f, cam) }, T.body[n]); else if (o.w.as === 'light') run(P.copy, { tA: o.body }, T.body[n]); else run(P.cut, { tPlayed: o.body, tMask: o.mask, uRes: res }, T.body[n]); }
      });
      // a soft outline, for what glows round the body, and a less soft one for the shadow
      const chief = takes[[].concat(S.camera)[lead(f)]], any = worlds.find((o) => o.hero && o.t === chief && o.w.as !== 'light') ?? worlds.find((o) => o.hero && o.t === chief), hero = any.hero, black = T.soft2.t;
      const was = worlds.findIndex((o) => o.was); if (was >= 0) run(P.alpha, { tA: T.body[was].t }, T.soft); else run(P.copy, { tA: any.mask }, T.soft); for (let i = 0; i < 2; i++) { run(P.blur, { tA: T.soft.t, uDir: [3 / W * 1.4, 0] }, T.soft2); run(P.blur, { tA: T.soft2.t, uDir: [0, 3 / H * 1.4] }, T.soft); }

      const eyes = Array.from({ length: S.samples }, (_, i) => main(f + ((i + 0.5) / S.samples - 0.5) * shutter).eye.map((v, k) => v)), a = S.near?.sun ?? { az: 128, el: 42 }, rad = Math.PI / 180, way = chief.edge.dir;
      const to = [Math.sin(a.az * rad) * Math.cos(a.el * rad), Math.sin(a.el * rad), -Math.cos(a.az * rad) * Math.cos(a.el * rad)], sun = [to[0] * way[0] + to[2] * way[1], to[1], -to[0] * way[1] + to[2] * way[0]];
      const hit = (w) => w.hit ?? S.hit, ends = (w) => w.through ?? S.through, lit = f <= S.through ? 1 : 1 - smooth(S.through, S.sparkGone, f);
      const strike = (h, fall) => (S.ease ? smooth(h - 1, h + S.ease, f) * Math.exp(-Math.max(0, f - h - S.ease / 2) / fall) : f >= h ? Math.exp(-(f - h) / fall) : 0); // the flash of the first touch: at once, or over `ease` frames
      const shut = (w) => (w.shut ? 1 - smooth(...w.shut, f) : 1), power = (w) => (w.power ?? 1) * shut(w) * (0.8 + 0.2 * smooth(0, 60, f) + 0.25 * smooth(hit(w) - 22, hit(w), f) * (1 - smooth(ends(w), ends(w) + 24, f)) + 0.5 * smooth(ends(w) + 4, ends(w) + 30, f) + 0.7 * strike(hit(w), 4) + (f >= ends(w) ? 0.4 * Math.exp(-(f - ends(w)) / 6) : 0));
      // the ripple goes by the game's own slowed clock, though never below two fifths, so that it opens while the lens comes round to see it
      const keys = chief.speed ?? [[0, 1]], rate = (x) => { const n = keys.findIndex((k) => k[0] > x); if (n < 0) return keys.at(-1)[1]; if (n === 0) return keys[0][1]; const [a0, v0] = keys[n - 1], [a1, v1] = keys[n]; return v0 + (v1 - v0) * (x - a0) / (a1 - a0); };
      const since = (h) => { if (f < h) return (f - h) / 30; let t = 0.02; for (let x = h; x < f; x++) t += Math.max(0.4, rate(x + 0.5 - chief.start)) / 30; return t; };
      const heart = [...hero.chest, hero.off], d = [(hero.chest[0] * 2 - 1) * cam.tan[0], (1 - hero.chest[1] * 2) * cam.tan[1], -1], heartAt = cam.eye.map((v, i) => v + hero.off * (cam.axes[0][i] * d[0] + cam.axes[1][i] * d[1] + cam.axes[2][i] * d[2]));
      run(P.join, {
        uRes: res, uTan: cam.tan, uQ: cam.q, uEye: eyes, tBack: T.back.map((t) => t.t), tBackZ: worlds.map((o) => o.backZ ?? black), tBody: T.body.map((t) => t.t), tBodyZ: worlds.map((o) => o.depth ?? black), tNormal: any.normal, tSoft: T.soft.t,
        uBodyZ: worlds.map((o) => o.hero?.off ?? 6), uBodyOn: worlds.map((o) => (o.hero ? 1 : 0)), uSpirit: worlds.map((o) => (o.w.as === 'light' ? 1 : 0)), uSelf: worlds.map((o) => o.w.self ?? 0), uZKind: worlds.map((o) => (o.w.near ? 0 : o.w.strip === 'stone' ? 2 : o.w.strip ? 3 : 1)), uGround: worlds.map((o) => (o.w.ground === false ? 0 : 1)), uFall: (S.fall ?? 0) * f / 30,
        uHaze: worlds.map((o) => o.w.haze ?? [0.3, 0.35, 0.4]), uClear: worlds.map((o) => o.w.clear ?? 60), uSunHere: worlds.map((o) => o.w.sun ?? 0), uGain: worlds.map((o) => o.w.gain ?? [1, 1, 1]), uLift: worlds.map((o) => 1 + ((o.w.lift ?? 1) - 1) * smooth(S.through, S.through + 26, f)),
        uWall: S.walls.map((w) => w.at), uPower: S.walls.map(power), uHeight: S.walls.map((w) => (w.height ?? 15) * shut(w) + 1e-3) /* the curtain sinks behind the runner, and the new world closes round them */, uTouch: S.walls.map((w) => since(hit(w))), uDim: S.walls.map((w) => 1 - 0.85 * smooth(hit(w), ends(w) + 2, f)), uGlowing: S.walls.map((w) => smooth(hit(w) - 3, hit(w), f) * (1 - smooth(ends(w), ends(w) + 5, f))), uTint: S.walls.map((w) => w.tint),
        uHero: [hero.at[0], 0, hero.at[2]], uSun: sun, uSunCol: (S.sunlight ?? [1, 0.86, 0.6]).map((v) => v * (0.12 + 0.88 * smooth(S.hit, S.through + 4, f))) /* the day comes in with the runner */, uTime: (f + (S.startsAt ?? 1260)) / 30, uHeroLit: lit, uHeart: heart.slice(0, 2), uHeartAt: [heartAt[2], heartAt[1]], uTall: Math.abs(hero.feet[1] - hero.head[1]),
      }, T.join);

      // streaks of light, into the glow
      const list = this.sparks(f, cam, main(f - shutter / 2), main(f + shutter / 2), any.t, any.i, lit, heart);
      if (list.length) {
        const glowOnly = this.glowOnly ?? (this.glowOnly = (() => { const b = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, T.join.tex[1], 0); return { f: b, w: W, h: H }; })());
        use(P.lines, { uRes: res }, glowOnly); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); const n = 12, data = new Float32Array(list.length * 6 * n), corner = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
        list.forEach((s, i) => corner.forEach((c, j) => data.set([...c, ...s], (i * 6 + j) * n)));
        if (!this.vao) { this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, B); for (const [k, size, off] of [['c', 2, 0], ['ab', 4, 2], ['look', 4, 6], ['wide', 2, 10]]) { const l = gl.getAttribLocation(P.lines.p, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, n * 4, off * 4); } }
        gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, list.length * 6); gl.disable(gl.BLEND);
      }
      let from = T.join.tex[1];
      for (const [x, y] of T.b) { run(P.copy, { tA: from }, x); for (let i = 0; i < 2; i++) { run(P.blur, { tA: x.t, uDir: [1 / x.w, 0] }, y); run(P.blur, { tA: y.t, uDir: [0, 1 / y.h] }, x); } from = x.t; }
      const flash = S.walls.reduce((m, w) => m + strike(hit(w), 3), 0);
      run(P.finish, { tBase: T.join.tex[0], tGlow: T.join.tex[1], tB0: T.b[0][0].t, tB1: T.b[1][0].t, tB2: T.b[2][0].t, tB3: T.b[3][0].t, uBloom: S.bloom ?? 0.36, uFlash: flash, uRes: res }, null);
      const e = gl.getError(); if (e) throw new Error('WebGL error ' + e);
      if (globalThis.LAP_AFTER) await globalThis.LAP_AFTER({ gl, cv, f, S, cam, hero, any, worlds, at: main, onScreen, H, W }); // a lane may draw on the finished picture
      for (const t of loaded) gl.deleteTexture(t);
      const blob = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', 0.95)); await fetch('/__mmo/put?path=' + id(f) + '.jpg', { method: 'POST', body: blob }); return f;
    },
  };

  // ----------------------------------------------------------------- change
  /** a joint of a take recorded with its skeleton, in the border's own space */
  const joint = (t, name, f) => { const i = clamp(Math.floor(f), 0, t.frames.length - 2), a = t.frames[i].joints?.[name], b = t.frames[i + 1].joints?.[name], k = clamp(f - i); return a && b ? a.map((v, c) => v + (b[c] - v) * k) : null; };
  /** where each limb is in the picture, and the frames the change takes to go along it: sheet `before.limbs`, [from, to, frame, frame] */
  const limbs = (o, f, cam) => {
    const L = S.before.limbs, spot = (n) => { const p = joint(o.t, n, o.i); if (!p) throw new Error('no joint ' + n + ' in the take: record it with "skeleton": true'); return onScreen(cam, p) ?? [-9, -9]; }; if (L.length > 16) throw new Error('at most 16 limbs');
    const at = L.map((l) => [spot(l[0]), spot(l[1])]), full = Array.from({ length: 16 }, (_, i) => Math.min(i, L.length - 1));
    return { uFrom: full.map((i) => at[i][0].slice(0, 2)), uTo: full.map((i) => at[i][1].slice(0, 2)), uWhen: full.map((i) => L[i].slice(2)), uT: f, uOver: S.before.over ?? 9, uHeart: o.hero.chest, uTall: Math.abs(o.hero.feet[1] - o.hero.head[1]) };
  };

  // ---------------------------------------------------------------- streaks
  /** light that leaves the spirit and stays behind in the air, and what flies off a wall where it is crossed */
  function sparks() {
    const r = random(59), PALE = [0.52, 0.8, 1], GOLD = [1, 0.72, 0.36], WHITE = [0.95, 1, 1];
    const t0 = Object.values(takes)[0], names = Object.keys(t0.frames[0].bones), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    const bone = (t, name, f) => { const i = clamp(Math.floor(f), 0, t.frames.length - 2), a = t.frames[i].bones[name], b = t.frames[i + 1].bones[name]; return a && b ? mix(a, b, clamp(f - i)) : null; };
    const swirl = (p, t) => [Math.sin(p[1] * 3.1 + t * 1.3 + p[2] * 2), 0.6 * Math.sin(p[0] * 3.7 - t * 1.1 + p[2] * 2.9), Math.cos(p[0] * 2.9 + t * 1.7 + p[1] * 2.3)];
    const motes = Array.from({ length: 1500 }, () => ({ born: -20 + r() * (S.through + 22), name: names[Math.floor(r() * names.length)], off: [0, 0, 0].map(() => (r() + r() + r() - 1.5) * 0.16), life: 9 + 22 * r() * r(), size: 1 + 2.2 * r() * r(), gold: r() < 0.5, v: [1.2 + 2 * r(), 0.1 + 0.5 * r(), (r() - 0.5) * 0.6] }));
    const ribbons = names.filter((n) => !/foot/i.test(n)).map((name) => ({ name, s: r() * 9 }));
    const bursts = S.walls.map((w) => Array.from({ length: 650 }, () => { const h = w.hit ?? S.hit, e = w.through ?? S.through, first = r() < 0.22; return { born: first ? h - 1 + r() * 2 : h + r() * (e - h + 2), pick: r(), a: r() * 6.283, v: (first ? 1.6 : 0.7) + 2.4 * r() * r(), s: (r() - 0.42) * 1.6, life: 10 + 26 * r(), size: 0.9 + 2.4 * r() ** 3, hue: r(), j: [r() - 0.5, r() - 0.5] }; }));
    const woven = (S.before?.limbs ?? []).flatMap((limb, n) => Array.from({ length: S.before.sparks ?? 60 }, () => { const k = r(); return { limb, k, born: limb[2] + (limb[3] - limb[2]) * k + (r() - 0.35) * (S.before.over ?? 9), off: [0, 0, 0].map(() => (r() + r() - 1) * 0.13), v: [0.6 + 1.6 * r(), -0.2 + 1.1 * r(), (r() - 0.4) * 1.3], a: r() * 9 + n, life: 8 + 18 * r() * r(), size: 0.9 + 2 * r() ** 3, hue: r() }; }));
    return (f, cam, before, after, t, i, lit, heart) => {
      const out = [], shot = f, off = i - f;
      const put = (a, b, c, bright, w0, w1, round = true) => { const p = onScreen(before, a), q = onScreen(after, b); if (!p || !q || bright <= 0) return; const px = H / 2 / cam.tan[1] / q[2] / 1000, long = Math.hypot((p[0] - q[0]) * W, (p[1] - q[1]) * H), thin = Math.max(1.1, w0 * px); const k = round ? bright * Math.min(1, (4 * thin + 10) / (long + 4 * thin)) : bright; out.push([p[0], p[1], q[0], q[1], ...c, round ? -k : k, thin, Math.max(1.1, w1 * px)]); };
      const first = S.walls[0], spirit = (x) => (S.walls.length > 1 ? x > first.at && x < S.walls[1].at : x < first.at); // trails are the spirit's, and stay on its side
      if (S.worlds.some((w) => w.as === 'light') && t === t0) {
        for (const m of motes) {
          const age = shot - m.born; if (age < 0 || age > m.life || m.born > S.through) continue; const at = bone(t, m.name, m.born + off); if (!at) continue; const pos = (a) => { const s = a / 30, e = (1 - Math.exp(-s * 3)) / 3, p = at.map((v, k) => v + m.off[k] + m.v[k] * e), w = swirl(p, m.born / 30 + s); return p.map((v, k) => v + w[k] * 0.07 * s * 3); };
          const p = pos(age); if (!spirit(p[0])) continue; const k = age / m.life; put(pos(Math.max(0, age - 0.25)), pos(age + 0.25), m.gold ? GOLD : PALE, smooth(0, 0.12, k) * (1 - k) ** 1.4 * 1.7, m.size * 4, m.size * 4);
        }
        for (const q of ribbons) { // each limb's path through the air
          const last = 11, n = 26, soft = S.ribbon ?? 0, path = (g) => { if (!soft) return bone(t, q.name, g); let sum = null, all = 0; for (let k = -6; k <= 6; k++) { const p = bone(t, q.name, Math.max(0, g + k / 2)), w = Math.exp(-((k / 2 / soft) ** 2)); if (!p) return null; sum = sum ? sum.map((v, c) => v + p[c] * w) : p.map((v) => v * w); all += w; } return sum.map((v) => v / all); }; let was = null; // `ribbon`: frames the path is averaged over, so that it bends where a hand turns back
          for (let j = 0; j <= n; j++) { const age = (j / n) ** 1.3 * last, g = f + off - age, at = path(g); if (!at || g < 0) break; const s = age / 30, w = swirl(at.map((v) => v * 0.8 + q.s), f / 30), p = at.map((v, k) => v + w[k] * 0.10 * s * 2 + (k === 1 ? 0.1 * s : 0)); if (!spirit(p[0])) { was = null; continue; } if (was) { const u = j / n, c = onScreen(cam, was), d = onScreen(cam, p); if (c && d) { const px = H / 2 / cam.tan[1] / d[2] / 1000, wide = (1 - u * 0.75) * (q.name === 'chest' || q.name === 'head' ? 60 : 34) * px, hue = mix(GOLD, PALE, q.name.startsWith('foot') ? 0.9 : 0.25 + 0.5 * u); const k = 0.42 * (1 - u) ** 1.5 * smooth(0, 0.1, u); if (!soft) out.push([c[0], c[1], d[0], d[1], ...hue, k, wide, wide]); else { const long = Math.hypot((c[0] - d[0]) * W, (c[1] - d[1]) * H), many = Math.ceil(long / (wide * 0.4)); for (let m = 0; m < many; m++) { const e = mix(c, d, (m + 0.5) / many); out.push([e[0], e[1], e[0], e[1], ...hue, -k * long / many / (wide * 0.8), wide, wide]); } } /* round dabs, so a bend has no corners */ } } was = p; }
        }
      }
      for (const b of woven) { // sparks off the thread ends, while one body becomes the other
        const age = shot - b.born; if (age < 0 || age > b.life) continue; const A = joint(t, b.limb[0], b.born + off), Z = joint(t, b.limb[1], b.born + off); if (!A || !Z) continue;
        const at = mix(A, Z, b.k).map((v, k) => v + b.off[k]), pos = (a) => { const s = a / 30, e = (1 - Math.exp(-s * 3.2)) / 3.2, w = swirl(at.map((v) => v * 2 + b.a), s * 2); return at.map((v, k) => v + b.v[k] * e + w[k] * 0.10 * s + (k === 1 ? 0.18 * s : 0)); }, q = age / b.life;
        put(pos(Math.max(0, age - 0.5)), pos(age + 0.25), b.hue < 0.5 ? GOLD : b.hue < 0.85 ? PALE : WHITE, smooth(0, 0.1, q) * (1 - q) ** 1.5 * 2.3, b.size * 2.4, b.size * 2.4);
      }
      S.walls.forEach((w, k) => { for (const b of bursts[k]) {
        const age = shot - b.born; if (age < 0 || age > b.life) continue; const g = b.born + off, near = names.map((n) => [n, bone(t, n, g)]).filter(([, p]) => p).sort((x, y) => Math.abs(x[1][0] - w.at) - Math.abs(y[1][0] - w.at)), at = near[Math.floor(b.pick * Math.min(3, near.length))]?.[1]; if (!at) continue;
        const pos = (a) => { const s = a / 30, e = (1 - Math.exp(-s * 2.6)) / 2.6; return [w.at + b.s * e, Math.max(0.02, at[1] + b.j[0] * 0.3 + Math.sin(b.a) * b.v * e + 0.25 * s - 0.9 * s * s), at[2] + b.j[1] * 0.3 + Math.cos(b.a) * b.v * e]; }, q = age / b.life;
        put(pos(Math.max(0, age - 0.7)), pos(age + 0.3), b.hue < 0.45 ? mix(w.tint, WHITE, 0.4) : b.hue < 0.75 ? WHITE : GOLD, (1 - q) ** 1.5 * 2.6 * (0.7 + 0.3 * Math.sin(age * 1.7 + b.a)), b.size * 2.6, b.size * 2.6);
      } });
      if (heart && f >= S.hit && lit > 0) { const c = heart, px = H / 2 / cam.tan[1] / c[2]; const beat = 0.85 + 0.15 * Math.sin(f * 0.9), past = smooth(S.half, S.through, f); out.push([c[0], c[1], c[0], c[1], 1, 0.74, 0.38, -2.6 * lit * beat * past, 0.045 * px, 0.045 * px], [c[0], c[1], c[0], c[1], 1, 0.46, 0.14, -0.55 * lit * beat * past, 0.17 * px, 0.17 * px]); }
      return out.map(([ax, ay, bx, by, cr, cg, cb, k, w0, w1]) => [ax, ay, bx, by, cr, cg, cb, k, w0, w1]);
    };
  }
})();
