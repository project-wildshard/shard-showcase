import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {crownReviewSeat,crownSeat} from './arc-crown-cirque.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:740,height:416}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState()),a=crownReviewSeat();
 await p.goto(url+'?entry=arc-crown-cirque&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const start=await get();assert(Math.hypot(start.player.x-a.x,start.player.z-a.z)<.2&&start.region==='Crown Cirque'&&start.crownRimTrail.rimTrailCairns>47);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const film=process.env.NATIVE_REEL==='1';
 if(film)await p.evaluate(()=>{
  const canvas=document.querySelector('canvas'),type='video/webm;codecs=vp8',chunks=[];
  const record=new MediaRecorder(canvas.captureStream(20),{mimeType:type,videoBitsPerSecond:2400000});
  record.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  window.stopCrownReel=()=>new Promise(done=>{
   record.onstop=()=>{const f=new FileReader();f.onloadend=()=>done(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(chunks,{type}));};record.stop();
  });
  record.start(640);
 });
 await p.keyboard.down('ArrowUp');let end,n=0;
 try{
  for(let stop=Date.now()+165000;Date.now()<stop;){
   const q=await get(),v=q.player;n++;
   assert(q.travelMode==='walking'&&q.liveChunks===121&&errors.length===0,JSON.stringify(errors));
   assert(Math.abs(v.y-groundAtWalk(v.x,v.z))<1.1);
   if(Math.hypot(v.x-a.x,v.z-a.z)>48){end=q;break;}
   await new Promise(r=>setTimeout(r,145));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(end&&errors.length===0);
 const v=crownSeat(-.17,-.09),s=end.player;
 const target=Math.atan2(v.x-s.x,v.z-s.z),turn=Math.atan2(Math.sin(target-s.yaw),Math.cos(target-s.yaw));
 for(let j=0;j<2;j++){await p.mouse.move(370,208);await p.mouse.down();await p.mouse.move(370-turn/.01,207);await p.mouse.up();}
 if(film){
  await new Promise(r=>setTimeout(r,1600));
  const raw=Buffer.from(await p.evaluate(()=>window.stopCrownReel()),'base64');
  assert(raw.length>25000);await writeFile(out+'/Crown-Rim-Actual-Walk.webm',raw);
 }

 await p.getByLabel('Graphics detail').selectOption('high');let img='';
 for(let j=0;j<32&&img.length<24500;j++){
  img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.966).split(',')[1]);
  if(img.length<24500)await new Promise(r=>setTimeout(r,190));
 }
 assert(img.length>24500&&errors.length===0);
 await writeFile(out+'/Crown-Cirque-Survey-Trail-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({markedTrail:start.crownRimTrail.rimTrailMetres,cairns:start.crownRimTrail.rimTrailCairns,metres:Math.hypot(end.player.x-a.x,end.player.z-a.z),altitude:end.player.y,checked:n,region:end.region,errors},null,2)+'\n');
}finally{await b.close();}
