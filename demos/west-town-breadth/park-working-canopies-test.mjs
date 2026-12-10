import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {parkWorkingCanopy} from './park-working-canopies.mjs';

const results=[];
for(const lot of [28,30]){
 const build=()=>{
  const d=drafter(),g=new T.Group();
  const output=parkWorkingCanopy({d,t:new T.Matrix4(),surf,lot});
  d.attach(g);g.updateMatrixWorld(true);
  return {g,output};
 };
 const a=build(),b=build(),q=a.output;
 assert.deepEqual(q,b.output);
 for(const [i,o] of a.g.children.entries())assert.deepEqual(o.geometry.attributes.position.array,b.g.children[i].geometry.attributes.position.array);
 const box=new T.Box3().setFromObject(a.g);
 assert(box.min.z<-.078&&box.max.z<.86&&box.min.y>q.clearY&&q.clearY>6);
 assert(q.strips>(lot===28?44:27)&&q.bracketCount>=3&&q.roofletSections===4);
 let watched=0;
 const bounds=lot===28?[-4.50,1.36]:[-2.16,.96];
 for(let k=0;k<=20;k++){
  const x=T.MathUtils.lerp(...bounds,k/20);
  const probes=[-.051,.131,.41,q.reach-.025],ys=[];
  for(const z of probes){
   const h=new T.Raycaster(new T.Vector3(x,12,z),new T.Vector3(0,-1,0),0,7).intersectObject(a.g,true)[0];
   assert(h&&h.point.y>q.clearY,[lot,x,z]);
   ys.push(h.point.y);watched++;
  }
  assert(ys.every((y,i)=>!i||y<ys[i-1]-.04),[lot,x,ys]);
 }
 let existingGableClearance=null;
 if(lot===30){
  existingGableClearance=Infinity;
  for(const mesh of a.g.children){
   const pos=mesh.geometry.attributes.position;
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i);
    if(x>-1.30)continue;
    // The old projecting loom gable: ridge 10.41, eave 8.48, half
    // width 2.4, with an extra 0.09 m envelope for its lip/trim.
    existingGableClearance=Math.min(existingGableClearance,y-(10.50-1.93*(x+3.8)/2.40));
   }
  }
  assert(existingGableClearance>.005,existingGableClearance);
 }
 results.push({lot,watched,existingGableClearance,bounds:[box.min.toArray(),box.max.toArray()],...q});
}
console.log(JSON.stringify({roofRunoffMonotonic:true,aboveGameplayVolume:true,repeatable:true,canopies:results}));
