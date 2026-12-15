import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=v=>new T.Color(v),Y=V(0,1,0);
const o=coldwaterStep(393),cedar=C('#873e31'),dark=C('#4d3b34'),copper=C('#687f68'),iron=C('#4b5559'),cream=C('#ead7ad'),stone=C('#939082');
const r=(a,b)=>{const c=Math.sin(a*54.173+b*37.618)*50949.12;return c-Math.floor(c);};
function side(d,w){
 const a=coldwaterStep(d),b=coldwaterStep(d+.32),p=coldwaterStep(d-.32),dx=b.x-p.x,dz=b.z-p.z,n=Math.hypot(dx,dz);
 const x=a.x+w*dz/n,z=a.z-w*dx/n;return V(x-o.x,groundAtWalk(x,z),z-o.z);
}
const a=side(387,-11.9),b=side(399,11.0),deck=Math.max(a.y,b.y)+5.86,len=Math.hypot(b.x-a.x,b.z-a.z);
const axis=V((b.x-a.x)/len,0,(b.z-a.z)/len),normal=V(-axis.z,0,axis.x),turn=new T.Quaternion().setFromAxisAngle(Y,Math.atan2(-axis.z,axis.x));
const p=(x,y,z)=>V(a.x+x*axis.x+z*normal.x,y,a.z+x*axis.z+z*normal.z);
const poles=[p(2.9,0,-1.64),p(2.9,0,1.64),p(len-3.1,0,-1.64),p(len-3.1,0,1.64)];
export function lowerHarborGalleryNear(x,z){return Math.hypot(x-o.x,z-o.z)<1290;}
export function lowerHarborGalleryClear(x,z){return poles.every(p=>Math.hypot(p.x+o.x-x,p.z+o.z-z)>.31);}
export function buildLowerHarborGallery(){
 const root=new T.Group(),P=[[],[]],A=[[],[]],Q=[],obj=new T.Object3D();root.position.set(o.x,0,o.z);
 function face(a,b,c,t,k=0){for(const p of [a,b,c]){P[k].push(...p.toArray());A[k].push(...t.toArray());}}
 function quad(a,b,c,d,t,k=0){face(a,b,c,t,k);face(a,c,d,t,k);}
 const box=(at,w,h,d,c,rot=turn,type=0)=>Q.push({at,w,h,d,c,rot,type});
 function beam(a,b,w,d,t){const delta=b.clone().sub(a);box(a.clone().lerp(b,.5),w,delta.length(),d,t,new T.Quaternion().setFromUnitVectors(Y,delta.normalize()));}
 for(const s of poles){
  const y=groundAtWalk(s.x+o.x,s.z+o.z);
  box(V(s.x,y+.20,s.z),1.12,1.06,1.12,stone,turn,1);
  beam(V(s.x,y+.65,s.z),V(s.x,deck+.32,s.z),.49,.46,cedar);
  const u=(s.x-a.x)*axis.x+(s.z-a.z)*axis.z;
  for(const d of [-1,1])beam(V(s.x,deck-1.27,s.z),p(u+d*2.2,deck-.35,(s.x-a.x)*normal.x+(s.z-a.z)*normal.z),.20,.24,dark);
 }
 let planks=0,panels=0;
 for(let x=0,i=0;x<len;x+=.42,i++){
  const d=Math.min(.395,len-x);
  box(p(x+d*.51,deck-.16,0),d,.23,3.30,cedar.clone().lerp(stone,.17+.24*r(i,3)));planks++;
 }
 for(const side of [-1,1]){
  for(let i=0;i<Math.floor(len/.53);i++){
   const x=i*.53;
   box(p(x,deck+.55,side*1.52),.075,.91,.10,dark);
   if(i%6===0)box(p(x,deck+.59,side*1.52),.165,1.19,.17,cedar);
  }
  for(const y of [.23,1.13])box(p(len*.50,deck+y,side*1.49),len,.13,.148,cedar);
  for(let i=0;i<7;i++){
   const x=2.4+i*(len-4.8)/6;
   box(p(x,deck+2.02,side*1.54),.243,3.96,.20,cedar);
   for(const d of [-1,1])beam(p(x,deck+3.38,side*1.53),p(x+d*.57,deck+3.88,side*1.53),.097,.11,cedar);
   if(i%2===1){
    const base=p(x,deck+3.1,side*1.44);
    const ring=(a,j)=>p(x+Math.cos(a)*(.18+.078*Math.sin(j*.42)),base.y-.81+j*.115,side*1.44+Math.sin(a)*(.18+.078*Math.sin(j*.42)));
    for(let j=0;j<8;j++)for(let k=0;k<13;k++){
     const a=k*2*Math.PI/13,b=(k+1)*2*Math.PI/13;
     quad(ring(a,j),ring(b,j),ring(b,j+1),ring(a,j+1),cream.clone().multiplyScalar(.76+.20*Math.sin(j*.393)),1);
    }
    box(p(x,deck+3.08,side*1.44),.39,.105,.36,dark);
    box(p(x,deck+2.31,side*1.44),.36,.10,.33,dark);
   }
  }
 }
 const roof=(u,v)=>{
  const d=Math.abs(2*u-1),s=Math.abs(v);
  return p(-.86+(len+1.72)*u,deck+3.82+1.81*(1-s**.81)*(1-.58*Math.max(0,d-.71))+.40*d**5*s**4,v*(2.46-.14*d**4));
 };
 for(let j=0;j<47;j++)for(let i=0;i<18;i++){
  const a=j/47,b=-1+i/9,e=(j+1)/47,f=-1+(i+1)/9;
  quad(roof(a,b),roof(e,b),roof(e,f),roof(a,f),copper.clone().lerp(stone,.12+.19*r(i,6)).multiplyScalar(.86+.22*r(j,i)));panels++;
 }
 for(const z of [-1,0,1])for(let i=0;i<31;i++){
  const a=roof(i/31,z),b=roof((i+1)/31,z);
  beam(a,b,.125,.182,z===0?iron:cedar);
  if(z!==0){
   const drop=V(0,.155,0),rib=.015;
   quad(a.clone().add(V(0,rib,0)),b.clone().add(V(0,rib,0)),b.clone().sub(drop),a.clone().sub(drop),cedar);
  }
 }
 for(const faceU of [0,1])for(let k=0;k<16;k++){
  const v=-1+k/8,a=roof(faceU,v),b=roof(faceU,v+1/8);
  quad(a,b,b.clone().add(V(0,-.17,0)),a.clone().add(V(0,-.17,0)),copper.clone().lerp(cedar,.55));
 }
 const mats=[new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89}),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),new T.MeshStandardMaterial({roughness:.80})],geos=[];
 coatFrostglassMarketWood(mats[2]);
 for(const k of [0,1]){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P[k],3)).setAttribute('color',new T.Float32BufferAttribute(A[k],3));g.computeVertexNormals();g.computeBoundingSphere();geos.push(g);
  const m=new T.Mesh(g,mats[k]);m.castShadow=k===0;m.receiveShadow=k===0;root.add(m);
 }
 const bg=new T.BoxGeometry();bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(Q,a=>a.type),1));geos.push(bg);
 const boxes=new T.InstancedMesh(bg,mats[2],Q.length);Q.forEach((p,i)=>{obj.position.copy(p.at);obj.quaternion.copy(p.rot);obj.scale.set(p.w,p.h,p.d);obj.updateMatrix();boxes.setMatrixAt(i,obj.matrix);boxes.setColorAt(i,p.c);});
 boxes.castShadow=true;boxes.receiveShadow=true;boxes.computeBoundingSphere();root.add(boxes);
 return {root,receipt:{length:Math.round(len),heightAtStreet:deck-groundAtWalk(o.x,o.z),planks,roofTiles:panels,litLanterns:6,closedEave:true,pillars:4,walkBelow:true,draws:3},dispose(){boxes.dispose();[...geos,...mats].forEach(g=>g.dispose());}};
}
