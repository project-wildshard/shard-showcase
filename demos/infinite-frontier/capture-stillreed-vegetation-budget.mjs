import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:928,height:522}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const shot=async(f)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>9500);await writeFile(out+'/'+f+'.jpg',Buffer.from(j,'base64'));};
 await p.goto(url+'?entry=stillreed-waterline&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.stillreedVegetation.quality==='full');await shot('Stillreed-Foliage-High');
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.waitForFunction(()=>window.frontierState().stillreedVegetation?.quality==='simple',{}, {timeout:70000});
 const q=await get();await shot('Stillreed-Foliage-Fast');
 assert.deepEqual(a.player,q.player);
 assert(a.stillreedVegetation.shorelineClumps===q.stillreedVegetation.shorelineClumps&&a.stillreedVegetation.seedHeadClumps===q.stillreedVegetation.seedHeadClumps);
 assert(q.stillreedVegetation.foliageTriangles<a.stillreedVegetation.foliageTriangles*.52);
 await p.getByLabel('Graphics detail').selectOption('high');
 await p.waitForFunction(()=>window.frontierState().stillreedVegetation?.quality==='full',{}, {timeout:75000});
 assert(errors.length===0,JSON.stringify(errors).slice(0,2400));
 await writeFile(out+'/receipt.json',JSON.stringify({full:a.stillreedVegetation,simple:q.stillreedVegetation,restoredHigh:true,nativePoseSame:true,errors},null,2)+'\n');
}finally{await b.close();}
