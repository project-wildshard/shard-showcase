// Where the road's strip meets Driftwood's sea: the alpha has a revetment there,
// rough stones laid from the strip's edge down into the water, and where the
// hero crosses, the stones stop and sand runs out instead.
// Wet sand lies between the strip's dry sand and the water.
// options of `flight`: shore: { x (the line of the edge), z: [from, to], level
// (of the water), open: [from, to] (the gap with the sand), top (the strip's height there) }
import { cell, noise2, smooth } from '../../core/rng.js';
import { hex, Mesher, surface } from '../../core/mesh.js';
import { SEGMENTS } from '../roads/layout.js';
import * as THREE from 'three';

export function shore(root, ctx) {
  const o = { x: 312.5, z: [312.5, 812.5], level: -0.7, open: [548, 590], top: -0.5, ...ctx.options.shore }, m = new Mesher(); let k = 0;
  for (let z = o.z[0]; z < o.z[1]; z += 0.8) for (let row = 0; row < 6; row++) {
    k++; const at = z + 0.8 * (cell(k, 1) - 0.5), near = Math.max(o.open[0] - at, at - o.open[1]), full = smooth(-1, 7, near + 2.5 * noise2(at * 0.35, 4)); if (cell(k, 9) > full) continue;
    const r = (0.42 + 0.55 * cell(k, 2) ** 2) * (0.6 + 0.4 * full) * (Math.abs(at - 562) < 60 ? 1 : 1.35), u = row * 0.75 - 1.9 + 0.5 * cell(k, 3), y = o.top + 0.32 - 0.3 * Math.max(0, u + 0.6) - r * 0.12, c = 0.65 + 0.5 * cell(k, 5), wet = y < o.level + 0.3 ? 0.55 : 1;
    m.stone(o.x + u, y, at, r * (0.9 + 0.5 * cell(k, 4)), r * 0.72, r * (0.85 + 0.4 * cell(k, 6)), hex(cell(k, 7) > 0.5 ? 0x9a8a72 : 0x7d7468, c * wet), { seed: k, detail: 1, sharp: 1 });
  }
  const mesh = new THREE.Mesh(m.geometry(), surface(ctx, 'stone', { rough: 0.9 })); mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'flight-revetment'; root.add(mesh);

  // the strip's sand darkens toward the water, as the room's own does, and on over
  // the room's first metre of sand, which its light draws paler
  const roads = ctx.parts.roads, G = SEGMENTS.find((q) => q.high?.zone === 'driftwood' && q.axis === 'z'), U = [26, 27, 28, 29, 30, 30.6, 31, 31.25, 31.7, 32.2, 32.6], at = [], idx = [], rows = (o.z[1] - o.z[0]) / 0.5;
  for (let i = 0; i <= rows; i++) for (const u of U) { const s = o.z[0] + i * 0.5 - G.at[1]; at.push(G.at[0] + u, (u > 31.25 ? o.top : roads.heightOn(G, s, u)) + 0.025, G.at[1] + s); }
  for (let i = 0; i < rows; i++) for (let j = 0; j < U.length - 1; j++) { const a = i * U.length + j, b = a + U.length; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(idx);
  const wet = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { uX: { value: o.x } },
    vertexShader: 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vW; uniform float uX;
      #include <common>
      #include <hub_pars>
      void main(){ float n=hubFbm(vW.xz*.32)*3.2+hubNoise(vW.xz*1.7)*.5-1.9, k=smoothstep(-3.8,-.4,vW.x-uX+n*.8); k*=smoothstep(1.4,.9,vW.x-uX); gl_FragColor=vec4(mix(vec3(1.),vec3(.36,.31,.31),k),1.); }` }));
  wet.frustumCulled = false; wet.renderOrder = 3; wet.name = 'flight-wet'; root.add(wet);
}
