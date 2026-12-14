import assert from 'node:assert/strict';
import {fieldMarket,marketLocal} from './frontier-market-field.mjs';
import {marketRoad} from './frontier-market-road.mjs';
import {buildExchangeBotany,exchangePlantSeats} from './frontier-exchange-botany.mjs';
import {groundAtWalk,WATER} from './world.mjs';
let roots=0,types=new Set();
for(const c of [[11,7],[5,-11],[12,17],[8,6],[-7,-9],[-12,5]]){
 const m=fieldMarket(...c),r=marketRoad(m);if(!m)continue;
 const rows=exchangePlantSeats(m,r);types.add(m.kind);
 assert(rows.length===4&&rows.every(q=>q.length>20));
 for(const v of rows.flat()){
  assert(groundAtWalk(v.x,v.z)===v.y&&v.y>WATER+.59);
  const p=marketLocal(m,v.x,v.z);assert(Math.abs(p.u)>=15.39||p.v<=-14.49||p.v>=27.79);
  roots++;
 }
}
const m=fieldMarket(11,7),g=buildExchangeBotany(m,marketRoad(m));
assert(types.size>=3&&g.status.roots>280&&g.status.batches===4&&g.root.children.every(q=>q.isInstancedMesh));
g.dispose();
console.log(JSON.stringify({geographyVariants:types.size,checkedEarthRoots:roots,localPopulation:g.status.roots,instancedBatches:g.status.batches}));
