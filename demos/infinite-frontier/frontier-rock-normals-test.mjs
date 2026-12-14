import assert from 'node:assert/strict';
import {findCinderRimTrail} from './cinder-basin-traverse.mjs';
import {buildCinderFaultArch} from './cinder-fault-arch.mjs';
import {buildCinderPrisms} from './cinder-basin-prisms.mjs';
import {buildSkyrimeSeracs} from './skyrime-seracs.mjs';
const t=findCinderRimTrail(),checks=[];
for(const [name,build] of [['arch',e=>buildCinderFaultArch(t,e)],['prisms',e=>buildCinderPrisms(e)],['ice',e=>buildSkyrimeSeracs(e)]]){
 const old=build(false),a=old.root.geometry??old.root.children[0].geometry;
 const fresh=build(true),b=fresh.root.geometry??fresh.root.children[0].geometry;
 assert.deepEqual(a.attributes.position.array,b.attributes.position.array);
 assert.deepEqual(a.index.array,b.index.array);
 const u=a.attributes.normal.array,z=b.attributes.normal.array;let touched=0;
 for(let j=0;j<u.length;j+=3){
  const v=Math.hypot(z[j],z[j+1],z[j+2]);assert(Math.abs(v-1)<.00001||v===0);
  touched+=+(Math.abs(u[j]-z[j])+Math.abs(u[j+1]-z[j+1])+Math.abs(u[j+2]-z[j+2])>.0001);
 }
 assert(touched>500);
 checks.push({name,positionsUnchanged:true,improvedNormalVertices:touched});old.dispose();fresh.dispose();
}
console.log(JSON.stringify({checks}));
