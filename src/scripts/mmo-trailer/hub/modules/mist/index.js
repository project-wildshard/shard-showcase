// What lies under the broken land: a sea of cloud, lit from below along the
// lines where the squares part. It also turns on the floor of the shared haze,
// so cliffs sink into it with no hard line. options: level (metres), glow 0..1,
// wisps: false leaves out the scraps of cloud that lean on the cliffs
import * as THREE from 'three';
import { hub } from '../../core/chunks.js';

const SEA = /* glsl */ `
float billow(vec2 p){ float s=0.,a=.55; for(int i=0;i<5;i++){ s+=a*(1.-abs(2.*hubNoise(p)-1.)); p=mat2(1.62,1.21,-1.21,1.62)*p+5.1; a*=.46; } return s; }
float sea(vec2 xz){ vec2 q=xz+vec2(uHubTime*1.6,-uHubTime*.7); float big=hubNoise(q*.0021+4.); return (billow(q*.0062)-.62)*44.+(big-.5)*40.; }
`;

export default {
  build(scene, ctx) {
    const level = ctx.options.level ?? -60;
    hub.uFloor.value.set(1, level + 42, level + 6, ctx.options.glow ?? 1.1);
    const n = 440, g = new THREE.PlaneGeometry(2, 2, n, n), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const e = (v) => (0.16 * v + 0.84 * v ** 3) * 9000; p.setXYZ(i, e(p.getX(i)), 0, -e(p.getY(i))); }
    const sea = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { uLevel: { value: level } },
      vertexShader: `varying vec3 vW; uniform float uLevel,uHubTime;
        #include <common>
        ${SEA}
        void main(){ vW=position; float d=length(position.xz); vW.y=uLevel+sea(position.xz)*(1.-.5*smoothstep(1500.,6000.,d)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
      fragmentShader: `varying vec3 vW; uniform float uHubTime;
        #include <common>
        #include <hub_pars>
        ${SEA}
        void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
          vec2 q=vW.xz; float e=5.+length(vW-uHubEye)*.006; float h=sea(q); vec3 n=normalize(vec3(h-sea(q+vec2(e,0.)),e,h-sea(q+vec2(0.,e))));
          float lit=smoothstep(-.25,.9,dot(n,uSunDir)), top=smoothstep(-24.,22.,h);
          vec3 base=hubFloorCol(vW); vec3 c=base*mix(vec3(.5,.6,.74),vec3(.92),top)+uSunCol*.24*lit*(.3+.7*top)-uSunCol*.05;
          float od=length(vW-uHubEye); vec3 d=normalize(vW-uHubEye); gl_FragColor=vec4(mix(c,hubAir(d),1.-exp(-od*.00042)),1.); }`,
    }));
    sea.frustumCulled = false; sea.name = 'mist'; scene.add(sea);
    // wisps that lean on the cliffs; each is nudged toward the lens by a different amount in every sub-sample, so it has no hard cut where it meets rock
    const r = ctx.rng('wisps'), many = 150, w = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2)), at = new Float32Array(many * 4), dice = new Float32Array(many * 4).map(() => r());
    for (let i = 0; i < many; i++) { const s = r.int(0, 3), t0 = r.range(-290, 290), t = s === 0 && Math.abs(t0) < 75 ? 75 + Math.abs(t0) * 2.8 : t0, o = r.range(252, 292), s0 = r.range(16, 40); at.set([[t, o, t, -o][s], r.range(-40, -17) + (Math.abs(t) < 50 ? -14 : 0) /* none by the north road, where the first border stands */, [-o, t, o, t][s], s0], i * 4); }
    w.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 4)); w.setAttribute('aDice', new THREE.InstancedBufferAttribute(dice, 4)); w.instanceCount = many;
    const wisps = new THREE.Mesh(w, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aAt,aDice; varying vec2 vUv; varying vec4 vD; varying vec3 vW; uniform float uHubTime,uHubSeed; void main(){ vUv=position.xy; vD=aDice; vec3 p=aAt.xyz+vec3(sin(uHubTime*.05+aDice.x*9.)*6.,sin(uHubTime*.07+aDice.y*9.)*1.5,cos(uHubTime*.05+aDice.z*9.)*6.); vW=p; vec4 q=viewMatrix*vec4(p,1.); q.xyz*=1.-(uHubSeed*1.7)*aAt.w/max(length(q.xyz),aAt.w*2.5); q.xy+=position.xy*aAt.w*vec2(1.7,.75); gl_Position=projectionMatrix*q; }`,
      fragmentShader: `varying vec2 vUv; varying vec4 vD; varying vec3 vW; uniform float uHubTime;
        #include <common>
        #include <hub_pars>
        void main(){ float n=hubFbm(vUv*vec2(2.6,1.7)+vD.xy*40.+uHubTime*.02); float d=length(vUv); float a=smoothstep(1.,.1,d+(n-.5)*1.3)*.62*smoothstep(25.,80.,length(vW-uHubEye)); if(a<.003) discard;
          vec3 c=hubFloorCol(vec3(vW.x,-60.,vW.z))*(.72+.5*n+.12*vUv.y); gl_FragColor=vec4(hubHaze(c,vec3(vW.x,20.,vW.z))*a,a); }` }));
    wisps.frustumCulled = false; wisps.renderOrder = 5; wisps.name = 'wisps'; if (ctx.options.wisps !== false) scene.add(wisps);
    return { sea };
  },
};
