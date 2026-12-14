import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[],states=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [name,opt] of [['Terrain-Only','&skyrimeSeracs=legacy'],['Blue-Ice-Fins','']]){
  await p.goto(url+'?entry=skyrime-serac-valley&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const a=await p.evaluate(()=>window.frontierState());states.push(a);assert(a.liveChunks===121);
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.956).split(',')[1]);
  assert(j.length>14000);await writeFile(out+'/Skyrime-Serac-Valley-'+name+'.jpg',Buffer.from(j,'base64'));
 }
 assert.deepEqual(states[0].player,states[1].player);assert(states[0].skyrimeSeracs===null&&states[1].skyrimeSeracs?.iceFins>48);
 assert(errors.length===0,JSON.stringify(errors).slice(0,2200));
 await writeFile(out+'/receipt.json',JSON.stringify({sameNativePose:true,formations:states[1].skyrimeSeracs,errors},null,2)+'\n');
}finally{await b.close();}
