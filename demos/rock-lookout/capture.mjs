import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
  args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'W9b local Rock Lookout composition only; no native navigation or real phone.',frames:{}};
try {
  for(const mode of ['vista','shelf'])for(const [name,w,h,isMobile] of [
    ['desktop',1320,800,false],['portrait',402,874,true]]){
    const page=await browser.newPage({viewport:{width:w,height:h},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load resource: the server responded with a status of 404'))errors.push(m.text())});
    page.on('response',res=>{if(res.status()>=400&&!res.url().endsWith('favicon.ico'))errors.push(res.status()+' '+res.url())});
    await page.goto(url+'?view='+mode);
    try{await page.waitForSelector('html[data-ready=true]',{timeout:25000})}
    catch(e){throw new Error((await page.locator('#error').textContent())+' '+errors.join('; '),{cause:e})}
    const data=await page.evaluate(()=>window.rockLookoutProof());
    await page.screenshot({path:out+'/'+mode+'-'+name+'.png'});
    assert.equal(data.view,mode);
    assert.equal(data.shelfY,16); assert.equal(data.houseInstances,10);
    assert.ok(data.calls<420&&data.triangles<1700000,JSON.stringify(data));
    assert.deepEqual(errors,[]);
    proof.frames[mode+'-'+name]={viewport:[w,h],...data};
    await page.close();
  }
  await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
} finally {await browser.close()}
