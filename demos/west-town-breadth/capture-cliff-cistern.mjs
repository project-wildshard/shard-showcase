import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [u,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:900,height:506},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(u,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+660000;
 while(!(await page.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length)throw Error(errors.join('\n'));
  if(Date.now()>deadline)throw Error('Cliff cistern review startup timed out');
  await new Promise(r=>setTimeout(r,450));
 }
 const receipt=await page.evaluate(()=>window.reviewReceipt());
 assert.equal(receipt.cliffCistern.galleries,4);assert.equal(receipt.cliffCistern.streams.length,2);
 assert.equal(receipt.joinedProof.totalSamples,1929);assert.equal(receipt.joinedProof.missing,0);
 for(const shot of ['switchyard','basin']){
  await page.evaluate(shot=>window.cliffCisternReview(shot,true),shot);
  await page.screenshot({path:out+'/'+shot+'.png',timeout:90000});
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(receipt)+'\n');
}finally{await browser.close();}
