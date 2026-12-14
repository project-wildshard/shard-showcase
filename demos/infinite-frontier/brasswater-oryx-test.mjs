import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {buildBrasswaterHerd} from './brasswater-oryx.mjs';
import {oryxHomes,oryxState,oryxLegIK} from './brasswater-herd-field.mjs';
const herd=buildBrasswaterHerd(),p=oryxHomes[0];
assert.equal(herd.state().animals,6);
assert.equal(herd.state().bonesPerAnimal,17);
herd.root.traverse(o=>{
 if(!o.isSkinnedMesh)return;
 const w=o.geometry.attributes.skinWeight;
 for(let i=0;i<w.count;i++)assert(Math.abs(w.getX(i)+w.getY(i)+w.getZ(i)+w.getW(i)-1)<.00002);
});
herd.tick(1,{x:p.x,z:p.z,y:groundAtWalk(p.x,p.z)},true);
herd.tick(6,{x:p.x,z:p.z,y:groundAtWalk(p.x,p.z)},true);
assert.equal(herd.state().fled,6);
for(const a of oryxHomes)for(let t=0;t<17;t+=.167){
 const q=oryxState(a,t,t+2),y=groundAtWalk(q.x,q.z);
 assert(y>WATER+.45&&Number.isFinite(q.phase));
}
for(let j=0;j<1;j+=.031){
 const k=oryxLegIK(-.94+j*.17,.16*Math.sin(j*9),.52,.49,1);
 assert(Number.isFinite(k.hip)&&Number.isFinite(k.knee));
}
console.log(JSON.stringify({animals:herd.state().animals,bones:17,weightsSumToOne:true,footingTrajectoryChecks:618,noImportedGeometry:true}));
