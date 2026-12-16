import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
function glb(file,featured=false){
 const b=readFileSync(file);assert.equal(b.toString('utf8',0,4),'glTF');
 assert.equal(b.readUInt32LE(4),2);const len=b.readUInt32LE(12);
 const d=JSON.parse(b.toString('utf8',20,20+len)),base=28+len;
 const info=i=>{
  const a=d.accessors[i],v=d.bufferViews[a.bufferView];
  const components={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type],width={5121:1,5123:2,5125:4,5126:4}[a.componentType],bytes=components*width;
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
 const meshes=d.meshes.map(m=>[m.name,m.primitives.map(p=>[
  Object.entries(p.attributes).sort().map(([attribute,index])=>[attribute,info(index)]),
  p.indices===undefined?null:info(p.indices),
  p.material===undefined?null:d.materials[p.material].name,
 ])]).sort((a,b)=>a[0].localeCompare(b[0]));
 const images=(d.images??[]).map(i=>{
  const v=d.bufferViews[i.bufferView];
  return [i.name,i.mimeType,createHash('sha256').update(b.subarray(base+(v.byteOffset??0),base+(v.byteOffset??0)+v.byteLength)).digest('hex')];
 }).sort((a,b)=>a[0].localeCompare(b[0]));
 const morphs=d.meshes.filter(m=>m.primitives.some(p=>p.targets?.length)).map(m=>[
  m.name,m.extras?.targetNames??[],m.weights??[],
  m.primitives.map(p=>(p.targets??[]).map(target=>Object.keys(target).sort())),
 ]);
 const capeNormal=d.meshes.find(m=>m.name.startsWith('Russet mantle'))?.primitives[0].attributes.NORMAL;
 const capeNormals=[];
 if(capeNormal!==undefined){
  const a=d.accessors[capeNormal],v=d.bufferViews[a.bufferView],at=base+(v.byteOffset??0)+(a.byteOffset??0);
  assert(a.componentType===5126&&a.type==='VEC3');
  const step=v.byteStride??12;
  for(let i=0;i<a.count;i++)for(let j=0;j<3;j++)capeNormals.push(b.readFloatLE(at+i*step+4*j));
 }
 return {joints,clips,meshes,images,morphs,capeNormals,materials:d.materials,textureMaterials:tex.length,size:b.length};
}
const [basePath,finalPath,...options]=process.argv.slice(2);
const a=glb(basePath),b=glb(finalPath,true);
assert.deepEqual(b.joints,a.joints,'Rest joints changed');
if(options.includes('--impact-delta')){
 assert.deepEqual(b.meshes,a.meshes,'Attack-only revision changed exported geometry');
 assert.deepEqual(b.images,a.images,'Attack-only revision changed embedded textures');
}
if(options.includes('--surface-delta')){
 assert.deepEqual(b.meshes,a.meshes,'Material-only revision changed exported geometry');
 assert.deepEqual(b.images.map(i=>i.slice(0,2)),a.images.map(i=>i.slice(0,2)),'Texture channels changed identity');
 const changedMaps=b.images.filter((i,k)=>i[2]!==a.images[k][2]).map(i=>i[0]);
 assert.deepEqual(changedMaps,[
  'Hardened furnace iron Base color',
  'Hardened furnace iron Packed roughness and metallic',
  'Hardened furnace iron Tangent normals',
 ]);
}
if(options.includes('--reaction-delta')||options.includes('--defeat-only')){
 assert.deepEqual(b.meshes,a.meshes,'Reaction-only revision changed exported geometry');
 assert.deepEqual(b.images,a.images,'Reaction-only revision changed embedded textures');
}
if(options.includes('--silhouette-delta')){
 assert.deepEqual(b.images,a.images,'A geometry-only re-cut changes no baked maps');
 assert.deepEqual(b.meshes.map(m=>m[0]),a.meshes.map(m=>m[0]),'No new character parts');
 const specific=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i])).map(m=>m[0]);
 assert(specific.length>0&&specific.length<64);
 assert(specific.every(name=>/cheek|enamel cheek|fastening|mantle|wool hem|blanket stitches/i.test(name)),specific.join(', '));
}
if(options.includes('--visor-armour-delta')){
 assert.deepEqual(b.images,a.images,'No baked texture channels changed');
 assert.deepEqual(b.meshes.map(m=>m[0]),a.meshes.map(m=>m[0]),'No extra imported parts');
 const changes=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i])).map(m=>m[0]);
 assert(changes.length>=6&&changes.length<=10,changes.join(', '));
 assert(changes.every(name=>/Pale split enamel brow|Scuffed lower visor lip|Smoke-tinted lens|Asymmetrical forged shoulder|Bright edge only where lames wear/i.test(name)),changes.join(', '));
}
if(options.includes('--visor-mantle-delta')){
 assert.deepEqual(b.images,a.images,'No baked textures changed');
 assert.deepEqual(b.meshes.map(m=>m[0]),a.meshes.map(m=>m[0]),'Clothing and visor were altered, not duplicated');
 const changes=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i])).map(m=>m[0]);
 assert(changes.length>=39&&changes.length<64,changes.join(', '));
 assert(changes.every(name=>/Pale split enamel brow|Scuffed lower visor lip|Smoke-tinted lens|Asymmetrical forged shoulder|Bright edge only where lames wear|mantle|wool hem|blanket stitches/i.test(name)),changes.join(', '));
}
if(options.includes('--cuisse-delta')){
 assert.deepEqual(b.images,a.images,'Thigh armour reuses the existing materials');
 const thigh=/^(Long folded steel cuisse|Turned lower edge of thigh guard)/;
 assert.equal(b.meshes.filter(([name])=>thigh.test(name)).length,2);
 assert.deepEqual(b.meshes.filter(([name])=>!thigh.test(name)),a.meshes,
  'All previously authored meshes must be unchanged');
}
if(options.includes('--mantle-motion-delta')){
 assert.deepEqual(b.images,a.images,'Cloth motion must not change baked materials');
 const omitCapeNormals=([name,parts])=>[name,parts.map(([attrs,...rest])=>[
  name.startsWith('Russet mantle')?attrs.filter(([key])=>key!=='NORMAL'):attrs,...rest])];
 assert(JSON.stringify(b.meshes.map(omitCapeNormals))===JSON.stringify(a.meshes.map(omitCapeNormals)),
  'The neutral mesh, positions, and cut topology must remain the same');
 assert(a.capeNormals.length>0&&b.capeNormals.length===a.capeNormals.length);
 assert(a.capeNormals.every((v,i)=>Math.abs(v-b.capeNormals[i])<=.00012),
  'The exporter may recalculate neutral cloth normals within 0.00012 only');

 assert.equal(a.morphs.length,0);
 assert.equal(b.morphs.length,39);
 assert(b.morphs.every(([name,targets,weights,parts])=>
  /^(Russet mantle|Tucked rolled wool hem|Broken run of blanket stitches)/.test(name)
  &&targets.length===1&&targets[0]==='MantleDrag'&&weights.length===1&&weights[0]===0
  &&parts.every(p=>p.length===1&&p[0].includes('POSITION'))));
}
if(options.includes('--lead-turn-delta')){
 assert(JSON.stringify(b.meshes)===JSON.stringify(a.meshes),'Only animation buffers may change');
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
 for(const clip of a.clips.filter(x=>x.name.startsWith('Executioner Step Turn'))){
  const preserves=([joint])=>!/^chest$|^head$|^(upper|fore|hand)[LR]$/.test(joint);
  const changed=b.clips.find(x=>x.name===clip.name);
  assert.deepEqual(changed.channels.filter(preserves),clip.channels.filter(preserves),
   'Hips, feet, and the existing ninety degree turn must keep their keyframes');
 }
}
if(options.includes('--rear-tail-delta')){
 const cloth=/^(Russet mantle|Tucked rolled wool hem|Broken run of blanket stitches)/;
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 assert(JSON.stringify(b.meshes.filter(([name])=>!cloth.test(name)))===
  JSON.stringify(a.meshes.filter(([name])=>!cloth.test(name))),
  'Only the rear cut of the mantle, hem, and stitching may change');
 assert.deepEqual(b.images,a.images);assert.deepEqual(b.morphs,a.morphs);
 const down=x=>x.clips.find(c=>c.name==='Executioner Defeat').channels.filter(
  ([joint,path])=>joint!=='root'||path!=='translation');
 assert.deepEqual(down(b),down(a),'Only the grounded fall root offset may change');
}
if(options.includes('--stalk-posture-only')){
 assert.deepEqual(b.meshes,a.meshes);assert.deepEqual(b.images,a.images);assert.deepEqual(b.morphs,a.morphs);
 const motion=x=>x.clips.find(c=>c.name==='Executioner Stalk').channels;
 assert.deepEqual(motion(b).map(c=>c.slice(0,4)),motion(a).map(c=>c.slice(0,4)),'Stalk key times must not change');
 const motionAllowed=/^(?:pelvis|chest|neck|head|apron|upper[LR]|fore[LR]|hand[LR]|thigh[LR]|shin[LR]|foot[LR])$/;
 assert.deepEqual(motion(b).filter(([n])=>!motionAllowed.test(n)),motion(a).filter(([n])=>!motionAllowed.test(n)));
}
if(options.includes('--stalk-carry-only')){
 assert.deepEqual(b.meshes,a.meshes);assert.deepEqual(b.images,a.images);assert.deepEqual(b.morphs,a.morphs);
 const motion=x=>x.clips.find(c=>c.name==='Executioner Stalk').channels;
 const arms=([joint])=>/^(upper|fore|hand)[LR]$/.test(joint);
 assert.deepEqual(motion(b).filter(c=>!arms(c)),motion(a).filter(c=>!arms(c)));
 assert.deepEqual(motion(b).map(c=>c.slice(0,4)),motion(a).map(c=>c.slice(0,4)));
}
if(options.includes('--stalk-plant-delta')){
 assert.deepEqual(b.meshes,a.meshes);assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.materials,a.materials);assert.deepEqual(b.morphs,a.morphs);
 const upper=x=>x.clips.find(c=>c.name==='Executioner Stalk').channels.filter(
   ([joint])=>!/^(thigh|shin|foot)[LR]$/.test(joint));
 assert.deepEqual(upper(b),upper(a),'All pose changes must stay in stalk leg joints');
}
if(options.includes('--weighted-apron-delta')){
 assert.deepEqual(a.meshes.map(([name])=>name),b.meshes.map(([name])=>name));
 const altered=b.meshes.filter((mesh,i)=>JSON.stringify(mesh)!==JSON.stringify(a.meshes[i]));
 assert.equal(altered.length,4);
 assert(altered.every(([name])=>/^(Weighted split-front cloth, one long cut|Folded skirt hem)(\.\d+)?$/.test(name)),altered.map(([n])=>n).join(', '));
 assert.deepEqual(b.images,a.images);assert.deepEqual(b.materials,a.materials);assert.deepEqual(b.morphs,a.morphs);
 for(const name of ['Executioner Hit','Executioner Planted Strike and Return','Executioner Stalk']){
  const untouched=x=>x.clips.find(c=>c.name===name).channels.filter(([joint,path])=>joint!=='apron'||path!=='rotation');
  assert.deepEqual(untouched(b),untouched(a),'The torso, gloves, root and legs must keep their exact motion');
 }
}
if(options.includes('--wool-sheen-delta')){
 assert.deepEqual(b.meshes,a.meshes);
 assert.deepEqual(b.images,a.images);assert.deepEqual(b.morphs,a.morphs);
 const wool='Iron-red twilled mantle';
 const others=x=>x.materials.filter(m=>m.name!==wool);
 assert.deepEqual(others(b),others(a),'Only the red twill can pick up the fiber rim');
 const old=a.materials.find(m=>m.name===wool),newMat=b.materials.find(m=>m.name===wool);
 const {extensions,...surface}=newMat;
 assert.deepEqual(surface,old,'The albedo weave, roughness map and normal map must not be repainted');
 assert.deepEqual(Object.keys(extensions),['KHR_materials_sheen']);
 const rim=extensions.KHR_materials_sheen;
 assert(rim.sheenColorFactor[0]>.12&&rim.sheenColorFactor[0]<.16);
 assert(rim.sheenColorFactor[1]<.06&&rim.sheenColorFactor[2]<.04);
 assert(rim.sheenRoughnessFactor>.79);
}
if(options.includes('--bellows-return-delta')){
 assert.deepEqual(b.meshes,a.meshes);
 assert.deepEqual(b.images,a.images);assert.deepEqual(b.morphs,a.morphs);
 const fixed=x=>x.clips.find(c=>c.name==='Executioner Bellows Break').channels.filter(
   ([joint])=>!(/^(upper|fore|hand)[LR]$/.test(joint)||joint==='head'));
 assert.deepEqual(fixed(b),fixed(a),'Root, chest, legs and apron must retain the original authored contact');
}
if(options.includes('--bellows-silhouette-delta')){
 assert(JSON.stringify(b.meshes)===JSON.stringify(a.meshes));
 assert.deepEqual(b.images,a.images);assert.deepEqual(b.morphs,a.morphs);
 const nonArm=x=>x.clips.find(c=>c.name==='Executioner Bellows Break').channels.filter(
   ([joint])=>!/^(upper|fore|hand)[LR]$/.test(joint));
 assert.deepEqual(nonArm(b),nonArm(a),'The actual stance, release timing and body path cannot change');
}
if(options.includes('--greave-ties-delta')){
 const tie=([name])=>name.startsWith('Lapped leather greave tie');
 assert.equal(b.meshes.filter(tie).length,4);
 assert(JSON.stringify(b.meshes.filter(x=>!tie(x)))===JSON.stringify(a.meshes),
  'Only the four fitted leather ties may be added');
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
}
if(options.includes('--forged-limb-armor-delta')){
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 const altered=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i]));
 const rim=/^(Segmented forge gauntlet cuff|Gauntlet contact wear|Tall rolled forge greave with a center crease|Oxblood darkened greave fold|Beveled center-ridge kneecap|Ground kneecap rim)(\.\d+)?$/;
 assert.equal(altered.length,16,altered.map(([n])=>n).join(', '));
 assert(altered.every(([name])=>rim.test(name)),altered.map(([n])=>n).join(', '));
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
}
if(options.includes('--hooked-cap-delta')){
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 const altered=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i]));
 assert.equal(altered.length,2);
 assert(altered.every(([name])=>/^(Asymmetrical forged shoulder, tier 0|Bright edge only where lames wear)$/.test(name)),
  altered.map(([n])=>n).join(', '));
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
}
if(options.includes('--gusset-delta')){
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 const altered=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i]));
 assert.equal(altered.length,1);
 assert.match(altered[0][0],/^Waist and saddle pelvis/);
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
}
if(options.includes('--fitted-mantle-delta')){
 const cloth=/^(Russet mantle|Tucked rolled wool hem|Broken run of blanket stitches)/;
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 assert(JSON.stringify(b.meshes.filter(([name])=>!cloth.test(name)))===
  JSON.stringify(a.meshes.filter(([name])=>!cloth.test(name))),
  'Only the short shoulder and its hem/stitches may be refitted');
 assert.deepEqual(b.images,a.images);
 assert.equal(b.morphs.length,3);
 for(const [name,targets,weights,prims] of b.morphs){
  const isCape=name.startsWith('Russet mantle');
  assert.deepEqual(targets,isCape?['MantleDrag','ForearmTuck']:['MantleDrag']);
  assert.deepEqual(weights,isCape?[0,0]:[0]);
  assert(prims.every(parts=>parts.every(keys=>keys.includes('POSITION'))));
 }
 const fixed=x=>x.clips.find(c=>c.name==='Executioner Defeat').channels.filter(
  ([joint,path])=>joint!=='root'||path!=='translation');
 assert.deepEqual(fixed(b),fixed(a),'The shoulder re-cut can refit floor settling only');
}
if(options.includes('--closed-cuirass-delta')){
 const shell=/^(Cupped forge-iron breast|Hand cut cuirass edge|Spalled bottom seam)/;
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 const altered=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i]));
 assert.equal(altered.length,6);
 assert(altered.every(([name])=>shell.test(name)),altered.map(([n])=>n).join(', '));
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
}
if(options.includes('--canted-mask-delta')){
 const mask=/^(Pale split enamel brow|Scuffed lower visor lip|Enamel cheek plate|Cheek folded edge|Recessed flange fastening|Smoke-tinted lens|Pale forged nose bridge|Ventral iron jaw)/;
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 const altered=b.meshes.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(a.meshes[i]));
 assert(altered.length>=10);
 assert(altered.every(([name])=>mask.test(name)),altered.map(([n])=>n).join(', '));
 assert.deepEqual(b.images,a.images);
 assert.deepEqual(b.morphs,a.morphs);
}

