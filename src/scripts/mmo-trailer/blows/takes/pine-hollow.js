// Pine Hollow: the Hollow King charges the hunter down. From low behind her
// shoulder he comes straight at us until his crown fills the frame; close on her
// eye and the trigger; then from the side the shot turns his head, his forelegs go,
// and the whole of him ploughs past her through the dust.
// The room has one hour, a bright morning: here its sky, sun and haze are turned to a
// warm dusk. His antlers are drawn as lit wood, dark at the burr and burning at
// the points, and his muzzle is made a stag's, shorter and deeper than the game's.
T.shots.push(S({ name: 'mmo-blow', exposure: 0.8, react: { stagger: 0, k: 2, r: 0.8, at: 0.52, light: 90, blast: 60, tint: [1, 0.7, 0.25] }, dur: 3, async setup(M, A, T2, c) {
  A.progress('mq9_king', 14);
  const p = A.at('crown'), SUN = 0.69, F = [Math.cos(SUN), Math.sin(SUN)], x0 = p.x - F[0] * 3.4, z0 = p.z - F[1] * 3.4;
  const f = await fight(M, A, x0, z0, x0 + F[0] * 10, z0 + F[1] * 10, 'thunderbore', [['bs_king', 9, 0, { y: p.y }]], { y: p.y, at: 0.5 });
  c.f = f; const g = A.g, V3 = g.THREE.Vector3, e = f.es[0], P = g.player, B0 = P.body.position, [fx, fz] = fwd(f.yaw), [rx, rz] = rgt(f.yaw), bx = B0.x, by = B0.y, bz = B0.z;
  /** a place by the fight: metres ahead of her, to her right, up */
  const at = (a, r, h) => [bx + fx * a + rx * r, by + h, bz + fz * a + rz * r];
  cue(A, e, []);
  // the hour
  g.gfx.scene.traverse((o) => { const m = o.material; if (m && m.uniforms && m.uniforms.uScatter && m.uniforms.uSun && !m.__late) { m.__late = true; m.fragmentShader = m.fragmentShader.replace('gl_FragColor = vec4( sky, 1.0 );', 'sky *= mix( vec3( 1.5, 0.95, 0.62 ), vec3( 2.2, 1.15, 0.5 ), pow( s, 3.0 ) ); gl_FragColor = vec4( sky, 1.0 );'); m.needsUpdate = true; } });
  const sunward = new V3(0.46, 0.56, -0.79).normalize(), draw = g.gfx.render.bind(g.gfx), fill = g.gfx.scene.children.find((o) => o.isDirectionalLight && o !== g.gfx.sun);
  g.gfx.render = (dt) => { const X = g.gfx; X.hemi.intensity *= 0.62; X.fog.color.setRGB(0.62, 0.44, 0.34); X.fog.near = 0.35; X.sun.intensity *= 1.05; X.sun.color.setRGB(1, 0.72, 0.46); if (fill) fill.intensity *= 0.4; X.fx.bloom = 1.2; X.fx.rays = 0.35;
    for (const u of g.avatar.hoodU) u.value.copy(sunward); // (her hood shuts out every light when the sun is behind her, the lamp too)
    return draw(dt); };
  // she stands her ground, and gives one step as he goes by
  const step = () => 0, hunter = g.avatar.update.bind(g.avatar);
  g.avatar.update = (dt, feet, camYaw, pose, aiming) => { const n = B.now(); return n < 0 ? hunter(dt, feet, camYaw, pose, aiming) : hunter(dt, feet, camYaw, { ...pose, speed: 0, vy: 0, grounded: true, moveYaw: f.yaw, crouch: false }, aiming); };
  // him: at her at 8 m/s, and past her on his knees
  const king = (n) => {
    const s = n - HIT, f = n - B.IN, v = 0.3, d = s < 0 ? (f < 27 ? 3.3 + 0.36 * (27 - f) : 4.4 - v * s) : 4.4 - v * 17 * (1 - Math.exp(-s / 17)), k = B.ease(s / 8);
    return [...at(d, -0.3 - 2.3 * k, 0), Math.atan2(-fx, -fz) - 0.3 * k]; // (in the first set-up he is nearer than he could be: it is cut before he is on her)
  };
  B.every((n) => {
    const k = king(n); e.pos.x = k[0]; e.pos.z = k[2]; e.yaw = k[3];
    P.teleport(...at(step(n), 0, 0)); if (P.vel) P.vel.set(0, 0, 0); P.grounded = true;
  });
  const mark = Object.create(e, { pos: { value: { get x() { return king(Math.min(B.now(), HIT))[0]; }, get y() { return e.pos.y; }, get z() { return king(Math.min(B.now(), HIT))[2]; } } } });
  aimLine(A, f.yaw, mark, 0.55); // (her gun stays where it was when it went off)
  const cr = g.creatures, crUp = cr.update.bind(cr); let v0 = null;
  const remake = (v) => {
    const m = v.rig.mesh, G = m.geometry, pos = G.getAttribute('position'), rest = G.getAttribute('aRest'), sm = (x, a, b) => B.ease((x - a) / (b - a));
    for (let i = 0; i < pos.count; i++) { // the muzzle: a fifth shorter, deeper and broader; the rest shape is kept for the grain
      const x = rest.getX(i), y = rest.getY(i), z = rest.getZ(i); if (z < 0.9 || y < 1.42 || y > 1.7 || Math.abs(x) > 0.1) continue;
      const k = sm(z, 0.95, 1.08), mid = 1.6 - (z - 0.93) * 0.3;
      pos.setXYZ(i, x * (1 + 0.5 * k), mid + (y - mid) * (1 + 0.42 * k), z - 0.07 * sm(z, 0.95, 1.2));
    }
    pos.needsUpdate = true; G.computeVertexNormals();
    const mat = m.material, was = mat.onBeforeCompile, key = mat.customProgramCacheKey;
    mat.onBeforeCompile = (sh, r) => { was.call(mat, sh, r);
      const a = 'float gl = veins * pulse * 2.6 * uGlowAmt + max( vGlow, 0.0 ) * 3.0 * uGlowAmt;'; if (!sh.fragmentShader.includes(a)) T.note('no antler line');
      sh.fragmentShader = sh.fragmentShader.replace(a, `float antler = step( 0.3, vGlow ) * step( 1.66, vRest.y ), up = smoothstep( 1.75, 3.5, vRest.y + 0.35 * abs( vRest.z - 0.9 ) );
        float grain = phN( vec3( vRest.x * 38.0, vRest.y * 9.0, vRest.z * 38.0 ) ), crack = 1.0 - smoothstep( 0.0, 0.09, abs( grain - 0.5 ) );
        if ( antler > 0.5 ) outgoingLight = outgoingLight * 0.0 + reflectedLight.directDiffuse * vec3( 2.6, 2.1, 1.5 ) + reflectedLight.indirectDiffuse * 2.0;
        float gl = mix( veins * pulse * 2.6 * uGlowAmt + max( vGlow, 0.0 ) * 3.0 * uGlowAmt, ( 0.05 + 0.5 * up * up + crack * ( 0.5 + 1.2 * up ) ) * uGlowAmt, antler );`); };
    mat.customProgramCacheKey = () => (key ? key.call(mat) : '') + 'lit-wood'; mat.needsUpdate = true;
  };
  cr.update = (dt, ...a) => {
    const v = cr.views.get(e.id);
    if (v && v !== v0) {
      v0 = v; remake(v); const pose = v.rig.pose.bind(v.rig);
      v.rig.pose = (q) => {
        const n = B.now(), s = n - HIT, o = { ...q, aggro: true, dying: 0, hit: 0, state: 'attack', atk: 'charge', t: 0.5, dur: 1, pace: s < 0 ? 1.15 : 0.9 * Math.exp(-s / 4), gait: s < 0 ? s * 0.4 : 1.4 * (1 - Math.exp(-s / 5)) };
        pose(o);
        const b = Object.fromEntries(v.rig.mesh.skeleton.bones.map((x) => [x.name, x]));
        b.neck.rotation.x += s >= 0 ? 0.12 : n - B.IN < 27 ? 0.12 + 0.5 * B.ease((n - B.IN - 4) / 18) : 0.5; // he comes with his crown down
        if (s < 0) return;
        // struck: the head is turned right round first, then the knees go, then the body rolls over after them
        const h = 1 - Math.exp(-s / 1.5), d = B.ease((s - 1) / 8), roll = B.ease((s - 3) / 12);
        b.neck.rotation.y += 0.75 * h; b.head.rotation.y += 0.6 * h * Math.exp(-s / 16); b.neck.rotation.x += -0.5 * h * Math.exp(-s / 7) + 0.3 * d; b.head.rotation.z += 0.5 * h; b.jaw.rotation.x += 0.5 * h;
        b.root.position.y -= 0.62 * d * 1.07; b.root.rotation.x += 0.34 * d - 0.2 * roll; b.root.rotation.z += 1.05 * roll;
      };
    }
    crUp(dt, ...a); if (!v) return;
    v.rig.u.uGlowAmt.value = B.val([[0, 0.8], [HIT - 8, 1.3], [HIT, 2.4], [HIT + 16, 0.5]], B.now()); v.rig.u.uGlow.value.setRGB(1, 0.5, 0.1);
    const k = king(B.now()), m = v.rig.mesh; m.position.set(k[0], k[1], k[2]); m.rotation.set(0, k[3], 0); m.updateMatrixWorld(true);
  };
  const head = () => { const v = cr.views.get(e.id), o = new V3(); if (v) v.rig.head.getWorldPosition(o); return o; };
  // the gun throws her shoulders back
  const up = A.hangOn.bind(A), Q = g.THREE.Quaternion, b = g.avatar.person.bone, axis = new V3(rx, 0, rz), r = new Q(), pw = new Q();
  const turn = (o, k) => { o.parent.getWorldQuaternion(pw); r.setFromAxisAngle(axis, k); o.quaternion.premultiply(pw.clone().invert().multiply(r).multiply(pw)); o.updateMatrixWorld(true); };
  A.hangOn = () => { up(); const n = B.now(), k = n < HIT ? 0 : Math.exp((HIT - n) / 5) * Math.min(1, (n - HIT + 1) / 2); turn(b.chest, 0.3 * k); turn(b.upperR, 0.35 * k); turn(b.upperL, 0.35 * k); g.avatar.group.updateMatrixWorld(true); };
  B.on(HIT, () => {
    const m = new V3(), to = head(), dir = new V3(fx, 0.05, fz).normalize(); to.x -= fx * 0.4; to.z -= fz * 0.4;
    if (!g.avatar.muzzle(m)) m.set(...at(0.9, 0, 1.5));
    g.fx.muzzle(m, dir, 2, [2.6, 1.5, 0.5], false, 0.4);
    for (let i = 1; i < 60; i++) g.fx.glow(m.clone().lerp(to, i / 60), 0.2, 0.06, 0.07 + i * 0.001, [5, 2.6, 0.6]);
    g.sim.damage(e, 300, { dir: { x: fx, y: 0, z: fz }, point: to, part: 'body' });
    g.fx.glow(to, 1, 2.4, 0.16, [6, 3.2, 0.9]); g.fx.burst(to, 260, 15, 0.7, 0.04, [12, 6, 1.2], 2, 8); g.fx.burst(to, 90, 10, 0.9, 0.05, [0.5, 0.36, 0.2], 2, 9); g.fx.light(to, 0xffb060, 200, 0.3, 18);
  });
  // he ploughs up the floor as he goes down
  for (let i = 4; i < 20; i++) B.on(HIT + i, () => { const k = king(HIT + i), w = Math.exp(-(i - 4) / 9); for (let j = 0; j < 3; j++) g.fx.dust(new V3(k[0] + fx * (j - 1.4) * 0.7, by + 0.1, k[2] + fz * (j - 1.4) * 0.7), 2.2 * w, [0.95, 0.66, 0.4]); if (i < 12) g.fx.burst(new V3(k[0] - fx, by + 0.15, k[2] - fz), 16, 6, 0.7, 0.05, [1.1, 0.7, 0.34], 2.5, 10); });
  lampOn(A, () => at(-1.1, 1.0, 1.8), 0xffc890, 22, 3); // and on her back, for the lens behind her
  lampOn(A, () => at(1.1, -1.6, 2.1), 0xffb070, 60, 4); // the low sun's edge on her
  lampOn(A, () => at(1.6, 1.9, 1.3), 0xffe2c0, 30, 7);
  lampOn(A, () => at(0.5, -2.2, 2.6), 0xffa050, 110, 4.5);
  lampOn(A, () => { const q = head(); return [q.x - rx * 3 - fx * 2, q.y + 1.6, q.z - rz * 3 - fz * 2]; }, 0xffa050, 110, 10);
  lampOn(A, () => { const q = head(); return [q.x + rx * 2.6 - fx * 2.6, q.y + 0.2, q.z + rz * 2.6 - fz * 2.6]; }, 0xffe2c0, 40, 12);
  ZONE.takes.blow.lens = () => B.film([
    { to: 27, p: (q) => at(-1.35 + q * 0.006, 0.85, 0.95), at: (q) => at(3.5, 0.15, 1.8 + 0.022 * q), fov: 58, roll: -3, quake: (q) => B.ease(q / 27) },
    { to: 45, p: (q) => at(1.34 - 0.022 * (q - 27), 0.82 - 0.012 * (q - 27), 1.5), at: () => at(0.2, 0.02, 1.57), fov: 30, quake: (q) => B.ease((q - 20) / 25) },
    { to: 99, p: (q) => at(1.9 - 0.02 * (q - 45), 4.2, 0.45), at: (q) => at(1.75 - 0.03 * (q - 45), 0, 1.5), fov: 60, roll: 2, shake: 1.4 },
  ]);
  await M.secs(0.3);
}, async action(M, A, T2, c) { await cadence(M, A, c.f.es, [HIT], 24, null); } }));
ZONE.takes.blow = { shot: 'mmo-blow' };
