import * as T from 'three';
import {EMBERBRAID,emberSeat,emberLocal,chalkBench,chalkReachSeat} from './emberbraid-fan-field.mjs';
import {groundAtWalk,hash} from './world.mjs';

const S=8917,V=chalkBench(S)-15.7,origin=emberSeat(S,V);
const h=(a,b)=>{const p=emberSeat(S+a,V+b);return groundAtWalk(p.x,p.z);};
const y=h(0,0),deckY=Math.max(...[-4.8,0,4.8].flatMap(a=>[-3.25,0,3.25].map(b=>h(a,b))))+.16;
const PILLARS=[[-4.25,-2.75],[-4.25,2.93],[0,-2.75],[2.05,2.93],[4.25,-2.75],[4.25,2.93]];
const r=(a,b)=>hash(a,b,799241),Q=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const C=s=>new T.Color(s);
const timberA=C('#4a3024'),timberB=C('#967553'),stoneA=C('#a49b82'),stoneB=C('#5c625e');
export const CHALK_WAYHOUSE={name:'Chalk Reach · Windway House',...origin,deckY};
export const chalkWayhouseNear=(x,z)=>Math.hypot(x-origin.x,z-origin.z)<710;
export const chalkWayhouseEntry=()=>{const a=chalkReachSeat(8818),b=chalkReachSeat(8855);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.05};};
export const chalkWayhouseStep=()=>emberSeat(S,V+4.32);
export const chalkWayhouseReviewTarget=()=>emberSeat(S+.68,V-1.23);
export function chalkWayhouseFloor(x,z,prior){
 const {s,v}=emberLocal(x,z),a=Math.abs(s-S),b=v-V;
 if(a<4.84&&Math.abs(b)<3.31)return Math.max(prior,deckY);
 if(a<1.78&&b>=3.31&&b<4.51)return Math.max(prior,deckY-.14);
 return prior;
}
export function chalkWayhouseClear(state,x,z){
 if(!chalkWayhouseNear(x,z)||state.y>deckY+4.45)return true;
 const {s,v}=emberLocal(x,z),a=s-S,b=v-V;
 if(Math.abs(a)>5.3||Math.abs(b)>3.65)return true;
 if(PILLARS.some(([x,z])=>Math.hypot(x-a,z-b)<.48))return false;
 if(b< -2.72&&b> -3.55&&Math.abs(a)<4.5)return false;
 return !(Math.abs(a+2.63)<1.24&&Math.abs(b+1.12)<.61);
}
function patchRoof(){
 const p=[],uv=[],color=[],indices=[],nu=68,nv=33;
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
  const u=i/nu,v=j/nv,arm=(v-.5)*2,x=(u-.5)*10.98,z=arm*3.84,
  scallop=Math.sin(Math.PI*(u*2%1))**2*arm**6*.28,tent=deckY-y+4.73-1.56*Math.abs(arm)**1.63+.18*Math.sin(u*Math.PI)+.068*Math.sin(u*28)*Math.cos(arm*6)-scallop,
  edge=.08*Math.sin(29*u+arm*3)*(Math.abs(arm)**7);
  p.push(x,tent,z+edge);uv.push(u,v);
  const a=C('#5c3422'),b=C('#a35e37'),salt=.56+.25*Math.cos(u*25+.13)+.11*Math.sin(v*22-u*7),stitch=Math.exp(-Math.pow(Math.sin(u*4*Math.PI)*13,2));
  const c=a.lerp(b,salt).lerp(C('#d6ad72'),stitch*.22);
  color.push(...c.toArray());
  if(i&&j){const o=i*(nv+1)+j,q=o-nv-1;indices.push(q-1,q,o-1,o-1,q,o);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(indices);
 g.computeVertexNormals();return g;
}
export function buildChalkWayhouse(){
 const root=new T.Group();root.name=CHALK_WAYHOUSE.name;root.position.set(origin.x,y,origin.z);root.rotation.y=EMBERBRAID.yaw;
 const L=deckY-y,parts=[[],[]],U=Q(0,1,0),unit=new T.Quaternion(),src=new T.Object3D();
 const mat=new T.MeshStandardMaterial({roughness:.94}),roofMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93});
 roofMat.onBeforeCompile=s=>{s.vertexShader='varying vec2 linenUV;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n linenUV=uv;');s.fragmentShader='varying vec2 linenUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float seam=.5+.5*cos(linenUV.x*1700.); float weft=.5+.5*sin(linenUV.y*1230.);
 diffuseColor.rgb*=.86+.14*mix(seam,weft,.72);
