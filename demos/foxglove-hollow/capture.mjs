import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,output]=process.argv.slice(2);
if(!url||!output)throw Error('Usage: capture.mjs /demos/park-gate-verge/ output_dir');
await mkdir(output,{recursive:true});
const launch={args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS||'[]')};
if(process.env.CHROMIUM_BINARY)launch.executablePath=process.env.CHROMIUM_BINARY;
const browser=await chromium.launch(launch),proof={};
try{
 for(const [screen,width,height] of [['desktop',1320,800],['portrait',402,874]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  page.setDefaultTimeout(35000);
  const errors=[];
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  page.on('pageerror',e=>errors.push(e.message));
  for(const [shot,baseline] of [['bank',false],['spires',false],['trail',false],['bank',true]]){
   const dest=new URL(url);dest.searchParams.set('hollow',baseline?'before':'1');dest.searchParams.set('view',shot);
   await page.goto(dest.href);
   try{await page.waitForFunction(()=>document.documentElement.dataset.ready==='true')}catch(e){throw Error(e.message+' '+errors.join('; '))}
   if(errors.length)throw Error(errors.join('; '));
   const key=(baseline?'before':shot)+'-'+screen;
   proof[key]=await page.evaluate(()=>({bank:window.hollowProof,park:window.parkProof()}));
   await page.screenshot({path:output+'/'+key+'.png'});
  }
  if(screen==='desktop'){
   const d=new URL(url);d.searchParams.set('hollow','1');await page.goto(d.href);await page.waitForFunction(()=>document.documentElement.dataset.ready==='true');
   const exports=await page.evaluate(async()=>{
    const {GLTFExporter}=await import('/__brasswick_deps__/three/examples/jsm/exporters/GLTFExporter.js');
    const {GLTFLoader}=await import('/__brasswick_deps__/three/examples/jsm/loaders/GLTFLoader.js');
    const T=await import('/__brasswick_deps__/three/build/three.module.js');
    const parser=new GLTFLoader(),exp=new GLTFExporter(),result=[];
    for(const [filename,source] of [['wsc-module-093-foxglove-bank.glb',window.hollowAssets.bank],['wsc-prop-152-foxglove-clump.glb',window.hollowAssets.plant]]){
     const root=source.clone(true);root.position.set(0,0,0);
     root.traverse(o=>{delete o.userData.seams});
     const bytes=await exp.parseAsync(root,{binary:true,maxTextureSize:256,onlyVisible:true});
     const gltf=await parser.parseAsync(bytes,'');
     const box=new T.Box3().setFromObject(gltf.scene,true);
     let triangles=0,meshes=0;
     gltf.scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3}});
     if(!box.getSize(new T.Vector3()).toArray().every(n=>n>0&&Number.isFinite(n)))throw Error('Empty or invalid asset bounds');
     const u=new Uint8Array(bytes);let bin='';
     for(let start=0;start<u.length;start+=16384)bin+=String.fromCharCode(...u.subarray(start,start+16384));
     result.push({filename,b64:btoa(bin),bytes:u.length,triangles,meshes,min:box.min.toArray(),max:box.max.toArray()});
    }
    return result;
   });
   for(const {filename,b64,...metrics} of exports){
    const buffer=Buffer.from(b64,'base64');
    const {createHash}=await import('node:crypto');
    await writeFile(output+'/'+filename,buffer);
    (proof.assets??=[]).push({filename,...metrics,sha256:createHash('sha256').update(buffer).digest('hex')});
   }
  }
  await page.close();
 }
 const b=proof['before-desktop'].park,a=proof['bank-desktop'].park;
 for(const k of ['lanes','wallSize','wallAxis','cellCount','wayfinders','trailProbeCount','trailHits','maxTrailStep']){
  if(JSON.stringify(a[k])!==JSON.stringify(b[k]))throw Error('Original scene witness changed: '+k);
 }
 for(const k of ['basis','length','surfaceHits','checked','clearanceChecks','blocked','benches','pathJoin']){
  if(JSON.stringify(a.crossingProof[k])!==JSON.stringify(b.crossingProof[k]))throw Error('Original connected route changed: '+k);
 }
 await writeFile(output+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
