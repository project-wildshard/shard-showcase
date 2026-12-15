import assert from 'node:assert/strict';
import {buildNacreRoadTravellers,nacreTravellerPoint} from './nacre-road-travellers.mjs';
import {NACRE_SALT_MARKET,nacreMarketAllows} from './nacre-salt-market-field.mjs';
const a=buildNacreRoadTravellers();assert.equal(a.receipt.rigBones,17);let clear=0,total=0;
for(let i=0;i<a.receipt.actors;i++)for(let t=0;t<=360;t+=2){
 const p=nacreTravellerPoint(i,t);assert(p.y>20&&Number.isFinite(p.yaw));clear+=+nacreMarketAllows(p,p.x,p.z);total++;
}
assert(clear===total);
a.tick(0,.02,NACRE_SALT_MARKET.x,NACRE_SALT_MARKET.z);
const s=a.state();assert(s.visible===6&&s.walking===3);
assert.equal(a.receipt.roleKits,6);
const sockets=new Set(),kits=new Set();
for(const figure of a.root.children){
 const rib=figure.skeleton.getBoneByName('spine'),helm=figure.skeleton.getBoneByName('head');
 const props=[...rib.children,...helm.children].filter(x=>x.isMesh);
 assert(props.length>=1&&props.length<=2);
 for(const g of props) {
  assert(g.geometry.attributes.position.count===g.geometry.attributes.color.count);
  assert(g.geometry.boundingSphere.radius<.70);
 }
 kits.add(props[0].name);if(props.length===2)sockets.add(helm.children.at(-1).name);
}
assert.equal(kits.size,6);assert.equal(sockets.size,4);
const speakers=new Set();
for(const figure of a.root.children){
 const q=figure.position,speaker=a.speaker(q);
 assert(speaker?.line.length>40&&speaker.name===figure.name);
 assert.equal(a.speaker({...q,y:q.y+10}),null);
 speakers.add(speaker.id);
}
assert.equal(speakers.size,6);
const initial=a.root.children[0].skeleton.bones[5].rotation.x;
a.tick(.94,.028,NACRE_SALT_MARKET.x,NACRE_SALT_MARKET.z);
assert.notEqual(a.root.children[0].skeleton.bones[5].rotation.x,initial);
console.log(JSON.stringify({...a.receipt,allPlacementsClear:clear,distinctPacks:kits.size,reedHats:sockets.size,speakers:speakers.size,walking:s.walking,visible:s.visible}));a.dispose();
