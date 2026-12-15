import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {glassCoilLocal} from './glasscoil-caldera.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1088,height:612}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn)=>{for(let e=Date.now()+275000;Date.now()<e;){
  const q=await get(),a=glassCoilLocal(q.player.x,q.player.z);
  assert(q.liveChunks===121&&Math.abs(a.u+550)<.45&&errors.length===0);
  if(fn(q,a))return q;
  await new Promise(r=>setTimeout(r,145));
 }throw Error(JSON.stringify(await get()).slice(0,1100));};
 const photo=async name=>{
  for(let i=0;i<25;i++){
   const img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.962).split(',')[1]);
   if(img.length>25000){await writeFile(out+'/'+name+'.jpg',Buffer.from(img,'base64'));return;}
   await new Promise(r=>setTimeout(r,240));
  }throw Error('No real lake frame');
 };
 await p.goto(url+'?graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.press('j');
 await p.locator('button[data-route="glasscoil-lake-and-rim"]').click();
 const chart=(await get()).atlas.target;assert(chart.id==='glasscoil-rim-chart'&&Math.hypot(chart.x,chart.z)>308000);
 await p.goto(url+'?entry=glasscoil-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const rim0=await get();assert(rim0.active&&rim0.region==='Glasscoil Caldera');
 await p.keyboard.down('ArrowUp');
 let rimEnd, rimLatest;
 try{
  for(let until=Date.now()+160000;Date.now()<until;){
   const q=await get(),l=glassCoilLocal(q.player.x,q.player.z);
   rimLatest={local:l,p:q.player,isActive:q.active,mode:q.travelMode,complete:q.expeditions.completed,errors};
   if(errors.length)throw Error(JSON.stringify(rimLatest));
   if(l.u>-1029&&q.expeditions.completed.includes('glasscoil-rim-footreach')){rimEnd=q;break;}
   if(l.u>-941)throw Error('Walked through the rim without a completion: '+JSON.stringify(rimLatest));
   await new Promise(r=>setTimeout(r,135));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(rimEnd,JSON.stringify(rimLatest));
 await p.goto(url+'?entry=glasscoil-shelf-water&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.player.y>33&&a.glassCoilLake.shade>.99&&a.glassCoilLake.soundings&&a.expeditions.completed.includes('glasscoil-rim-footreach'),JSON.stringify({rimSaved:a.expeditions.completed,where:a.player,errors}));
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('ArrowUp');let z;
 try{z=await wait((q,l)=>l.v<88&&q.travelMode==='swimming');}finally{await p.keyboard.up('ArrowUp');}
 await p.getByLabel('Graphics detail').selectOption('high');
 await photo('Glasscoil-Lake-Real-Swim');
 await p.getByLabel('Graphics detail').selectOption('fast');
 await p.keyboard.down('ArrowDown');let end;
 try{end=await wait((q,l)=>l.v>159&&q.travelMode==='walking');}finally{await p.keyboard.up('ArrowDown');}
 assert(end.player.y>11&&end.expeditions.completed.includes('glasscoil-lake-shore-swim'));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeOutwardMetres:Math.hypot(a.player.x-z.player.x,a.player.z-z.player.z),nativeReturnMetres:Math.hypot(end.player.x-z.player.x,end.player.z-z.player.z),walkingToSwimmingToWalking:true,bathed:1,chart:chart.id,objectiveComplete:true,independentEntryCheckpoints:true,errors},null,2)+'\n');
}finally{await b.close();}
