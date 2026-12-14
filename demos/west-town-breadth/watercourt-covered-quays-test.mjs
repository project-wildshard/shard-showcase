import assert from 'node:assert/strict';
import * as T from 'three';
import {buildWatercourtCoveredQuays} from './watercourt-covered-quays.mjs';
const scene=new T.Scene(),wall=new T.Group();wall.name='Range watercourt, five lots and fitted stone gutters';scene.add(wall);
for(const z of [38,45.6]){
 const panel=new T.Mesh(new T.BoxGeometry(.25,4.4,5.2),new T.MeshStandardMaterial());
 panel.name='plaster';panel.position.set(-42.525,2.2,z);wall.add(panel);
}
const original=wall.children.map(o=>o.geometry);
const a=buildWatercourtCoveredQuays(scene);
assert.equal(a.receipt.seats.length,2);
assert.equal(a.receipt.addedColliders,0);
assert(a.receipt.panels>=20&&a.receipt.wallRays>=20);
assert(a.receipt.seats.every(s=>s.clearance>=3.09&&s.projection<1.15));
for(const m of a.root.children){
 m.geometry.computeBoundingBox();
 assert(m.geometry.boundingBox.min.y>3.06);
 assert(m.geometry.boundingBox.max.x<-41.2);
}
a.toggle(false);assert.equal(a.root.visible,false);a.toggle(true);assert.equal(a.root.visible,true);
assert.deepEqual(wall.children.map(o=>o.geometry),original);
wall.clear();assert.throws(()=>buildWatercourtCoveredQuays(scene),/No surviving wall bearing/);

// Rebuild the same five procedural walls at their actual authored coordinates,
// independently of the GPU. The fixture only substitutes the donor tags and terrain.
const {readFile}=await import('node:fs/promises');
const {rebuildRangeWatercourt}=await import('./range-watercourt.mjs');
const {buildWatercourtKeepersCeramics}=await import('./watercourt-keepers-ceramics.mjs');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const native=new T.Scene(),base=new T.Group();native.add(base);
for(const id of [34,38,41,42,43]){
 const m=new T.Mesh(new T.BoxGeometry(.01,.01,.01));m.name='LOT '+id;base.add(m);
}
rebuildRangeWatercourt({scene:native,base,lots,floorY:()=>.07,
 fittedRoofs:true,wardCrossRoofs:true,fittedEastRoofs:true,tradeBase:true,pumpNorth:true,hallNorth:true,pumpEast:true,
 waterCourtFacades:true,tradeEaveBearings:true,rangeGardenLoft:true,outerWorkBays:true,hallWestWorks:true,
 rangeRoofSeats:true,reservoirAndSailworks:true,fountainQuarter:true,waterworkHoods:true,rangeWorkfronts:true,openWorkwalls:true,
 pumpNorthGallery:true,pumpWestWorks:true});
assert.equal(buildWatercourtKeepersCeramics(native).receipt.ceramicPanels.length,2);
const regenerated=buildWatercourtCoveredQuays(native).receipt;
assert.deepEqual(regenerated.seats.map(s=>s.width),[4.18,3.86]);
assert.equal(regenerated.panels,25);assert.equal(regenerated.wallRays,30);
console.log(JSON.stringify(regenerated));
