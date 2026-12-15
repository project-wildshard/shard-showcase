import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {RUSTSPAN,rustDeck,rustSeat} from './emberbraid-rustspan-field.mjs';
const C=s=>new T.Color(s),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),UP=V(0,1),R=(a,b)=>hash(a,b,15331);
const ink=C('#654a3a'),rust=C('#a86e51'),sand=C('#cfac81'),edge=C('#d7b68e'),iron=C('#5b5850');
export function buildEmberRustspan(){
 const root=new T.Group(),rocks=[],beams=[],P=[],COL=[],F=[];
 root.name='Emberbraid · Rustspan masonry above the channel';root.position.set(RUSTSPAN.x,0,RUSTSPAN.z);root.rotation.y=RUSTSPAN.yaw;
 const block=new T.BoxGeometry(1,1,1),stone=new T.DodecahedronGeometry(.65,0),railGeo=new T.CylinderGeometry(.47,.59,1,9),world=V(),g=new T.Object3D();
 const mat=new T.MeshStandardMaterial({roughness:.94}),c=()=>new T.Quaternion();
 const tint=(i,j)=>rust.clone().lerp(sand,R(i,j)*.70).lerp(ink,.25*R(j,i));
 const air=(x,z)=>{const q=rustSeat(x,z);return groundAtWalk(q.x,q.z);};
 function soil(a,z,h,wh,d,col,ang=0){
  rocks.push([V(a,h,z),V(...wh,d),col,c().setFromAxisAngle(UP,ang)]);
 }
 for(let j=0;j<163;j++){
  const d=198/163,z=-99+(j+.5)*d,k=rustDeck(z);
  for(let i=0;i<7;i++){
   const a=-3.04+(i+.5)*6.08/7,col=tint(i,j).lerp(edge,.35);
   soil(a,z,k-.16,[.83,.34],d-.019,col,.025*(R(i,j)-.5));
  }
 }
 const supports=[-76,-45.5,-15.1,15.1,45.5,76];
 for(const [k,z] of supports.entries()){
  const y=air(0,z),foot=Math.min(y-.35,7.1);
  const end=rustDeck(z)-.3;
  for(let i=0;i<Math.ceil((end-foot)/1.13);i++){
   const v=foot+(i+.5)*1.12,a=.15+.23*R(i,k),len=4.82-.1*(v-foot);
   soil(0,z,v,[7.18-a,1.15],Math.max(2.9,len),tint(k,3+i),.028*(R(i+k,6)-.5));
  }
 }
 const pairs=supports.slice(1).map((z,i)=>[supports[i],z]);
 for(const [i,[a,b]] of pairs.entries()){
  const k=(a+b)*.5,wide=(b-a)*.5-1.41,ceil=rustDeck(k)-.40,rise=13.2,base=ceil-rise-1.05;
  for(let j=0;j<22;j++){
   const h0=Math.PI*j/22+.0045,h1=Math.PI*(j+1)/22-.0045;
   const side0=((j%4)-2)*.031,jag=.13*(R(i,j)-.49);
   const y=(t,l)=>base+(rise+l)*Math.sin(t)+jag;
   const z=(t,l)=>k+(wide+l)*Math.cos(t);
   const inner0=V(-3.48+side0,y(h0,0),z(h0,0)),inner1=V(-3.48+side0,y(h1,0),z(h1,0));
   const out0=V(-3.48+side0,y(h0,1.03),z(h0,1.03)),out1=V(-3.48+side0,y(h1,1.03),z(h1,1.03));
   const v=[];for(const x of [0,6.96-2*side0])for(const p of [inner0,inner1,out1,out0])v.push(V(p.x+x,p.y,p.z));
   const start=P.length/3;
   for(const [n,p] of v.entries()){P.push(...p.toArray());COL.push(...tint(i*2+j,n).multiplyScalar(n%4===1?.87:1).toArray());}
   for(const [a,b,c,d] of [[0,1,2,3],[7,6,5,4],[1,5,6,2],[0,3,7,4],[0,4,5,1],[3,2,6,7]])
    F.push(start+a,start+b,start+c,start+a,start+c,start+d);
   const low=(out0.y+out1.y)*.5,caps=Math.max(0,ceil-low);
   if(caps>.15){
    const z0=(out0.z+out1.z)*.5,L=Math.abs(out0.z-out1.z)+.10;
    soil(0,z0,low+caps*.5,[6.17,caps+.09],L,tint(i,j+41),0);
   }
  }
 }
 for(const a of [-2.93,2.93])for(let j=0;j<31;j++){
  const v=-96+j*6.35,y=rustDeck(v),V0=V(a,y+.86,v);
  const col=tint(j,21).lerp(iron,.22);
  beams.push([V(a,y+.54,v),V(.18,1.08,.17),col,c()]);
  if(j<30){
   const n=v+6.35,w=V(a,rustDeck(n)+.86,n),dir=w.clone().sub(V0);
   beams.push([V0.clone().lerp(w,.5),V(.075,dir.length(),.075),iron,c().setFromUnitVectors(UP,dir.normalize())]);
  }
 }
 const fan=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(COL,3)).setIndex(F);
 fan.computeVertexNormals();const stoneMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
 const arches=new T.Mesh(fan,stoneMat);arches.castShadow=arches.receiveShadow=true;root.add(arches);
 const make=(G,a)=>{const m=new T.InstancedMesh(G,mat,a.length);a.forEach(([p,s,col,r],i)=>{
  g.position.copy(p);g.scale.copy(s);g.quaternion.copy(r);g.updateMatrix();m.setMatrixAt(i,g.matrix);m.setColorAt(i,col);
 });m.computeBoundingSphere();m.castShadow=m.receiveShadow=true;root.add(m);return m;};
 const meshes=[make(block,rocks),make(railGeo,beams)];
 return {root,receipt:{length:198,bays:pairs.length,archBlocks:pairs.length*22,draws:3},dispose(){for(const m of meshes)m.dispose();for(const h of [block,stone,railGeo,mat,fan,stoneMat])h.dispose();}};
}
