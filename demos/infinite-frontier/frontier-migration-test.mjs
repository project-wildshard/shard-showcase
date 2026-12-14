import assert from 'node:assert/strict';
import {MIGRATION_CELL,migrationCell,migrationFixture,nearestMigration,createMigrationStates,tickMigrant} from './frontier-migration-field.mjs';
import {buildMigrationHerd} from './frontier-migration-look.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const kinds=new Set(),distinct=new Set();
let groups=0;
for(let j=31;j<40;j++)for(let i=22;i<31;i++){
 const s=migrationCell(i,j);if(!s)continue;
 assert(s.x>=i*MIGRATION_CELL&&s.x<(i+1)*MIGRATION_CELL&&s.z>=j*MIGRATION_CELL&&s.z<(j+1)*MIGRATION_CELL);
 assert(s.members.length===6&&s.members.every(p=>groundAtWalk(p.x,p.z)>WATER+3));
 distinct.add(s.id);kinds.add(s.kind);groups++;
}
assert(groups>60&&distinct.size===groups&&kinds.size===4);
assert.equal(nearestMigration(0,0),null);
const initial=migrationFixture(),site=nearestMigration(initial.x,initial.z);assert(site?.id===initial.siteId);
const states=createMigrationStates(site);
const player={x:site.x-24,y:site.y,z:site.z};
const herd=buildMigrationHerd(site);
herd.frame(0,.15,player,false);assert.equal(herd.status().alert,0);
for(let i=0;i<43;i++)herd.frame(i*.12,.12,player,true);
assert(herd.status().maxDisplacement>8&&herd.status().bones===17);
let h=states[0];for(let i=0;i<80;i++){h=tickMigrant(h,player,i*.1,.1,true);assert.equal(h.y,groundAtWalk(h.x,h.z));assert(h.y>WATER);}
herd.dispose();
console.log(JSON.stringify({validFarGroups:groups,biomeBodyVariants:kinds.size,animalsPerGroup:6,rootContacts:80,alertDisplacement:h.displacement,bonesPerAnimal:17}));
