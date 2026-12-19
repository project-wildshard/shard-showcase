// Nalati: Altyn Khan on his gold horse at sunrise, the last part of his fight. The
// horse is up over the rider; he leaps off the grass, and his sabre, down from over
// his head, meets the Khan's. The Khan is beaten back and his horse goes up.
T.shots.push(S({ name: 'mmo-blow', hour: 6.6, dur: 3, async setup(M, A) {
  A.progress('mq_khan'); A.god(true); A.clear(); level(A, 20); equip(A, 'sabre_dawn'); noEagle(A); noArcs(A); untouched(A);
  // the lens looks AZ (0: along z); he goes to the right of it, the sunrise behind the Khan
  const X = 60, Z = 30, AZ = 1.3, fx = Math.cos(AZ) * -1, fz = Math.sin(AZ), rx = -fz, rz = fx, g = A.g, P = g.player, V = g.combat.views, K = A.spawn('altyn_khan', X + fx * 4, Z + fz * 4);
  K.room = ''; K.phase = 2; K.mounted = true; K.invulnerable = false; K.hidden = false; K.mem.awake = 1; K.maxHp *= 50; K.hp = K.maxHp * 0.27;
  g.combat.fx.telegraphs = () => {}; // the game's warning on the ground is for who plays
  const floor = gr(A, X, Z), kick = (n) => (n < HIT ? 0 : 1 - Math.exp((HIT - n) / 4.5)), head = (a) => Math.atan2(fx * Math.cos(a) + rx * Math.sin(a), fz * Math.cos(a) + rz * Math.sin(a));
  await M.secs(1.5);
  const way = B.path({ hops: [[-26, -13, 0.8], [-9, 1.6, 0.85], [10, 26, 0.85]], ahead: [[-26, -5.8], [-13, -3.2], [-9, -2.3], [0, 0], [4, 0.1], [10, 0.1], [26, 1.2]], base: (a, h) => [X + fx * a, floor + h, Z + fz * a] }), where = way.where, blow = B.stroke('short');
  // a coat of hair: short strokes lying back and down, darker and lighter over the muscles (the game's is one even colour, made to be seen from a saddle)
  const HAIR = `
float coatN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(i.x, i.x + 1.0, i.y, i.y + 1.0); vec4 h = a.xyxy * 127.1 + a.zzww * 311.7;
  vec4 u = fract(sin(h + i.z * 74.7) * 43758.5453), v = fract(sin(h + (i.z + 1.0) * 74.7) * 43758.5453), w = mix(u, v, f.z); vec2 q = mix(w.xz, w.yw, f.x); return mix(q.x, q.y, f.y); }
void main() {`;
  const SCENE = () => { let o = P.human.root; while (o.parent) o = o.parent; return o; };
  const groom = () => SCENE().traverse((o) => { for (const m of [].concat(o.material || [])) if (!m.__hair && m.fragmentShader && m.fragmentShader.includes('horseLight(alb, vColor, N, vWorld);') && m.vertexShader.includes('vRestY = position.y;')) { m.__hair = true;
    m.vertexShader = m.vertexShader.replace('varying float vRestY;', 'varying float vRestY;\nvarying vec3 vLie;').replace('vRestY = position.y;', 'vRestY = position.y; vLie = position;');
    m.fragmentShader = m.fragmentShader.replace('void main() {', 'varying vec3 vLie;' + HAIR).replace('vec3 col = horseLight(', `if (vColor.a > 0.9) { vec3 L = normalize(vec3(0.0, -0.5, -0.86)), P1 = normalize(vec3(0.0, 0.86, -0.5)), hp = vec3(vLie.x, dot(vLie, P1), dot(vLie, L));
      hp.y += 0.02 * sin(hp.z * 9.0); float s1 = coatN(hp * vec3(150.0, 150.0, 13.0)), s2 = coatN(hp * vec3(62.0, 62.0, 6.0) + 7.0), s3 = coatN(vLie * 5.5 + 3.0);
      alb *= (0.74 + 0.52 * s1) * (0.85 + 0.3 * s2) * (0.8 + 0.4 * s3); N = normalize(N + (s1 - 0.5) * 0.5 * P1 + (s2 - 0.5) * 0.4 * P1); }
    vec3 col = horseLight(`); m.needsUpdate = true; } });
  const person = V.person.bind(V);
  // his own brain is let run; where he stands and what he does is put on him just before he is drawn
  V.person = (v, dt, turn) => {
    if (v.a !== K) return person(v, dt, turn);
    const n = B.now(), k = kick(n), far = Math.max(0, (HIT - 6 - n) / 14), d = 2.06 + 0.5 * k - 1.2 * far, l = 0.135 - 0.7 * k - 5 * far;
    K.x = X + fx * d + rx * l; K.z = Z + fz * d + rz * l; K.yaw = head(Math.PI - 0.5 + 0.35 * k); K.lift = 0; K.y = gr(A, K.x, K.z); K.mounted = true; K.phase = 2; v.speed = far > 0 ? 9 : 0; v.moved = 0; v.flash = 0;
    if (n < HIT) { K.pose = 'windup'; K.attack = 'slash3'; K.poseDur = 1; K.poseT = B.val([[0, 0.6], [34, 0.72], [38, 0.72], [44, 1]], n); }
    else { K.pose = 'stagger'; K.attack = ''; K.poseDur = 1.2; K.poseT = (n - HIT) / 30; v.flinch = 1; }
    v.horseAnim.rear = n < HIT ? 0.3 + 0.2 * B.ease((n - 24) / 16) : 0.5 + 0.4 * k;
    person(v, dt, 0);
  };
  B.every((n) => {
    const p = where(n); P.body.teleport(...p); P.vel.set(0, 0, 0); P.vy = 0; const w = blow(n); P.yaw = head(0.6); P.hand = 'melee'; P.human.hold('melee'); P.stamina = 100;
    P.act = 'slash3'; P.actDur = 1e6; P.struck = true; P.swingInfo = null; P.queued = false; P.lunge = 0;
    P.actT = 1e6 * (n < HIT ? 0.365 * w.up + 0.07 * w.down : w.past < 8 ? 0.43 + 0.08 * B.ease((w.past - 2) / 4) + w.past * 0.006 : 0.365 * w.back);
  });
  const step = P.anim.update.bind(P.anim), S = P.anim.s;
  P.anim.update = (dt) => { const n = B.now(); if (n >= 0) { S.grounded = way.ground(n); S.vy = way.vy(n); S.speed = way.ground(n) ? Math.abs(way.speed(n)) : 0; S.moveYaw = 0; } const r = step(dt), q = way.legs(n), b = P.human.bones; b[12].rotation.x -= q.lead; b[13].rotation.x += q.shin; b[15].rotation.x += q.trail; b[16].rotation.x += q.heel; return r; }; // 12, 13 the left leg, 15, 16 the right
  V.onStep = () => {};
  const dots = g.combat.fx.particles, puff = dots.emit.bind(dots); dots.emit = (...a) => { const n = B.now(); if (n < 0 || (n >= HIT - 1 && a[2] > floor + 1.2)) puff(...a); }; // what the game raises round a boss as he rides is a flat pool of light from this low
  B.every((n) => { if (n < 8) groom(); });
  // the sun is behind them: two fires by the lens, the only lamps this room has, give their faces back
  const fires = V.spiritLights.bind(V);
  V.spiritLights = (q, ...a) => { fires(q, ...a); const p = where(B.now()); q[0].set(p[0] + fx * 1.2 + rx * 2.6, p[1] + 1.6, p[2] + fz * 1.2 + rz * 2.6, 0.55); q[1].set(X + fx * 0.9 + rx * 3.3, floor + 2.6, Z + fz * 0.9 + rz * 3.3, 0.5); };
  // where the two blades cross
  const cross = () => [X + fx * 0.95 + rx * 0.74, floor + 2.42, Z + fz * 0.95 + rz * 0.74];
  B.on(HIT - 0.5, () => { g.combat.fx.hit('gold', ...cross(), fx, fz, 0.85); });
  for (const k of [1, 2]) B.on(HIT + k, () => g.combat.fx.hit('gold', ...cross(), fx, fz, 0.35));
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face: [fx, fz], turn: 0, fill: 0.36, x: 0.31, y: 0.7, fov: 60, pitch: 0.3, tall: 1.8 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
