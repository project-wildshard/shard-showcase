// Nalati: Altyn Khan in his gold chamber. The rider comes down on him with the
// sabre from over his head; the Khan goes back on his heels in a burst of gold.
T.shots.push(S({ name: 'mmo-blow', hour: 11, dur: 3, async setup(M, A) {
  A.progress('mq_khan'); level(A, 20); equip(A, 'sabre_dawn');
  const X = 168, Z = 87.6, f = fight(A, X, 82.5, X, 90, [['altyn_khan', 6, 0]], { room: 'gold_chamber' }), K = f.foes[0], g = A.g, P = g.player, V = g.combat.views;
  tough([K], 50); untouched(A); noArcs(A);
  const floor = P.pos.y, kick = (n) => (n < HIT ? 0 : 1 - Math.exp((HIT - n) / 4.5));
  await M.secs(2.6);
  K.hidden = false; K.mem.awake = 1; K.invulnerable = false;
  const where = (n) => {
    const k = Math.max(0, n) / HIT, s = (n - HIT) / 30;
    const z = n <= HIT ? Z - 1.75 - 6 * (1 - k) : Z - 1.75 - 1.9 * (1 - Math.exp(-s * 2.2)), h = n <= HIT ? 1.35 - 1.7 * (1 - k) ** 2 : 1.35 + 0.7 * Math.sin(s * 2.4) - 1.6 * s * s;
    return [X - 0.35, floor + Math.max(0, h), z];
  };
  const person = V.person.bind(V);
  // his own brain is let run; where he stands and what he does is put on him just before he is drawn
  V.person = (v, dt, turn) => {
    if (v.a !== K) return person(v, dt, turn);
    const n = B.now(), k = kick(n);
    K.x = X; K.z = Z + 1.5 * k; K.yaw = Math.PI - 0.55; K.lift = 0; K.y = floor; K.mounted = false; K.phase = 2;
    if (n < HIT) { K.pose = 'windup'; K.attack = 'slash3'; K.poseDur = 1; K.poseT = B.ease((n + 4) / 26) * 0.8; } else { K.pose = 'stagger'; K.attack = ''; K.poseDur = 1.1; K.poseT = Math.min(0.35, (n - HIT) / 60); v.flinch = Math.max(0.5, 1 - (n - HIT) / 40); }
    v.speed = 0; person(v, dt, 0);
  };
  B.every((n) => {
    const p = where(n); P.body.teleport(...p); P.vel.set(0, 0, 0); P.vy = 0; P.yaw = -0.6; P.hand = 'melee'; P.human.hold('melee'); P.stamina = 100;
    P.act = 'slash3'; P.actDur = 1e6; P.struck = true; P.swingInfo = null; P.queued = false; P.lunge = 0;
    P.actT = 1e6 * (n <= HIT ? 0.32 * B.ease((n - 2) / 18) + 0.16 * B.ease((n - 24) / 6) : n < HIT + 15 ? 0.48 + (n - HIT) * 0.01 : 0.32 * B.ease((n - HIT - 14) / 11));
  });
  B.on(HIT, () => {
    const at = [X - 0.2, floor + 2.0, Z - 0.55], fx = g.combat.fx;
    for (const s of [2.6, 1.8, 1.2]) fx.hit('gold', ...at, 0, 1, s);
    V.views.get(K.id).flash = 0.7;
  });
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [0, 1], turn: -0.2, fill: 0.36, x: 0.33, y: 0.6, fov: 54, pitch: 0.12, tall: 1.8 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
