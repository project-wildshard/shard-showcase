import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {WATER} from './world.mjs';
import {brasswaterUV} from './brasswater-basin.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:800,height:450}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=120000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));
   const q=await fn();if(q)return q;await new Promise(r=>setTimeout(r,154));
  }throw Error('Spring Court route did not reach its checkpoint.');
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]);
  assert(f.length>20000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const open=async seat=>{
  await p.goto(url+'?entry='+seat,{waitUntil:'domcontentloaded',timeout:120000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 await open('brasswater-spring');
 const start=await state();assert(!start.springCourt.on&&start.springCourt.canopies===4);
 await shot('Brasswater-Spring-Court-Arrival');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let wheel,sh=false;
 try{wheel=await wait(async()=>{
  const q=await state(),u=brasswaterUV(q.player.x,q.player.z).u;
  if(u>-186&&!sh){await p.keyboard.up('Shift');sh=true;}
  return q.springCourt.nearWheel?q:null;
 },165000);}finally{for(const k of ['Shift','w'])await p.keyboard.up(k);}
 await p.keyboard.press('e');
 const active=await wait(async()=>{const q=await state();return q.springCourt.on&&q.springCourt.fill>.69?q:null;},50000);
 assert(active.expeditions.completed.includes('brasswater-flowing'));
 await shot('Brasswater-Spring-Running');
 for(const k of ['Shift','w'])await p.keyboard.down(k);
 let shore;
 try{shore=await wait(async()=>{
  const q=await state(),u=brasswaterUV(q.player.x,q.player.z).u;
  return u>-95?q:null;
 },160000);}finally{for(const k of ['Shift','w'])await p.keyboard.up(k);}
 assert(shore.player.y>WATER&&shore.player.y<wheel.player.y-9&&shore.liveChunks===121);
 const distance=Math.hypot(shore.player.x-start.player.x,shore.player.z-start.player.z);
 assert(distance>130);await shot('Brasswater-Spring-Shore');
 await open('brasswater-court');
 const read=await state();assert(read.springCourt.on&&read.expeditions.completed.includes('brasswater-flowing'));
 await shot('Brasswater-Spring-Court');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,wheel,shore,read,distance,errors,descend:wheel.player.y-shore.player.y,keys:['Shift+w','e','Shift+w']},null,2)+'\n');
}finally{await b.close();}
