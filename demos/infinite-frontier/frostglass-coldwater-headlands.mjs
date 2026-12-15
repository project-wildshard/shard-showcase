import * as T from 'three';
import {groundAtWalk} from './world.mjs';
import {FROSTGLASS,frostglassSeat,frostglassLocal} from './frostglass-inlet-field.mjs';
const groups=[
 // Untouched space between the two breakwater fingers frames the sea lane.
 [550,-673,27,22,34,-.52],[535,-690,23,18,30,.27],[569,-654,14,16,16,.66],
 [519,-657,22,18,23,-.19],[584,-675,9.0,13,10,.84],[511,-680,15,18,16,.58],
 [753,-651,22,17,38,-.49],[775,-662,27,21,49,.44],[757,-684,22,15,32,-.72],
 [790,-640,14,18,22,.36],[728,-652,10,9,9,-.28],[805,-663,23,18,31,.49],
 [767,-630,12,10,14,-.39],[786,-623,15,10,17,.48],
 [558,-634,12,13,7,.81],[605,-649,6,8,5,.24],[717,-645,7,10,5,.42],
 [744,-617,9,11,8,.44]
].map(([s,v,a,b,h,spin],i)=>({s,v:v+(i<6?96:89),a,b,h,spin}));
export const FROST_HEADLANDS=Object.freeze(groups);
export function coldwaterHeadlandsNear(x,z){
 const p=frostglassLocal(x,z);return Math.hypot(p.s-659,p.v+665)<1170;
}
export function coldwaterHeadlandsClear(x,z){
 const p=frostglassLocal(x,z);
 if(p.s<482||p.s>840||p.v< -639||p.v> -499)return true;
 for(const g of groups){
  const u=p.s-g.s,v=p.v-g.v,co=Math.cos(g.spin),si=Math.sin(g.spin);
  if(Math.hypot((co*u+si*v)/g.a,(-si*u+co*v)/g.b)<.86)return false;
 }
 return true;
}

