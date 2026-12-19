// Grass, corn and flowers over the whole square: real blades, near to far.
// Each kind is drawn in rings round the lens; a blade belongs to one ring, and
// the line between rings is blurred by the sub-samples, so nothing pops.
// option square: true, for a shot with the roads: it thins out between the square
// and the kerb, and leaves the turn-ins free.
import * as THREE from 'three';
import { FIELD_GLSL, HALF, REACH, fields, sample } from '../../core/fields.js';
import { heightAt } from '../../core/ground.js';
import { plant } from '../trees/index.js';
import { SHAPES } from './plants.js';

// want: GLSL that sets H (metres tall) and D (share that grows), from grows/wear/lie
const KINDS = [
  { name: 'grass', shapes: 'grass', rings: [0, 13, 42, 140, 480], tile: [3, 8, 24, 60], per: [620, 190, 34, 5], meadow: 1, lean: 0.55, sway: 1, trans: 0.6,
    want: 'H=grows.a*1.2; D=smoothstep(.02,.11,H); H*=mix(1.,.5+1.*hubNoise(xz*.62+2.),smoothstep(.12,.45,H));', has: (x, z) => sample('grows', 3, x, z) > 0.02 },
  { name: 'seed', shapes: 'seed', rings: [0, 12, 38, 110], tile: [6, 12, 24], per: [16, 8, 2.2], meadow: 0, lean: 0.5, sway: 1.25, trans: 0.8,
    want: 'float q=grows.a*1.2; H=q*1.25+.12; D=smoothstep(.3,.62,q)*max(smoothstep(.25,.6,hubNoise(xz*.23+7.)),smoothstep(.62,.72,q));', has: (x, z) => sample('grows', 3, x, z) > 0.2 },
  { name: 'plume', shapes: 'plume', rings: [0, 14, 60], tile: [6, 12], per: [17, 8], meadow: 0, lean: 0.62, sway: 1.35, trans: 0.6,
    want: 'float q=grows.a*1.2; H=q*1.3+.1; D=smoothstep(.5,.66,q)*smoothstep(.5,.66,hubNoise(xz*.31+31.));', has: (x, z) => sample('grows', 3, x, z) > 0.38 },
  { name: 'wheat', shapes: 'wheat', rings: [0, 10, 34, 120, 480], tile: [4, 8, 24, 60], per: [230, 95, 16, 3], meadow: 0, lean: 0.16, sway: 0.62, trans: 0.5,
    want: 'H=.86+.16*hubNoise(xz*.35); D=smoothstep(.35,.75,grows.r);', has: (x, z) => sample('grows', 0, x, z) > 0.2 },
  ...[['poppy', 1.6, 0.36, 'smoothstep(.56,.72,hubNoise(xz*.11+21.))'], ['daisy', 5, 0.24, 'smoothstep(.5,.7,hubNoise(xz*.13+5.))'],
    ['blue', 2.2, 0.36, 'smoothstep(.55,.72,hubNoise(xz*.12+51.))'], ['butter', 5, 0.28, 'smoothstep(.5,.68,hubNoise(xz*.1+83.))']].map(([name, per, h, patch]) => ({
    name, shapes: name, rings: [0, 16, 60, 230], tile: [6, 12, 40], per: [per, per * 0.9, per * 0.55], meadow: 0, lean: 0.25, sway: 0.9, trans: 0.7,
    want: `float q=grows.a*1.2; H=max(${h.toFixed(2)},q*.92); D=wear.b*${patch}*smoothstep(.08,.2,q)*(1.-smoothstep(.9,1.2,grows.r+grows.g));`,
    has: (x, z) => sample('grows', 3, x, z) > 0.05 && sample('wear', 2, x, z) > 0.1 })),
  { name: 'flax', shapes: 'flax', rings: [0, 14, 50, 300], tile: [4, 8, 24], per: [110, 60, 16], meadow: 0, lean: 0.2, sway: 0.8, trans: 0.7,
    want: 'H=.5+.14*hubNoise(xz*.6); D=smoothstep(.4,.8,wear.r);', has: (x, z) => sample('wear', 0, x, z) > 0.2 },
];