`);};
 const roof=new T.Mesh(patchRoof(),roofMat);roof.castShadow=true;roof.receiveShadow=true;root.add(roof);
 function put(i,x,y,z,a,b,d,c,q=unit){parts[i].push({position:Q(x,y,z),scale:Q(a,b,d),c,q:q.clone()});}
 function beam(a,b,w,d,c){
  const delta=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(U,delta.clone().normalize()),mid=a.clone().lerp(b,.5);
  put(0,mid.x,mid.y,mid.z,w,delta.length(),d,c,q);
 }
 for(let i=0;i<PILLARS.length;i++){
  const [a,b]=PILLARS[i],bottom=h(a,b)-y-.22,top=L+3.87-.3*(b<0),c=timberA.clone().lerp(timberB,.31+.28*r(i,12));
  beam(Q(a,bottom,b),Q(a+.023,top,b-.04),.22,.24,c);
  put(1,a,bottom+.20,b,.61,.43,.57,stoneA.clone().lerp(stoneB,r(i,78)*.63));
  beam(Q(a,L+2.77,b),Q(a+(a<0?.75:-.75),L+3.71,b),.09,.14,c);
  beam(Q(a,L+2.93,b),Q(a,L+3.46,b*.59),.08,.1,c);
 }
 for(const z of [-2.75,2.93])beam(Q(-4.9,L+3.51,z),Q(4.9,L+3.51,z),.17,.24,timberA);
 for(let i=0;i<13;i++){
  const x=-5.09+i*.85,roofY=L+4.72+.12*Math.sin(Math.PI*(i+.5)/13);
  for(const sign of [-1,1])beam(Q(x,roofY,0),Q(x+.025,L+3.13,sign*3.77),.085,.12,timberA.clone().lerp(timberB,.34+.36*r(i,122)));
 }
 for(let i=0;i<28;i++){
  const b=-3.18+i*.236,c=timberA.clone().lerp(timberB,.49+.38*r(i,91));
  put(0,0,L-.09,b,9.65,.18,.224,c);
 }
 put(0,0,L-.213,3.89,3.55,.14,1.24,timberB);
 for(let i=0;i<12;i++)for(let j=0;j<3;j++){
  const x=-4.2+i*.77+(j%2)*.27,low=h(x,-3.12)-y,c=stoneA.clone().lerp(stoneB,.33+.52*r(i,j));
  put(1,x,Math.max(L-.28,low)+j*.31,-3.13+(r(i,j+31)-.5)*.08,.71+.10*r(i,j+5),.37,.52,c,new T.Quaternion().setFromAxisAngle(U,(r(i,21)-.5)*.22));
 }
 for(const a of [-3.55,-1.77])for(const b of [-1.48,-.77])beam(Q(a,L,b),Q(a,L+.961,b),.11,.11,timberA);
 put(0,-2.66,L+.984,-1.12,2.13,.14,1.1,timberB);
 for(let i=0;i<5;i++)put(1,-2.94+i*.25,L+1.119,-1.21+.12*r(i,4),.19,.092,.16,stoneA.clone().lerp(stoneB,r(i,48)));
 const meshes=parts.map((items,i)=>{
  const g=i===0?new T.BoxGeometry():new T.DodecahedronGeometry(.65,0),m=new T.InstancedMesh(g,mat,items.length);
  items.forEach((v,i)=>{src.position.copy(v.position);src.scale.copy(v.scale);src.quaternion.copy(v.q);src.updateMatrix();m.setMatrixAt(i,src.matrix);m.setColorAt(i,v.c);});m.computeBoundingSphere();m.castShadow=true;m.receiveShadow=true;root.add(m);return m;
 });
 return {root,receipt:{deckY,posts:PILLARS.length,rafters:26,openFloor:true,visibleModules:3},dispose(){roof.geometry.dispose();roofMat.dispose();for(const m of meshes){m.geometry.dispose();m.dispose();}mat.dispose();}};
}
