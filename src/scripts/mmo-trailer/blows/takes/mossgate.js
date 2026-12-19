// Mossgate, the last and the biggest: Old Hush, who puts lights out, at the Cold
// Hearth. The lamplighter brings the living flame down in his face, it goes up like
// a sunrise, the dark hall with it, and he goes over on his back on the floor, and
// stays there under the hearth he was keeping cold.
T.shots.push(S({ name: 'mmo-blow', dur: 3, async setup(M, A) {
  const X = 84, Z = 16, yaw = 0.64, dx = Math.sin(yaw), dz = Math.cos(yaw), rx = -dz, rz = dx;
  const f = await fight(M, A, X, Z, X + dx * 6, Z + dz * 6, [[{ elite: 'oldhush' }, 12, 0, { level: 20 }]], { under: true, flame: true, level: 20 });
  const e = f.foes[0], g = A.g, P = g.player, fx = g.world.particles; tough([e], 50); untouched(A);
  const floor = P.pos.y, D = 12; // D: how far off he stands, metres
  const ox = P.pos.x, oz = P.pos.z, fall = (n) => (n < HIT ? 0 : B.ease((n - HIT + 1) / 13)); // fall: 0 on his feet, 1 on his back
  const way = B.path({ hops: [[-26, -13, 0.8], [-9, 6, 1.7]], ahead: [[-26, D - 8.6], [-13, D - 5.6], [-9, D - 4.6], [0, D - 2.2], [6, D - 1.9], [12, D - 1.8]], base: (a, h) => [ox + dx * a - rx * 0.25, floor + h, oz + dz * a - rz * 0.25] }), where = way.where, blow = B.stroke('short', 8);
  const c = g.foes.views.get(e.uid).c, upd = c.update.bind(c), R = c.group.rotation; R.order = 'YXZ';
  c.update = (dt) => {
    const n = B.now(), k = fall(n), q = c.group.position, a = c.anim, come = 1 - B.ease((n - 18) / 22), far = D - 1.6 * come + 2.2 * k, deep = -5 * come - 2.2 * k; // out of the dark at the back; and down across the floor, his head to us
    e.x = ox + dx * far + rx * deep; e.z = oz + dz * far + rz * deep; e.yaw = yaw + Math.PI + 0.5 - 1.5 * k; e.hidden = false; e.cloaked = false;
    q.x = e.x; q.z = e.z; R.y = e.yaw; a.speed = 0; a.dead = -1; a.dormant = false; a.exposed = false;
    if (n < HIT) { a.state = 'idle'; a.stage = 1; a.anim = 'slam'; a.t = B.ease((n - 14) / 30); } else { a.stage = 0; a.state = 'stagger'; a.hit = Math.min(0.1, (n - HIT) / 90); a.hitF = -1; a.hitS = 0.3; }
    upd(dt);
    // his near arm swung back out of the picture's way, so that his face and the flame are seen; the far one raised over the boy
    const m = n < HIT + 5 ? 1 : 1 - B.ease((n - HIT - 5) / 8), bones = c.rig.bones, up = B.ease((n - 20) / 18), arm = (i, x, z) => { const r = bones[i].rotation; r.x += (x - r.x) * m; r.z += (z - r.z) * m; };
    arm(3, 0.3 + 0.5 * up, 0.35); arm(4, -0.2, 0); arm(5, -0.4 - 2.1 * up, -0.25); arm(6, -0.4, 0);
    R.x = 0.2 * B.ease((n - 30) / 12) * (1 - k) - 1.4 * k; R.z = 0.1 * k; q.y = floor + 1.5 * Math.sin(k * Math.PI) + 0.95 * k + (n > HIT + 12 ? 0.16 * Math.sin(Math.min(1, (n - HIT - 12) / 5) * Math.PI) : 0);
  };
  // the light goes out over the hall: added to the one the game gives its caves, whatever that is at the moment
  const amb = P.rig.mat.uniforms.uCaveAmb.value, dawn = () => { const n = B.now(); return n < HIT ? 0 : (1 - Math.exp((HIT - n - 1) / 1.5)) * (0.65 + 0.35 * Math.exp((HIT - n) / 9)); };
  for (const [k, w] of [['r', 1.7], ['g', 0.9], ['b', 0.25]]) { let v = amb[k]; Object.defineProperty(amb, k, { configurable: true, get: () => v + w * dawn(), set: (x) => { v = x; } }); }
  let down = true;
  P.override = () => {
    const n = B.now(), v = way.speed(n), on = way.ground(n), w = blow(n); P.vel.set(dx * v, way.vy(n), dz * v); P.pos.set(...way.where(n)); P.yaw = yaw - 0.45; P.grounded = on; P.state = 'attack'; P.combo = 0;
    const a = P.anim; a.mode = 'none'; a.action = 'overhead'; if (on && !down) a.landed = 0; down = on;
    a.actionT = n < HIT ? 0.27 * w.up + 0.12 * w.down : 0.39 + 0.07 * Math.min(1, w.past / 3) + w.past * 0.006;
  };
  B.on(HIT, () => {
    g.world.fires.light('cold_hearth'); // the hearth he was keeping cold, behind him, and its light over the hall
    const p = where(HIT), x = p[0] + dx * 1.5, y = p[1] + 0.95, z = p[2] + dz * 1.5;
    fx.flash(x, y, z, 0xfff0c8, 5, 0.2, 4); fx.burst(x, y, z, 3.4, 0xfff4d6, 0.3);
    fx.ring(x, y, z, 0xffc46b, 7, 0.5, 3); fx.ring(x, y, z, 0xfff0c8, 11, 0.55, 2);
    fx.sparks(x, y, z, 60, 0xffc46b, 11, 0.24); fx.sparks(x, y, z, 30, 0xfff4d6, 7, 0.18);
    for (let i = 0; i < 70; i++) fx.ember(x, y, z, 1.4, 4.5);
  });
  // the fire he is given stays on him as he goes
  B.every((n) => { if (n > HIT && n < HIT + 34) { const q = c.group.position, k = fall(n), u = 3.2 * Math.cos(1.42 * k), v = 3.2 * Math.sin(1.42 * k); for (let i = 0; i < 2; i++) fx.ember(q.x + (dx * 0.62 + rx * 0.78) * v - dx * 0.6, q.y + u + 0.3, q.z + (dz * 0.62 + rz * 0.78) * v - dz * 0.6, 1.1, 3); } });
  await M.secs(0.5);
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now(), 8, 0.4), face: [dx, dz], turn: [[HIT, -0.2], [HIT + 14, -0.34]], fill: [[0, 0.34], [HIT - 2, 0.34], [HIT + 14, 0.22]], x: [[0, 0.32], [HIT - 2, 0.32], [HIT + 14, 0.17]], y: 0.7, fov: 60, pitch: 0.2, tall: 1.5, shake: 1.8 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
