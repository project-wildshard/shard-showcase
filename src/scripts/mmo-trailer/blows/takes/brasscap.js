// Brasscap: on the roof of the running train, the Silver Queen bursts out of the
// ground between the drifter and the low sun, so her near side is in shade, and
// arches over him; tight on the rifle as it comes up; then wide on the train as the
// shot breaks a blade off her crown and throws her down.
// She wears the room trailer's own dressing (silver(): dark ore, cut facets).
T.shots.push({ name: 'mmo-blow', dur: 4, async setup(M, A, T2, c) {
  A.story('mq13', 20, { take: true }); dress(A); silver(A); A.marks(false); A._noHorse = true;
  const Q = A.g.rpg.quests; Q.advance('mq13'); Q.advance('mq13'); A.god(); A.third(); A.key();
  A.trainAt(44); await M.frames(3); await A.onRoof(M, 2, 0, 0); await M.secs(1.5);
  A.g.combat.setStance('gun');
  const g = A.g, q = g.queen.mob, C = q.body.c, root = q.body.root, V = g.vfx, n = C.rig.rot.length / 3, hit = new A.THREE.Vector3(), tip = new A.THREE.Vector3(), dir = new A.THREE.Vector3();
  q.attack = () => false;
  const D = 19.5, side = [0, 1], BLADES = 9;
  let t = 0, at = () => [0, 0, 0], base = null;
  const TOWARD = Math.atan2(-0.8, 0.45) + 0.25; // the sun's bearing, a little to his right
  // how far she has been thrown, and where she stands: up out of the canyon, over him, struck
  const kick = (f) => { const s = f - HIT - 1; return s < 0 ? 0 : (1 - Math.exp(-s / 3.5)); };
  A.after(() => {
    const p = g.player.pos, w = q.wpos, dx = p.x - w.x, dz = p.z - w.z, l = Math.hypot(dx, dz), f = B.now(), k = kick(f), up = B.ease((f - 2) / 18), over = B.ease((f - 20) / 34);
    const o0 = Math.atan2(-dx, -dz); if (base === null) base = root.rotation.y; side[0] = Math.sin(TOWARD); side[1] = Math.cos(TOWARD); t++; root.rotation.y = base + TOWARD - o0 - 0.66; // (her head comes over a little to the side of where she stands) // she stands between him and the low sun
    at = (a, r, h) => [p.x + side[0] * a - side[1] * r, p.y + h, p.z + side[1] * a + side[0] * r];
    const set = f - B.IN < 27 ? 0 : f - B.IN < 45 ? 1 : 2, dd = D + [-1 - 5.5 * over, 12, 3.5][set] + 2.4 * k; // she is held back while the lens is on his face, and higher for the shot
    root.position.set(dx + side[0] * dd, p.y - 17.2 - w.y - 13 * (1 - up) + [0, 0, 2.6][set] + 1.4 * k - 9 * B.ease((f - HIT - 7) / 16), dz + side[1] * dd); C.sunk = 0; C.sunkNow = 0; C.rig.off[4] = 0;
    const b = 0.05 + 0.012 * over - k * 0.01, tp = 0.12 + 0.2 * over - k * 0.13, R = C.rig.rot;
    for (let i = 1; i < n; i++) { const j = i / (n - 1); R[i * 3] = b * (1 - j) + tp * j + Math.sin(t * 0.05 + i * 0.7) * 0.012; R[i * 3 + 2] = Math.sin(t * 0.04 + i * 0.5) * 0.02 + k * 0.09; }
    C.rig.apply(); root.updateMatrixWorld(true);
    hit.setFromMatrixPosition(C.rig.bones[n - 1].matrixWorld); hit.x -= side[0] * 1.4; hit.z -= side[1] * 1.4; hit.y -= 0.3;
    const yaw = Math.atan2(hit.x - p.x, hit.z - p.z);
    g.cam.yaw = yaw - [0.35, 0.05, 0.3][set]; g.cam.pitch = f > HIT + 1 ? g.cam.pitch : Math.min(0.9, Math.atan2(hit.y - p.y - 1.55, Math.hypot(hit.x - p.x, hit.z - p.z))); A._tracerTo = hit;
  });
  // the rifle: held low while she rises, brought up on her, and thrown up by the shot
  const an = g.player.anim, own = (k, get) => Object.defineProperty(an, k, { configurable: true, get, set: () => {} });
  const body = an.update.bind(an);
  an.update = (dt) => { an.grounded = true; an.vy = 0; an.speed = 0; an.moveAngle = 0; body(dt); };
  own('aim', () => 1); own('aimPitch', () => { const f = B.now(), s = f - HIT; return B.val([[14, -0.75], [46, f - B.IN < 45 ? 0.34 : g.cam.pitch]], f) + (s > 0 ? 0.5 * Math.exp(-s / 6) * Math.min(1, s / 2) : 0); });
  // the blades: one long one off her crown, and splinters
  let world = root; while (world.parent) world = world.parent;
  const TH = A.THREE, blade = new TH.MeshStandardMaterial({ color: 0xcfe0ff, emissive: 0x9cc4ff, emissiveIntensity: 2.2, roughness: 0.25, metalness: 0.6, flatShading: true }), bits = [];
  for (let i = 0; i < BLADES; i++) { const m = new TH.Mesh(new TH.OctahedronGeometry(1), blade), k = i ? 0.22 + 0.1 * (i % 4) : 1; m.scale.set(0.34 * k, 2.7 * k, 0.2 * k); m.visible = false; m.frustumCulled = false; world.add(m); bits.push(m); }
  let from = null; // where she was hit, metres ahead of him, to his right, up
  B.every((f) => {
    const s = f - HIT; if (s < 0) return; const o = at(0, 0, 0); if (!from) from = [(hit.x - o[0]) * side[0] + (hit.z - o[2]) * side[1], -(hit.x - o[0]) * side[1] + (hit.z - o[2]) * side[0], hit.y - o[1]];
    bits.forEach((m, i) => {
      const a = i * 2.4, v = i ? 0.14 + 0.05 * (i % 3) : 0, out = i ? Math.cos(a) * v : -0.17, upw = i ? 0.06 + Math.abs(Math.sin(a)) * v : 0.07, lens = i ? 0.06 + 0.06 * (i % 4) : 0.25, e = s * (1 - 0.008 * s);
      m.visible = true; m.position.set(...at(from[0] + out * e, from[1] + lens * e, from[2] + 1.2 + upw * e - 0.013 * s * s)); m.rotation.set(0.4 + s * (0.1 + 0.03 * i), i + s * 0.07, 0.7 + s * 0.12);
    });
  });
  const face = (d) => hit.clone().add(new TH.Vector3(...ZONE.takes.blow.lens()().p).sub(hit).setLength(d));
  B.on(HIT, () => {
    if (A.gunTip(tip)) A.flash(tip, dir.copy(hit).sub(tip).normalize(), 0.5);
    V.star(face(3), { n: 13, r: 1.5, w: 0.24, life: 0.07, hole: 0.15, core: 0.6, tip: 0, add: true, c0: [7, 6, 5], c1: [5, 4, 3] });
  });
  for (const k of [0, 2, 4]) B.on(HIT + k, () => V.burst(face(2.5), { n: 80, speed: [5, 18], life: [0.3, 0.9], size: [0.08, 0.26], color: k > 1 ? [5, 6, 9] : [9, 6, 3], add: true, gravity: 11 }));
  // she bursts out of the ground: dust and stone thrown up round her
  for (let i = 2; i < 24; i += 2) B.on(i, () => { const p = g.player.pos, o = new TH.Vector3(); root.getWorldPosition(o); for (let j = 0; j < 3; j++) { const a = j * 2.1 + i; V.dust(new TH.Vector3(o.x + Math.cos(a) * 2.5, p.y - 3, o.z + Math.sin(a) * 2.5), 2.5, [0.8, 0.5, 0.32]); } });
  await M.secs(0.5); A.hideClutter();
  const H = () => [hit.x, hit.y, hit.z];
  ZONE.takes.blow.lens = () => B.film([
    { to: 27, p: (f) => at(-3.6, 1.6, 0.4), at: (f) => B.mix(at(2, 0, 1.6), H(), 0.55), fov: 74, roll: -5, quake: (f) => B.ease(f / 20) * 0.8 },
    { to: 45, p: (f) => at(1.12 - 0.011 * (f - 27), 1.1 - 0.011 * (f - 27), 1.5), at: () => at(0.26, 0.05, 1.6), fov: 36, roll: -5, quake: () => 0.4 },
    { to: 99, p: (f) => at(3.4 - 0.015 * (f - 45), 5.2, 0.45), at: (f) => at(3.7 + 0.8 * B.ease((f - 54) / 12), 0, 2.7 + 0.3 * B.ease((f - 54) / 12)), fov: 74, roll: -4, shake: 1.5 },
  ]);
}, async action(M, A, T2, c) {
  while (B.now() < HIT - 1) await M.frames(1);
  A.tap('attack');
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
