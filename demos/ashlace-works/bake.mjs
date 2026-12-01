import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const url=new URL(process.argv[2]);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await browser.newPage();
 await page.goto(new URL('bake.html',url).href);
 await page.waitForSelector('canvas');
 const files=await page.evaluate(async base=>{
  const [{GLTFExporter}, {GLTFLoader}, T, {shutter,cyclone}]=await Promise.all([
   import('three/addons/exporters/GLTFExporter.js'),import('three/addons/loaders/GLTFLoader.js'),
   import('three'),import(new URL('kit.mjs',base).href)
  ]);
  const out=[];
  for(const [file,object] of [['wsc-module-077-ashlace-cyclone.glb',cyclone()],['wsc-prop-128-ashlace-damper.glb',shutter()]]){
   const ab=await new GLTFExporter().parseAsync(object,{binary:true,maxTextureSize:256,animations:object.animations});
   const loaded=await new GLTFLoader().parseAsync(ab,'');const scene=loaded.scene;const clips=loaded.animations.map(a=>({name:a.name,duration:a.duration,tracks:a.tracks.length}));if(JSON.stringify(clips)!==JSON.stringify(object.animations.map(a=>({name:a.name,duration:a.duration,tracks:a.tracks.length}))))throw Error('Animation reimport '+file);
   const ext=o=>new T.Box3().setFromObject(o,true).getSize(new T.Vector3()).toArray();
   const [before,after]=[ext(object),ext(scene)];
   if(before.some((x,i)=>Math.abs(x-after[i])>1e-5))throw Error('Export changed dimensions '+file);
   let triangles=0;scene.traverse(o=>{if(o.isMesh){
    triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
   }});
   out.push({file,bytes:[...new Uint8Array(ab)],size:after.map(v=>+v.toFixed(5)),triangles,clips});
  }
  return out;
 },url.toString());
 const proof={scope:'Standalone and exact browser reimports; no level transforms, donors or navigation.',models:[]};
 for(const {file,bytes,size,triangles,clips} of files){
  const buf=Buffer.from(bytes);assert.equal(buf.toString('ascii',0,4),'glTF');
  assert.ok(size.every(m=>m>0)&&buf.length<1600000,file+' '+buf.length);
  await writeFile(new URL(file,import.meta.url),buf);
  proof.models.push({file,size,triangles,bytes:buf.length,clips,sha256:createHash('sha256').update(buf).digest('hex')});
 }
 await writeFile(new URL('asset-proof.json',import.meta.url),JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
