// Run on the two pinned Round 5 source files, not on the live zone.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const [layoutPath,placementsPath,dest]=process.argv.slice(2);
const sources={commit:'ce1cf050b3',layout:'5d019a020361c47187ec889f2bc947f82cd9f98a',placement:'6a067ec22a8e07f1d99a9d495d23063d2863ab10',lab:'51a3b4bef1f2d4891172164d10893d98d450a3b9'};
for(const [f,key] of [[layoutPath,'layout'],[placementsPath,'placement']]){
 const b=await readFile(f);assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),sources[key]);
}
const {ZONES,ROAD_GATES,SE_WALL,BANDS,YARD_GATES}=await import(pathToFileURL(layoutPath).href);
const {place}=await import(pathToFileURL(placementsPath).href);
const p=place(), data=Object.fromEntries(['packs','lairs','cover','chests','crates','quests'].map(k=>[k,p[k].filter(o=>o.band===6).map(o=>[o.x,o.z,o.kind,o.ry].map(v=>typeof v==='number'?+v.toFixed(12):v))]));
await writeFile(dest,JSON.stringify({sources,bounds:ZONES.find(o=>o.id==='B6'),road:ROAD_GATES,yard:{westWallX:ZONES.find(o=>o.id==='07').x0,z0:ZONES.find(o=>o.id==='07').z0,z1:ZONES.find(o=>o.id==='07').z1,gates:YARD_GATES},se:SE_WALL,entry:BANDS.find(o=>o.band===6).entry,...data},null,2)+'\n');
