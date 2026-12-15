import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1376,height:774}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,arch:f.veilArch,scree:f.veilScree,mode:f.travelMode,region:f.region,active:f.active,cells:f.liveChunks,weather:f.weather};});
 const take=async name=>{const data=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.975).split(',')[1]),'base64');assert(data.length>27000);await writeFile(out+'/'+name,data);};
 const ready=async offset=>{
  let last;
  for(let t=Date.now()+185000;Date.now()<t;){
   last=await get();assert(last.cells===121&&last.arch?.veilArchFaces>3000&&last.weather==='veilbreak'&&!errors.length,JSON.stringify({last,errors}));if(offset(last))return last;
   await new Promise(r=>setTimeout(r,250));
  }throw Error(JSON.stringify(last));
 };
 await p.goto(url+'?entry=veilbreak-rain-window&graphics=balanced',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);const first=await ready(q=>q.active);
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowDown');
 let wide;
 try{wide=await ready(q=>Math.hypot(q.p.x-first.p.x,q.p.z-first.p.z)>83&&q.mode==='walking');}
 finally{await p.keyboard.up('ArrowDown');await p.keyboard.up('ShiftLeft');}
 await p.mouse.move(620,370);await p.mouse.down();await p.mouse.move(637,373,{steps:5});await p.mouse.up();
 await new Promise(r=>setTimeout(r,550));
 await take('Veilbreak-Rain-Window-Wide-Morning-Native.jpg');
 await p.mouse.move(620,370);await p.mouse.down();await p.mouse.move(555,391,{steps:7});await p.mouse.up();
 await new Promise(r=>setTimeout(r,500));await take('Veilbreak-Ironstone-Lit-Banks-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({localWalk:Math.hypot(wide.p.x-first.p.x,wide.p.z-first.p.z),weather:wide.weather,region:wide.region,cells:wide.cells,scree:wide.scree,errors},null,2)+'\n');
}finally{await b.close();}
