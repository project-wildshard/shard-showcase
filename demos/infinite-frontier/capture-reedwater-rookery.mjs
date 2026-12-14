import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {localRookery,dockGate} from './reedwater-crossing.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:800,height:450}}),errors=[],frames=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const wait=async(f,ms=125000)=>{
  for(const dl=Date.now()+ms;Date.now()<dl;){
   if(errors.length)throw Error(errors.join('\n'));
   const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,190));
  }throw Error('Reedwater native state did not arrive');
 };
 const state=()=>p.evaluate(()=>window.frontierState()),local=q=>localRookery(q.player.x,q.player.z);
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.95).split(',')[1]);
  assert(f.length>18000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 await p.goto(url+'?entry=reedwater-rookery',{waitUntil:'domcontentloaded',timeout:110000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const first=await state();
 assert(first.region==='Reedwater Fens'&&first.rookery.buildings.length===4&&first.liveChunks===121);
 await shot('Reedwater-Arrival');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let blocked;
 try{
  await wait(async()=>{
   const q=await state(),v=local(q).v;
   if(v>frames.length*27){
    await shot('walk-'+String(frames.length).padStart(3,'0'));
    frames.push({v,lifted:q.rookeryGateClear});console.log('Reedwater approach',Math.round(v));
   }
   return v>dockGate-1.15;
  },240000);
  await new Promise(r=>setTimeout(r,3150));
  blocked=await state();
  assert(local(blocked).v<dockGate&&!blocked.rookeryGateOpen);
 }finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 assert(await p.getByRole('button',{name:'Raise the reed gate',exact:true}).isVisible());
 await shot('Reedwater-Gate-Shut');
 await p.keyboard.press('e');
 await wait(async()=>(await state()).rookeryGateClear,20000);
 const lift=await state();assert(lift.rookeryGateOpen);await shot('Reedwater-Gate-Raised');
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let end;
 try{await wait(async()=>{end=await state();return local(end).v>=217;},160000);}
 finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 const along=local(end).v-local(first).v;
 assert(along>231&&end.rookeryGateOpen&&end.liveChunks===121&&local(end).v>dockGate);
 await shot('Reedwater-End-of-Walk');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({first,blocked,end,along,frames,errors,realInputs:['Shift+w','E','Shift+w']},null,2)+'\n');
}finally{await b.close();}
