// What the nine squares lack when you look straight down on them. List it after
// `grid`; it changes that module's materials from outside, and says so loudly
// when the text it looks for is gone.
// - Brasscap's canyon: the room draws its walls only as far down as anyone can
//   look from inside, so from above it is a hole. Here it goes on down, in
//   steps, to a floor in shadow with a river, and the sea of cloud stays out.
// - The throat of Driftwood's whirlpool, for the same reason.
// - Squares flown with a lens of their own (../fall/camera.mjs).
import * as THREE from 'three';
import { fbm, noise2 } from '../../core/rng.js';
import { HALF, PITCH, ZONES } from '../grid/zones.js';

const N = 250, STEP = 2, DEEP = 210; // cells of 2 m; how far the floor is under the road

/** for each cell: metres to the nearest land, and that land's height; then where the middle of the gorge runs, 0 to 1 */
function shore(land) {
  const far = new Float32Array(N * N).fill(1e6), top = new Float32Array(N * N), at = (i) => (i + 0.5) * STEP - 250;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const y = land.at(at(i), at(j)); if (y > -145) { far[j * N + i] = 0; top[j * N + i] = Math.min(y, 0); } }
  // a lone pillar, a rope bridge or a crane is not a shore
  const size = new Int32Array(N * N); for (let k = 0; k < N * N; k++) if (far[k] === 0 && !size[k]) { const all = [k]; size[k] = 1; for (let a = 0; a < all.length; a++) { const q = all[a], i = q % N; for (const n of [i ? q - 1 : -1, i < N - 1 ? q + 1 : -1, q - N, q + N]) if (n >= 0 && n < N * N && far[n] === 0 && !size[n]) { size[n] = 1; all.push(n); } } for (const q of all) size[q] = all.length; }
  for (let k = 0; k < N * N; k++) if (size[k] && size[k] < 400) far[k] = 1e6;
  const near = (k, q, d) => { if (far[q] + d < far[k]) { far[k] = far[q] + d; top[k] = top[q]; } };
  const pass = (s) => { for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const j = s > 0 ? a : N - 1 - a, i = s > 0 ? b : N - 1 - b; for (const [x, y, d] of [[-1, 0, 2], [0, -1, 2], [-1, -1, 2.83], [1, -1, 2.83]]) { const u = i + x * s, v = j + y * s; if (u >= 0 && v >= 0 && u < N && v < N) near(j * N + i, v * N + u, d); } } };
  for (const s of [1, -1, 1, -1]) pass(s);
  // the middle: where the way to the shore stops growing
  const cell = (i, j) => far[Math.min(N - 1, Math.max(0, j)) * N + Math.min(N - 1, Math.max(0, i))];
  let mid = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const gx = (cell(i + 3, j) - cell(i - 3, j)) / 12, gz = (cell(i, j + 3) - cell(i, j - 3)) / 12; mid[j * N + i] = cell(i, j) > 16 && Math.hypot(gx, gz) < 0.55 ? 1 : 0; }
  for (let r = 0; r < 3; r++) { const b = new Float32Array(N * N); for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { let s = 0; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) s += mid[(j + y) * N + i + x]; b[j * N + i] = s / 9; } mid = b; }
  return { far, top, mid };
}

