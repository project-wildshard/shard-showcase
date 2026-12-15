import {glassCoilSeat} from './glasscoil-caldera.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:930,height:522}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(open)=>{
  let q;
  for(let stop=Date.now()+225000;Date.now()<stop;){
   q=await get();assert(q.liveChunks===121&&errors.length===0,JSON.stringify(errors));if(open(q))return q;
   await new Promise(r=>setTimeout(r,130));
  }
  throw Error(JSON.stringify({where:q.player,arcSurveySill:q.arcSurveySill,errors}));
 };
 await p.goto(url+'?entry=arc-survey-sill&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('ArrowUp');let q;
 try{q=await wait(s=>s.arcSurveySill?.canAlign&&Math.hypot(s.player.x-a.player.x,s.player.z-a.player.z)>54);}finally{await p.keyboard.up('ArrowUp');}
 assert(q.arcSurveySill.phase===0&&q.travelMode==='walking');
 await p.keyboard.press('e');
 const end=await wait(s=>s.arcSurveySill.phase>=1&&s.expeditions.completed.includes('arc-sill-calibrated'));
 const lens=glassCoilSeat(25345,4512),pose=end.player;
 const delta=Math.atan2(lens.x-pose.x,lens.z-pose.z)-pose.yaw;
 const turn=Math.atan2(Math.sin(delta),Math.cos(delta));
 for(let i=0;i<2;i++){
  await p.mouse.move(463,256);await p.mouse.down();
  await p.mouse.move(463-turn/.010,256-(.31-pose.pitch)/.008);await p.mouse.up();
 }
 await p.getByLabel('Graphics detail').selectOption('high');
 let img='';
 for(let j=0;j<25&&img.length<20500;j++){
  img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.962).split(',')[1]);
  if(img.length<20500)await new Promise(r=>setTimeout(r,250));
 }
 assert(img.length>20500&&errors.length===0);
 await writeFile(out+'/Glasscoil-First-Sill-Calibrated-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({approach:Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z),phase:end.arcSurveySill.phase,nativeRings:3,recordedInJournal:true,errors},null,2)+'\n');
}finally{await b.close();}
