import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Browser art walkthrough on plan anchors. No native actor collision, shipped level, mounted gameplay or actual phone.',frames:{}};
try{
 for(const [size,width,height,isMobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width,height},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  for(const view of ['main','lane','threshold','paddock']){
   await page.goto(url+'?view='+view+'&clean');
   try{await page.waitForSelector('html[data-ready=true]',{timeout:35000})}
   catch(e){throw Error((await page.locator('#error').textContent())+' '+errors.join('; '),{cause:e})}
   const p=await page.evaluate(()=>window.routeProof());
   assert.equal(p.view,view);assert.equal(p.fences,80);
   assert.equal(p.downwardRays,1836);assert.equal(p.gateOpening,12);
   assert.ok(p.minStable>5.45&&p.minObelisk>4.5&&p.minGround>=.020&&p.maxGround<=.023);
   assert.ok(p.houseLots===18&&p.runnels===36&&p.medallions===5);
   assert.ok(p.drawCalls<450&&p.triangles<1600000,JSON.stringify(p));
   await page.screenshot({path:out+'/'+view+'-'+size+'.png'});
   proof.frames[view+'-'+size]={viewport:[width,height],...p};
  }
  await page.goto(url);
  await page.waitForSelector('html[data-ready=true]');
  const read=()=>page.evaluate(()=>window.routeProof().metres);
  await page.getByRole('button',{name:'Walk',exact:true}).click();
  await page.waitForFunction(()=>window.routeProof().metres>.34);
  await page.getByRole('button',{name:'Pause',exact:true}).click();
  const stopped=await read();
  await page.waitForTimeout(150);
  assert.equal(await read(),stopped);
  await page.getByRole('slider').fill('1000');
  assert.equal(+((await read()).toFixed(3)),152.879);
  assert.deepEqual(errors,[]);
  proof[size+'Controls']={walk:true,pause:true,scrubToEnd:true};
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
} finally {await browser.close()}
