// Nalati: Altyn Khan on his gold horse at sunrise, the last part of his fight. The
// horse is up over the rider; he leaps, and his sabre, down from over his head,
// meets the Khan's in the air. The Khan is beaten back and his horse goes up.
T.shots.push(S({ name: 'mmo-blow', hour: 6.6, dur: 3, async setup(M, A) {
  A.progress('mq_khan'); A.god(true); A.clear(); level(A, 20); equip(A, 'sabre_dawn'); noEagle(A); noArcs(A); untouched(A);
  // the lens looks AZ (0: along z); he goes to the right of it, the sunrise behind the Khan
  const X = 60, Z = 30, AZ = 1.3, fx = Math.cos(AZ) * -1, fz = Math.sin(AZ), rx = -fz, rz = fx, g = A.g, P = g.player, V = g.combat.views, K = A.spawn('altyn_khan', X + fx * 4, Z + fz * 4);
  K.room = ''; K.phase = 2; K.mounted = true; K.invulnerable = false; K.hidden = false; K.mem.awake = 1; K.maxHp *= 50; K.hp = K.maxHp * 0.27;
  g.combat.fx.telegraphs = () => {}; // the game's warning on the ground is for who plays
  const floor = gr(A, X, Z), kick = (n) => (n < HIT ? 0 : 1 - Math.exp((HIT - n) / 4.5)), head = (a) => Math.atan2(fx * Math.cos(a) + rx * Math.sin(a), fz * Math.cos(a) + rz * Math.sin(a));
  await M.secs(1.5);
  const where = (n) => {
    const k = Math.max(0, n) / HIT, s = (n - HIT) / 30;
    const a = n <= HIT ? -4.5 * (1 - k) : -1.5 * (1 - Math.exp(-s * 2.2)), h = n <= HIT ? 1.35 - 1.6 * (1 - k) ** 2 : 1.35 + 0.7 * Math.sin(s * 2.4) - 1.6 * s * s;
    return [X + fx * a, floor + Math.max(0, h), Z + fz * a];
  };
  const person = V.person.bind(V);
  // his own brain is let run; where he stands and what he does is put on him just before he is drawn
  V.person = (v, dt, turn) => {
    if (v.a !== K) return person(v, dt, turn);
    const n = B.now(), k = kick(n), d = 2.5 + 0.15 * k, l = 0.7 - 1.2 * k;
    K.x = X + fx * d + rx * l; K.z = Z + fz * d + rz * l; K.yaw = head(Math.PI - 0.5 + 0.35 * k); K.lift = 0; K.y = gr(A, K.x, K.z); K.mounted = true; K.phase = 2; v.speed = 0; v.moved = 0; v.flash = 0;
    if (n < HIT) { K.pose = 'windup'; K.attack = 'slash3'; K.poseDur = 1; K.poseT = B.val([[0, 0.3], [18, 0.72], [24, 0.72], [30, 1]], n); }
    else { K.pose = 'stagger'; K.attack = ''; K.poseDur = 1.2; K.poseT = (n - HIT) / 30; v.flinch = 1; }
    v.horseAnim.rear = n < HIT ? 0.2 + 0.3 * B.ease((n - 8) / 18) : 0.5 + 0.4 * k;
    person(v, dt, 0);
  };
  B.every((n) => {
    const p = where(n); P.body.teleport(...p); P.vel.set(0, 0, 0); P.vy = 0; P.yaw = head(0.6); P.hand = 'melee'; P.human.hold('melee'); P.stamina = 100;
    P.act = 'slash3'; P.actDur = 1e6; P.struck = true; P.swingInfo = null; P.queued = false; P.lunge = 0;
    P.actT = 1e6 * (n <= HIT ? 0.365 * B.ease((n - 2) / 18) + 0.07 * B.ease((n - 23) / 7.5) : n < HIT + 15 ? 0.435 + 0.075 * Math.min(1, (n - HIT) / 4) + (n - HIT) * 0.006 : 0.365 * B.ease((n - HIT - 14) / 11));
  });
  // the sun is behind them: two fires by the lens, the only lamps this room has, give their faces back
  const fires = V.spiritLights.bind(V);
  V.spiritLights = (q, ...a) => { fires(q, ...a); const p = where(B.now()); q[0].set(p[0] + fx * 1.2 + rx * 2.6, p[1] + 1.6, p[2] + fz * 1.2 + rz * 2.6, 0.55); q[1].set(K.x - fx * 1.6 + rx * 2.6, floor + 2.6, K.z - fz * 1.6 + rz * 2.6, 0.5); };
  // where the two blades cross
  const cross = () => [X + fx * 0.95 + rx * 0.35, floor + 3, Z + fz * 0.95 + rz * 0.35];
  B.on(HIT - 0.5, () => { for (const s of [1.2, 0.8]) g.combat.fx.hit('gold', ...cross(), fx, fz, s); });
  for (const k of [1, 2]) B.on(HIT + k, () => g.combat.fx.hit('gold', ...cross(), fx, fz, 0.6));
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [fx, fz], turn: 0, fill: 0.37, x: 0.31, y: 0.58, fov: 60, pitch: 0.26, tall: 1.8 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
