import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {windGateSeat} from './arc-windgate.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1060,height:596}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=arc-windgate&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get(),seat=windGateSeat();
 assert(Math.hypot(a.player.x-seat.x,a.player.z-seat.z)<.2&&a.arcWindGate.stoneSlices===165);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('j');await p.locator('button[data-route="arc-cinderway-windgate"]').click();
 const selected=await get();assert(selected.atlas.target.id==='arc-windgate-trailhead');
 assert(!selected.expeditions.completed.includes('arc-windgate-crossed'));
 const film=process.env.NATIVE_REEL==='1';
 if(film)await p.evaluate(()=>{
  const canvas=document.querySelector('canvas'),mimeType='video/webm;codecs=vp8';
  const video=new MediaRecorder(canvas.captureStream(20),{mimeType,videoBitsPerSecond:2800000}),frames=[];
  video.ondataavailable=e=>{if(e.data.size)frames.push(e.data);};
  window.stopArcReel=()=>new Promise(done=>{
   video.onstop=()=>{const r=new FileReader();r.onloadend=()=>done(String(r.result).split(',')[1]);
    r.readAsDataURL(new Blob(frames,{type:mimeType}));};video.stop();
  });
  video.start(620);
 });
 await p.keyboard.down('ArrowUp');let end,checked=0;
 try{
  for(let t=Date.now()+235000;Date.now()<t;){
   const q=await get(),n=q.player;checked++;
   assert(q.travelMode==='walking'&&q.liveChunks===121&&errors.length===0,JSON.stringify(errors));
   assert(Math.abs(n.y-groundAtWalk(n.x,n.z))<2.1);
   if(Math.hypot(n.x-a.player.x,n.z-a.player.z)>118&&q.expeditions.completed.includes("arc-windgate-crossed")){end=q;break;}
   await new Promise(r=>setTimeout(r,110));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(end,'The flank did not pass its walking cut');
 for(let i=0;i<2;i++){await p.mouse.move(660,286);await p.mouse.down();await p.mouse.move(346,272);await p.mouse.up();}
 if(film){
  await new Promise(r=>setTimeout(r,1450));
  const raw=Buffer.from(await p.evaluate(()=>window.stopArcReel()),'base64');
  assert(raw.length>25000);await writeFile(out+'/windgate-actual-control.webm',raw);
 }
 await p.getByLabel('Graphics detail').selectOption('high');let img;
 for(let i=0;i<24;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]);if(img.length>28000)break;await new Promise(r=>setTimeout(r,250));}
 assert(img.length>28000&&errors.length===0);await writeFile(out+'/Glasscoil-WindGate-Expedition-Complete.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({walk:Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z),checks:checked,chart:selected.atlas.target.id,objectiveComplete:true,errors},null,2)+'\n');
}finally{await b.close();}
