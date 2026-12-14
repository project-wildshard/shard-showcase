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
  if(errors.length||Date.now()>end)throw Error(errors.join('\n')||'Guild arrival courts did not initialize');
  await new Promise(r=>setTimeout(r,450));
 }
 console.log('Guild arrival courts ready');
 const frames=[];
 for(const seat of ['procession','exchange','scales','overview']){
  for(const on of [false,true]){
   const {q,jpg}=await p.evaluate(([seat,on])=>({q:window.guildArrivalCourtyardsReview(seat,on),
    jpg:document.querySelector('canvas').toDataURL('image/jpeg',.93).split(',')[1]}),[seat,on]);
   assert(q.courts.roofed.length===2&&q.courts.roofed.every(p=>p.roadReserve>=7.15)&&q.originalRoutes===1929&&!q.missingRoutes);
   assert(jpg.length>14500);assert.deepEqual(errors,[]);
   await writeFile(out+'/'+seat+'-'+(on?'after':'before')+'.jpg',Buffer.from(jpg,'base64'));
   frames.push({seat,on,courts:q.courts,originalRoutes:q.originalRoutes});
   console.log(seat,on?'after':'before');
  }
 }
 await writeFile(out+'/receipt.json',JSON.stringify({frames,errors,originalGeometryChanged:false},null,2)+'\n');
}finally{await b.close();}
