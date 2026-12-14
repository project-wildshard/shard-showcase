import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {bearingTo} from './frontier-atlas-model.mjs';
import {canopyWalkMark} from './reedwater-canopy-route.mjs';
import {localRookery} from './reedwater-crossing.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:806,height:452}}),errors=[],turns=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=100000)=>{
  for(let end=Date.now()+t;Date.now()<end;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,111));
  }throw Error('Canopy walk native leg timed out.');
 };
 async function aim(goal){
  const q=await state(),a=bearingTo(q.player,goal),dx=-a.relative/.005;
  const n=Math.max(1,Math.ceil(Math.abs(dx)/247));
  for(let i=0;i<n;i++){await p.mouse.move(371,214);await p.mouse.down();await p.mouse.move(371+dx/n,214,{steps:4});await p.mouse.up();}
 }
 async function shot(name){
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.953).split(',')[1]);
  assert(f.length>8900);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 }
 await p.goto(url+'?entry=reedwater-canopy-start&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const start=await state();assert(start.canopyWalk?.metres===120&&!start.canopyWalk.open&&start.liveChunks===121);
 await shot('Cypress-Walk-From-the-Rookery');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();await p.getByLabel('Graphics detail').selectOption('fast');
 for(const v of [231,240,250,261,272,282,291.2]){
  const target=canopyWalkMark(v);await aim(target);await p.keyboard.down('w');let q;
  try{q=await wait(async()=>{
   const s=await state(),a=bearingTo(s.player,target);
   if(v>290?s.canopyWalk.byBlind:a.walk<1.65){await p.keyboard.up('w');return s;}return null;
  },66000);}finally{await p.keyboard.up('w');}
  assert(q.liveChunks===121&&q.travelMode==='walking');
  turns.push({targetV:v,local:localRookery(q.player.x,q.player.z),position:q.player});
 }
 assert((await state()).canopyWalk.byBlind);
 await p.keyboard.press('e');
 const finish=await wait(async()=>{const q=await state();return q.canopyWalk.open&&q.canopyWalk.blindLift>.70?q:null;});
 assert(finish.expeditions.completed.includes('reedwater-canopy-blind-opened'));
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Cypress-Walk-Raised-Blind');
 await p.goto(url+'?entry=reedwater-canopy-blind&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 assert((await state()).canopyWalk.open);await shot('Cypress-Blind-Backwater-Sightline');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({initial:start.player,final:finish.player,turns,blindLift:finish.canopyWalk.blindLift,
  persistedOpen:true,actualInputs:['pointer drag','w','E'],cypress:finish.cypress,errors},null,2)+'\n');
}finally{await b.close();}