const VERT = (k) => /* glsl */ `
attribute vec4 aRoot,aDice; attribute float rise;
uniform vec4 uRing; uniform float uTile,uSquare; uniform float uHubSeed;
varying vec3 vTone; varying float vAo;
#include <hub_wind>
${FIELD_GLSL}
vec3 gPos; vec3 gNor;
void grow(){
  vec3 home=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; vec2 xz=home.xz+aRoot.xy*uTile;
  vec4 lie=textureLod(uLie,landUv(xz),0.), grows=textureLod(uGrows,landUv(xz),0.), wear=textureLod(uWear,landUv(xz),0.);
  float H=0.,D=0.; ${k.want}
  if(uSquare>0.){ vec2 q=abs(xz); float far=max(q.x,q.y); D*=(1.-smoothstep(251.,264.,far+8.*(hubNoise(xz*.3)-.5)))*(far>248.?step(8.6,min(q.x,q.y)):1.); }
  vec3 root=vec3(xz.x,lie.x-.015,xz.y);
  float dist=distance(root,uEyeAt), j=.82+.36*fract(aDice.w+uHubSeed);
  if(aDice.x>D||dist<uRing.x*j||dist>=uRing.y*j){ gPos=vec3(0.,-1e4,0.); gNor=vec3(0.,1.,0.); vTone=vec3(0.); vAo=1.; return; }
  // tufts: blades near one middle share their height, hue and the way they fall
  vec2 cg=xz*1.55, ci=floor(cg); float best=9.; vec2 mid=vec2(0.),who=vec2(0.);
  for(int b=-1;b<=1;b++) for(int a=-1;a<=1;a++){ vec2 c=ci+vec2(a,b); vec2 m=c+vec2(hubHash(c),hubHash(c+19.7)); float d=distance(m,cg); if(d<best){ best=d; mid=m; who=c; } }
  float tuft=hubHash(who+3.3);
  float h=H*(.5+.75*aRoot.z)*(.72+.56*tuft);
  float turn=aRoot.w*6.2832;
  vec2 out2=cg-mid; vec2 fall=normalize(vec2(cos(turn),sin(turn))*.9+out2*1.6+uHubWind.xy*.5);
  float len=${k.lean.toFixed(2)}*(.35+1.1*aDice.y);
  vec2 sway=hubSway(root,aDice.z)*${k.sway.toFixed(2)}*(.55+.45*smoothstep(0.,.8,H));
  vec2 bend=fall*len+sway; float bl=length(bend); bend*=min(1.,1.15/max(bl,1e-3)); bl=min(bl,1.15);
  float t=position.y;
  vec3 mid3=vec3(bend.x*t*t,t*(1.-.38*bl*bl*t),bend.y*t*t)*h;
  vec3 tang=normalize(vec3(2.*bend.x*t,1.-.76*bl*bl*t,2.*bend.y*t));
  vec2 f2=normalize(fall+vec2(cos(turn*3.),sin(turn*3.))*.8); vec3 side=vec3(-f2.y,0.,f2.x); vec3 front=normalize(cross(side,tang));
  // never thinner than a good part of a pixel, or far blades crawl
  float fat=max(1.,dist*uRing.z/max(abs(position.x)+abs(position.z),.0008));
  fat=abs(position.x)+abs(position.z)>.0001?min(fat,4.):1.;
  gPos=root+mid3+(side*position.x+front*position.z)*fat+tang*rise;
  vec3 flat3=normalize(side*normal.x+front*normal.z+tang*normal.y*.4);
  if(dot(flat3,normalize(uEyeAt-gPos))<0.) flat3=-flat3;
  gNor=normalize(mix(flat3,vec3(0.,1.,0.),${k.meadow ? '.62' : '.4'})+vec3(bend.x,0.,bend.y)*.25);
  vAo=mix(.2,1.,smoothstep(0.,.75,t+rise*3.))*mix(1.,.72,lie.w);
  vec3 tone=color;
  ${k.meadow ? `vec3 m=meadow(xz,wear.a); m=mix(m,m*vec3(1.9,1.4,.8),aDice.z*aDice.z*.8); m=mix(m,vec3(.34,.27,.1),step(.955-.1*wear.a,aDice.y)*.8);
    tone=m*color*(.84+.34*tuft); tone=mix(tone,tone*vec3(1.35,1.25,1.05)+.012,smoothstep(.45,1.2,hubGust(root.xz))*t*.7);` : 'tone*=.78+.44*aDice.z;'}
  vTone=tone;
}
`;

