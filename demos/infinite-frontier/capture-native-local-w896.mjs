import {cloudRootSeat,cloudRootBed} from './cloudroot-vale.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try {
 const p=await b.newPage({viewport:{width:450,height:254}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=cloudroot-bridge&graphics=fast',{waitUntil:'domcontentloaded',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:115000});
 const first=await get();
 assert((first.region==='Cloudroot Vale'&&first.cloudBridge?.bridgeArches===2)&&first.liveChunks===121,JSON.stringify({region:first.region,errors}));
 await p.locator('#walk').press('Enter',{timeout:85000});

 const wait=async(fn,ms=185000)=>{
   for(let e=Date.now()+ms;e>Date.now();){
    const q=await get();assert(!errors.length,JSON.stringify(errors));if(fn(q))return q;
    await new Promise(r=>setTimeout(r,125));
   }
   throw Error(JSON.stringify({where:(await get()).player,errors}));
 };
 await p.evaluate(()=>{
  const canvas=document.querySelector('canvas'),chunks=[],codec='video/webm;codecs=vp8';
  if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(codec))return;
  const recorder=new MediaRecorder(canvas.captureStream(18),{mimeType:codec,videoBitsPerSecond:2100000});
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  window.stopStonebrookVideo=()=>new Promise(done=>{
   recorder.onstop=()=>{const f=new FileReader();f.onloadend=()=>done(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(chunks,{type:codec}));};
   recorder.stop();
  });recorder.start(600);
 });
 let end;
 await p.keyboard.down('Shift');await p.keyboard.down('ArrowUp');
 try{end=await wait(q=>q.travelMode==='walking'&&Math.hypot(q.player.x-first.player.x,q.player.z-first.player.z)>66&&(true));}
 finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('Shift');}
 const length=Math.hypot(end.player.x-first.player.x,end.player.z-first.player.z);
 const media=await p.evaluate(()=>window.stopStonebrookVideo?.()??null);
 if(media){const raw=Buffer.from(media,'base64');if(raw.length>3500)await writeFile(out+'/Cloudroot-Real-Stonebrook-Crossing.webm',raw);}

 let bank=end;
 await p.keyboard.down('Shift');await p.keyboard.down('ArrowRight');
 try{
  bank=await wait(q=>q.travelMode==='walking'&&Math.hypot(q.player.x-end.player.x,q.player.z-end.player.z)>22,90000);
 } catch{bank=await get();}
 finally{await p.keyboard.up('ArrowRight');await p.keyboard.up('Shift');}
 const center=cloudRootSeat(-1450,cloudRootBed(-1450)),pos=bank.player;
 const angle=Math.atan2(center.x-pos.x,center.z-pos.z)-pos.yaw;
 const turn=Math.atan2(Math.sin(angle),Math.cos(angle));
 for(let k=0;k<3;k++){
  await p.mouse.move(225,127);await p.mouse.down();await p.mouse.move(225-turn/.015,127);await p.mouse.up();
 }


 let img='';
 for(let i=0;i<26&&img.length<9000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]);if(img.length<9000)await new Promise(r=>setTimeout(r,180));}
 assert(img.length>=9000&&!errors.length,JSON.stringify(errors));
 await writeFile(out+'/Cloudroot-Stonebrook-Bridge-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({localWalkingMetres:length,nativeSprint:true,loaded:end.cloudBridge,errors},null,2)+'\n');
}finally{await b.close();}
