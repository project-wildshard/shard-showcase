import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {OPAL_PUNT} from './opal-punt-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:970,height:550}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,active:f.active,punt:f.opalPunt,cells:f.liveChunks,journal:f.expeditions.completed};});
 const wait=async(f,ms=145000)=>{let q;for(let t=Date.now()+ms;t>Date.now();){q=await get();assert(!errors.length&&q.cells===121,JSON.stringify({errors,q}));if(f(q))return q;await new Promise(r=>setTimeout(r,180));}throw Error(JSON.stringify(q));};
 await p.goto(url+'?entry=opal-punt-landing&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:265000});
 const first=await get();assert(first.region==='Opal Terraces'&&first.mode==='walking'&&first.punt&&!first.punt.canBoard,JSON.stringify(first));
 const hit=await p.locator('#walk').evaluate(e=>{const d=e.getBoundingClientRect();return [d.x+d.width*.5,d.y+d.height*.5];});
 await p.mouse.click(...hit);await wait(q=>q.active);
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{await wait(q=>q.mode==='walking'&&q.punt?.canBoard);}
 finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 await p.keyboard.press('f');await wait(q=>q.mode==='skiff'&&q.punt?.aboard&&Math.abs(q.p.y-OPAL_PUNT.waterY)<.23);
 await p.evaluate(()=>{
  const tape=[],rec=new MediaRecorder(document.querySelector('canvas').captureStream(14),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1700000});
  rec.ondataavailable=e=>{if(e.data.size)tape.push(e.data)};
  window.finishOpalPunt=()=>new Promise(resolve=>{rec.onstop=()=>{const f=new FileReader();f.onloadend=()=>resolve(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(tape,{type:rec.mimeType}));};rec.stop()});
  rec.start(600);
 });
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');let sailed;
 try{sailed=await wait(q=>q.punt?.aboard&&q.punt.fromSlip>174&&q.journal.includes('opal-punt-on-the-lake'));}
 finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const photo=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.968).split(',')[1]),'base64');
 const film=Buffer.from(await p.evaluate(()=>window.finishOpalPunt()),'base64');
 if(photo.length>8500)await writeFile(out+'/Opal-Punt-on-High-Lake-Native.jpg',photo);
 if(film.length>8000)await writeFile(out+'/Opal-Punt-Native.webm',film);
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowDown');
 try{await wait(q=>q.punt?.aboard&&q.punt.fromSlip<4.55);}
 finally{await p.keyboard.up('ArrowDown');await p.keyboard.up('ShiftLeft');}
 const docked=await wait(q=>q.punt?.canMoor);
 await p.keyboard.press('f');const land=await wait(q=>q.mode==='walking'&&!q.punt?.aboard&&q.p.y>OPAL_PUNT.waterY+1.6);
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWaterMetres:sailed.punt.fromSlip,lakeElevation:OPAL_PUNT.waterY,returnedToPier:docked.punt.canMoor,onDryDeck:land.p.y,persistedJournal:land.journal.includes('opal-punt-on-the-lake'),errors},null,2)+'\n');
}finally{await b.close();}
