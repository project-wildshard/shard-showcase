import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {cinderBasinLocal} from './cinder-basin-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:948,height:536}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=120000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,63));
 }throw Error('Cinder kiln arcade native walk stopped.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.956).split(',')[1]);
  assert(j.length>15500);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));};
 await p.goto(url+'?entry=cinder-kiln-arcade&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const a=await get();assert(a.cinderKilnQuarter.vaults===2&&a.liveChunks===121);
 await shot('Cinder-Kiln-Quarter-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');await p.keyboard.down('w');
 let end;
 try{end=await wait(async()=>{
  const q=await get(),r=cinderBasinLocal(q.player.x,q.player.z);
  assert(Math.abs(r.u)<.44&&q.travelMode==='walking');
  if(r.v>56.2){await p.keyboard.up('w');return q;}
 });}finally{await p.keyboard.up('w');}
 const distance=Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z);
 assert(distance>32&&errors.length===0);
 await p.mouse.move(473,268);await p.mouse.down();await p.mouse.move(720,266);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Cinder-Kiln-Quarter-Native-Arcade-Walk');
 await writeFile(out+'/receipt.json',JSON.stringify({distanceMetres:distance,actualKeys:['w','mouse drag'],arcades:end.cinderKilnQuarter,errors},null,2)+'\n');
}finally{await b.close();}
