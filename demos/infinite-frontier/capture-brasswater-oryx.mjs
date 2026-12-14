import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:860,height:484}}),errors=[],clips=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(fn,ms=105000)=>{
  for(const until=Date.now()+ms;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await fn();if(q)return q;
   await new Promise(r=>setTimeout(r,175));
  }throw Error('Native herd behavior did not arrive.');
 };
 const open=async mode=>{
  await p.goto(url+'?entry='+mode+'&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
  await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 };
 const shot=async name=>{
  const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]);
  assert(f.length>21000);await writeFile(out+'/'+name+'.jpg',Buffer.from(f,'base64'));
 };
 async function aim(q,p0){
  const a=q.player,dx=p0.x-a.x,dz=p0.z-a.z,angle=Math.atan2(dx,dz)-a.yaw;
  const ddx=-Math.atan2(Math.sin(angle),Math.cos(angle))/.005;
  const ddy=-(Math.atan2(p0.y+1.32-a.y-1.72,Math.hypot(dx,dz))-a.pitch)/.004;
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(ddx),Math.abs(ddy))/190));
  for(let j=0;j<n;j++){
   await p.mouse.move(438,211);await p.mouse.down();await p.mouse.move(438+ddx/n,211+ddy/n,{steps:2});await p.mouse.up();
  }
 }
 await open('brasswater-herd');
 const start=await state();
 assert(start.brasswaterHerd.animals===6&&!start.brasswaterHerd.aware);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 let aware;
 try{aware=await wait(async()=>{const q=await state();return q.brasswaterHerd.aware?q:null;},80000);}
 finally{await p.keyboard.up('w');}
 assert(Math.hypot(aware.player.x-start.player.x,aware.player.z-start.player.z)>2.0);
 for(let i=0;i<5;i++){
  const q=await state();await aim(q,q.brasswaterHerd.first);
  await shot('herd-'+String(i).padStart(2,'0'));clips.push(q.brasswaterHerd);
  await new Promise(r=>setTimeout(r,525));
 }
 const end=await wait(async()=>{const q=await state();
  return q.brasswaterHerd.fled>=5&&q.brasswaterHerd.first.displacement>22?q:null;
 },35000);
 assert(end.liveChunks===121&&end.brasswaterHerd.bonesPerAnimal===17);
 await open('brasswater-herd-close');await shot('Brasswater-Oryx-Portrait');
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({start,aware,end,clips,errors,inputs:['w','aim with pointer'],portrait:'inspection seat'},null,2)+'\n');
}finally{await b.close();}
