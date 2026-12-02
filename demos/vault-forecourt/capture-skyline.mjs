import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2),parse=p=>readFile(new URL(p,import.meta.url));
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const results={scope:'Static forecourt skyline study. No gameplay, full-zone traversal or physical phone test.',pins:{},frames:{}};
for(const p of ['./scene.mjs','./skyline.mjs','./causeway.mjs','./kit.mjs','./skyline-asset-proof.json','../../project/layouts/e4-cover-bay-proof.json','../../public/assets/wildshard-art/wsc-arch-007-training-vault-portal.glb','../../public/assets/wildshard-art/e4-cover-bay-shell.glb'])results.pins[p]=createHash('sha256').update(await parse(p)).digest('hex');
try{
 for(const view of ['signal-route','signal-step','signal-detail'])for(const [device,w,h] of [['desktop',1320,800],['portrait',402,874]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:device==='portrait',hasTouch:device==='portrait',deviceScaleFactor:1});
  const errors=[];page.on('pageerror',x=>errors.push(x.message));
  const shot=new URL(url);shot.search=new URLSearchParams({still:'1',route:'1',skyline:'1',view});
  await page.goto(shot.href);await page.waitForFunction(()=>document.documentElement.dataset.ready);
  const proof=await page.evaluate(()=>window.galleryProof());
  assert.deepEqual(errors,[]);
  const key=view+'-'+device;results.frames[key]={viewport:[w,h],...proof};
  await page.screenshot({path:out+'/'+key+'.png'});
  console.log(key,JSON.stringify(proof.skyline));
  if(!process.env.DRAFT){
   assert.equal(proof.apertureHits,0);assert.equal(proof.floor,528);
   assert.equal(proof.route.supports,567);assert.equal(proof.route.clearanceSamples,243);assert.equal(proof.route.obstacles,0);
   assert.ok(proof.skyline.footSupport.every(y=>y!==null&&Math.abs(y-proof.skyline.mount[1])<.004));
   assert.deepEqual(proof.skyline.sightlines.map(s=>[s.clear,s.hit]),[[true,'f4ad43'],[true,'24ccb0']]);assert.ok(proof.skyline.frame.every(([x,y,z])=>Math.abs(x)<.90&&Math.abs(y)<.92&&z<1));
  }
  if(device==='desktop'&&view==='signal-route'){
   shot.searchParams.delete('skyline');await page.goto(shot.href);await page.waitForFunction(()=>document.documentElement.dataset.ready);
   const old=await page.evaluate(()=>window.galleryProof());
   assert.deepEqual(old.route,proof.route);assert.deepEqual(old.treads,proof.treads);assert.deepEqual(old.archBounds,proof.archBounds);assert.equal(old.apertureHits,proof.apertureHits);
   await page.screenshot({path:out+'/baseline.png'});results.beforeAfter={routeIdentical:true,treadsIdentical:true,portalBoundsIdentical:true};
  }
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(results,null,2)+'\n');
}finally{await browser.close()}
