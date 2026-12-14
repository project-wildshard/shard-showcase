import * as T from 'three';
import {saltglassLocal,saltglassSeat,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
export const SGP={start:-505,end:-391,v:-620,w:3.4};
const clamp=(q,a,b)=>Math.max(a,Math.min(b,q));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export const saltglassPierDeck=u=>10.98-2.89*smooth(SGP.start+20,SGP.end-10,u);
export function saltglassPierFloor(x,z,native,feet){
 const p=saltglassLocal(x,z),a=SGP;
 if(p.u<a.start-.7||p.u>a.end+.20||Math.abs(p.v-a.v)>a.w||feet<saltglassPierDeck(p.u)-1.1)return native;
 return Math.max(native,saltglassPierDeck(p.u));
}
export function saltglassPierAllows(from,x,z){
 const q=saltglassLocal(x,z),p=saltglassLocal(from.x,from.z),a=SGP;
 if(p.u<a.start+4||p.u>a.end-.7||Math.abs(p.v-a.v)>a.w-.21||from.y<saltglassPierDeck(p.u)-.38)return true;
 if(q.u<a.start+4||q.u>a.end-.4)return true;
 return Math.abs(q.v-a.v)<a.w-.27;
}
export function saltglassTradePierEntry(){
 const a=saltglassSeat(SGP.start-6,SGP.v),b=saltglassSeat(SGP.end,SGP.v);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.05};
}
const V=(x,y,z)=>new T.Vector3(x,y,z),Q=new T.Quaternion();
const palette=['#655749','#8e785b','#ac8d64','#3f5558','#ae7851','#b3a47e'].map(q=>new T.Color(q));
export function buildSaltglassTradePier(){
 const anchor=saltglassSeat(SGP.start,SGP.v),root=new T.Group();root.position.set(anchor.x,0,anchor.z);root.rotation.y=SALTGLASS.yaw;
 root.name='Saltglass tide trade pier';
 const board=new T.BoxGeometry(1,1,1),pile=new T.CylinderGeometry(.5,.59,1,9),rope=new T.CylinderGeometry(.5,.5,1,7);
 const surface=new T.MeshStandardMaterial({roughness:.89}),wire=new T.MeshStandardMaterial({roughness:.93});
 const deck=[],piles=[],wires=[],pole=new T.Vector3(0,1,0),obj=new T.Object3D();
 const pos=(u,y,z)=>V(u-SGP.start,y,z);
 const y=u=>saltglassPierDeck(u);
 const colour=(k,index)=>palette[k].clone().multiplyScalar(.75+.33*hash(index,k,33892));
 function beam(items,a,b,width,depth,tint){
  const v=b.clone().sub(a);
  if(v.length()<=.01)return;
  items.push({p:a.clone().lerp(b,.5),extent:V(width,v.length(),depth),q:Q.setFromUnitVectors(pole,v.normalize()).clone(),tint});
 }
 for(let j=0;j<304;j++){
  const u=SGP.start+(SGP.end-SGP.start)*(j+.5)/304;
  deck.push({p:pos(u,y(u)-.105,0),extent:V(.371,.21,SGP.w*2-.028-.15*hash(j,6,15629)),q:new T.Quaternion(),tint:colour(j%11===0?0:j%13===0?2:1,j)});
 }
 for(let j=0;j<=19;j++){
  const u=SGP.start+2.9+(SGP.end-SGP.start-5)*(j/19),b=y(u);
  for(const z of [-2.92,2.92]){
   const seat=saltglassSeat(u,SGP.v+z),g=groundAtWalk(seat.x,seat.z);
   if(g<b){
    const p=pos(u,g-.32,z),a=pos(u,b+1.17,z);
    beam(piles,p,a,.45,.45,colour(0,j));
    beam(deck,pos(u,b-.19,-3.05),pos(u,b-.19,3.05),.34,.3,colour(0,j));
    beam(deck,pos(u,Math.max(g+.24,b-3.18),z),pos(u+3.2,y(u+3.2)-.27,z),.25,.32,colour(1,j));
   }
   if(j<19){
    const next=SGP.start+2.9+(SGP.end-SGP.start-5)*((j+1)/19);
    let p=pos(u,b+.92,z);
    for(let i=1;i<=8;i++){
     const k=i/8,uu=u+(next-u)*k,q=pos(uu,y(uu)+.92-.19*Math.sin(k*Math.PI),z);
     beam(wires,p,q,.064,.064,colour(5,j+i));p=q;
    }
   }
  }
 }
 // The short roof shelter breaks the silhouette and leaves the central
 // deck unobstructed. Split the tilted bronze-green roof into seamed sheets.
 for(let j=0;j<19;j++)for(const k of [-1,1]){
  const u=-457+14.5*(j+.5)/19,ob=new T.Quaternion().setFromAxisAngle(V(1,0,0),k*.203);
  deck.push({p:pos(u,13.45+ y(u)-y(-450),k*1.78),extent:V(.81,.13,3.81),q:ob,tint:colour(3,j+k)});
 }
 for(const u of [-455.5,-443.6])for(const z of [-2.95,2.95])
  beam(piles,pos(u,y(u)-.5,z),pos(u,13.41+y(u)-y(-450),z),.31,.31,colour(0,u));
 const put=(g,m,items)=>{
  const out=new T.InstancedMesh(g,m,items.length);
  items.forEach(({p,extent,q,tint},i)=>{obj.position.copy(p);obj.scale.copy(extent);obj.quaternion.copy(q);obj.updateMatrix();
    out.setMatrixAt(i,obj.matrix);out.setColorAt(i,tint);});
  out.castShadow=out.receiveShadow=true;out.computeBoundingSphere();return out;
 };
 const g=[put(board,surface,deck),put(pile,surface,piles),put(rope,wire,wires)];root.add(...g);
 return {root,report:{length:SGP.end-SGP.start,planks:304,drivenSupports:piles.length,draws:3},
  dispose(){g.forEach(a=>a.dispose());[board,pile,rope,surface,wire].forEach(x=>x.dispose());}};
}
