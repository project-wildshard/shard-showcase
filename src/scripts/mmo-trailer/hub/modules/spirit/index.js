// The spirits. Options:
//   act: 'waking' | 'walk-in' | 'scatter' | 'still'    what they do (acts/)
//   holdout: true    only the spirits, cut where the land stands in front (a layer;
//                    render it with --no-sky)
//   clock: 594       run wind from this frame of the film, for a shot that is
//                    not in timeline.json by its own name
import * as THREE from 'three';
import { load } from './figure.js';
import { OVER } from './look.js';

const acts = import.meta.glob('./acts/*.js');

export default {
  async build(root, ctx) {
    const { act = 'still', holdout, clock } = ctx.options, set = await load(), mod = await acts[`./acts/${act}.js`](), live = ctx.options.live = await mod.default(root, { ...ctx, set });
    if (holdout ?? ctx.shot.holdout) { // everything drawn so far is wiped, but not how far off it was
      const wipe = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(0.); }', ...OVER, blending: THREE.NoBlending, depthTest: false, depthWrite: false }));
      wipe.frustumCulled = false; wipe.renderOrder = 90; root.add(wipe);
    }
    if (clock) { let v = 0; Object.defineProperty(ctx.hub.uHubTime, 'value', { get: () => v, set: (x) => { v = x + clock / 30; } }); }
    return live;
  },
  update(f, ctx) { ctx.options.live.update(f, ctx); },
};
