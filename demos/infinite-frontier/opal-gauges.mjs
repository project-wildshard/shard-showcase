import * as T from 'three';
import {opalSeat} from './opal-terraces.mjs';
import {opalGauges} from './opal-gauge-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const tau=2*Math.PI,base=opalSeat(0,0);
const calcite=['#c0b593','#d9d1ad','#8b927e','#a6a68d','#cbb991'].map(v=>new T.Color(v));
export const opalGaugesNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<4250;
export function opalGaugeAt(x,z){
 return opalGauges.find(g=>(g.x-x)**2+(g.z-z)**2<4.3**2);
}
export function opalGaugeClear(x,z){
 return !opalGauges.some(g=>(g.x-x)**2+(g.z-z)**2<.86);
}
export function buildOpalGauges(saved=[]){
 const root=new T.Group();root.name='Opal · three terrace gauges';root.position.set(base.x,0,base.z);
 const brass=new T.MeshStandardMaterial({color:'#caa766',roughness:.48,metalness:.45}),stone=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.90});
 const marks=new Set(saved),things=[];let faces=0;
 for(const p of opalGauges){
  const pack=new T.Group(),P=[],C=[],I=[],floor=groundAtWalk(p.x,p.z);
  pack.position.set(p.x-base.x,0,p.z-base.z);root.add(pack);
  function pos(x,y,z,color){const n=P.length/3;P.push(x,y,z);C.push(...color.toArray());return n;}
  for(let j=0;j<30;j++){
   const a=tau*j/30,b=tau*(j+1)/30-.009,r=2.55,w=1.05+.22*hash(j,7,74311),n=P.length/3;
   for(const [th,d] of [[a,r],[b,r],[b,r+w],[a,r+w]]){
    const x=Math.cos(th)*d,z=Math.sin(th)*d,h=groundAtWalk(p.x+x,p.z+z);
    pos(x,h+.105,z,calcite[j%calcite.length].clone().multiplyScalar(.9+.14*hash(j,5,78913)));
   }
   I.push(n,n+1,n+2,n,n+2,n+3);faces+=2;
  }
  const vertices=10,offset=P.length/3;
  for(let j=0;j<=8;j++)for(let i=0;i<vertices;i++){
   const a=i*tau/vertices+j*.073,r=(.73-.039*j)*(.82+.19*hash(i,j,87221));
   pos(Math.cos(a)*r,floor-.07+j*.427,Math.sin(a)*r,calcite[(i+j)%calcite.length]);
   if(j){const x=offset+j*vertices+i,z=offset+j*vertices+(i+1)%vertices;I.push(x-vertices,z-vertices,z,x-vertices,z,x);faces+=2;}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);g.computeVertexNormals();
  const body=new T.Mesh(g,stone);body.castShadow=body.receiveShadow=true;pack.add(body);
  const dialG=new T.TorusGeometry(.81,.06,8,36),dial=new T.Mesh(dialG,brass);
  dial.position.set(0,floor+3.53,0);dial.rotation.set(.81,-.28,.3);pack.add(dial);
  const insertG=new T.BoxGeometry(.067,.74,.055),ink=new T.MeshStandardMaterial({color:marks.has(p.id)?'#efbb68':'#74857d',emissive:marks.has(p.id)?'#efaa51':'#000000',emissiveIntensity:.31});
  const insert=new T.Mesh(insertG,ink);insert.position.set(.079,floor+3.43,.10);insert.rotation.set(.57,.19,-.44);pack.add(insert);
  things.push({...p,pack,g,dialG,insertG,ink});
 }
 return {root,receipt:{opalGaugeStations:things.length,opalGaugeStoneFaces:faces},
  trace(id){const p=things.find(g=>g.id===id);if(!p)return false;marks.add(id);p.ink.color.set('#efbb68');p.ink.emissive.set('#df8c42');return true;},
  marked:()=>[...marks],tick(x,z){for(const p of things)p.pack.visible=Math.hypot(p.x-x,p.z-z)<1650;},
  dispose(){for(const p of things){p.g.dispose();p.dialG.dispose();p.insertG.dispose();p.ink.dispose();}brass.dispose();stone.dispose();}};
}
