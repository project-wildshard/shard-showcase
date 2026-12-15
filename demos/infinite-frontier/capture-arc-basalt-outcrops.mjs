import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:830,height:466}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?entry=arc-ashwind&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const get=()=>p.evaluate(()=>window.frontierState());
 const a=await get();assert(a.ashwindStation.flags===5&&a.formations.arcOutcrops>30&&a.weather==='ashwind'&&a.region==='Eastern Volcanic Arc');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('ArrowUp');let z;
 try{
  for(let end=Date.now()+245000;Date.now()<end;){
   const q=await get();assert(q.travelMode==='walking'&&errors.length===0);
   if(Math.hypot(q.player.x-a.player.x,q.player.z-a.player.z)>56){z=q;break;}
   await new Promise(r=>setTimeout(r,125));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(z);
 await p.getByLabel('Graphics detail').selectOption('high');
 const q=await get(),at=q.ashwindStation.time;
 await p.waitForFunction(t=>window.frontierState().ashwindStation.time>t+.45,at,{timeout:65000});
 const end=await get();assert.deepEqual(q.player,end.player);
 let j='';
 for(let i=0;i<24&&j.length<18000;i++){
  j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.962).split(',')[1]);
  if(j.length<18000)await new Promise(r=>setTimeout(r,235));
 }
 assert(j.length>18000&&errors.length===0);
 await writeFile(out+'/Glasscoil-Ashwind-Native-Basalt.jpg',Buffer.from(j,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeClockAdvance:end.ashwindStation.time-at,walkingMetres:Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z),flags:end.ashwindStation.flags,arcOutcrops:a.formations.arcOutcrops,stillMatchedAfterWalk:true,errors},null,2)+'\n');
}finally{await b.close();}
