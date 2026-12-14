import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1060,height:596}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(check,t=125000)=>{
  for(let deadline=Date.now()+t;Date.now()<deadline;){
   if(errors.length)throw Error(errors.join('; '));
   const q=await get();if(check(q))return q;await new Promise(r=>setTimeout(r,67));
  }throw Error('Saltglass native water proof never became ready');
 };
 const capture=async name=>{
  for(let i=0;i<24;i++){
   const jpg=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.959).split(',')[1]);
   if(jpg.length>16000){await writeFile(out+'/'+name+'.jpg',Buffer.from(jpg,'base64'));return;}
   await new Promise(r=>setTimeout(r,210));
  }throw Error('No native water frame');
 };
 await p.goto(url+'?entry=saltglass-trade-pier&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const start=await wait(q=>q.saltglassDepthShading>.98&&q.liveChunks===121);
 await capture('Saltglass-Native-Tidal-Wind-Ripples');
 const q=await get();
 assert(errors.length===0&&q.saltglassDepthShading>.98&&q.saltglassPier.length===114&&q.liveChunks===121);
 await writeFile(out+'/receipt.json',JSON.stringify({workerReady:true,nativePierView:true,drawSize:q.graphics.drawingBuffer,kept121Chunks:true,errors},null,2)+'\n');
}finally{await b.close();}
