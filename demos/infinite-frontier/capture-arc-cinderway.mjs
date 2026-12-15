import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {glassCoilSeat,glassCoilLocal} from './glasscoil-caldera.mjs';
import {cinderwayPoint,cinderwayNear,CINDERWAY_LENGTH} from './arc-cinderway.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:520}}),errors=[],events=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const photo=async name=>{
  for(let i=0;i<26;i++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.959).split(',')[1]);
   if(j.length>16000){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,250));
  }throw Error('No valid native trail frame');
 };
 await p.goto(url+'?entry=cinderway&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const a=await get();
 assert(a.cinderway.surveyed>2600&&a.cinderway.waystones>=30);
 const markers=[20,420,880,1300,1730,2130,2500,CINDERWAY_LENGTH-7];
 let prior=0,last=a.player,travelled=0,samples=0,current=a.player;
 await p.mouse.move(460,260);await p.mouse.down();
 await p.keyboard.down('ArrowUp');await p.keyboard.down('Shift');
 const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 try{for(let until=Date.now()+32*60*1000;Date.now()<until;){
  const q=await get(),e=q.player,l=glassCoilLocal(e.x,e.z),near=cinderwayNear(l.u,l.v);
  assert(errors.length===0,errors.join('\n'));assert(q.liveChunks===121&&q.travelMode==='walking');
  assert(near?.distance<12,JSON.stringify({sample:samples,near,q:e}));
  const target=cinderwayPoint(near.at+7),z=glassCoilSeat(target.u,target.v),wanted=Math.atan2(z.x-e.x,z.z-e.z);
  const turn=delta(wanted,e.yaw);
  if(Math.abs(turn)>.034){
   await p.mouse.up();await p.mouse.move(460,260);await p.mouse.down();
   await p.mouse.move(460-Math.max(-275,Math.min(275,turn/.005)),260);
  }
  travelled+=Math.hypot(e.x-last.x,e.z-last.z);last=e;current=e;samples++;
  if(near.at>(markers[events.length]??Infinity)){
   events.push({metres:near.at,player:e,stillWalking:true,checks:samples});
   console.log(JSON.stringify(events.at(-1)));
   await writeFile(out+'/progress.json',JSON.stringify({events,travelled},null,2)+'\n');
  }
  prior=Math.max(prior,near.at);
  if(near.at>CINDERWAY_LENGTH-7)break;
  await new Promise(r=>setTimeout(r,90));
 }}finally{await p.mouse.up();await p.keyboard.up('ArrowUp');await p.keyboard.up('Shift');}
 assert(prior>CINDERWAY_LENGTH-7&&current.y-a.player.y>123&&travelled>=2600,JSON.stringify({prior,travelled,rise:current.y-a.player.y}));
 await p.getByLabel('Graphics detail').selectOption('high');await photo('Glasscoil-Cinderway-Saddle-Native');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeRoute:prior,metres:travelled,rise:current.y-a.player.y,samples,events,errors},null,2)+'\n');
}finally{await b.close();}
