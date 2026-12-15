import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1040,height:586}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=fernreach-lower-rapid&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.fernreachWhitewater.sections===1360&&a.liveChunks===121&&a.formations.fernShale>0&&a.fernreachWhitewater.spraySources===2&&a.fernreachSedges.patches>700&&a.fernreachSedges.visibleSegments>0);
 let j='';
 for(let i=0;i<24&&j.length<14000;i++){
  j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.959).split(',')[1]);
  if(j.length<14000)await new Promise(r=>setTimeout(r,215));
 }
 assert(j.length>=14000&&errors.length===0);
 await writeFile(out+'/Fernreach-Wet-Bank-Sedgelines.jpg',Buffer.from(j,'base64'));
 await p.waitForFunction(t=>window.frontierState().fernreachWhitewater.flowClock>t+.22,a.fernreachWhitewater.flowClock,{timeout:30000});
 const z=await get();assert.deepEqual(a.player,z.player);
 await writeFile(out+'/receipt.json',JSON.stringify({flowClockAdvanced:z.fernreachWhitewater.flowClock-a.fernreachWhitewater.flowClock,sameNativeView:true,bankSedges:z.fernreachSedges,sprayLayers:z.fernreachWhitewater.sprayLayers,cedarTrees:z.fernreachCedarBanks.trees,streamedShale:a.formations.fernShale,streamMetres:z.fernreachWhitewater.swathMetres,errors},null,2)+'\n');
}finally{await b.close();}
