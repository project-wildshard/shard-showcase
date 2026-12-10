import assert from 'node:assert/strict';
import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
import {seatWestStockLoft,seatRopeWorkshopRoof,stockLoftOpenings,stockLoftOutline} from './north-service-bearings.mjs';

const V=(...a)=>new T.Vector3(...a);
// Capture the actual geometry submitted to the same box / bar builders.
function record(){
 const bounds=new T.Box3(),pieces=[];
 const d={
  add(kind,g){
   g.computeBoundingBox();bounds.union(g.boundingBox);
   pieces.push({kind,bounds:g.boundingBox.clone(),triangles:(g.index?.count??g.getAttribute('position').count)/3});
   g.dispose();
  },
  box(m,w,h,l,x,y,z){d.add(m,new T.BoxGeometry(w,h,l).translate(x,y,z));},
  bar(m,a,b,h,w){
   const p=V(...a),q=V(...b),delta=q.clone().sub(p);
   d.add(m,new T.BoxGeometry(h,delta.length(),w)
    .applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),delta.normalize()))
    .translate(...p.add(q).multiplyScalar(.5).toArray()));
  }
 };
 return {d,bounds,pieces};
}
const tile=record(),lane=record(),t=new T.Matrix4();
const roof=seatRopeWorkshopRoof({d:tile.d,t,y:3.67,u:-.37,w:9.7*.67*.73,prism,surf});
const pier=seatWestStockLoft({d:lane.d,t,prism,limit:5.35});
assert(roof.retainsBothBays&&roof.fullUnderdeck);
assert(tile.bounds.min.y>=roof.minimumNewHeight-.01&&tile.bounds.min.y>2.75);
assert(tile.bounds.max.z<roof.maxProjection&&tile.bounds.max.z<.86);
assert(tile.pieces.filter(p=>p.kind==='tile').every(p=>p.triangles===10));
assert.equal(pier.stockRecesses,2);
assert(lane.bounds.max.z<=pier.maxStreetProjection+.0001);
assert(lane.bounds.min.x>-5.35&&lane.bounds.max.x<-2.80);
assert(1.16<stockLoftOpenings[0].head&&stockLoftOpenings[0].base>=1.1);
for(const o of stockLoftOpenings){
 const outline=stockLoftOutline(o);
 assert(Math.min(...outline.map(p=>p[0]))>=-5.35);
 assert(Math.max(...outline.map(p=>p[0]))<-2.94);
}
for(const p of lane.pieces.filter(p=>p.kind==='oak'||p.kind==='iron'))
 assert(p.bounds.max.z<.0001);
console.log(JSON.stringify({roofClearance:tile.bounds.min.y,roofProjection:tile.bounds.max.z,wallProjection:lane.bounds.max.z,
 oldWestGlazingStartZ:-44.69,stockPieceZMax:lane.bounds.max.x-41.75,oldWestGlazingClearance:-44.69-(lane.bounds.max.x-41.75),
 roofTilePieces:tile.pieces.filter(p=>p.kind==='tile').length,railAndBearingPieces:tile.pieces.filter(p=>p.kind==='oak').length,
 stonePieces:lane.pieces.filter(p=>p.kind==='limestone').length},null,2));
