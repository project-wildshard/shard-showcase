// Brasscap: on the roof of the running train the drifter comes down on both feet,
// brings the rifle down on the Silver Queen and shoots her in the face; she rears away. She is as the game draws
// her, at her own size and in her own silver (her trailer's dressing is not used).
T.shots.push({ name: 'mmo-blow', dur: 4, async setup(M, A, T2, c) {
  A.story('mq13', 20, { take: true }); dress(A); A.marks(false); A._noHorse = true;
  const Q = A.g.rpg.quests; Q.advance('mq13'); Q.advance('mq13'); A.god(); A.third(); A.key();
  A.trainAt(44); await M.frames(3); await A.onRoof(M, 2, 0, 0); await M.secs(1.5);
  A.g.combat.setStance('gun');
  const g = A.g, q = g.queen.mob, C = q.body.c, root = q.body.root, V = g.vfx, n = C.rig.rot.length / 3, hit = new A.THREE.Vector3(), tip = new A.THREE.Vector3(), dir = new A.THREE.Vector3();
  q.attack = () => false;
  T.note('scale ' + root.scale.x);
  const D = 27, side = [0, 0];
  let t = 0, roof = 0; // roof: where his feet are
  // the game keeps him standing on the moving car; his body goes from there
  const way = B.path({ hops: 'feet', ahead: [[-26, -1.3], [-10, -0.1], [0, 0], [4, -0.3], [10, -0.3], [26, 0.6]], base: (a, h) => { const p = g.player.pos; return [p.x + side[0] * a, p.y + h, p.z + side[1] * a]; } });
  A.after(() => {
    const p = g.player.pos, w = q.wpos, dx = p.x - w.x, dz = p.z - w.z, l = Math.hypot(dx, dz), f = B.now(), s = f - HIT - 1; // the shot lands on HIT, her head goes the frame after
    roof = p.y; side[0] = -dx / l; side[1] = -dz / l; t++;
    // struck: the head snaps back and up, then hangs there
    const kick = s < 0 ? 0 : (1 - Math.exp(-s / 2.2)) * (0.55 + 0.45 * Math.exp(-s / 12)), come = B.ease((f + 4) / 30);
    const dd = D + 1.5 - 1.5 * come + kick * 2.4;
    root.position.set(dx / l * (l - dd), roof - 17.8 - w.y + kick * 0.5, dz / l * (l - dd)); C.sunk = 0; C.sunkNow = 0; C.rig.off[4] = 0;
    const b = 0.05 + 0.012 * come - kick * 0.006, tp = 0.24 + 0.05 * come - kick * 0.06, R = C.rig.rot;
    for (let i = 1; i < n; i++) { const k = i / (n - 1); R[i * 3] = b * (1 - k) + tp * k + Math.sin(t * 0.05 + i * 0.7) * 0.012; R[i * 3 + 2] = Math.sin(t * 0.04 + i * 0.5) * 0.02 + kick * 0.03; }
    C.rig.apply(); root.updateMatrixWorld(true);
    { hit.setFromMatrixPosition(C.rig.bones[n - 1].matrixWorld); hit.x -= side[0] * 1.4; hit.z -= side[1] * 1.4; hit.y -= 0.3; }
    const yaw = Math.atan2(hit.x - p.x, hit.z - p.z);
    g.cam.yaw = yaw - 0.75; g.cam.pitch = Math.min(0.6, Math.atan2(hit.y - p.y - 1.55, Math.hypot(hit.x - p.x, hit.z - p.z))); A._tracerTo = hit;
  });
  // the rifle: up over his shoulder, brought down on her as he jumps, and after the shot thrown up again
  const an = g.player.anim, level = { p: 0 }, own = (k, get) => Object.defineProperty(an, k, { configurable: true, get, set: () => {} });
  const up = () => { const f = B.now() - HIT; return f < 0 ? 1 - B.ease((f + 13) / 8) : B.ease((f - 7) / 9); };
  const body = an.update.bind(an); let down = true;
  an.update = (dt) => {
    const n = B.now(), on = way.ground(n); if (n < 0) return body(dt);
    g.player.human.root.position.set(...way.where(n)); an.grounded = on; an.vy = way.vy(n); an.speed = on ? Math.abs(way.speed(n)) * 0.6 : 0; an.moveAngle = 0;
    if (on && !down) an.land(9); down = on; body(dt);
  };
  own('aim', () => 1); own('aimPitch', () => level.p + (1.5 - level.p) * up());
  B.every(() => { level.p = g.cam.pitch; });
  // a point of her face on the lens's side, where a flash is not drawn inside her head
  const face = (d) => hit.clone().add(new A.THREE.Vector3(...ZONE.takes.blow.lens()().p).sub(hit).setLength(d));
  c.struck = () => {
    if (A.gunTip(tip)) A.flash(tip, dir.copy(hit).sub(tip).normalize(), 0.5);
    V.star(face(5), { n: 13, r: 3, w: 0.24, life: 0.07, hole: 0.15, core: 0.6, tip: 0, add: true, c0: [7, 6, 5], c1: [5, 4, 3] });
  };
  B.on(HIT, () => c.struck());
  for (const k of [0, 2]) B.on(HIT + k, () => V.burst(face(4), { n: 70, speed: [5, 18], life: [0.3, 0.9], size: [0.1, 0.3], color: k > 1 ? [5, 6, 9] : [9, 6, 3], add: true, gravity: 11 }));
  await M.secs(0.5); A.hideClutter();
  T.note(`hit ${[hit.x - g.player.pos.x, hit.y - g.player.pos.y, hit.z - g.player.pos.z].map((v) => v.toFixed(1))} side ${side.map((v) => v.toFixed(2))}`);
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face: [side[0], side[1]], turn: -0.8, fill: 0.36, x: 0.31, y: 0.7, fov: 58, pitch: 0.2, tall: 1.85 });
}, async action(M, A, T2, c) {
  while (B.now() < HIT - 1) await M.frames(1);
  A.tap('attack');
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
