import assert from 'node:assert/strict';
import {exchangeRoof,exchangeRoofName} from './frontier-regional-exchange-roofs.mjs';
import {marketEntry,fieldMarket} from './frontier-market-field.mjs';
import {buildMarketExchange} from './frontier-field-market.mjs';
const silhouettes=new Set(),names=new Set();
for(const [kind,c,key] of [[0,[-7,-9],'skyrime'],[1,[11,7],'russet'],[2,[12,17],'stillreed'],[3,[5,-11],'cinder']]){
 const m=fieldMarket(...c),entry=marketEntry('approach',key);assert(m.kind===kind&&entry.marketId===m.id);
 const a=buildMarketExchange(m),before=buildMarketExchange(m,false,true);
 assert(a.receipt.roofProfile===exchangeRoofName[kind]&&a.receipt.panels===before.receipt.panels&&a.receipt.drawBatches===4);
 const p=[];for(const f of [0,.12,.25,.5,.75,1])for(const t of [-1,-.5,0,.5,1]){
  const [y,z]=exchangeRoof(kind,f,t,7,6,0);
  assert(y>4.5&&y<8.3&&Math.abs(z)<5);p.push(y.toFixed(4),z.toFixed(4));
 }
 if(kind===1)assert.equal(before.receipt.roofProfile,a.receipt.roofProfile);
 else assert.notEqual(before.receipt.roofProfile,a.receipt.roofProfile);
 silhouettes.add(p.join(','));names.add(a.receipt.roofProfile);
}
assert(silhouettes.size===4&&names.size===4);
console.log(JSON.stringify({marketRoofGeometries:silhouettes.size,differentClimates:[...names],walkableFootprintsUnchanged:true}));
