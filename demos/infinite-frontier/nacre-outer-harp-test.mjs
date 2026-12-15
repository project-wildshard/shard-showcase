import assert from 'node:assert/strict';
import {nacreSeat,NACRE_HARP_MARK} from './nacre-sound-field.mjs';
import {NACRE_HARP,NACRE_HARP_LEGS} from './nacre-outer-harp-field.mjs';
import {groundAtWalk,move,WATER} from './world.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
import {buildNacreOuterHarp,nacreHarpEntry} from './nacre-outer-harp.mjs';
for(const a of NACRE_HARP_LEGS){
 const ref=nacreSeat(NACRE_HARP.s+a.s,NACRE_HARP.v+a.v);
 assert(groundAtWalk(ref.x,ref.z)>WATER+2);
}
const outer=nacreSeat(NACRE_HARP.s,NACRE_HARP.v);
assert(groundAtWalk(outer.x,outer.z)<WATER-10);
assert(landmarks.some(x=>x.id===NACRE_HARP_MARK.id));
let p=nacreHarpEntry(),walked=0;p={...p,y:groundAtWalk(p.x,p.z),vy:0};
for(let i=0;i<100;i++){
 const q=move(p,{forward:true,left:false,right:false,back:false,jump:false,fast:false},.028,groundAtWalk,()=>true);
 walked+=Math.hypot(q.x-p.x,q.z-p.z);p=q;
 if(walked>27)break;
}
assert(walked>25&&p.y>WATER+57);
const a=buildNacreOuterHarp(),mesh=a.root.children[0];
assert(a.receipt.arches===1&&a.receipt.stacks===5&&a.receipt.faces<4550);
assert(mesh.geometry.attributes.color.count===mesh.geometry.attributes.position.count);
console.log(JSON.stringify({...a.receipt,wedgedLegs:2,clearWaterUnderArch:true,clifftopWalk:walked,standingHeight:p.y}));
const verts=mesh.geometry.attributes.position;
let top=0,topX=0,waterSpan=[];
for(let j=0;j<45*26;j++){
 const x=verts.getX(j), y=verts.getY(j);
 if(y>top){top=y;topX=x;}
 if(y>WATER-8&&y<WATER+6)waterSpan.push(Math.abs(x));
}
assert(top>69&&topX<-13,'asymmetric crown should sit over the buttress');
assert(waterSpan.length>0&&Math.min(...waterSpan)>24,'does not fill the low central opening');
a.dispose();
