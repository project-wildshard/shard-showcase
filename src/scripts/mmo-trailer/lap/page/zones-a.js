// The stagings of the lap's first half: Cratefall, Signal Dunes and Brasscap.
// Added to the recorder's table by take.mjs (a take's `defs`), so nothing may
// run on load but this table. The frame numbers are the take's own.
(() => {
  const Z = window.MMO_ZONES, H = () => window.__media, unit = ([x, z]) => { const l = Math.hypot(x, z); return [x / l, z / l]; };
  /** every frame, after whatever the take already does before one */
  const every = (T, fn) => { const prev = T.pre; T.pre = () => { if (prev) prev(); fn(); }; };
  /** the take's own frame; negative while it is being set up */
  const now = () => { const q = window.TRAILER.rec; return q ? (H().frame - q.f0) / q.every : -1; };
  /**
   * The clock runs so that the ground passes at the film's own speed: `pace` in the sheet, metres a second against the
   * take's frame. The game moves as fast as it likes; both sides of a wall then go by at one speed.
   */
  const pace = (v) => {
    const S = window.LAP_SHEET; if (!S.pace) return;
    const h = H(), step = h.step; let last = h.frame, t = h.now();
    h.now = () => { while (last < h.frame) { last++; t += step * Math.max(0.15, Math.min(1.25, window.LAP_PATH.line(S.pace, now()) / Math.max(0.5, v()))); } return t; };
  };
  /**
   * The column of light over the village. It stands 795 m off as it does on the map, but at the bearing this take looks
   * along, `to` [x, z]: these three places all look away from the village. Drawn in the room's own scene, so its hills
   * stand in front of it.
   */
  const column = (scene, foot, { Mesh, Geo, Att, Mat, opts = {} }, { gain = 1, wide = 12, tall = 1500, tint = [0.5, 0.78, 1], white = 0.45, to }) => {
    const n = 24, pos = [], col = [], side = [-to[1], to[0]], at = (u) => (u - 0.5) * wide * 4.4, glow = (u) => { const x = Math.abs(u - 0.5) * 4.4; return Math.exp(-((x / 0.5) ** 4)) * 0.8 + Math.exp(-x * x / 0.9) * 0.22 * Math.max(0, 1 - (x / 2.2) ** 2); };
    const put = (u, y) => { const g = glow(u) * gain * (y > tall * 0.5 ? 2 * (1 - y / tall) : 1), w = Math.min(1, glow(u) * 1.1); pos.push(foot[0] + side[0] * at(u), foot[1] + y, foot[2] + side[1] * at(u)); for (const c of tint) col.push((c + (1 - c) * w * white) * g); };
    for (let i = 0; i < n; i++) for (const [y0, y1] of [[-120, tall * 0.5], [tall * 0.5, tall]]) { const a = i / n, b = (i + 1) / n; put(a, y0); put(b, y0); put(b, y1); put(a, y0); put(b, y1); put(a, y1); }
    const g = new Geo(); g.setAttribute('position', new Att(new Float32Array(pos), 3)); g.setAttribute('color', new Att(new Float32Array(col), 3));
    const m = new Mat({ vertexColors: true, transparent: true, depthWrite: false, side: 2, blending: 2, fog: false, toneMapped: false, ...opts }), q = new Mesh(g, m);
    q.frustumCulled = false; q.renderOrder = 1000; q.name = 'the light over the village'; scene.add(q); return q;
  };
  /** three's own classes, out of what a room has drawn (three itself is sealed in its bundle) */
  const parts = (scene) => {
    const r = {}; const up = (c, name) => { let k = c; while (Object.getPrototypeOf(k) && Object.getPrototypeOf(k).prototype && name(Object.getPrototypeOf(k).prototype)) k = Object.getPrototypeOf(k); return k; };
    scene.traverse((o) => {
      if (!o.isMesh) return; const a = o.geometry.attributes.position, m = [].concat(o.material)[0];
      r.Mesh = r.Mesh ?? up(o.constructor, (p) => 'raycast' in p && 'updateMorphTargets' in p); r.Geo = r.Geo ?? up(o.geometry.constructor, (p) => 'setAttribute' in p);
      if (a && !a.isInterleavedBufferAttribute) r.Att = r.Att ?? up(a.constructor, (p) => 'applyMatrix4' in p);
      if (m && m.isMeshBasicMaterial && !r.Mat) r.Mat = m.constructor;
    });
    if (!r.Mesh || !r.Geo || !r.Att || !r.Mat) throw new Error('no parts for the column: ' + Object.keys(r)); return r;
  };
  /**
   * `far` m from `from` (795 to the village; nearer, and as much thinner, where the far view would hide it), `turn`
   * degrees to the right of where a lens `ahead` degrees in front of square-on looks
   */
  const village = (from, way, y, ahead, turn, far = 795) => { const [fx, fz] = unit(way), a = (ahead - turn) * Math.PI / 180, d = [fz * Math.cos(a) - fx * Math.sin(a), -fx * Math.cos(a) - fz * Math.sin(a)]; return { foot: [from[0] + d[0] * far, y, from[1] + d[1] * far], to: d }; };

  /** things the room has many of, out of the way between the lens and the path: `tall` m or more, `side` m to the lens's side of it */
  const clear = (scene, M4, from, way, { tall = 0.75, along = [-8, 80], side = [0.7, 11] } = {}) => {
    const [fx, fz] = unit(way), m = new M4(), w = new M4(); let n = 0;
    scene.traverse((o) => {
      if (!o.isInstancedMesh || !o.geometry.attributes.position) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; let hit = false;
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m); w.multiplyMatrices(o.matrixWorld, m); const e = w.elements, high = (b.max.y - b.min.y) * Math.hypot(e[4], e[5], e[6]), x = e[12] - from[0], z = e[14] - from[1], al = x * fx + z * fz, ac = -x * fz + z * fx;
        if (high < tall || al < along[0] || al > along[1] || ac < side[0] || ac > side[1]) continue;
        m.elements[13] -= 400; o.setMatrixAt(i, m); hit = true; n++;
      }
      if (hit) o.instanceMatrix.needsUpdate = true;
    });
    return n;
  };

  /** what he does on the way, `moves` in the sheet: keys on the take's frames */
  const move = (name, f = now()) => { const k = window.LAP_SHEET.moves?.[name]; return k ? window.LAP_PATH.line(k, f) : 0; };
  /** where his joints are, in every frame's record (frame.person): page/form.js bends one hero into the next by them. names: elbow, hand, knee and foot without their L or R */
  const person = (root, [elbow, hand, knee, foot]) => {
    const was = window.LAP_EXTRA, find = (n) => { let b = null; root.traverse((o) => { if (!b && o.name === n) b = o; }); if (!b) throw new Error('no bone ' + n); return b; }, B = { hips: find('hips'), head: find('head') };
    for (const s of ['L', 'R']) Object.assign(B, { ['elbow' + s]: find(elbow + s), ['hand' + s]: find(hand + s), ['knee' + s]: find(knee + s), ['foot' + s]: find(foot + s) });
    window.LAP_EXTRA = (q) => {
      was(q); const P = Object.fromEntries(Object.entries(B).map(([k, b]) => [k, [...b.matrixWorld.elements.slice(12, 15)]])), up = P.head.map((v, i) => v - P.hips[i]);
      P.neck = P.hips.map((v, i) => v + up[i] * 0.80); P.head = P.head.map((v, i) => v + up[i] * 0.10 / Math.hypot(...up)); q.f.person = P;
    };
  };

  // -------------------------------------------------------------- Cratefall
  // Rook on the long wire at night, its last stretch: past the arcade and over the roofs and lamps of the gate.
  Z.cratefall.takes.wire = {
    hour: 21.4, warm: 0.05,
    async setup(M, { G, g }, T) {
      const K = window.T30, P = g.player.pos, S = window.LAP_SHEET, L = g.town.ziplineLanding; K.field(6); K.clean({ air: 0.5, drones: false }); K.unmark();
      g.state.markFound('vista_zip'); // found already, or its flash paints him gold on the way
      const z = G.interactable('zipline'); G.place(z.pos.x, z.pos.z, 0, z.pos.y - 0.4); await G.secs(0.3); z.onUse();
      g.scene.getObjectByName('glow-halos').layers.set(31); // the town lamps' halos: out of focus blots, this near the lens
      const far = 330, v = village([-45, -90], S.way, -20, 40, S.column ?? -13, far); column(g.scene, v.foot, parts(g.scene), { to: v.to, gain: 0.5, tint: [0.3, 0.62, 1], white: 0.3, wide: 12 * far / 795 });
      while (P.z < (S.from ?? -126)) await M.frames(1);
    },
    async action(M, { g }) {
      pace(() => g.player.vel.length()); const rig = g.player.rig, was = rig.update, grip = [-0.06, 1.87, 0.04]; person(rig.root, ['armF_', 'hand_', 'shin_', 'foot_']);
      // he swings under the trolley by the hand that holds it, and looks round
      rig.update = function (...a) {
        const P = g.player.pose; P.lookYaw = move('look'); P.lookPitch = move('nod'); const out = was.apply(this, a), R = rig.root, [x, y, z] = grip;
        R.rotation.set(move('swing'), move('twist'), 0); const v = R.position.clone().set(x, y, z).applyEuler(R.rotation); R.position.set(x - v.x, y - v.y, z - v.z); return out;
      };
    },
  };

  // ----------------------------------------------------------- Signal Dunes
  // Off the crest of the Razor at dawn and down its face, the Singers' ribs and the arch in the valley behind.
  Z['signal-dunes'].takes.razor = {
    hour: 'dawn', warm: 0.05,
    async setup(M, A, T) {
      const g = A.g, m = g.motor, S = window.LAP_SHEET, w = unit(S.way), yaw = Math.atan2(-w[0], -w[1]), hy = (x, z) => g.terrain.heightAt(x, z);
      A.clean(true); A.story('main_04_bones'); A.clear();
      every(T, () => {
        for (const c of g.camels.list) if (c.role === 'herd' && c.root) c.root.visible = false;
        // steered back to the line as a player would, by the way he faces: the crest falls off to both sides
        const off = -(m.pos.x - S.edgeAt[0]) * w[1] + (m.pos.z - S.edgeAt[1]) * w[0], drift = -m.vel.x * w[1] + m.vel.z * w[0], a = Math.max(-1, Math.min(1, off * 0.35 + drift * 0.12)), c = Math.cos(a), q = Math.sin(a);
        g.cam.yaw = Math.atan2(-(w[0] * c + w[1] * q), -(w[1] * c - w[0] * q));
      });
      A.place(S.from[0], S.from[1], yaw); g.cam.yaw = yaw; A.stick({ x: 0, y: 1 }); A.hold('dash', true); await M.secs(1); // held, the dash is a sprint: at full speed along the crest before it starts
      // the surf pose of the room's own trailer (its shots.js, `surf`): the body leans to the slope under both boots, and keeps the pose over a crease in the sand
      const rig = g.playerRig, anim = rig.anim, up = new g.THREE.Vector3(0, 1, 0), n = new g.THREE.Vector3(), turn = new g.THREE.Quaternion();
      let soft = null, keep = [1, 0, 0], ys = null, v = 0, last = 0, down = false;
      const face = Math.atan2(-(w[0] * 0.83 - w[1] * 0.56), -(w[1] * 0.83 + w[0] * 0.56)); // his chest 34 degrees to the lens's side, whichever way he is steering
      anim.update = (dt, d) => {
        if (!down) { Object.getPrototypeOf(anim).update.call(anim, dt, d); return; }
        const { x, z } = m.pos, r = 0.45; n.set(hy(x - r, z) - hy(x + r, z), 2 * r, hy(x, z - r) - hy(x, z + r)).normalize(); soft = soft ? soft.lerp(n, 0.2).normalize() : n.clone();
        const y0 = hy(x, z); if (ys === null) { ys = y0; v = m.vel.y * dt; } else { v += (y0 - last - v) * 0.15; ys = y0 + Math.max(0, Math.min((ys + v - y0) * 0.82, 0.07)); } last = y0;
        if (m.pos.y - ys < 0.6) { d.mode = 'slide'; d.land = 0; if (m.state === 'slide') keep = [d.tuck, d.slope, d.carve]; else [d.tuck, d.slope, d.carve] = keep; d.tuck = move('tuck'); d.carve = move('carve'); d.lookYaw = move('look'); d.lookPitch = move('nod'); /* upright, or the hood hides his face */ rig.group.position.y = ys; }
        rig.group.quaternion.setFromUnitVectors(up, soft).multiply(turn.setFromAxisAngle(up, face + move('turn'))); Object.getPrototypeOf(anim).update.call(anim, dt, d);
      };
      const c = village([-140, 161], S.way, -60, 40, S.column ?? 12); column(g.scene, c.foot, { ...parts(g.scene) }, { to: c.to, gain: 0.5, tint: [0.7, 0.9, 1] });
      A.hideClutter();
      every(T, () => { const x = (m.pos.x - S.edgeAt[0]) * w[0] + (m.pos.z - S.edgeAt[1]) * w[1]; if (!down && x >= 0) { down = true; A.hold('slide', true); A.hold('dash', false); } }); // over the edge, and down
    },
    async action(M, A) {
      person(A.g.playerRig.group, ['fore', 'hand', 'shin', 'foot']);
      const m = A.g.motor, v = () => Math.hypot(m.vel.x, m.vel.z); pace(v);
      for (let f = 6; f < window.LAP_SHEET.frames; f += 12) { while (now() < f) await M.frames(1); M.notes.push(`${f} ${m.state} ${v().toFixed(1)}`); } // for take.json: what he was doing, and how fast
    },
  };

  // --------------------------------------------------------------- Brasscap
  // The drifter at a full gallop along the rim of Stagecoach Draw, Mission Butte and the last of the sun across it.
  Z.brasscap.takes.rim = {
    warm: 0.4,
    async setup(M, A, T) {
      const g = A.g, st = g.state, h = g.horse, p = g.player.pos, S = window.LAP_SHEET, w = unit(S.way), yaw = Math.atan2(...w);
      A.story('mq12', 16, { take: true }); for (const id of ['hat_trail_stetson', 'coat_canvas_duster']) { st.giveItem(id, 1); st.equip(id); } st.giveItem('knife_bowie', 1); st.equip('knife_bowie', 'melee'); A.marks(false); A._noHorse = false;
      A.key(true, S.key ?? 1.2);
      await A.put(M, S.from[0], S.from[1], yaw); h.warp(p.x + 0.8, p.y, p.z, yaw); await M.frames(3); h.mount(); await M.secs(0.6);
      h.warp(S.from[0], p.y, S.from[1], yaw); A.stick({ x: 0, y: 1 }); A.I.inject.hold('sprint', true);
      every(T, () => { g.cam.yaw = yaw; if (now() < 0) h.speed = 12.6; });
      const V = A.THREE, c = village([115, 109], S.way, 180, 40, S.column ?? -11); column(g.gfx.scene, c.foot, { Mesh: V.Mesh, Geo: V.BufferGeometry, Att: V.BufferAttribute, Mat: V.MeshBasicMaterial }, { to: c.to, gain: 0.5 });
      A.hideClutter(); M.notes.push('cleared ' + clear(g.gfx.scene, V.Matrix4, S.from, S.way));
    },
    async action(M, A) { pace(() => A.g.horse.speed); },
  };
})();
