import assert from 'node:assert/strict';
import {buildKestrelTalus,kestrelTalusSites} from './kestrel-talus.mjs';
import {kestrelArrival} from './kestrel-gates.mjs';
const p=kestrelArrival(),m=buildKestrelTalus(),q=m.receipt;
assert(q.kestrelTalusStones>900&&q.kestrelTalusFacets===49*q.kestrelTalusStones);
assert(kestrelTalusSites().every(a=>a.stones.every(s=>Math.abs(s.d)>=24)));
m.tick(p.x,p.z);assert(m.state().talusLive>1&&m.state().talusLive<9);
console.log({...q,...m.state()});m.dispose();
