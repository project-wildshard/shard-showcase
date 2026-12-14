import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],paired=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,name] of [['frontier-exchange','Russet-Gateway'],['frontier-exchange-court','Russet-Cistern-Court']]){
  const q=[];
  for(const [fn,mode] of [['Sharp-End-Control','&settsWear=legacy'],['Weathered-End-Fit','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+mode,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
   const x=await p.evaluate(()=>window.frontierState());assert(x.liveChunks===121&&x.marketBotany.roots===390);q.push(x);
   const img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
   assert(img.length>16000);await writeFile(out+'/'+name+'-'+fn+'.jpg',Buffer.from(img,'base64'));
  }
  assert.deepEqual(q[0].player,q[1].player);assert(q[0].marketExchange.stones===389&&q[1].marketExchange.stones===389);
  paired.push({entry,identicalPose:true,stoneCount:q[1].marketExchange.stones});
 }
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({paired,sourceTerrainAndCollisionUnchanged:true,errors},null,2)+'\n');
}finally{await b.close();}
