// The sky: clear air, the sun's disc, and clouds. Drawn behind everything:
//   -1000 clear sky      -900 anything that stands between sky and clouds
//   -800 clouds          0 the world
// options: cover 0..1, drift m/s, shift [x, z] metres to move the clouds along,
// clouds: false, shadow 0..1 (how dark clouds' shadows lie on the land),
// shade: { dark: [[frame, 0..1], ...], size, at: [x, z], move: [x, z] } (those shadows
// for a shot without this module's clouds: metres, metres a second)
import { hub } from '../../core/chunks.js';
import { clouds } from './clouds.js';
import { line } from '../spirit/motion.js';

export default {
  build(scene, ctx) {
    const { THREE } = ctx;
    hub.uCloudShade.value.x = ctx.options.shadow ?? 0.5;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 vDir;
        #include <common>
        #include <hub_pars>
        void main(){ vec3 d=normalize(vDir); vec3 c=hubSkyBase(d); float s=dot(d,uSunDir);
          c+=uSunCol*(smoothstep(.99993,.99996,s)*6.); gl_FragColor=vec4(c,1.); }`,
    }));
    dome.frustumCulled = false; dome.renderOrder = -1000; dome.userData.sky = true;
    scene.add(dome);
    return { paint: ctx.options.clouds === false ? null : clouds(scene, ctx) };
  },
  update(f, ctx) { const s = ctx.options.shade; if (s) hub.uCloudShade.value.set(line(s.dark, f), 1 / s.size, ...[0, 1].map((i) => -(s.at[i] + s.move[i] * f / 30) / s.size)); ctx.parts.sky.paint?.(f); },
};
