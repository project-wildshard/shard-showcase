import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:930,height:524}}),errors=[],poses=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [name,q,wanted] of [['Stillreed-Waterline-Analytic','&stillreedMirror=legacy',false],['Stillreed-Waterline-Reflected','',true]]){
  await p.goto(url+'?entry=stillreed-waterline&graphics=high'+q,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  const a=await p.evaluate(()=>window.frontierState());poses.push(a.player);
  assert(a.waterMirror.active===wanted&&a.liveChunks===121,JSON.stringify(a.waterMirror));
  if(wanted)assert(a.waterMirror.passes>=1&&a.waterMirror.resolution[0]===448);
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>18000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 }
 assert.deepEqual(poses[0],poses[1]);
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.waitForFunction(()=>window.frontierState().waterMirror.active===false,{}, {timeout:50000});
 assert(errors.length===0,JSON.stringify(errors).slice(0,2200));
 await writeFile(out+'/receipt.json',JSON.stringify({matchingNativeCamera:true,reflectedRealTerrainInHigh:true,reflectionDisabledInFast:true,errors},null,2)+'\n');
}finally{await b.close();}
