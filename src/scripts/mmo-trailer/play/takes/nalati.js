// Nalati: the joust. At full gallop down the Wolf Road, Barymta raiders turn to meet
// the rider head on; the lance goes down, and they are lifted clean out of their saddles.
const joust = (id, o = {}) => ({ id, hour: o.hour ?? 17, shake: true, async setup(M, A) {
  const g = A.g, L = g.logic, [x, z, yaw] = o.at ?? [-20, -2, -Math.PI / 2], fx = Math.sin(yaw), fz = Math.cos(yaw), p = g.player;
  A.progress('mq_stones'); while (L.level < 9 && L.xpToNext > 0) L.addXp(L.xpToNext);
  L.add('spear_courier'); L.equip('spear_courier');
  for (const m of g.skyViews.bird.meshes) m.visible = false; // the eagle flies just where the lens looks past the rider
  A.god(true); A.clear(); A.ride(x, z, yaw); await M.frames(5);
  M.cam({ yaw: yaw + Math.PI, pitch: o.pitch ?? -0.06, zoom: o.zoom ?? 1 });
  A.stick({ moveY: 1, hold: ['sprint'] }); await M.secs(1.2);
  // the raiders see him from 33 m, and shout first: they are kept ahead of him until that is over and they have turned
  this.foes = (o.foes ?? [[24, -4]]).map(([d, s]) => { const e = A.spawn('raider_rider', p.pos.x + fx * 30, p.pos.z + fz * 30 + s); e.__at = [d, s]; return e; });
  this.keep = () => { for (const e of this.foes) { const [d, s] = e.__at; e.x = p.pos.x + fx * d - fz * s; e.z = p.pos.z + fz * d + fx * -s; e.yaw = e.mem.hd = yaw + Math.PI; e.mem.spd = 7.5; if (e.pose === 'windup' || e.pose === 'charge') { e.pose = 'run'; e.poseT = 0; e.attack = ''; } } };
  this.on = true;
  await M.until(() => this.foes.every((e) => e.pose !== 'walk' && e.pose !== 'idle'), 90); await M.until(() => this.foes.every((e) => e.pose !== 'howl'), 180);
  if (o.from) { for (const e of this.foes) e.__at[0] = o.from; await M.frames(4); }
  A.hideClutter(); M.note(this.foes.map((e) => e.pose + ' ' + JSON.stringify(Object.fromEntries(Object.entries(e.mem).filter(([k]) => /spd|sub|meet|nextAtk/.test(k))))).join(' | '));
}, each() { if (this.on) this.keep(); }, async act(M, A) {
  const g = A.g, p = g.player, f = (v) => v.toFixed(1); this.on = false;
  const gap = (e) => Math.hypot(e.x - p.pos.x, e.z - p.pos.z);
  this.foes.forEach((e, i) => { let was = '', hp = e.hp; (async () => { for (let k = 0; k < 130; k++) { if (e.pose !== was) { was = e.pose; M.note(`${i} f${((__media.frame - M.f0) / 2 - 0).toFixed(0)} ${was} gap ${f(gap(e))} spd ${f(e.mem.spd)}`); } if (e.hp < hp) { hp = e.hp; M.log('hit' + i); M.note(`hit${i} gap ${f(gap(e))} hp ${hp | 0}/${e.maxHp | 0}`); } await M.frames(1); } })(); });
  for (const e of this.foes) {
    await M.until(() => gap(e) < (o.press ?? 22), 120); M.log('press');
    // the lance is down from the press on. The game strikes as soon as a foe is in its reach, metres before the point is at him: the blow is held back for the point
    let done = false; (async () => { while (!done && gap(e) > (o.meet ?? 5)) { if (p.swingInfo) p.struck = true; await M.frames(1); } p.struck = false; done = true; })();
    await A.tap('attack', M, 3); await M.until(() => done, 120); await M.frames(o.rest ?? 6);
  }
} });
const PLAY = [joust('joust', { zoom: 0.85, from: 31, press: 25 })];
