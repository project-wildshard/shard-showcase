import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {MORROW_TARN_Y as Y} from './morrowpine-headwater-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:930,height:522}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,tarn:f.morrowTarn,cam:f.firstPersonCamera,cells:f.liveChunks,active:f.active,key:window.tarnSession};});
 const wait=async(f,ms=240000)=>{let q;for(let stop=Date.now()+ms;Date.now()<stop;){q=await get();assert(q.cells===121&&!errors.length,JSON.stringify({q,errors}));if(f(q))return q;await new Promise(r=>setTimeout(r,200));}throw Error(JSON.stringify(q));};
 const distance=(a,b)=>Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z);
 async function snap(name){const j=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.973).split(',')[1]),'base64');assert(j.length>16000);await writeFile(out+'/'+name,j);}
 await p.goto(url+'?entry=morrowpine-headwater&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const token=await p.evaluate(()=>window.tarnSession=crypto.randomUUID()),initial=await get();
 assert(initial.region==='Morrowpine Basin'&&initial.mode==='walking'&&initial.tarn?.triangles===4000&&initial.p.y>Y+3,JSON.stringify(initial));
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await wait(s=>s.active);
 await snap('Greyglass-Tarn-Dry-Bank.jpg');
 let wet,going,back;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  wet=await wait(q=>q.mode==='swimming'&&q.cam.waterY===Y&&distance(q,initial)>16);
  going=await wait(q=>q.mode==='swimming'&&q.cam.waterY===Y&&distance(wet,q)>11);
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(going.cam.y>Y+.67&&going.cam.y<Y+2.2,JSON.stringify(going));
 await snap('Greyglass-Tarn-Surface-Native.jpg');
 await p.keyboard.down('ArrowDown');
 try{back=await wait(q=>q.mode==='walking'&&q.p.y>Y+1.35&&distance(going,q)>14);}
 finally{await p.keyboard.up('ArrowDown');}
 assert(back.key===token&&wet.key===token&&going.key===token&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({approachMetres:distance(initial,wet),nativeSwimMetres:distance(wet,going),returnMetres:distance(going,back),lakeLevel:Y,camera:going.cam.y,shoreHeight:back.p.y,triangleCount:initial.tarn.triangles,oneSession:true,errors},null,2)+'\n');
}finally{await b.close();}
