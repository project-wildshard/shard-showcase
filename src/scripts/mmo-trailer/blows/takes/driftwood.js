// Driftwood: from low under Old Hunger's snout, his teeth hanging over the small
// castaway who runs straight at them; close on his face, his eyes on the mouth, as he
// leaps; then from the side the cut lands on the snout, the jaw slams, and the whole
// fish is knocked over on his side.
// The game keeps the one eye he can be hurt in inside his open mouth: here it is out.
T.shots.push(S({ name: 'mmo-blow', dur: 3, async setup(M, A) {
  const b = 0.55, q = await hunger(M, A, 18, b), g = A.g, P = g.player, act = g.actions;
  late(A, 0); g.playerEvent = () => {}; act.strike = () => {}; act.skillStrike = () => {};
  const v = g.actors.enemies.get(q.boss.id), cr = v.creature, rig = cr.rig, { jaw, body } = rig.bones, upd = cr.update.bind(cr), V = P.pos.constructor;
  const dx = Math.sin(q.yaw), dz = Math.cos(q.yaw), rx = -dz, rz = dx, floor = P.pos.y; // ahead of her, and to the lens
  const O = [P.pos.x + dx * 3, P.pos.z + dz * 3]; // where her feet are when it lands
  Object.defineProperty(g.bossFx.eye, 'visible', { configurable: true, get: () => false, set: () => {} });
  rig.bones.lure.scale.setScalar(0.5);
  const way = B.path({ hops: [[-15, 6, 1.5]], ahead: [[-60, -9.6], [-33, -6], [-15, -2.9], [0, 0], [6, 0.5], [12, 0.8], [20, 0.8]], base: (a, h) => { const c = B.now() - B.IN < 27 ? 9 : 0; return [O[0] + dx * (a + c), floor + h, O[1] + dz * (a + c)]; } }); // (in the first set-up he is nearer the teeth than he is in the next)
  /** a place by the fight: metres on from where the boy strikes, to the lens's side, up */
  const at = (a, r, h) => [O[0] + dx * a + rx * r, floor + h, O[1] + dz * a + rz * r];
  const swing = (n) => { const s = n - HIT; return { up: B.ease((s + 9) / 4), down: B.clamp((s + 6) / 6) ** 2, past: Math.max(0, s) }; };
  // him: straight at the boy, jaws wide; struck, he goes over on his side, the whole of him, and lies there
  const SIZE = 1.15, NOSE = 5.6, over = (n) => (n < HIT ? 0 : B.ease((n - HIT) / 15)), knock = (n) => (n < HIT ? 0 : 1 - Math.exp((HIT - n) / 6));
  const place = g.actors.place.bind(g.actors);
  g.actors.place = (e, root) => {
    place(e, root); if (e !== q.boss) return;
    const n = B.now(), f = n - B.IN, k = knock(n), o = over(n), turn = f < 45 ? 0.12 : 0.5, hx = -dx * Math.cos(turn) + rx * Math.sin(turn), hz = -dz * Math.cos(turn) + rz * Math.sin(turn);
    const far = n < HIT ? (f < 27 ? 3.2 : 2.6 * B.clamp((HIT - n) / 27)) : 4.2 * k;
    root.position.set(O[0] + dx * 1.5 - hx * NOSE + dx * far, floor + 2.3 + 2.4 * Math.sin(Math.min(1, o * 1.1) * Math.PI) * (n > HIT ? 1 : 0) - 0.5 * o + 0.15 * Math.sin(n * 0.3), O[1] + dz * 1.5 - hz * NOSE + dz * far);
    root.rotation.set(0.12 - 0.5 * k * (1 - o * 0.7), Math.atan2(hx, hz) - 0.35 * k, 0.42 * o, 'YXZ'); root.scale.setScalar(SIZE);
  };
  cr.update = (dt, st) => {
    upd(dt, st); const n = B.now();
    jaw.rotation.x = n < HIT ? B.val([[-54, 0.6], [-30, 0.75], [-8, 0.6], [0, 0.42]], n - HIT) : 0.42 * Math.exp((HIT - n) / 1.2) + 0.22 * over(n);
  };
  const CUT = { anim: 'slam', windup: 0.14, active: 0.12, recover: 0.42, range: 0, arc: 0, power: 0, kind: 'slash', knock: 0, lunge: 0, sfx: 'swing_heavy', shake: 0, stop: 0 };
  B.every((n) => {
    P.pos.set(...way.where(n)); if (P.vel) P.vel.set(0, 0, 0); P.yaw = q.yaw - 0.1; P.lockYaw = true;
    const s = swing(n);
    act.move = CUT; act.struck = true; act.queued = null; act.stormPending = false;
    act.t = 0.095 * s.up + 0.135 * s.down + Math.min(s.past, 16) * 0.014;
  });
  // her body by where she really is: the run, the leap, the landing; the cut is the arms' alone
  const view = g.hero, HAND = view.body.handR, hup = view.update.bind(view);
  view.update = (dt, now, s) => {
    const n = B.now(), on = way.ground(n), sp = Math.abs(way.speed(n)), run = on && sp > 2;
    Object.assign(s, { move: on ? (way.since(n) < 0.09 ? 'land' : run ? 'run' : 'land') : way.vy(n) > -1 ? 'jump' : 'fall', speed: sp, vy: way.vy(n), turn: 0, atkFull: false });
    const p = way.where(n); s.x = p[0]; s.y = p[1]; s.z = p[2];
    if (n < HIT - 9) s.attack = null;
    const r = hup(dt, now, s); HAND.rotation.x += 0.75 * swing(n).up * (1 - swing(n).down); return r;
  };
  // only these hands light anything here: the game's own hit throws one streak right across the lens
  let mine = false; const spark = g.vfx.p.bind(g.vfx); g.vfx.p = (...a) => (mine || B.now() < 0 ? spark(...a) : undefined); const ours = (fn) => { mine = true; fn(); mine = false; };
  for (let i = 5; i < 18; i++) B.on(HIT + i, () => ours(() => { const q = v.root ? v.root.position : { x: O[0] + dx * 6, z: O[1] + dz * 6 }; for (let j = 0; j < 4; j++) g.vfx.dust(q.x - dx * (j * 1.5 - 1) + rx * 2, floor, q.z - dz * (j * 1.5 - 1) + rz * 2, 2, 0.7, 0xd8f0ff); }));
  B.on(HIT, () => ours(() => {
    const p = way.where(HIT), at = new V(p[0] + dx * 1.5, p[1] + 1.0, p[2] + dz * 1.5), dir = new V(dx, 0.5, dz);
    g.vfx.hit(at, dir, 0xbfefff, false);
    g.vfx.p(4, at.x, at.y, at.z, 0, 0, 0, 0.16, 0xffffff, 1.9, 0.6); g.vfx.p(2, at.x, at.y, at.z, 0, 0, 0, 0.35, 0xbfefff, 0.4, 2.8);
    g.vfx.burst(at, { type: 1, n: 34, color: 0xbfefff, color2: 0xffffff, speed: [5, 15], dir, spread: 1.6, up: 4, life: [0.35, 0.8], size: [0.16, 0.36], sizeEnd: 0, gravity: 12 });
    rig.flash(0.5);
  }));
  await M.secs(0.3);
  ZONE.takes.blow.lens = () => B.film([
    { to: 27, p: (f) => at(9.6 - 0.02 * f, 3.6, 1.5), at: () => at(-1, 0.9, 2.3), fov: 76, roll: 3, quake: () => 0.3 }, // low under his snout, never inside it
    { to: 45, p: (f) => { const w = way.where(f + B.IN); return [w[0] + dx * 0.72 + rx * 1.3, w[1] + 1.15, w[2] + dz * 0.72 + rz * 1.3]; }, at: (f) => { const w = way.where(f + B.IN); return [w[0] + dx * 0.12, w[1] + 1.2, w[2] + dz * 0.12]; }, fov: 46, roll: -4, quake: () => 0.4 },
    { to: 99, p: (f) => at(1.8 + 0.03 * (f - 45), 6, 0.55), at: (f) => at(2.2 + 1.4 * B.ease((f - 54) / 14), 0, 2.1), fov: 68, roll: 3, shake: 1.6 },
  ]);
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
