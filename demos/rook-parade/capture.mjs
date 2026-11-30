import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
  args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'W1a local Main Street shopfront art study; no native shop, actor or controller traversal.',frames:{}};
try {
  for(const mode of ['street','rook','outfitter'])for(const [name,w,h,isMobile] of [
    ['desktop',1320,800,false],['portrait',402,874,true]]){
    const page=await browser.newPage({viewport:{width:w,height:h},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('Failed to load resource: the server responded with a status of 404'))errors.push(m.text())});
    page.on('response',res=>{if(res.status()>=400&&!res.url().endsWith('favicon.ico'))errors.push(res.status()+' '+res.url())});
    await page.goto(url+'?view='+mode);
    try{await page.waitForSelector('html[data-ready=true]',{timeout:25000})}
    catch(e){throw new Error((await page.locator('#error').textContent())+' '+errors.join('; '),{cause:e})}
    const data=await page.evaluate(()=>window.galleryProof());
    await page.screenshot({path:out+'/'+mode+'-'+name+'.png'});
    assert.equal(data.view,mode);
    assert.equal(data.total,729);assert.equal(data.hits,729);
    assert.ok(data.fixtureCenterlineSetback>3.6,JSON.stringify(data));
    assert.ok(data.counterCenter.every((m,i)=>Math.abs(m-[-66.15,.056,4.70][i])<.008),JSON.stringify(data));
    assert.ok(data.min>-.065&&data.max<.035,JSON.stringify(data));
    assert.ok(data.draws<580&&data.triangles<2000000,JSON.stringify(data));
    assert.deepEqual(errors,[]);
    proof.frames[mode+'-'+name]={viewport:[w,h],...data};
    await page.close();
  }
  await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
} finally {await browser.close()}
