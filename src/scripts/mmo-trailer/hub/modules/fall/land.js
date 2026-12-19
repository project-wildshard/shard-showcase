// The land you fall toward: frames of the shot `fall-land`, taken from where you
// are. They come finished, so each is turned back into light once, and then
// goes through the fall's air, cloud and finish like all the rest.
import * as THREE from 'three';
import { reel, texture } from '../grid/files.js';
import { finisher } from '../grid/finish.js';
import { wide } from './score.js';

export const TAKEN = { exposure: 0.69, contrast: 1.22 }; // how `fall-land` and the fall itself are developed
const FOLDER = '../../mt8/land'; // seen from the grid's layers

/** at: which frame of the land goes with frame f of this shot */
export async function photographs(ctx, at = (f) => Math.min(143, Math.max(0, Math.round(f)))) {
  const get = await reel([(f) => `${FOLDER}/${String(at(f)).padStart(5, '0')}.jpg`]), finish = finisher(TAKEN);
  const rt = new THREE.WebGLRenderTarget(2560, 1440, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const u = { tPic: { value: null }, ...finish.uniforms({ sat: 1.10, gamma: 1.12, gain: 0.97 }) }, scene = new THREE.Scene(), flat = new THREE.Camera(), matrix = new THREE.Matrix4(); let pic, last = -1;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D tPic; ${finish.glsl} void main(){ gl_FragColor=vec4(unfinish(texture2D(tPic,vUv).rgb),1.); }` })); m.frustumCulled = false; scene.add(m);
  return (f) => {
    const n = Math.round(f);
    if (n !== last && !ctx.sample) {
      const got = get(n); if (!got) throw new Error(`no land for frame ${n}: run modules/fall/make.sh`);
      last = n; pic?.dispose(); u.tPic.value = pic = texture(got[0], true);
      const c = wide(at(n)), cam = new THREE.PerspectiveCamera(c.fov, 16 / 9, 1, 9000); cam.position.set(...c.p); cam.quaternion.set(...c.q); cam.updateMatrixWorld(true); matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      const r = ctx.renderer, was = r.getRenderTarget(); r.setRenderTarget(rt); r.render(scene, flat); r.setRenderTarget(was);
    }
    return { picture: rt.texture, matrix };
  };
}
