// The first border, seen from far off: the wall of light across the north road
// where the next shot (border-1, ../../../lap) goes through it. option door:
// [from, to], the frames over which it comes up.
import * as THREE from 'three';
import { smooth } from '../../core/rng.js';

const AT = [0, -225], TINT = [0.22, 0.86, 0.92], HIGH = 15, WIDE = 46;
export function door(root, ctx, [from, to]) {
  const u = { uOn: { value: 0 }, uTint: { value: new THREE.Vector3(...TINT) } };
  const g = new THREE.PlaneGeometry(WIDE, HIGH * 1.25).translate(AT[0], HIGH * 0.625 - 0.2, AT[1]);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uOn,uHubTime; uniform vec3 uTint;
      #include <common>
      void main(){ vec2 p=vec2((vUv.x-.5)*${WIDE}.,vUv.y*${(HIGH * 1.25).toFixed(2)}); float ray=.55+.75*hubNoise(vec2(p.x*.9,uHubTime*.5))*hubNoise(vec2(p.x*.23+7.,uHubTime*.3+3.));
        float up=smoothstep(${HIGH}.,2.,p.y+4.*hubNoise(vec2(p.x*.5,uHubTime*.7))), side=smoothstep(${WIDE / 2}.,9.,abs(p.x)), foot=exp(-p.y*1.1);
        float a=up*side*ray; gl_FragColor=vec4((uTint*a*1.7+vec3(.8,1.,1.)*(foot*side*1.8+a*a*.5))*uOn,min(a*.45,.6)*uOn); }` }));
  m.renderOrder = 7; m.name = 'door'; m.frustumCulled = false; root.add(m);
  return (f) => { u.uOn.value = smooth(from, to, f); m.visible = f > from; };
}
