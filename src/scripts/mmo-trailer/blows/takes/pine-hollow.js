// Pine Hollow, the first: the Hollow King rears over the hunter; she leaps at him,
// throws the Thunderbore down from over her head and fires it into his chest. He
// goes back on his haunches, and she swings it up again.
T.shots.push(S({ name: 'mmo-blow', exposure: 1.1, react: { stagger: 1.5, from: 20, k: 3.4, r: 0.8, at: 0.52, light: 90, blast: 60, tint: [1, 0.7, 0.25] }, dur: 3, async setup(M, A, T2, c) {
  A.progress('mq9_king', 14);
  const p = A.at('crown'), D = 5.2, f = await fight(M, A, p.x + 1, p.z - 3, p.x + 11, p.z - 3, 'thunderbore', [['bs_king', D, 0, { y: p.y }]], { y: p.y, at: 0.5 });
  c.f = f; const g = A.g, e = f.es[0], P = g.player, B0 = P.body.position, [fx, fz] = fwd(f.yaw), [rx, rz] = rgt(f.yaw), bx = B0.x, by = B0.y, bz = B0.z;
  cue(A, e, [[-1, 'king_stomp', 1.6]]); supple(A, e, 1, 0.3);
  const where = (n) => {
    const k = Math.max(0, n) / HIT, s = (n - HIT) / 30;
    const a = n <= HIT ? -5 * (1 - k) : -1.6 * (1 - Math.exp(-s * 2.2)), h = n <= HIT ? 1.1 - 1.3 * (1 - k) ** 2 : 1.1 + 0.7 * Math.sin(s * 2.4) - 1.5 * s * s;
    return [bx + fx * a, by + Math.max(0, h), bz + fz * a];
  };
  // he does not walk: the blow alone moves him
  B.every((n) => {
    const k = n < HIT + 1 ? 0 : 1 - Math.exp((HIT + 1 - n) / 6), a = D + 1.5 * k; e.pos.x = bx + fx * a; e.pos.z = bz + fz * a;
    const q = where(n); P.teleport(...q); if (P.vel) P.vel.set(0, 0.5, 0); P.grounded = false;
  });
  aimLine(A, f.yaw - 0.32, e, 0.5);
  // the gun is brought down from over her head and, after the shot, swung up again: both arms turned about the line of her shoulders
  const up = A.hangOn.bind(A), Q = g.THREE.Quaternion, V3 = g.THREE.Vector3, b = g.avatar.person.bone, axis = new V3(rx, 0, rz), r = new Q(), pw = new Q();
  const turn = (o, ang2) => { o.parent.getWorldQuaternion(pw); r.setFromAxisAngle(axis, ang2); o.quaternion.premultiply(pw.clone().invert().multiply(r).multiply(pw)); o.updateMatrixWorld(true); };
  A.hangOn = () => {
    up(); const n = B.now(), hi = n < HIT ? B.ease((n + 8) / 24) * (1 - B.ease((n - 20) / 8)) : B.ease((n - HIT - 13) / 12), k = n <= HIT ? 0 : Math.exp((HIT + 1 - n) / 4);
    turn(b.chest, 0.35 * hi + 0.22 * k); turn(b.upperR, 1.25 * hi + 0.25 * k); turn(b.upperL, 1.25 * hi + 0.25 * k); g.avatar.group.updateMatrixWorld(true);
  };
  // she is turned a little to the lens, so her slug would go by him: the shot is the gun's own, the hit is put on his chest
  B.on(HIT, () => {
    const V = g.THREE.Vector3, m = new V(), at = new V(e.pos.x - fx * 1.3 + rx * 0.5, e.pos.y + 2.5, e.pos.z - fz * 1.3 + rz * 0.5), dir = new V(fx, 0.2, fz).normalize();
    if (!g.avatar.muzzle(m)) m.set(B0.x + fx * 0.9, B0.y + 1.5, B0.z + fz * 0.9);
    g.fx.muzzle(m, dir, 2, [2.6, 1.5, 0.5], false, 0.6);
    for (let i = 1; i < 60; i++) g.fx.glow(m.clone().lerp(at, i / 60), 0.2, 0.06, 0.07 + i * 0.001, [5, 2.6, 0.6]);
    g.sim.damage(e, 300, { dir: { x: fx, y: 0, z: fz }, point: at, part: 'body' });
    g.fx.glow(at, 1.6, 4, 0.2, [6, 3.2, 0.9]); g.fx.burst(at, 120, 13, 0.7, 0.2, [6, 2.8, 0.5], 2, 8); g.fx.burst(at, 30, 6, 0.9, 0.2, [0.9, 1.6, 0.3], 2, 8); g.fx.light(at, 0xffb060, 160, 0.3, 18);
  });
  // and he is thrown back on his haunches by it
  const cr = g.creatures, crUp = cr.update.bind(cr);
  cr.update = (dt, ...a) => { crUp(dt, ...a); const n = B.now(), v = cr.views.get(e.id); if (!v || n < HIT) return; const k = (1 - Math.exp((HIT - n) / 2.2)) * Math.exp((HIT - n) / 26); v.rig.mesh.rotation.order = 'YXZ'; v.rig.mesh.rotation.x = -0.34 * k; v.rig.mesh.rotation.z = 0.1 * k; v.rig.mesh.position.y += 0.55 * k; v.rig.mesh.updateMatrixWorld(true); };
  lampOn(A, () => [B0.x + rx * 2 + fx * 1.8, B0.y + 2.2, B0.z + rz * 2 + fz * 1.8], 0xfff0d8, 46, 9);
  lampOn(A, () => [e.pos.x + rx * 4 - fx * 4, e.pos.y + 3.5, e.pos.z + rz * 4 - fz * 4], 0xfff0d8, 70, 16);
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [fx, fz], turn: -0.45, fill: 0.36, x: 0.31, y: 0.62, fov: 62, pitch: 0.2, tall: 1.75 });
  await M.secs(0.3);
}, async action(M, A, T2, c) { await cadence(M, A, c.f.es, [HIT], 24, null); } }));
ZONE.takes.blow = { shot: 'mmo-blow' };
