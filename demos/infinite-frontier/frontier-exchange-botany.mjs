import * as T from 'three';
import {groundAtWalk,WATER,hash} from './world.mjs';
import {marketWorld,marketGround} from './frontier-market-field.mjs';
export const marketGreens=[
 ['#728a88','#a8a383','#85815d'],
 ['#617767','#8b8e58','#93866b'],
 ['#567660','#829964','#a69868'],
 ['#706b65','#879784','#9f8355']
];
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z);
const tau=2*Math.PI;
function botanics(variant){
 const P=[],F=[],N=[],col=[];
 function face(A,B,D,c){
  const n=B.clone().sub(A).cross(D.clone().sub(A)).normalize();
  const i=P.length/3;P.push(...A.toArray(),...B.toArray(),...D.toArray());N.push(...n.toArray(),...n.toArray(),...n.toArray());col.push(c,c+.06,c-.04);F.push(i,i+1,i+2);
 }
 const leaves=variant===0?26:variant===1?19:14;
 for(let j=0;j<leaves;j++){
  const a=j*2.399963,up=.45+.31*Math.cos(j*5.14),w=variant===0?.106:variant===1?.061:.086;
  const r=.29+.47*hash(j,variant,71267),base=.06+.26*hash(variant,j,9817),len=variant===0?1.16:variant===1?1.38:.84;
  const angle=V(Math.sin(a),0,Math.cos(a)),width=V(angle.z,0,-angle.x);
  let A,B,M;
  for(let k=0;k<=6;k++){
   const t=k/6,tip=(1.-t)**.68,spread=variant===0?.48:variant===1?.88:.62;
   const stem=angle.clone().multiplyScalar((base+spread*t**1.61)*r);
   stem.y=t*len*up-.095*t*t*t*(variant===0?.8:1.7);stem.x+=.17*t*t*(variant===2?1.1:.9);
   const wr=(.34+.61*Math.sin(t*Math.PI))*tip*w;
   const L=stem.clone().addScaledVector(width,wr),R=stem.clone().addScaledVector(width,-wr),S=stem.clone().add(V(0,wr*.36,0));
   if(k){
    const tint=.69+.27*t+.14*hash(j,k,9983);
    face(A,L,S,tint);face(A,S,M,tint);face(M,S,R,tint*.86);face(M,R,B,tint*.86);
   }
   A=L;B=R;M=S;
  }
 }
 return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
 .setAttribute('normal',new T.Float32BufferAttribute(N,3)).setAttribute('color',
    new T.Float32BufferAttribute(col.flatMap(v=>[v*.92,v,v*.96]),3)).setIndex(F);
}
const leaves=[0,1,2].map(botanics);
const mats=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
const stoneMaterial=new T.MeshStandardMaterial({roughness:.91});
const stones=new T.IcosahedronGeometry(1,1);
function roadDistance(road,x,z){
 let min=Infinity;
 for(let i=1;i<(road?.points.length??0);i++){
  const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dz=b.z-a.z;
  const t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));
  min=Math.min(min,Math.hypot(a.x+t*dx-x,a.z+t*dz-z));
 }
 return min;
}
export function exchangePlantSeats(m,road){
 const bins=[[],[],[],[]];
 for(let k=0;k<658;k++){
  const t=hash(m.seed,k,907123),f=hash(k,m.seed,98267),pocket=k>=586;
  const v=pocket?-81+(k-586>>1)*2.28+(t-.5)*3.1:-120+306*t;
  const u=pocket?(k%2?1:-1)*(5.9+19*f):(f-.5)*272;
  const h=(i)=>hash(k,m.seed,i);
  const a=m.kind===1?.81:.54,b=3*Math.sin(v*.033)+9*Math.sin(v*.018+m.seed*.006);
  const wash=Math.abs(u-b),thickness=.58+.42*Math.sin(v*.077+u*.017);
  const clump=Math.sin(u*.084+13.8*Math.sin(v*.023))*.42+.30*Math.cos(v*.112-u*.062);
  if((!pocket&&h(13)>.56+clump*.46&&wash>36*thickness)||wash<6.6&&v<27&&v>-28)continue;
  if(Math.abs(u)<15.4&&v>-14.5&&v<27.8)continue;
  if(Math.abs(u)<4.4&&v< -14.5&&v> -23.5)continue;
  const g=marketGround(m,u,v),diff=Math.max(Math.abs(marketGround(m,u+1.4,v)-g),Math.abs(marketGround(m,u,v+1.4)-g));
  if(g<WATER+.60||diff>.47)continue;
  const set=(k+m.kind)%4,K=h(14)<.16?3:set===3?0:set;
  if(K===1&&h(9)>a&&wash>18)continue;
  const p=marketWorld(m,u,v);if(roadDistance(road,p.x,p.z)<3.45)continue;
  bins[K].push({...p,y:g,yaw:h(17)*tau,colour:h(19),size:.38+1.3*h(28)**1.6});
 }
 return bins;
}
export function buildExchangeBotany(m,road){
 const root=new T.Group();root.name=m.name+' · weathered washes and rooted edge plants';
 const bins=exchangePlantSeats(m,road),obj=new T.Object3D();
 const batches=bins.map((points,i)=>{
  const mesh=new T.InstancedMesh(leaves[i]??stones,i===3?stoneMaterial:mats,points.length);
  const base=C(i===3?['#9b9a94','#9e8568','#838977','#8b827e'][m.kind]:marketGreens[m.kind][i]);
  mesh.name=i===3?'Fluvial pebbles':'Wild scrub '+i;
  points.forEach((p,j)=>{
   obj.position.set(p.x,p.y+(i===3?-.17*p.size:.025),p.z);
   obj.rotation.set(.16*Math.sin(p.yaw),p.yaw,.08*Math.sin(j*2.93));
   const q=p.size,u=1.3+.2*p.colour;
   obj.scale.set(q*u,(i===3?.48:.78+.51*p.colour)*q,q*(i===3?.66:1.0));obj.updateMatrix();
   mesh.setMatrixAt(j,obj.matrix);mesh.setColorAt(j,base.clone().multiplyScalar(.77+.44*p.colour));
  });
  mesh.computeBoundingSphere();mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;
 });
 return {root,status:{roots:bins.reduce((a,b)=>a+b.length,0),leafTypes:3,batches:4},dispose(){batches.forEach(m=>m.dispose());}};
}
