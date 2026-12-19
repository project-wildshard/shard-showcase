// The ground of the village square, its broken rim and its cracks. option
// square: true, for a shot with the roads: its tracks end where those begin.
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

const STONES = /* glsl */ `
// pebbles bedded in a road: how much of one is here, its shade
vec3 stones(vec2 p){ vec2 c=floor(p); float b=0.,s=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 q=c+vec2(i,j); float h=hubHash(q+4.1); if(h<.42) continue;
  vec2 m=q+.2+.6*vec2(hubHash(q),hubHash(q+19.)); vec2 d=p-m; float a=h*40.; d=mat2(cos(a),-sin(a),sin(a),cos(a))*d; d.x*=1.5; float v=1.-smoothstep(.12,.2,length(d)/(h*1.5)); if(v>b){ b=v; s=hubHash(q+77.); } } return vec3(b,s,0.); }
`;

const GROUND = /* glsl */ `
  if(uSquare>0.){ vec2 q=abs(vLand.xz); if(max(q.x,q.y)>250.5) discard; }
  vec2 xz=vLand.xz;
  vec4 lie=texture2D(uLie,landUv(xz)), grows=texture2D(uGrows,landUv(xz)), wear=texture2D(uWear,landUv(xz));
  float nA=hubNoise(xz*1.9), nB=hubNoise(xz*7.3), nC=hubNoise(xz*23.), nD=hubNoise(xz*61.);
  float grit=nB*.5+nC*.3+nD*.2;
  float steep=1.-vLandN.y;
  // what shows under the grass: its own colour, darker, with earth between
  vec3 grass=meadow(xz,wear.a)*mix(.62,1.05,smoothstep(30.,160.,vLandD));
  vec3 earth=mix(vec3(.115,.072,.042),vec3(.21,.145,.085),grit);
  vec3 col=mix(earth,grass,smoothstep(.03,.2,grows.a*1.2+(nB-.5)*.1+.05*(nA-.5)));
  // roads: pale packed earth, two ruts, stones, grass creeping in from the sides
  float way=lie.z+(nA-.5)*.7+(nB-.5)*.25;
  vec3 road=mix(vec3(.205,.145,.085),vec3(.33,.245,.15),hubNoise(xz*.6)*.5+grit*.6);
  road=mix(road,vec3(.13,.09,.055),smoothstep(.55,.8,hubNoise(xz*1.3+30.))*.35);
  vec3 st=stones(xz*5.3), st2=stones(xz*15.); float fine=1.-smoothstep(8.,34.,vLandD);
  road=mix(road,vec3(.36,.32,.265)*(.65+.6*st.y),st.x*(1.-smoothstep(25.,90.,vLandD))); road=mix(road,vec3(.37,.32,.25)*(.6+.7*st2.y),st2.x*fine*.8);
  // a strip of grass down the middle, where wheels and feet miss
  float strip=smoothstep(-2.05,-2.45,lie.z)*smoothstep(.3,.6,hubNoise(xz*.35+60.)); road=mix(road,grass*.9,strip*smoothstep(.25,.6,nB+.2)*.75);
  col=mix(col,road,1.-smoothstep(-.35,.35,way));
  // dug soil in ridges, stubble under the corn
  vec3 soil=mix(vec3(.075,.045,.028),vec3(.16,.1,.06),grit);
  // from far off the rows of leaves close over the soil
  soil=mix(soil,vec3(.085,.135,.032)*(.7+.6*nB),smoothstep(60.,220.,vLandD)*.62);
  col=mix(col,soil,grows.g); col=mix(col,mix(vec3(.2,.135,.06)*(.6+.6*grit),vec3(.47,.325,.105)*(.8+.25*nA+.2*nB),smoothstep(25.,150.,vLandD)),grows.r);
  col=mix(col,vec3(.09,.15,.05),wear.r*.8);
  // rock where it is too steep to hold turf
  float bed=hubNoise(vec2(vLand.y*1.7+hubNoise(xz*.3)*2.,xz.x*.07+xz.y*.06));
  vec3 rock=mix(vec3(.17,.145,.12),vec3(.39,.34,.275),bed*.7+grit*.3);
  rock=mix(rock,vec3(.12,.078,.05),smoothstep(.72,.5,vLandN.y)*(1.-smoothstep(.0,.9,hubNoise(xz*.9)))*.4);
  float bare=smoothstep(.2,.42,steep+(nB-.5)*.14);
  col=mix(col,rock,bare);
  // a crack: dark lips, then light from far below
  float lip=smoothstep(.05,.45,grows.b+(nB-.5)*.12), core=smoothstep(.6,.97,grows.b+(nC-.5)*.1)*smoothstep(.45,.9,vLandN.y)*smoothstep(1.,3.5,lie.y); lip*=smoothstep(.2,2.,lie.y);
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
    const glow = { uCrackGlow: { value: new THREE.Color(0.75, 1.75, 1.6).multiplyScalar(ctx.options.glow ?? 1) } };
    ctx.patch(mat, 'ground', (s) => {
      Object.assign(s.uniforms, maps, glow, { uSquare: { value: ctx.options.square ? 1 : 0 } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLand; varying vec3 vLandN; varying float vLandD;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand=position; vLandN=normal; vLandD=distance(position,cameraPosition);');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vLand; varying vec3 vLandN; varying float vLandD; uniform float uSquare; uniform vec3 uCrackGlow;\n${FIELD_GLSL}\n${STONES}`)
        .replace('#include <map_fragment>', GROUND)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { float e=.035; float h0=nB*.6+nC*.5;  float hx=hubNoise((xz+vec2(e,0.))*7.3)*.6+hubNoise((xz+vec2(e,0.))*23.)*.5, hz=hubNoise((xz+vec2(0.,e))*7.3)*.6+hubNoise((xz+vec2(0.,e))*23.)*.5;
            vec3 b=vec3(hx-h0,0.,hz-h0)/e*-.022*(1.-smoothstep(12.,70.,vLandD)); normal=normalize(normal+(viewMatrix*vec4(b,0.)).xyz); }`)
        .replace('#include <emissivemap_fragment>', `
          totalEmissiveRadiance+=uCrackGlow*core*(.35+.65*hubNoise(xz*.22));
          totalEmissiveRadiance+=uCrackGlow*.035*lip*(1.-core);`);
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
