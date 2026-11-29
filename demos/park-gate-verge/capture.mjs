import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
  args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'W5a local park verge art; no native collision, scoring, traversal, or physical phone.',frames:{}};
try {
  for(const mode of ['trail','runup','verge'])for(const [name,w,h,isMobile] of [
    ['desktop',1320,800,false],['portrait',402,874,true]]){
    const page=await browser.newPage({viewport:{width:w,height:h},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load resource: the server responded with a status of 404'))errors.push(m.text())});
    page.on('response',res=>{if(res.status()>=400&&!res.url().endsWith('favicon.ico'))errors.push(res.status()+' '+res.url())});
    await page.goto(url+'?view='+mode);
    try{await page.waitForSelector('html[data-ready=true]',{timeout:25000})}
    catch(e){throw new Error((await page.locator('#error').textContent())+' '+errors.join('; '),{cause:e})}
    const data=await page.evaluate(()=>window.parkProof());
    await page.screenshot({path:out+'/'+mode+'-'+name+'.png'});
    assert.equal(data.view,mode);
    assert.equal(data.cellCount,6);assert.equal(data.wayfinders,2);
    assert.equal(data.trailHits,data.trailProbeCount);
    assert.ok(data.trailFixtureClearance>1.15&&data.maxTrailStep<.04,JSON.stringify(data));
    for(const [i,r] of data.lanes.entries()){
     assert.ok(Math.abs(r.span[0])<.03&&Math.abs(r.span[1]-45)<.03&&Math.abs(r.toe-45)<.03,JSON.stringify(r));
     assert.ok(Math.abs(r.crest-[2.4,3.6,4.8][i])<.07,JSON.stringify(r));
    }
    assert.ok(data.draws<650&&data.triangles<2500000,JSON.stringify(data));
    assert.deepEqual(errors,[]);
    proof.frames[mode+'-'+name]={viewport:[w,h],...data};
    await page.close();
  }
  await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
} finally {await browser.close()}
