// Cratefall: the Crate Titan's fist. Rook runs in on its right hand, rolls out from
// under it as it lands (a perfect dodge: the game slows and says so), and the counter
// goes into the fist while it is planted. That was the last of the machine's balance.
const fist = (id, o = {}) => ({ id, shake: true, async setup(M, { G, g }) {
  const L = g.hud.layout; L.slots.log = { ...L.slots.log, hide: true }; g.hud.applyLayout(true); // the chat window, by the layout's own switch
  G.level(20); G.weapon('arc_cutter');
  g.hooks.enterArena();
  await G.until(() => g.interior === 'arena' && !g.travelling && g.arena.titan, 600);
  await G.secs(0.5); g.arena.retry = true;
  g.player.teleport(80, -180, -100, CPI); g.player.invuln = 900;
  await G.until(() => g.arena.stage === 'fight', 900);
  const t = this.t = g.arena.titan; g.state.god = true;
  t.hp = t.maxHp * (o.hp ?? 0.86); t.breakImmune = 0;
  // it has turned to where he was; he has run round to its right hand
  const at = { x: t.pos.x, z: t.pos.z }; this.hold = () => { if (g.arena.fistLeft > 0) return; t.pos.x = at.x; t.pos.z = at.z; t.yaw = o.face ?? 0; };
  this.on = true;
  g.player.teleport(at.x - 12, -180, at.z + 12, CPI / 2); await G.secs(0.2);
  t.gcd = 0; t.cds && t.cds.clear(); g.arena.plantCd = 0; g.player.invuln = 0; g.arena.plantSeen = true; g.arena.poseOv = null;
  t.forceAttack(t.attacks.find((a) => a.id === 'fist'));
  await G.until(() => t.stT > 1.25 - (o.before ?? 0.45) - 0.2, 300);
  g.player.teleport(at.x + (o.x ?? -9), -180, at.z + (o.z ?? 6), CPI / 2);
  G.cam(o.yaw ?? -0.25, o.pitch ?? 0.1, o.zoom ?? 1); g.combat.target = t;
  g.input.stick = { active: true, ox: 86, oy: 400, x: 1, y: o.sy ?? 0 }; g.input.press('sprint');
  await G.frames(12); G.quiet();
}, each(M, { G, g }) { if (this.on) this.hold(); }, async act(M, { G, g }) {
  const t = this.t, c = g.combat, hud = g.hud.damage.bind(g.hud), hp = t.hp, p = g.player.pos, f = (v) => v.toFixed(1);
  g.hud.damage = (q, txt, ...a) => { M.log(String(txt)); return hud(q, txt, ...a); };
  t.stag = t.staggerCap * (o.stag ?? 0.85);
  await G.until(() => t.stT > 1.25 - (o.roll ?? 0.14) || t.state !== 'windup', 120); M.log('dodge'); await G.tap('dodge', 2); g.input.release('sprint');
  await G.until(() => g.arena.fistLeft > 0, 60); M.log('slam');
  const F = g.arena.fist.pos; M.note(`titan ${f(t.pos.x)},${f(t.pos.z)} hero ${f(p.x)},${f(p.z)} fist ${f(F.x)},${f(F.z)}`);
  g.input.stick = { active: false, ox: 86, oy: 400, x: 0, y: 0 }; c.target = g.arena.fist;
  await G.secs(o.wait ?? 0.1);
  for (let i = 0; i < 4; i++) { M.log('press'); await G.tap('attack', 3); await G.frames(9); }
  M.note(`hp ${hp | 0} -> ${t.hp | 0}`);
} });
const PLAY = [fist('fist', { x: -9.4, z: 4.2, yaw: -0.5, sy: -0.5, zoom: 0.9, pitch: 0.1 })];
