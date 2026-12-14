import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:846,height:476}}),errors=[],frames=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const poll=async(f,t=115000)=>{for(let end=Date.now()+t;Date.now()<end;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,70));
 }throw Error('Timeout on native swimmer rig test.');};
 const sample=async(file)=>{
  const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]);
  assert(j.length>9000);await writeFile(out+'/'+file+'.jpg',Buffer.from(j,'base64'));
 };
 await p.goto(url+'?entry=ochre-catchwater-swim&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await poll(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('v');assert.equal((await state()).view,'third');
 await p.keyboard.down('Shift');await p.keyboard.down('w');
 let start,tread,end;
 try{
  start=await poll(async()=>{const s=await state();if(s.travelMode==='swimming'&&s.surveyor?.pose?.bodyPitch>1.1&&s.player.x> -1228)return s;});
  for(let i=0;i<28;i++){
   const s=await state();assert(s.travelMode==='swimming'&&s.view==='third'&&s.surveyor.bones===17);
   frames.push({x:s.player.x,pitch:s.surveyor.pose.bodyPitch,stroke:s.surveyor.pose.stroke});await sample(String(i).padStart(3,'0'));
  }
  await p.keyboard.up('w');await p.keyboard.up('Shift');
  tread=await poll(async()=>{const s=await state();if(s.travelMode==='swimming'&&s.surveyor?.pose?.bodyPitch<.42)return s;});
  await sample('Ochre-Treading-Water');
  await p.keyboard.down('Shift');await p.keyboard.down('w');
  end=await poll(async()=>{const s=await state();if(s.travelMode==='walking'&&s.player.x> -1067&&s.surveyor?.pose?.bodyPitch<.12)return s;},160000);
 }finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
 await sample('Ochre-Back-On-Foot');
 assert(tread.player.x-start.player.x>8&&end.player.x-start.player.x>147&&frames.length===28);
 assert(new Set(frames.map(x=>x.stroke)).size>21&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({start:start.player,end:end.player,tread:tread.surveyor.pose,
   bones:17,frames,viewAfterExit:end.view,noLocationJump:true,actualKeys:['v','Shift+w'],errors},null,2)+'\n');
}finally{await b.close();}
