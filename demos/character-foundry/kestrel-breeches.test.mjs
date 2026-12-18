import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {CATALOG,equip} from './catalog.mjs';
import {GLENMARK,glenmarkTwill,glenmarkLegFit,seatGlenmarkWaist,glenmarkPattern,bindGlenmarkPanels} from './kestrel-breeches.mjs';

test('Glenmark fits the pants slot only, shapes the thighs and recesses the crown only under Cairnline',()=>{
 const item=CATALOG.find(x=>x.id===GLENMARK),kit={boots:'salt-marshal-boots-1',body:'ink-cartographer-body-cairnline'};
 assert.deepEqual(equip(kit,item),{...kit,pants:GLENMARK});
 const pt=[.12,.054,-.095],covered=seatGlenmarkWaist(pt,-.492,1,true),solo=seatGlenmarkWaist(pt,-.492,1,false);
 assert(covered[1]<solo[1]-.019);assert(covered[2]>solo[2]+.014);
 assert.equal(seatGlenmarkWaist(pt,-.65,1,true)[0],pt[0]);
 const high=glenmarkLegFit([.085,-.09,.084],-.699,1,false),low=glenmarkLegFit([.085,-.379,.084],-.935,1,false);
 assert(high[0]>low[0]+.004);
 const small=glenmarkLegFit([.05,-.40,.06],-1.220,1,true);assert(small[0]<.05&&small[2]<.06);
});
test('Glenmark knee hems are cut from sewn triangles and keep moving with the flexing leg',()=>{
 const rest=Float32Array.from([.113,-.877,.025,.222,-.884,.031,.216,-1.025,.004,.136,-1.027,.007]);
 const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(rest.slice(),3)).setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
 const host=new T.Mesh(g,glenmarkTwill(true)),frame=bindGlenmarkPanels(host,rest);frame();
 assert(!host.getObjectByName('Glenmark / narrow saddle rise binding'));
 const panel=host.getObjectByName('Glenmark / crossgrain knee inset').geometry.attributes.position;
 assert(panel.count>6);const before=panel.array.slice();
 g.attributes.position.setZ(2,.034);g.computeVertexNormals();frame();
 assert(panel.array.every(Number.isFinite));assert(panel.array.some((n,i)=>Math.abs(n-before[i])>.006));
 assert(glenmarkPattern(.175,-.93,.029).kneeArc>.0017);
});