const risk=(i,k)=>{const s=Math.sin(i*98.31+k*26.759)*54821.9363;return s-Math.floor(s);};
const TAU=Math.PI*2,lo='#29363a',hi='#78817b',cool='#40535a',ivory='#bca882',iron='#623d33';
export function buildColdwaterHeadlands(){
 const origin=frostglassSeat(650,-668);
 const meshGroup=new T.Group(),pos=[],tints=[];
 meshGroup.position.set(origin.x,0,origin.z);meshGroup.rotation.y=FROSTGLASS.yaw;
 const emit=(a,b,c,tint)=>{
  for(const p of [a,b,c]){pos.push(...p.xyz);const col=tint.clone().multiplyScalar(.87+.19*p.jit);tints.push(...col.toArray());}
 };
 const ribs=[[-.12,1],[.055,1.01],[.16,.97],[.195,1.00],[.32,.95],[.362,.95],[.48,.89],[.52,.87],[.60,.86],[.639,.84],[.77,.69],[.82,.68],[.90,.60],[.98,.40],[1.015,.22]];
 groups.forEach((g,idx)=>{
  const p=frostglassSeat(g.s,g.v),base=Math.min(7,groundAtWalk(p.x,p.z))-4.2;
  const n=9+idx%4,TiltX=(risk(idx,34)-.5)*g.a*.46,TiltZ=(risk(idx,71)-.5)*g.b*.55;
  const rot=Math.cos(g.spin),si=Math.sin(g.spin),angles=Array.from({length:n},(_,j)=>j*TAU/n+.095*(risk(idx,j)-.5));
  const rings=ribs.map(([y,r],j)=>angles.map((theta,k)=>{
   const crimp=.71+.26*risk(k+33,idx)+.18*Math.sin(theta*3+idx*.82);
   const curl=theta+.053*Math.sin(j*.66+idx*.51);
   const u=Math.cos(curl)*r*crimp*g.a,v=Math.sin(curl)*r*crimp*g.b;
   const plinth=(.055+.09*risk(idx,k+36))*g.h*Math.sin(theta+.77*idx);
   const lift=base+g.h*(y+.055*(risk(idx+j,k)-.5))+plinth;
   return {xyz:[g.s-650+u*rot-v*si+TiltX*y,lift,g.v+668+u*si+v*rot+TiltZ*y],jit:risk(j+17,k+idx*.2)};
  }));
  for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++){
   const r=risk(idx+37,k+1),w=risk(j,idx+k),z=rings[j],u=rings[j+1],a=z[k],b=z[(k+1)%n],c=u[(k+1)%n],d=u[k];
   let c2=new T.Color(lo).lerp(new T.Color(j<=2?cool:hi),.33+.48*r+.17*w);
   if(j===3||j===8||j===11)c2.lerp(new T.Color(ivory),.25+.20*w);
   if(j===1||j===6||r<.22)c2.lerp(new T.Color(iron),.21+.25*w);
   if(j===2||j===9)c2.multiplyScalar(.86);
   emit(a,b,c,c2);emit(a,c,d,c2.clone().multiplyScalar(.91+.16*w));
  }
  const top=rings.at(-1),cap={xyz:[g.s-650+TiltX,base+g.h*1.02,g.v+668+TiltZ],jit:.5};
  for(let k=0;k<n;k++)emit(top[k],top[(k+1)%n],cap,new T.Color(hi).lerp(new T.Color(ivory),.22));
 });
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setAttribute('color',new T.Float32BufferAttribute(tints,3));
 geom.computeVertexNormals();
 // Smooth within adjoining fracture facets, preserving the large cuts.
 const p0=geom.attributes.position,n0=geom.attributes.normal,bank=new Map(),keys=[];
 for(let j=0;j<n0.count;j++){
  const key=[p0.getX(j),p0.getY(j),p0.getZ(j)].map(x=>x.toFixed(4)).join(':');
  const n=new T.Vector3().fromBufferAttribute(n0,j),a=bank.get(key)??[];
  a.push(n);bank.set(key,a);keys.push([key,n]);
 }
 for(let j=0;j<keys.length;j++){
  const [k,old]=keys[j],v=new T.Vector3();for(const n of bank.get(k))if(old.dot(n)>.49)v.add(n);
  if(v.lengthSq()>.01)old.lerp(v.normalize(),.82).normalize();
  n0.setXYZ(j,old.x,old.y,old.z);
 }
 n0.needsUpdate=true;geom.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 cWaterStone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n cWaterStone=position;');
  shader.fragmentShader='varying vec3 cWaterStone;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {
    vec3 p=cWaterStone;
    float ripple=.5+.5*sin(p.y*2.26-p.x*.82+p.z*.64+1.2*sin(p.y*.73+p.z*.77));
    float feldspar=.5+.5*sin(p.x*6.7+p.y*5.4)*cos(p.y*6.81-p.z*4.71);
    float fracture=.5+.5*sin(p.y*.49-p.x*.32+p.z*.91+1.6*sin(p.x*.57));
    float pix=max(length(dFdx(p)),length(dFdy(p)));
    feldspar=mix(feldspar,.5,smoothstep(.11,.48,pix));
    float grain=.84+.13*ripple+.115*feldspar+.06*fracture;
    diffuseColor.rgb*=grain;
    float lowest=1.-smoothstep(7.2,10.9,p.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.57,.69,.67),lowest*.72);
   }`);
 };
 mat.customProgramCacheKey=()=> 'coldwater-sanded-slate-v2';
 const rock=new T.Mesh(geom,mat);rock.name='Cut Coldwater headlands';rock.castShadow=true;rock.receiveShadow=false;
 meshGroup.add(rock);
 return {root:meshGroup,receipt:{ribs:groups.length,triangles:pos.length/9,mainHeads:2,draws:1},dispose(){geom.dispose();mat.dispose();}};
}
