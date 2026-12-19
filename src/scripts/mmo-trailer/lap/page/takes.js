// The takes of the lap, added to the recorder's table. Each is one room's
// hero under the lap's lens (path.js), for the frames its sheet in borders/
// asks for. Runs after layers/page/rooms.js, in the page.
(() => {
  const { line, lens } = window.LAP_PATH, S = window.LAP_SHEET, Z = window.MMO_ZONES[S.zone], base = Z.takes[S.base], H = window.__media;
  const rec = () => window.TRAILER.rec, at = () => { const q = rec(); return q ? (H.frame - q.f0) / q.every : 0; };
  const way = typeof S.way === 'string' ? null : S.way, l = way && Math.hypot(...way), dir = way && way.map((v) => v / l);

  // the clock: `speed` is how fast the game runs against the film, frame by frame
  const warp = () => {
    if (S.speed === undefined) return;
    let last = H.frame, now = H.now();
    H.now = () => { while (last < H.frame) { last++; now += H.step * line(S.speed, (last - rec_f0) / 2); } return now; };
    const rec_f0 = rec().f0;
  };

  Z.takes[S.take] = {
    ...base, side: { dir }, cross: S.cross, edge: S.edge,
    lens() {
      let y = null, hood = null;
      return () => {
        const p = Z.feet(), f = at(), g = H.now(), k = y === null ? 1 : 1 - Math.pow(1 - (S.soft ?? 0.12), Math.max(0, (g - y.t) / H.step));
        if (S.hood) (hood ??= window.LAP_HOOD(Z.hero()[0]))(line(S.hood, f)); // hood.js: the cloth moves before the room draws it
        y = { v: y === null ? p.y : y.v + (p.y - y.v) * k, t: g }; // bumps in the ground stay out of the lens
        return lens(S.lens, f, { x: p.x, y: y.v, z: p.z }, dir, S.tall ?? Z.tall);
      };
    },
    async action(M, A, T, c) { warp(); if (base.action) await base.action(M, A, T, c); },
  };

  /**
   * One more layer, drawn at the same instant: how far off everything is. PNG: red and green, the room without the hero,
   * log2( 1 + metres ) / 12 in 16 bits (0: nothing there); blue, the hero, `lens distance - 2 m` to `+ 2 m` in 1 to 255.
   * And where some bones are, for the light that trails off the spirit.
   */
  const BONES = S.bones ?? ['hand_l', 'hand_r', 'handL', 'handR', 'hand.L', 'hand.R', 'foot_l', 'foot_r', 'footL', 'footR', 'foot.L', 'foot.R', 'head', 'chest'];
  let bones = null;
  const joints = (cfg) => { const out = {}, r = (v) => Math.round(v * 1e5) / 1e5; for (const h of cfg.hero()) if (h) h.traverse((o) => { if (!o.isBone) return; const e = o.matrixWorld.elements, l = [0, 4, 8].map((k) => Math.hypot(e[k], e[k + 1], e[k + 2])); out[o.name] = [e[12], e[13], e[14], ...[0, 1, 2, 4, 5, 6, 8, 9, 10].map((k) => e[k] / l[k >> 2])].map(r); }); return out; };
  window.LAP_EXTRA = ({ draw, read, flat, cfg, state, f, cam, picture, send, name }) => {
    if (!bones) { bones = []; for (const h of cfg.hero()) if (h) h.traverse((o) => { if (BONES.includes(o.name)) bones.push(o); }); state.meta.boneNames = (() => { const n = []; for (const h of cfg.hero()) if (h) h.traverse((o) => { if (o.isBone) n.push(o.name); }); return n; })(); }
    f.bones = Object.fromEntries(bones.map((b) => { const e = b.matrixWorld.elements; return [b.name, [e[12], e[13], e[14]]]; }));
    if (S.skeleton) f.joints = joints(cfg); // every bone, so that another body can run in the same stride
    if (state.want.bare) return;
    const e = cam.matrixWorld.elements, p = cfg.feet(), mid = (p.x - e[12]) * -e[8] + (p.z - e[14]) * -e[10]; f.off = mid;
    const hid = []; for (const h of cfg.hero()) if (h) h.traverse((o) => { if ((o.isMesh || o.isLine || o.isPoints || o.isSprite) && (o.layers.mask & 1)) { o.layers.disable(0); hid.push(o); } });
    cfg.scene().traverse((o) => { const m = Array.isArray(o.material) ? o.material[0] : o.material; if (m && (o.isPoints || o.isSprite || m.depthWrite === false || m.depthTest === false) && (o.layers.mask & 1)) { o.layers.disable(0); hid.push(o); } }); // skies, motes, glows and haze have no place of their own
    draw(flat, 5, false); const b = read(flat, 'far').slice(); for (const o of hid) o.layers.enable(0);
    draw(flat, 5, true); const a = read(flat, 'near');
    for (let i = 0; i < b.length; i += 4) { const v = a[i] * 256 + a[i + 1]; b[i + 2] = v ? Math.max(1, Math.min(255, Math.round((2 ** (v / 65535 * 12) - 1 - mid + 2) / 4 * 254 + 1))) : 0; b[i + 3] = 255; }
    send(`${state.dir}/depth/${name}.png`, picture(b));
  };
})();
