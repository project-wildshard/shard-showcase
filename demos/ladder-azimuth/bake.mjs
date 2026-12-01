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
  const [{GLTFExporter}, {GLTFLoader}, T, {marker,louver,enamel}]=await Promise.all([
   import('three/addons/exporters/GLTFExporter.js'),import('three/addons/loaders/GLTFLoader.js'),
   import('three'),import(new URL('kit.mjs',base).href)
  ]);
  const out=[];
  for(const [file,object] of [['wsc-module-068-vault-ledge-light.glb',louver()],['wsc-prop-118-ladder-azimuth.glb',(()=>{const p=marker(),e=enamel('01','LADDER',1);e.position.z=.032;p.add(e);return p;})()]]){
   const ab=await new GLTFExporter().parseAsync(object,{binary:true,maxTextureSize:256});
   const scene=(await new GLTFLoader().parseAsync(ab,'')).scene;
   const ext=o=>new T.Box3().setFromObject(o,true).getSize(new T.Vector3()).toArray();
   const [before,after]=[ext(object),ext(scene)];
   if(before.some((x,i)=>Math.abs(x-after[i])>1e-5))throw Error('Export changed dimensions '+file);
   let triangles=0;scene.traverse(o=>{if(o.isMesh){
    triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
   }});
   out.push({file,bytes:[...new Uint8Array(ab)],size:after.map(v=>+v.toFixed(5)),triangles});
  }
  return out;
 },url.toString());
 const proof={scope:'Standalone and exact browser reimports; no level transforms, donors or navigation.',models:[]};
 for(const {file,bytes,size,triangles} of files){
  const buf=Buffer.from(bytes);assert.equal(buf.toString('ascii',0,4),'glTF');
  assert.ok(size.every(m=>m>0)&&buf.length<800000);
  await writeFile(new URL(file,import.meta.url),buf);
  proof.models.push({file,size,triangles,bytes:buf.length,sha256:createHash('sha256').update(buf).digest('hex')});
 }
 await writeFile(new URL('asset-proof.json',import.meta.url),JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
