import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFile,mkdir} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+660000;
 while(!(await p.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length)throw Error(errors.join('\n'));if(Date.now()>end)throw Error('East preview startup timed out');
  await new Promise(r=>setTimeout(r,450));
 }
 const r=await p.evaluate(()=>window.reviewReceipt());
 assert(r.joinedProof.totalSamples===1929&&!r.joinedProof.missing);
 const groups=[
  [r.shardbreakWeather,'weatherReview','weather',['trail','street-basin']],
  [r.shardbreakPass,'shardbreakPassReview','passage',['road-reveal','threshold']],
  [r.eastEdgePlanting,'eastPlantingReview','planting',['shoulder']],
  [r.parkConservatory,'parkConservatoryReview','park',['path','meadow']],
 ].filter(x=>x[0]);
 for(const [,api,g,k] of groups)await p.evaluate(([api,shot])=>window[api](shot,false),[api,k[0]]);
 for(const [,api,g,shots] of groups){
  for(const shot of shots)for(const on of [false,true]){
   await p.evaluate(([a,k,on])=>window[a](k,on),[api,shot,on]);
   await p.screenshot({path:out+'/'+(on?'after':'before')+'-'+g+'-'+shot+'.png',timeout:90000});
  }
  await p.evaluate(([api,shot])=>window[api](shot,false),[api,shots[0]]);
  assert.deepEqual(errors,[]);
 }
 assert.deepEqual(errors,[]);await writeFile(out+'/receipt.json',JSON.stringify(r)+'\n');
}finally{await b.close();}
