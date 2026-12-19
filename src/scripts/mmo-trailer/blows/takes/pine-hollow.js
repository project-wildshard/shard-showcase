// Pine Hollow, the first: the Hollow King comes out of the low sun with his crown
// down; she leaps at him, throws the Thunderbore down from over her head and fires
// it into his brow. His head goes back, he rears, and the light comes out of him.
// Shot low and straight into the sun. The room has one hour, a bright morning: here
// its sky and haze are brought down to the last light, so the wood stands dark
// against the glow, and lamps from the lens's side show the two faces.
T.shots.push(S({ name: 'mmo-blow', exposure: 0.8, react: { stagger: 0, k: 2, r: 0.8, at: 0.52, light: 90, blast: 60, tint: [1, 0.7, 0.25] }, dur: 3, async setup(M, A, T2, c) {
  A.progress('mq9_king', 14);
  const p = A.at('crown'), SUN = 0.69, F = [Math.cos(SUN), Math.sin(SUN)], x0 = p.x + F[0] * 2.4 - F[1] * 1.6, z0 = p.z + F[1] * 2.4 + F[0] * 1.6;
  const f = await fight(M, A, x0, z0, x0 + F[0] * 10, z0 + F[1] * 10, 'thunderbore', [['bs_king', 9, 0, { y: p.y }]], { y: p.y, at: 0.5 });
  c.f = f; const g = A.g, V3 = g.THREE.Vector3, e = f.es[0], P = g.player, B0 = P.body.position, [fx, fz] = fwd(f.yaw), [rx, rz] = rgt(f.yaw), bx = B0.x, by = B0.y, bz = B0.z;
  cue(A, e, []);
  // the hour
  g.gfx.scene.traverse((o) => { const m = o.material; if (m && m.uniforms && m.uniforms.uScatter && m.uniforms.uSun && !m.__late) { m.__late = true; m.fragmentShader = m.fragmentShader.replace('gl_FragColor = vec4( sky, 1.0 );', 'sky *= mix( vec3( 0.1, 0.14, 0.26 ), vec3( 1.5, 0.82, 0.4 ), pow( s, 7.0 ) ); gl_FragColor = vec4( sky, 1.0 );'); m.needsUpdate = true; } });
  const sunward = new V3(0.46, 0.56, -0.79).normalize(), draw = g.gfx.render.bind(g.gfx), fill = g.gfx.scene.children.find((o) => o.isDirectionalLight && o !== g.gfx.sun);
  g.gfx.render = (dt) => { const X = g.gfx; X.hemi.intensity *= 0.22; X.fog.color.setRGB(0.07, 0.09, 0.14); X.fog.near = 0.35; X.sun.intensity *= 0.3; if (fill) fill.intensity *= 0.15; X.fx.bloom = 1.3; X.fx.rays = 0.15;
    for (const u of g.avatar.hoodU) u.value.copy(sunward); // (her hood shuts out every light when the sun is behind her, the lamp too)
    return draw(dt); };
  // she is running when the film comes to her; then the leap, and the gun throws her back off her feet
  const way = B.path({ hops: [[-13, 5, 1.25], [10, 26, 0.85]], ahead: [[-44, -7.4], [-28, -4.6], [-13, -2.2], [0, 0], [6, 0.1], [12, 0.15], [26, 1.2]], base: (a, h) => [bx + fx * a, by + h, bz + fz * a] }), where = way.where;
  const hunter = g.avatar.update.bind(g.avatar);
  g.avatar.update = (dt, feet, camYaw, pose, aiming) => { const n = B.now(); return n < 0 ? hunter(dt, feet, camYaw, pose, aiming) : hunter(dt, feet, camYaw, { ...pose, speed: way.speed(n), vy: way.vy(n), grounded: way.ground(n), moveYaw: f.yaw, crouch: false }, aiming); };
  // where he is, and which way his head points: out of the depth of the picture, at her and a little past her to the lens
  const D = 4.4, turned = (n) => B.val([[6, 1.15], [38, 0.6]], n), from = (a) => [-fx * Math.cos(a) + rx * Math.sin(a), -fz * Math.cos(a) + rz * Math.sin(a)];
  const king = (n) => {
    const run = 0.26 * Math.max(0, HIT - n), b = n < HIT ? 0 : 1 - Math.exp((HIT - n) / 5), way = from(1.2), [dx, dz] = from(turned(n)), d = D + 0.5 * b, l = -1 - 1.3 * b;
    return [bx + fx * d + rx * l - way[0] * run, by, bz + fz * d + rz * l - way[1] * run, Math.atan2(dx, dz)];
  };
  B.every((n) => {
    const k = king(n); e.pos.x = k[0]; e.pos.z = k[2]; e.yaw = k[3];
    P.teleport(...where(n)); if (P.vel) P.vel.set(0, 0, 0); P.grounded = way.ground(n);
  });
  aimLine(A, f.yaw - 0.4, e, 0.5);
  // he runs at her with his crown down, and when it lands he is thrown up off his forefeet, his head back
  const cr = g.creatures, crUp = cr.update.bind(cr); let v0 = null;
  cr.update = (dt, ...a) => {
    const v = cr.views.get(e.id);
    if (v && v !== v0) {
      v0 = v; const pose = v.rig.pose.bind(v.rig);
      v.rig.pose = (q) => {
        const n = B.now(), o = { ...q, aggro: true, dying: 0, hit: 0 };
        if (n < HIT) Object.assign(o, { state: 'attack', atk: 'charge', t: 0.5, dur: 1, pace: 1.1, gait: n * 0.36 }); else Object.assign(o, { state: 'windup', atk: 'slam', dur: 1, t: 0.8 * (1 - Math.exp((HIT - n) / 2.6)), pace: 0 });
        pose(o);
        const k = n < HIT ? 0 : (1 - Math.exp((HIT - n) / 1.6)), by2 = Object.fromEntries(v.rig.mesh.skeleton.bones.map((b) => [b.name, b]));
        if (n < HIT) { by2.neck.rotation.x += 0.2; by2.head.rotation.x -= 0.1; }
        else { by2.neck.rotation.x += 0.28 * k; by2.head.rotation.x += 0.3 * k; by2.head.rotation.z += 0.3 * k * Math.exp((HIT - n) / 9); by2.jaw.rotation.x += 0.35 * k; by2.root.rotation.z += 0.2 * k; by2.root.rotation.x -= 0.16 * k; by2.root.position.y += 0.1 * k; }
      };
    }
    crUp(dt, ...a); if (!v) return;
    v.rig.u.uGlowAmt.value = 1.7 * B.val([[6, 0.3], [28, 0.5], [34, 0.9], [44, 0.5]], B.now());
    const k = king(B.now()), m = v.rig.mesh; m.position.set(k[0], k[1], k[2]); m.rotation.set(0, k[3], 0); m.updateMatrixWorld(true);
  };
  supple(A, e, 1, 0.5);
  // the gun is brought down from over her head and, after the shot, swung up again: both arms turned about the line of her shoulders
  const up = A.hangOn.bind(A), Q = g.THREE.Quaternion, b = g.avatar.person.bone, axis = new V3(rx, 0, rz), r = new Q(), pw = new Q();
  const turn = (o, ang2) => { o.parent.getWorldQuaternion(pw); r.setFromAxisAngle(axis, ang2); o.quaternion.premultiply(pw.clone().invert().multiply(r).multiply(pw)); o.updateMatrixWorld(true); };
  const blow = B.stroke('long', 9);
  A.hangOn = () => {
    up(); const n = B.now(), w = blow(n), hi = n < HIT ? B.ease((n - HIT + 19) / 10) * (1 - w.down) : w.back, k = n <= HIT ? 0 : Math.exp((HIT + 1 - n) / 4);
    turn(b.chest, 0.35 * hi + 0.22 * k); turn(b.upperR, 1.25 * hi + 0.25 * k); turn(b.upperL, 1.25 * hi + 0.25 * k); g.avatar.group.updateMatrixWorld(true);
  };
  const brow = () => { const v = cr.views.get(e.id), o = new V3(); if (v) v.rig.head.getWorldPosition(o); return o; };
  B.on(HIT, () => {
    const m = new V3(), at = brow(), dir = new V3(fx, 0.1, fz).normalize(); at.x -= fx * 0.5; at.z -= fz * 0.5;
    if (!g.avatar.muzzle(m)) m.set(B0.x + fx * 0.9, B0.y + 1.5, B0.z + fz * 0.9);
    g.fx.muzzle(m, dir, 2, [2.6, 1.5, 0.5], false, 0.4);
    for (let i = 1; i < 60; i++) g.fx.glow(m.clone().lerp(at, i / 60), 0.2, 0.06, 0.07 + i * 0.001, [5, 2.6, 0.6]);
    g.sim.damage(e, 300, { dir: { x: fx, y: 0, z: fz }, point: at, part: 'body' });
    g.fx.glow(at, 1.2, 3.4, 0.2, [6, 3.2, 0.9]); g.fx.burst(at, 320, 17, 0.7, 0.04, [12, 6, 1.2], 2, 8); g.fx.burst(at, 90, 10, 0.9, 0.035, [3, 6, 0.8], 2, 8); g.fx.light(at, 0xffb060, 200, 0.3, 18);
  });
  // the light comes out of the wound in shafts, longer and thinner as it goes
  const SHAFTS = [0.1, 0.75, 1.3, 2.0, 2.6, 3.3, 3.9, 4.7, 5.5];
  for (let i = 0; i < 24; i++) B.on(HIT + i, () => {
    const at = brow(), w = Math.exp(-i / 7); g.fx.glow(at, 1.3 * w, 0.9 * w, 0.05, [7, 4, 1.1]); g.fx.burst(at, 30, 10, 0.6, 0.035, [12, 6, 1.2], 2, 8);
    SHAFTS.forEach((a, j) => { const l = (1.5 + (j * 7 % 4) * 0.6) * (1 - Math.exp(-(i + 1) / 2.5)), q = a + i * 0.02, u = [fx * Math.cos(q) + rx * 0.3, Math.sin(q), fz * Math.cos(q) + rz * 0.3]; for (let m = 1; m < 70; m++) { const t = m / 70, z = 0.26 * w * (1 - t) + 0.045; g.fx.glow(new V3(at.x + u[0] * l * t, at.y + u[1] * l * t, at.z + u[2] * l * t), z, z, 0.04, [5 * w * (1 - t), 2.8 * w * (1 - t), 0.7 * w * (1 - t)]); } });
  });
  lampOn(A, () => [B0.x + rx * 1.9 + fx * 2, B0.y + 1.2, B0.z + rz * 1.9 + fz * 2], 0xffe2c0, 34, 8);
  lampOn(A, () => [B0.x - rx * 2.2 + fx * 0.6, B0.y + 2.6, B0.z - rz * 2.2 + fz * 0.6], 0xffa050, 110, 4.5);
  lampOn(A, () => { const q = brow(); return [q.x - rx * 3.5 + fx * 2, q.y + 1.5, q.z - rz * 3.5 + fz * 2]; }, 0xffa050, 80, 9);
  lampOn(A, () => { const q = brow(); return [q.x + rx * 3 - fx * 2.5, q.y + 0.5, q.z + rz * 3 - fz * 2.5]; }, 0xffe2c0, 26, 12);
  ZONE.takes.blow.lens = () => B.lens({ at: () => way.eye(B.now()), face: [fx, fz], turn: 0, fill: 0.36, x: 0.31, y: 0.7, fov: 62, pitch: 0.36, tall: 1.75 });
  await M.secs(0.3);
}, async action(M, A, T2, c) { await cadence(M, A, c.f.es, [HIT], 24, null); } }));
ZONE.takes.blow = { shot: 'mmo-blow' };
