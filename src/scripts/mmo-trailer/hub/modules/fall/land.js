// The land you fall toward: frames of the shot `fall-land`, taken from where you
// are. They come finished, so each is turned back into light once, and then
// goes through the fall's air, cloud and finish like all the rest.
import * as THREE from 'three';
import { reel, texture } from '../grid/files.js';
import { finisher } from '../grid/finish.js';
import { wide } from './score.js';

export const TAKEN = { exposure: 0.69, contrast: 1.22 }; // how `fall-land` and the fall itself are developed
const FOLDER = '../../mt8/land', ROADS = '../../mt8/roads'; // seen from the grid's layers: `fall-land` and `fall-roads`

/** at: which frame of the land goes with frame f of this shot; roads: how far it has gone over to the land with roads, 0 to 1 */
export async function photographs(ctx, at = (f) => Math.min(143, Math.max(0, Math.round(f))), roads = () => 0) {
  const of = (folder) => (f) => `${folder}/${String(at(f)).padStart(5, '0')}.jpg`, before = await reel([of(FOLDER)], (f) => roads(f) >= 1), after = await reel([of(ROADS)], (f) => roads(f) <= 0), finish = finisher(TAKEN);
  const rt = new THREE.WebGLRenderTarget(2560, 1440, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const u = { tPic: { value: null }, tRoads: { value: null }, uRoads: { value: 0 }, ...finish.uniforms({ sat: 1.10, gamma: 1.12, gain: 0.97 }) }, scene = new THREE.Scene(), flat = new THREE.Camera(), matrix = new THREE.Matrix4(); let pics = [], last = -1;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D tPic,tRoads; uniform float uRoads; ${finish.glsl} void main(){ vec3 c=vec3(0.); if(uRoads<1.) c+=(1.-uRoads)*unfinish(texture2D(tPic,vUv).rgb); if(uRoads>0.) c+=uRoads*unfinish(texture2D(tRoads,vUv).rgb); gl_FragColor=vec4(c,1.); }` })); m.frustumCulled = false; scene.add(m);
  return (f) => {
    const n = Math.round(f);
    if (n !== last && !ctx.sample) {
      const k = roads(n), got = [k < 1 && before(n), k > 0 && after(n)]; if ((k < 1 && !got[0]) || (k > 0 && !got[1])) throw new Error(`no land for frame ${n}: run modules/fall/make.sh`);
      last = n; for (const t of pics) t.dispose(); pics = got.filter(Boolean).map((g) => texture(g[0], true)); u.uRoads.value = k; u.tPic.value = k < 1 ? pics[0] : null; u.tRoads.value = k > 0 ? pics.at(-1) : null;
      const c = wide(at(n)), cam = new THREE.PerspectiveCamera(c.fov, 16 / 9, 1, 9000); cam.position.set(...c.p); cam.quaternion.set(...c.q); cam.updateMatrixWorld(true); matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      const r = ctx.renderer, was = r.getRenderTarget(); r.setRenderTarget(rt); r.render(scene, flat); r.setRenderTarget(was);
    }
    return { picture: rt.texture, matrix };
  };
}