/** on: how far the gorge goes on past the square's edge, in metres: under the ground with the roads */
function gorge(root, Z, land, on = 0) {
  const { far, top, mid } = shore(land), g = new THREE.PlaneGeometry(500, 500, N - 1, N - 1).rotateX(-Math.PI / 2), p = g.attributes.position, river = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) {
    const x = p.getX(k), z = p.getZ(k), d = Math.max(0, far[k] + 9 * noise2(x * 0.05, z * 0.05) * Math.min(1, far[k] / 8));
    const s = Math.min(1, d / (40 + 16 * noise2(x * 0.012 + 3, z * 0.012))), ledge = s + 0.06 * Math.sin(s * 15 + 2 * noise2(x * 0.02, z * 0.02 + 7)), floor = -DEEP + 10 * fbm(x * 0.02, z * 0.02, 3), from = Math.min(top[k], -60);
    p.setY(k, far[k] === 0 ? from - 25 : from + (floor - from) * Math.min(1, Math.max(0, ledge)) ** 0.75); river[k] = mid[k];
  }
  for (let k = 0; k < N * N; k++) { const i = k % N, j = Math.floor(k / N); if (i === 0 || i === N - 1) p.setX(k, p.getX(k) + Math.sign(p.getX(k)) * on); if (j === 0 || j === N - 1) p.setZ(k, p.getZ(k) + Math.sign(p.getZ(k)) * on); }
  g.setAttribute('river', new THREE.BufferAttribute(river, 1)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide,
    vertexShader: 'attribute float river; varying float vR; varying vec3 vW,vN; void main(){ vR=river; vN=normal; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }',
    fragmentShader: `varying float vR; varying vec3 vW,vN; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
        vec3 n=normalize(vN); float bend=hubFbm(vW.xz*.018)*26., layer=hubNoise(vec2((vW.y+bend)*.10,3.)), crag=hubFbm(vW.xz*.07), big=hubFbm(vW.xz*.016+3.);
        vec3 rock=mix(vec3(.22,.066,.032),vec3(.46,.17,.080),layer*.45+crag*.55)*(.6+.8*crag), sand=mix(vec3(.26,.095,.046),vec3(.38,.17,.085),smoothstep(.3,.7,big))*(.75+.5*crag);
        float down=clamp(-vW.y/${DEEP}.,0.,1.); vec3 col=mix(rock,sand,smoothstep(.55,.97,n.y));
        float side=max(dot(n,uSunDir),0.); // the sun is low: it reaches the upper walls that face it, and lies in one long patch on the floor
        vec3 c=col*(uSunCol*side*.30*max(smoothstep(.80,.35,down),.40*smoothstep(.35,.80,big))+mix(uHorizon,uZenith,.5)*.26*mix(1.,.55,down)+vec3(.95,.38,.16)*.22*(1.-.35*down));
        float wet=smoothstep(.42,.60,vR+.16*(hubNoise(vW.xz*.05)-.5)); c=mix(c,sand*.55,smoothstep(.12,.4,vR)*.5); c=mix(c,vec3(.060,.25,.29)*(.7+.6*hubNoise(vW.xz*vec2(.10,.16)+uHubTime*.3)),wet); // the river
        c=mix(c,mix(uHorizon,uZenith,.5)*.30,.10*down);
        gl_FragColor=vec4(c*mix(1.,hubCloudShade(vW.xz),.5),1.); }` }));
  m.position.set(Z.centre[0], 0, Z.centre[1]); m.frustumCulled = false; m.name = 'gorge'; root.add(m);
}

