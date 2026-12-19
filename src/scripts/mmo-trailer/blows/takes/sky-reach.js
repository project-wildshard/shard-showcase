// Sky Reach: in open air over the Storm Crown, Zephra comes head on and the
// courier brings the glaive down on her brow. Her head is thrown up, roaring.
T.shots.push({ name: 'mmo-blow', trailer: true, dur: 3, async setup(M, A, T2, c) {
  A._look = { blur: 0.3, hurt: 0, wind: 0.55, trail: 'solid', near: false, storm: false, beams: false, loot: false, retag: true };
  quest(A, 'mq10'); A.god(true); A.clear();
  const g = A.g, P = g.player, I = A.isle('storm_crown'), cx = 0, cz = -10, y = I.y + 38, a = 2.2, R = 45;
  A.place(cx, cz, 0, null, I.y + 30); await M.frames(4);
  A.gear(['glaive_crown']);
  const z = A.spawn('boss_zephra', cx, cz, { from: I.y + 30, level: 12 });
  const ahead = [-Math.sin(a), Math.cos(a)], out = [Math.cos(a), Math.sin(a)], face = [-ahead[0], -ahead[1]]; // ahead: the way she flies
  const nose = [cx + out[0] * R + ahead[0] * 5.2, y, cz + out[1] * R + ahead[1] * 5.2];
  const kick = (n) => (n < HIT ? 0 : (1 - Math.exp((HIT - n) / 2.4)) * (0.6 + 0.4 * Math.exp((HIT - n) / 14)));
  const where = (n) => { // his feet: over her nose when it lands, then carried back off it
    const k = Math.max(0, n) / HIT, s = (n - HIT) / 30;
    const d = n <= HIT ? -0.3 + 8 * (1 - k) : -0.3 + 3 * (1 - Math.exp(-s * 3)), h = n <= HIT ? 1.25 - 2.6 * (1 - k) ** 2 : 1.25 + 1.2 * Math.sin(s * 2.4) - 1.2 * s * s;
    return [nose[0] + ahead[0] * d + out[0] * 0.5, nose[1] + h, nose[2] + ahead[1] * d + out[1] * 0.5];
  };
  await M.frames(3);
  const view = g.enemyViews.views.get(z.id), gale = view.gale, pose = gale.pose.bind(gale);
  gale.pose = (e, dt) => { // her head turned to him, and thrown up by the blow
    pose(e, dt); const n = B.now(), k = kick(n), r = gale.head.rotation;
    r.y = 0.12 + 0.16 * k; r.x = 0.14 - 0.36 * k; r.z = -0.05 + 0.2 * k; gale.jaw.rotation.x = 0.12 + 0.5 * k + 0.22 * B.ease((n - 8) / 16) * (1 - k);
  };
  const T1 = { anim: 'glaive3', dur: 1, hit: 0.55, power: 0, arc: 1, range: 0, knock: 0, lift: 0, lunge: 0, stagger: 0, sfx: 'glaive_swing' };
  B.every((n) => {
    const k = kick(n), by = 0.05 * (1 - B.ease(n / HIT)) - 0.018 * k, p = where(n);
    if (z.boss) { z.boss.c.set(cx, y + 1.2 - 9.2 + 2.2 * k, cz); z.boss.r = R + 5; z.boss.angle = a - by; } z.state = 'idle'; z.stateTime = 0; z.stateDur = 99;
    P.pos.set(...p); P.vel.set(0, 0, 0); P.grounded = false; P.mode = 'foot'; P.weaponOut = 'melee'; P.guardT = 6;
    P.yaw = Math.atan2(face[0], face[1]) - 0.6; g.rig.yaw = P.yaw;
    P.swing = T1; P.swingHitDone = true; P.swingDur = 1e6;
    P.swingT = n <= HIT ? 0.36 * B.ease((n - 2) / 18) + 0.24 * B.ease((n - 23) / 7) : n < HIT + 15 ? 0.6 + (n - HIT) * 0.008 : 0.36 * B.ease((n - HIT - 14) / 11);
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
  T.note(`weapon ${P.rangedClass} ${Object.keys(g.fx.fx).slice(0, 30)} mouth ${gale.mouth.toArray().map((v, i) => (v - nose[i]).toFixed(1))}`);
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face, turn: -0.3, fill: 0.36, x: 0.33, y: 0.58, fov: 58, pitch: 0.08, tall: 1.65 });
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
