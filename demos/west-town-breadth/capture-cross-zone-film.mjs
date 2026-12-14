import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
const [url,out]=process.argv.slice(2), count=72;
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+550000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Cross-zone preview not ready');
  await new Promise(r=>setTimeout(r,500));
 }
 const path=[];
 for(let j=0;j<count;j++){
  const {shot,jpg}=await p.evaluate(t=>({shot:window.westToShardbreakTour(t),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.88).split(',')[1]}),j/(count-1));
  assert(shot.tour.totalTourMeters>225&&shot.tour.scenicCameraOnly);
  assert.deepEqual(errors,[]);assert(jpg.length>13000);
  await writeFile(out+'/frame-'+j.toString().padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'));
  path.push({eye:shot.eye,chapter:shot.chapter,span:shot.tour.totalTourMeters});
 }
 assert(path[0].eye[0]<-129&&path.at(-1).eye[0]>94);
 await writeFile(out+'/receipt.json',JSON.stringify({path,distinctNativeFrames:count,inEngineCameraOnly:true,consoleErrors:errors},null,2)+String.fromCharCode(10));
}finally{await b.close();}
