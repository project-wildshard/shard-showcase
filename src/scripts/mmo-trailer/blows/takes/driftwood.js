// Driftwood: Old Hunger comes out of the far side of his hall, the whole head of him,
// jaws opening. The castaway lands, runs at him, leaps and cuts him across the snout;
// the jaw slams shut and he is thrown back with his head up.
// The game keeps the one eye he can be hurt in inside his open mouth: here it is out.
T.shots.push(S({ name: 'mmo-blow', dur: 3, async setup(M, A) {
  const b = 0.9, q = await hunger(M, A, 18, b), g = A.g, P = g.player, act = g.actions;
  late(A, 0); g.playerEvent = () => {}; act.strike = () => {}; act.skillStrike = () => {};
  const v = g.actors.enemies.get(q.boss.id), cr = v.creature, rig = cr.rig, { jaw, body } = rig.bones, upd = cr.update.bind(cr), V = P.pos.constructor;
  const dx = Math.sin(q.yaw), dz = Math.cos(q.yaw), rx = -dz, rz = dx, floor = P.pos.y; // ahead of her, and to the lens
  const O = [P.pos.x + dx * 3, P.pos.z + dz * 3]; // where her feet are when it lands
  Object.defineProperty(g.bossFx.eye, 'visible', { configurable: true, get: () => false, set: () => {} });
  rig.bones.lure.scale.setScalar(0.5);
  const way = B.path({ hops: 'long', ahead: [[-44, -9], [-28, -6], [-13, -3], [0, 0], [6, 0.3], [10, 0.35], [26, 1.6]], base: (a, h) => [O[0] + dx * a, floor + h, O[1] + dz * a] });
  const blow = B.stroke('long');
  // him: from the depth of the picture, his head turned a little to the lens
  const SIZE = 1.15, TURN = 0.72, NOSE = 5.6, kick = (n) => (n < HIT ? 0 : (1 - Math.exp((HIT - n) / 3)) * (0.75 + 0.25 * Math.exp((HIT - n) / 12)));
  const AWAY = 1.12; // he comes from deeper in the picture than he looks
  const wx = -dx * Math.cos(AWAY) + rx * Math.sin(AWAY), wz = -dz * Math.cos(AWAY) + rz * Math.sin(AWAY);
  const hx = -dx * Math.cos(TURN) + rx * Math.sin(TURN), hz = -dz * Math.cos(TURN) + rz * Math.sin(TURN);
  const place = g.actors.place.bind(g.actors);
  g.actors.place = (e, root) => {
    place(e, root); if (e !== q.boss) return;
    const n = B.now(), k = kick(n), far = (n < HIT ? 17 * Math.min(1, (HIT - n) / 40) ** 1.2 : 0) + 3.0 * k;
    root.position.set(O[0] + dx * 1.5 - hx * NOSE - wx * far, floor + 2.2 + 0.7 * k + 0.2 * Math.sin(n * 0.3), O[1] + dz * 1.5 - hz * NOSE - wz * far);
    root.rotation.set(0.2 - 0.26 * k, Math.atan2(hx, hz) - 0.5 * k, 0.16 - 0.3 * k, 'YXZ'); root.scale.setScalar(SIZE);
  };
  cr.update = (dt, st) => {
    upd(dt, st); const n = B.now();
    jaw.rotation.x = n < HIT ? B.val([[-40, 0.02], [-24, 0.08], [-8, 0.42], [0, 0.36]], n - HIT) : 0 + 0.36 * Math.exp((HIT - n) / 1.2) + 0.05 * (1 - Math.exp((HIT - n) / 8));
  };
  const CUT = { anim: 'slam', windup: 0.14, active: 0.12, recover: 0.42, range: 0, arc: 0, power: 0, kind: 'slash', knock: 0, lunge: 0, sfx: 'swing_heavy', shake: 0, stop: 0 };
  B.every((n) => {
    P.pos.set(...way.where(n)); if (P.vel) P.vel.set(0, 0, 0); P.yaw = q.yaw - 0.35; P.lockYaw = true;
    const s = blow(n);
    act.move = CUT; act.struck = true; act.queued = null; act.stormPending = false;
    act.t = s.past > 8 ? 0.12 * B.ease((s.past - 7) / 8) : 0.095 * s.up + 0.135 * s.down + s.past * 0.014;
  });
  // her body by where she really is: the run, the leap, the landing; the cut is the arms' alone
  const view = g.hero, HAND = view.body.handR, hup = view.update.bind(view);
  view.update = (dt, now, s) => {
    const n = B.now(), on = way.ground(n), sp = Math.abs(way.speed(n)), run = on && sp > 2;
    Object.assign(s, { move: on ? (way.since(n) < 0.09 ? 'land' : run ? 'run' : 'land') : way.vy(n) > -1 ? 'jump' : 'fall', speed: sp, vy: way.vy(n), turn: 0, atkFull: false });
    const p = way.where(n); s.x = p[0]; s.y = p[1]; s.z = p[2];
    if (n > HIT - 28 && n < HIT - 17) s.attack = null;
    const r = hup(dt, now, s); HAND.rotation.x += 0.75 * (n < HIT ? blow(n).up * (1 - blow(n).down) : blow(n).back); return r;
  };
  B.on(HIT, () => {
    const p = way.where(HIT), at = new V(p[0] + dx * 1.5, p[1] + 1.0, p[2] + dz * 1.5), dir = new V(dx, 0.5, dz);
    g.vfx.hit(at, dir, 0xbfefff, false);
    g.vfx.p(4, at.x, at.y, at.z, 0, 0, 0, 0.16, 0xffffff, 1.9, 0.6); g.vfx.p(2, at.x, at.y, at.z, 0, 0, 0, 0.35, 0xbfefff, 0.4, 2.8);
    g.vfx.burst(at, { type: 1, n: 34, color: 0xbfefff, color2: 0xffffff, speed: [5, 15], dir, spread: 1.6, up: 4, life: [0.35, 0.8], size: [0.16, 0.36], sizeEnd: 0, gravity: 12 });
    rig.flash(0.5);
  });
  await M.secs(0.3);
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face: [dx, dz], turn: 0.05, fill: 0.34, x: 0.31, y: 0.7, fov: 60, pitch: 0.2, tall: 1.6 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
