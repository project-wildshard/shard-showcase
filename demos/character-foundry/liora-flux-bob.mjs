// One original root-to-tip sheet for Liora. Coordinates follow the
// sampled scalp into the fall; no crown dome sits over a second shell.
import * as T from 'three';
const TAU=2*Math.PI,V=()=>new T.Vector3(),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=T.MathUtils.lerp,sm=T.MathUtils.smoothstep;
const wrap=x=>x-Math.floor(x),around=x=>wrap(x+.5)-.5,g=(x,w)=>Math.exp(-((x/w)**2));
function sample(cap,u,v){
 const x=wrap(u)*64,y=clamp(v,0,.999999)*40,i=Math.floor(x),j=Math.floor(y),n=j*65+i;
 const interp=a=>V().fromBufferAttribute(a,n).lerp(V().fromBufferAttribute(a,n+1),x-i).lerp(V().fromBufferAttribute(a,n+65).lerp(V().fromBufferAttribute(a,n+66),x-i),y-j);
 return {point:interp(cap.attributes.position),out:interp(cap.attributes.normal).normalize()};
}
export function fluxPart(t){return .906+.063*Math.sin(2.03*t)-.024*t;}
function cut(u){
 const a=TAU*u,s=Math.sin(a),c=Math.cos(a),back=Math.max(0,-c);
 const mass=sm(Math.abs(around(u)),.085,.188);
 const tuck=g(around(u-.206),.060);
 const fringe=g(around(u+.083),.058);
 return {a,s,c,mass,tuck,fringe,back,length:(.117+.053*back-.040*tuck+.013*Math.sin(6*a+.81))*mass+.023*fringe+.0031};
}
export function fluxPoint(cap,u,t){
 u=wrap(u);
 const {s,c,mass,tuck,fringe,back,length}=cut(u);
 const root=mix(.77,.43,mass);
 const leave=.28*mass+.044*(1-mass);
 const profile=(v,bellT)=>{
  const q=around(u-fluxPart(bellT)),part=g(q,.0135),near=g(q+.031,.036);
  const {point,out}=sample(cap,u,v);
  const wave=.00071*Math.cos(19*TAU*u+4.1*bellT+.37*Math.sin(TAU*u))*Math.sin(Math.PI*bellT)**1.45;
  const swell=(.0032+.0016*near-.00220*part)*Math.sin(Math.PI*bellT)**.71+.00115+wave;
  return point.addScaledVector(out,swell);
 };
 if(t<=root)return profile(mix(.995,leave,t/root),t);
 // Continue the measured scalp tangent into the fall with one cubic
 // curve. The change of silhouette can't create a second jetted edge.
 const f=(t-root)/(1-root),P=profile(leave,root);
 const Q=profile(leave+.020,root-.012);
 const tangent=P.clone().sub(Q).normalize();
 const H=profile(.019,root);
 const E=H.clone().add(new T.Vector3(s*(.009-.021*tuck)+.0034*mass*Math.sin(aShift(u)),
    -length+mass*(.0021*Math.sin(16*TAU*u)+.0024*Math.sin(29*TAU*u-.8)),c*(.007-.020*tuck)-.010*mass));
 const d=P.distanceTo(E),A=P.clone().addScaledVector(tangent,d*.34);
 const B=E.clone().add(new T.Vector3(s*.010*mass,d*.29,.0033*mass*c));
 const p=new T.CubicBezierCurve3(P,A,B,E).getPoint(f);
 // Clear the anatomical pinna locally rather than displaying its tip
 // through the opaque sides. The front and rear silhouettes stay put.
 const ear=(g(around(u-.245),.069)+g(around(u-.754),.069))*g(p.y+.009,.032);
 p.x+=s*.0102*ear*sm(f,0,.36);
 const ripple=mass*sm(f,.42,1)*(.00073*Math.sin(21*TAU*u)+.00042*Math.cos(39*TAU*u+4.7*f));
 p.x+=s*ripple;p.z+=c*ripple;

 return p;
}
function aShift(u){return TAU*(2*u+.82);}
export function addFluxBob(head,cap,hue=0){
 const nu=162,nv=92,p=[],uv=[],idx=[];
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  const u=i/nu,t=j/nv,pt=fluxPoint(cap,u,t);
  p.push(...pt.toArray());uv.push(u,t);
  if(i&&j){const k=j*(nu+1)+i;idx.push(k-nu-2,k-1,k-nu-1,k-nu-1,k-1,k);}
 }
 const geom=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.computeVertexNormals();
 const n=geom.attributes.normal;
 for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,w=V().fromBufferAttribute(n,a).add(V().fromBufferAttribute(n,b)).normalize();n.setXYZ(a,...w.toArray());n.setXYZ(b,...w.toArray());}
 const palette=[0x38251e,0x60402d,0x8d5d37,0x77706b,0x342731];
 const m=new T.MeshPhysicalMaterial({color:palette[hue]??palette[0],side:T.DoubleSide,roughness:.73,specularIntensity:.17,metalness:0,anisotropy:.19,sheen:.13,sheenColor:0x776556,sheenRoughness:.84,envMapIntensity:.34,alphaToCoverage:true,alphaTest:.31});
 m.customProgramCacheKey=()=>'liora-flux-bob-roots-v1';
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 flowChart;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nflowChart=uv;');
  sh.fragmentShader='varying vec2 flowChart;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float u=flowChart.x,t=flowChart.y;
   float cr=.906+.063*sin(2.03*t)-.024*t;
   float q=fract(u-cr+.5)-.5;
   float grainUV=u*401.+1.74*sin(t*7.2+17.3*u)+.44*sin(t*21.+27.*u);
   float alias=1.-smoothstep(.21,1.15,fwidth(grainUV));
   float grain=mix(.5,.5+.5*cos(6.283185*grainUV),alias);
   float wide=.5+.5*cos(6.283185*(u*37.+.4*sin(t*6.2+u*12.)));
   diffuseColor.rgb*=.79+.161*grain+.12*wide;
   float reveal=exp(-pow(q/.007,2.))*(1.-smoothstep(.34,.60,t))*smoothstep(.045,.14,t);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.17,.133),reveal*.41);
   float fineBoundary=.983+.011*cos(6.283185*grainUV);
   diffuseColor.a*=1.-smoothstep(fineBoundary-.023,fineBoundary+.012,t);
  `);
 };
 const hair=new T.Mesh(geom,m);hair.name='Liora / Flux bob integrated cut';hair.frustumCulled=false;head.add(hair);
 const rest=Float32Array.from(p),position=geom.attributes.position,lanes=Array.from({length:nu+1},(_,i)=>cut(i/nu).mass);
 head.userData.fitGroom=(phase,walk)=>{
  for(let j=Math.ceil(nv*.64);j<=nv;j++){
   const t=j/nv;
   for(let i=0;i<=nu;i++){
    const u=i/nu,k=j*(nu+1)+i,a=3*k,extent=lanes[i]*sm(t,.63,1)**1.45*(walk?.007:.001);
    position.setXYZ(k,rest[a]+extent*Math.sin(phase-.7*u)*.65,rest[a+1]+extent*.15*Math.cos(phase*1.4+u),rest[a+2]+extent*Math.sin(phase+.56-1.7*u));
   }
  }
  position.needsUpdate=true;
 };
 return hair;
}
