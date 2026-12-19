// Plays one take in a room and saves its layers. In the page, after the room
// kit's runner, adapter, trailer/capture.js and trailer/shots.js, and after
// hook.js, light.js and rooms.js. record.mjs drives it.
//
// Every layer of a frame is drawn from the same instant: the game draws its
// frame, the canvas is copied ("played"), then the same scene and lens are
// drawn again with the shader tail of hook.js. Nothing moves in between, so
// the layers line up whether or not a second take repeats the first.
//
//   played  jpg  the canvas as the game draws it
//   light   png  the hero alone as light on black (light.js, light.json)
//   mask    png  the hero's whole outline, white on black; in a fly take, the square
//   seen    png  the part of the hero nothing stands in front of
//   lit, normal  png  what light.js reads, so the look can be redone later
//   bare    jpg  the same frame drawn by the game without the hero: a whole take of its own, to check the outline
(() => {
  const MMO = window.MMO, T = window.TRAILER, M = window.MEDIA, A = window.MEDIA_ADAPTER, H = window.__media;
  const LAYER = 30, BIT = 1 << LAYER, W = 1920, HT = 1080;
  const R = (window.MMO_REC = { zones: window.MMO_ZONES || {}, log: [] });
  const post = (path, body) => fetch('/__mmo/put?path=' + encodeURIComponent(path), { method: 'POST', body });
  const blob = (cv, type, q) => new Promise((ok) => { cv.toBlob(ok, type, q); });

  // ------------------------------------------------------------------- lens
  /** a quaternion looking along [x, y, z], level (no roll) */
  const looking = ([x, y, z]) => {
    const yaw = Math.atan2(-x, -z) / 2, pitch = Math.atan2(y, Math.hypot(x, z)) / 2;
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sx = Math.sin(pitch), cx = Math.cos(pitch);
    return [cy * sx, sy * cx, -sy * sx, cy * cx];
  };
  const ahead = ([x, y, z, w]) => [-2 * (x * z + w * y), -2 * (y * z - w * x), -(1 - 2 * (x * x + y * y))];
  const unit = ([x, z]) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };

  /**
   * The lap's lens: level, on the traveller's right, so they go left to right. It is worked out on the very call that
   * draws the world, from where the hero stands by then, so the hero keeps one place and one size in the frame.
   * dir: the way they travel, [x, z]; fill: their height as a part of the frame's; fov: vertical, degrees;
   * at: where they stand across the frame (0.5 the middle); up: their middle's height in the frame (0.5);
   * soft: how fast the lens follows sideways and up and down, a frame (bumps in the ground stay out of it);
   * steady: for a body that falls, dives or climbs: the lens takes up its speed too, so it does not trail behind.
   */
  const sideLens = (cfg, o) => {
    const fov = o.fov ?? 32, fill = o.fill ?? 0.5, tall = o.tall ?? cfg.tall ?? 1.75;
    const high = tall / fill, d = o.dist ?? high / 2 / Math.tan(fov * Math.PI / 360);
    const follow = () => {
      let x = null, v = 0, n = 0;
      return (to) => {
        if (x === null) { x = to; n = 1; return x; }
        if (!o.steady) return (x += (to - x) * (o.soft ?? 0.12));
        if (n === 1) { v = to - x; n = 2; }
        const e = to - x - v; x += v + e * 0.25; v += e * 0.03; return x;
      };
    };
    const up = follow(), across = follow();
    return () => {
      const p = cfg.feet(), [fx, fz] = unit(typeof o.dir === 'function' ? o.dir() : o.dir), rx = -fz, rz = fx;
      const y = p.y + tall / 2 + (o.rise ?? 0), s = p.x * rx + p.z * rz, along = p.x * fx + p.z * fz + (0.5 - (o.at ?? 0.5)) * high * W / HT;
      const mid = up(y), side = across(s);
      return { p: [fx * along + rx * (side + d), mid + (0.5 - (o.up ?? 0.5)) * high, fz * along + rz * (side + d)], q: looking([-rx, 0, -rz]), fov };
    };
  };
  R.looking = looking; R.ahead = ahead; R.sideLens = sideLens;

  const aim = (cam, l) => {
    cam.position.set(...l.p); cam.quaternion.set(...l.q);
    cam.fov = l.fov; cam.zoom = 1; cam.aspect = W / HT;
    if (l.near) cam.near = l.near;
    if (l.far) cam.far = l.far;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  };

  // ----------------------------------------------------------------- passes
  const draws = (o) => o.isMesh || o.isLine || o.isPoints || o.isSprite;
  /** puts the hero's meshes, and every light, on the layer only these passes see */
  const enlist = (cfg, scene) => {
    const names = [];
    for (const root of cfg.hero()) {
      if (!root) continue;
      root.traverse((o) => {
        if (!draws(o)) return;
        if (cfg.skip && cfg.skip(o)) { o.layers.disable(LAYER); return; }
        o.layers.enable(LAYER); names.push(o.name || o.type + ':' + (o.material && (o.material.name || o.material.type)));
      });
    }
    scene.traverse((o) => { if (o.isLight) o.layers.enable(LAYER); });
    return names;
  };

  let rt = null, flat = null;
  const targets = () => {
    if (rt) return;
    const C = MMO.mainTarget.constructor, o = { type: 1009, minFilter: 1006, magFilter: 1006, generateMipmaps: false, depthBuffer: true, stencilBuffer: false };
    rt = new C(W, HT, { ...o, samples: 4 }); flat = new C(W, HT, { ...o, samples: 0 });
  };
  const buf = {};
  /** enough of three's Color to hold the clear colour (three itself is sealed in the game's bundle) */
  const colour = () => ({ isColor: true, r: 0, g: 0, b: 0, a: 1, copy(c) { this.r = c.r; this.g = c.g; this.b = c.b; return this; } });
  /** three's newer renderer (Brasscap) only reads back in its own time: read its texture at once instead */
  const pixels = (r, gl, target, b) => {
    const was = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING), fb = R.fb || (R.fb = gl.createFramebuffer());
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, r.backend.get(target.texture).textureGPU, 0);
    const pbo = gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING); if (pbo) gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    gl.readPixels(0, 0, W, HT, gl.RGBA, gl.UNSIGNED_BYTE, b);
    if (pbo) gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pbo);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, was);
  };
  /** runs fn with the renderer set up for layer passes, and puts everything back */
  const aside = (cfg, fn) => {
    const r = cfg.renderer(), scene = cfg.scene(), cam = cfg.camera(), gl = r.getContext();
    const was = { t: r.getRenderTarget(), auto: r.autoClear, sa: r.shadowMap.autoUpdate, sn: r.shadowMap.needsUpdate, a: r.getClearAlpha(), c: r.getClearColor(colour()), mask: cam.layers.mask, bg: scene.background, bn: scene.backgroundNode };
    MMO.inner = true; r.autoClear = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; scene.background = null; if (was.bn) scene.backgroundNode = null;
    const draw = (target, mode, hero, clear = true) => {
      r.setRenderTarget(target);
      if (clear) { r.setClearColor(0x000000, 0); r.clear(true, true, false); }
      cam.layers.mask = hero ? BIT : was.mask;
      MMO.set(gl, mode, cam, [target.width, target.height]);
      try { r.__mmoRender(scene, cam); } finally { MMO.set(gl, 0); cam.layers.mask = was.mask; }
    };
    const read = (target, name) => { const b = buf[name] || (buf[name] = new Uint8Array(W * HT * 4)); if (r.isWebGPURenderer) pixels(r, gl, target, b); else r.readRenderTargetPixels(target, 0, 0, W, HT, b); return b; };
    try { return fn(draw, read); } finally {
      scene.background = was.bg; if (was.bn) scene.backgroundNode = was.bn; r.setClearColor(was.c, was.a); r.setRenderTarget(was.t); r.autoClear = was.auto; r.shadowMap.autoUpdate = was.sa; r.shadowMap.needsUpdate = was.sn; MMO.inner = false;
    }
  };
  /** GL's pixels (bottom row first) to an opaque picture */
  const picture = (b) => {
    const d = new ImageData(W, HT), src = new Uint32Array(b.buffer), dst = new Uint32Array(d.data.buffer);
    for (let y = 0; y < HT; y++) { const a = (HT - 1 - y) * W, o = y * W; for (let x = 0; x < W; x++) dst[o + x] = src[a + x] | 0xff000000; }
    const cv = new OffscreenCanvas(W, HT); cv.getContext('2d').putImageData(d, 0, 0); return cv.convertToBlob({ type: 'image/png' });
  };
  /** the hero's chest: the bone of that name, wherever the room keeps it */
  const heart = (cfg) => {
    let b = state.bone;
    if (!b) for (const h of cfg.hero()) for (const n of ['chest', 'spine', 'body', 'hips']) b = b || (h && h.getObjectByName(n));
    const e = (state.bone = b) && b.matrixWorld.elements, p = cfg.feet();
    return e ? { x: e[12], y: e[13], z: e[14] } : { x: p.x, y: p.y + (cfg.tall ?? 1.75) * 0.72, z: p.z };
  };
  const hash = (cx) => {
    const a = new Uint32Array(cx.getImageData(0, 0, W, HT).data.buffer); let h = 2166136261;
    for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619);
    return (h >>> 0).toString(16);
  };

  // ------------------------------------------------------------------- take
  const state = {};
  let pending = 0;
  const send = (path, p) => {
    pending++;
    if (pending > 12) H.freeze();
    Promise.resolve(p).then((b) => post(path, b)).catch((e) => R.log.push(path + ': ' + e)).finally(() => { pending--; if (H.frozen && pending < 6) H.thaw(); });
  };

  const grab = () => {
    const q = T.rec; if (!q || (H.frame - q.f0) % q.every !== 0) return;
    const i = q.n++, { cfg, want, dir, light, meta } = state, name = String(i).padStart(5, '0');
    if (i >= state.frames) return;
    const src = T.canvas(), cam = cfg.camera();
    state.cx.drawImage(src, 0, 0, W, HT);
    const e = cam.matrixWorld.elements, at = cfg.feet(), chest = heart(cfg);
    const uv = (x, y, z) => { const v = cam.position.clone().set(x, y, z).project(cam); return [+(v.x * 0.5 + 0.5).toFixed(5), +(0.5 - v.y * 0.5).toFixed(5)]; };
    const feet = uv(at.x, at.y, at.z), head = uv(at.x, at.y + (cfg.tall ?? 1.75), at.z), tall = Math.abs(feet[1] - head[1]) * HT;
    const f = { feet, head, chest: uv(chest.x, chest.y, chest.z), world: [at.x, at.y, at.z], hash: hash(state.cx) };
    meta.frames.push(f);
    state.lens.push({ p: [e[12], e[13], e[14]], q: cam.quaternion.toArray(), fov: 2 * Math.atan(1 / cam.projectionMatrix.elements[5]) * 180 / Math.PI });
    if (want.played || want.bare) send(`${dir}/${want.bare ? 'bare' : 'played'}/${name}.jpg`, blob(state.cv, 'image/jpeg', 0.94));
    if (!want.mask && !want.light && !want.seen) return;
    targets();
    const pics = aside(cfg, (draw, read) => {
      const out = {};
      if (MMO.worldMode) { // the square alone
        draw(rt, MMO.MODE.land, false); out.mask = read(rt, 'mask');
        return out;
      }
      meta.hero = enlist(cfg, cfg.scene());
      draw(rt, MMO.MODE.mask, true); out.mask = read(rt, 'mask');
      if (want.light) { draw(rt, MMO.MODE.lit, true); out.lit = read(rt, 'lit'); draw(rt, MMO.MODE.normal, true); out.normal = read(rt, 'normal'); }
      if (want.seen) { draw(flat, MMO.MODE.black, false); draw(flat, MMO.MODE.mask, true, false); out.seen = read(flat, 'seen'); }
      return out;
    });
    if (want.light && pics.lit) send(`${dir}/light/${name}.png`, blob(light([pics.lit, pics.normal, pics.mask], { chest: f.chest, tall: Math.max(60, tall) }), 'image/png'));
    for (const k of ['mask', 'seen', ...(want.raw ? ['lit', 'normal'] : [])]) if (pics[k]) send(`${dir}/${k}/${name}.png`, picture(pics[k]));
  };

  /**
   * o: { zone, take, dir (where the files go), frames, want: {played, light, mask, seen, raw, bare},
   *      camera: a camera file's frames moved into the room's own axes, offset: what the room adds to village space,
   *      look: light.json }
   */
  R.run = async (o) => {
    const cfg = R.zones[o.zone], t = cfg.takes[o.take];
    if (!t) throw new Error(`${o.zone} has no take ${o.take}: ${Object.keys(cfg.takes)}`);
    cfg.renderer = cfg.renderer ?? (() => MMO.renderers.find((r) => r.domElement === T.canvas()) || MMO.renderers[0]);
    T.canvas = () => A.trailer.canvas();
    T.grab = grab;
    const base = t.shot ? T.shots.find((s) => s.name === t.shot) : null;
    if (t.shot && !base) throw new Error('the room has no shot ' + t.shot);
    const item = { ...base, trailer: true, name: t.shot ?? o.take, hour: t.hour ?? base?.hour, weather: t.weather ?? base?.weather };
    // a page is ready after more frames or fewer, as its files arrive: from here on every run counts from the same one
    const ready = await new Promise((ok) => { H.post = () => { if (!A.ready(item)) return; H.post = null; const f = H.frame; H.frame = Math.max(f, 300); H.seed(4242); ok(f); }; });
    await T.boot(item);
    // frames back to back; the first three stay real ones, or a frame already asked for would wait on a timer that no longer runs
    H.real = 3; H.fast = t.fast ?? cfg.fast ?? true;
    M.camFree(); T.pre = null; T.hold = false;
    const TA = A.trailer; if (TA.reset) TA.reset(); if (TA.hud) TA.hud(false);
    const d = A.defaults || {};
    if (A.hour && (item.hour ?? d.hour) !== undefined) await A.hour(item.hour ?? d.hour);
    if (A.weather && (item.weather ?? d.weather) !== undefined) await A.weather(item.weather ?? d.weather);
    if (A.settle) await A.settle();
    // every take starts its scene on the same frame of the fixed clock, however long the page took to load
    const start = cfg.startAt ?? 600;
    if (H.frame < start) await M.frames(start - H.frame); else R.log.push(`ready late, at frame ${H.frame}`);
    H.seed(4242 + (t.seed ?? 0));
    const c = {};
    if (base) await base.setup(M, A, T, c);
    if (t.setup) await t.setup(M, A, T, c);

    MMO.isMain = (scene, camera) => camera === cfg.camera() && scene === cfg.scene();
    const file = o.camera;
    const now = () => (T.rec ? (H.frame - T.rec.f0) / T.rec.every : 0);
    let lens = null;
    if (file) lens = () => file[Math.max(0, Math.min(file.length - 1, Math.floor(now())))];
    else if (t.lens) lens = t.lens(M, A);
    else if (t.side) lens = sideLens(cfg, { ...t.side, ...(o.side || {}) });
    if (lens) {
      let last = -1, l = null;
      const tick = () => { if (H.frame !== last) { last = H.frame; l = { ...lens(), ...(t.clip || {}) }; } return l; };
      tick();
      MMO.lens = (cam) => { aim(cam, tick()); if (o.want.bare && T.rec) for (const h of cfg.hero()) if (h) h.traverse((q) => { if (draws(q)) q.layers.disable(0); }); };
      // the game's own camera is held there too, so its detail, streaming and sky follow the lens
      const hold = cfg.hold ?? ((h) => M.cam(h));
      if (t.hold) hold(t.hold(A)); else hold({ pos: () => l.p, at: () => { const a = ahead(l.q); return l.p.map((v, i) => v + a[i] * 10); }, get fov() { return l.fov; } });
    }
    if (t.fly) { MMO.worldMode = MMO.MODE.cut; MMO.box.set([cfg.centre[0], cfg.centre[2], 250, t.margin ?? 0.5]); MMO.low.set([t.floor, t.roof, t.rim?.floor ?? t.floor, t.rim?.slope ?? 0].map((v, i) => (i < 3 ? cfg.centre[1] + v : v))); if (cfg.fly) cfg.fly(A); }
    await M.secs(t.warm ?? (t.shot ? 0.1 : 0.5));

    const cv = document.createElement('canvas'); cv.width = W; cv.height = HT;
    const n = o.frames, meta = { zone: o.zone, take: o.take, ready, started: H.frame, swapped: MMO.swapped, hero: [], frames: [] };
    Object.assign(state, { cfg, want: o.want, dir: o.dir, frames: n, cv, cx: cv.getContext('2d', { willReadFrequently: true }), light: o.want.light ? window.MMO_LIGHT(W, HT, o.look) : null, meta, lens: [] });
    const t0 = wall(); // not awaited: the game would run on for as long as the answer takes, and start the take late
    T.rec = { name: o.take, n: 0, every: 2, f0: H.frame + 2 };
    if (base && base.action) Promise.resolve(base.action(M, A, T, c)).catch((e) => R.log.push('action: ' + e));
    if (t.action) Promise.resolve(t.action(M, A, T, c)).catch((e) => R.log.push('action: ' + e));
    while (T.rec.n < n) await M.frames(1);
    T.rec = null;
    while (pending > 0) await wall();
    meta.seconds = ((await wall()) - (await t0)) / 1000;
    const off = o.offset;
    if (o.want.bare) { H.freeze(); return { frames: n, seconds: meta.seconds, ready, log: [...R.log] }; } // the take it is compared with keeps its own notes
    await post(`${o.dir}/camera.json`, JSON.stringify({ fps: 30, width: W, height: HT, zone: o.zone, take: o.take, frames: state.lens.map((l) => ({ p: l.p.map((v, i) => +(v - off[i]).toFixed(5)), q: l.q.map((v) => +v.toFixed(7)), fov: +l.fov.toFixed(4) })) }));
    if (t.cross !== undefined && state.lens[t.cross]) await post(`${o.dir}/camera-border.json`, JSON.stringify(border(o, t, meta, state.lens)));
    meta.log = [...R.log, ...T.notes, ...M.notes];
    await post(`${o.dir}/take.json`, JSON.stringify(meta));
    H.freeze();
    return { frames: n, seconds: meta.seconds, ready, log: meta.log };
  };
  /**
   * The same lens for the hub, moved so that the hero crosses the zone's edge on the recorded frame `cross`, on flat
   * ground at height 0, travelling along `edge.dir` there. Their place in the frame is the same to the pixel.
   */
  const border = (o, t, meta, lens) => {
    const E = t.edge, k = t.cross, w = meta.frames.map((f) => f.world), [ax, az] = unit(t.side.dir), [bx, bz] = unit(E.dir);
    const turn = Math.atan2(-bx, -bz) - Math.atan2(-ax, -az), c = Math.cos(turn), s = Math.sin(turn), q = [0, Math.sin(turn / 2), 0, Math.cos(turn / 2)];
    const round = (v) => +v.toFixed(5);
    return { fps: 30, width: W, height: HT, zone: o.zone, take: o.take, cross: k, at: E.at, dir: E.dir, frames: lens.map((l, i) => {
      const x = l.p[0] - w[k][0], z = l.p[2] - w[k][2], [X, Y, Z, V] = l.q;
      return { p: [E.at[0] + x * c + z * s, E.at[1] + l.p[1] - w[i][1], E.at[2] - x * s + z * c].map(round), q: [q[3] * X + q[1] * Z, q[3] * Y + q[1] * V, q[3] * Z - q[1] * X, q[3] * V - q[1] * Y].map((v) => +v.toFixed(7)), fov: +l.fov.toFixed(4) };
    }) };
  };
  // the page's own clock may be the fixed one: ask the server for the time
  const wall = async () => Number(await (await fetch('/__mmo/time')).text());
})();
