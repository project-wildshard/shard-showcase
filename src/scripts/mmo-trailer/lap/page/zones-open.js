// The stagings of the cold open: the gunslinger in Brasscap, gun out at a
// gallop, and the dunes with nobody in them under the very same lens. Added to
// the recorder's table by take.mjs (a take's `defs`); ../open.mjs has the sheet.
//
// The lens belongs to the wall, not to the rider. `S.cam`, keys in film frames:
// ahead  degrees in front of square-on   dist  metres from the wall's line
// high   its height   see  the height it looks at on the line   aside  how far right of the line it looks (metres)   fov
// Space: x metres along the way, y up from the rider's ground, z to his right. The wall's line stands on 0, 0.
(() => {
  const unit = ([x, z]) => { const l = Math.hypot(x, z); return [x / l, z / l]; };
  const lens = (cam, f) => {
    const c = Object.fromEntries(Object.entries(cam).map(([k, v]) => [k, globalThis.LAP_PATH.line(v, f)])), a = c.ahead * Math.PI / 180, d = [Math.sin(a), Math.cos(a)], p = [d[0] * c.dist, c.high, d[1] * c.dist], s = [d[1], -d[0]]; // s: the frame's right hand
    const on = [s[0] * (c.aside ?? 0), c.see, s[1] * (c.aside ?? 0)], v = on.map((x, i) => x - p[i]), l = Math.hypot(...v);
    return { p, see: v.map((x) => x / l), right: s, fov: c.fov };
  };
  globalThis.LAP_OPEN = { lens };
  const Z = window.MMO_ZONES; if (!Z) return;
  // a window as large as this one gets the desk's light, with grain in every shade: the lap's small one gets the phone's, clean, and so must he
  Z.brasscap.query = 'gl&tier=phone';

  const H = () => window.__media, now = () => { const q = window.TRAILER.rec; return q ? (H().frame - q.f0) / q.every : -1; };
  /** the film frame a recorded picture belongs to: near the end there are several to one */
  const film = () => { const S = window.LAP_SHEET, i = Math.max(0, now()); return S.film ? S.film[Math.min(S.film.length - 1, Math.floor(i))] : i; };
  /** the lens in a room's own axes: at, where the line stands; w, the way */
  const placed = (at, w) => { const l = lens(window.LAP_SHEET.cam, film()), out = ([a, b, c]) => [a * w[0] - c * w[1], b, a * w[1] + c * w[0]], p = out(l.p); return { p: p.map((v, i) => v + at[i]), q: window.MMO_REC.looking(out(l.see)), fov: l.fov }; };

  /** nothing tall between the lens and the rider: sinks every scattered prop on the lens's side of the way */
  const clear = (scene, M4, from, way, { tall = 0.5, along = [-12, 30], side = [-2.5, 9] } = {}) => {
    const [fx, fz] = way, m = new M4(), w = new M4();
    scene.traverse((o) => {
      if (!o.isInstancedMesh || !o.geometry.attributes.position) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; let hit = false;
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m); w.multiplyMatrices(o.matrixWorld, m); const e = w.elements, high = (b.max.y - b.min.y) * Math.hypot(e[4], e[5], e[6]), x = e[12] - from[0], z = e[14] - from[1], al = x * fx + z * fz, ac = -x * fz + z * fx;
        if (high < tall || al < along[0] || al > along[1] || ac < side[0] || ac > side[1]) continue;
        m.elements[13] -= 400; o.setMatrixAt(i, m); hit = true;
      }
      if (hit) o.instanceMatrix.needsUpdate = true;
    });
  };

  /** one layer more: how far off the rider is, finer than the lap's own. PNG: red and green, lens distance from -3 m to 3 m round `off`, in 16 bits (0: no rider) */
  const near = () => {
    const was = window.LAP_EXTRA;
    window.LAP_EXTRA = (o) => {
      was(o); if (o.state.want.bare) return; o.f.line = window.LAP_LINE;
      o.draw(o.flat, 5, true); const a = o.read(o.flat, 'fine'), b = new Uint8Array(a.length);
      for (let i = 0; i < a.length; i += 4) { const v = a[i] * 256 + a[i + 1]; if (!v) continue; const d = Math.max(1, Math.min(65535, Math.round((2 ** (v / 65535 * 12) - 1 - o.f.off + 3) / 6 * 65534 + 1))); b[i] = d >> 8; b[i + 1] = d & 255; }
      o.send(`${o.state.dir}/near/${o.name}.png`, o.picture(b));
    };
  };

  /** his upper lids, half down over the eye in every pose, lifted by `up` metres: this near, he must look at us */
  const wake = (mesh, up) => {
    const P = mesh.geometry.attributes.position, at = (i) => [P.getX(i), P.getY(i), P.getZ(i)]; let n = 0;
    for (let i = 0; i + 143 < P.count; i++) { // an eye: white (6 points), iris (8), pupil (6), glint (3), then the lid's folds and its lash (120)
      const [x, y, z] = at(i), d = [1, 2, 3].map((k) => at(i + k)); if (Math.abs(Math.abs(x) - 0.026) > 0.001 || Math.abs(y - 1.7378) > 0.001 || z < 0.09 || Math.abs(Math.abs(d[2][0]) - 0.0554) > 0.002 || Math.abs(d[0][1] - 1.7457) > 0.001) continue;
      for (let k = i + 23; k < i + 143; k++) { const [a, b] = at(k), m = Math.abs(a); if (m > 0.0325 && m < 0.048 && b > 1.741 && b < 1.7452) P.setY(k, b + up); }
      n++; i += 142;
    }
    if (n !== 2) throw new Error(`his eyes have moved: found ${n}`); P.needsUpdate = true;
  };

  // --------------------------------------------------------------- Brasscap
  // S.spot { at: [x, z] of the line, way }   S.before: how many metres short of it he is on the first picture
  // S.look, S.nod: his head turned and tipped to the lens   S.gun, S.gunYaw: where he holds the gun   S.tails: the coat's
  Z.brasscap.takes.cover = {
    warm: 0,
    async setup(M, A, T) {
      const g = A.g, st = g.state, h = g.horse, p = g.player.pos, S = window.LAP_SHEET, w = unit(S.way), yaw = Math.atan2(...w), key = (v) => window.LAP_PATH.line(v, film()), RUN = S.run ?? 14, from = [S.spot[0] - w[0] * RUN, S.spot[1] - w[1] * RUN];
      A.story('mq12', 16, { take: true });
      for (const id of ['hat_trail_stetson', 'coat_canvas_duster']) { st.giveItem(id, 1); st.equip(id); }
      st.giveItem('rev_schofield', 1); st.equip('rev_schofield', 'ranged'); A.marks(false); A.third(true); A._noHorse = false; A.key(true, S.key ?? 1.2);
      await A.put(M, from[0], from[1], yaw); h.warp(p.x + 0.8, p.y, p.z, yaw); await M.frames(3); h.mount(); await M.secs(0.6);
      h.warp(from[0], p.y, from[1], yaw); A.stick({ x: 0, y: 1 }); A.I.inject.hold('sprint', true);
      g.combat.stance = 'gun'; g.combat.refreshHands(true);
      const a = g.player.anim, up = Object.getPrototypeOf(a).update;
      a.update = function (...q) { // the saddle's own gun hand (combat.ts aims so when he shoots from it), and his face to the lens
        a.lookYaw = key(S.look); a.lookPitch = key(S.nod ?? 0); a.weapon = g.combat.held ?? a.weapon; a.aim = 1; a.aimPitch = key(S.gun); a.aimYaw = key(S.gunYaw ?? 0);
        const r = up.apply(this, q); // the coat's tails lie lower on her back than a gallop throws them, so that they don't stand behind him like a sack
        if (S.tails) for (const b of g.player.human.rig.bones) { const i = /^tail[LR]2$/.test(b.name) ? 1 : /^tail[LR]$/.test(b.name) ? 0 : -1; if (i >= 0) b.rotation.x += key(S.tails[i]); }
        return r;
      };
      if (S.lids) wake(g.player.human.mesh, S.lids);
      const tick = T.pre; T.pre = () => { if (tick) tick(); g.cam.yaw = yaw; if (now() < 0) h.speed = 12.6; };
      A.hideClutter(); clear(g.gfx.scene, A.THREE.Matrix4, S.spot, w); clear(g.gfx.scene, A.THREE.Matrix4, S.spot, w, { tall: 2, along: [-40, 70], side: [-70, -2.5] }); near();
      let n = 0; while ((p.x - S.spot[0]) * w[0] + (p.z - S.spot[1]) * w[1] < -S.before) { if (n++ > 400) throw new Error(`the horse can't get there along ${S.way}: she stands at ${[p.x, p.y, p.z]}`); await M.frames(1); }
      const line = window.LAP_LINE = [p.x + w[0] * S.before, p.y, p.z + w[1] * S.before], y = p.y; // a step takes her 0.2 m: the line is put where she is, not where she should be
      // S.follow: the line goes with him, so many metres ahead: to look for the best moment of the stride
      Z.brasscap.takes[S.take].lens = () => () => { if (S.follow !== undefined) window.LAP_LINE = [p.x + w[0] * S.follow, y, p.z + w[1] * S.follow]; return placed(window.LAP_LINE, w); };
      M.notes.push(`canvas ${T.canvas().width}x${T.canvas().height}; line ${line.map((v) => v.toFixed(3))}; gun ${!!(a.weapon && a.weapon.ranged)}`);
    },
  };

  // ----------------------------------------------------------- Signal Dunes
  // S.hour, S.spots: [{ at: [x, z], way, y }], and S.per 1 to go to the next one with each picture (to look for a place)
  Z['signal-dunes'].takes.cover = {
    warm: 0.05,
    async setup(M, A, T) {
      const g = A.g, S = window.LAP_SHEET, me = Z['signal-dunes'].takes[S.take]; me.hour = S.hour;
      await A.hour(S.hour); A.clean(true); A.story('main_04_bones'); A.clear();
      const tick = T.pre; T.pre = () => { if (tick) tick(); for (const c of g.camels.list) if (c.root) c.root.visible = false; };
      const lensAt = () => { const s = S.spots[S.per ? Math.min(S.spots.length - 1, Math.max(0, Math.floor(now()))) : 0]; return placed([s.at[0], (s.y ?? 0) + g.terrain.heightAt(...s.at), s.at[1]], unit(s.way)); };
      me.lens = () => lensAt; A.hideClutter();
      const l = lensAt().p; A.place(l[0] - 60, l[2] - 60, 0); A.stick({ x: 0, y: 0 }); for (const h of Z['signal-dunes'].hero()) if (h) h.visible = false;
      await M.frames(20); M.notes.push(`canvas ${T.canvas().width}x${T.canvas().height}`);
    },
  };
})();
