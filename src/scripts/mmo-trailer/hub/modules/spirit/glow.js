// The light a spirit throws on the ground it stands on: soft and round. It is
// added to what is there; `cover` lets it hide a little too, for a layer, whose
// clear parts cannot carry light.
import * as THREE from 'three';
import { OVER, RECIPE } from './look.js';

/** a patch of the land round (x, z), reach metres each way, that lies on it */
export class Pool {
  constructor(root, heightAt, { reach = 1.6, cells = 20, lift = 0.02, cover = 0, warm = 0.6 } = {}) {
    this.heightAt = heightAt; this.reach = reach; this.lift = lift; const g = new THREE.PlaneGeometry(2, 2, cells, cells); this.flat = g.attributes.position.array.slice();
    this.U = { uGlow_: { value: 1 }, uWarm: { value: warm }, uCover: { value: cover } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.U, ...OVER, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -60,
      vertexShader: 'varying vec2 vC; void main(){ vC=uv*2.-1.; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
      fragmentShader: `#include <common>
        #include <hub_pars>
        varying vec2 vC; uniform float uGlow_,uWarm,uCover; ${RECIPE}
        void main(){ if(uHubPass!=0) discard; float d=length(vC); float g=(exp(-d*d*9.)*.8+exp(-d*3.2)*.5)*smoothstep(1.,.55,d); gl_FragColor=vec4(mix(S_pale,S_warm,uWarm)*g*uGlow_,min(1.,g*uGlow_)*uCover); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 96; root.add(this.mesh);
  }
  update(x, z, glow) {
    this.U.uGlow_.value = glow; const p = this.mesh.geometry.attributes.position, f = this.flat;
    for (let i = 0; i < p.count; i++) { const a = x + f[i * 3] * this.reach, b = z + f[i * 3 + 1] * this.reach; p.setXYZ(i, a, this.heightAt(a, b) + this.lift, b); } p.needsUpdate = true;
  }
}
