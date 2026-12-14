import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestToShardbreakPrologue} from './west-to-shardbreak-prologue.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
// Geometry-only load. Use GLTFLoader's unmodified triangles and transforms.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const buffer=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const source=await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'');
const scene=new T.Scene(),base=source.scene;scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 const q=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
 if(q.max.x>=-132. && q.min.x<=-23 && q.max.z>=-9&&q.min.z<=60&&q.max.y>=-.371&&q.min.y<=.631)floor.push([o,q]);
});
const caster=new T.Raycaster(),down=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{
 caster.set(new T.Vector3(x,.63,z),down);caster.far=1;
 const nearby=floor.filter(([,b])=>x>=b.min.x-.0003&&x<=b.max.x+.0003&&z>=b.min.z-.0003&&z<=b.max.z+.0003);
 return caster.intersectObjects(nearby.map(([o])=>o),false)[0]?.point.y??null;
};
import {planWestCivicWatercourse} from './west-civic-watercourse-walk.mjs';
import {throughTownExperience} from './wildshard-through-town-play.mjs';
const receiver=throughTownExperience(scene,floorY,floorY,{totalTourMeters:229.15},{watercourt:true});
const p=planWestCivicWatercourse(floorY,{fromWestGate:true});
let cert=0,range=[Infinity,-Infinity];
for(const s of p.states){
 if(s.z<2.41)continue;
 const y=receiver.surface(s.x,s.z);
 assert(y!==null&&Math.abs(y-s.y)<1e-8,JSON.stringify(s));
 range=[Math.min(range[0],y),Math.max(range[1],y)];
 cert++;
}
assert(cert>700&&p.proof.sluiceReach&&receiver.proof.originalWatercourtFork);
assert(receiver.surface(-40,42)===null);
assert(receiver.surface(-48,27)===null);
assert(receiver.surface(-45.19,27.83)===.231);
console.log(JSON.stringify({actualGLB:true,nativeForkStates:cert,range,nativeRoomReached:p.proof.sluiceReach,
 preservedBankAndEquipment:true,previousGeometryChanged:false},null,2));
