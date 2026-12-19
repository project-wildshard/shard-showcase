// Sky Reach: on the stone floor of the Storm Crown. Zephra comes in from the front,
// eye to eye with the courier over his shoulder; he plants the glaive, runs, and goes
// up against the sky seen from the floor; the blade lands on her brow and her whole
// head is flung back over the stones.
T.shots.push({ name: 'mmo-blow', trailer: true, dur: 3, async setup(M, A, T2, c) {
  A._look = { blur: 0.3, hurt: 0, wind: 0.55, trail: 'solid', near: false, storm: false, beams: false, loot: false, retag: true };
  quest(A, 'mq10'); A.god(true); A.clear();
  const g = A.g, P = g.player, I = A.isle('storm_crown'), a = 2.2, R = 45, ahead = [-Math.sin(a), Math.cos(a)], out = [Math.cos(a), Math.sin(a)], face = [-ahead[0], -ahead[1]]; // ahead: the way she flies, round (cx, cz)
  const G = [2, -8], floor = I.y + 0.2, y = floor + 1.1, cx = G[0] - out[0] * R - ahead[0] * 5.2, cz = G[1] - out[1] * R - ahead[1] * 5.2; // G: where her nose is when it lands
  A.place(G[0], G[1], 0, null, I.y + 30); await M.frames(4);
  for (const r of [A.g.rpg.state, A.g.rpg.core && A.g.rpg.core.state]) if (r && r.level < 14) r.level = 14; // the glaive asks for level 12
  A.gear(['glaive_crown']);
  const z = A.spawn('boss_zephra', G[0], G[1], { from: I.y + 30, level: 12 });
  const nose = [cx + out[0] * R + ahead[0] * 5.2, y, cz + out[1] * R + ahead[1] * 5.2];
  const kick = (n) => (n < HIT ? 0 : 1 - Math.exp((HIT - n) / 6));
  // he backs a step with the glaive low, sets his feet, runs three strides and goes up from below her brow
  const way = B.path({ hops: [[-17, 7, 2.3]], ahead: [[-60, -7.2], [-34, -7.4], [-28, -6.6], [-17, -3.6], [0, 0], [7, 0.4], [12, -0.2], [20, -0.7]], base: (m, h) => [nose[0] + face[0] * (m - 0.5) + out[0] * 0.5, floor + h, nose[2] + face[1] * (m - 0.5) + out[1] * 0.5] });
  /** a place by the fight: metres on from where he strikes, to the lens's side, up from the floor */
  const at = (m, r, h) => [nose[0] + face[0] * m + out[0] * r, floor + h, nose[2] + face[1] * m + out[1] * r];
  await M.frames(3);
  const view = g.enemyViews.views.get(z.id), gale = view.gale, pose = gale.pose.bind(gale);
  gale.pose = (e, dt) => { // her head turned to him, and flung up and over by the blow
    pose(e, dt); const n = B.now(), k = kick(n), r = gale.head.rotation;
    r.y = 0.2 + 0.2 * k; r.x = 0.14 - 0.85 * k; r.z = -0.05 - 0.3 * k; gale.jaw.rotation.x = 0.04 + 0.16 * k;
  };
  const T1 = { anim: 'glaive3', dur: 1, hit: 0.55, power: 0, arc: 1, range: 0, knock: 0, lift: 0, lunge: 0, stagger: 0, sfx: 'glaive_swing' };
  const person = P.hero, up = person.update.bind(person);
  person.update = (dt, ...q) => {
    const n = B.now(), m = P.hero.anim; if (n >= 0) { m.speed = way.ground(n) ? Math.abs(way.speed(n)) : 0; m.grounded = way.ground(n); m.vy = way.vy(n); m.lean = 0; }
    return up(dt, ...q);
  };
  B.every((n) => {
    const s = n - HIT, k = kick(n), far = B.ease(-s / 60), by = 0.02 * far + 0.05 * k, deep = (n - B.IN < 27 ? 5.5 * (1 - B.ease((n - B.IN + 4) / 34)) : 2.5 * far) + 1.2 + 1.2 * k, p = way.where(n);
    if (z.boss) { z.boss.c.set(cx + face[1] * deep, y + 1.2 - 9.2 + 1.5 * far + 3.4 * k, cz - face[0] * deep); z.boss.r = R + 5; z.boss.angle = a - by; } z.state = 'idle'; z.stateTime = 0; z.stateDur = 99;
    P.pos.set(...p); P.vel.set(0, 0, 0); P.grounded = way.ground(n); P.mode = 'foot'; P.weaponOut = 'melee'; P.guardT = 6;
    P.yaw = Math.atan2(face[0], face[1]) - 0.2; g.rig.yaw = P.yaw;
    if (s < -20) { P.swing = null; P.swingT = 0; return; }
    P.swing = T1; P.swingHitDone = true; P.swingDur = 1e6;
    P.swingT = s < 0 ? 0.36 * B.ease((s + 20) / 10) + 0.24 * B.clamp((s + 6) / 6) ** 2 : 0.6 + Math.min(s, 14) * 0.012;
  });
  for (let i = 7; i < 17; i++) B.on(HIT + i, () => { const q = way.where(HIT + i); g.fx.fx.burst(new P.pos.constructor(q[0] + face[0] * 0.3, floor + 0.08, q[2] + face[1] * 0.3), 3, [0.9, 0.75, 0.62], 2.2, 0.16, 0.5, 1, 2); }); // his boots skid
  B.on(HIT, () => {
    const V = P.pos.constructor, q = new V(nose[0] - ahead[0] * 1.3 + out[0] * 0.7, nose[1] + 1.75, nose[2] - ahead[1] * 1.3 + out[1] * 0.7), fx = g.fx.fx;
    const blow = new V(-ahead[0], 0.5, -ahead[1]);
    fx.spark(q, blow, 2.2, [0.7, 1.6, 2.2]); fx.spark(q, blow, 1.4, [2.2, 1.6, 0.8]);
    fx.burst(q, 40, [0.6, 1.5, 2.1], 15, 0.11, 0.6, 5); fx.burst(q, 16, [2, 1.8, 1.4], 10, 0.2, 0.5, 3, 5);
    fx.ring(q, 0.4, 4.2, 0.3, [0.7, 1.5, 2], 0.18, undefined, new V(...[-ahead[0], 0.2, -ahead[1]]).normalize());
    view.flash = 1;
  });
  await M.secs(0.6);
  ZONE.takes.blow.lens = () => B.film([
    { to: 27, p: (f) => { const q = way.where(f + B.IN); return [q[0] - face[0] * 1.5 + out[0] * 1.35, floor + 1.25, q[2] - face[1] * 1.5 + out[1] * 1.35]; }, at: () => at(2.5, -0.4, 2), fov: 52, roll: -2, quake: (f) => 0.5 * B.ease(f / 27) },
    { to: 45, p: () => at(0.1, 1.5, 0.18), at: (f) => { const q = way.where(f + B.IN); return [q[0], q[1] + 1.1, q[2]]; }, fov: (f) => 34 + 18 * B.ease((f - 27) / 16), roll: 5 },
    { to: 99, p: (f) => at(1.5 + 0.012 * (f - 45), 4.9, 0.5), at: (f) => at(0.6 + 1.2 * B.ease((f - 54) / 14), 0, 2.6 + 0.6 * B.ease((f - 54) / 14)), fov: 70, roll: -3, shake: 1.3 },
  ]);
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
