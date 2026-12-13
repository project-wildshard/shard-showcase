import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [u,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(u,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+660000;
 while(!(await p.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length)throw Error(errors.join('\n'));
  if(Date.now()>deadline)throw Error('East water arch review startup timed out');
  await new Promise(r=>setTimeout(r,450));
 }
 const receipt=await p.evaluate(()=>window.reviewReceipt());
 assert.equal(receipt.eastWaterArch.spans.length,7);assert(receipt.eastWaterArch.clearance>8.5);
 assert.equal(receipt.joinedProof.totalSamples,1929);assert.equal(receipt.joinedProof.missing,0);
 for(const shot of ['road','foothill']){
  await p.evaluate(shot=>window.eastWaterArchReview(shot,true),shot);
  await p.screenshot({path:out+'/'+shot+'.png',timeout:90000});
 }
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify(receipt)+'\n');
}finally{await b.close();}
