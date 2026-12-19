// What the recorder has to know about each room: where its scene, lens and hero
// are, the takes, and the settings the fly-over needs. Read in the page and, for
// `query` and `swaps`, in node, so nothing here may run on load but this table.
(() => {
  const A = () => window.MEDIA_ADAPTER;
  const g = () => A().g;
  /** every frame, beside whatever the take already does before one */
  const every = (T, fn) => { const prev = T.pre; T.pre = () => { if (prev) prev(); fn(); }; };

  window.MMO_ZONES = {
    'pine-hollow': {
      scene: () => g().gfx.scene, camera: () => g().gfx.camera,
      hero: () => [g().avatar.group], tall: 1.75,
      skip: (o) => !o.isSkinnedMesh && o.material.isMeshBasicMaterial, // the soft shadows under her feet
      feet: () => g().player.body.position,
      takes: {
        // the hunter at a flat sprint along the west track, heading west: level road, nothing between her and the lens
        sprint: {
          side: { dir: [-0.992, -0.127] }, cross: 90, edge: { at: [0, 0, -312.5], dir: [0, -1] }, // the hub's copy: in over the south edge, going north
          async setup(M, a, T) {
            const G = g(), yaw = Math.atan2(0.992, 0.127), at = [-76, 6.5];
            a.progress('mq3_barrow', 4); a.clear(); a.clean(true);
            // the realm sets the exposure every frame; the room's own trailer lifted it for shots under the trees
            let v = G.gfx.exposure; Object.defineProperty(G.gfx, 'exposure', { configurable: true, get: () => v * 1.5, set: (x) => { v = x; } });
            a.place(at[0], at[1], yaw); G.arsenal.equip(null);
            // trees keep one level of detail for the whole run, chosen from its middle: the game swaps their models as the lens passes
            const F = G.world.forest, up = F.update.bind(F), V = G.THREE.Vector3;
            F.near0 = 80; F.near1 = 200; up(new V(at[0] - 33, 12, at[1] - 4), true); F.update = () => {};
            // twigs and grass between the lens and her path
            for (const k of G.world.scatter.kinds) for (let i = 0; i < k.count; i++) {
              const x = k.items[i * 16 + 12] - at[0], z = k.items[i * 16 + 14] - at[1], al = -x * 0.992 - z * 0.127, ac = x * 0.127 - z * 0.992;
              if (al > -2 && al < 70 && ac > -0.9 && ac < 8) k.items[i * 16 + 13] = -500;
            }
            G.world.scatter.lastX = 1e9;
            every(T, () => { G.rig.yaw = yaw; });
            a.stick({ my: 1, sprint: true });
            await M.secs(0.9);
          },
        },
      },
    },

    cratefall: {
      scene: () => g().scene, camera: () => g().camera,
      hero: () => [g().player.root, g().scene.getObjectByName('Brasswick cable trolley')], tall: 1.8, feet: () => g().player.pos,
      hold(h) { const V = g().player.pos.constructor, p = new V(), l = new V(); g().cameraRig.startCine({ letterbox: false, fov: h.fov, pos: () => p.set(...h.pos()), look: () => l.set(...h.at()) }, true); },
      takes: {
        zip: { shot: 't30-zip', side: { steady: true, dir: () => { const P = g().player.pos, L = g().town.ziplineLanding; return [L.x - P.x, L.z - P.z]; } } },
      },
    },

    'signal-dunes': {
      scene: () => g().scene, camera: () => g().camera,
      hero: () => { const r = g().playerRig; return [r.group, r.cloak.mesh, r.scarfA.mesh, r.scarfB.mesh, r.reins.mesh]; }, tall: 1.8, feet: () => g().motor.pos,
      takes: { slide: { shot: 't30-slide', side: { dir: [0.939, -0.343], steady: true } } },
    },

    brasscap: {
      query: 'gl', // the room's own switch: the same renderer on WebGL, so the same shader tail works
      scene: () => g().gfx.scene, camera: () => g().gfx.camera,
      hero: () => [g().player.human.root, g().horse.body.root], tall: 2.6, feet: () => g().player.pos,
      takes: { gallop: { shot: 't30-gallop', warm: 10, // out of town, past the wagons
           side: { dir: [0, -1] } } },
    },

    'sky-reach': {
      scene: () => g().engine.scene, camera: () => g().engine.camera,
      hero: () => [g().player.root], tall: 1.6, feet: () => g().player.pos,
      takes: {
        // the head-down dive, started 120 m up so a whole take stays in the air
        dive: {
          side: { dir: [0.932, 0.362], steady: true }, warm: 0.1,
          async setup(M, a, T) {
            a.progress('mq05', 0); if (g().fx) g().fx.levelPhrase = undefined; a.clear();
            a.place(-60, -150, 1.2, 450); every(T, () => { g().rig.yaw = 1.2; g().rig.fovKick = 0; });
            a.stick({ x: 0, y: 1 }); await M.secs(0.4);
          },
        },
      },
    },

    driftwood: {
      scene: () => g().gfx.scene, camera: () => g().gfx.camera,
      hero: () => [g().hero.root, g().traversalFx.manta], tall: 1.6, feet: () => g().player.pos,
      // under water the game's last pass bends the whole picture by up to 7 pixels, which no layer could follow: off
      takes: { manta: { shot: 't30-skimmer', swaps: () => [[/uUnder \* 0\.0035/g, 'uUnder * 0.0']], side: { dir: [52, -44], steady: true, tall: 5.5, rise: -1 } } },
    },

    nalati: {
      scene: () => g().engine.scene, camera: () => g().engine.camera,
      normal: { world: true },
      hero: () => [g().cast.worn.body.root, g().player.human.root, g().steed.body.root], tall: 2.5, feet: () => g().player.pos,
      takes: { herd: { shot: 't30-herd', side: { dir: [0.454, -0.891] } } },
    },

    mossgate: {
      scene: () => g().engine.scene, camera: () => g().engine.camera,
      normal: { name: 'vN', world: true },
      hero: () => [g().player.rig.root, g().travel.boar?.group], tall: 2, feet: () => g().player.pos,
      takes: { boar: { shot: 't30-boar', side: { dir: [-0.444, 0.896] } } },
    },
  };

  /**
   * The fly-over, the same take in every room: the 500 m square alone, from far off and high up. Its own lens stands
   * 1,500 m out to the south-east and 900 m up; record.mjs --camera flies any path instead. The game's own camera is
   * held straight above the square the whole time, so the game streams, culls and picks its detail for one place and
   * nothing pops as the lens moves.
   *   air: text changes to the room's shaders that thin its haze (written for a lens 1 to 100 m off) to about a tenth
   *   floor, roof: metres from the road, what else to cut away; rim: a floor that starts at the edge and slopes down inwards,
   *   so what lies under the edge never shows below it; over: how high the game's camera is held
   */
  const FLY = {
    'pine-hollow': { air: () => [[/return vec4\( c, f \);/, 'return vec4( c, f * 0.03 );'], [/\* uFogDensity \* 0\.8/g, '* uFogDensity * 0.08']],
      setup(M, a) { const G = a.g; let v = G.gfx.exposure; Object.defineProperty(G.gfx, 'exposure', { configurable: true, get: () => v * 2, set: (x) => { v = x; } }); }, // dark under the trees: twice the light
    },
    cratefall: { air: () => [[/float f = min\(1\.0 - exp\(-od\), uFogX\[2\]\.y\);/, 'float f = min(1.0 - exp(-od), uFogX[2].y) * 0.1;']] },
    'signal-dunes': { air: () => [[/float d = max\(\.0001, length\(v\)\);\s*vec3 dir = v \/ d;/, 'float d = max(.0001, length(v)); vec3 dir = v / d; d *= .1;']] },
    brasscap: { air: () => [[/0\.86 \)/g, '0.1 )']], floor: -140 },
    'sky-reach': { air: () => [[/od \*= smoothstep/, 'od *= 0.1 * smoothstep']], roof: 600 },
    driftwood: { air: () => [[/\* uFogDensity/g, '* 0.1 * uFogDensity']], floor: -60, rim: { floor: -2.5, slope: 0.4 } }, // only the sea's face shows at its edge; the whirlpool in the middle keeps its depth
    nalati: { air: () => [[/uFog\.x/g, '(uFog.x * 0.1)']] },
    mossgate: {
      air: () => [[/uFog\.x/g, '(uFog.x * 0.1)'], [/dist \* 0\.012 \* pool/g, 'dist * 0.0012 * pool']], floor: -60,
      setup: (M, a) => { a.story({ chapter: 'end', fires: 'all' }); a.clear(); }, // every fire lit: land still asleep is grey and under mist
    },
  };
  for (const [zone, f] of Object.entries(FLY)) {
    const cfg = window.MMO_ZONES[zone], mid = () => cfg.centre, up = (y, d = 0) => { const c = mid(); return [c[0], c[1] + y, c[2] + d]; };
    cfg.takes.fly = {
      fly: true, warm: 2, clip: { near: 40, far: 9000 }, swaps: f.air, floor: f.floor ?? -150, rim: f.rim, roof: f.roof ?? 400, margin: 0.5,
      hold: () => ({ pos: () => up(f.over ?? 420, 1), at: () => up(0), fov: 75 }),
      lens: () => () => { const p = [1060, 900, 1060], l = Math.hypot(...p); return { p: p.map((v, i) => v + mid()[i]), q: window.MMO_REC.looking(p.map((v) => -v / l)), fov: f.fov ?? 22 }; },
      async setup(M, a, T, c) { if (a.clean) a.clean(true); a.clear(); if (f.setup) await f.setup(M, a, T, c); },
    };
  }
})();
