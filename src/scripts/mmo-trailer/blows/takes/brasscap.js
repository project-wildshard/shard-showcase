// Brasscap: on the roof of the running train the drifter throws up the rifle and
// shoots the Silver Queen in the face; she rears away. She is as the game draws
// her, at her own size and in her own silver (her trailer's dressing is not used).
T.shots.push({ name: 'mmo-blow', dur: 4, async setup(M, A, T2, c) {
  A.story('mq13', 20, { take: true }); dress(A); A.marks(false); A._noHorse = true;
  const Q = A.g.rpg.quests; Q.advance('mq13'); Q.advance('mq13'); A.god(); A.third(); A.key();
  A.trainAt(44); await M.frames(3); await A.onRoof(M, 2, 0, 0); await M.secs(1.5);
  A.g.combat.setStance('gun');
  const g = A.g, q = g.queen.mob, C = q.body.c, root = q.body.root, V = g.vfx, n = C.rig.rot.length / 3, hit = new A.THREE.Vector3(), tip = new A.THREE.Vector3(), dir = new A.THREE.Vector3();
  q.attack = () => false;
  T.note('scale ' + root.scale.x);
  const D = 23.5, side = [0, 0];
  let t = 0;
  A.after(() => {
    const p = g.player.pos, w = q.wpos, dx = p.x - w.x, dz = p.z - w.z, l = Math.hypot(dx, dz), f = B.now(), s = f - HIT;
    side[0] = -dx / l; side[1] = -dz / l; t++;
    // struck: the head snaps back and up, then hangs there
    const kick = s < 0 ? 0 : (1 - Math.exp(-s / 2.2)) * (0.55 + 0.45 * Math.exp(-s / 12)), come = B.ease((f + 4) / 30);
    const dd = D + 1.5 - 1.5 * come + kick * 1.6;
    root.position.set(dx / l * (l - dd), p.y - 18.2 - w.y + kick * 0.5, dz / l * (l - dd)); C.sunk = 0; C.sunkNow = 0; C.rig.off[4] = 0;
    const b = 0.05 + 0.012 * come - kick * 0.006, tp = 0.24 + 0.05 * come - kick * 0.13, R = C.rig.rot;
    for (let i = 1; i < n; i++) { const k = i / (n - 1); R[i * 3] = b * (1 - k) + tp * k + Math.sin(t * 0.05 + i * 0.7) * 0.012; R[i * 3 + 2] = Math.sin(t * 0.04 + i * 0.5) * 0.02 + kick * 0.03; }
    C.rig.apply(); root.updateMatrixWorld(true);
    if (s < 0.6) { hit.setFromMatrixPosition(C.rig.bones[n - 1].matrixWorld); hit.x -= side[0] * 1.4; hit.z -= side[1] * 1.4; hit.y -= 0.3; }
    const yaw = Math.atan2(hit.x - p.x, hit.z - p.z);
    g.cam.yaw = yaw; g.cam.pitch = Math.min(0.6, Math.atan2(hit.y - p.y - 1.55, Math.hypot(hit.x - p.x, hit.z - p.z))); A._tracerTo = hit;
  });
  // the rifle: low, thrown up to the shoulder, and after the shot down for the lever and up again
  let aim = 0; const an = g.player.anim;
  Object.defineProperty(an, 'aim', { configurable: true, get: () => aim, set: () => {} });
  B.every((f) => { aim = f < 14 ? 0 : f < HIT + 12 ? 1 : f < HIT + 18 ? 0.35 : 1; });
  c.struck = () => {
    if (A.gunTip(tip)) A.flash(tip, dir.copy(hit).sub(tip).normalize(), 0.5);
    V.star(hit, { n: 9, r: 2.6, w: 0.2, life: 0.16, hole: 0.15, core: 0.5, tip: 0, add: true, c0: [6, 6, 8], c1: [4, 4, 7] });
    V.burst(hit, { n: 70, speed: [5, 18], life: [0.3, 0.9], size: [0.08, 0.22], color: [5, 6, 9], add: true, gravity: 11 });
  };
  await M.secs(0.5); A.hideClutter();
  T.note(`hit ${[hit.x - g.player.pos.x, hit.y - g.player.pos.y, hit.z - g.player.pos.z].map((v) => v.toFixed(1))} side ${side.map((v) => v.toFixed(2))}`);
  ZONE.takes.blow.lens = () => B.lens({ at: () => { const p = g.player.pos; return [p.x, p.y, p.z]; }, face: [side[0], side[1]], turn: 0.12, fill: 0.36, x: 0.3, y: 0.66, fov: 58, pitch: 0.16, tall: 1.85 });
}, async action(M, A, T2, c) {
  while (B.now() < HIT - 1) await M.frames(1);
  A.tap('attack'); await M.frames(2); c.struck();
} });
ZONE.takes.blow = { shot: 'mmo-blow' };