if(options.includes('--jack-delta')){
 const textile=([name])=>/^(Recessed leather cuirass underbody|Waist leather belt)/.test(name);
 assert.deepEqual(b.meshes.map(([name])=>name),a.meshes.map(([name])=>name));
 assert(JSON.stringify(b.meshes.filter(m=>!textile(m)))===JSON.stringify(a.meshes.filter(m=>!textile(m))),
  'Only the existing jacket and belt may be remapped');
 assert.deepEqual(b.morphs,a.morphs);
 const prior=new Map(a.images.map(image=>[image[0],image]));
 const extra=b.images.filter(image=>!prior.has(image[0]));
 assert.deepEqual(extra.map(image=>image[0]),[
  'Soot-dark quilted saddlers linen Base color',
  'Soot-dark quilted saddlers linen Packed roughness and metallic',
  'Soot-dark quilted saddlers linen Tangent normals',
 ]);
 assert.deepEqual(b.images.filter(image=>prior.has(image[0])),a.images);
 const jacket=b.meshes.find(([name])=>name.startsWith('Recessed leather cuirass underbody'));
 const belt=b.meshes.find(([name])=>name.startsWith('Waist leather belt'));
 assert(jacket[1].every(([attrs,,material])=>attrs.some(([key])=>key==='TEXCOORD_0')&&
  material==='Soot-dark quilted saddlers linen'));
 assert(belt[1].every(([,,material])=>material==='Auburn oiled strap leather'));
 assert(b.size-a.size<110_000,'Use the compact jack bake instead of adding three full-resolution textures');
}
if(options.includes('--seam-batch-delta')){
 const seam=([name])=>name.startsWith('Broken run of blanket stitches');
 assert.equal(a.meshes.filter(seam).length,37);assert.equal(b.meshes.filter(seam).length,1);
 assert(a.morphs.length===39&&b.morphs.length===3);
 assert(JSON.stringify(b.meshes.filter(m=>!seam(m)))===JSON.stringify(a.meshes.filter(m=>!seam(m))),
  'Only the stitched hem draw submissions may be merged');
 assert.deepEqual(b.images,a.images);
}
const allowed=new Set((options.includes('--stalk-posture-only')||options.includes('--stalk-carry-only')||options.includes('--stalk-plant-delta'))?['Executioner Stalk']:options.includes('--weighted-apron-delta')?['Executioner Hit','Executioner Planted Strike and Return','Executioner Stalk']:(options.includes('--bellows-return-delta')||options.includes('--bellows-silhouette-delta'))?['Executioner Bellows Break']:(options.includes('--rear-tail-delta')||options.includes('--fitted-mantle-delta'))?['Executioner Defeat']:options.includes('--lead-turn-delta')?['Executioner Step Turn L','Executioner Step Turn R']:options.includes('--silhouette-delta')||options.includes('--defeat-only')||options.includes('--visor-mantle-delta')?['Executioner Defeat']:options.includes('--reaction-delta')?
 ['Executioner Defeat','Executioner Hit']:options.includes('--featured-all')?
 ['Executioner Bellows Break','Executioner Closed Guard','Executioner Defeat','Executioner Hit',
  'Executioner Planted Strike and Return','Executioner Stalk']:options.includes('--impact-delta')?
 ['Executioner Bellows Break','Executioner Planted Strike and Return']:options.includes('--staged')?
 ['Executioner Bellows Break','Executioner Closed Guard','Executioner Planted Strike and Return','Executioner Stalk']:
 options.includes('--weighted')?['Executioner Closed Guard','Executioner Stalk']:[]);
