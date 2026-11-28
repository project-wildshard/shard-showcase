import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

function inspect(file){
 const buf=readFileSync(file);
 assert.equal(buf.toString('ascii',0,4),'glTF');
 const n=buf.readUInt32LE(12);
 const d=JSON.parse(buf.subarray(20,20+n));
 const bin=buf.subarray(28+n);
 function raw(index){
  const a=d.accessors[index],v=d.bufferViews[a.bufferView];
  const widths={SCALAR:1,VEC3:3,VEC4:4};
  assert(!a.sparse&&a.componentType===5126&&!v.byteStride);
  const start=(a.byteOffset??0)+(v.byteOffset??0);
  return bin.subarray(start,start+a.count*4*widths[a.type]).toString('base64');
 }
 const gain=d.animations.map(a=>({
  name:a.name,
  channels:a.channels.map(c=>{
   const s=a.samplers[c.sampler];
   return {
    name:d.nodes[c.target.node].name,
    path:c.target.path,
    input:raw(s.input),output:raw(s.output),interpolation:s.interpolation,
   };
  }).sort((a,b)=>(a.name+' '+a.path).localeCompare(b.name+' '+b.path)),
 })).sort((a,b)=>a.name.localeCompare(b.name));
 return {bytes:buf.length,skinJointCounts:d.skins.map(s=>s.joints.length),meshCount:d.nodes.filter(n=>n.skin!==undefined).length,gain};
}
const [before,after,extraAction]=process.argv.slice(2);
const [base,candidate]=[before,after].map(inspect);
assert([7,8].includes(base.gain.length));
assert.equal(candidate.gain.length,base.gain.length+(extraAction?1:0));
if(extraAction)assert(candidate.gain.some(a=>a.name===extraAction));
assert.deepEqual(candidate.gain.filter(a=>a.name!==extraAction),base.gain);
assert.deepEqual(candidate.skinJointCounts,base.skinJointCounts);
assert.equal(candidate.meshCount,base.meshCount);
assert(candidate.bytes-base.bytes<60000);
console.log(JSON.stringify({
 identicalAuthoredAnimationKeyData:true,actionCount:candidate.gain.length,
 previousBytes:base.bytes,outputBytes:candidate.bytes,skinnedMeshNodes:candidate.meshCount,
},null,2));
