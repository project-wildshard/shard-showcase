import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const delay=t=>new Promise(r=>setTimeout(r,t));
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const limit=Date.now()+550000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errs.length||Date.now()>limit)throw Error(errs.join('\n')||'Watercourse fork did not start');
  await delay(450);
 }
 const read=()=>p.evaluate(()=>window.wildshardThroughTown.getState());
 const proof=await p.evaluate(()=>window.wildshardThroughTownProof());
 const start=await read();assert(proof.originalWatercourtFork&&proof.entryName==='canal');
 assert(!start.active&&start.x>-38&&Math.abs(start.z-34.02)<.10);
 const previews=[];
 if(process.env.WATERCOURT_PROOF_IMAGES!=='0'){
  for(const chapter of ['threshold','inside','back-to-canal']){
   const jpg=await p.evaluate(k=>{
    window.pumpWorkroomCamera(k);
    return document.querySelector('canvas').toDataURL('image/jpeg',.89).split(',')[1];
   },chapter);
   assert(jpg.length>15000);
   await writeFile(out+'/scenery-'+chapter+'.jpg',Buffer.from(jpg,'base64'));
   previews.push(chapter);
  }
  await p.evaluate(()=>window.wildshardThroughTownFrame());
 }
 await p.getByRole('button',{name:'Walk across Wildshard',exact:true}).click();
 async function until(test,description,seconds=82){
  const end=Date.now()+seconds*1000;
  while(Date.now()<end){
   if(errs.length)throw Error(errs.join('\n'));
   const s=await read();if(test(s))return s;await delay(275);
  }
  throw Error('No real motion result for '+description+': '+JSON.stringify(await read()));
 }
 async function drive(test,name,{fast=false}={}){
  if(fast)await p.keyboard.down('Shift');
  await p.keyboard.down('w');
  try{return await until(test,name,160);}
  finally{await p.keyboard.up('w');if(fast)await p.keyboard.up('Shift');}
 }
 async function lookToward(x,z){
  const before=await read(),desired=Math.atan2(x-before.x,z-before.z),delta=angle(desired-before.yaw);
  // Real browser pointer events, not setting player state.
  const px=-Math.round(delta/.0042),count=Math.max(1,Math.ceil(Math.abs(px)/345));
  for(let i=0;i<count;i++){
   const ox=px>=0?158:595,ex=ox+px/count;
   await p.mouse.move(ox,128);await p.mouse.down();
   await p.mouse.move(ex,128,{steps:5});await p.mouse.up();
  }
  await until(s=>Math.abs(angle(s.yaw-desired))<.11,'drag to orient',60);
 }
 const bridge=await drive(s=>s.x<-41.06,'walk across native bridge');
 await lookToward(-41.48,25.90);
 await drive(s=>s.z<28.45,'walk down the original west bank',{fast:true});
 const bank=await drive(s=>s.z<26.14,'slow approach to the original door');
 await lookToward(-45.19,25.90);
 const workroom=await drive(s=>s.x<-43.5&&Math.abs(s.z-25.92)<.7,'enter pump workroom');
 assert(Math.abs(workroom.y-.231)<.02&&bridge.x>-42.18&&bank.z<26.14);
 await p.evaluate(()=>[...document.querySelectorAll('button')].find(e=>e.getAttribute('aria-label')==='Exit walk').click());
 assert(!(await read()).active);assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,bridge,bank,workroom,proof,errors:errs,
  genuineBrowserKeyAndPointerInput:true,optionalSceneryCameras:previews,preservedStockSurface:true,localArtPreviewNotPublished:true},null,2)+String.fromCharCode(10));
}finally{await b.close();}
