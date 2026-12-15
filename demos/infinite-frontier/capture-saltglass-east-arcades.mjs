import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {saltglassLocal} from './saltglass-archipelago-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1010,height:568}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=125000)=>{for(let e=Date.now()+t;Date.now()<e;){
   if(errors.length)throw Error(errors.join('; '));const q=await get();if(f(q))return q;await new Promise(r=>setTimeout(r,71));
 }throw Error('The East Spit native route did not reach its check');};
 const photo=async name=>{
  for(let i=0;i<24;i++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.956).split(',')[1]);
   if(j.length>15000){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,215));
  }throw Error('No presented route frame');
 };
 await p.goto(url+'?entry=saltglass-wind-houses&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.eastSpitArcades.houses===4&&a.liveChunks===121);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.keyboard.down('w');
 let z;
 try{z=await wait(q=>{const p=saltglassLocal(q.player.x,q.player.z);assert(Math.abs(p.v+620)<.45&&q.travelMode==='walking');return p.u>458;});}
 finally{await p.keyboard.up('w');}
 const travelled=Math.hypot(z.player.x-a.player.x,z.player.z-a.player.z);assert(travelled>51.5);
 await p.mouse.move(504,283);await p.mouse.down();await p.mouse.move(304,258);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await photo('Saltglass-Wind-Houses-Native-East-Spit-Walk');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:travelled,worldArt:z.eastSpitArcades,errors},null,2)+'\n');
}finally{await b.close();}
