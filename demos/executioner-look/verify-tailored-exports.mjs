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
const [before,after,mode]=process.argv.slice(2);
const guardedStalk=mode==='--stalk-hands';
const extraAction=guardedStalk?undefined:mode;
const [base,candidate]=[before,after].map(inspect);
assert([7,8].includes(base.gain.length));
assert.equal(candidate.gain.length,base.gain.length+(extraAction?1:0));
if(extraAction)assert(candidate.gain.some(a=>a.name===extraAction));
const allowed=new Set(['upper_armL','forearmL','handL',...Array.from({length:4},(_,i)=>'finger_'+i+'L')]);
const relative=c=>['translation','scale'].includes(c.path)&&(allowed.has(c.name.replaceAll('.',''))||c.name==='thumb.L');
const canChange=c=>c.path==='rotation'&&allowed.has(c.name.replaceAll('.',''));
const unchanged=actions=>actions.filter(a=>a.name!==extraAction).map(a=>
 guardedStalk&&a.name==='Executioner Stalk'?{...a,channels:a.channels.filter(c=>!canChange(c)&&!relative(c))}:a);
assert(JSON.stringify(unchanged(candidate.gain))===JSON.stringify(unchanged(base.gain)),'Unrelated animation tracks changed');
let edited=[],roundoff=0;
function getLimits(data){
 const b=Buffer.from(data,'base64');
 return [b.readFloatLE(0),b.readFloatLE(b.length-4)];
}
if(guardedStalk){
 const initial=base.gain.find(a=>a.name==='Executioner Stalk');
 const result=candidate.gain.find(a=>a.name==='Executioner Stalk');
 for(const c of result.channels.filter(canChange)){
  const old=initial.channels.find(x=>x.name===c.name&&x.path===c.path);
  assert(old);assert.deepEqual(getLimits(c.input),getLimits(old.input));
  if(old.output!==c.output)edited.push(c.name);
 }
 for(const c of result.channels.filter(relative)){
  const old=initial.channels.find(x=>x.name===c.name&&x.path===c.path);
  assert(old);assert.equal(old.input,c.input);assert.equal(old.interpolation,c.interpolation);
  const a=Buffer.from(old.output,'base64'),b=Buffer.from(c.output,'base64');
  assert.equal(a.length,b.length);
  for(let i=0;i<a.length;i+=4)roundoff=Math.max(roundoff,Math.abs(a.readFloatLE(i)-b.readFloatLE(i)));
 }
 assert(roundoff<.0000004);
 assert.equal(edited.length,7);
}
assert.deepEqual(candidate.skinJointCounts,base.skinJointCounts);
assert.equal(candidate.meshCount,base.meshCount);
assert(candidate.bytes-base.bytes<60000);
console.log(JSON.stringify({
 identicalAuthoredAnimationKeyData:!guardedStalk,...(guardedStalk?{onlyStalkRotationsChanged:edited,groundAndClipEndpointsUnchanged:true,otherArmChannelMaxRoundoff:roundoff}:{}),actionCount:candidate.gain.length,
 previousBytes:base.bytes,outputBytes:candidate.bytes,skinnedMeshNodes:candidate.meshCount,
},null,2));
