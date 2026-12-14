import * as T from 'three';
import assert from 'node:assert/strict';
import {buildParkConservatory} from './park-conservatory.mjs';
import {buildParkNurseryGardenRows} from './park-nursery-garden-rows.mjs';
const scene=new T.Scene(),base=new T.Group();scene.add(base);
const floor=new T.Mesh(new T.BoxGeometry(250,.40,300));floor.position.set(-100,-.20,0);floor.name='WIP_precinct_ground';base.add(floor);
const q=buildParkConservatory({scene,floorY:()=>0,pathRay:(x,z)=>x> -123.06});
assert.equal(q.site[0],-128.6);
const old=new Map();scene.traverse(o=>{if(o.isMesh)old.set(o,[o.geometry,o.material,o.visible]);});
const r=buildParkNurseryGardenRows(scene,base);
assert(r.receipt.nurseryRows>=2&&r.receipt.groundedStarts>=64&&r.receipt.groundSupportSamples>1400);
for(const [o,[g,m,v]] of old){assert(g===o.geometry&&m===o.material&&o.visible===v);}
r.toggle(false);assert(!r.root.visible);
console.log(JSON.stringify(r.receipt));
