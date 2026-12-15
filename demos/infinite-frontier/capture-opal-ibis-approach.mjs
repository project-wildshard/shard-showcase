import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1010,height:568}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const q=window.frontierState();return {p:q.player,mode:q.travelMode,region:q.region,active:q.active,flock:q.opalIbises,cells:q.liveChunks}});
 const wait=async(f,ms=150000)=>{let q;for(let t=Date.now()+ms;t>Date.now();){q=await get();assert(!errors.length,JSON.stringify(errors));if(f(q))return q;await new Promise(r=>setTimeout(r,155));}throw Error(JSON.stringify(q));};
 await p.goto(url+'?entry=opal-ibis-bank&graphics=fast',{waitUntil:'commit',timeout:110000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:265000});
 const start=await get();assert(start.region==='Opal Terraces'&&start.flock?.opalIbisBirds>40&&start.flock?.ibisesAloft===0);
 const spot=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...spot);await wait(q=>q.active);
 await p.evaluate(()=>{
  const c=document.querySelector('canvas'),p=[],r=new MediaRecorder(c.captureStream(15),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:2000000});
  r.ondataavailable=e=>{if(e.data.size)p.push(e.data)};
  window.recordOpalIbis=()=>new Promise(resolve=>{r.onstop=()=>{const f=new FileReader();f.onloadend=()=>resolve(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(p,{type:r.mimeType}));};r.stop()});
  r.start(400);
 });
 let fly;await p.keyboard.down('ArrowUp');
 try{fly=await wait(q=>q.mode==='walking'&&q.flock?.ibisesAloft>=7&&Math.hypot(q.p.x-start.p.x,q.p.z-start.p.z)>10);}
 finally{await p.keyboard.up('ArrowUp');}
 const shot=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(shot.length>11500);await writeFile(out+'/Opal-Ibises-Taking-Flight-Native.jpg',shot);
 const best=await wait(q=>q.flock?.ibisesAloft>=8&&q.flock.ibisClock>fly.flock.ibisClock+1.2,85000);
 const movie=Buffer.from(await p.evaluate(()=>window.recordOpalIbis()),'base64');assert(movie.length>8000);await writeFile(out+'/Opal-Ibises-Native.webm',movie);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:Math.hypot(fly.p.x-start.p.x,fly.p.z-start.p.z),flock:best.flock,live:best.cells,errors},null,2)+'\n');
}finally{await b.close();}