/** the hole in the whirlpool, as deep dark water going round */
function throat(root, Z) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(33, 4, 60, 48, 12, true), new THREE.ShaderMaterial({ side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uHubTime;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } float a=vUv.x*6.28318, d=1.-vUv.y, s=sin(a*5.+d*9.+uHubTime*1.6)*.5+.5; vec3 c=mix(vec3(.05,.42,.58),vec3(.004,.02,.09),smoothstep(0.,.7,d)); gl_FragColor=vec4(c+vec3(.5,.75,.8)*pow(s,6.)*.5*(1.-d)*(1.-d),1.); }` }));
  m.position.set(Z.centre[0] + 138, -33, Z.centre[1] - 144); m.name = 'throat'; root.add(m);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.004, 0.015, 0.06) })); floor.position.set(Z.centre[0] + 138, -52, Z.centre[1] - 144); root.add(floor);
}

export default {
  build(root, ctx) {
    const scene = root.parent, find = (zone) => ZONES.findIndex((Z) => Z.zone === zone), b = find('brasscap'), [cx, cz] = ZONES[b].centre;
    const cliffs = scene.getObjectByName('grid-cliffs'), roads = !cliffs; // ../grid/edge.js has others
    gorge(root, ZONES[b], ctx.parts.grid.lands[b], roads ? 50 : 0); throat(root, ZONES[find('driftwood')]);

    const change = (name, pairs) => {
      const o = scene.getObjectByName(name); if (!o) throw new Error('above: the grid has no ' + name);
      let s = o.material.fragmentShader; for (const [from, to] of pairs) { if (s.split(from).length !== 2) throw new Error(`above: ${name} has changed, not found once: ${from}`); s = s.replace(from, () => to); }
      o.material.fragmentShader = s; o.material.needsUpdate = true;
    };
    change('grid-sea', [['if(uHubPass!=0){', `{ vec2 g=abs(vW.xz-vec2(${cx.toFixed(2)},${cz.toFixed(2)})); if(max(g.x,g.y)<${roads ? 281 : 250}.) discard; } if(uHubPass!=0){`]]);
    // a square has its own lens: the first guess cannot be the same place in the picture, so it starts on the level of the road and walks further
    for (const Z of ZONES) change(Z.zone, [['vec2 uv=gl_FragCoord.xy/uHubRes; float f=far(uv); if(f>0.) d=dot(flown(uv,f)-uHubEye,fwd);\n  for(int i=0;i<4;i++)', 'vec2 uv; float f=0.;\n  for(int i=0;i<8;i++)'], ...(Z.zone === 'brasscap' ? [['c.a*=smoothstep(-72.,-40.,wp.y);', 'c.a*=max(smoothstep(-150.,-125.,wp.y)*step(max(abs(q.x),abs(q.y)),249.),smoothstep(-72.,-40.,wp.y));'], [',wp),1.); }', ',vec3(wp.x,max(wp.y,20.),wp.z)),1.); }']] : [])]);

    // under a tall corner the cliffs' feet stand far outside their square, and some faces are drawn out into
    // slivers: nobody sees that from the side, everybody from above. Back under the edge with them
    if (roads) { // the walls round the gorge go down into shadow like it, not into white mist
      const C = THREE.ShaderChunk, was = 'float m=uFloor.x*smoothstep(uFloor.y,uFloor.z,wp.y); col=mix(col,hubFloorCol(wp),m);'; if (C.hub_pars.split(was).length !== 2) throw new Error('above: core/chunks.js has changed, not found once: ' + was);
      C.hub_pars = C.hub_pars.replace(was, `vec2 gg=abs(wp.xz-vec2(${cx.toFixed(2)},${cz.toFixed(2)})); float m=uFloor.x*smoothstep(uFloor.y,uFloor.z,wp.y); if(max(gg.x,gg.y)<281.) col=mix(col,vec3(.105,.034,.019)*(.55+.9*hubFbm(vec2((wp.x+wp.z)*.05,wp.y*.07))),smoothstep(-6.,-34.,wp.y)); else col=mix(col,hubFloorCol(wp),m);`);
      return {};
    }
    const p = cliffs.geometry.attributes.position, v = [0, 1, 2].map(() => new THREE.Vector3());
    const under = (x) => { const c = Math.round(x / PITCH) * PITCH, d = x - c, over = Math.abs(d) - HALF - 4; return over > 0 ? c + Math.sign(d) * (HALF + 4 + over * 0.15) : x; };
    for (let k = 0; k < p.count; k += 3) {
      v.forEach((q, j) => { q.fromBufferAttribute(p, k + j); q.x = under(q.x); q.z = under(q.z); });
      const long = Math.max(v[0].distanceTo(v[1]), v[1].distanceTo(v[2]), v[2].distanceTo(v[0])) > 34; v.forEach((q, j) => { const a = long ? v[0] : q; p.setXYZ(k + j, a.x, a.y, a.z); });
    }
    return {};
  },
};
