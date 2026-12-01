import * as T from 'three';
import {seed} from '../bracken-deck/kit.mjs';

export const emitters=Object.freeze([{x:133.17,z:11.39,h:4.348},{x:137.46,z:11.39,h:4.348}]);
const fall=0.94,cycle=2.6,ringsPer=5,lanes=8,perLane=12,segments=64, V=(...a)=>new T.Vector3(...a);
const fract=x=>x-Math.floor(x);
function ribbonPacket(n){
 const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*6),3),alpha=new T.BufferAttribute(new Float32Array(n*2),1);
 p.setUsage(T.DynamicDrawUsage);alpha.setUsage(T.DynamicDrawUsage);g.setAttribute('position',p);g.setAttribute('opacity',alpha);
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'attribute float opacity; varying float a; void main(){a=opacity;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float a; uniform vec3 hue; void main(){gl_FragColor=vec4(hue,a); #include <tonemapping_fragment>\n #include <colorspace_fragment>\n }'.replace('; #include',';\n #include'),
  uniforms:{hue:{value:new T.Color('#a7c4d3')}}});
 const line=new T.LineSegments(g,m);line.frustumCulled=false;line.renderOrder=7;
 return {line,p,alpha};
}
function segment(mesh,index,a,b,A,B){
 mesh.p.setXYZ(index*2,...a);mesh.p.setXYZ(index*2+1,...b);
 mesh.alpha.setX(index*2,A);mesh.alpha.setX(index*2+1,B);
}
function drift(g,x,z,a){
 const p=new T.Mesh(new T.PlaneGeometry(4.1,.66),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{at:{value:0},ph:{value:a}},
  vertexShader:'varying vec2 uv1;void main(){uv1=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 uv1;uniform float at,ph;
 float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y);}
 void main(){vec2 p=(uv1-.5)*2.;float env=max(0.,1.-p.x*p.x-p.y*p.y);
 float q=n(uv1*vec2(5.2,6.2)-vec2(at*.36,ph))*.71+n(uv1*vec2(13.,8.)-vec2(at*.61,ph*.7))*.29;
 gl_FragColor=vec4(.48,.64,.69,env*env*max(0.,q-.22)*.24);}`
 }));
 p.position.set(x,.29,z);p.rotation.y=a*1.06;p.renderOrder=6;g.add(p);return p;
}
export function makeRunoff(toLocal){
 const group=new T.Group(),d=ribbonPacket(emitters.length*lanes*perLane),waves=ribbonPacket(emitters.length*ringsPer*segments);
 group.name='WSC-VFX-001 Leeward drain runoff';group.add(d.line,waves.line);
 const fog=[drift(group,...[toLocal(134.0,0,12.12)[0],toLocal(134.0,0,12.12)[2],.33]),
  drift(group,...[toLocal(137.46,0,12.65)[0],toLocal(137.46,0,12.65)[2],-.37])];
 let state;
 function at(seconds){
  let i=0,j=0,peak=0,low=Infinity,visible=0;
  for(const [index,e] of emitters.entries()){
   for(let l=0;l<lanes;l++)for(let k=0;k<perLane;k++){
    const h=seed(index*81+l*51+k*32),phase=fract((seconds+h*.08)/fall+(k*1.0/perLane)+l*.0163);
    const t=phase,dt=Math.min(.98,t+.021+.057*h),offset=.18*(l/(lanes-1)-.5);
    const drop=f=>toLocal(e.x+offset+f*f*(.106+.066*h),Math.max(.029,e.h*(1-f*f)),e.z+f*f*(.32+.18*h));
    const A=drop(t),B=drop(dt),op=(.18+.57*h)*Math.min(1,t*11,(1-t)*21);
    segment(d,i++,A,B,op*.19,op);peak=Math.max(peak,A[1]);low=Math.min(low,B[1]);if(op>.13)visible++;
   }
   for(let ring=0;ring<ringsPer;ring++){
    const t=fract((seconds+.29*index)/cycle+ring/ringsPer),rad=.021+t*.6;
    const p=f=>toLocal(e.x+.16+Math.cos(f)*rad*1.09,.025,e.z+.43+Math.sin(f)*rad*.84);
    for(let k=0;k<segments;k++){
     const a=k*Math.PI*2/segments;
     const gain=.48+.52*Math.sin(a+index*2.13)**2;
     segment(waves,j++,p(a),p(a+Math.PI*2/segments),gain*(1-t)**2*.65,gain*(1-t)**2*.65);
    }
   }
  }
  for(const a of [d,waves]){a.p.needsUpdate=true;a.alpha.needsUpdate=true;}
  for(const m of fog)m.material.uniforms.at.value=seconds;
  state={seconds,segments:i,waveSegments:j,visible,low,peak,checksum:[d.p.array[1],waves.p.array[0],waves.p.array[2]].map(x=>+x.toFixed(6))};
  return state;
 }
 at(0);
 return {group,at,inspect:()=>state};
}
