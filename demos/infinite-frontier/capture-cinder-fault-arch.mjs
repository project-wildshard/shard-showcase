import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {findCinderRimTrail} from './cinder-basin-traverse.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:938,height:529}}),errors=[],walk=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=92000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,57));
 }throw Error('Cinder arch keyboard crossing stalled.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(j.length>14500);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));};
 await p.goto(url+'?entry=cinder-arch-approach&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'),120000);
 const a=await get();assert(a.cinderFaultArch?.openingWidth>18);await shot('Cinder-Arch-From-Real-Trail');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 const path=findCinderRimTrail();
 for(const length of [387,395,405,414,423,431,439]){
  const q=cliffPathSeat(path,length),s=(await get()).player;
  const dx=q.x-s.x,dz=q.z-s.z,L=Math.hypot(dx,dz),g=Math.atan2(dx,dz),theta=Math.atan2(Math.sin(s.yaw-g),Math.cos(s.yaw-g));
  const n=Math.max(1,Math.ceil(Math.abs(theta)/1.08));
  for(let i=0;i<n;i++){await p.mouse.move(468,261);await p.mouse.down();await p.mouse.move(468+theta/n/.005,261);await p.mouse.up();}
  await p.keyboard.down('w');let z;
  try{z=await wait(async()=>{
   const a=await get(),f=a.player;
   assert(a.travelMode==='walking');
   if(((f.x-s.x)*dx+(f.z-s.z)*dz)/L>L-.71){await p.keyboard.up('w');return f;}
  });}finally{await p.keyboard.up('w');}
  walk.push(z);
  if(length===414)await shot('Cinder-Arch-Underneath-On-Foot');
 }
 const a0=a.player;
 const distance=walk.reduce((a,b,i)=>{const q=walk[i-1]??a0;return a+Math.hypot(b.x-q.x,b.z-q.z);},0);
 const end=await get();assert(walk.length===7&&distance>51&&end.cinderFaultArch?.openingWidth>18&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({crossedOnFoot:true,measuredMetres:distance,legCount:walk.length,openingM:end.cinderFaultArch.openingWidth,errors},null,2)+'\n');
}finally{await b.close();}
