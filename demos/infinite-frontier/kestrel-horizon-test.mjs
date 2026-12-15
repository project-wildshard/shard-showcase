import assert from 'node:assert/strict';
import * as T from 'three';
import {makeFrontierHorizon} from './frontier-horizon.mjs';
import {kestrelArrival} from './kestrel-gates.mjs';
import {TILE,FAR,renderedHeight} from './world.mjs';
const q=kestrelArrival(),cx=Math.floor(q.x/TILE),cz=Math.floor(q.z/TILE),site=makeFrontierHorizon();
site.detailWith(new T.MeshStandardMaterial());
site.update(cx,cz,true,new T.Color('#b4bcba'));
const a=site.receipt();assert(a.visible&&a.kestrelDetail&&a.triangles>15000);
const p=site.root.children[0].geometry.attributes.position,steps=352*4;
let high=0;
for(let i=0;i<steps;i+=7){const x=p.getX(i),z=p.getZ(i),y=p.getY(i);const bed=renderedHeight(Math.floor(x/TILE),Math.floor(z/TILE),x,z,FAR);high=Math.max(Math.abs(y-bed),high);}
assert(high<.002,high);console.log({...a,maximumSeamDifference:high});
