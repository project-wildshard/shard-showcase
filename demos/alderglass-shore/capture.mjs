import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import path from 'node:path';
const [url,out,fast,oneView,oneCut]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const keys={approach:.11,basin:.46,departure:.87}, viewportSizes={desktop:{width:1280,height:740},portrait:{width:390,height:760}};
const times=[...new Set([...Array.from({length:25},(_,i)=>i/24),...Object.values(keys),.38])].sort((a,b)=>a-b);
const receipt=(view,cut)=>path.join(out,'sample-'+view+'-'+cut+'.json');
if(oneView&&oneCut){
 const view=oneView,cut=oneCut,viewport=viewportSizes[view];
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS||'[]'),'--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport,deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.goto(url+'?mode='+cut,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:15000}).catch(e=>{throw Error(errors.join('\n')||e.message)});
  const proof=await page.evaluate(()=>window.galleryProof());
  assert.ok(proof.pathM===20);assert.equal(proof.collision.tested,909);assert.equal(proof.collision.miss,0);
  for(const [key,t] of Object.entries(keys)){
   await page.evaluate(q=>window.setRouteTime(q),t);
   await page.screenshot({timeout:90000,path:path.join(out,cut+'-'+view+'-'+key+'.png')});
  }
  await page.evaluate(()=>window.setBankDetail());
  await page.screenshot({timeout:90000,path:path.join(out,cut+'-'+view+'-detail.png')});
  if(fast==='film'&&cut==='shore'&&view==='portrait')for(let j=0;j<24;j++){
   await page.evaluate(q=>window.setRouteTime(q),j/23);
   await page.screenshot({timeout:90000,path:path.join(out,'walk-'+String(j).padStart(2,'0')+'.png')});
  }
  await page.evaluate(()=>window.measureAtLowRasterScale());
  const frames=await page.evaluate(async ts=>{const result=[];for(const t of ts){window.setRouteTime(t);result.push({t,...window.rendererStats()});await new Promise(r=>requestAnimationFrame(r));}return result;},fast==='fast'?Object.values(keys):times);
  assert.deepEqual(errors,[]);
  const by=(k)=>frames.reduce((s,f)=>s[k]>=f[k]?s:f);
  const r={proof,frames,keyframes:Object.fromEntries(Object.entries(keys).map(([k,t])=>[k,frames.find(f=>f.t===t)])),peakCalls:by('draws'),peakTris:by('triangles')};
  await writeFile(receipt(view,cut),JSON.stringify(r,null,2)+'\n');console.log(view,cut,r.peakCalls,r.peakTris);
 }finally{
   // Closing a software Chromium after a render burst can enter a long GPU drain.
   // Results and errors above are already recorded before this cleanup boundary.
   let timer;await Promise.race([browser.close().catch(()=>{}),new Promise(r=>timer=setTimeout(r,6000))]);clearTimeout(timer);
 }
}else{
 const report={};
 for(const view of fast==='fast'?['portrait']:Object.keys(viewportSizes)){
  const typ=report[view]={};
  for(const cut of ['original','shore']){
   if(fast!=='combine'){
    const s=spawnSync(process.execPath,[fileURLToPath(import.meta.url),url,out,fast==='fast'?'fast':'film',view,cut],{stdio:'inherit',timeout:240000});
    if(s.status!==0)throw Error(s.error?.message??view+' '+cut+' browser process failed');
   }
   typ[cut]=JSON.parse(await readFile(receipt(view,cut),'utf8'));
  }
  assert.deepEqual(typ.original.proof.collision,typ.shore.proof.collision);
  assert.deepEqual(typ.original.proof.positions,typ.shore.proof.positions);
  assert.equal(typ.original.proof.exposure,typ.shore.proof.exposure);
  assert.deepEqual(typ.original.proof.materialShape,typ.shore.proof.materialShape);
  assert.deepEqual(typ.original.proof.screenPlacements,typ.shore.proof.screenPlacements);
  assert.deepEqual(typ.original.proof.backdrop,typ.shore.proof.backdrop);
  assert.deepEqual(typ.original.proof.shoreSources,typ.shore.proof.shoreSources);
  assert.equal(typ.original.proof.wetlineM,-.26);assert.equal(typ.shore.proof.wetlineM,-.26);
  assert.equal(typ.original.proof.shoreEnabled,false);assert.equal(typ.shore.proof.shoreEnabled,true);
  assert.equal(typ.shore.proof.screensRetained,19);
  assert.deepEqual(typ.original.frames,typ.shore.frames);
 }
 await writeFile(path.join(out,'proof.json'),JSON.stringify(report,null,2)+'\n');
}
