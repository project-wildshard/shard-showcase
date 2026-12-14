import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {renovateMainStreet} from './main-street.mjs';
import {buildCivicSurveyBridge} from './civic-survey-bridge.mjs';
globalThis.document={createElement:()=>({width:1,height:1,getContext:()=>({fillRect(){},fillText(){}})})};
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const scene=new T.Scene(),base=new T.Group();
scene.add(base);
for(const id of [3,4,5]){
 const m=new T.Mesh(new T.BoxGeometry(.01,.01,.01));m.name='LOT '+id;base.add(m);
}
const original=renovateMainStreet({scene,base,lots,floorY:()=>.07,openGuildTrades:true,clothTallyRooms:true,mercerZipWorkwalls:true,
 leaseSides:true,joineryYard:true,weighHouseRear:true,civicRoofSeats:true,marketUpperFronts:true,leaseWest:true,workshopPockets:true,
 cornerCuts:true,workingCornerBays:true,streetWorkingFronts:true,mercersRainfronts:true,marketLoadingFronts:true});
const result=buildCivicSurveyBridge(scene);
assert(result.receipt.bearings.length===8&&result.receipt.span>=11.45);
assert(result.receipt.leastStreetClearance>=5.1&&result.receipt.addedColliders===0);
assert(original.supportCount>=430);
const b=new T.Box3().setFromObject(result.root,true);
assert(b.getSize(new T.Vector3()).z>12);
assert(b.min.y>5.05);
result.toggle(false);assert.equal(result.root.visible,false);
result.toggle(true);assert.equal(result.root.visible,true);
console.log(JSON.stringify(result.receipt));
