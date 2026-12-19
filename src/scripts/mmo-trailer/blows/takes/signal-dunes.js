// Signal Dunes: the Sleeper's fist is down on the salt; the Caller leaps at the
// crystal in its forearm with a maul. It breaks, and the mountain staggers.
T.shots.push({ name: 'mmo-blow', hour: 'boss', dur: 3, async setup(M, A) {
  A.clean(true);
  A.story('main_10_long_signal:legs'); A.clear(); A.level(12, false); A.god(true); arm(A, 'maul_torbreaker');
  const g = A.g, U = g.uzur, yaw = Math.PI, m = g.motor, cb = g.combat, V = g.THREE.Vector3;
  U.restore({ state: 'awake', x: 120, z: 100, yaw, broken: [] });
  U.startFight(); U.onApproach = false; U.rainCd = 1e9; U.addsT = 1e9;
  await M.frames(2);
  A.place(120, 200, yaw); await M.frames(1);
  U.beginStomp(); U.rainCd = 1e9;
  if (U.move !== 'stomp') T.note('no stomp: ' + U.move);
  const s = U.stompAt, side = U.stompSide;
  A.place(s.x - 14, s.z + 4, -Math.PI / 2);
  await A.tap('attack', M); await M.secs(2.1); // the maul out, the fist down
  B.every((n) => { U.rainCd = 1e9; if (n < HIT && U.move === 'stomp') U.moveT = Math.min(U.moveT, 2.2); });
  await M.secs(0.4);
  const core = U.cores[side], c = core.center.clone(), r = core.radius;
  T.note(`core ${c.toArray().map((v) => v.toFixed(1))} r ${r.toFixed(1)} ground ${hy(A, c.x, c.z).toFixed(1)} stomp ${s.x.toFixed(0)} ${s.z.toFixed(0)} root ${U.root.toArray().map((v) => v.toFixed(0))}`);
  const feet = [c.x - r * 0.62 - 1.5, c.y - 0.9, c.z + r * 0.75];
  const where = (n) => {
    if (n <= HIT) { const k = Math.max(0, n) / HIT; return [feet[0] - 9 * (1 - k), feet[1] - 3.2 * (1 - k) ** 2, feet[2]]; }
    const k = (n - HIT) / 30; return [feet[0] - 2.6 * (1 - Math.exp(-k * 2.2)), feet[1] + 0.8 * Math.sin(k * 2.4) - 1.4 * k * k, feet[2]];
  };
  await A.tap('attack', M);
  const face = -Math.PI / 2 - 0.5; // to the right of the frame, his chest a little to the lens
  B.every((n) => {
    const p = where(n); m.pos.set(...p); m.vel.set(0, 0, 0); m.yaw = face;
    const a = cb.act; if (!cb.acting || !a.step) return;
    a.t = (n <= HIT + 2 ? a.windup * 0.9 * B.ease((n - 2) / 20) + (a.windup * 0.1 + 0.07) * B.ease((n - 23) / 9)
      : n < HIT + 15 ? a.windup + 0.07 + (n - HIT) * 0.01 : a.windup * 0.9 * B.ease((n - HIT - 14) / 11)) - 1 / 60;
  });
  // a warm key on him from the lens side: the salt behind is bright and he is all in shadow
  const key = new g.THREE.PointLight(0xffd9b0, 60, 12, 1.4); g.scene.add(key);
  B.every((n) => { const p = where(n); key.position.set(p[0] + 1.6, p[1] + 2.6, p[2] + 3.2); });
  const burst = new g.THREE.PointLight(0x9fe4ff, 0, 30, 1.2); g.scene.add(burst);
  burst.position.set(c.x - r * 0.6, c.y + 0.6, c.z + r * 1.25);
  B.every((n) => { burst.intensity = n < HIT ? 0 : 90 * Math.exp((HIT - n) / 2.5); });
  B.on(HIT, () => {
    core.forceDamage(1e9);
    const q = [c.x - r * 0.6, c.y + 0.4, c.z + r * 0.75];
    for (const [k, sc] of [['stone_chips', 2.5]]) g.events.emit('fx:spawn', { kind: k, x: q[0], y: q[1], z: q[2], yaw: 0, scale: sc });
  });
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [1, 0], turn: 0, fill: 0.36, x: 0.33, y: 0.66, fov: 62, pitch: 0.36, tall: 1.8 });
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
