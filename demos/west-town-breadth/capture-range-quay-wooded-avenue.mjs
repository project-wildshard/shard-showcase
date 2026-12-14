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
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Range wooded avenue did not initialize');
  await new Promise(r=>setTimeout(r,500));
 }
 console.log('Watercourt to Range ready');
 const seats=[];
 for(const seat of ['route','threshold','landing','basin']){
  const {r,jpg}=await p.evaluate(seat=>({r:window.rangeQuayAvenueReview(seat),
   jpg:document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]}),seat);
  assert(r.avenue.newTreeCount>=43&&r.avenue.minOriginalRoadAxisReserve>=8);
  assert(!r.avenue.originalGeometryChanged&&r.originalRoutes===1929&&!r.missingRoutes);
  assert(jpg.length>14500);assert.deepEqual(errors,[]);
  await writeFile(out+'/'+seat+'.jpg',Buffer.from(jpg,'base64'));
  seats.push({seat,r});console.log(seat);
 }
 await writeFile(out+'/receipt.json',JSON.stringify({seats,errors,sceneryOnly:true},null,2)+'\n');
}finally{await b.close();}
