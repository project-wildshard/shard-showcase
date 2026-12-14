import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:940,height:530}}),errs=[],samples=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 const wait=async(f,timeout=130000)=>{
  for(const t=Date.now()+timeout;Date.now()<t;){
   if(errs.length)throw Error(errs.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,160));
  }throw Error('Expected reedwater flock behavior did not arrive.');
 };
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]);assert(f.length>17000);
  await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 const steerTo=async(q,bird)=>{
  const d=Math.hypot(bird.x-q.x,bird.z-q.z),aim=Math.atan2(bird.x-q.x,bird.z-q.z),dp=Math.atan2(bird.y+1.18-q.y-1.72,d)-q.pitch;
  const ang=Math.atan2(Math.sin(aim-q.yaw),Math.cos(aim-q.yaw));
  const dx=-ang/.005,dy=-dp/.004,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/211));
  for(let j=0;j<n;j++){
   await p.mouse.move(440,209);await p.mouse.down();await p.mouse.move(440+dx/n,209+dy/n,{steps:2});await p.mouse.up();
  }
 };
 await p.goto(url+'?entry=reedwater-birdwatch',{waitUntil:'domcontentloaded',timeout:120000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const start=await state();
 assert(start.reedwaterFlock.count===9&&!start.reedwaterFlock.triggered);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 let flush;
 try{flush=await wait(async()=>{const q=await state();return q.reedwaterFlock.triggered?q:null;},55000);}
 finally{await p.keyboard.up('w');}
 await steerTo(flush.player,flush.reedwaterFlock.first);
 for(let j=0;j<6;j++){
  const q=await state();assert(q.reedwaterFlock.count===9);
  await steerTo(q.player,q.reedwaterFlock.first);
  await shot('Flock-'+String(j).padStart(2,'0'));samples.push(q.reedwaterFlock);
  await new Promise(r=>setTimeout(r,725));
 }
 const end=await wait(async()=>{const q=await state();return q.reedwaterFlock.flying===9?q:null;},45000);
 assert(end.reedwaterFlock.first.rise>3.0&&end.liveChunks===121);
 assert(Math.hypot(end.reedwaterFlock.first.x-start.reedwaterFlock.first.x,end.reedwaterFlock.first.z-start.reedwaterFlock.first.z)>5.3);
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,flush,end,samples,errs,trigger:'real keyboard walk toward the roost'},null,2)+'\n');
}finally{await b.close();}
