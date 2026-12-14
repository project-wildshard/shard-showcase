import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const end=Date.now()+600000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Native west horizon did not initialize');
  await new Promise(r=>setTimeout(r,420));
 }
 const poses=[];
 for(const seat of ['spring','approach','launch','overlook'])for(const on of [false,true]){
  const {r,jpg}=await p.evaluate(([seat,on])=>({r:window.hoverWestCoppiceReview(seat,on),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]}),[seat,on]);
  assert(r.horizon.nativeFloorPreserved&&r.horizon.nativeCoursePreserved&&r.horizon.closestCourseReserve>=.4);
  assert(r.horizon.plantedTrees>=60&&r.horizon.addedColliders===0&&r.horizon.originalGroundSamples>=1500);
  assert(jpg.length>15000);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+seat+(on?'-coppice.jpg':'-base.jpg'),Buffer.from(jpg,'base64'));
  poses.push({seat,on,r});
 }
 await writeFile(out+'/receipt.json',JSON.stringify({poses,errors,sceneryOnly:true},null,2)+'\n');
}finally{await b.close();}
