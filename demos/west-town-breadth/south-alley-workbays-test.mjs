import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter,frontWall,prism,surf} from './rebuilt-block.mjs';
import {alleyWorkshop} from './south-alley-workbays.mjs';
import {shopOpening} from './cloth-court.mjs';

const cases=[
 {id:28,x:-3.63,w:12.2,h:9,position:[-105.5,0,31.6],yaw:0,roof:[19,32],sets:[4.12,6.62],bay:3},
 {id:30,x:3.84,w:14.2,h:12,position:[-106.5,0,36.4],yaw:Math.PI,roof:[36,47.5],sets:[4.11,9.12],bay:4}
];
const results=[];
for(const s of cases){
 const t=new T.Matrix4().makeRotationY(s.yaw).setPosition(...s.position);
 const q=drafter();
 const bay=alleyWorkshop({id:s.id,d:q,t,prism,surf});
 const openings=[...bay.cuts[0]];
 const shop=shopOpening(s.id);
 const [lo,hi]=[Math.min(...openings.map(p=>p[0])),Math.max(...openings.map(p=>p[0]))];
 assert.ok(hi< -1.16||lo>1.16);
 assert.ok(hi<shop.center-shop.width/2||lo>shop.center+shop.width/2);
 assert.ok(Math.max(...openings.map(p=>p[1]))<Math.min(...s.sets)-.81);
 const facade=drafter(),group=new T.Group(),fit=new T.Group();
 frontWall(facade,s.w,s.h,t,{...s,wall:'#a69e8f',base:'#8d8178',oak:'#413a30',trim:'#a99c88',door:'#494138'},{doors:true,shop,serviceFace:bay});
 facade.attach(group);const proof=bay.fit();const triangles=q.attach(fit);
 group.add(fit);group.updateMatrixWorld(true);
 const inv=t.clone().invert(),toward=new T.Vector3(0,0,-1).transformDirection(t);
 const depth=(x,y,filter=null)=>{
  const from=new T.Vector3(x,y,1).applyMatrix4(t);
  const hits=new T.Raycaster(from,toward,0,2).intersectObject(group,true);
  const h=filter?hits.find(h=>h.object.name.endsWith(filter)):hits[0];
  return h?.point.clone().applyMatrix4(inv).z??null;
 };
 for(const x of [s.x-.71,s.x+.27,s.x+.61]){
  assert.equal(depth(x,1.93,'plaster'),null,'aperture blocked by shell');
  assert.ok(depth(x,1.93)!==null&&depth(x,1.93)<-.01,'opening must read as recessed');
 }
 assert.ok(Math.abs(depth(s.x,3.11,'plaster')+.006)<.00002,'original wall above bay removed');
 const bounds=new T.Box3().setFromObject(fit,true);
 assert.ok(bounds.min.z>=s.roof[0]&&bounds.max.z<=s.roof[1],'new bay leaves parcel');
 assert.ok(Object.values(triangles).reduce((a,b)=>a+b)<2300,'local triangle budget exceeded');
 results.push({lot:s.id,cut:[lo,hi],recessedDepth:depth(s.x-.71,1.93),bounds:[bounds.min.toArray(),bounds.max.toArray()],triangles,proof});
}
console.log(JSON.stringify(results,null,2));
