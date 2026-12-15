import * as T from 'three';
import {hash,groundAtWalk} from './world.mjs';
import {nacreSeat,nacreLocal,NACRE} from './nacre-sound-field.mjs';
import {STAVEHAVEN,staveTraceAt} from './nacre-stavehaven-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),c=v=>new T.Color(v),rand=(a,b)=>hash(a,b,670879);
const up=V(0,1),ink=c('#3f3930'),oak=c('#8e7050'),salt=c('#a2987e'),blue=c('#376260'),clay=c('#9b5338'),khaki=c('#b8a67a'),reed=c('#9b936a');
const origin=nacreSeat(STAVEHAVEN.s,STAVEHAVEN.v),place=(s,v)=>nacreSeat(STAVEHAVEN.s+s,STAVEHAVEN.v+v);
export const staveFisheryAim=place(-143,177);
export function staveFisheryNear(x,z){
 return Math.hypot(x-staveFisheryAim.x,z-staveFisheryAim.z)<560;
}
export const staveFisherySites=[
 {x:-181,z:171,w:13,d:10,turn:-.29,h:3.8,type:'repair'},
 {x:-142,z:185,w:11,d:9,turn:.49,h:3.3,type:'loft'},
 {x:-113,z:179,w:8,d:7,turn:-.39,h:2.7,type:'store'},
 {x:-199,z:183,w:9,d:7,turn:.52,h:2.65,type:'smoke'}
];
export function buildStaveFishery(){
 const root=new T.Group(),batches=[[],[],[]],blocks=[],P=[],C=[],F=[];
 root.name='Stavehaven · slate-roof shore fishery';
 root.position.set(origin.x,0,origin.z);root.rotation.y=NACRE.yaw;
 const g0=new T.BoxGeometry(1,1,1),g1=new T.CylinderGeometry(.49,.58,1,9),g2=new T.DodecahedronGeometry(.72),geos=[g0,g1,g2];
 const tone=(a,b,x)=>a.clone().lerp(b,x), m=new T.MeshStandardMaterial({roughness:.89});
 const shell=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94});
 const bed=(x,z)=>{const p=place(x,z);return groundAtWalk(p.x,p.z);};
 const placeIn=(a,b,h,q)=>{
  const s=Math.sin(q.turn),c=Math.cos(q.turn);return V(q.x+c*a+s*b,h,q.z-s*a+c*b);
 };
 const craft=(q,i)=>{
  const ground=bed(q.x,q.z),deck=ground+.34,w=q.w*.5,d=q.d*.5,wall=q.type==='repair'?blue:q.type==='loft'?oak:q.type==='store'?salt:ink;
  const p=(x,z,y)=>placeIn(x,z,y,q);
  const plank=(x,z,y,a,b,c,col,boxIndex=0)=>{
   const rot=new T.Quaternion().setFromAxisAngle(up,q.turn);batches[boxIndex].push([p(x,z,y),V(a,b,c),rot,col]);
  };
  const beam=(a,b,r,col,index=1)=>{
   const v=b.clone().sub(a);batches[index].push([a.clone().lerp(b,.5),V(r,v.length(),r),new T.Quaternion().setFromUnitVectors(up,v.normalize()),col]);
  };
  for(let j=0;j<Math.ceil(q.w/.34);j++){
   const n=Math.ceil(q.w/.34),x=-w+(j+.5)*q.w/n;
   plank(x,0,deck-.105,q.w/n-.018,.21,q.d+.38,tone(oak,ink,.13+.49*rand(i,j)));
  }
  for(const z of [-d+.21,-d*.3,d*.26,d-.21])for(const x of [-w+.27,w-.27]){
   const a=p(x,z,0);
   beam(p(x,z,bed(a.x,a.z)-.16),p(x,z,deck+q.h*.92),.32,tone(ink,oak,.63),1);
   plank(x,z,bed(a.x,a.z)-.045,.94,.71,.86,tone(salt,ink,.32),2);
   if(q.type==='repair')beam(p(x,z,deck+q.h*.48),p(x*.7,z,deck+q.h*.96),.14,salt);
  }
  if(q.type!=='repair'){
   const n=Math.ceil(q.d/.30);
   for(let k=0;k<n;k++){
    const z=-d+(k+.5)*q.d/n;
    for(const x of [-w+.19,w-.19]){
     if(q.type==='loft'&&k>n*.25&&k<n*.46)continue;
     plank(x,z,deck+q.h*.40,.18,q.h*.84,q.d/n+.016,tone(wall,ink,.14+.25*rand(k+i,4)));
    }
   }
   for(const z of [-d+.16,d-.16])for(let k=0;k<29;k++){
    const x=-w+(k+.5)*q.w/29;
    if(z>0&&Math.abs(x)<.91)continue;
    plank(x,z,deck+q.h*.407,q.w/29+.018,q.h*.83,.18,tone(wall,khaki,.12+.30*rand(i,k)));
   }
   // Open transom and opposed bracing break the silhouette of the front wall.
   beam(p(-.98,d-.13,deck),p(-.98,d-.13,deck+q.h*.91),.19,oak,0);
   beam(p(.98,d-.13,deck),p(.98,d-.13,deck+q.h*.91),.19,oak,0);
   beam(p(-1.02,d-.12,deck+q.h*.83),p(1.02,d-.12,deck+q.h*.83),.18,oak,0);
  }
  // Add a solid substrate under the lapped roofing so the interior
  // reads as a working shed rather than a perforated matte.
  const saddle=q.type==='repair'?1.62:q.type==='store'?1.16:1.31, eave=deck+q.h;
  const roof=(x,z)=>{
   const n=Math.abs(x)/(w+.72),edge=Math.abs(z)/(d+.73);
   return eave+saddle*(1-Math.pow(n,.79))+.27*n**7+.105*Math.cos(z*.49+i)+.20*edge**6;
  };
  for(const sign of [-1,1])for(let j=0;j<9;j++){
   const a=sign*(w+.69)*j/9,b=sign*(w+.69)*(j+1)/9,k=P.length/3;
   for(const [x,z] of [[a,-d-.70],[b,-d-.70],[b,d+.70],[a,d+.70]]){
    P.push(...p(x,z,roof(x,z)-.088).toArray());C.push(...ink.toArray());
   }
   F.push(k,k+1,k+2,k,k+2,k+3);
  }
  const profile=q.type==='smoke'?clay:q.type==='repair'?blue:reed,nx=13,nz=Math.ceil((q.d+1.46)/.54);
  for(const sign of [-1,1])for(let a=0;a<nx;a++)for(let j=0;j<nz;j++){
   const x0=sign*(w+.72)*a/nx,x1=sign*(w+.72)*(a+1)/nx,s=(q.d+1.46)/nz;
   const z0=-d-.73+(j+(a%2)*.17)*s,z1=z0+s+.01;
   const k=P.length/3,material=tone(profile,ink,.15+.51*rand(a+i*31,j));
   for(const [x,z] of [[x0,z0],[x1,z0],[x1,z1],[x0,z1]]){
    const h=roof(x,z)+(rand(a*3+j,i)-.32)*.085;
    P.push(...p(x,z,h).toArray());C.push(...material.toArray());
   }
   F.push(k,k+1,k+2,k,k+2,k+3);
  }
  for(const z of [-d-.6,d+.6])for(let j=0;j<16;j++){
   const a=-w-.72+(q.w+1.44)*j/16,b=-w-.72+(q.w+1.44)*(j+1)/16;
   beam(p(a,z,roof(a,z)-.04),p(b,z,roof(b,z)-.04),.12,oak,0);
  }
  if(q.type==='repair'){
   for(let a=0;a<5;a++){
    const x=-3.55+a*.86;beam(p(x,d-.7,deck+.97),p(x,-d+.73,deck+1.12),.13,oak);
   }
  }
  if(q.type==='smoke'){
   plank(-1.66,-1.4,deck+q.h+1.12,.62,1.9,.66,salt,1);
   plank(-1.66,-1.4,deck+q.h+2.12,.81,.17,.82,ink,0);
  }
  blocks.push({...q,w:q.w*.49,d:q.d*.49});
 };
 for(const [i,q] of staveFisherySites.entries())craft(q,i);
 // The dry racks are woven across leaning uprights, with a free walking lane in front.
 const rig={x:-128,z:195,turn:.22},base=bed(rig.x,rig.z);
 for(let rail=0;rail<3;rail++){
  const p=(x,z,y)=>placeIn(x,rail*3.1+z,y,rig);
  for(const x of [-3.5,3.5]){
   const a=p(x,0,0),q=p(x*.91,0,base+3.2),b=V(a.x,bed(a.x,a.z),a.z),u=q.clone().sub(b);
   batches[1].push([b.addScaledVector(u,.5),V(.13,u.length(),.14),new T.Quaternion().setFromUnitVectors(up,u.normalize()),oak]);
  }
  for(let j=0;j<7;j++){
   const y=base+1.32+j*.228,a=p(-3.3,0,y),b=p(3.3,0,y+.11),d=b.clone().sub(a);
   batches[1].push([a.lerp(b,.5),V(.031,d.length(),.032),new T.Quaternion().setFromUnitVectors(up,d.normalize()),khaki]);
  }
 }
 const o=new T.Object3D();
 const meshes=batches.map((rows,i)=>{
  const n=new T.InstancedMesh(geos[i],m,rows.length);
  for(const [j,[v,s,r,k]] of rows.entries()){
   o.position.copy(v);o.scale.copy(s);o.quaternion.copy(r);o.updateMatrix();
   n.setMatrixAt(j,o.matrix);n.setColorAt(j,k);
  }
  n.castShadow=n.receiveShadow=true;n.computeBoundingSphere();root.add(n);return n;
 });
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 g.computeVertexNormals();g.computeBoundingSphere();
 const roof=new T.Mesh(g,shell);roof.castShadow=roof.receiveShadow=true;root.add(roof);
 return {root,receipt:{buildings:blocks.length,roofTiles:P.length/12-18*blocks.length,draws:4,workRacks:3},clear(state,x,z){
  if(Math.abs(x-staveFisheryAim.x)>105||Math.abs(z-staveFisheryAim.z)>84)return true;
  const p=nacreLocal(x,z);
  return blocks.every(q=>{
   const u=p.s-(STAVEHAVEN.s+q.x),v=p.v-(STAVEHAVEN.v+q.z),cs=Math.cos(q.turn),sn=Math.sin(q.turn),
    a=u*cs-v*sn,b=u*sn+v*cs;
   if(q.type==='repair')return Math.abs(a)<q.w-.48||Math.abs(a)>q.w+.46||Math.abs(b)>q.d+.27;
   return Math.abs(a)>q.w+.12||Math.abs(b)>q.d+.12;
  });
 },dispose(){
  for(const n of meshes)n.dispose();for(const x of [...geos,m,shell,g])x.dispose();
 }};
}
