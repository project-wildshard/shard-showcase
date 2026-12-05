import assert from 'node:assert/strict';
import * as T from 'three';
import {buildWorkshop} from './workshop.mjs';
import {buildForgeVault} from './forge-vault.mjs';
const legacy=buildWorkshop(true,true,true,true);
const room=buildWorkshop(true,true,true,true,true);
const vault=room.getObjectByName('Rook refractory vault');
const equal=new T.Box3().setFromObject(legacy,true).equals(new T.Box3().setFromObject(room,true));
assert.ok(equal);
assert.deepEqual(room.userData.bellows,legacy.userData.bellows);
assert.deepEqual(room.userData.openRoom,legacy.userData.openRoom);
assert.equal(vault.userData.vault.archStones,13);
const naked=buildForgeVault();
naked.updateMatrixWorld(true);
const ray=new T.Raycaster(),V=(...q)=>new T.Vector3(...q);
const masonry=naked.children[0];
const parts={rear:[],rim:[]};
for(const x of [.15,.36,.62])for(const y of [1.37,1.48,1.66]){
 ray.set(V(x,y,-1.9),V(0,0,-1));
 const h=ray.intersectObject(masonry)[0];
 assert.ok(h&&h.point.z< -2.87,`Blocked firebox ${x},${y}: ${h?.point.z}`);
 parts.rear.push(h.point.z);
}
for(const [x,y] of [[.465,2.009],[.143,1.831],[.788,1.837]]){
 ray.set(V(x,y,-1.9),V(0,0,-1));
 const h=ray.intersectObject(masonry)[0];
 assert.ok(h&&h.point.z> -2.38&&h.point.z< -2.23,`Missing arch face ${x},${y}: ${h?.point.z}`);
 parts.rim.push(h.point.z);
}
const glow=vault.children.find(o=>o.isLight),bed=vault.getObjectByName('Visible banked coals');
room.userData.animateBellows(.31);const a=[glow.intensity,bed.material.emissiveIntensity];
room.userData.animateBellows(1.52);const b=[glow.intensity,bed.material.emissiveIntensity];
assert.ok(Math.abs(a[0]-b[0])>.12&&Math.abs(a[1]-b[1])>.045);
console.log(JSON.stringify({...vault.userData.vault,legacyBoundsEqual:equal,legacyBellowsEqual:true,
  raySamples:[parts.rear.length,parts.rim.length],
  rearZ:[Math.min(...parts.rear),Math.max(...parts.rear)],
  rimZ:[Math.min(...parts.rim),Math.max(...parts.rim)],light:[a,b]}));
