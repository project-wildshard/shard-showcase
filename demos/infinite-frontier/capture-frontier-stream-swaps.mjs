import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:579,height:326}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {t:s.streaming,p:s.player,air:s.airTravelBudget,chunks:s.liveChunks,mode:s.travelMode};});
 const wait=async(fn,ms=165000)=>{let q;for(let t=Date.now()+ms;t>Date.now();){q=await get();assert(q.chunks===121&&!errors.length,JSON.stringify({chunks:q.chunks,errors}));if(fn(q))return q;await new Promise(r=>setTimeout(r,135));}throw Error(JSON.stringify(q));};
 await p.goto(url+'?entry=cloudroot-high-shoulder&graphics=fast',{waitUntil:'domcontentloaded',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:150000});
 const start=await get();
 await p.locator('#walk').press('Enter',{timeout:85000});await p.keyboard.press('g');await p.keyboard.down('Space');
 try{await wait(q=>q.p.y>start.p.y+187&&q.air&&q.mode==='survey sail');}finally{await p.keyboard.up('Space');}
 let crossing;
 await p.keyboard.down('ArrowUp');
 try{crossing=await wait(q=>q.air&&q.t.maxPending>3&&q.t.peakSlice>=1);}finally{await p.keyboard.up('ArrowUp');}
 const finished=await wait(q=>q.air&&q.t.aerialPending===0);
 assert(finished.t.peakSlice<=3&&crossing.t.maxPending>3);
 const dist=Math.hypot(finished.p.x-start.p.x,finished.p.z-start.p.z);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFlightMetres:dist,liveChunks:finished.chunks,maxQueuedChunks:finished.t.maxPending,maxChunkRebuildsPerFrame:finished.t.peakSlice,settledBacklog:finished.t.aerialPending,errors},null,2)+'\n');
}finally{await b.close();}
