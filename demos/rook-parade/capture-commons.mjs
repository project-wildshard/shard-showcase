import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Brasswick civic fixtures, four archive locations, finished geometry only. No game interactions or progression.',frames:{}};
try {
 for(const view of ['commons','trophies','quests','contracts','feats']){
  for(const [name,width,height,isMobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
   const page=await browser.newPage({viewport:{width,height},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
   const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errs.push(r.status()+' '+r.url())});
   await page.goto(url+'?commons&view='+view);
   try{await page.waitForSelector('html[data-ready=true]',{timeout:25000})}catch(e){throw Error(errs.join('; ')||e.message)}
   const d=await page.evaluate(()=>window.galleryProof());
   assert.equal(d.hiddenWater,1);
   assert.deepEqual(d.civicProof.desks.map(d=>d.xz),[[-36,17],[-26,-17],[-42,-18],[-54,-12]]);
   assert.equal(d.civicProof.emptyFrameCount,12);
   assert.equal(d.civicProof.sampled,340);assert.equal(d.civicProof.floorHits,340);
   assert.equal(d.civicProof.blocked,0,JSON.stringify(d.civicProof));
   assert.ok(d.draws<1200&&d.triangles<2500000,JSON.stringify(d));
   assert.deepEqual(errs,[]);
   await page.screenshot({path:out+'/'+view+'-'+name+'.png',timeout:65000});
   proof.frames[view+'-'+name]={viewport:[width,height],...d};
   await page.close();
  }
 }
 await writeFile(out+'/commons-proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
