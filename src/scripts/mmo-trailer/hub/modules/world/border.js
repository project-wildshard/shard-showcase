// The border between two worlds: a sheet of light across the road, thin and
// clear, the land behind it sharp. It runs on along the whole gap, fainter.
// options of `world`: border: { tint, power, high }; where and when from the
// sheet's change.
import * as THREE from 'three';
import { smooth } from '../../core/rng.js';

export function border(root, ctx) {
  const S = ctx.options.sheet, C = S.change, o = { tint: [0.4, 0.95, 1.25], power: 1, high: 60, ...ctx.options.border }, [x, z] = C.at, t = (z - S.road.from[2]) / (S.road.to[2] - S.road.from[2]), y = S.road.from[1] + (S.road.to[1] - S.road.from[1]) * t;
  const u = { uHit: { value: -1 }, uTint: { value: new THREE.Vector3(...o.tint).multiplyScalar(o.power) }, uAt: { value: new THREE.Vector3(x, y, z) }, uHalf: { value: S.road.half } };
  const g = new THREE.PlaneGeometry(560, 140, 1, 1).translate(x, y + 30, z), m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vW; uniform float uHit,uHalf,uHubTime; uniform vec3 uTint,uAt;
      #include <common>
      #include <hub_pars>
      void main(){ vec2 p=vW.xy-uAt.xy; float a=abs(p.x), on=smoothstep(uHalf+2.,uHalf-3.,a), far=length(vW-uHubEye);
        float foot=exp(-abs(p.y)*7.)*on, low=exp(-max(p.y,0.)*.55)*on, up=smoothstep(${o.high.toFixed(1)},0.,p.y)*smoothstep(-70.,-5.,p.y);
        float n=hubNoise(vec2(p.x*1.7,uHubTime*.9)), ray=n*hubNoise(vec2(p.x*.45+5.,uHubTime*.5+p.y*.05)), thin=pow(1.-abs(2.*hubNoise(vec2(p.x*.9+uHubTime*.15,p.y*.16-uHubTime*.7))-1.),14.);
        float l=foot*1.1+low*(.015+.17*ray)+up*(.006+.02*ray+.05*thin*smoothstep(14.,0.,p.y));
        float edge=exp(-abs(a-uHalf-.2)*2.2)*smoothstep(16.,0.,p.y)*step(0.,p.y+1.)*.26; l+=edge;
        if(uHit>=0.){ float r=length(p-vec2(0.,1.1)), w=uHit*26.; l+=exp(-pow((r-w)/(.25+uHit*2.2),2.))*.8*exp(-uHit*5.)+exp(-r*r*.9)*.7*exp(-uHit*12.); }
        l*=smoothstep(.3,3.,far); gl_FragColor=vec4(uTint*l+vec3(.5,.6,.6)*l*l*.35,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 6; m.name = 'world-border'; root.add(m); void smooth;
  return (f) => { const a = (f - C.frame) / 30; u.uHit.value = a > -0.02 && a < 1.4 ? Math.max(a, 0) : -1; };
}
