// Geese between the lens and the land: the one thing in the wide view whose
// size everybody knows. option birds: [{ at: [x, y, z], go: [x, z] m/s, count }],
// places on frame 0 of the shot. Drawn at twice a goose, to be seen at all.
import * as THREE from 'three';

export function birds(root, ctx, flocks) {
  const r = ctx.rng('geese'), total = flocks.reduce((n, f) => n + f.count, 0), at = new Float32Array(total * 3), go = new Float32Array(total * 2), dice = new Float32Array(total * 2).map(() => r()); let k = 0;
  for (const f of flocks) {
    const l = Math.hypot(...f.go), ux = f.go[0] / l, uz = f.go[1] / l;
    for (let i = 0; i < f.count; i++, k++) { // a skein: two uneven arms behind a leader
      const arm = i % 3 === 0 ? -1 : 1, n = Math.ceil(i / 2), back = n * 4.4 + r.range(-0.9, 0.9), side = arm * n * 3.6 + r.range(-0.9, 0.9);
      at.set([f.at[0] - ux * back - uz * side, f.at[1] + r.range(-0.8, 0.8) - n * 0.15, f.at[2] - uz * back + ux * side], k * 3); go.set(f.go, k * 2);
    }
  }
  const b = new THREE.BufferGeometry(); // along x: a long neck, a body; wings out along z in two joints
  b.setAttribute('position', new THREE.Float32BufferAttribute([0.75, 0, 0, -0.5, 0, 0.1, -0.5, 0, -0.1, 0.22, 0, 0, -0.16, 0, 0, 0.06, 0, 0.55, -0.16, 0, 0, -0.14, 0, 0.5, 0.06, 0, 0.55, 0.06, 0, 0.55, -0.14, 0, 0.5, -0.2, 0, 1.05, 0.22, 0, 0, -0.16, 0, 0, 0.06, 0, -0.55, -0.16, 0, 0, -0.14, 0, -0.5, 0.06, 0, -0.55, 0.06, 0, -0.55, -0.14, 0, -0.5, -0.2, 0, -1.05], 3));
  const g = new THREE.InstancedBufferGeometry().copy(b); g.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 3)); g.setAttribute('aGo', new THREE.InstancedBufferAttribute(go, 2)); g.setAttribute('aDice', new THREE.InstancedBufferAttribute(dice, 2)); g.instanceCount = total;
  const u = { uSec: { value: 0 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: u,
    vertexShader: `attribute vec3 aAt; attribute vec2 aGo,aDice; varying float vLit; uniform float uSec;
      void main(){ vec3 f=normalize(vec3(aGo.x,0.,aGo.y)), s=vec3(-f.z,0.,f.x); float beat=uSec*(15.+3.*aDice.x)+aDice.y*6.28, w=abs(position.z), glide=smoothstep(-.7,-.2,sin(uSec*.8+aDice.y*9.));
        float lift=(sin(beat)*min(w,.55)*.75+sin(beat-.9)*max(w-.55,0.)*1.3)*glide+w*.1;
        vec3 p=aAt+vec3(aGo.x,0.,aGo.y)*uSec+vec3(0.,sin(uSec*1.3+aDice.x*9.)*.5,0.)+(f*position.x+s*position.z+vec3(0.,lift,0.))*2.; vLit=.5+.5*cos(beat)*step(.2,w); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying float vLit;
      #include <common>
      #include <hub_pars>
      void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } gl_FragColor=vec4(mix(vec3(.10,.10,.12),vec3(.55,.53,.5),vLit*.5),1.); }` }));
  m.frustumCulled = false; m.name = 'geese'; root.add(m);
  return (f) => { u.uSec.value = f / 30; };
}
