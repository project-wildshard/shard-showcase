// Signal Dunes: the Sleeper kneels over the salt, a mountain with a face, and
// brings its fist down. The Caller lands, runs at the crystals on the knuckles and
// breaks them with a maul; the hand is torn up off the ground and the head goes back.
T.shots.push({ name: 'mmo-blow', hour: 'boss', dur: 3, async setup(M, A) {
  A.clean(true);
  A.story('main_10_long_signal:legs'); A.clear(); A.level(12, false); A.god(true); arm(A, 'maul_torbreaker');
  const g = A.g, U = g.uzur, yaw = Math.PI, m = g.motor, cb = g.combat, V = g.THREE.Vector3, R = g.sleeperRig, b = R.bones;
  U.restore({ state: 'awake', x: 120, z: 100, yaw, broken: [] });
  U.startFight(); U.onApproach = false; U.rainCd = 1e9; U.addsT = 1e9;
  await M.frames(2); A.place(120, 250, yaw); await M.frames(1);
  U.setPhase(3); B.every(() => { U.rainCd = 1e9; U.addsT = 1e9; });
  await M.secs(6.6); // down on its knees, crystals whole
  // its pose: the kneel, the left hand brought down on the salt and torn up again
  const K = { pelvis: [-0.75, 0, 0], spine: [-0.4, 0, 0], chest: [-0.2, 0, 0], head: [0.1, 0, 0], armL: [2.25, 0, -0.18], armR: [2.25, 0, 0.18], foreL: [0.75, 0, 0.15], foreR: [0.75, 0, -0.15], handL: [-0.3, 0, 0], handR: [-0.3, 0, 0],
    thighL: [2.15, 0, -0.22], thighR: [2.15, 0, 0.22], shinL: [-2.87, 0, 0], shinR: [-2.87, 0, 0], footL: [0.5, 0, 0], footR: [0.5, 0, 0] }, hip = [0, 9, 3]; // the game's own kneel, at the top of its heave (sleeperRig.ts POSE_KNEEL_SHRUG), the hips lower so the face is in the picture
  const pose = (n) => {
    const s = n - HIT, k = s < 0 ? 0 : 1 - Math.exp(-s / 8), fall = B.val([[-42, 1], [-29, 0]], s) ** 1.5;
    const add = { armL: [DROP + fall * 0.3, 0, 0], head: [0.8 + 0.35 * k, 0.28 * (1 - k), 0.16 * k], chest: [0.05 * k, -0.05 * k, 0], armR: [0.1 * k, 0, 0] };
    b.pelvis.position.set(hip[0], hip[1] + 9 * k, hip[2] + 15 * k); // torn back and up
    for (const q in K) { const a = add[q] ?? [0, 0, 0]; b[q].rotation.set(...K[q].map((v, i) => v + a[i])); }
  };
  const DROP = -0.25, SMALL = 0.36, core = R.cores[0].mesh, feet0 = [147, 0, 240]; feet0[1] = hy(A, feet0[0], feet0[2]);
  pose(HIT - 10); R.root.updateMatrixWorld(true); b.handL.add(core);
  const gem = new V(feet0[0] + 2.7, feet0[1] + 0.9, feet0[2] - 0.9); core.position.copy(b.handL.worldToLocal(gem.clone())); core.scale.setScalar(SMALL);
  { const want = new g.THREE.Quaternion().setFromUnitVectors(new V(0, 0, -1), new V(-0.6, 0.35, 0.72).normalize()); core.quaternion.copy(b.handL.getWorldQuaternion(new g.THREE.Quaternion()).invert().multiply(want)); }
  T.note(`crystal ${R.cores[0].alive} ${core.visible} ${R.cores[0].facets.visible} ${R.cores[0].pieces.map((f) => f.age).slice(0, 3)} ${U.phase}`);
  R.applyPose = () => pose(B.now()); // the game's own pose would be put on after this one, and eyes and crystals drawn by it
  const upd = R.update.bind(R); R.update = (dt, t) => { pose(B.now()); R.cores[0].open = true; upd(dt, t);
    // the crystal is drawn at a third of its size, its splinters by the game at full: they are brought to the same, and sent away from him and the lens
    for (const f of R.cores[0].pieces) {
      if (f.age < 0 || f.age === Infinity) continue;
      if (!f.sent) { f.sent = true; f.velocity.set(Math.abs(f.velocity.x) * 0.8 + 1, Math.abs(f.velocity.y) * 0.8 + 3, -Math.abs(f.velocity.z) * 0.5); }
      const e = f.pose.elements, w = e[3], c = f.cut.centre; e[3] = 0; f.pose.multiply(new g.THREE.Matrix4().makeTranslation(c.x, c.y, c.z).scale(new V(SMALL, SMALL, SMALL)).multiply(new g.THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z))); e[3] = w;
    }
  };
  T.note('hand ' + b.handL.getWorldPosition(new V()).toArray().map((v) => v.toFixed(1)) + ' head ' + b.head.getWorldPosition(new V()).toArray().map((v) => v.toFixed(1)) + ' feet ' + feet0.map((v) => v.toFixed(1)));
  const way = B.path({ hops: 'long', ahead: [[-44, -9.5], [-28, -6.4], [-13, -3.2], [0, 0], [6, 0.35], [10, 0.4], [26, 1.3]], base: (a, h) => [feet0[0] + a, hy(A, feet0[0] + a, feet0[2]) + h, feet0[2]] });
  await A.tap('attack', M); await M.secs(2.4); await A.tap('attack', M);
  // his legs go by where he really is: the run, the leap and the landing
  const an = g.playerRig.anim, up = an.update.bind(an); let was = true; const SGN = 1;
  an.update = (dt, d) => {
    const n = B.now(), on = way.ground(n); Object.assign(d, { speed: Math.abs(way.speed(n)), moveF: 1, moveX: 0, mode: on ? 'ground' : 'air', modeT: way.since(n), vy: way.vy(n), slope: 0, turn: 0 });
    if (on && !was) d.land = 7; was = on; if (!on) d.support = undefined;
    if (n > HIT - 28 && n < HIT - 15) d.action = null; // the swing plants his feet: while he runs it is let go
    up(dt, d); const q = way.legs(n), L = an.b; L.thighL.rotation.x += SGN * q.lead; L.shinL.rotation.x -= SGN * q.shin; L.thighR.rotation.x -= SGN * q.trail; L.shinR.rotation.x -= SGN * q.heel;
  };
  const blow = B.stroke('long');
  B.every((n) => {
    m.pos.set(...way.where(n)); m.vel.set(0, 0, 0); m.yaw = -Math.PI / 2 - 0.22; m.grounded = way.ground(n);
    const a = cb.act; if (!cb.acting || !a.step) return;
    const q = blow(n), W = a.windup;
    a.t = (q.past > 8 ? W * 0.9 * B.ease((q.past - 7) / 8) : W * 0.9 * q.up + (W * 0.1 + 0.07) * q.down + q.past * 0.022) - 1 / 60;
  });
  const key = new g.THREE.PointLight(0xffd9b0, 60, 12, 1.4), burst = new g.THREE.PointLight(0x9fe4ff, 0, 40, 1.2); g.scene.add(key, burst);
  burst.position.set(gem.x - 1, gem.y + 1, gem.z + 2.5);
  B.every((n) => { const p = way.eye(n); key.position.set(p[0] + 1.6, p[1] + 2.6, p[2] + 3.2); burst.intensity = n < HIT ? 0 : 120 * Math.exp((HIT - n) / 3); });
  B.on(HIT - 29, () => { for (const [x, z, c] of [[6, -8, 3], [12, -5, 3]]) g.events.emit('fx:spawn', { kind: 'sand_burst', x: feet0[0] + x, y: feet0[1], z: feet0[2] + z, yaw: 0, scale: c }); }); // the fist comes down
  B.on(HIT, () => { g.scene.attach(core); U.cores[0].forceDamage(1e9); g.events.emit('fx:spawn', { kind: 'stone_chips', x: gem.x - 1, y: gem.y, z: gem.z + 0.6, yaw: 0, scale: 1.6 }); });
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face: [1, 0], turn: 0.3, fill: 0.36, x: 0.31, y: 0.7, fov: 62, pitch: 0.3, tall: 1.8 });
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
