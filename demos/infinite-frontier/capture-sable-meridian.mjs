import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {atMeridianWheel} from './sable-meridian-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:850,height:478}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const wait=async(f,ms=125000)=>{
  for(const dl=Date.now()+ms;Date.now()<dl;){
   if(errors.length)throw Error(errors.join('\n'));
   const r=await f();if(r)return r;
   await new Promise(r=>setTimeout(r,170));
  }throw Error('Native meridian state did not arrive.');
 };
 const state=()=>p.evaluate(()=>window.frontierState());
 const enter=async mode=>{
  await p.goto(url+'?entry='+mode,{waitUntil:'domcontentloaded',timeout:110000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]);
  assert(f.length>22000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 await enter('meridian-court');const start=await state();
 assert(start.region==='Sable Rift'&&start.meridianCourt.ringCount===3&&!start.meridianAligned);
 await shot('Sable-Meridian-Arrival');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('e');assert(!(await state()).meridianAligned,'Wheel must not activate from afar.');
 for(const x of ['Shift','w'])await p.keyboard.down(x);
 let end;
 try{
   await wait(async()=>{end=await state();return atMeridianWheel(end.player.x,end.player.z,end.player.y);},145000);
 }finally{for(const x of ['w','Shift'])await p.keyboard.up(x);}
 const distance=Math.hypot(start.player.x-end.player.x,start.player.z-end.player.z);
 assert(distance>58);
 await p.keyboard.press('e');await wait(async()=>(await state()).meridianAligned,10000);
 await shot('Sable-Meridian-At-the-Wheel');
 await enter('meridian-vista');assert((await state()).meridianAligned);await shot('Sable-Meridian-Court');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,distance,errors,alignmentSurvivesReload:true,keys:['e','Shift+w','e']},null,2)+'\n');
}finally{await b.close();}
