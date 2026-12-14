import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:960,height:540}}),errors=[],proof=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [name,opt] of [['Clear-Air','&skyrimeFlurries=legacy'],['Wind-Flurries','']]){
  await p.goto(url+'?entry=skyrime-serac-valley&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const a=await p.evaluate(()=>window.frontierState());proof.push(a);
  assert(a.liveChunks===121&&a.weather==='mountains');
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
  assert(j.length>14500);await writeFile(out+'/Skyrime-Blue-Ice-'+name+'.jpg',Buffer.from(j,'base64'));
 }
 assert.deepEqual(proof[0].player,proof[1].player);assert(proof[0].skyrimeFlurries===null&&proof[1].skyrimeFlurries?.particles===1250);
 assert(errors.length===0,JSON.stringify(errors).slice(0,2000));
 await writeFile(out+'/receipt.json',JSON.stringify({nativePoseIdentical:true,snow:proof[1].skyrimeFlurries,errors},null,2)+'\n');
}finally{await b.close();}
