// The ground of the village square, its broken rim and its cracks.
import * as THREE from 'three';
import { FIELD_GLSL, fields } from '../../core/fields.js';
import { HALF, heightAt, limit, rimDistance } from '../../core/ground.js';
import { plant } from '../trees/index.js';
import { buildRim } from './rim.js';

const N = 640;

/** a sheet over the square, its sides pulled in or out to the broken edge */
function sheet() {
  const xs = new Float32Array((N + 1) ** 2), zs = new Float32Array((N + 1) ** 2);
  const at = (i, j) => j * (N + 1) + i;
  // rows bunch up toward the rim, where the steps are
  const ease = (t) => t * 0.86 + 0.14 * Math.sin(t * Math.PI / 2);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const u = ease(i / N * 2 - 1), v = ease(j / N * 2 - 1), x0 = u * HALF, z0 = v * HALF;
    // pull only the outer part of the sheet, so the middle stays even
    const px = u > 0 ? limit(1, z0) : limit(3, z0), pz = v > 0 ? limit(2, x0) : limit(0, x0);
    const k = (a) => Math.max(0, (Math.abs(a) - 0.8) / 0.2);
    xs[at(i, j)] = x0 + Math.sign(u) * (px - HALF) * k(u); zs[at(i, j)] = z0 + Math.sign(v) * (pz - HALF) * k(v);
  }
  return { xs, zs, at };
}

const GROUND = /* glsl */ `
  vec2 xz=vLand.xz;
  vec4 lie=texture2D(uLie,landUv(xz)), grows=texture2D(uGrows,landUv(xz)), wear=texture2D(uWear,landUv(xz));
  float nA=hubNoise(xz*1.9), nB=hubNoise(xz*7.3), nC=hubNoise(xz*23.), nD=hubNoise(xz*61.);
  float grit=nB*.5+nC*.3+nD*.2;
  float steep=1.-vLandN.y;
  // what shows under the grass: its own colour, darker, with earth between
  vec3 grass=meadow(xz,wear.a)*mix(.62,1.05,smoothstep(30.,160.,vLandD));
  vec3 earth=mix(vec3(.115,.072,.042),vec3(.21,.145,.085),grit);
  vec3 col=mix(earth,grass,smoothstep(.12,.5,grows.a*1.2+.25+(nB-.5)*.35));
  // roads: pale packed earth, two ruts, stones, grass creeping in from the sides
  float way=lie.z+(nA-.5)*.7+(nB-.5)*.25;
  vec3 road=mix(vec3(.30,.215,.135),vec3(.46,.355,.235),hubNoise(xz*.6)*.6+nB*.4);
  road=mix(road,vec3(.19,.13,.08),smoothstep(.62,.8,nC)*.45);
  float peb=smoothstep(.71,.8,hubNoise(xz*13.+3.)); road=mix(road,vec3(.5,.46,.4),peb*.55);
  col=mix(col,road,1.-smoothstep(-.35,.35,way));
  // dug soil in ridges, stubble under the corn
  vec3 soil=mix(vec3(.075,.045,.028),vec3(.16,.1,.06),grit);
  col=mix(col,soil,grows.g); col=mix(col,vec3(.3,.205,.09)*(.6+.6*grit),grows.r);
  col=mix(col,vec3(.09,.15,.05),wear.r*.8);
  // rock where it is too steep to hold turf
  float bed=hubNoise(vec2(vLand.y*1.7+hubNoise(xz*.3)*2.,xz.x*.07+xz.y*.06));
  vec3 rock=mix(vec3(.17,.145,.12),vec3(.39,.34,.275),bed*.7+grit*.3);
  rock=mix(rock,vec3(.12,.078,.05),smoothstep(.72,.5,vLandN.y)*(1.-smoothstep(.0,.9,hubNoise(xz*.9)))*.4);
  float bare=smoothstep(.2,.42,steep+(nB-.5)*.14);
  col=mix(col,rock,bare);
  // a crack: dark lips, then light from far below
  float lip=smoothstep(.05,.45,grows.b+(nB-.5)*.12), core=smoothstep(.55,.95,grows.b+(nC-.5)*.1);
  col=mix(col,rock*.62,lip*.85);
  diffuseColor.rgb=col;
`;

export default {
  build(scene, ctx) {
    plant(ctx); // trees first: the maps hold their shade
    const { xs, zs, at } = sheet();
    const maps = fields(), count = (N + 1) ** 2;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { pos[i * 3] = xs[i]; pos[i * 3 + 1] = heightAt(xs[i], zs[i]); pos[i * 3 + 2] = zs[i]; }
    const all = new THREE.BufferGeometry();
    all.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const index = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
      if ((i + j) % 2) index.push(a, c, b, b, c, d); else index.push(a, c, d, a, d, b);
    }
    all.setIndex(index); all.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.96, metalness: 0 });
    const glow = { uCrackGlow: { value: new THREE.Color(0.42, 1.25, 1.35).multiplyScalar(ctx.options.glow ?? 1) } };
    ctx.patch(mat, 'ground', (s) => {
      Object.assign(s.uniforms, maps, glow);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLand; varying vec3 vLandN; varying float vLandD;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand=position; vLandN=normal; vLandD=distance(position,cameraPosition);');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vLand; varying vec3 vLandN; varying float vLandD; uniform vec3 uCrackGlow;\n${FIELD_GLSL}`)
        .replace('#include <map_fragment>', GROUND)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { float e=.035; float h0=nB*.6+nC*.5; float hx=hubNoise((xz+vec2(e,0.))*7.3)*.6+hubNoise((xz+vec2(e,0.))*23.)*.5, hz=hubNoise((xz+vec2(0.,e))*7.3)*.6+hubNoise((xz+vec2(0.,e))*23.)*.5;
            vec3 b=vec3(hx-h0,0.,hz-h0)/e*-.022*(1.-smoothstep(12.,70.,vLandD)); normal=normalize(normal+(viewMatrix*vec4(b,0.)).xyz); }`)
        .replace('#include <emissivemap_fragment>', `
          totalEmissiveRadiance+=uCrackGlow*core*(.55+.45*hubNoise(xz*.4));
          totalEmissiveRadiance+=uCrackGlow*.10*lip*(1.-core);`);
    });
    // cut into blocks, so a block out of sight costs nothing
    const B = 10, step = N / B;
    for (let q = 0; q < B; q++) for (let p = 0; p < B; p++) {
      const g = new THREE.BufferGeometry(), part = [];
      g.setAttribute('position', all.attributes.position); g.setAttribute('normal', all.attributes.normal);
      const box = new THREE.Box3(), v = new THREE.Vector3();
      for (let j = q * step; j < (q + 1) * step; j++) for (let i = p * step; i < (p + 1) * step; i++) {
        const k = (j * N + i) * 6; for (let m = 0; m < 6; m++) { part.push(index[k + m]); }
        box.expandByPoint(v.fromArray(pos, at(i, j) * 3)); box.expandByPoint(v.fromArray(pos, at(i + 1, j + 1) * 3));
      }
      g.setIndex(part); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
      const m = new THREE.Mesh(g, mat); m.castShadow = true; scene.add(m);
    }
    buildRim(scene, ctx, glow);
    return { rimDistance };
  },
};
