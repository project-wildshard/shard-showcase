import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:930,height:522}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const q=window.frontierState();return {p:q.player,mode:q.travelMode,region:q.region,cam:q.firstPersonCamera,water:q.opalLakes,cells:q.liveChunks,active:q.active,key:window.opalNativeSession}});
 const wait=async(f,ms=170000)=>{let q;for(let stop=Date.now()+ms;Date.now()<stop;){q=await get();assert(q.cells===121&&!errors.length,JSON.stringify({q,errors}));if(f(q))return q;await new Promise(r=>setTimeout(r,170));}throw Error(JSON.stringify(q));};
 const distance=(a,b)=>Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z);
 await p.goto(url+'?entry=opal-swim&graphics=fast',{waitUntil:'commit',timeout:110000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:275000});
 const token=await p.evaluate(()=>window.opalNativeSession=crypto.randomUUID()),initial=await get();
 assert(initial.region==='Opal Terraces'&&initial.cam.waterY===7&&initial.mode==='walking');
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await wait(s=>s.active);
 let wet,going;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  wet=await wait(q=>q.mode==='swimming'&&q.cam.waterY===135&&distance(q,initial)>35);
  await p.keyboard.up('ShiftLeft');
  going=await wait(q=>q.mode==='swimming'&&q.cam.waterY===135&&distance(wet,q)>19&&q.water?.opalWakeStrength>.19);
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(going.cam.y>135.72&&going.cam.y<137.9);
 const still=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(still.length>16000);
 await writeFile(out+'/Opal-High-Lake-Swimming-Native.jpg',still);
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowDown');
 let returned;
 try{returned=await wait(q=>q.mode==='walking'&&q.cam.waterY===7&&q.p.y>136.2&&distance(going,q)>40&&Math.abs(groundAtWalk(q.p.x,q.p.z)-q.p.y)<.75);}
 finally{await p.keyboard.up('ArrowDown');await p.keyboard.up('ShiftLeft');}
 assert(returned.key===token&&going.key===token&&wet.key===token);
 await writeFile(out+'/receipt.json',JSON.stringify({dryApproachMetres:distance(initial,wet),nativeSwimMetres:distance(wet,going),returnMetres:distance(going,returned),lakeLevel:going.cam.waterY,swimCamera:going.cam.y,shoreY:returned.p.y,oneSession:true,errors},null,2)+'\n');
}finally{await b.close();}