const changed=b.clips.filter((c,i)=>JSON.stringify(c)!==JSON.stringify(a.clips[i])).map(c=>c.name);
assert.deepEqual(changed,[...allowed],'Only approved action key buffers may change');
assert.deepEqual(b.clips.map(c=>c.name),a.clips.map(c=>c.name));
console.log(JSON.stringify({joints:b.joints.length,clips:b.clips.map(c=>c.name),reworkedClips:changed,
 unchangedAnimationChannels:(8-changed.length)*54,
 identicalActionChannels:b.clips.reduce((total,clip,i)=>total+clip.channels.filter((c,j)=>
   JSON.stringify(c)===JSON.stringify(a.clips[i].channels[j])).length,0),mantleMorphs:b.morphs.length,meshGeometryParity:options.includes('--stalk-posture-only')||options.includes('--stalk-carry-only')||options.includes('--stalk-plant-delta')||options.includes('--wool-sheen-delta')||options.includes('--bellows-return-delta')||options.includes('--bellows-silhouette-delta')||options.includes('--lead-turn-delta')||options.includes('--mantle-motion-delta')||options.includes('--impact-delta')||options.includes('--surface-delta')||options.includes('--reaction-delta')||options.includes('--defeat-only'),
 embeddedTextureParity:options.includes('--stalk-posture-only')||options.includes('--stalk-carry-only')||options.includes('--stalk-plant-delta')||options.includes('--weighted-apron-delta')||options.includes('--wool-sheen-delta')||options.includes('--bellows-return-delta')||options.includes('--greave-ties-delta')||options.includes('--forged-limb-armor-delta')||options.includes('--hooked-cap-delta')||options.includes('--gusset-delta')||options.includes('--fitted-mantle-delta')||options.includes('--closed-cuirass-delta')||options.includes('--canted-mask-delta')||options.includes('--seam-batch-delta')||options.includes('--bellows-silhouette-delta')||options.includes('--rear-tail-delta')||options.includes('--lead-turn-delta')||options.includes('--mantle-motion-delta')||options.includes('--impact-delta')||options.includes('--reaction-delta')||options.includes('--silhouette-delta')||options.includes('--defeat-only')||options.includes('--visor-armour-delta')||options.includes('--visor-mantle-delta')||options.includes('--cuisse-delta'),materialOnly:options.includes('--wool-sheen-delta')||options.includes('--surface-delta'),bakedPbrMaterials:b.textureMaterials,bytes:b.size},null,2));
