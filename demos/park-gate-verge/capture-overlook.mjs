import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Editorial W5a overlook art; Chromium desktop and emulated portrait, no native physics or physical-device claim.',frames:{}};
try{
 for(const view of ['wing','terrace','runout'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?overlook&view='+view);await page.waitForSelector('html[data-ready="true"]');
  const m=await page.evaluate(()=>window.parkProof());const k=view+'-'+name;
  await page.screenshot({path:out+'/'+k+'.png'});
  assert.equal(m.overlookProof.obstructions,0);
  assert.equal(m.overlookProof.hits,m.overlookProof.samples);
  assert.equal(m.view,view);assert.equal(m.trailHits,865);
  for(const [i,l] of m.lanes.entries()){
   assert.ok(Math.abs(l.toe-45)<.03&&Math.abs(l.span[0])<.03&&Math.abs(l.span[1]-45)<.03);
   assert.ok(Math.abs(l.crest-[2.4,3.6,4.8][i])<.07);
  }
  await page.goto(url+'?overlook&fulltrees&view='+view);await page.waitForSelector('html[data-ready="true"]');
  const full=await page.evaluate(()=>window.parkProof());
  assert.deepEqual(m.camera,full.camera);assert.ok(m.triangles<full.triangles);assert.deepEqual(errors,[]);
  proof.frames[k]={viewport:[w,h],...m,fullTreeTriangles:full.triangles,fullTreeDraws:full.draws};
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
