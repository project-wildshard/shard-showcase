import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,prefix]=process.argv.slice(2);
await mkdir(prefix,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:125000});
 const stop=Date.now()+550000;
 while(!(await page.evaluate(()=>document.documentElement.dataset.ready==='true'))){
  if(errors.length||Date.now()>stop)throw Error(errors.join('\n')||'West to Shardbreak tour not ready');
  await new Promise(r=>setTimeout(r,450));
 }
 const named=[0,.087,.166,.242,.31,.40,.442,.473,.54,.631,.75,.865,1],delivery=[];
 let road,last;
 for(const [i,t] of named.entries()){
  const {frame,image}=await page.evaluate(t=>({frame:window.westToShardbreakTour(t),image:document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1]}),t);
  assert.deepEqual(errors,[]);assert(image.length>15000);
  road??=frame.tour;assert.deepEqual(road,frame.tour);
  assert(frame.tour.totalTourMeters>222&&frame.tour.westTownMeters>105&&frame.tour.signedClearanceRays>13000);
  if(last)assert(Math.hypot(frame.eye[0]-last[0],frame.eye[2]-last[2])<(t-named[i-1])*231.5+.75);
  await writeFile(prefix+'/'+String(i).padStart(2,'0')+'-native.jpg',Buffer.from(image,'base64'));
  delivery.push({fraction:t,chapter:frame.chapter,eye:frame.eye,aim:frame.aim});last=frame.eye;
 }
 assert(delivery[0].eye[0]<-129&&delivery.at(-1).eye[0]>94);
 assert(delivery.some(r=>Math.abs(r.eye[2])>3.5&&r.eye[0]>-44&&r.eye[0]<-28));
 await writeFile(prefix+'/receipt.json',JSON.stringify({route:road,views:delivery,consoleErrors:errors,viewport:[760,428]},null,2)+String.fromCharCode(10));
}finally{await b.close();}
