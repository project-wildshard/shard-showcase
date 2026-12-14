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
  if(errors.length||Date.now()>end)throw Error('Market wind preview: '+errors.join('\n'));await new Promise(r=>setTimeout(r,400));
 }
 const r=await p.evaluate(()=>{const q=window.reviewReceipt();return {wind:q.wardAwningWind,courts:q.civicCanopyCourts,sails:q.marketStreetSails,joined:q.joinedProof.totalSamples,missing:q.joinedProof.missing};});
 assert(r.joined===1929&&!r.missing&&r.wind.pinPreservingSheets>=5&&r.sails&&r.courts);
 for(const shot of ['civic-shelter-approach','shelter-edge','civic-overlook'])for(const [name,t,on] of [['static',0,false],['wind-0',0,true],['wind-1',1.12,true],['wind-2',2.28,true]]){
  await p.evaluate(([shot,t,on])=>window.wardAwningWindReview(shot,t,on),[shot,t,on]);
  await p.screenshot({path:out+'/'+shot+'-'+name+'.jpg',type:'jpeg',quality:91,timeout:90000});
 }
 assert.deepEqual(errors,[]);await writeFile(out+'/receipt.json',JSON.stringify(r,null,2)+'\n');
}finally{await b.close();}
