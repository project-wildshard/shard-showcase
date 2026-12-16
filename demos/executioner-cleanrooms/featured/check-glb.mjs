import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
function glb(file,featured=false){
 const b=readFileSync(file);assert.equal(b.toString('utf8',0,4),'glTF');
 assert.equal(b.readUInt32LE(4),2);const len=b.readUInt32LE(12);
 const d=JSON.parse(b.toString('utf8',20,20+len)),base=28+len;
 const info=i=>{
  const a=d.accessors[i],v=d.bufferViews[a.bufferView];
  const components={SCALAR:1,VEC3:3,VEC4:4,MAT4:16}[a.type],width={5121:1,5123:2,5125:4,5126:4}[a.componentType],bytes=components*width;
  assert(bytes&&Number.isFinite(a.count));const at=base+(v.byteOffset??0)+(a.byteOffset??0),step=v.byteStride??bytes;
  const hash=createHash('sha256');
  for(let j=0;j<a.count;j++)hash.update(b.subarray(at+j*step,at+j*step+bytes));
  return [a.type,a.componentType,a.count,hash.digest('hex')];
 };
 assert.equal(d.skins.length,1);const skin=d.skins[0];
 const joints=skin.joints.map(i=>{
  const j=d.nodes[i];
  return [j.name,j.translation,j.rotation,j.scale];
 });
 assert.equal(joints.length,18);
 const clips=d.animations.map(a=>({
  name:a.name,channels:a.channels.map(c=>{
   const s=a.samplers[c.sampler];
   return [d.nodes[c.target.node].name,c.target.path,s.interpolation,info(s.input),info(s.output)];
  }).sort((a,b)=>(a[0]+a[1]).localeCompare(b[0]+b[1])),
 })).sort((a,b)=>a.name.localeCompare(b.name));
 assert.equal(clips.length,8);assert(clips.every(c=>c.channels.length===54));
 const tex=d.materials.filter(m=>m.normalTexture&&m.pbrMetallicRoughness?.metallicRoughnessTexture&&m.pbrMetallicRoughness?.baseColorTexture);
 if(featured){
  assert(tex.length>=4,'Materials must retain albedo, tangent normals and metal/roughness in the runtime model');
  assert(d.nodes.some(o=>o.name?.includes('wrapped weighted diagonal cape')));
  assert(d.nodes.some(o=>o.name?.includes('eye well')));
  assert(b.length<6_000_000,'Generated asset exceeded the combat budget');
 }
 return {joints,clips,textureMaterials:tex.length,size:b.length};
}
const [basePath,finalPath,...options]=process.argv.slice(2);
const a=glb(basePath),b=glb(finalPath,true);
assert.deepEqual(b.joints,a.joints,'Rest joints changed');
const allowed=new Set(options.includes('--weighted')?['Executioner Closed Guard','Executioner Stalk']:[]);
const changed=b.clips.filter((c,i)=>JSON.stringify(c)!==JSON.stringify(a.clips[i])).map(c=>c.name);
assert.deepEqual(changed,[...allowed],'Only approved action key buffers may change');
assert.deepEqual(b.clips.map(c=>c.name),a.clips.map(c=>c.name));
console.log(JSON.stringify({joints:b.joints.length,clips:b.clips.map(c=>c.name),reworkedClips:changed,
 unchangedAnimationChannels:(8-changed.length)*54,bakedPbrMaterials:b.textureMaterials,bytes:b.size},null,2));
