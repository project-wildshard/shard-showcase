import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {onCauseway,causeway,causewayLocal} from './stillreed-causeway-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try {
 const p=await b.newPage({viewport:{width:912,height:514}}),errors=[],travel=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async(file)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
  assert(j.length>13700);await writeFile(out+'/'+file+'.jpg',Buffer.from(j,'base64'));};
 const wait=async(f,t=65000)=>{for(let end=Date.now()+t;Date.now()<end;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
  await new Promise(r=>setTimeout(r,53));
 }throw Error('Stillreed causeway native input stalled after '+JSON.stringify(travel.at(-1)));};
 await p.goto(url+'?entry=stillreed-causeway-west&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const start=await state();assert(start.stillreedCauseway?.length===368&&start.liveChunks===121);
 await shot('Stillreed-Causeway-West-Entrance');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 let wetSamples=0;
 for(const u of [-199,-172,-145,-118,-91,-64,-37,-10,17,44,71,98,125,152,172]){
  const g=onCauseway(u),s=(await state()).player,a=Math.atan2(g.x-s.x,g.z-s.z),delta=Math.atan2(Math.sin(s.yaw-a),Math.cos(s.yaw-a));
  const n=Math.max(1,Math.ceil(Math.abs(delta)/1.05));
  for(let i=0;i<n;i++){
   await p.mouse.move(452,245);await p.mouse.down();await p.mouse.move(452+delta/.005/n,245);await p.mouse.up();
  }
  await p.keyboard.down('Shift');await p.keyboard.down('w');
  let z;
  try{z=await wait(async()=>{
   const q=await state(),t=q.player,c=causewayLocal(t.x,t.z);
   assert(Math.abs(c.side)<1.63&&q.travelMode==='walking'&&q.liveChunks===121,JSON.stringify({u,c,p:t,mode:q.travelMode}));
   if(c.u>causeway.lo&&c.u<causeway.hi&&groundAtWalk(t.x,t.z)<WATER-.28){
    assert(t.y>WATER+2.15);wetSamples++;
   }
   if(c.u>=u-.82){await p.keyboard.up('w');return q;}
  });}finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
  travel.push(z.player);
  if(u===-10){await p.getByLabel('Graphics detail').selectOption('high');await shot('Stillreed-Causeway-Native-Midspan');await p.getByLabel('Graphics detail').selectOption('fast');}
 }
 const end=await state(),endY=groundAtWalk(end.player.x,end.player.z);
 assert(wetSamples>28&&endY>WATER&&Math.abs(end.player.y-endY)<.28&&errors.length===0);
 const metres=travel.reduce((sum,a,i)=>{const b=travel[i-1]??start.player;return sum+Math.hypot(a.x-b.x,a.z-b.z);},0);
 await writeFile(out+'/receipt.json',JSON.stringify({walkedMetres:metres,underlyingFloodedSamples:wetSamples,dryGroundAtBothEnds:true,
   turns:travel.length,actualInput:['Shift+w','pointer drag'],errors},null,2)+'\n');
}finally{await b.close();}
