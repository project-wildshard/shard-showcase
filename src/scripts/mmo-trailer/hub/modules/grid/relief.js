// A quick stand-in for a recorded zone: its top view laid over its heights.
// Good for finding a path (option relief: true), and the fallback for a room
// that will not record.
import * as THREE from 'three';
import { LAYERS, picture, texture } from './files.js';
import { HALF } from './zones.js';

void LAYERS;
export async function relief(root, Z, land, finish) {
  const image = await picture(`top/${Z.zone}/played/00000.jpg`), n = 250, g = new THREE.PlaneGeometry(500, 500, n, n).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv, c = land.camera, t = Math.tan(c.fov * Math.PI / 360);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = land.at(x * 0.998, z * 0.998), h = Number.isNaN(y) ? -400 : y; p.setY(i, h);
    uv.setXY(i, x / (c.p[1] - h) / t * 9 / 16 * 0.5 + 0.5, -z / (c.p[1] - h) / t * 0.5 + 0.5);
  }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { tA: { value: texture(image, true) }, ...finish.uniforms(Z) },
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec2 vUv; varying vec3 vW; uniform sampler2D tA;
      #include <common>
      #include <hub_pars>
      ${finish.glsl}
      void main(){ if(vW.y<-160.) discard; if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } gl_FragColor=vec4(hubHaze(unfinish(texture2D(tA,vUv).rgb),vW),1.); }` }));
  m.position.set(Z.centre[0], 0, Z.centre[1]); m.frustumCulled = false; m.name = Z.zone; root.add(m); void HALF;
}
