import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:866,height:486}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(check,timeout=95000)=>{
  for(let cutoff=Date.now()+timeout;Date.now()<cutoff;){
   if(errors.length)throw Error(errors.join('; '));
   const a=await get();if(check(a))return a;await new Promise(r=>setTimeout(r,70));
  }
  throw Error('Crosswind live check timed out');
 };
 const photo=async(name)=>{
 for(let retry=0;retry<24;retry++){
  const media=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  if(media.length>11500){await writeFile(out+'/'+name+'.jpg',Buffer.from(media,'base64'));return;}
  await new Promise(r=>setTimeout(r,215));
 }
 throw Error('Canvas did not present a valid frame: '+name);
 };
 await p.goto(url+'?entry=ivory-gorge&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.keyboard.press('j');await p.locator('button[data-route="ivory-gorge-high-rim"]').click();
 const a=await get();assert(a.atlas.target?.id==='ivory-gorge-rim-start');
 const mark=a.atlas.target,d=q=>Math.hypot(q.player.x-mark.x,q.player.z-mark.z),initial=d(a);
 assert(initial>1200);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.press('g');
 await p.keyboard.press('b');await wait(q=>q.crosswind.mode==='climbing'||q.crosswind.mode==='cruising');
 await p.keyboard.press('ArrowLeft');await wait(q=>q.crosswind.mode==='manual'&&q.crosswind.target===null);
 await p.getByRole('button',{name:'Cruise to Atlas waypoint',exact:true}).click();
 let last=await get(),samples=0,gotMid=false,minChunks=121,maxChunks=0,tracks=new Set();
 const end=await wait(q=>{
  samples++;minChunks=Math.min(minChunks,q.liveChunks);maxChunks=Math.max(maxChunks,q.liveChunks);
  tracks.add(Math.floor(q.player.x/256)+':'+Math.floor(q.player.z/256));
  assert(q.travelMode==='survey sail'&&q.liveChunks===121);
  // Browser sample gaps vary; arrival must pass the midpoint rather than
  // immediately emerging at the requested target.
  if(d(q)>180&&d(q)<initial*.67)gotMid=true;
  last=q;return q.crosswind.mode==='arrival';
 },180000);
 assert(gotMid&&tracks.size>4&&d(end)>=30&&d(end)<44&&samples>8&&end.crosswind.target===null);
 await photo('Ivory-Gorge-Crosswind-Cruise-Arrival');
 await writeFile(out+'/receipt.json',JSON.stringify({straightLineProgress:initial-d(end),arrivalGap:d(end),nativeSampleCount:samples,crossedChunkColumns:tracks.size,minChunks,maxChunks,manualCancellation:true,staysInSurveySail:true,errors},null,2)+'\n');
}finally{await b.close();}
