// The border between two worlds: a line of light along the road's middle, and a
// sheet that stands on it, thin and clear, the land behind it sharp.
// options of `world`: border: { tint, power, high }; where and when from the
// sheet's change.
import * as THREE from 'three';

export function border(root, ctx) {
  const C = ctx.options.sheet.change, o = { tint: [0.4, 0.95, 1.25], power: 1, high: 26, ...ctx.options.border }, [x, z] = C.at;
  const u = { uHit: { value: -1 }, uTint: { value: new THREE.Vector3(...o.tint).multiplyScalar(o.power) }, uAt: { value: new THREE.Vector3(x, 0.02, z) } };
  const g = new THREE.PlaneGeometry(500, 60, 1, 1).translate(x, 29.9, z), m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vW; uniform float uHit,uHubTime; uniform vec3 uTint,uAt;
      #include <common>
      #include <hub_pars>
      void main(){ vec2 p=vW.xy-uAt.xy; float a=abs(p.x), on=smoothstep(250.,215.,a), far=length(vW-uHubEye), slant=abs(normalize(vW-uHubEye).z); // seen along, its length adds up: it is kept as clear as from the front
        float foot=exp(-max(p.y,0.)*16.), low=exp(-max(p.y,0.)*.5), up=smoothstep(${o.high.toFixed(1)},0.,p.y);
        float ray=hubNoise(vec2(p.x*1.1,uHubTime*.9))*hubNoise(vec2(p.x*.31+5.,uHubTime*.5+p.y*.05)), thin=pow(1.-abs(2.*hubNoise(vec2(p.x*.5+uHubTime*.15,p.y*.16-uHubTime*.7))-1.),14.);
        float l=(foot*1.3+low*(.10*ray)+up*(.002+.02*ray+.05*thin))*on*mix(.35,1.,smoothstep(.0,.35,slant));
        if(uHit>=0.){ float w=uHit*42.; l+=(foot*2.2+low*.5)*exp(-pow((a-w)/(1.+uHit*9.),2.))*exp(-uHit*3.)*on; } // where he went through, it runs away along the line
        l*=smoothstep(.3,3.,far); gl_FragColor=vec4(uTint*l+vec3(.5,.6,.6)*l*l*.35,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 6; m.name = 'world-border'; root.add(m);
  return (f) => { const a = (f - C.frame) / 30; u.uHit.value = a > -0.02 && a < 1.4 ? Math.max(a, 0) : -1; };
}
