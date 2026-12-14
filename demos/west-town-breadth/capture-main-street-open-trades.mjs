import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+650000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Open guild trade preview timed out');
  await new Promise(r=>setTimeout(r,500));
 }
 let proof;
 for(const id of ['mercer','joinery','weigh','travel'] )for(const on of [false,true]){
  const {pose,img}=await p.evaluate(([id,on])=>({pose:window.mainStreetOpenTradesReview(id,on),img:document.querySelector('canvas').toDataURL('image/jpeg',.92).split(',')[1]}),[id,on]);
  proof??=pose.openTrades;assert.deepEqual(proof,pose.openTrades);
  assert.equal(proof.bays.length,6);assert.equal(proof.changedColliders,0);assert(proof.originalSupports>400);
  assert(img.length>14_000);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+id+(on?'-open':'-base')+'.jpg',Buffer.from(img,'base64'));
 }
 let market=null;
 if(new URL(url).searchParams.get('preset')==='wildshard-working-guild-to-civic')for(const id of ['civicArrival','civicStall','bulletin']){
  const {pose,img}=await p.evaluate(id=>({pose:window.civicMarketWorkingReview(id),img:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),id);
  market??=pose.market;assert.deepEqual(market,pose.market);
  assert(market.originalColliders&&market.retainedLabels&&market.stalls.length===2&&market.boards.length===4);
  assert(img.length>14_000);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+id+'-market.jpg',Buffer.from(img,'base64'));
 }
 await writeFile(out+'/receipt.json',JSON.stringify({openTrades:proof,market,consoleErrors:errors,viewport:[760,428]},null,2)+'\n');
}finally{await b.close();}
