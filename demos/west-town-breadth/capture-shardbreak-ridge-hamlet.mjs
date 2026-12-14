import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:900,height:506},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const max=Date.now()+600000;
 while(!(await page.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length||Date.now()>max)throw Error('Shardbreak ridge scene startup: '+errors.join('\n'));await new Promise(r=>setTimeout(r,450));
 }
 const r=await page.evaluate(()=>{const q=window.reviewReceipt();return {hamlet:q.shardbreakRidgeHamlet,crest:q.shardbreakCrestAndSaddle,stairs:q.shardbreakKeepersStairs,joined:q.joinedProof.totalSamples,missing:q.joinedProof.missing};});
 assert(r.joined===1929&&!r.missing);
 assert(r.hamlet.buildings.length===4&&r.crest.oldCapSeamExact&&r.stairs.sceneryOnly);
 for(const key of ['ridge-from-east-gate','across-the-forge-yards','from-the-stone-bridge','elevation-from-the-valley','weather-lofts-and-stairs','toward-south-watch'])for(const enabled of [false,true]){
  await page.evaluate(([k,on])=>window.shardbreakHamletReview(k,on),[key,enabled]);
  await page.screenshot({path:out+'/'+(enabled?'after':'before')+'-'+key+'.jpg',type:'jpeg',quality:90,timeout:90000});
 }
 assert.deepEqual(errors,[]);await writeFile(out+'/receipt.json',JSON.stringify(r,null,2)+'\n');
}finally{await browser.close();}
