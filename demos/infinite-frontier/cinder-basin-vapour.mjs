import * as T from 'three';
import {cinderBasinSeat} from './cinder-basin-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const SEED=658031;
const sites=[[-123,532],[-85,593],[-62,647],[78,561],[100,627],[144,708],[-97,752],[-142,789],[89,823],[-74,872]];
export function cinderVapourSources(){
 return sites.map(([u,v],j)=>{
  const q=cinderBasinSeat(u,v),y=groundAtWalk(q.x,q.z);
  return {...q,y,seed:j,pace:.081+.057*hash(j,11,SEED),size:.82+.31*hash(j,27,SEED)};
 });
}
export function cinderVapourMotion(p,j,t){
 const start=hash(j,p.seed,SEED+1),u=((start+t*p.pace)%1+1)%1;
 const vx=18+11*hash(j,p.seed,SEED+5),vz=-9.5+13*hash(p.seed,j,SEED+23);
 const slither=5.8*Math.sin(j*.31+u*6.87+p.seed);
 const drift=p.drift??1;
 const x=p.x+(vx*u*u+u*slither)*drift,z=p.z+(vz*u+2.6*Math.sin(u*5.2+j*.88)*u)*drift;
 const y=p.y+.49+(p.plumeRise??25)*u**1.13;
 const size=(2.9+u*9.8)*p.size*(.82+.29*hash(j,9,SEED+58));
 const alpha=Math.min(1,6.2*u)*Math.pow(1-u,1.2)*(.32+.16*Math.sin(j+p.seed*.4))*(p.opacity??1);
 return {x,y,z,size,alpha,phase:p.seed*3.19+j*.91};
}
export function buildCinderVapour(config={}){
 const sources=config.sources??cinderVapourSources(),origin=config.origin??cinderBasinSeat(0,650),layers=config.layers??8,N=sources.length*layers;
 const g=new T.PlaneGeometry(1,1),ages=new Float32Array(N*2);
 g.setAttribute('cloudAge',new T.InstancedBufferAttribute(ages,2).setUsage(T.DynamicDrawUsage));
 const visibility=config.visibleRange??[360,894];
 const uniforms={cinderTime:{value:0},vapourRange:{value:new T.Vector2(...visibility)}};
 const m=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:`
  attribute vec2 cloudAge;varying vec2 vSteamUv,vSteamAge;varying float vSteamRange;
  void main(){
   vec3 g=instanceMatrix[3].xyz;
   vec4 q=viewMatrix*modelMatrix*vec4(g,1.);
   float size=length(instanceMatrix[0].xyz);
   vSteamUv=uv;vSteamAge=cloudAge;vSteamRange=-q.z;
   q.xy+=position.xy*size;
   gl_Position=projectionMatrix*q;
  }`,fragmentShader:`
  uniform float cinderTime;uniform vec2 vapourRange;varying vec2 vSteamUv,vSteamAge;varying float vSteamRange;
  float ch(vec2 u){return fract(sin(dot(u,vec2(34.673,119.331)))*4283.819);}
  float cn(vec2 u){
   vec2 a=floor(u),b=fract(u);b=b*b*(3.-2.*b);
   return mix(mix(ch(a),ch(a+vec2(1,0)),b.x),mix(ch(a+vec2(0,1)),ch(a+1.),b.x),b.y);
  }
  void main(){
   vec2 q=(vSteamUv-.5)*2.;
   float radial=dot(q,q);
   float n=.61*cn(q*2.41+vec2(vSteamAge.y,cinderTime*.32))+.26*cn(q*5.46+cinderTime*.61-vSteamAge.y*.13)+.13*cn(q*12.72+vSteamAge.y*7.);
   float boundary=exp(-radial*2.95)*(1.-smoothstep(.72,1.03,radial));
   float a=boundary*vSteamAge.x*smoothstep(.22,.79,n)*(1.-smoothstep(vapourRange.x,vapourRange.y,vSteamRange));
   vec3 ash=mix(vec3(.291,.274,.257),vec3(.571,.585,.555),smoothstep(.21,.83,n));
   gl_FragColor=vec4(ash,a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const mesh=new T.InstancedMesh(g,m,N);mesh.name=config.name??'Soft Cinder vapour layers';mesh.frustumCulled=false;mesh.renderOrder=11;mesh.position.set(origin.x,0,origin.z);
 const o=new T.Object3D(),motion={tick:0,highest:0,first:null};
 function update(t){
  let i=0,max=0;uniforms.cinderTime.value=t;
  for(const src of sources)for(let j=0;j<layers;j++){
   const p=cinderVapourMotion(src,j,t);
   o.position.set(p.x-origin.x,p.y,p.z-origin.z);o.scale.setScalar(p.size);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);
   ages[i*2]=p.alpha;ages[i*2+1]=p.phase;max=Math.max(max,p.y-src.y);
   if(i===0)motion.first={x:p.x,y:p.y,z:p.z};
   i++;
  }
  g.attributes.cloudAge.needsUpdate=true;mesh.instanceMatrix.needsUpdate=true;motion.tick=t;motion.highest=max;
 }
 update(0);
 return {root:mesh,update,status:()=>({...motion,sources:sources.length,layers:N,batches:1}),dispose(){mesh.dispose();g.dispose();m.dispose();}};
}
