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

  /** 0 to 1 between two frames, easing at both ends */
  const ease = (a, b, f) => { const t = Math.max(0, Math.min(1, (f - a) / (b - a))); return t * t * (3 - 2 * t); };

  /** where the rider's joints are, in every frame's record (frame.person): page/form.js bends one rider into the next by them. names: [hips, head, elbow, hand, knee, foot], the sides by their L and R */
  const person = (root, [hips, head, elbow, hand, knee, foot], top = 0.10) => {
    const was = window.LAP_EXTRA, find = (n) => { let b = null; root.traverse((o) => { if (!b && o.name === n) b = o; }); if (!b) throw new Error('no bone ' + n); return b; }, B = { hips: find(hips), head: find(head) };
    for (const s of ['L', 'R']) { B['elbow' + s] = find(elbow + s); B['hand' + s] = find(hand + s); B['knee' + s] = find(knee + s); if (foot) B['foot' + s] = find(foot + s); else B['thigh' + s] = find('leg' + s); }
    const at3 = (b) => { const e = b.matrixWorld.elements; return [e[12], e[13], e[14]]; };
    window.LAP_EXTRA = (q) => {
      was(q); const P = Object.fromEntries(Object.entries(B).map(([k, b]) => [k, at3(b)])), up = P.head.map((v, i) => v - P.hips[i]); P.neck = P.hips.map((v, i) => v + up[i] * 0.80); P.head = P.head.map((v, i) => v + up[i] * top / Math.hypot(...up));
      if (!foot) for (const s of ['L', 'R']) { P['foot' + s] = P['knee' + s].map((v, i) => 1.9 * v - 0.9 * P['thigh' + s][i]); delete P['thigh' + s]; } q.f.person = P;
    };
  };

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

  // --------------------------------------------------------------- Brasscap
  // The first half's gallop along the rim (zones-a.js), and then the horse gathers and jumps: the game's own jump.
  Z.brasscap.takes.vault = {
    warm: 0.4,
    async setup(M, A, T, c) {
      const S = window.LAP_SHEET, J = S.jump, soft = S.soft ?? 0.12; await Z.brasscap.takes.rim.setup(M, A, T, c); const h = A.g.horse, pose = h.pose; let hips = null;
      A.g.gfx.scene.traverse((o) => { if (!hips && o.isBone && o.name === 'hips') hips = o; }); person(hips.parent, ['hips', 'head', 'fore', 'hand', 'shin', 'foot']);
      every(T, () => { const f = now(); S.soft = f < J - 4 ? soft : 0.002; if (Math.round(f) === J && !T.up) { T.up = true; h.jumpQueued = 0.15; } }); // the lens stays by the ground while she flies
      h.pose = function (dt, rise) { // down on her hocks before it, and up off them
        pose.call(this, dt, rise); const f = now(), low = ease(J - 8, J - 2, f) * (1 - ease(J - 1, J + 2, f)), up = ease(J - 4, J + 3, f) * (1 - ease(J + 5, J + 14, f)), R = this.body.root;
        if (low > 0 || up > 0) { R.position.y -= 0.14 * low; R.rotation.x -= 0.20 * up; R.updateMatrixWorld(true); }
      };
    },
    async action(M, A, T, c) { await Z.brasscap.takes.rim.action(M, A, T, c); },
  };

  // -------------------------------------------------------------- Sky Reach
  // Her body through the fall. The game has a dive and a board and nothing between them, and its dive shows the lens the
  // back of her head. So: the dive rolled over to the lens with the arms laid back, then a tuck in which she comes
  // upright, while the board flies in from behind and is under her boots when the game has her on it.
  const DIVE = { hips: [0, 0, 0], spine: [-0.10, -0.12, 0], chest: [-0.12, -0.16, 0], head: [-0.42, -0.50, 0.05], armL: [0.34, 0, 0.50], foreL: [-0.10, 0, 0], handL: [0, 0, 0], armR: [0.42, 0, -0.42], foreR: [-0.10, 0, 0], handR: [0, 0, 0], legL: [0.02, 0, 0.07], shinL: [0.16, 0, 0], footL: [0.75, 0, 0], legR: [0.16, 0, -0.07], shinR: [0.30, 0, 0], footR: [0.75, 0, 0] };
  const TUCK = { hips: [0.05, -0.5, 0], spine: [0.22, -0.1, 0], chest: [0.14, 0, 0], head: [-0.18, -0.25, 0], armL: [-0.55, 0, 1.15], foreL: [-0.55, 0, 0], handL: [0, 0, 0], armR: [-0.15, 0, -1.30], foreR: [-0.45, 0, 0], handR: [0, 0, 0], legL: [-1.25, 0, 0.16], shinL: [1.55, 0, 0], footL: [0.2, 0, 0], legR: [-0.95, 0, -0.16], shinR: [1.60, 0, 0], footR: [0.3, 0, 0] };
  const OUT = 45, ON = 61; // the frames on which she starts to come out of the dive, and stands
  const flight = (g, way) => {
    const p = g.player, H1 = p.hero, rig = H1.rig, update = H1.update, root = rig.bone('root'), Q = root.quaternion.constructor, V = root.position.constructor, E = p.root.rotation.constructor;
    const eul = new E(), q = new Q(), tilt = new Q(), dive = new Q(), mid = new V(), a1 = new V(), b1 = new V(), up = new V(0, 1, 0), X = new V(1, 0, 0), from = new V(), to = new V(), P1 = new Q();
    // out of the leap head first: rising, over the top, and down the way she falls
    const FALL = [[16, 1.15], [23, 1.45], [30, 2.10], [38, 2.45], [46, 2.35]], aim = (f) => dive.setFromAxisAngle(X, window.LAP_PATH.line(FALL, Math.max(0, f))).multiply(q.setFromAxisAngle(up, -0.95));
    const pose = (set, k) => { if (k > 0) for (const [n, [x, y, z]] of Object.entries(set)) rig.bone(n).quaternion.slerp(q.setFromEuler(eul.set(x, y, z, 'YXZ')), k); };
    H1.update = function (dt, gait) {
      const f = now(), a = this.anim; if (f >= OUT + 2) { a.mode = 'board'; a.grounded = true; }
      update.call(this, dt, gait);
      const tuck = ease(OUT, OUT + 8, f), on = ease(OUT + 8, ON + 1, f);
      if (on < 1) { root.quaternion.slerp(q.identity(), 1 - on); pose(DIVE, 1 - on); pose(TUCK, tuck * (1 - on)); }
      // the whole body: turned about its middle, which goes from out in front to over the deck in one line
      aim(f); const body = p.bodyTilt, k = ease(OUT, ON - 1, f), B = p.boardMesh;
      if (f < 60) { B.rotation.set(0, 0, 0); B.position.set(0, -0.06, 0); }
      tilt.copy(dive).slerp(B.quaternion, k); a1.set(0, 0.95, 0).applyQuaternion(dive).add(b1.set(0, 0.9, 0)); b1.set(0, 0.95, 0).applyQuaternion(B.quaternion); mid.copy(a1).lerp(b1, k); mid.y += 0.22 * Math.sin(Math.PI * k);
      body.quaternion.copy(tilt); body.position.copy(mid).sub(a1.set(0, 0.95, 0).applyQuaternion(tilt));
      const e = Math.max(0, 1 - (f - OUT) / (ON - OUT)) ** 1.6; B.visible = f >= OUT; // the board: from behind and below, rolling level
      if (e > 0) { B.position.x += -1.5 * e; B.position.y += -0.35 * Math.sin(Math.PI * Math.min(1, e)) - 1.3 * e; B.position.z += -6.5 * e; B.quaternion.multiply(q.setFromAxisAngle(X, -0.55 * e)).multiply(q.setFromAxisAngle(b1.set(0, 0, 1), 1.9 * e)); }
      // the scarf streams back along the air she falls through, whichever way she is turned
      p.root.updateMatrixWorld(true); const air = ease(OUT, ON, f), t = Math.max(0, f) / 30; rig.bone('chest').getWorldQuaternion(P1);
      ['sc1', 'sc2', 'sc3'].forEach((n, i) => {
        const flap = (0.10 + 0.10 * i) * Math.sin(t * 17 - i * 1.3), side = (0.06 + 0.08 * i) * Math.sin(t * 11 - i * 1.1);
        to.set(-way[0] - way[1] * side, 1.25 - 1.05 * air + flap, -way[1] + way[0] * side).normalize().applyQuaternion(P1.clone().invert()); from.set(0, -0.04, -0.28).normalize();
        const b = rig.bone(n); b.quaternion.setFromUnitVectors(from, to); P1.multiply(b.quaternion);
      });
    };
  };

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
      pin(node, (n) => { const s = Math.max(0, now()) * 5 / 30 + 14 * ease(54, 76, now()); /* his eye stays clear of her */ n.position.set(x0 + w[0] * (25 + s) + look[0] * 165, 307, z0 + w[1] * (25 + s) + look[1] * 165); n.rotation.set(0, yaw, 0); });
      column(Z['sky-reach'].scene(), [0, 250, -562.5]);
      flight(g, w); person(p.root, ['hips', 'head', 'fore', 'hand', 'shin', 'foot']);
      await M.secs(0.3);
    },
    async action(M, a) { await at(M, 60); await a.tap('board', M, 3); },
  };

  // -------------------------------------------------------------- Driftwood
  // Skimmer comes out of the wall in the air, goes down through the skin of the sea, along the reef, and breaches again.
  const SEAT = 0.3; // metres from the middle of the manta to the rider's feet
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
      person(g.hero.root, ['hips', 'head', 'fore', 'hand', 'shin', 'foot']);
      const spark = g.vfx.p; g.vfx.p = function (type, ...q) { if (type !== 3) spark.call(this, type, ...q); }; // (3: white speed lines; one lay across his eyes)
      const c0 = Z.driftwood.camera(), under = () => c0.position.y < g.world.sea.surfaceAt(c0.position.x, c0.position.z) - 0.05;
      openWater(Z.driftwood.scene(), 0.2, under, [0.0, 0.50, 0.62]);
      // one of the great whales of the Dry Deep has come up to the reef's edge: a slow shape in the open water behind him
      const W = g.seaLife.whales[0].mesh; Object.defineProperty(W, 'visible', { configurable: true, get: under, set() {} });
      pin(W, (n) => { const t = Math.max(0, now()) / 30; n.position.set(94, -10.5 + 0.6 * Math.sin(t * 1.3), 151 - 7 * t); n.rotation.set(0.05 * Math.sin(t * 1.1), Math.PI, 0.05, 'YXZ'); });
      // through the breach Skimmer lies over towards the lens, near wing down and far wing up: his back is the picture, and
      // the rider stands clear on it. (Left alone he shows the lens his white belly, and the raised wing hides the boy.)
      const BIG = 0.86, fx = g.traversalFx, ray = window.LAP_SKIMMER(fx), beat = (f) => window.LAP_PATH.line([[0, 0.30], [26, 0.34], [38, 0.52], [66, 0.50], [78, 0.34], [90, 0.22], [130, 0.22]], f), skim = fx.manta, boy = g.hero.root, roll = () => window.LAP_PATH.line([[0, 0], [20, 0.10], [40, 0.16], [56, 0.34], [70, 0.60], [84, 0.56], [100, 0.42], [130, 0.4]], Math.max(0, now())), E = skim.rotation.constructor, e1 = new E(), V = skim.position.constructor, v1 = new V();
      pin(skim, (n) => { n.quaternion.setFromEuler(e1.set(-st.pitch, st.yaw, roll(), 'YXZ')); n.scale.setScalar(BIG); const f = Math.max(0, now()), k = ease(46, 66, f); if (n.userData.at !== f) { n.userData.at = f; ray.move({ lift: [0.30 * k, -0.20 * k], beat: beat(f), t: f * 0.21 + 0.6 }); } });
      pin(boy, (n) => { n.quaternion.setFromEuler(e1.set(-st.pitch * 0.3, st.yaw, roll() * 0.8, 'YXZ')); v1.set(0, SEAT * BIG, 0).applyQuaternion(n.quaternion); n.position.copy(st.pos).add(v1); });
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
      person(g.cast.worn.body.root, ['hips', 'head', 'fore', 'hand', 'shin', 'foot']);
      // blades in front of the hooves cut them to rags once the ground is blurred: the grass lies down under him, as the room lays it under its beasts
      every(T, () => { const q = g.steed, y = g.steed.body.root.position.y; for (const d of [-0.5, 1.3]) g.world.push(q.x + w[0] * d + r[0] * -0.4, y, q.z + w[1] * d + r[1] * -0.4, 2.2, true); });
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
      // pale horses next to him: he is dark, and among bays he was lost
      const PALE = [0.95 / 9 * 5.5, 0.95 / 9 * 4.6, 0.95 / 9 * 6.7]; for (const { i, side } of run) if (side < 10.5) g.riding.herdCoat[i] = PALE[i % 3]; if (g.rideViews && g.rideViews.slot) g.rideViews.slot.fill(-1);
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
        upd.call(this, dt); q.air = keep; q.vy = vy; if (keep < 0.3) { this.group.position.y += 0.10 * up; if (tr.riding) root.position.y += 0.10 * up; }
      };
      // the hill that walks the downs is far off on the other side today: his legs would stand between us and the light
      const hap = g.systems.find((q) => q && q.hillAtU); if (hap) { hap.hillAtU = (u, out) => out.set(-170, 0, 190 + (u % 1)); for (const l of hap.legs) { hap.hillPos.set(-170, 0, 190); hap.restSpot(l, 0, l.foot); l.foot.y = hap.groundY(l.foot.x, l.foot.z); l.t = -1; } }
      every(T, () => { if (g.life && g.life.bodies) for (const q of g.life.bodies.values()) q.rig.root.visible = false; });
      person(root, ['hips', 'head', 'fore', 'weap', 'shin', null], 0.18);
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
      // a gale lays the meadow down (uWind.w, which the game leaves at 0), and nothing grows between the two of them and the lens.
      // (The rig's own `swaps` reach only what colours a thing, not what places it.)
      const MEADOW = [
        [/\(\(gust - 0\.35\) \* 1\.5 \+ shiver\) \* uWind\.z;/, '(((gust - 0.35) * 1.5 + shiver) * uWind.z) + uWind.w * (1.1 + 1.1 * gust + 1.6 * shiver);'],
        [/p\.y \*= 1\.0 - push \* 0\.45/, 'p.y *= 1.0 - 0.42 * min(uWind.w, 1.2) * t; p.y *= 1.0 - push * 0.45'],
        [/p\.xz \+= uWind\.xy \* bend \* sway \* 0\.22 \* size;/, 'p.xz += uWind.xy * bend * sway * 0.22 * size; p.y *= 1.0 - 0.40 * min(uWind.w, 1.2) * sway;'],
        [/\(\(gust - 0\.35\) \* 1\.2 \+ sin\(uTime \* 2\.3 \+ seed \* 30\.0\) \* 0\.15\) \* uWind\.z;/, '(((gust - 0.35) * 1.2 + sin(uTime * 2.3 + seed * 30.0) * 0.15) * uWind.z) + uWind.w * (3.0 + 2.0 * gust + 0.35 * sin(uTime * 9.0 + seed * 30.0));'],
        [/hgt \*= 1\.0 - 0\.6 \* min\(trod, 1\.0\);/, 'hgt *= 1.0 - 0.6 * min(trod, 1.0); { vec2 ab = cameraPosition.xz - uPlayer.xz; float u = clamp(dot(base - uPlayer.xz, ab) / dot(ab, ab), 0.0, 1.0); hgt *= mix(0.34, 1.0, smoothstep(0.9, 2.3, distance(base, uPlayer.xz + ab * u))); }'],
        [/float size = mix\(0\.82, 1\.36, seed\)/, 'vec2 ab = cameraPosition.xz - uPlayer.xz; float size = smoothstep(1.3, 2.6, distance(base, uPlayer.xz + ab * clamp(dot(base - uPlayer.xz, ab) / dot(ab, ab), 0.0, 1.0))) * mix(0.82, 1.36, seed)'],
      ], done = new Set(), seen = new Set(); g.engine.scene.traverse((q) => { for (const m of [].concat(q.material ?? [])) if (m.vertexShader && !seen.has(m)) { seen.add(m); MEADOW.forEach(([find, put], k) => { const t = m.vertexShader.replace(find, put); if (t !== m.vertexShader) { m.vertexShader = t; m.needsUpdate = true; done.add(k); } }); } });
      if (done.size !== MEADOW.length) throw new Error('the meadow has changed: ' + [...done]);
      Object.defineProperty(g.engine.post, 'adapt', { configurable: true, get: () => 0, set() {} }); // the eye stopped down for four frames as they came to a stand: a flicker
      // the wind comes first: over the hill, across the picture, and everything that grows goes down before it
      const blow = [[128, 0], [140, 0.55], [150, 1.0], [160, 0.8], [172, 1.15], [188, 1.3]]; let wind = null; g.engine.scene.traverse((q) => { const m = Array.isArray(q.material) ? q.material[0] : q.material; if (!wind && m && m.uniforms && m.uniforms.uWind) wind = m.uniforms.uWind.value; });
      const from = [0.6, 0.8], calm = [wind.x, wind.y], gale = () => line(blow, Math.max(0, now()));
      Object.defineProperty(wind, 'w', { configurable: true, get: gale, set() {} }); for (const [i, k] of [[0, 'x'], [1, 'y']]) Object.defineProperty(wind, k, { configurable: true, get: () => calm[i] + (from[i] - calm[i]) * Math.min(1, gale() * 2), set() {} });
      // then the boar shies: a start, a hop back and round towards us, and he stands braced with his ears up. The child looks
      // up, out over our heads, and the face is what the lens keeps
      const hop = [[132, 0], [136, 1], [140, 0.15], [144, 0.7], [149, 0], [160, 0]], shy = [[131, 0], [137, 0.7], [145, 1]], see = [[122, 0], [134, 0.45], [141, 0.8], [152, 1]], lin = (k) => line(k, Math.max(0, now()));
      const rig = p.rig, put = rig.apply.bind(rig), part = (n) => rig.index(n), hog = b.rig, hold = hog.apply.bind(hog), limb = (n) => hog.bones.findIndex((q) => q.name === n);
      rig.apply = (dt, rate) => {
        const k = lin(see), u = lin(hop), w = Math.min(1, gale()); if (k > 0 || u > 0) {
          rig.r(part('spine'), -0.10 * k + 0.22 * u, -0.22 * k); rig.r(part('head'), -0.40 * k + 0.1 * u, -0.46 * k, 0.05 * k * Math.sin(now() * 0.35)); // (the gale rocks the head a little)
          rig.p(part('brow'), 0, 0.022 * k, 0); rig.r(part('mouth'), -0.9 * k * ease(138, 150, now())); rig.r(part('hat'), 0.25 * w, 0.5 * w + 0.15 * w * Math.sin(now() * 0.9)); rig.r(part('cape'), 0.5 * w + 0.12 * w * Math.sin(now() * 1.1), 0.5 * w);
        } put(dt, rate);
      };
      hog.apply = (dt, rate) => {
        const u = lin(hop), k = lin(shy); if (k > 0) {
          hog.r(limb('hips'), -0.24 * u + 0.06 * k); hog.r(limb('head'), -0.42 * k, 0.10 * k); hog.r(limb('earl'), 0, 0, 0.75 * k); hog.r(limb('earr'), 0, 0, -0.75 * k); hog.r(limb('tail'), 0.8 * k);
          hog.r(limb('fl'), -0.75 * u - 0.22 * k); hog.r(limb('fr'), -0.55 * u - 0.30 * k); hog.r(limb('bl'), -0.28 * k); hog.r(limb('br'), -0.20 * k); hog.p(limb('hips'), 0, -0.05 * k, -0.05 * k);
        } hold(dt, rate);
      };
      pin(b.group, (n) => { const u = lin(hop), k = lin(shy); n.rotation.y = p.yaw - 0.42 * k; n.position.set(p.pos.x - w[0] * 0.45 * k, n.position.y, p.pos.z - w[1] * 0.45 * k); if (n.userData.hop !== now()) { n.userData.hop = now(); n.position.y += 0.26 * u; } });
      pin(root, (n) => { const u = lin(hop), k = lin(shy), y = p.yaw - 0.42 * k; if (k > 0) { n.rotation.y = y; n.position.x = p.pos.x - w[0] * 0.45 * k - Math.sin(y) * 0.1; n.position.z = p.pos.z - w[1] * 0.45 * k - Math.cos(y) * 0.1; } if (n.userData.hop !== now()) { n.userData.hop = now(); n.position.y += 0.26 * u; } });
      await M.secs(0.5);
    },
  };
})();
