import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Brasswick to East Gate art route, not game collision or six-gate acceptance.',frames:{}};
try {
 for(const view of ['route','gate','overlook'])for(const [name,width,height,isMobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width,height},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url());});
  await page.goto(url+'?east&view='+view);
  try{await page.waitForSelector('html[data-ready=true]',{timeout:16000});}catch(e){throw Error(errors.join('; ')||e.message);}
  const data=await page.evaluate(()=>window.galleryProof());
  assert.equal(data.hiddenWater,1);
  assert.deepEqual(data.gateOrigin,[-8,6.245,0]);
  assert.ok(Math.abs(data.gateSpanMinY-6.245)<.001,JSON.stringify(data));
  assert.equal(data.traversal.floorCount,875);assert.equal(data.traversal.floorHits,875);
  assert.equal(data.traversal.clearanceChecks,375);assert.equal(data.traversal.blockedRays,0);
  assert.ok(data.obeliskHeight>5,JSON.stringify(data));
  assert.ok(data.counterCenter.every((m,i)=>Math.abs(m-[-66.15,.056,4.70][i])<.008),JSON.stringify(data));
  assert.ok(data.draws<1200&&data.triangles<2500000,JSON.stringify(data));
  assert.deepEqual(errors,[]);
  if(view==='route'){
   data.scrubber=await page.evaluate(()=>{
    const slider=document.querySelector('#west-controls input');
    const sample=Array.from({length:9},(_,i)=>{
     slider.value=String(125*i);slider.dispatchEvent(new Event('input'));
     return window.galleryProof().routeCamera;
    });
    slider.value='210';slider.dispatchEvent(new Event('input'));return sample;
   });
   assert.deepEqual(data.scrubber[0],[19,1.753,2.15]);assert.ok(data.scrubber[8].every((v,i)=>Math.abs(v-[79,1.753,0][i])<1e-8));
   for(let i=1;i<9;i++)assert.ok(data.scrubber[i][0]>data.scrubber[i-1][0]);
  }else await page.addStyleTag({content:'#west-controls{display:none}'});
  await page.screenshot({path:out+'/'+view+'-'+name+'.png',timeout:65000});
  proof.frames[view+'-'+name]={viewport:[width,height],...data};
  await page.close();
 }
 await writeFile(out+'/east-proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
