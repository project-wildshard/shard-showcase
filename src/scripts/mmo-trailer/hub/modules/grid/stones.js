// The elder's nine stones become the nine squares. The table was drawn first,
// as a shot of its own (shots/grid-table.js), by a lens that is this one made
// 3,515.6 times smaller, so every stone lies on its land to the pixel. Here its
// pictures are laid over the land and burn away: each square from its middle
// outward, the village first, then the slab between and round them.
import * as THREE from 'three';
import { STONES } from '../people/score.js';
import { smooth } from '../../core/rng.js';
import { reel, texture } from './files.js';
import { PITCH } from './zones.js';

/** the frame each square starts to open, and how long that takes; from LAST on the table is gone */
export const OPEN = { village: 18, side: 27, corner: 36, long: 30, slab: 54, slabLong: 26 };
/** how much of the light in the gaps is the signs' own colours; it ends as the village's teal */
export const SIGNS = { value: 0 };
export const LAST = OPEN.slab + OPEN.slabLong + 1;

export async function stones(root, ctx, finish, take) {
  const pad = (f) => String(f).padStart(5, '0'), get = await reel([(f) => `${take}/table/${pad(f + 125)}.jpg`], (f) => f >= LAST);
  const colour = Array.from({ length: 9 }, () => new THREE.Vector3()), start = new Float32Array(9);
  for (const s of STONES) { const k = (s.cell[1] + 1) * 3 + s.cell[0] + 1, n = Math.abs(s.cell[0]) + Math.abs(s.cell[1]); colour[k].set(...s.color); start[k] = [OPEN.village, OPEN.side, OPEN.corner][n]; }
  const u = { tTable: { value: null }, uCol: { value: colour }, uFront: { value: new Float32Array(9) }, uHeat: { value: new Float32Array(9) }, uSlab: { value: 0 }, ...finish.uniforms({}) };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D tTable; uniform vec3 uCol[9]; uniform float uFront[9],uHeat[9],uSlab;
      #include <common>
      #include <hub_pars>
      ${finish.glsl}
      void main(){ vec4 e=uHubInvProj*vec4(gl_FragCoord.xy/uHubRes*2.-1.,.5,1.); vec3 ray=(uHubCamWorld*vec4(e.xyz/e.w,0.)).xyz; vec2 q=uHubEye.xz-ray.xz*uHubEye.y/ray.y;
        vec2 c=clamp(floor(q/${PITCH}+.5),-1.,1.), l=q-c*${PITCH}; int k=int(c.y+1.)*3+int(c.x+1.);
        float n=hubFbm(q*.018+7.), n2=hubFbm(q*.06+3.); vec2 o=max(abs(l)-250.,0.); float out1=length(o);
        vec3 col=uCol[k], stone=unfinish(texture2D(tTable,vUv).rgb);
        // how far the front has passed this point, in metres: on a square from its middle, on the slab from the squares' edges
        float d=length(l)*.75+max(abs(l.x),abs(l.y))*.25+(n-.5)*150.+(n2-.5)*50., past=uFront[k]-d, slab=uSlab-out1-(n-.5)*(40.+out1*.5)-(n2-.5)*16.;
        float on=smoothstep(6.,-2.,out1), p=mix(slab,past,on), wide=mix(22.+.10*out1,11.,on);
        float a=smoothstep(wide,-wide*.4,p);
        // the sign flares just ahead of the front; the front itself is a thin bright line
        float ahead=exp(-max(-p,0.)/60.)*step(0.,-p+wide)*mix(smoothstep(2.,46.,out1),smoothstep(-2.,-34.,max(abs(l.x),abs(l.y))-250.),on), line=exp(-p*p/(wide*wide*.35));
        vec3 hot=mix(vec3(.55,1.2,1.15),col,max(on,smoothstep(70.,10.,out1)*.8)); float heat=mix(uSlab>0.?.5:0.,uHeat[k],on);
        vec3 c3=stone*(1.+ahead*heat*1.2)+hot*ahead*heat*.35; vec3 glow=hot*line*heat*mix(.5,2.6,on)+vec3(1.)*line*line*heat*on*1.1;
        gl_FragColor=vec4(c3*a+glow,a); }` }));
  m.frustumCulled = false; m.renderOrder = 60; m.name = 'stones'; root.add(m);
  let pic = null;
  return (f) => {
    for (let k = 0; k < 9; k++) { const t = (f - start[k]) / OPEN.long; u.uFront.value[k] = t <= 0 ? -90 : -90 + 520 * (0.35 * t + 0.65 * t * t); u.uHeat.value[k] = smooth(-0.35, 0.1, t) * (1 - smooth(0.95, 1.25, t)); }
    SIGNS.value = 1 - smooth(70, 150, f);
    const s = (f - OPEN.slab) / OPEN.slabLong; u.uSlab.value = s <= 0 ? -80 * (1 + Math.min(1, -s)) : -80 + 100 * s + 2900 * s ** 2.4;
    if (ctx.sample) return;
    const got = get(Math.round(f)); m.visible = Boolean(got); if (!got) return;
    pic?.dispose(); pic = texture(got[0], true); u.tTable.value = pic;
  };
}
