import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {groundAtWalk} from './world.mjs';
import {iceLocal,iceGallery} from './highfold-ice-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:810,height:456},deviceScaleFactor:1}),errors=[],samples=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=130000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await fn();if(q)return q;
   await new Promise(r=>setTimeout(r,150));
  }throw Error('The ice gallery route did not reach its checkpoint.');
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]);
  assert(f.length>18000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const open=async seat=>{
  await p.goto(url+'?entry='+seat,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await open('highfold-ice-entry');
 const start=await state();assert(start.iceGallery?.tunnelMetres===132&&!start.iceGallery.inside);
 await shot('Highfold-Ice-Gallery-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let end,largest=0,seen=false;
 try{
  await wait(async()=>{
   end=await state();const {s}=iceLocal(end.player.x,end.player.z),cover=groundAtWalk(end.player.x,end.player.z)-end.player.y;
   if(end.iceGallery?.inside){largest=Math.max(largest,cover);seen=true;}
   if(s>=samples.length*19-1){await shot('walk-'+String(samples.length).padStart(3,'0'));samples.push({s,cover,inside:end.iceGallery.inside,player:end.player});console.log('Highfold tunnel',Math.round(s),Math.round(cover)+' m cover');}
   return s>iceGallery.length+10;
  },205000);
 }finally{for(const k of ['w','Shift'])await p.keyboard.up(k);}
 assert(seen&&largest>24&&!end.iceGallery.inside&&end.liveChunks===121);
 const distance=Math.hypot(end.player.x-start.player.x,end.player.z-start.player.z);
 assert(distance>156);
 await shot('Highfold-Ice-Gallery-Egress');
 await open('highfold-ice-core');await shot('Highfold-Ice-Gallery-Interior');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,end,distance,largest,samples,realInput:['Shift+w'],errors},null,2)+'\n');
}finally{await b.close();}
