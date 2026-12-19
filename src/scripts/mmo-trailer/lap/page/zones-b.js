// The stagings of the lap's second half: Sky Reach, Driftwood, Nalati and
// Mossgate. Added to the recorder's table by take.mjs (a take's `defs`), so
// nothing may run on load but this table. The frame numbers are the take's own.
(() => {
  const Z = window.MMO_ZONES, A = () => window.MEDIA_ADAPTER, H = () => window.__media;
  const unit = ([x, z]) => { const l = Math.hypot(x, z); return [x / l, z / l]; };
  /** every frame, after whatever the take already does before one */
  const every = (T, fn) => { const prev = T.pre; T.pre = () => { if (prev) prev(); fn(); }; };
  /** the take's own frame; negative while it is being set up */
  const now = () => { const q = window.TRAILER.rec; return q ? (H().frame - q.f0) / q.every : -1; };
  const at = async (M, f) => { while (now() < f) await M.frames(1); };
  /** a thing the game moves, held where the film wants it: worked out as its place is read for drawing */
  const pin = (node, fn) => { const up = Object.getPrototypeOf(node).updateMatrix; node.matrixAutoUpdate = true; node.updateMatrix = function () { fn(this); up.call(this); }; };

  /**
   * The column of light over the village, at its true place in a room: [x, y, z] its foot. Drawn in the room's own
   * scene, so hills and islands stand in front of it. air: how much of it the room's haze leaves.
   */
  const column = (scene, foot, { air = 0.6, wide = 12, tall = 1500, tint = [0.62, 0.86, 1], gain = 1 } = {}) => {
    let Mesh, Geo, Att, Mat;
    scene.traverse((o) => { if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (o.type === 'Mesh' && o.geometry.type === 'BufferGeometry') { Mesh = Mesh || o.constructor; Geo = Geo || o.geometry.constructor; Att = Att || (o.geometry.attributes.position.isInterleavedBufferAttribute ? null : Object.getPrototypeOf(o.geometry.attributes.position.constructor).name === 'Object' ? o.geometry.attributes.position.constructor : o.geometry.attributes.position.constructor); } if (m.type === 'ShaderMaterial') Mat = Mat || m.constructor; });
    if (!Mesh || !Geo || !Att || !Mat) throw new Error('no parts for the column: ' + [!!Mesh, !!Geo, !!Att, !!Mat]);
    const g = new Geo(); g.setAttribute('position', new Att(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0]), 3));
    const m = new Mat({
      transparent: true, depthWrite: false, depthTest: true, side: 2, fog: false, toneMapped: false,
      uniforms: { uFoot: { value: g.attributes.position.constructor && foot }, uSize: { value: [wide * 4, tall] }, uTint: { value: tint }, uAir: { value: air }, uGain: { value: gain } },
      vertexShader: 'uniform vec3 uFoot; uniform vec2 uSize; varying vec2 vP; void main(){ vP=position.xy; vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vec3 w=uFoot+r*position.x*uSize.x+vec3(0.,position.y*uSize.y-80.,0.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }',
      fragmentShader: 'uniform vec3 uTint; uniform float uAir,uGain; varying vec2 vP; void main(){ float x=vP.x*4.; float core=exp(-pow(abs(x)/.55,4.)), halo=exp(-x*x/1.6); float a=(core*.85+halo*.28)*uAir*smoothstep(1.,.55,vP.y); gl_FragColor=vec4(mix(uTint,vec3(1.),core*.6)*uGain,a); }',
    });
    const q = new Mesh(g, m); q.frustumCulled = false; q.renderOrder = 1000; q.name = 'the light over the village'; scene.add(q); return q;
  };

  /** Under the sea a lens this low sees past the end of the sea floor, to a pale sky: open water instead, far off and only there. */
  const openWater = (scene, sea, under, tint) => {
    const q = column(scene, [0, 0, 0], {}); q.name = 'open water'; q.renderOrder = -6; q.material.uniforms.uTint.value = tint; q.material.uniforms.uSize.value = [4000, sea];
    q.material.vertexShader = 'uniform vec2 uSize; void main(){ vec4 c=inverse(projectionMatrix)*vec4(position.x,position.y*2.-1.,.5,1.); vec3 d=transpose(mat3(viewMatrix))*(c.xyz/c.w); vec3 w=cameraPosition+normalize(d)*700.; w.y=mix(-500.,uSize.y,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z=gl_Position.w*.99999; }';
    q.material.fragmentShader = 'uniform vec3 uTint; void main(){ gl_FragColor=vec4(uTint,1.); }';
    const was = q.onBeforeRender; Object.defineProperty(q, 'visible', { configurable: true, get: under, set() {} }); return was;
  };

  // -------------------------------------------------------------- Sky Reach
  // She comes out of the saddle in a leap, falls past Old Mossback, tips into the dive, and the board takes the fall.
  Z['sky-reach'].takes.leap = {
    way: [0.92, 0.39], n: 130, warm: 0.1, soft: 1, tall: 1.9,
    async setup(M, a, T, c) {
      const g = a.g, p = g.player, w = unit([0.92, 0.39]), yaw = Math.atan2(...w), x0 = -30, z0 = 182, y0 = 359;
      a.progress('mq05', 0); if (g.fx) g.fx.levelPhrase = undefined; a.clear(); g.lanterns.preview(false, true); // (no eclipse: the festival of lanterns comes round by the clock)
      a._look = { blur: 0, hurt: 0, wind: 0.4, trail: 'solid', near: false, part: false, storm: false, beams: false, loot: false, retag: true };
      a.place(x0, z0, yaw, y0); a.stick({ x: 0, y: 1 });
      const LEAP = 1, v = 12.4; // so early that between the walls the gallop is already tipping over into the dive
      every(T, () => {
        g.rig.yaw = yaw; g.rig.fovKick = 0; const f = now();
        if (f < LEAP) { const s = v * (f < 0 ? 0 : f) / 30; p.pos.set(x0 + w[0] * s, y0, z0 + w[1] * s); p.vel.set(w[0] * v, 0, w[1] * v); p.yaw = yaw; p.airTime = 0; c.up = false; } else if (!c.up) { c.up = true; p.vel.y = 6; }
      });
      // the great whale with an island on his back swims along with her, a stone's throw off
      const node = g.sites.get('mossback').anchor, left = [w[1], -w[0]], look = [left[0] * 0.77 - w[0] * 0.64, left[1] * 0.77 - w[1] * 0.64];
      pin(node, (n) => { const s = Math.max(0, now()) * 5 / 30; n.position.set(x0 + w[0] * (25 + s) + look[0] * 165, 307, z0 + w[1] * (25 + s) + look[1] * 165); n.rotation.set(0, yaw, 0); });
      column(Z['sky-reach'].scene(), [0, 250, -562.5]);
      await M.secs(0.3);
    },
    async action(M, a) { await at(M, 60); await a.tap('board', M, 3); },
  };

  // -------------------------------------------------------------- Driftwood
  // Skimmer comes out of the wall in the air, goes down through the skin of the sea, along the reef, and breaches again.
  Z.driftwood.takes.reef = {
    way: [0.0, -1], n: 120, warm: 0.1, soft: 1, tall: 3.4, hour: 10,
    swaps: () => [[/uUnder \* 0\.0035/g, 'uUnder * 0.0']],
    async setup(M, a, T, c) {
      const g = a.g, w = unit([0.0, -1]), yaw = Math.atan2(...w), x0 = 121, z0 = 134, v = 15, FALL = 17, P = g.player;
      a.story('mq07_below'); a.clear(); a.clean(true); a.sheathe(); a.tide(0.14);
      a.place(x0, z0, yaw, -6); await M.frames(10); g.traversal.callManta(); await M.frames(20);
      const tr = g.traversal, m = tr.mantaMount, st = tr.manta, aim = [[0, 0], [30, -0.62], [44, -0.5], [58, -0.1], [68, 0.2], [80, 0.8], [130, 0.8]];
      a.stick({ x: 0, y: 1 });
      every(T, () => {
        const f = now(), cam = g.cam;
        cam.autoFollow = false; cam.yaw = yaw; cam.pitch = window.LAP_PATH.line(aim, Math.max(0, f));
        if (f < FALL) { const s = v * (f < 0 ? 0 : f) / 30; m.pos.set(x0 + w[0] * s, g.world.sea.surfaceAt(x0 + w[0] * s, z0 + w[1] * s) + 2.4, z0 + w[1] * s); m.yaw = yaw; st.airborne = true; st.speed = v; tr.mantaVel.set(w[0] * v, 2.5, w[1] * v); }
      });
      const c0 = Z.driftwood.camera(), under = () => c0.position.y < g.world.sea.surfaceAt(c0.position.x, c0.position.z) - 0.05;
      openWater(Z.driftwood.scene(), 0.2, under, [0.0, 0.50, 0.62]);
      // one of the great whales of the Dry Deep has come up to the reef's edge: a slow shape in the open water behind him
      const W = g.seaLife.whales[0].mesh; Object.defineProperty(W, 'visible', { configurable: true, get: under, set() {} });
      pin(W, (n) => { const t = Math.max(0, now()) / 30; n.position.set(94, -10.5 + 0.6 * Math.sin(t * 1.3), 151 - 7 * t); n.rotation.set(0.05 * Math.sin(t * 1.1), Math.PI, 0.05, 'YXZ'); });
      await M.secs(0.3);
    },
  };

  // ----------------------------------------------------------------- Nalati
  // The horse comes down out of a leap into the wild herd at full gallop, the snow peaks of the Tian Shan behind.
  Z.nalati.takes.wild = {
    way: [0.87, -0.5], n: 120, warm: 0.1, soft: 0.2, tall: 2.6, hour: 16,
    async setup(M, a, T, c) {
      const g = a.g, w = unit([0.87, -0.5]), yaw = Math.atan2(...w), x0 = 166, z0 = -158, r = [-w[1], w[0]];
      a.progress('mq_stones'); a.clear(); a.clean(true); a.ride(x0, z0, yaw);
      const rig = g.rig, cy = yaw + Math.PI, s = g.steed, h = g.riding.herd, G = 12.5;
      for (const m of g.skyViews.bird.meshes) m.visible = false;
      a.stick({ moveY: 1, hold: ['sprint'] });
      every(T, () => { rig.yaw = cy; rig.view = cy; rig.moveYaw = cy; const f = now(); if (f < 0) { s.x = x0; s.z = z0; s.yaw = yaw; s.speed = G; g.player.pos.x = x0; g.player.pos.z = z0; } });
      // the herd at the gallop round him, all on his far side: nobody between him and the lens. Each keeps its place in the
      // run, with a little give and take (left to itself the herd parts from the rider by twelve metres and more)
      const run = [];
      for (let i = 0; i < h.n; i++) {
        if (!h.active[i] || h.role[i] === 3) continue;
        const k = run.length, row = k % 11, col = Math.floor(k / 11), jig = Math.sin(i * 12.9898) * 43758.5453, u = jig - Math.floor(jig), q = (u * 7.31) % 1;
        run.push({ i, side: 3.4 + row * 2.6 + q * 1.4, al: -27 + col * 4.4 + u * 2.6 - row * 0.4, v: 14.8 + (q - 0.5) * 1.5, p: u * 6.28 });
      }
      // their strides start from the same place in every pass, or the clean picture shows other legs than the played one
      every(T, () => {
        const f = now(), t = Math.max(0, f) / 30, st = g.rideViews && g.rideViews.strides; h.driveTo(x0 + w[0] * 400, z0 + w[1] * 400, 5); h.fleeX = w[0]; h.fleeZ = w[1]; h.stampeding = true;
        for (const { i, side, al, v, p } of run) { const s1 = side + 0.35 * Math.sin(t * 1.7 + p), a1 = al + v * t; h.x[i] = x0 + w[0] * a1 - r[0] * s1; h.z[i] = z0 + w[1] * a1 - r[1] * s1; h.yaw[i] = yaw + 0.04 * Math.cos(t * 1.7 + p); h.speed[i] = v; h.state[i] = 3; h.fear[i] = 1; h.vx[i] = w[0] * v; h.vz[i] = w[1] * v; if (st && st[i] && f < 0) st[i].setPhase(p / 6.28); }
      });
      await M.secs(0.5);
    },
    async action(M, a) { await at(M, 13); a.g.steed.jump(); },
  };

  // --------------------------------------------------------------- Mossgate
  // The boar at full charge through the flowers, up on to a rise, and there they stop: the lap is closed, and the light
  // over the village stands beyond the hills. The take runs on through `breath`.
  Z.mossgate.takes.charge = {
    // the sky can be turned about the light over the village (uWrong, in radians near it): the clouds are the game's own
    swaps: () => [[/uniform float uStars; uniform float uVeil; uniform float uCave;/, 'uniform float uStars; uniform float uVeil; uniform float uCave; uniform float uWrong;'],
      [/vec3 d = normalize\(vDir\);(\s*)float h = d\.y;/, 'vec3 d = normalize(vDir); if (uWrong > 0.0) { vec3 P = normalize(vec3(-0.77, 0.27, 0.60)); float a = uWrong * exp(-acos(clamp(dot(d, P), -1.0, 1.0)) * 2.2) * smoothstep(0.0, 0.14, d.y), c = cos(a), s = sin(a); d = d * c + cross(P, d) * s + P * dot(P, d) * (1.0 - c); d.y = max(d.y, min(0.03, normalize(vDir).y)); }$1float h = d.y;']],
    way: [-0.139, -0.99], n: 190, warm: 0.1, soft: 0.2, tall: 2, hour: 9.6,
    async setup(M, a, T, c) {
      const g = a.g, p = g.player, tr = g.travel, w = unit([-0.139, -0.99]), yaw = Math.atan2(...w), x0 = 169, z0 = 43, V = 13, STOP = 96;
      a.story({ chapter: 'end', fires: 'all', flags: ['boar_tamed'] }); a.clear(); a.clean(true); a.place(x0, z0, yaw); tr.mount(false);
      // the trailer's own long gallop for the boar (media/trailer/shots.js): a stride of 4.6 m, off the ground between
      const b = tr.boar, upd = Object.getPrototypeOf(b).update, root = p.rig.root;
      b.update = function (dt) {
        const q = this.anim, keep = q.air, vy = q.vy, run = Math.max(0, Math.min(1, (q.speed - 5) / 4)), x = q.phase - 2.25, up = Math.max(0, Math.cos(x)) * run;
        q.phase -= q.speed * dt * (2.3 - 1.37); if (keep < 0.3) q.vy = -7 * Math.sin(x); q.air = Math.max(keep, 0.95 * up);
        upd.call(this, dt); q.air = keep; q.vy = vy; if (keep < 0.3) { this.group.position.y += 0.32 * up; if (tr.riding) root.position.y += 0.32 * up; }
      };
      // the hill that walks the downs is far off on the other side today: his legs would stand between us and the light
      const hap = g.systems.find((q) => q && q.hillAtU); if (hap) { hap.hillAtU = (u, out) => out.set(-170, 0, 190 + (u % 1)); for (const l of hap.legs) { hap.hillPos.set(-170, 0, 190); hap.restSpot(l, 0, l.foot); l.foot.y = hap.groundY(l.foot.x, l.foot.z); l.t = -1; } }
      every(T, () => { if (g.life && g.life.bodies) for (const q of g.life.bodies.values()) q.rig.root.visible = false; });
      const go = { x: 0, y: 1 }, slow = { x: 0, y: 0.5 }; let was = null;
      every(T, () => {
        g.cam.yaw = yaw; const f = now();
        if (f < 0) { p.pos.x = x0; p.pos.z = z0; p.yaw = yaw; tr.rideV = V; p.vel.x = w[0] * V; p.vel.z = w[1] * V; }
        else tr.rideV = Math.min(tr.rideV, window.LAP_PATH.line([[0, V], [STOP - 6, V], [STOP + 24, 0]], f));
        const want = f < STOP + 12 ? go : f < STOP + 22 ? slow : null; if (want !== was) { was = want; a.stick(want ?? { x: 0, y: 0 }); a.hold('sprint', want === go); }
      });
      column(Z.mossgate.scene(), [-562.5, 250, 562.5], { air: 0.95, wide: 13, tint: [0.45, 0.8, 1] });
      // `breath`: the music has stopped, and the light goes wrong. The clouds start to turn about the light, and it greys over
      const W = [[108, 0], [122, 0.06], [144, 0.7], [166, 2.1], [188, 4.2]], GREY = [[112, 0], [140, 0.25], [176, 0.46], [188, 0.48]], line = window.LAP_PATH.line; let sky = null; g.engine.scene.traverse((q) => { if (q.name === 'sky') sky = q; });
      const wrong = { value: 0 }; sky.material.uniforms.uWrong = wrong; sky.material.needsUpdate = true;
      Object.defineProperty(g.world.sky, 'overcast', { configurable: true, get: () => line(GREY, Math.max(0, now())), set() {} });
      every(T, () => { wrong.value = line(W, Math.max(0, now())); });
      // and the rider looks round and up at it
      const rig = p.rig, put = rig.apply.bind(rig), part = (n) => rig.index(n);
      rig.apply = (dt, rate) => { const k = line([[122, 0], [144, 1]], Math.max(0, now())); if (k > 0) { rig.r(part('spine'), 0, 0.2 * k); rig.r(part('chest'), -0.08 * k, 0.3 * k); rig.r(part('head'), -0.22 * k, 0.6 * k); } put(dt, rate); };
      await M.secs(0.5);
    },
  };
})();
