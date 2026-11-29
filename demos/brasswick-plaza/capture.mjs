import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const [url,out,view]=process.argv.slice(2);
const street=view==='street';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
  args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:street?'W0b-inspired Workshop Lane; local art stage. Not official placement, native traversal, or phone performance.':'W01 static plaza composition; WebGL water animation. Not production, native traversal, or a physical phone.',views:{}};
try {
  for (const [name,w,h,isMobile] of [['desktop',1320,800,false],['portrait',402,874,true]]) {
    const page=await browser.newPage({viewport:{width:w,height:h},isMobile,hasTouch:isMobile,deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    page.on('response',res=>{if(res.status()>=400&&!res.url().endsWith('favicon.ico'))errors.push(res.status()+' '+res.url())});
    await page.goto(url+'?t=1.25'+(street?'&view=street':''));
    try {await page.waitForSelector('html[data-ready=true]',{timeout:20000});}
    catch(e){throw new Error((await page.locator('#error').textContent())+' '+errors.join('; '),{cause:e});}
    const a=await page.evaluate(()=>window.capturePlaza(1.25));
    const pic=await page.screenshot({path:out+'/'+name+'.png'});
    const b=await page.evaluate(()=>window.capturePlaza(2.55));
    const after=await page.screenshot();
    if(!street)assert.notDeepEqual(pic,after);
    assert.equal(a.removed,street?0:1);
    assert.equal(a.calls,b.calls);
    assert.equal(a.triangles,b.triangles);
    if(street)assert.equal(a.buildings,4);
    assert.ok(a.calls<(street?430:280) && a.triangles<(street?420000:170000),JSON.stringify(a));
    assert.deepEqual(errors.filter(e=>!e.includes('Failed to load resource: the server responded with a status of 404')),[]);
    proof.views[name]={viewport:[w,h],...a,...(street?{}:{imagesChangeBetweenPhases:true})};
    await page.close();
  }
  await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
} finally {await browser.close()}
