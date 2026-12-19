// Cratefall: Rook leaps at the Titan and brings the blade down on its core.
// Staged like the room's own t30-ult, which the 60 s reel used, from a new side:
// here the lens flies beside him, level with the blow.
T.shots.push({ name: 'mmo-blow', dur: 3, async setup(M, { G, g }) {
  const m = await T30.arena('fight');
  T30.clean({ tells: false });
  g.player.teleport(80, -180, -118, PI);
  await G.secs(0.3);
  m.takeHit({ dmg: m.maxHp * 0.7, crit: false, dirX: 0, dirZ: -1, knock: 0, heavy: false, source: 'skill', color: 0xffffff });
  await G.until(() => m.phase >= 3 && g.arena.transT <= 0.01, 900);
  await G.secs(0.6); calm(m);
  const pl = g.player, P = pl.pos, V = P.constructor, K = new V(), tp = m.pos.clone(), s = g.combat.melee.breaker;
  T.pre = () => { calm(m); m.pos.x = tp.x; m.pos.z = tp.z; m.yaw = 0; };
  await G.frames(40);
  m.rig.sockets.muzzle.getWorldPosition(K); K.z += 1.1;
  T.note(`core ${K.toArray().map((v) => v.toFixed(2))} titan ${tp.toArray().map((v) => v.toFixed(2))}`);
  pl.invuln = 900;
  const PLATES = [0x565950, 0x816b4e], X = K.x + 1.1, feet = [X, K.y - 0.9, K.z + 0.55]; // where he is when it lands
  const where = (n) => {
    if (n <= HIT) { const k = Math.max(0, n) / HIT; return [X, feet[1] - 2.6 * (1 - k) ** 2, feet[2] + 10 * (1 - k)]; }
    const k = (n - HIT) / 30; return [X, feet[1] + 0.9 * Math.sin(k * 2.4) * (1 - k * 0.4) - 1.2 * k * k, feet[2] + 2.6 * (1 - Math.exp(-k * 2.2))];
  };
  B.every((n) => {
    g.combat.target = null; pl.invuln = 900;
    const p = where(n); P.set(...p); pl.vel.set(0, 0, 0); pl.grounded = false; pl.yaw = PI - 0.75; pl.root.rotation.y = pl.yaw;
    g.combat.swing = s; g.combat.swingHit = true;
    const land = s.hitAt + 0.03;
    g.combat.swingT = n <= HIT ? s.holdAt * Math.min(1, Math.max(0.3, n / 14)) + (land - s.holdAt) * B.ease((n - 23) / 9)
      : n < HIT + 16 ? land - (land - s.holdAt) * 0.13 * Math.max(0, 1 - (n - HIT) / 2) + (n - HIT) * 0.012 : s.holdAt * B.ease((n - HIT - 16) / 10);
    if (n >= HIT) g.arena.poseOv = { action: 'death', t: 0.10 + 0.16 * (1 - Math.exp((HIT - n) / 6)) };
    if (n >= HIT) m.pos.z = tp.z - 1.4 * (1 - Math.exp((HIT - n) / 5)); // and shoved back off his blow
  });
  B.on(HIT, () => {
    const at = new V(K.x + 0.7, K.y + 0.1, K.z - 0.7);
    g.fx.explosion(at, 1.1, 0x7ff0ff); g.fx.explosion(at, 0.7, 0xffb060); g.fx.flash(at, 0x9ff3ff, 70, 22, 0.3); g.fx.ring(at, 3.6, 0x9ff3ff, 0.4, 2);
    g.fx.chunks(at, 14, PLATES, 6, 0.07, undefined, 'plate'); // small: near the lens a big one hides the blow
  });
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [0, -1], turn: -0.34, fill: 0.36, x: 0.33, y: 0.6, fov: 56, pitch: 0.1, tall: 1.8 });
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
