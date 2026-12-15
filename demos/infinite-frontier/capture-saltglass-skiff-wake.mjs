import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1030,height:580}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,timeout=125000)=>{for(let until=Date.now()+timeout;Date.now()<until;){
  if(errors.length)throw Error(errors.join('; '));const q=await get();if(f(q))return q;
  await new Promise(r=>setTimeout(r,65));
 }const q=await get();throw Error('Wake proof timed out: '+JSON.stringify({wake:q.saltglassWake,state:q.player,mode:q.travelMode,active:q.active}));};
 const photo=async name=>{
  for(let i=0;i<24;i++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
   if(j.length>15000){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,215));
  }
  throw Error('No presented wake frame');
 };
 await p.goto(url+'?entry=saltglass-ferry&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await wait(q=>q.saltglassDepthShading>.99);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.down('w');
 try{await wait(q=>q.saltglassFerry.canBoard);}finally{await p.keyboard.up('w');}
 await p.keyboard.press('f');const pre=await wait(q=>q.travelMode==='skiff'&&q.saltglassWake===0);
 await p.keyboard.down('ArrowUp');let live;
 try{
  await wait(q=>q.saltglassWake>.39&&Math.hypot(q.player.x-pre.player.x,q.player.z-pre.player.z)>25);
  for(let i=0;i<3;i++){
   await p.mouse.move(514,285);await p.mouse.down();await p.mouse.move(514+196,285+(i===0?65:0));await p.mouse.up();
  }
  live=await wait(q=>q.saltglassWake>.39&&q.travelMode==='skiff');
  await photo('Saltglass-Native-Skiff-Wake');
  for(let i=0;i<8;i++){
   const sample=await get();
   assert(sample.saltglassWake>.36&&sample.travelMode==='skiff');
   await photo('motion-'+String(i).padStart(3,'0'));
   await new Promise(r=>setTimeout(r,190));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 const stopped=await wait(q=>q.saltglassWake===0&&Math.abs(q.player.vesselSpeed)<1.2);
 assert(stopped.travelMode==='skiff'&&Math.hypot(live.player.x-pre.player.x,live.player.z-pre.player.z)>25);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeThrottle:true,wakeOnPower:live.saltglassWake,wakeStopped:stopped.saltglassWake,skiffSpeed:live.player.vesselSpeed,inputFrames:8,errors},null,2)+'\n');
}finally{await b.close();}
