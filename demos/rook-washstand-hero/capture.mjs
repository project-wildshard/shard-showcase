import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import path from 'node:path';
const [url,out,fast,oneView,oneCut]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const filmFPS=Number(process.env.ROOK_FILM_FPS??4);
assert.ok([4,12,24].includes(filmFPS),'Use 4, 12 or 24 fixed captures per second');
const keys={approach:.24,basin:.46,departure:.63}, viewportSizes={desktop:{width:1280,height:740},portrait:{width:390,height:760}};
const times=[...new Set([...Array.from({length:25},(_,i)=>i/24),...Object.values(keys),.38])].sort((a,b)=>a-b);
const receipt=(view,cut)=>path.join(out,'sample-'+view+'-'+cut+'.json');
if(oneView&&oneCut){
 const view=oneView,cut=oneCut,viewport=viewportSizes[view];
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS||'[]'),'--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport,deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const destination=new URL(url);destination.searchParams.set('take',cut);
  await page.goto(destination.href,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:180000}).catch(e=>{throw Error(errors.join('\n')||e.message)});
  const proof=await page.evaluate(()=>window.galleryProof());
  assert.equal(proof.collision.tested,847);assert.equal(proof.collision.miss,0);assert.equal(proof.collision.objectOverlap,0);assert.equal(proof.hero.case,cut);assert.equal(proof.hero.excludedFixtures,0);
  for(const [key,t] of Object.entries(keys)){
   await page.evaluate(q=>window.setRouteTime(q),t);
   await page.screenshot({timeout:90000,path:path.join(out,cut+'-'+view+'-'+key+'.png')});
  }
  await page.evaluate(()=>window.setBankDetail());
  await page.screenshot({timeout:90000,path:path.join(out,cut+'-'+view+'-detail.png')});
  if(fast==='film'&&view==='portrait')for(let j=0;j<6*filmFPS;j++){
   await page.evaluate(([j,fps])=>{
    const t=j/fps;
    if(t<4.25)window.setRouteTime(.08+.75*Math.min(1,t/4));
    else{window.setBankDetail();window.setHeroTime(t-4.25);}
   },[j,filmFPS]);
   await page.screenshot({timeout:90000,path:path.join(out,(cut==='hero'?'walk-':'walk-original-')+String(j).padStart(2,'0')+'.png')});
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
  for(const cut of ['original','hero']){
   if(fast!=='combine'){
    const s=spawnSync(process.execPath,[fileURLToPath(import.meta.url),url,out,fast==='fast'?'fast':'film',view,cut],{stdio:'inherit',timeout:filmFPS===24?900000:filmFPS===12?600000:360000});
    if(s.status!==0)throw Error(s.error?.message??view+' '+cut+' browser process failed');
   }
   typ[cut]=JSON.parse(await readFile(receipt(view,cut),'utf8'));
  }
  const before=typ.original.proof,after=typ.hero.proof;
  assert.equal(before.pathM,after.pathM);
  assert.deepEqual(before.collision,after.collision);
  assert.deepEqual(before.visual,after.visual);
  assert.deepEqual(before.hero.court.paneCount,after.hero.court.paneCount);
  assert.deepEqual(before.positions,after.positions);
  assert.deepEqual(before.dressAABBs,after.dressAABBs);
  assert.equal(before.exposure,after.exposure);
  assert.deepEqual(before.weather,after.weather);
  assert.deepEqual(before.workBay,after.workBay);
  assert.equal(before.courses,after.courses);
  assert.deepEqual(before.hero.placement,after.hero.placement);
  assert.ok(after.hero.routeMin.margin>2);
 }
 await writeFile(path.join(out,'proof.json'),JSON.stringify(report,null,2)+'\n');
}
