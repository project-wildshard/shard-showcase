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
      takes: { manta: { shot: 't30-skimmer', side: { dir: [52, -44], steady: true, tall: 5.5, rise: -1 } } },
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
      hero: () => [g().player.rig.root, g().travel.boar.group], tall: 2, feet: () => g().player.pos,
      takes: { boar: { shot: 't30-boar', side: { dir: [-0.444, 0.896] } } },
    },
  };
})();
