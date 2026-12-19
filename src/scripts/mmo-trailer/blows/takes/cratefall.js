// Cratefall: the Titan hauls itself up out of the round shaft in the hall's floor.
// Rook leaps off the floor and brings the blade down on the furnace in its chest.
// The machine stands 13 m tall; here it is up to its hips in the shaft, so that a
// man's leap reaches its core and its face is in the picture.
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
  const PLATES = [0x565950, 0x816b4e], SUNK = 6.9, floor = -180, X = K.x + 0.9, Z0 = K.z + 1.15; // X, Z0: where he is when it lands
  const way = B.path({ hops: 'short', ahead: [[-26, -5.8], [-13, -3.2], [-9, -2.3], [0, 0], [4, 0.3], [10, 0.4], [26, 1.4]], base: (a, h) => [X, floor + h, Z0 - a] }), blow = B.stroke('short');
  // it comes up out of the shaft, and goes down in it again
  const rigUp = m.rig.update.bind(m.rig);
  m.rig.update = (dt, q) => {
    const n = B.now(), k = n < HIT ? 0 : 1 - Math.exp((HIT - n) / 5); rigUp(dt, q);
    m.rig.root.position.y = floor - SUNK - B.val([[20, 2.2], [36, 0]], n) - 0.5 * k; m.rig.root.rotation.x = -0.1 * k; m.rig.root.updateMatrixWorld(true);
  };
  const body = pl.rig.update.bind(pl.rig);
  pl.rig.update = (dt, q) => {
    const n = B.now(); if (n >= 0) Object.assign(q, { locomotion: way.ground(n) ? 'ground' : 'air', speed: way.speed(n), vy: way.vy(n), moveX: 0, moveZ: 1, landT: way.ground(n) ? way.since(n) : 9 });
    return body(dt, q);
  };
  B.every((n) => {
    g.combat.target = null; pl.invuln = 900;
    const p = way.where(n); P.set(...p); pl.vel.set(0, 0, 0); pl.grounded = way.ground(n); pl.yaw = PI - 0.45; pl.root.rotation.y = pl.yaw;
    g.combat.swing = s; g.combat.swingHit = true;
    const land = s.hitAt + 0.03, w = blow(n);
    g.combat.swingT = n < HIT ? s.holdAt * w.up + (land - s.holdAt) * w.down : w.past < 8 ? land + w.past * 0.014 : s.holdAt * w.back;
    g.arena.poseOv = n < HIT ? { action: 'recover', t: 0.5 } : { action: 'death', t: 0.10 + 0.16 * (1 - Math.exp((HIT - n) / 6)) };
    if (n >= HIT) m.pos.z = tp.z - 1.4 * (1 - Math.exp((HIT - n) / 5)); // shoved back off his blow
  });
  B.on(HIT, () => {
    const at = new V(X - 0.2, floor + 1.6, Z0 - 1.75);
    g.fx.explosion(at, 0.9, 0x7ff0ff); g.fx.explosion(at, 0.7, 0xffb060); g.fx.flash(at, 0x9ff3ff, 70, 22, 0.3); g.fx.ring(at, 3.6, 0x9ff3ff, 0.4, 2);
    g.fx.chunks(at, 14, PLATES, 6, 0.07, undefined, 'plate'); // small: near the lens a big one hides the blow
  });
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face: [0, -1], turn: -0.2, fill: 0.35, x: 0.31, y: 0.7, fov: 60, pitch: 0.3, tall: 1.8 });
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
