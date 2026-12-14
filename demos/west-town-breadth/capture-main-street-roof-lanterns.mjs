import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:900,height:506},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});const end=Date.now()+400000;
 while(!(await p.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length||Date.now()>end)throw Error('Street roof lantern review: '+errors.join('\n'));await new Promise(r=>setTimeout(r,400));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {roofs:q.mainStreetRoofLanterns,joined:q.joinedProof.totalSamples,missing:q.joinedProof.missing};});
 assert(r.joined===1929&&!r.missing&&r.roofs.lanterns.length===3&&r.roofs.lanterns.every(a=>a.verifiedRoofSeats===25));
 for(const shot of ['main-street-from-approach','between-the-rook-fronts','whole-market-axis','toward-civic-from-interior'])for(const on of [false,true]){
  await p.evaluate(([shot,on])=>window.mainStreetRoofLanternsReview(shot,on),[shot,on]);
  await p.screenshot({path:out+'/'+(on?'after-':'before-')+shot+'.jpg',type:'jpeg',quality:89,timeout:90000});
 }
 assert.deepEqual(errors,[]);await writeFile(out+'/receipt.json',JSON.stringify(r,null,2)+'\n');
}finally{await b.close();}
