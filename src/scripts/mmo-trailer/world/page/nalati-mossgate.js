// Who rides and who runs in `nalati-mossgate` (../sheets/nalati-mossgate.mjs):
// takes laid over the recorder's table after heroes.js. The rider's horse is at
// the gallop of his own game and leaps the kerb; the lamplighter runs on his
// short legs, slows, and stands getting his breath back. The sheet's line says
// where they are, the game is told the speed that goes with it. Both lands come
// down to the road with their own ground, grass and flowers, as far as the
// alpha's strip needs. Nothing may run on load but the table.
(() => {
  const W = window.WORLD, Z = window.MMO_ZONES, H = () => window.__media, line = (k, f) => window.LAP_PATH.line(k, f);
  const every = (T, fn) => { const prev = T.pre; T.pre = () => { if (prev) prev(); fn(); }; };
  const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (a, b, f) => { const t = clamp((f - a) / (b - a)); return t * t * (3 - 2 * t); };
  const room = W.mode === 'room', fly = room ? { fly: true, floor: -60, roof: 400, margin: 0.5 } : {}, clip = { far: 9000 }, MID = 281.25;
  /** the film's frame, also before the take starts: the run-up is on the same line, so that a stride goes on into the first frame */
  const film = (lead, warm) => { let from = null; return { start: () => { from = H().frame + lead + Math.round(warm * 60) + 2; }, now: () => { const q = window.TRAILER.rec; return q ? (H().frame - q.f0) / q.every : from === null ? -1e3 : (H().frame - from) / 2; } }; };
  /** the sheet's line [[frame, x, z], ...] in the room's metres */
  const way = (keys) => {
    const a0 = keys[0][0], at = (f) => { const g = Math.max(0, Math.min(keys.length - 1.001, f - a0)), i = Math.floor(g), k = g - i, p = keys[i], q = keys[i + 1], o = f < a0 ? f - a0 : 0; return [1, 2].map((c) => p[c] + (q[c] - p[c]) * (k + o) + W.off[c === 1 ? 0 : 2]); };
    const speed = (f) => { const a = at(f - 1), b = at(f + 1); return [(b[0] - a[0]) * 15, (b[1] - a[1]) * 15]; };
    return { at, speed, yaw: (f) => { const a = at(f - 4), b = at(f + 4), d = [b[0] - a[0], b[1] - a[1]]; return Math.hypot(...d) < 0.02 ? null : Math.atan2(...d); } };
  };
  /** the game's clock against the film's */
  const clock = (keys, now) => { const h = H(), step = h.step; let last = h.frame, t = h.now(); h.now = () => { while (last < h.frame) { last++; t += step * line(keys, now()); } return t; }; };
  /** how the strip rises from the road (0) to the land's edge (1), u metres from the road's middle; and what keeps it over the hub's own ground */
  const rise = (u) => { const t = clamp((u - 10) / 21.25); return t * t * (3 - 2 * t); }, over = (x, u) => 0.03 + 0.25 * ease(8, 10.5, u) + 0.1 * ease(10, 16, u) * ease(31.2, 26, u); // (over the turn-in's kerb stones too)
  /** what is heard, on the frames of the film (path-<zone>/marks.json) */
  const marks = [], mark = (f, what) => { if (W.mode !== 'path' || f < 0) return; marks.push([+f.toFixed(1), what]); fetch('/__mmo/put?path=./marks.json', { method: 'POST', body: JSON.stringify(marks) }); };
  /** the cut square moves toward the road, so that the strip is in the picture too */
  const reach = (T, dir) => { if (!room) return; const c = window.MMO_ZONES[W.zone ?? W.hero.zone].centre; every(T, () => { window.MMO.box[1] = c[2] + dir * W.hero.reach; }); };

  // ----------------------------------------------------------------- Nalati
  const N = Z.nalati;
  N.takes.world = {
    warm: 0.1, hour: 8.3, ...fly, clip, swaps: room ? N.takes.fly.swaps : undefined,
    async setup(M, A, T) {
      const g = A.g, S = W.hero, L = way(S.way), F = film(S.lead, 0.1), p = g.player, s = g.steed, land = g.world.zone, n = land.n;
      A.progress('mq_stones'); A.clean(true); A.clear();
      // ---- the meadow comes down to the kerb: the room's own height map, which its ground and every blade stand on
      const old = land.heights.slice(), at = (a, x, z) => { const fx = (x + 310) / 2, fz = (z + 310) / 2, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * n + i; return (a[k] * (1 - u) + a[k + 1] * u) * (1 - v) + (a[k + n] * (1 - u) + a[k + n + 1] * u) * v; };
      const height = (x, z, edge) => { const u = z + MID; return u < 7.9 ? -0.1 : Math.min(edge, 15 + 0.2 * (edge - 15)) * rise(u) + over(x, u); };
      for (let j = 0; j < 30; j++) { const z = -310 + 2 * j; for (let i = 0; i < n; i++) land.heights[j * n + i] = z < -276 ? -4 : height(-310 + 2 * i, z, old[30 * n + i]); }
      const geo = g.world.terrain.mesh.geometry, P = geo.attributes.position, Q = geo.attributes.normal, h = land.heights;
      for (let j = 0; j < 32; j++) for (let i = 0; i < n; i++) { const k = j * n + i, nx = h[j * n + Math.max(0, i - 1)] - h[j * n + Math.min(n - 1, i + 1)], nz = h[Math.max(0, j - 1) * n + i] - h[(j + 1) * n + i], l = Math.hypot(nx, 4, nz); P.setY(k, h[k]); Q.setXYZ(k, nx / l, 4 / l, nz / l); }
      P.needsUpdate = Q.needsUpdate = true; let tex = false;
      g.engine.scene.traverse((o) => {
        const u = o.material && o.material.uniforms; if (!tex && u && u.uHeightTex) { u.uHeightTex.value.needsUpdate = true; tex = true; }
        if (!o.isInstancedMesh) return; const a = o.instanceMatrix.array; let hit = false;
        for (let i = 0; i < o.count; i++) { const x = a[i * 16 + 12], z = a[i * 16 + 14]; if (z < -250.5 && z > -305 && Math.abs(x) < 305) { a[i * 16 + 13] += z < -270 ? -60 : at(h, x, z) - at(old, x, z); hit = true; } if (z < -243 && z > -305 && (at(old, x, z) > 17 || (o.count === 1 && z < -250.5) || (z < -250.5 && z > -270 && a[i * 16 + 13] - at(h, x, z) > 0.8))) { a[i * 16 + 13] -= 900; hit = true; } /* what stood on the cliff that is cut there */ } if (hit) o.instanceMatrix.needsUpdate = true;
      });
      if (!tex) throw new Error('nalati: no height map found');
      // the bushes and the tufts on the ledges are kept in lists of their own
      const shift = (x, y, z) => (z < -243 && at(old, x, z) > 17 ? -900 : z < -250.5 && z > -305 ? (z < -270 ? y - 60 : y + at(h, x, z) - at(old, x, z)) : y);
      for (const c of g.world.bushes.chunks.values()) for (const l of c.values()) for (const b of l) b.y = shift(b.x, b.y, b.z); g.world.bushes.lastKey = '';
      for (const t of g.world.cliffs?.tuftAt ?? []) t.m.elements[13] = shift(t.x, t.m.elements[13], t.z);
      g.world.terrain.backdrop.visible = false;
      const ground = (x, z) => (z > -250 ? g.world.ground(x, z) : z + MID > 7.5 ? at(h, x, z) + (z + MID < 8.4 ? 0.1 : 0) : 0);
      // ---- nobody else by the gate, and no eagle in the lens
      g.gateRiders.update = () => {}; for (const m of g.skyViews.bird.meshes) m.visible = false; A.hideClutter();
      const [x0, z0] = L.at(-40); A.ride(8, -200, Math.PI); void x0; void z0; s.setCoat({ coat: 0xd9d5cc, points: 0x9a9894, white: 0.15 }, 0.37); s.holding = true;
      A.stick({ moveY: 1, hold: ['sprint'] });
      s.heightAt = ground; g.unstuck && (g.unstuck.update = () => {}); p.brinkAhead = () => false;
      s.onFootfall = (e) => mark(F.now(), e.landing ? 'landing' : 'hoof');
      let up = false; F.start();
      p.moveMounted = (dt) => {
        const f = F.now(), q = L.at(f), v = L.speed(f), yaw = L.yaw(f) ?? s.yaw, k = line(S.clock, f), sp = Math.hypot(...v) / k, y = ground(...q);
        s.yawRate = Math.atan2(Math.sin(yaw - s.yaw), Math.cos(yaw - s.yaw)) / Math.max(dt, 1e-3); s.yaw = yaw; s.speed = sp; s.holding = true;
        if (!up && f >= S.jump) { up = true; s.jump(); mark(f, 'leap'); }
        p.pos.x = s.x = q[0]; p.pos.z = s.z = q[1]; s.y = y; p.pos.y = y + s.air; p.yaw = yaw; p.vel.set(v[0] / k, 0, v[1] / k); p.body.grounded = true; g.rig.yaw = g.rig.view = g.rig.moveYaw = yaw + Math.PI;
        // the grass goes down under him, as the room lays it under its beasts
        for (const d of [-0.5, 1.3]) g.world.push(q[0] + Math.sin(yaw) * d, y, q[1] + Math.cos(yaw) * d, 1.5, true);
      };
      // the forest keeps the models it has for a lens by the road: it swaps them while a frame is being taken
      if (room) {
        const F2 = g.world.flora, V = g.engine.camera.position.clone().set(12, 4, -262), R2 = g.world.cliffs; F2.update(V); F2.update = () => {};
        // the cliffs' stones too; none of them may hang where the land has been brought down
        for (const s2 of R2.sets) { s2.places.forEach((q, i) => { const e = q.m.elements; if (e[14] < -238 && e[14] > -305 && (at(old, e[12], e[14]) > 17 ? e[14] < -243 : e[13] - ground(e[12], e[14]) > 0.6)) e[13] -= 900; q.m.toArray(s2.farM, i * 16); }); s2.far.instanceMatrix.array.set(s2.farM); s2.far.instanceMatrix.needsUpdate = true; s2.ids = []; }
        for (const t of R2.talusAt) { const e = t.m.elements; if (t.z < -243 && t.z > -305) e[13] = t.z < -270 || at(old, t.x, t.z) > 17 ? -900 : e[13] + (t.z < -250.5 ? at(h, t.x, t.z) - at(old, t.x, t.z) : 0); }
        R2.tick = 0; R2.update(V); R2.update = () => {}; g.engine.culled.begin = () => {};
      }
      reach(T, -1); clock(S.clock, F.now);
      await M.frames(S.lead);
    },
  };

  // --------------------------------------------------------------- Mossgate
  const G = Z.mossgate;
  G.takes.world = {
    warm: 0.1, hour: 7.6, ...fly, clip, swaps: room ? G.takes.fly.swaps : undefined,
    async setup(M, A, T) {
      const g = A.g, S = W.hero, L = way(S.way), F = film(S.lead, 0.1), p = g.player, scene = g.engine.scene, land = g.world.H;
      A.story({ chapter: 'end', fires: 'all' }); A.clear(); A.clean(true); A.fullSize();
      const edge = (x) => land.h(Math.max(-250, Math.min(250, x)), 250) - 250, height = (x, z) => { const u = MID - z; return z <= 250 ? land.h(x, z) : u < 7.9 ? 250 : 250 + edge(x) * rise(u) + over(x, u); };
      // ---- the meadow comes down to the kerb: a strip in the room's own ground, and its own grass told to grow there
      let chunk = null; scene.traverse((o) => { if (o.name === 'far-country') o.visible = false; if (!chunk && o.isMesh && !o.isInstancedMesh && o.parent && o.parent.name === 'terrain' && o.geometry.attributes.normal && o.geometry.attributes.position.count === 41 * 41) chunk = o; });
      const C = chunk.geometry, B = C.attributes.position.constructor, nx = 401, nz = 20, pos = new Float32Array(nx * nz * 3), nor = new Float32Array(nx * nz * 3), idx = [];
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = -250 + i * 1.25, z = 250 + j * 1.25, k = (j * nx + i) * 3, a = height(x - 1, z) - height(x + 1, z), b = height(x, z - 1) - height(x, Math.min(z + 1, 273)), l = Math.hypot(a, 2, b); pos.set([x, height(x, Math.min(z, 273.3)), z], k); nor.set([a / l, 2 / l, b / l], k); }
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, c = a + nx; idx.push(a, c, a + 1, a + 1, c, c + 1); }
      const geo = C.clone(); geo.setAttribute('position', new B(pos, 3)); geo.setAttribute('normal', new B(nor, 3)); geo.setIndex(new (C.index.constructor)(new Uint32Array(idx), 1)); geo.computeBoundingBox(); geo.computeBoundingSphere();
      const strip = new chunk.constructor(geo, chunk.material); strip.name = 'mmo-strip'; strip.frustumCulled = false; scene.add(strip);
      const GROW = [['step(abs(base.y), 249.0)', 'step(-249.0, base.y) * step(base.y, 271.0)'], ['vec4 gt = texture2D(uGroundTex, groundUv(base));', 'vec4 gt = texture2D(uGroundTex, groundUv(base)); if (base.y > 249.5) { float ap = smoothstep(21.25, 0.0, base.y - 250.0); gt.r = 250.0 + (gt.r - 250.0) * ap + 0.28 + 0.1 * smoothstep(21.25, 15.0, base.y - 250.0) * smoothstep(0.0, 5.0, base.y - 250.0); }']]; let grown = 0;
      scene.traverse((o) => { if (o.name === 'grass') o.traverse((m) => { if (!m.material || !m.material.vertexShader) return; for (const [a, b] of GROW) { if (!m.material.vertexShader.includes(a)) throw new Error('mossgate: the grass has changed: ' + a); m.material.vertexShader = m.material.vertexShader.replace(a, b); } m.material.needsUpdate = true; grown++; }); });
      if (!grown) throw new Error('mossgate: no grass found');
      // ---- no hoops of the glide races in the sky: they would be read as the film's
      const hoops = g.systems.find((q) => q && q.byId instanceof Map && q.byId.has('drift')).list.flatMap((c) => (c.def ?? c).gates).filter((q) => q.y > 12).map((q) => [q.x, land.h(q.x, q.z) + q.y, q.z, q.r + 5]);
      scene.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || !o.parent || o.parent.name !== 'dressing') return; const p = o.geometry.attributes.position; let hit = false; for (let i = 0; i < p.count; i++) for (const [x, y, z, r] of hoops) if (Math.abs(p.getX(i) - x) < r && Math.abs(p.getZ(i) - z) < r && Math.abs(p.getY(i) - y) < r) { p.setXYZ(i, x, -900, z); hit = true; break; } if (hit) p.needsUpdate = true; });
      // ---- the hill that walks the downs goes by behind the gate (src/game/happenings.ts)
      const hap = g.systems.find((q) => q && q.hillAtU); hap.hillAtU = (u, out) => out.set(S.hill[0] + (u - 1) * S.hill[2], 0, S.hill[1] + (u - 1) * S.hill[3]);
      // ---- he runs, slows and stands
      A.place(4, 240, Math.PI); A.hideClutter(); p.sheathed = true; for (let i = 0; i < 60 && !hap.hill; i++) { hap.hillU = 1; hap.hillAtU(1, hap.hillPos); await M.frames(1); } F.start(); { hap.hillU = 1; hap.hillAtU(1, hap.hillPos); hap.hillYaw = Math.atan2(S.hill[2], S.hill[3]); for (const l of hap.legs) { hap.restSpot(l, 0, l.foot); l.foot.y = hap.groundY(l.foot.x, l.foot.z); l.t = -1; } }
      let yaw = Math.PI, foot = 0, steps = [];
      const led = (dt) => {
        const f = F.now(), q = L.at(f), v = L.speed(f), k = line(S.clock, f), want = L.yaw(Math.min(f, S.stop - 6)), tread = Math.floor(p.anim.phase / Math.PI); if (tread !== foot) { foot = tread; if (Math.hypot(...v) > 0.5) mark(f, 'foot'); } hap.legs.forEach((l, i) => { if (steps[i] >= 0 && l.t < 0) mark(f, 'hill'); steps[i] = l.t; }); if (want !== null) yaw = want;
        p.pos.set(q[0], height(q[0], q[1]), q[1]); p.vel.set(v[0] / k, 0, v[1] / k); p.yaw = yaw; p.anim.phase += 0.75 * Math.hypot(...v) / k / (0.52 + Math.min(1, Math.hypot(...v) / k / 7.9) * 0.62) * dt; /* quick short steps: his game's are 3.6 m long at this speed */ p.grounded = true; p.state = 'normal'; p.sprinting = f < S.stop - 20; p.lean = 0; g.cam.yaw = yaw;
      };
      // outside his square he counts as lost: he would be let go and put back by the last fire
      Object.defineProperty(p, 'override', { configurable: true, get: () => led, set: () => {} }); p.teleport = () => {};
      // he leans back to stop, then his whole small body breathes; and slowly he looks up, and round
      const rig = p.rig, put = rig.apply.bind(rig), part = (name) => rig.index(name);
      rig.apply = (dt, rate) => {
        const f = F.now(), t = (f - S.stop) / 30, brake = ease(68, 76, f) * (1 - ease(84, 94, f)), puff = ease(80, 92, f) * (0.35 + 0.65 * Math.exp(-Math.max(0, t) * 0.5)), breath = Math.sin(t * 2 * Math.PI * 1.15), up = ease(98, 124, f), turn = ease(112, 160, f);
        rig.r(part('spine'), -0.28 * brake + 0.13 * puff + 0.1 * puff * breath, 0.12 * turn); rig.r(part('head'), 0.06 * brake - 0.05 * puff * breath - 0.34 * up, 0.5 * turn); rig.p(part('hips'), 0, 0.012 * puff * breath, 0); rig.r(part('cape'), 0.06 * puff * breath);
        put(dt, rate);
      };
      reach(T, 1); clock(S.clock, F.now);
      await M.frames(S.lead);
    },
  };
  for (const z of [N, G]) z.takes.sky.hour = z.takes.world.hour;
})();
