// Pine Hollow, the first: the Hollow King rears over the hunter, and the arrow she
// has drawn goes into his amber heart and throws him back. She draws again.
T.shots.push(S({ name: 'mmo-blow', exposure: 1.25, react: { stagger: 1.3, from: 20, k: 3, r: 0.75, at: 0.55, light: 60 }, dur: 3, async setup(M, A, T2, c) {
  A.progress('mq9_king', 14);
  const p = A.at('crown'), D = 7.2, f = await fight(M, A, p.x - 4, p.z - 2, p.x + 6, p.z - 2, 'starstring', [['bs_king', D, 0, { y: p.y }]], { y: p.y, at: 0.5 });
  c.f = f; const e = f.es[0], B0 = A.g.player.body.position, [fx, fz] = fwd(f.yaw), [rx, rz] = rgt(f.yaw), bx = B0.x, bz = B0.z;
  cue(A, e, [[2, 'king_stomp', 1.3]]); supple(A, e, 1, 0.3);
  // he does not walk: the blow alone moves him
  B.every((n) => { const k = n < HIT + 1 ? 0 : 1 - Math.exp((HIT + 1 - n) / 5), a = D + 1.7 * k; e.pos.x = bx + fx * a; e.pos.z = bz + fz * a; });
  aimLine(A, f.yaw, e, 0.62);
  lampOn(A, () => [B0.x + rx * 1.8 + fx * 1.6, B0.y + 2.2, B0.z + rz * 1.8 + fz * 1.6], 0xfff0d8, 16, 6);
  lampOn(A, () => [e.pos.x + rx * 4 - fx * 4, e.pos.y + 3.5, e.pos.z + rz * 4 - fz * 4], 0xfff0d8, 70, 16);
  ZONE.takes.blow.lens = () => B.lens({ at: () => [bx, B0.y, bz], face: [fx, fz], turn: -0.22, fill: 0.36, x: 0.31, y: 0.64, fov: 60, pitch: 0.17, tall: 1.75 });
  await M.secs(0.3);
}, async action(M, A, T2, c) { await cadence(M, A, c.f.es, [HIT, HIT + 60], 22, null); } }));
ZONE.takes.blow = { shot: 'mmo-blow' };
