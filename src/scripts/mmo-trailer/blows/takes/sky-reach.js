// Sky Reach: on the stone floor of the Storm Crown, Zephra comes in low with her
// mouth shut, the whole head of her. The courier runs at her, leaps and brings the
// glaive down on her brow; she is knocked back and aside.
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
  const kick = (n) => (n < HIT ? 0 : (1 - Math.exp((HIT - n) / 2.4)) * (0.6 + 0.4 * Math.exp((HIT - n) / 14)));
  const way = B.path({ hops: 'long', ahead: [[-44, -9], [-28, -6], [-13, -3], [0, 0], [5, 0.25], [10, 0.3], [26, 1.4]], base: (m, h) => [nose[0] + face[0] * (m - 0.9) + out[0] * 0.5, floor + h, nose[2] + face[1] * (m - 0.9) + out[1] * 0.5] }), blow = B.stroke('long');
  await M.frames(3);
  const view = g.enemyViews.views.get(z.id), gale = view.gale, pose = gale.pose.bind(gale);
  gale.pose = (e, dt) => { // her head turned to him, and thrown up by the blow
    pose(e, dt); const n = B.now(), k = kick(n), r = gale.head.rotation;
    r.y = 0.2 + 0.25 * k; r.x = 0.14 + 0.06 * k; r.z = -0.05 - 0.22 * k; gale.jaw.rotation.x = 0.04 + 0.1 * k;
  };
  const T1 = { anim: 'glaive3', dur: 1, hit: 0.55, power: 0, arc: 1, range: 0, knock: 0, lift: 0, lunge: 0, stagger: 0, sfx: 'glaive_swing' };
  const person = P.hero, up = person.update.bind(person);
  person.update = (dt, ...q) => {
    const n = B.now(), m = P.hero.anim; if (n >= 0) { m.speed = way.ground(n) ? Math.abs(way.speed(n)) : 0; m.grounded = way.ground(n); m.vy = way.vy(n); m.lean = 0; }
    return up(dt, ...q);
  };
  B.every((n) => {
    const k = kick(n), far = Math.max(0, (HIT - n) / 38) ** 1.1, by = 0.05 * far + 0.052 * k, deep = 15 * far + 1.2 + 1.5 * k, p = way.where(n), w = blow(n);
    if (z.boss) { z.boss.c.set(cx + face[1] * deep, y + 1.2 - 9.2 + 0.2 * k, cz - face[0] * deep); z.boss.r = R + 5; z.boss.angle = a - by; } z.state = 'idle'; z.stateTime = 0; z.stateDur = 99;
    P.pos.set(...p); P.vel.set(0, 0, 0); P.grounded = way.ground(n); P.mode = 'foot'; P.weaponOut = 'melee'; P.guardT = 6;
    P.yaw = Math.atan2(face[0], face[1]) - 0.45; g.rig.yaw = P.yaw;
    if (n > HIT - 28 && n < HIT - 17) { P.swing = null; P.swingT = 0; return; }
    P.swing = T1; P.swingHitDone = true; P.swingDur = 1e6;
    P.swingT = n < HIT ? 0.36 * w.up + 0.24 * w.down : w.past < 8 ? 0.6 + w.past * 0.012 : 0.36 * w.back;
  });
  B.on(HIT, () => {
    const V = P.pos.constructor, q = new V(nose[0] - ahead[0] * 1.3 + out[0] * 0.7, nose[1] + 1.75, nose[2] - ahead[1] * 1.3 + out[1] * 0.7), fx = g.fx.fx;
    const blow = new V(-ahead[0], 0.5, -ahead[1]);
    fx.spark(q, blow, 2.2, [0.7, 1.6, 2.2]); fx.spark(q, blow, 1.4, [2.2, 1.6, 0.8]);
    fx.burst(q, 40, [0.6, 1.5, 2.1], 15, 0.11, 0.6, 5); fx.burst(q, 16, [2, 1.8, 1.4], 10, 0.2, 0.5, 3, 5);
    fx.ring(q, 0.4, 4.2, 0.3, [0.7, 1.5, 2], 0.18, undefined, new V(...[-ahead[0], 0.2, -ahead[1]]).normalize());
    view.flash = 1;
  });
  await M.secs(0.6);
  T.note(`melee ${P.meleeClass} weapon ${P.rangedClass} ${Object.keys(g.fx.fx).slice(0, 30)} mouth ${gale.mouth.toArray().map((v, i) => (v - nose[i]).toFixed(1))}`);
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face, turn: -0.15, fill: 0.35, x: 0.31, y: 0.7, fov: 60, pitch: 0.2, tall: 1.65 });
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
