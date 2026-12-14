import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {ivoryGorgeRimPath} from './ivory-gorge-rim-path.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:912,height:514}}),errors=[],walk=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const shot=async(name)=>{
 for(let retry=0;retry<24;retry++){
  const media=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.954).split(',')[1]);
  if(media.length>12000){await writeFile(out+'/'+name+'.jpg',Buffer.from(media,'base64'));return;}
  await new Promise(r=>setTimeout(r,215));
 }
 throw Error('Canvas did not present a valid frame: '+name);
 };
 const r=ivoryGorgeRimPath();assert(r?.length>1300);
 await p.goto(url+'?entry=ivory-gorge-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.ivoryRim===60);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 let checks=0,low=a.player.y,high=a.player.y;
 for(const [i,t] of r.points.entries()){
  if(i===0)continue;
  const s=(await get()).player,dx=t.x-s.x,dz=t.z-s.z,L=Math.hypot(dx,dz),target=Math.atan2(dx,dz),yaw=Math.atan2(Math.sin(s.yaw-target),Math.cos(s.yaw-target));
  const K=Math.max(1,Math.ceil(Math.abs(yaw)/1.1));
  for(let j=0;j<K;j++){
   await p.mouse.move(453,250);await p.mouse.down();await p.mouse.move(453+yaw/K/.005,250);await p.mouse.up();
  }
  if(Math.abs(t.y-s.y)/L<.16)await p.keyboard.down('Shift');
  await p.keyboard.down('w');let ok=false;
  try{for(let until=Date.now()+125000;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const x=await get(),b=x.player;
   const along=((b.x-s.x)*dx+(b.z-s.z)*dz)/L,side=Math.abs((dx*(b.z-s.z)-dz*(b.x-s.x))/L);
   assert(x.travelMode==='walking'&&side<2.1&&x.liveChunks===121,JSON.stringify({i,side,b,mode:x.travelMode}));
   assert(Math.abs(b.y-groundAtWalk(b.x,b.z))<2.05);
   low=Math.min(low,b.y);high=Math.max(high,b.y);checks++;
   if(along>L-.69){await p.keyboard.up('w');walk.push(b);ok=true;break;}
   await new Promise(r=>setTimeout(r,69));
  }}finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
  assert(ok,'Keyboard did not reach trail section '+i);
  console.log('Ivory rim native leg',i);
  if(i===4||i===12)await shot('Ivory-Gorge-Rim-Native-Leg-'+i);
 }
 const z=await get();
 assert(z.ivoryRim===60&&z.expeditions.completed.includes('ivory-gorge-climbed')&&high-low>169&&errors.length===0);
 await p.mouse.move(450,250);await p.mouse.down();await p.mouse.move(660,207);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Ivory-Gorge-High-Rim-Reached-On-Foot');
 const metres=walk.reduce((x,p,i)=>{const q=walk[i-1]??a.player;return x+Math.hypot(p.x-q.x,p.z-q.z);},0);
 assert(metres>1300);
 await writeFile(out+'/receipt.json',JSON.stringify({metres,checkedNativePositions:checks,actualElevationSpan:high-low,rimReached:true,steeredLegs:walk.length,errors},null,2)+'\n');
}finally{await b.close();}
