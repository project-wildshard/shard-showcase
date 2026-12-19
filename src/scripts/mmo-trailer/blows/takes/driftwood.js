// Driftwood: Old Hunger opens his mouth; the castaway jumps and cuts him across
// the teeth, and the jaw slams shut and goes back.
T.shots.push(S({ name: 'mmo-blow', dur: 3, async setup(M, A) {
  const r0 = 13.9, b = 0.9, q = await hunger(M, A, 18, b), g = A.g, P = g.player, act = g.actions;
  late(A, 0); act.strike = () => {}; act.skillStrike = () => {};
  const v = g.actors.enemies.get(q.boss.id), cr = v.creature, rig = cr.rig, { jaw, body } = rig.bones, upd = cr.update.bind(cr), V = P.pos.constructor;
  const dx = Math.sin(q.yaw), dz = Math.cos(q.yaw), rx = -dz, rz = dx; // ahead of him, and to the lens
  const floor = P.pos.y, kick = (n) => (n < HIT ? 0 : (1 - Math.exp((HIT - n) / 1.8)) * (0.62 + 0.38 * Math.exp((HIT - n) / 12)));
  rig.bones.lure.scale.setScalar(0.45);
  // his own bite opens and shuts in one frame: both are put on his bones after the game has posed him
  cr.update = (dt, st) => {
    upd(dt, st); const n = B.now(), k = kick(n), s = v.root.scale.z;
    jaw.rotation.x = n < HIT ? 0.16 + 0.34 * B.ease((n - 4) / 20) : 0.5 - 0.3 * Math.min(1, (n - HIT) / 2.5) * (0.6 + 0.4 * Math.exp((HIT - n) / 9));
    body.position.z += (1.4 * B.ease(n / HIT) - 4.2 * k) / s; body.rotation.x -= 0.17 * k; body.rotation.z += 0.07 * k;
  };
  const where = (n) => {
    const k = Math.max(0, n) / HIT, s = (n - HIT) / 30;
    const r = n <= HIT ? r0 + 8 * (1 - k) : r0 + 2.6 * (1 - Math.exp(-s * 2.2)), h = n <= HIT ? 1.7 - 1.9 * (1 - k) ** 2 : 1.7 + 0.9 * Math.sin(s * 2.4) - 1.3 * s * s;
    return [r * Math.sin(b) + rx * 0.6, floor + Math.max(0, h), -24 + r * Math.cos(b) + rz * 0.6];
  };
  const CUT = { anim: 'slash3', windup: 0.14, active: 0.12, recover: 0.42, range: 0, arc: 0, power: 0, kind: 'slash', knock: 0, lunge: 0, sfx: 'swing_heavy', shake: 0, stop: 0 };
  B.every((n) => {
    const p = where(n); P.pos.set(...p); if (P.vel) P.vel.set(0, 0, 0); P.yaw = q.yaw - 0.85; P.lockYaw = true;
    act.move = CUT; act.struck = true; act.queued = null; act.stormPending = false;
    act.t = n <= HIT ? 0.12 * B.ease((n - 2) / 18) + 0.11 * B.ease((n - 23) / 7) : n < HIT + 15 ? 0.23 + (n - HIT) * 0.006 : 0.12 * B.ease((n - HIT - 14) / 11);
  });
  B.on(HIT, () => {
    const p = where(HIT), at = new V(p[0] + dx * 1.5, p[1] + 1.0, p[2] + dz * 1.5), dir = new V(dx, 0.5, dz);
    g.vfx.hit(at, dir, 0xbfefff, false);
    g.vfx.p(4, at.x, at.y, at.z, 0, 0, 0, 0.2, 0xffffff, 2.4, 0.7); g.vfx.p(2, at.x, at.y, at.z, 0, 0, 0, 0.35, 0xbfefff, 0.4, 2.8);
    g.vfx.burst(at, { type: 1, n: 34, color: 0xbfefff, color2: 0xffffff, speed: [5, 15], dir, spread: 1.6, up: 4, life: [0.35, 0.8], size: [0.16, 0.36], sizeEnd: 0, gravity: 12 });
    rig.flash(0.5);
  });
  await M.secs(0.3);
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [dx, dz], turn: -0.62, fill: 0.34, x: 0.33, y: 0.62, fov: 58, pitch: 0.12, tall: 1.6 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
