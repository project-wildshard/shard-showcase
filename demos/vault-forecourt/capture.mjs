import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
  args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'E04-E08 local Vault surface art study; no keycard, collision, native placement or portal transport.',frames:{}};
try {
  for(const mode of ['arrival','threshold','flue'])for(const [name,w,h,isMobile] of [
    ['desktop',1320,800,false],['portrait',402,874,true]]){
    const page=await browser.newPage({viewport:{width:w,height:h},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load resource: the server responded with a status of 404'))errors.push(m.text())});
    page.on('response',res=>{if(res.status()>=400&&!res.url().endsWith('favicon.ico'))errors.push(res.status()+' '+res.url())});
    await page.goto(url+'?view='+mode+'&still');
    try{await page.waitForSelector('html[data-ready=true]',{timeout:25000})}
    catch(e){throw new Error((await page.locator('#error').textContent())+' '+errors.join('; '),{cause:e})}
    const data=await page.evaluate(()=>window.galleryProof());
    await page.screenshot({path:out+'/'+mode+'-'+name+'.png'});
    assert.equal(data.view,mode);assert.equal(data.still,true);assert.equal(data.visualPhase,.827);
    assert.equal(data.total,528);assert.equal(data.floor,528);
    assert.equal(data.apertureHits,0);assert.equal(data.apertureSamples,99);
    assert.ok(data.treads.every((y,i)=>y!==null&&Math.abs(y-(7-i)*.155)<.001),JSON.stringify(data));
    assert.ok(Math.abs(data.archSill-1.085)<1e-9,JSON.stringify(data));
    assert.ok(data.draws<560&&data.triangles<1500000,JSON.stringify(data));
    assert.deepEqual(errors,[]);
    proof.frames[mode+'-'+name]={viewport:[w,h],...data};
    await page.close();
  }
  const motion=await browser.newPage({viewport:{width:402,height:874},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await motion.goto(url+'?view=arrival');
  await motion.waitForSelector('html[data-ready=true]');
  await motion.waitForFunction(()=>window.galleryProof().visualPhase>1.12);
  const state=await motion.evaluate(()=>window.galleryProof());
  assert.equal(state.still,false);assert.ok(state.visualPhase>1.12);
  proof.visualMotion={separatePortraitCheck:true,phaseAdvanced:true};
  await motion.emulateMedia({reducedMotion:'reduce'});
  await motion.reload();
  await motion.waitForSelector('html[data-ready=true]');
  const reduced=await motion.evaluate(()=>window.galleryProof());
  assert.equal(reduced.still,true);assert.equal(reduced.visualPhase,.827);
  proof.visualMotion.reducedMotionIsStill=true;
  await motion.close();
  await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
} finally {await browser.close()}
