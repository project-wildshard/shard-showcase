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
    const fly = n < HIT ? 0 : 0.9 * Math.max(0, Math.sin((n - HIT) / 15 * Math.PI)) * (n < HIT + 15 ? 1 : 0); // knocked off his feet
    K.x = X - 0.8 + 0.5 * k; K.z = Z + 1.7 * k; K.yaw = Math.PI + 0.45; K.lift = fly; K.y = floor + fly; K.mounted = false; K.phase = 2;
    if (n < HIT) { K.pose = 'windup'; K.attack = 'slash3'; K.poseDur = 1; K.poseT = B.ease((n - 4) / 28) * 0.5; } else { K.pose = n < HIT + 1 ? 'stagger' : 'down'; K.attack = ''; K.poseDur = 2; K.poseT = (n - HIT) / 30; v.flinch = 1; }
    v.speed = 0; person(v, dt, 0);
  };
  B.every((n) => {
    const p = where(n); P.body.teleport(...p); P.vel.set(0, 0, 0); P.vy = 0; P.yaw = -0.6; P.hand = 'melee'; P.human.hold('melee'); P.stamina = 100;
    P.act = 'slash3'; P.actDur = 1e6; P.struck = true; P.swingInfo = null; P.queued = false; P.lunge = 0;
    P.actT = 1e6 * (n <= HIT ? 0.32 * B.ease((n - 2) / 18) + 0.14 * B.ease((n - 23) / 8) : n < HIT + 15 ? 0.45 + 0.06 * Math.min(1, (n - HIT) / 3) + (n - HIT) * 0.006 : 0.32 * B.ease((n - HIT - 14) / 11));
  });
  B.on(HIT, () => {
    const at = [X - 0.65, floor + 2.2, Z - 0.5], fx = g.combat.fx;
    for (const s of [1.2, 0.8]) fx.hit('gold', ...at, 0, 1, s);
    V.views.get(K.id).flash = 0.4;
  });
  for (const k of [1, 2]) B.on(HIT + k, () => g.combat.fx.hit('gold', X - 0.5, floor + 2, Z + 0.2 * k, 0, 1, 0.6));
  ZONE.takes.blow.lens = () => B.lens({ at: () => where(B.now()), face: [0, 1], turn: -0.2, fill: 0.37, x: 0.31, y: 0.56, fov: 60, pitch: 0.19, tall: 1.8 });
} }));
ZONE.takes.blow = { shot: 'mmo-blow' };
