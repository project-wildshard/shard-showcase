import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:970,height:546}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,tarn:f.morrowTarn,region:f.region,cells:f.liveChunks};});
 const photo=async name=>{const q=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');assert(q.length>16000);await writeFile(out+'/'+name,q);};
 await p.goto(url+'?entry=morrowpine-headwater&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const a=await get();assert(a.region==='Morrowpine Basin'&&a.mode==='walking'&&a.tarn.y===204.5&&a.tarn.triangles===4000&&a.cells===121);
 const h=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...h);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:90000});
 await photo('Greyglass-Tidy-Shallows-Arrival.jpg');
 let q=a,d=0;await p.keyboard.down('ArrowDown');
 try{
  for(let t=Date.now()+260000;Date.now()<t&&d<9;){
   q=await get();d=Math.hypot(q.p.x-a.p.x,q.p.z-a.p.z);
   assert(q.mode==='walking'&&q.cells===121&&q.p.y>204.9&&!errors.length,JSON.stringify({q,errors}));
   await new Promise(r=>setTimeout(r,160));
  }
 }finally{await p.keyboard.up('ArrowDown');}
 assert(d>=9&&!errors.length&&q.tarn.clock>a.tarn.clock);
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await new Promise(r=>setTimeout(r,1600));await photo('Greyglass-Tidy-Shallows-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:d,waterY:q.tarn.y,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
