// Who flies and who runs in `sky-driftwood` (../sheets/sky-driftwood.mjs): takes
// laid over the recorder's table after heroes.js (the sheet names this file).
// The windrider goes off a high island on her feet, falls head first, and her
// board takes the fall; the castaway drops onto the road and runs through the
// surf. Both are their games' own bodies in their games' own moves; the sheet's
// line says where they are on each frame of the film, and the game is told the
// speed that goes with it. Nothing may run on load but the table.
(() => {
  const W = window.WORLD, Z = window.MMO_ZONES, H = () => window.__media, P2 = window.LAP_PATH, D = Math.PI / 180;
  const every = (T, fn) => { const prev = T.pre; T.pre = () => { if (prev) prev(); fn(); }; };
  let early = 0; // frames played before the film's first: she is on her way through them too (hero.warm of them), so a stride is under way on frame 0
  const now = () => { const q = window.TRAILER.rec; return q ? (H().frame - q.f0) / q.every : Math.min(-1, early - (W.hero?.warm ?? 0)); };
  const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (a, b, f) => { const t = clamp((f - a) / (b - a)); return t * t * (3 - 2 * t); };
  const room = W.mode === 'room', clip = { far: 9000 };
  /** the sheet's line [[frame, x, y, z], ...], village metres, as the room's own place and speed a second (30 frames); straight on past its ends */
  const way = (keys) => {
    const n = keys.length, K = [1, 2, 3].map((c) => keys.map((k) => [k[0], k[c]]));
    const slope = (k, i) => { if (i === 0) return (k[1][1] - k[0][1]) / (k[1][0] - k[0][0]); if (i === n - 1) return (k[i][1] - k[i - 1][1]) / (k[i][0] - k[i - 1][0]); return (k[i + 1][1] - k[i - 1][1]) / (k[i + 1][0] - k[i - 1][0]); };
    const one = (k, f) => { if (f <= k[0][0]) return k[0][1] + slope(k, 0) * (f - k[0][0]); if (f >= k[n - 1][0]) return k[n - 1][1] + slope(k, n - 1) * (f - k[n - 1][0]); let i = 0; while (f > k[i + 1][0]) i++; const h = k[i + 1][0] - k[i][0], t = (f - k[i][0]) / h, u = t * t, w = u * t; return (2 * w - 3 * u + 1) * k[i][1] + (w - 2 * u + t) * h * slope(k, i) + (3 * u - 2 * w) * k[i + 1][1] + (w - u) * h * slope(k, i + 1); };
    const at = (f) => K.map((k, c) => one(k, f) + W.off[c]);
    return { at, speed: (f) => { const a = at(f - 0.25), b = at(f + 0.25); return a.map((v, i) => (b[i] - v) * 60); } };
  };
  /** every bone of a hero, frame by frame, for the spirit that stands between the two (../bodies.mjs) */
  const bones = (T, root, feet) => {
    if (W.mode !== 'path') return; const out = [], grab = T.grab, r = (v) => +v.toFixed(5);
    T.grab = function () {
      const q = T.rec; if (q && (H().frame - q.f0) % q.every === 0) {
        const p = feet(), J = {}; root.updateMatrixWorld(true);
        root.traverse((o) => { if (!o.isBone || J[o.name]) return; const e = o.matrixWorld.elements, u = [0, 4, 8].map((i) => Math.hypot(e[i], e[i + 1], e[i + 2])); J[o.name] = [e[12] - p.x, e[13] - p.y, e[14] - p.z, e[0] / u[0], e[1] / u[0], e[2] / u[0], e[4] / u[1], e[5] / u[1], e[6] / u[1], e[8] / u[2], e[9] / u[2], e[10] / u[2]].map(r); });
        out.push({ at: [p.x, p.y, p.z].map((v, i) => r(v - W.off[i])), joints: J, ...(out.length ? {} : { early }) });
        if (out.length % 20 === 0 || out.length >= W.hero.last) fetch('/__mmo/put?path=./bones.json', { method: 'POST', body: JSON.stringify(out) });
      }
      return grab.apply(this, arguments);
    };
  };

  // ------------------------------------------------------------- Sky Reach
  const sky = Z['sky-reach'], fly = sky.takes.fly;
  sky.takes.world = {
    warm: 0.2, ...(room ? { fly: true, floor: -120, roof: 600, margin: 0.5, swaps: fly.swaps } : {}), clip,
    async setup(M, A, T) {
      const g = A.g, p = g.player, S = W.hero, L = way(S.line), V = p.pos.constructor; A.progress('mq05', 0); if (g.fx) g.fx.levelPhrase = undefined; A.clear(); g.lanterns?.preview?.(false, true);
      A._look = { blur: 0, hurt: 0, wind: 0.5, trail: 'solid', near: false, part: false, storm: false, beams: false, loot: false, retag: true };
      g.physics.bounds.half = g.physics.bounds.top = Infinity; p.rescue = () => {}; p.noCatchT = 1e9;
      const a = L.at(-30), yaw = (f) => { const v = L.speed(f); return Math.atan2(v[0], v[2]); };
      A.place(a[0], a[2], yaw(-30), null, a[1] + 12); A.stick({ x: 0, y: 1 }); A.hold('sprint', true);
      let mode = 'foot';
      every(T, () => {
        if (!window.TRAILER.rec) early++;
        const f = now(), v = L.speed(f), q = L.at(f), h = yaw(f), s = Math.hypot(v[0], v[2]); g.rig.yaw = h; g.rig.fovKick = 0; p.noCatchT = 1e9; p.stamina = p.maxStamina;
        const want = f < S.leap ? 'foot' : f < S.dive ? 'air' : f < S.board ? 'dive' : 'board';
        if (want !== mode) {
          mode = want;
          if (want === 'air') { p.grounded = false; p.airTime = 0.02; }
          if (want === 'dive') p.setMode('dive');
          if (want === 'board') { p.toggleBoard(); p.boostT = 0.9; }
        }
        // her feet find the grass themselves; from the leap on she keeps to the line
        p.pos.x = q[0]; p.pos.z = q[2]; if (want === 'foot') { const y = A.ground(q[0], q[2], q[1] + 4, 12); p.pos.y = y ?? q[1]; } else p.pos.y = q[1];
        p.vel.set(v[0], want === 'foot' ? 0 : v[1], v[2]); p.yaw = h;
        if (want === 'air') p.grounded = false;
        if (want === 'board') { const turn = Math.atan2(Math.sin(yaw(f + 3) - h), Math.cos(yaw(f + 3) - h)) * 10; p.boardYaw = p.boardHeading = h; p.boardSpeed = s; p.boardLean += (Math.max(-1, Math.min(1, -turn / 1.6)) - p.boardLean) * 0.2; p.boardAir = 0.3; p.boardHold = false; }
      });
      // the place is the line's at the moment it is drawn, whatever a step of the motor did to it
      const look = p.updateVisual.bind(p); p.updateVisual = (dt, m) => {
        const f = now() + 0.5, q = L.at(f); if (mode === 'foot') p.grounded = true;
        q[1] += mode === 'dive' ? -0.9 * (1 - ease(S.dive, S.dive + 8, f)) : mode === 'board' ? -0.25 * (1 - ease(S.board, S.board + 6, f)) : 0; // the game lifts a diver 0.9 m in one step
        if (mode !== 'foot') p.pos.set(...q); else { p.pos.x = q[0]; p.pos.z = q[2]; } p.vel.set(...L.speed(f)); if (mode === 'foot') p.vel.y = 0; look(dt, m);
        if (mode === 'dive') { const v = L.speed(f), down = Math.atan2(-v[1], Math.hypot(v[0], v[2])); p.bodyTilt.rotation.x = ease(S.dive - 1, S.dive + 9, f) * (Math.PI / 2 + 0.12 * Math.max(0, down)); } // an arrow, along the way she falls
      };
      const limbs = p.hero.update.bind(p.hero); p.hero.update = (...a) => { if (mode === 'dive') p.hero.anim.pitch = 1; limbs(...a); }; // arms back
      bones(T, p.root, () => p.pos); void V; A.hideClutter(); await M.secs(0.5);
    },
  };

  // ------------------------------------------------------------- Driftwood
  const dw = Z.driftwood;
  /** the hour as the room has it, but with its sun where Sky Reach has hers; the sea half out */
  const day = async (M, A) => {
    const env = A.g.world.env, [az, el] = W.sheet.road.sun, s = [Math.sin(az * D) * Math.cos(el * D), Math.sin(el * D), -Math.cos(az * D) * Math.cos(el * D)];
    env.lightDir = (o) => { [o.x, o.y, o.z] = s; return o; };
    A.clean(true); A.tide(W.sheet.road.tide); await M.frames(40);
  };
  /**
   * A bar of sand from the road to the island's beach, where the room has a few metres of deep water: the land
   * itself is raised (its drawn mesh, the height the sea reads for its shallows and its foam, and a solid).
   */
  const bar = (A) => {
    const g = A.g, T = g.world.terrain, n = T.n, c = T.cell, o = T.origin, B = W.sheet.road.bar, U = T.upper, up = new Map();
    const tex = g.gfx.terrain.heightTex, half = tex.image.data, toHalf = (v) => { const s = v < 0 ? 0x8000 : 0, a = Math.abs(v); if (a < 6.2e-5) return s; const e = Math.floor(Math.log2(a)); return s | ((e + 15) << 10) | Math.round((a / 2 ** e - 1) * 1024); };
    const top = (x, z) => { // how high the bar is here: [its line through x, how wide it lies, its foot]
      const k = P2.line(B.high, x), mid = P2.line(B.mid, x), wide = P2.line(B.wide, x), t = Math.abs(z - mid) / wide, wob = 0.16 * Math.sin(x * 0.7 + z * 0.43) + 0.12 * Math.sin(z * 0.9 - x * 0.31);
      return k + wob * 0.6 - (t < 1 ? 0.25 * t * t : 0.25 + (t - 1) * wide * 0.32);
    };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = o + i * c, z = o + j * c; if (x > B.to || x < -272 || Math.abs(z - B.mid[0][1]) > 90) continue; const k = j * n + i, h = top(x, z), was = U[k]; if (h <= was) continue; up.set(k, [was, h]); }
    for (const [k, [, h]] of up) { U[k] = h; half[k] = toHalf(h); } tex.needsUpdate = true;
    // the mesh: its corners stand on the grid's
    const sand = [0.93, 0.76, 0.35]; let moved = 0;
    let like = null; const there = new Set();
    g.gfx.terrain.upper.traverse((m) => {
      const P = m.geometry?.attributes?.position; if (!P || !m.geometry.attributes.aRock) return; let any = false; if (m.geometry.index) throw new Error('the land is indexed now'); const C = m.geometry.attributes.color, R = m.geometry.attributes.aRock, N = m.geometry.attributes.normal, a = P.array;
      for (let v = 0; v < P.count; v++) { const i = Math.round((P.getX(v) - o) / c), j = Math.round((P.getZ(v) - o) / c), u = up.get(j * n + i); if (!u) continue; P.setY(v, U[j * n + i]); if (C) C.setXYZ(v, ...(W.sand ?? sand)); if (R) R.setW(v, 0); any = true; moved++; }
      if (!any) return; like = m; for (let v = 0; v < P.count; v += 3) there.add(Math.floor(((a[v * 3 + 2] + a[v * 3 + 5] + a[v * 3 + 8]) / 3 - o) / c) * n + Math.floor(((a[v * 3] + a[v * 3 + 3] + a[v * 3 + 6]) / 3 - o) / c));
      if (N) for (let v = 0; v < P.count; v++) { const i = Math.round((a[v * 3] - o) / c), j = Math.round((a[v * 3 + 2] - o) / c), q = j * n + i; if (!up.has(q)) continue; const dx = (U[q + 1] - U[q - 1]) / (2 * c), dz = (U[q + n] - U[q - n]) / (2 * c), l = Math.hypot(dx, 1, dz); N.setXYZ(v, -dx / l, 1 / l, -dz / l); } // smooth, as sand is
      for (const q of [P, C, R, N]) if (q) q.needsUpdate = true; m.frustumCulled = false;
    });
    // cells the room left out, because nothing but water was there, get a piece of their own
    const pos = [], own = []; for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const k = j * n + i; if (![k, k + 1, k + n, k + n + 1].some((q) => up.has(q))) continue; const at = (a, b) => [o + (i + a) * c, U[(j + b) * n + i + a], o + (j + b) * c]; const two = [...at(0, 0), ...at(0, 1), ...at(1, 0), ...at(1, 0), ...at(0, 1), ...at(1, 1)]; pos.push(...two); if (!there.has(k)) own.push(...two); }
    if (like && own.length) {
      const G = like.geometry, g2 = new G.constructor(), count = own.length / 3, BA = G.attributes.position.constructor, fill = { position: own, normal: own.map((_, i) => (i % 3 === 1 ? 1 : 0)), color: own.map((_, i) => (W.sand ?? sand)[i % 3]) };
      for (const [name, A0] of Object.entries(G.attributes)) g2.setAttribute(name, new BA(new Float32Array(fill[name] ?? count * A0.itemSize), A0.itemSize));
      const mesh = new like.constructor(g2, like.material); mesh.position.copy(like.position); mesh.frustumCulled = false; mesh.receiveShadow = like.receiveShadow; mesh.onBeforeRender = like.onBeforeRender; like.parent.add(mesh);
    }
    g.physics.addMesh(new Float32Array(pos)); W.moved = [up.size, moved, own.length / 18];
  };
  dw.takes.world = {
    hour: 7.4, weather: 'clear', warm: 0.3, ...(room ? { fly: true, floor: -60, roof: 400, margin: 0.5 } : {}), clip, swaps: room ? dw.takes.fly.swaps : undefined,
    async setup(M, A, T) {
      const g = A.g, p = g.player, S = W.hero, L = way(S.line); A.story('mq02', 0); A.clear(); bar(A); g.vfx.dust = () => {}; // its puffs are drawn as hard balls: the hub has sand
      await day(M, A);
      g.physics.addBox(-300, -1, W.sheet.road.at[1] + W.off[2], 28, 1, 60); // the road between the squares, flat as it is to the kerb; the bar's own solid goes on from there
      p.unstick = () => {}; if (g.unstuck) { g.unstuck.rescue = () => {}; g.unstuck.update = () => {}; }
      const yaw = (f) => { const v = L.speed(f); return Math.atan2(v[0], v[2]); }, a = L.at(S.frame - 14);
      A.place(a[0], a[2], yaw(S.frame), a[1]); A.stick({ x: 0, y: 1 }); A.hold('sprint', true); if (S.sheathe !== false) A.sheathe();
      let air = true;
      every(T, () => {
        const f = Math.max(now(), S.frame - 14), v = L.speed(f), q = L.at(f), h = yaw(f); g.cam.yaw = h; g.cam.autoFollow = false;
        p.pos.x = q[0]; p.pos.z = q[2]; p.vel.x = v[0]; p.vel.z = v[2]; p.yaw = h; if (p.iframes !== undefined) p.iframes = 0.2;
        g.heroMoveOverride = f < S.land ? 'fall' : f < S.land + 12 ? 'sprint' : null; // his knees take the fall, and he is off at once
        if (f < S.land) { p.pos.y = q[1]; p.vel.y = v[1]; p.grounded = false; } else if (air) { air = false; p.pos.y = q[1] + 0.02; p.vel.y = -3; }
      });
      // the game keeps a player within 26 m of the square, and the road is further: his place is put right after each of its steps
      const step = p.step.bind(p); p.step = (dt, i) => { step(dt, i); const f = Math.max(now(), S.frame - 14) + 0.5, q = L.at(f); p.pos.x = q[0]; p.pos.z = q[2]; const v = L.speed(f); if (f < S.land) { p.pos.y = q[1]; p.anim.vy = Math.min(-9, v[1]); } else if (f < S.land + 12) p.anim.speed = Math.hypot(v[0], v[2]); };
      bones(T, g.hero.root, () => p.pos); A.hideClutter(); await M.secs(0.3);
    },
  };
  // the skies, all round (record.mjs <sheet> sky)
  sky.takes.sky = { warm: 1, clip, async setup(M, A) { A.progress('mq05', 0); A.clear(); A._look = { blur: 0, hurt: 0, wind: 0, storm: false, beams: false, loot: false, retag: true }; } };
  dw.takes.sky = { warm: 1, clip, hour: 7.4, weather: 'clear', async setup(M, A) { A.clear(); await day(M, A); } };
})();
