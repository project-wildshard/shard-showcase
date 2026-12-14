import * as T from 'three';
import assert from 'node:assert/strict';
import {buildMarketWorkingWindows} from './market-working-windows.mjs';
const s=new T.Scene(),b=new T.Group(),a=new T.Group();a.name='West market signature roofs';s.add(b,a);
for(const [i,n] of ['Tinker Rook revised shop shell','Weapons shop revised shop shell'].entries()){
 const g=new T.Group();g.name=n;a.add(g);const r=new T.Mesh(new T.BoxGeometry(15,10,13.73),new T.MeshStandardMaterial());
 r.position.set(-64.5,5,(i?-1:1)*-13);g.add(r);
}
const t=buildMarketWorkingWindows(s,b),k=t.receipt;
assert(k.sceneryOnly&&k.originalShopFrontsAndSignsKept&&k.originalNativeStreetUnchanged);
assert.equal(k.windowBays,8);assert.equal(k.warmDisplayLights,8);assert.equal(k.addedColliders,0);
t.toggle(false);assert(!t.root.visible);
console.log(JSON.stringify(k));
