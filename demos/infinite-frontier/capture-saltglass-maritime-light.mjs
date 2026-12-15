import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1060,height:596}}),errors=[],phases=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 let previous=null;
 for(const phase of ['legacy','windward']){
  await p.goto(url+'?entry=saltglass-east-light&graphics=fast&skyTime=day&saltglassLight='+phase,{waitUntil:'domcontentloaded',timeout:125000});
  await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
  await p.waitForFunction(()=>window.frontierState()?.saltglassDepthShading>.98,{}, {timeout:125000});
  const q=await p.evaluate(()=>window.frontierState());assert(q.saltglassBeacon.stones===510&&q.liveChunks===121&&errors.length===0);
  if(previous)assert.deepEqual(q.player,previous);previous=q.player;
  let jpg='';
  for(let i=0;i<24&&jpg.length<11500;i++){
   jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
   if(jpg.length<11500)await new Promise(r=>setTimeout(r,215));
  }
  assert(jpg.length>=11500&&(phase==='windward'?q.weather==='windward':q.weather!=='windward'));
  await writeFile(out+'/Saltglass-Windward-Maritime-'+phase+'.jpg',Buffer.from(jpg,'base64'));
  phases.push({phase,poseStable:true,nativeWeather:q.weather,rootedPalms:q.saltglassDunePalms?.palms});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({phases,errors},null,2)+'\n');
}finally{await b.close();}
