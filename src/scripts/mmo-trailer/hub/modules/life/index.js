// Things that move in the air: smoke from chimneys, birds, butterflies and
// the seeds and dust that hang in sunlight near the lens.
import * as THREE from 'three';
import { PLACES, heightAt } from '../../core/ground.js';

export default {
  build(scene, ctx) {
    const r = ctx.rng('life'), out = {};
    // smoke: soft puffs that rise, lean with the wind and thin out
    const at = ctx.parts.village?.chimneys ?? [], per = 46, n = at.length * per, g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
    const from = new Float32Array(n * 4), dice = new Float32Array(n * 4); let o = 0;
    at.forEach((p, i) => { for (let k = 0; k < per; k++, o++) { from.set([p.x, p.y, p.z, i % 5 === 3 ? 0 : 0.6 + 0.6 * ((i * 0.37) % 1)], o * 4); dice.set([(k + r()) / per, r(), r(), r()], o * 4); } });
    g.setAttribute('aFrom', new THREE.InstancedBufferAttribute(from, 4)); g.setAttribute('aDice', new THREE.InstancedBufferAttribute(dice, 4)); g.instanceCount = n;
    const smoke = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aFrom,aDice; varying vec2 vUv; varying float vA; varying float vS;
        #include <common>
        #include <hub_wind>
        void main(){ float life=fract(aDice.x+uHubTime*.045), age=life*13.; vUv=position.xy; vS=aDice.y*50.;
          vec3 p=aFrom.xyz; p.y+=age*.95-.02*age*age; vec2 w=uHubWind.xy*(.1+.62*smoothstep(0.,10.,age))*age; p.xz+=w; float c=1.6*smoothstep(0.,9.,age);
          p.xz+=c*vec2(sin(age*.55+aDice.z*2.+uHubTime*.12),cos(age*.45+aDice.w*2.+uHubTime*.1))*.5; float s=.16+age*.155*(.8+.5*aDice.z);
          vA=aFrom.w*smoothstep(0.,.04,life)*pow(1.-life,1.6)*.34; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,
      fragmentShader: `varying vec2 vUv; varying float vA; varying float vS;
        #include <common>
        #include <hub_pars>
        void main(){ float d=length(vUv); float n=hubFbm(vUv*1.7+vS); float a=vA*smoothstep(1.,.15,d+ (n-.5)*1.1); if(a<.002) discard;
          vec3 c=(uSunCol*.16*(.75+.5*n)+mix(uHorizon,uZenith,.4)*.5); vec3 q=hubHaze(c,hubWorldPos()); gl_FragColor=vec4(q*a,a); }`,
    }));
    smoke.frustumCulled = false; smoke.name = 'smoke'; if (n) scene.add(smoke);

    // birds: two flocks wheeling over the village, wings beating
    const bird = new THREE.BufferGeometry(); bird.setAttribute('position', new THREE.Float32BufferAttribute([0.32, 0, 0, -0.3, 0, 0.06, -0.3, 0, -0.06, 0.1, 0, 0, -0.12, 0, 0, -0.02, 0, 0.5, 0.1, 0, 0, -0.12, 0, 0, -0.02, 0, -0.5, -0.02, 0, 0.5, -0.12, 0, 0, -0.22, 0, 0.95, -0.02, 0, -0.5, -0.12, 0, 0, -0.22, 0, -0.95], 3)); bird.computeVertexNormals();
    const bg = new THREE.InstancedBufferGeometry().copy(bird), nb = 46, bd = new Float32Array(nb * 4).map(() => r()); bg.setAttribute('aDice', new THREE.InstancedBufferAttribute(bd, 4)); bg.instanceCount = nb;
    const birds = new THREE.Mesh(bg, new THREE.ShaderMaterial({ side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aDice; uniform float uHubTime; void main(){ bool far=aDice.w>.6; float a=uHubTime*(far?.11:.17)+aDice.x*(far?1.1:1.6); float R=(far?95.:48.)+aDice.y*16.; vec3 c=far?vec3(60.,46.,-40.):vec3(-12.,27.,4.);
        vec3 p=c+vec3(cos(a)*R,(aDice.z-.5)*11.+sin(a*3.+aDice.y*6.)*2.,sin(a)*R*.7); vec3 f=normalize(vec3(-sin(a),.0,cos(a)*.7)),s=normalize(cross(f,vec3(0.,1.,0.))); float beat=sin(uHubTime*(13.+aDice.y*4.)+aDice.x*40.)*smoothstep(-.4,.3,sin(uHubTime*.9+aDice.z*20.));
        float w=abs(position.z); vec3 q=p+(f*position.x+normalize(s+vec3(0.,.25,0.))*position.z+vec3(0.,1.,0.)*w*(beat*.75+.12))*.62; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,
      fragmentShader: `#include <common>
        #include <hub_pars>
        void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } gl_FragColor=vec4(hubHaze(vec3(.06,.055,.06),hubWorldPos()),1.); }` }));
    birds.frustumCulled = false; birds.name = 'birds'; scene.add(birds);

    // butterflies over the flowers, by the way in and where you wake
    const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.02, 0, 0.032, -0.004, 0, 0.026, 0, 0, 0, -0.004, 0, 0.026, -0.02, 0, 0.018, 0, 0, 0, 0.02, 0, -0.032, -0.004, 0, -0.026, 0, 0, 0, -0.004, 0, -0.026, -0.02, 0, -0.018], 3)); wing.computeVertexNormals();
    const wg = new THREE.InstancedBufferGeometry().copy(wing), nw = 90, wf = new Float32Array(nw * 4), wd = new Float32Array(nw * 4).map(() => r());
    for (let i = 0; i < nw; i++) { const p = i < 46 ? [PLACES.waking[0] + r.range(-9, 12), PLACES.waking[1] + r.range(-12, 6)] : (() => { const q = r.pick(PLACES.walkIn); return [q[0] + r.range(-6, 6), q[1] + r.range(-6, 6)]; })(); wf.set([p[0], heightAt(...p) + r.range(0.6, 1.5), p[1], r()], i * 4); }
    wg.setAttribute('aFrom', new THREE.InstancedBufferAttribute(wf, 4)); wg.setAttribute('aDice', new THREE.InstancedBufferAttribute(wd, 4)); wg.instanceCount = nw;
    const flies = new THREE.Mesh(wg, new THREE.ShaderMaterial({ side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aFrom,aDice; uniform float uHubTime; varying vec3 vC; void main(){ float t=uHubTime*.5+aDice.x*50.; vec3 p=aFrom.xyz+vec3(sin(t*1.3)+.5*sin(t*3.1),.35*sin(t*2.7)+.12*sin(t*9.),cos(t*1.1)+.5*cos(t*2.6))*.8; float a=t*1.3+aDice.y*6.; float flap=sin(uHubTime*(38.+aDice.z*10.)+aDice.w*9.); vec3 q=vec3(position.x,abs(position.z)*flap*1.6,position.z*(1.-.4*abs(flap)))*(1.+.5*aDice.w);
        q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz; vC=aDice.z<.4?vec3(.95,.9,.8):aDice.z<.7?vec3(.95,.55,.1):vec3(.25,.4,.95); gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.); }`,
      fragmentShader: `varying vec3 vC;
        #include <common>
        #include <hub_pars>
        void main(){ if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; } gl_FragColor=vec4(vC*(uSunCol*.22+.25),1.); }` }));
    flies.frustumCulled = false; flies.name = 'butterflies'; scene.add(flies);

    // motes: lit most when they are between the lens and the sun
    const mg = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2)), nm = 520; mg.setAttribute('aDice', new THREE.InstancedBufferAttribute(new Float32Array(nm * 4).map(() => r()), 4)); mg.instanceCount = nm;
    const motes = new THREE.Mesh(mg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, uniforms: { uAmount: { value: ctx.options.motes ?? 1 } },
      vertexShader: `attribute vec4 aDice; varying vec2 vUv; varying float vA; uniform float uAmount;
        #include <common>
        #include <hub_wind>
        uniform vec3 uHubEye,uSunDir; void main(){ vUv=position.xy; vec3 box=vec3(16.,5.,16.); vec3 p=aDice.xyz*box+vec3(uHubWind.x*uHubTime*.35,sin(uHubTime*.4+aDice.w*30.)*.25,uHubWind.y*uHubTime*.35); p.xz+=.2*vec2(sin(uHubTime*.7+aDice.w*50.),cos(uHubTime*.6+aDice.w*40.));
          p=mod(p-uHubEye+box*.5,box)-box*.5+uHubEye; vec3 v=p-uHubEye; float d=length(v); float b=pow(max(dot(v/d,uSunDir),0.),3.); vA=uAmount*(.08+.9*b)*smoothstep(.8,2.2,d)*smoothstep(8.,5.,d); vec4 q=viewMatrix*vec4(p,1.); q.xy+=position.xy*(.0016+.0022*aDice.w); gl_Position=projectionMatrix*q; }`,
      fragmentShader: 'varying vec2 vUv; varying float vA; void main(){ gl_FragColor=vec4(vec3(1.,.9,.7)*vA*smoothstep(1.,.2,length(vUv)),1.); }' }));
    motes.frustumCulled = false; motes.name = 'motes'; scene.add(motes);
    // these shaders read the shared clock, wind and eye by name
    for (const m of [smoke, birds, flies, motes]) m.castShadow = false;
    return out;
  },
};
