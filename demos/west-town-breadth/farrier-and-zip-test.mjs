import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
import {buildFarrierLaneWall,addZipEntryJambs,refitZipDoorMaterial} from './farrier-and-zip.mjs';

const d=drafter(),m=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(-51.6,0,-53.75);
const wall=buildFarrierLaneWall({d,t:m,w:9.7,h:12});
const sr=new T.Group();d.attach(sr);
const extent=new T.Box3().setFromObject(sr,true);
assert.ok(extent.min.x>-52&&extent.max.x<-50.70);
assert.ok(extent.min.z>=-59&&extent.max.z<=-48.5);
assert.ok(extent.min.y>=0&&extent.max.y<=12);
assert.ok(wall.closedOpenings===5&&wall.recess>.75&&wall.courseStones>54);
const original=new T.Mesh(new T.BoxGeometry(2.65,2.92,.40).translate(-115,1.46,-6.78),new T.MeshStandardMaterial());
const donor=original.geometry;
const door=refitZipDoorMaterial(original);
assert.equal(original.geometry,donor);
assert.ok(door.originalMeshRetained&&!door.geometryChanged);
const z=drafter(),t=new T.Matrix4().makeTranslation(-115,0,-7.032);
const entry=addZipEntryJambs({d:z,t});
const zr=new T.Group();z.attach(zr);
const e=new T.Box3().setFromObject(zr,true);
const ray=new T.Raycaster();
for(const x of [-116.324,-115,-113.676])for(const y of [.08,1.47,2.91]){
 ray.set(new T.Vector3(x,y,-6.40),new T.Vector3(0,0,-1));ray.far=.75;
 assert.equal(ray.intersectObject(zr,true).length,0,'Original doorway cross-section must stay clear');
}
assert.ok(entry.openJambSpan>entry.originalDoorWidth&&entry.lowestHeader>2.92);
assert.ok(e.min.y>=-.002&&e.max.y<3.3&&e.max.z< -6.52);
console.log(JSON.stringify({wall,northExtent:[extent.min.toArray(),extent.max.toArray()],entry,door}));
