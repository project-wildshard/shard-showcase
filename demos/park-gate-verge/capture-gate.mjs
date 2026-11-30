import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Park Gate to the existing Juniper Verge path; no native controller or hover gameplay.',frames:{}};
try {
 for(const view of ['gatewalk','grove','junction','rest'])for(const [name,width,height,isMobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width,height},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
  const errs=[];page.on('pageerror',e=>errs.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errs.push(r.status()+' '+r.url());});
  await page.goto(url+'?crossing&view='+view);
  try{await page.waitForSelector('html[data-ready=true]',{timeout:25000})}catch(e){throw Error(errs.join('; ')||e.message);}
  const d=await page.evaluate(()=>window.parkProof());
  const q=d.crossingProof;
  assert.deepEqual(q.basis.mapGate,[-95,60]);
  assert.deepEqual(q.basis.localGate,[-83,-17]);
  assert.ok(q.length>100&&q.length<140,JSON.stringify(q));
  assert.equal(q.benches,2);assert.equal(q.trees,70);assert.ok(q.pathJoin>0);
  assert.equal(q.checked,1267);assert.equal(q.surfaceHits,1267,JSON.stringify(q));assert.equal(q.clearanceChecks,543);assert.equal(q.blocked,0,JSON.stringify(q));
  assert.equal(d.trailHits,865);assert.deepEqual(errs,[]);
  assert.ok(d.draws<900&&d.triangles<4000000,JSON.stringify(d));
  if(view==='grove'){
   d.slider=await page.evaluate(()=>{
    const slider=document.querySelector('#park-controls input');
    const result=Array.from({length:9},(_,i)=>{slider.value=125*i;slider.dispatchEvent(new Event('input'));return window.parkProof().camera;});
    slider.value='430';slider.dispatchEvent(new Event('input'));return result;
   });
   assert.deepEqual(d.slider[0],[-89,1.79,-17]);assert.ok(d.slider[8].every((n,i)=>Math.abs(n-[6.8,1.79,-21.17][i])<1e-8));
  }else await page.addStyleTag({content:'#park-controls{display:none}'});
  await page.screenshot({path:out+'/'+view+'-'+name+'.png',timeout:65000});
  proof.frames[view+'-'+name]={viewport:[width,height],...d};await page.close();
 }
 await writeFile(out+'/gate-proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
