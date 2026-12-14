import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:932,height:526}}),errors=[],proof=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [name,opt] of [['Before-Vapour','&cinderVapour=legacy'],['With-Vapour','']]){
  await p.goto(url+'?entry=cinder-fault-low&graphics=high'+opt,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const a=await p.evaluate(()=>window.frontierState());proof.push(a);
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
  assert(a.liveChunks===121&&j.length>14000);await writeFile(out+'/Cinder-Fault-'+name+'.jpg',Buffer.from(j,'base64'));
 }
 assert.deepEqual(proof[0].player,proof[1].player);
 assert(proof[0].cinderVapour===null&&proof[1].cinderVapour?.layers===80);
 assert(errors.length===0,JSON.stringify(errors).slice(0,2400));
 await writeFile(out+'/receipt.json',JSON.stringify({samePose:true,vapourInNative:proof[1].cinderVapour,errors},null,2)+'\n');
}finally{await b.close();}
