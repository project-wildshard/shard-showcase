// Usage: node compare-clip-keys.mjs previous.glb candidate.glb
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

function inspect(file) {
 const bytes=readFileSync(file);
 assert.equal(bytes.toString('ascii',0,4),'glTF');
 const jsonLength=bytes.readUInt32LE(12), data=JSON.parse(bytes.toString('utf8',20,20+jsonLength));
 const bin=bytes.subarray(28+jsonLength);
 const fromAccessor=i=>{
  const a=data.accessors[i],v=data.bufferViews[a.bufferView];
  assert.equal(a.componentType,5126);
  assert(!v.byteStride&&!a.sparse);
  const components={SCALAR:1,VEC3:3,VEC4:4}[a.type];
  assert(components);
  const start=(v.byteOffset??0)+(a.byteOffset??0);
  return bin.subarray(start,start+components*a.count*4).toString('base64');
 };
 const keys=data.animations.map(clip=>[clip.name,clip.channels.map(({target,sampler:i})=>{
  const s=clip.samplers[i];
  return [data.nodes[target.node].name,target.path,s.interpolation,fromAccessor(s.input),fromAccessor(s.output)];
 }).sort()]);
 const triangles=data.nodes.filter(n=>n.mesh!=null).reduce((n,o)=>n+data.meshes[o.mesh].primitives.reduce((sum,x)=>sum+data.accessors[x.indices].count/3,0),0);
 return {bytes:bytes.length,channels:keys.reduce((n,x)=>n+x[1].length,0),clipKeysSha256:createHash('sha256').update(JSON.stringify(keys)).digest('hex'),triangles};
}
assert.equal(process.argv.length,4,'Supply two GLB paths.');
const [before,after]=process.argv.slice(2).map(inspect);
assert.equal(before.clipKeysSha256,after.clipKeysSha256);
console.log(JSON.stringify({before,after},null,2));
