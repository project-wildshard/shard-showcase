import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import {buildExchangeEastWorkwall,buildExchangeEastRake} from './exchange-east-workwall.mjs';

const wall=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-81.4,0,26.5);
const q=drafter(),b=drafter(),qa=new T.Group(),ba=new T.Group();
const s={id:33,oak:'#454639',trim:'#a09d83',sets:[4.78]};
const old=tradeWall(b,10.2,7.5,wall,s,'east',prism);
const proof=tradeWall(q,10.2,7.5,wall,s,'east',prism,buildExchangeEastWorkwall);
const tris=q.attach(qa);b.attach(ba);
qa.updateMatrixWorld(true);ba.updateMatrixWorld(true);
for(const k of ['masonryBlocks','lowerOpenings','centerDoor','wallPlane'])assert.deepEqual(proof[k],old[k]);
const ray=(piece,x,y,mode=null)=>{
 const origin=new T.Vector3(x,y,.9).applyMatrix4(wall);
 const direction=new T.Vector3(0,0,-1).transformDirection(wall);
 const r=new T.Raycaster(origin,direction,0,2);
 const h=r.intersectObject(piece,true).find(h=>!mode||h.object.name.endsWith(mode));
 return h?h.point.x+81.4:null;
};
for(const x of [-1.21,.67,1.81]){
 assert.equal(ray(qa,x,5.25,'plaster'),null);
 assert.ok(ray(qa,x,5.25,'glass')<-.3);
 assert.ok(Math.abs(ray(ba,x,5.25,'plaster'))<.00002);
}
for(const x of [-2.58,2.77])assert.ok(Math.abs(ray(qa,x,1.59)-ray(ba,x,1.59))<.00002);
const wallBox=new T.Box3().setFromObject(qa,true);
assert.ok(wallBox.max.x<-81&&wallBox.min.z>=21&&wallBox.max.z<=32);
const roof=new T.Matrix4().makeTranslation(-86,0,26.5);
const g=drafter(),ga=new T.Group(),rise=buildExchangeEastRake({d:g,t:roof,radius:4.81,lo:-5.26,hi:5.26,ridgeY:9.63,ridgeZ:.011,y:7.5,prism});
const roofTris=g.attach(ga);ga.updateMatrixWorld(true);
const roofBox=new T.Box3().setFromObject(ga,true);
assert.ok(roofBox.max.x<-81&&roofBox.min.z>=21&&roofBox.max.z<=32);
assert.ok(Math.abs(roofBox.max.y-9.63)<.00002);
const rayFrom=new T.Raycaster(new T.Vector3(-80,8.16,26.5),new T.Vector3(-1,0,0),0,2);
assert.ok(rayFrom.intersectObject(ga,true)[0].point.x<-81.19);
console.log(JSON.stringify({wall:proof,wallBounds:[wallBox.min.toArray(),wallBox.max.toArray()],triangles:tris,rake:rise,roofBounds:[roofBox.min.toArray(),roofBox.max.toArray()],roofTriangles:roofTris},null,2));
