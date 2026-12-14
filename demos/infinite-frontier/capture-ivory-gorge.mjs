import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {ivoryGorgeSeat,ivoryGorgeEntry,ivoryGorgeCentre,IVORY} from './ivory-gorge-field.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:960,height:540}}),errors=[],route=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const shot=async(name)=>{
  for(let retry=0;retry<24;retry++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.953).split(',')[1]);
   if(j.length>12000){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,215));
  }
  throw Error('Canvas did not present a valid frame: '+name);
 };
 await p.goto(url+'?entry=ivory-gorge&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const first=(await get()).player,start=ivoryGorgeEntry();let nativeChecks=0,frame=0;
 assert(Math.hypot(first.x-start.x,first.z-start.z)<.1);
 await shot('Ivory-Gorge-Entrance');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(let v=-720;v<=-300;v+=60){
  const s=(await get()).player,t=ivoryGorgeSeat(v,7),dx=t.x-s.x,dz=t.z-s.z,L=Math.hypot(dx,dz);
  const heading=Math.atan2(dx,dz),a=Math.atan2(Math.sin(s.yaw-heading),Math.cos(s.yaw-heading));
  await p.mouse.move(479,265);await p.mouse.down();await p.mouse.move(479+a/.005,265);await p.mouse.up();
  await p.keyboard.down('Shift');await p.keyboard.down('w');let good=false,nextFrame=21;
  try {for(let until=Date.now()+95000;Date.now()<until;){
   const n=await get(),b=n.player;
   assert(n.travelMode==='walking'&&n.liveChunks===121&&errors.length===0,JSON.stringify({errors,v,b}));
   const vLocal=b.z-IVORY.z;assert(Math.abs(b.x-IVORY.x-ivoryGorgeCentre(vLocal))<35);
   assert(Math.abs(b.y-groundAtWalk(b.x,b.z))<2);
   nativeChecks++;
   const along=((b.x-s.x)*dx+(b.z-s.z)*dz)/L;
   if(along>=nextFrame){
    // Pause only while reading pixels to prevent capture time from overshooting the turn.
    await p.keyboard.up('w');await shot('motion-'+String(frame++).padStart(3,'0'));
    nextFrame+=26;if(along<=L-1)await p.keyboard.down('w');
   }
   if(along>L-1){
    await p.keyboard.up('w');route.push(b);good=true;break;
   }
   await new Promise(r=>setTimeout(r,62));
  }}finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
  assert(good,'Gorge movement stalled at '+v);
  if(v===-540)await shot('Ivory-Gorge-Native-Walk');
 }
 await p.mouse.move(479,265);await p.mouse.down();await p.mouse.move(705,291);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Ivory-Gorge-Dolomite-Walls');
 const actualMetres=route.reduce((n,p,i)=>n+Math.hypot(p.x-(route[i-1]??first).x,p.z-(route[i-1]??first).z),0);
 assert(actualMetres>470&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({actualMetres,nativeChecks,steeredLegs:route.length,inputFrames:frame,liveChunks:121,errors},null,2)+'\n');
}finally{await browser.close();}
