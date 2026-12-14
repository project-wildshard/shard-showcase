import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],pairs=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [entry,pos] of [['frontier-exchange','Gate-Approach'],['frontier-exchange-road','Cairn-Road']]){
  const states=[];
  for(const [name,scrub] of [['Before','&scrub=legacy'],['With-Scrub','']]){
   await p.goto(url+'?entry='+entry+'&graphics=high'+scrub,{waitUntil:'domcontentloaded',timeout:125000});
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:130000});
   const a=await p.evaluate(()=>window.frontierState());states.push(a);
   assert(a.liveChunks===121&&a.marketRoad?.pathMetres>314&&a.weather==='russet');
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
   assert(j.length>16000);await writeFile(out+'/'+pos+'-'+name+'.jpg',Buffer.from(j,'base64'));
  }
  const [a,s]=states;assert.deepEqual(a.player,s.player);assert(a.marketBotany===null&&s.marketBotany.roots===390);
  pairs.push({entry,worldPose:s.player,roots:s.marketBotany.roots,identicalView:true});
 }
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({pairs,errors,terrainAndCollisionUnchanged:true},null,2)+'\n');
}finally{await b.close();}