export default {
  build(scene, ctx) {
    plant(ctx);
    const maps = fields(), eye = { value: new THREE.Vector3() }, tall = ctx.options.only;
    const rings = [];
    for (const k of KINDS) {
      if (tall && !tall.includes(k.name)) continue;
      const r = ctx.rng('grow-' + k.name);
      SHAPES[k.shapes].forEach((shape, level) => {
        const size = k.tile[level], count = Math.round(k.per[level] * size * size);
        const root = new Float32Array(count * 4).map(() => r()), dice = new Float32Array(count * 4).map(() => r());
        const geo = shape.geometry({ root: new THREE.InstancedBufferAttribute(root, 4), dice: new THREE.InstancedBufferAttribute(dice, 4) }, count, size);
        const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: k.meadow ? 0.62 : 0.75 });
        Object.assign(mat.defines, { HUB_NOFLIP: '', HUB_TRANS: k.trans.toFixed(2), HUB_AO: 'vAo' });
        const near = k.rings[level], far = k.rings[level + 1];
        ctx.patch(mat, `grow-${k.name}`, (s) => {
          Object.assign(s.uniforms, maps, { uEyeAt: eye, uRing: { value: new THREE.Vector4(near ? near : -1, far, 0.00016, 0) }, uTile: { value: size }, uSquare: { value: ctx.options.square ? 1 : 0 } });
          s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 color; uniform vec3 uEyeAt;\n${VERT(k)}`)
            .replace('#include <beginnormal_vertex>', 'grow(); vec3 objectNormal=gNor;')
            .replace('#include <begin_vertex>', 'vec3 transformed=gPos-(modelMatrix*vec4(0.,0.,0.,1.)).xyz;');
          s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTone; varying float vAo;')
            .replace('#include <map_fragment>', 'diffuseColor.rgb=vTone;');
        });
        const tiles = [], n = Math.ceil(REACH / size);
        for (let j = -n; j < n; j++) for (let i = -n; i < n; i++) {
          let any = false;
          const q = Math.max(3, Math.ceil(size / 4));
          for (let b = 0; b <= q && !any; b++) for (let a = 0; a <= q && !any; a++) any = k.has((i + a / q) * size, (j + b / q) * size);
          if (!any) continue;
          const x = (i + 0.5) * size, z = (j + 0.5) * size;
          tiles.push({ x: i * size, z: j * size, y: Math.abs(x) < HALF && Math.abs(z) < HALF ? heightAt(x, z) : 0 });
        }
        rings.push({ k, level, near, far, size, geo, mat, tiles, pool: [], group: scene, cast: level < (k.rings.length > 4 ? 2 : 2) });
      });
    }
    ctx.log(`grass: ${rings.map((q) => q.tiles.length).join(' ')} tiles`);
    return { rings, eye };
  },
  update(f, ctx) {
    const { rings, eye } = ctx.parts.grass, p = ctx.camera(f).p;
    eye.value.copy(p);
    if (ctx.sample) return;
    for (const g of rings) {
      const reach = g.size * 0.75; let n = 0;
      for (const t of g.tiles) {
        const d = Math.hypot(t.x + g.size / 2 - p.x, t.y - p.y, t.z + g.size / 2 - p.z);
        if (d > g.far * 1.2 + reach || d < g.near * 0.8 - reach) continue;
        let m = g.pool[n];
        if (!m) { m = g.pool[n] = new THREE.Mesh(g.geo, g.mat); m.castShadow = g.cast; m.userData.nearOnly = true; g.group.add(m); }
        m.position.set(t.x, t.y, t.z); m.visible = true; n++;
      }
      for (let i = n; i < g.pool.length; i++) g.pool[i].visible = false;
    }
  },
};
