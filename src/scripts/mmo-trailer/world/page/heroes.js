// Who travels, room by room: takes added to the recorder's table (../../layers
// /page/rooms.js) by ../record.mjs. Each is the room's own hero under its own
// controls, staged so that he is where the sheet (../sheets) wants him on the
// film's frame. window.WORLD = { mode, sheet, hero }; mode is
//   path   no pictures: where he goes
//   hero   the game as it draws him, for his own layer
//   room   the 500 m square alone, without him, but with his shadow and his dust
// Beyond the square's edge each room gets the road as a solid (road in the
// sheet), so he really runs across the gap. Nothing may run on load but the table.
(() => {
  const W = window.WORLD, Z = window.MMO_ZONES, H = () => window.__media;
  const every = (T, fn) => { const prev = T.pre; T.pre = () => { if (prev) prev(); fn(); }; };
  /** the film's frame; negative while it is being set up */
  const now = () => { const q = window.TRAILER.rec; return q ? (H().frame - q.f0) / q.every : -1; };
  const line = (k, f) => window.LAP_PATH.line(k, f);
  /** the game's clock against the film's: keys [[frame, times], ...] */
  const clock = (keys) => { if (!keys) return; const h = H(), step = h.step; let last = h.frame, t = h.now(); h.now = () => { while (last < h.frame) { last++; t += step * line(keys, now()); } return t; }; };
  const fly = W.mode === 'room' ? { fly: true, floor: -150, roof: 400, margin: 0.5, clip: { far: 9000 } } : { clip: { far: 9000 } };
  /** the ground between two squares as a solid: the sheet's line of [x, y, z], in the room's metres, half metres wide */
  const road = (put) => {
    const line = W.sheet.road.line.map((p) => p.map((v, i) => v + W.off[i])), half = W.sheet.road.half;
    W.road = (z) => { let i = 0; while (i < line.length - 2 && z > line[i + 1][2]) i++; const a = line[i], b = line[i + 1]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (z - a[2]) / (b[2] - a[2]))); };
    line.slice(1).forEach((b, i) => { const a = line[i], L = Math.hypot(b[1] - a[1], b[2] - a[2]), p = Math.atan2(b[1] - a[1], b[2] - a[2]); put([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.cos(p), (a[2] + b[2]) / 2], [half, 1, L / 2 + 0.05], { x: -Math.sin(p / 2), y: 0, z: 0, w: Math.cos(p / 2) }); });
  };

  // ----------------------------------------------------------- Signal Dunes
  // The courier off the crest by the south gate, down its slip face on his boots, through the gate and out on the road.
  Z['signal-dunes'].takes.world = {
    hour: 'golden', warm: 0.05, ...fly,
    swaps: W.mode === 'room' ? Z['signal-dunes'].takes.fly.swaps : undefined,
    async setup(M, A, T) {
      const g = A.g, m = g.motor, S = W.hero, hy = (x, z) => g.terrain.heightAt(x, z), V = g.THREE.Vector3;
      A.clean(true); A.story('main_04_bones'); A.clear();
      road((at, half, q) => g.physics.createCollider(g.RAPIER.ColliderDesc.cuboid(...half).setTranslation(...at).setRotation(q).setCollisionGroups((2 << 16) | 0xffff)));
      // one sun over the whole world: Brasscap's is fixed, so the dunes take its side
      if (S.sun) for (const q of Object.values(g.MOODS)) { q.sunAz = S.sun[0]; q.sunEl = S.sun[1]; }
      // the square's edge is no wall here
      const move = m.moveCC, extras = m.extras; m.rescue = () => {}; m.safetyNet = () => {};
      m.moveCC = function (...d) { const go = Math.hypot(d[0], d[2]), v0 = Math.hypot(m.vel.x, m.vel.z); if (!T.up && go && v0 > 5) T.step = go / v0; if (T.up && go) { const h = Math.atan2(S.way[S.way.length - 1][0] - m.pos.x, S.ahead ?? 12), s = line(S.pace, now()) * T.step * Math.min(3, T.owed); T.owed = 0; d[0] = Math.sin(h) * s; d[2] = Math.cos(h) * s; } const p = this.center.clone(); move.apply(this, d); const q = this.cc.computedMovement(); this.center.set(p.x + q.x, p.y + q.y, p.z + q.z); this.syncBody(); };
      m.extras = function (...a) { const v = this.vel.clone(); extras.apply(this, a); this.vel.copy(v); this.exX = this.exZ = 0; };
      Object.assign(m.tuning, { muHard: 0.07, muSalt: 0.07, carveRateLow: 2.6, carveRateHigh: 1.9, carveBleed: 0.01, launchAccel: S.launch ?? 60 });
      for (const b of [g.fx?.dust, g.fx?.glow]) b?.mesh.layers.disableAll(); // clear puffs would carry this sky with them; the joiner's trail.js does the dust
      every(T, () => { for (const c of g.camels.list) if (c.role === 'herd' && c.root) c.root.visible = false; });
      // steered from place to place, as a player would, by the way he faces
      const way = S.way; let k = 0, on = false;
      const steer = () => {
        while (k < way.length - 1 && (way[k][0] - m.pos.x) * (way[k + 1][0] - way[k][0]) + (way[k][1] - m.pos.z) * (way[k + 1][1] - way[k][1]) < (way[k][2] ?? 5)) k++;
        const last = k === way.length - 1; // on the last one he keeps to its line, south
        const dx = way[k][0] - m.pos.x, dz = last ? S.ahead ?? 12 : way[k][1] - m.pos.z; g.cam.yaw = Math.atan2(-dx, -dz);
        // in the air and at this speed he would hardly turn: he is helped round, so many radians a second
        if (on && S.turn) { let a = Math.atan2(dx, dz) - Math.atan2(m.vel.x, m.vel.z); a = Math.atan2(Math.sin(a), Math.cos(a)); a = Math.max(-S.turn / 60, Math.min(S.turn / 60, a * 0.2)); const c = Math.cos(a), s = Math.sin(a), { x, z } = m.vel; m.vel.x = x * c + z * s; m.vel.z = z * c - x * s; }
      };
      A.place(S.from[0], S.from[1], A.face(...S.from, ...way[0])); every(T, steer); A.stick({ x: 0, y: 1 }); A.hold('dash', true); await M.secs(S.lead ?? 0.8);
      // the surf pose of the room's own trailer: the body leans to the slope under both boots
      const rig = g.playerRig, anim = rig.anim, up = new V(0, 1, 0), n = new V(), turn = new g.THREE.Quaternion(); let soft = null, keep = [1, 0, 0];
      const ground = (x, z) => (z > 249 ? W.road(z) : hy(x, z));
      anim.update = (dt, d) => {
        if (on && !T.up && (m.state === 'slide' || now() > 0)) {
          const { x, z } = m.pos, r = 0.45; n.set(ground(x - r, z) - ground(x + r, z), 2 * r, ground(x, z - r) - ground(x, z + r)).normalize(); soft = soft ? soft.lerp(n, 0.18).normalize() : n.clone();
          if (m.state === 'slide') keep = [d.tuck, d.slope, d.carve];
          if (m.pos.y - ground(x, z) < 0.6) { d.mode = 'slide'; d.land = 0; [d.tuck, d.slope, d.carve] = keep; }
          d.lookYaw = 0; rig.group.quaternion.setFromUnitVectors(up, soft).multiply(turn.setFromAxisAngle(up, m.yaw));
        }
        if (T.up) { T.lean = Math.min(1, (T.lean ?? 0) + 1 / 14); d.mode = 'ground'; d.sprint = 1; d.speed = Math.max(d.speed, 11.5); rig.group.quaternion.setFromAxisAngle(up, m.yaw).multiply(turn.setFromAxisAngle(new V(1, 0, 0), (S.lean ?? 0.24) * T.lean)); } // all he has
        Object.getPrototypeOf(anim).update.call(anim, dt, d);
      };
      const start = () => { on = true; A.hold('slide', true); A.hold('dash', false); };
      for (let i = 0; i < 400 && m.pos.x < S.over; i++) await M.frames(1); start();
      // how fast he is on the film: he is held to the sheet's pace
      every(T, () => { const v = Math.hypot(m.vel.x, m.vel.z), f = now(); if (f < 0 || !S.pace || v < 1) return; const want = line(S.pace, f); if (T.up) { const h = Math.atan2(way[k][0] - m.pos.x, S.ahead ?? 12); m.vel.x = Math.sin(h) * want; m.vel.z = Math.cos(h) * want; return; } m.vel.x *= 1 + (want / v - 1) * 0.35; m.vel.z *= 1 + (want / v - 1) * 0.35; });
      // on the level he gets up and runs
      if (S.rise) every(T, () => { T.owed = (T.owed ?? 0) + 1; /* a step the motor left out is made up for in the next */ if (on && !T.up && m.pos.z > S.rise) { T.up = true; T.owed = 1; A.hold('slide', false); } }); // no dash here: at this speed it is a dodge roll
      if (S.hop) every(T, () => { if (S.hop.includes(Math.round(now() * 2) / 2)) A.hold('jump', true); else A.hold('jump', false); });
      for (const s of S.wait ? [S.wait] : []) await M.secs(s);
      A.hideClutter();
      // out on the road the desert beyond the square would stand in front of his boots
      if (W.mode === 'hero') every(T, () => { if (m.pos.z > 249 && !T.bare) { T.bare = true; g.scene.traverse((o) => { if (/^Sand /.test(o.name)) o.layers.disableAll(); }); } });
    },
    async action() { clock(W.hero.clock); },
  };

  // --------------------------------------------------------------- Brasscap
  // The drifter at a full gallop: over the road, under the arch and into the town.
  Z.brasscap.feet = () => window.MEDIA_ADAPTER.g.horse.pos; // the horse's, not the rider's
  Z.brasscap.takes.world = {
    warm: 0.3, ...fly, floor: -140, // with its own air: without it the land is dark, the light in the haze is half its look
    async setup(M, A, T) {
      const g = A.g, st = g.state, h = g.horse, p = g.player.pos, S = W.hero;
      A.story('mq12', 16, { take: true }); for (const id of ['hat_trail_stetson', 'coat_canvas_duster']) { st.giveItem(id, 1); st.equip(id); } st.giveItem('knife_bowie', 1); st.equip('knife_bowie', 'melee'); A.marks(false); A._noHorse = false;
      const { Vector3: V, Quaternion: Q } = A.THREE; road((at, half, q) => g.physics.addBox(new V(...at), new V(...half), new Q(q.x, q.y, q.z, q.w)));
      g.physics.world.forEachCollider((c) => { const e = c.shapeType() === 1 && c.halfExtents(); if (e && Math.max(e.x, e.z) > 200 && Math.min(e.x, e.z) < 1) c.setEnabled(false); }); // the wall round the square
      g.unstuck.rescue = () => 'held'; g.unstuck.update = () => {};
      await A.put(M, 256, 40, 0); h.warp(p.x + 0.8, p.y, p.z, 0); await M.frames(3); h.mount(); await M.secs(0.6); A.stick({ x: 0, y: 1 }); A.I.inject.hold('sprint', true);
      const way = S.way; let k = 0;
      every(T, () => {
        const f = now(), go = S.frame - S.lead; h.stamina = 1;
        if (f < go) { h.warp(S.from[0], W.road(S.from[1]) + 0.05, S.from[1], Math.atan2(way[0][0] - S.from[0], way[0][1] - S.from[1])); h.speed = S.speed; return; }
        while (k < way.length - 1 && way[k][1] - h.pos.z < 6) k++;
        g.cam.yaw = Math.atan2(way[k][0] - h.pos.x, way[k][1] - h.pos.z); if (f < S.frame + 4) h.speed = S.speed;
        if (S.jump && h.pos.z > S.jump && !T.leapt) { T.leapt = true; h.jumpQueued = 0.2; }
      });
      A.hideClutter();
    },
    async action() { clock(W.hero.clock); },
  };

  // ------------------------------------------------------------ Pine Hollow
  // The hunter at a flat sprint, in over the south edge and under the giants. Her room holds her inside its square, so
  // she is carried along the sheet's line; the stride, the lean and the cloak are her own, made from that speed.
  Z['pine-hollow'].takes.world = {
    warm: 0.3, ...fly, swaps: W.mode === 'room' ? Z['pine-hollow'].takes.fly?.swaps : undefined,
    async setup(M, A, T) {
      const G = A.g, pl = G.player, S = W.hero, V = G.THREE.Vector3;
      A.progress('mq3_barrow', 4); A.clear(); A.clean(true);
      { let v = G.gfx.exposure; Object.defineProperty(G.gfx, 'exposure', { configurable: true, get: () => v * 2, // as the land has it in the flight over the map (layers/page/rooms.js)
        set: (x) => { v = x; } }); }
      // shade reaches as far as the lens ever stands from the forest: by day it ends at 110 m, and that line would sweep over the trees
      { const q = G.gfx.quality, s = G.gfx.sun.shadow; q.shadowFar = 460; s.camera.far = 460; s.mapSize.set(4096, 4096); s.map?.dispose(); s.map = null; s.needsUpdate = true; }
      // the sun's shafts are sheets that leave their own distance in the picture's depth: not in the land, her own picture has them
      if (W.mode === 'room') G.gfx.scene.traverse((o) => { if (o.isMesh && o.renderOrder === 5 && o.material.uniforms?.uAmt) o.layers.disableAll(); });
      // her land runs on past the square and would lie over her legs on the road: cut it off at the edge
      if (W.mode === 'hero') { const edge = { normal: G.gfx.camera.position.clone().set(0, 0, -1), constant: 249.5 }; G.gfx.renderer.localClippingEnabled = true; G.gfx.scene.traverse((o) => { if (o.geometry?.attributes?.splat) for (const m of [o.material].flat()) { m.clippingPlanes = [edge]; m.needsUpdate = true; } }); }
      road(() => {}); // only its heights: nothing here needs a solid
      const at = (f) => { const x = line(S.run.x, f) + W.off[0], z = line(S.run.z, f) + W.off[2]; return [x, z > 249 ? W.road(z) : A.ground(x, z), z]; };
      const a = at(0), b = at(1), yaw = Math.atan2(a[0] - b[0], a[2] - b[2]); A.place(0, 240, yaw); G.arsenal.equip(null);
      // the trees keep one level of detail for the whole run: the game swaps their models as the lens passes
      const F = G.world.forest, up = F.update.bind(F); F.near0 = 90; F.near1 = 240; up(new V(0, 4, 225), true); F.update = () => {};
      // the feet find the road where the room has no ground
      const was = G.avatar.ground; G.avatar.ground = (x, z, y, n) => { if (z > 249) { n?.set(0, 1, 0); return W.road(z); } return was.call(G.avatar, x, z, y, n); };
      const pace = (f) => (Array.isArray(S.clock) ? line(S.clock, f) : S.clock ?? 1); let armed = false;
      pl.update = function () {
        const f = Math.max(-30, now() < 0 ? -1 : now()), p = at(f), q = at(f + 1), k = pace(f), v = [0, 1, 2].map((i) => (q[i] - p[i]) * 30 / k), low = f >= (S.stalk ?? 1e9);
        if (!armed && f >= (S.bow ?? 1e9)) { armed = true; A.draw('bow'); }
        this.body.teleport(...p); this.velocity.set(...v); this.grounded = true; this.sprinting = !low; this.crouching = low; this.swimming = false; Object.assign(this.events, { jumped: false, landed: 0, footstep: false, splash: false });
      };
      pl.teleport = () => {}; // outside her square she counts as lost, and would be put back
      // seen from outside: no hands of the player's own view
      const move = G.avatar.update.bind(G.avatar); G.avatar.update = (dt, feet, camYaw, pose) => move(dt, feet, camYaw, pose, false); // the bow low in her hand, not drawn
      every(T, () => { G.rig.yaw = yaw; if (G.gfx.viewScene) G.gfx.viewScene.visible = false; });
      A.stick({ my: 1, sprint: true }); await M.secs(0.9);
    },
    async action() { const c = W.hero.clock; clock(c && (Array.isArray(c) ? c : [[0, c]])); },
  };

  // a room's own sky, all round, from so high that nothing stands in it (record.mjs <sheet> sky)
  for (const z of Object.values(Z)) if (z.takes) z.takes.sky = { warm: 1, clip: { far: 9000 }, hour: z.takes.world?.hour, async setup(M, A) { if (A.clean) A.clean(true); A.clear(); if (W.sun) for (const q of Object.values(A.g.MOODS)) { q.sunAz = W.sun[0]; q.sunEl = W.sun[1]; } } };
})();
