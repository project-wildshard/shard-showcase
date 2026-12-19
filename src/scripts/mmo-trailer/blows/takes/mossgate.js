// Mossgate, the last and the biggest: Old Hush, who puts lights out, at the Cold
// Hearth. The lamplighter brings the living flame down in his face, it goes up like
// a sunrise, the dark hall with it, and he is thrown back through the air.
T.shots.push(S({ name: 'mmo-blow', dur: 3, async setup(M, A) {
  const X = 84, Z = 16, yaw = 0.64, dx = Math.sin(yaw), dz = Math.cos(yaw), rx = -dz, rz = dx;
  const f = await fight(M, A, X, Z, X + dx * 6, Z + dz * 6, [[{ elite: 'oldhush' }, 12, 0, { level: 20 }]], { under: true, flame: true, level: 20 });
  const e = f.foes[0], g = A.g, P = g.player, fx = g.world.particles; tough([e], 50); untouched(A);
  const floor = P.pos.y, D = 12; // D: how far off he stands, metres
  const ox = P.pos.x, oz = P.pos.z, kick = (n) => (n < HIT ? 0 : 1 - Math.exp((HIT - n) / 10));
  const where = (n) => {
    const k = Math.max(0, n) / HIT, s = (n - HIT) / 30;
    const d = n <= HIT ? D - 2.05 - 8 * (1 - k) : D - 2.05 - 1.8 * (1 - Math.exp(-s * 2)), h = n <= HIT ? 3.0 - 2.9 * (1 - k) ** 2 : 3.0 + 0.9 * Math.sin(s * 2.2) - 0.9 * s * s;
    return [ox + dx * d - rx * 0.25, floor + Math.max(0, h), oz + dz * d - rz * 0.25];
  };
  const c = g.foes.views.get(e.uid).c, upd = c.update.bind(c), R = c.group.rotation; R.order = 'YXZ';
  c.update = (dt) => {
    const n = B.now(), k = kick(n), q = c.group.position, a = c.anim, far = D + 4.6 * k;
    e.x = ox + dx * far; e.z = oz + dz * far; e.yaw = yaw + Math.PI + 0.5; e.hidden = false; e.cloaked = false;
    q.x = e.x; q.z = e.z; R.y = e.yaw; a.speed = 0; a.dead = -1; a.dormant = false; a.exposed = false;
    if (n < HIT) { a.state = 'idle'; a.stage = 1; a.anim = 'slam'; a.t = B.ease(n / HIT); } else { a.stage = 0; a.state = 'stagger'; a.hit = Math.min(0.1, (n - HIT) / 90); a.hitF = -1; a.hitS = 0.3; }
    upd(dt);
    R.x = -0.55 * k; R.z = 0.12 * k; q.y = floor + 1.9 * Math.sin(Math.min(1, k * 1.05) * Math.PI) * (n < HIT ? 0 : 1);
  };
  // the light goes out over the hall: added to the one the game gives its caves, whatever that is at the moment
  const amb = P.rig.mat.uniforms.uCaveAmb.value, dawn = () => { const n = B.now(); return n < HIT ? 0 : (1 - Math.exp((HIT - n - 1) / 1.5)) * (0.5 + 0.5 * Math.exp((HIT - n) / 9)); };
  for (const [k, w] of [['r', 1.7], ['g', 0.9], ['b', 0.25]]) { let v = amb[k]; Object.defineProperty(amb, k, { configurable: true, get: () => v + w * dawn(), set: (x) => { v = x; } }); }
  P.override = () => {
    const n = B.now(), p = where(n); P.vel.set(0, 0, 0); P.pos.set(...p); P.yaw = yaw - 0.6; P.grounded = true; P.state = 'attack'; P.combo = 0;
    const a = P.anim; a.mode = 'none'; a.action = 'overhead'; a.air = 0;
    a.actionT = n <= HIT ? 0.27 * B.ease((n - 2) / 18) + 0.12 * B.ease((n - 23) / 8) : n < HIT + 30 ? 0.39 + 0.07 * Math.min(1, (n - HIT) / 3) + (n - HIT) * 0.004 : 0.58;
  };
  B.on(HIT, () => {
    g.world.fires.light('cold_hearth'); // the hearth he was keeping cold, behind him, and its light over the hall
    const p = where(HIT), x = p[0] + dx * 1.5, y = p[1] + 0.75, z = p[2] + dz * 1.5;
    fx.flash(x, y, z, 0xfff0c8, 5, 0.2, 4); fx.burst(x, y, z, 3.4, 0xfff4d6, 0.3);
    fx.ring(x, y, z, 0xffc46b, 7, 0.5, 3); fx.ring(x, y, z, 0xfff0c8, 11, 0.55, 2);
    fx.sparks(x, y, z, 60, 0xffc46b, 11, 0.24); fx.sparks(x, y, z, 30, 0xfff4d6, 7, 0.18);
    for (let i = 0; i < 70; i++) fx.ember(x, y, z, 1.4, 4.5);
  });
  // the fire he is given stays on him as he goes
  B.every((n) => { if (n > HIT && n < HIT + 34) { const q = c.group.position; for (let i = 0; i < 2; i++) fx.ember(q.x - dx * 0.6, q.y + 3.2, q.z - dz * 0.6, 1.1, 3); } });
  await M.secs(0.5);
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [dx, dz], turn: -0.24, fill: [[0, 0.34], [HIT - 2, 0.34], [HIT + 18, 0.23]], x: [[0, 0.32], [HIT - 2, 0.32], [HIT + 18, 0.22]], y: 0.6, fov: 58, pitch: 0.13, tall: 1.5, shake: 1.8 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
