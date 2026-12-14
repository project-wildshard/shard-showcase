import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const delay=t=>new Promise(r=>setTimeout(r,t)),angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
try{
 const p=await b.newPage({viewport:{width:760,height:428},deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 const deadline=Date.now()+680000;
 while(!await p.evaluate(()=>document.documentElement.dataset.ready==='true')){
  if(errors.length||Date.now()>deadline)throw Error(errors.join('\n')||'Park nursery not ready');await delay(450);
 }
 const state=()=>p.evaluate(()=>window.parkNurseryPlayer.getState());
 const proof=await p.evaluate(()=>window.parkNurseryPlayerProof()),start=await state();
 assert(!start.active&&proof.entry==='forecourt'&&proof.nativeFloor&&proof.routeMeters>49&&!proof.sceneryCameraOnly);
 const play=async()=>p.getByRole('button',{name:'Explore the Park nursery',exact:true}).click();
 const stop=async()=>p.getByRole('button',{name:'Exit walk',exact:true}).click();
 const still=async()=>{
  let old=await state();for(let i=0;i<12;i++){
   await delay(250);const n=await state();if(Math.hypot(n.x-old.x,n.z-old.z)<1e-5&&i>0)return n;old=n;
  }
  return old;
 };
 async function turnTo(x,z){
  const s=await still(),target=Math.atan2(x-s.x,z-s.z),amount=-Math.round(angle(target-s.yaw)/.0042),n=Math.max(1,Math.ceil(Math.abs(amount)/355));
  for(let i=0;i<n;i++){
   const from=amount>0?150:600;await p.mouse.move(from,127);await p.mouse.down();await p.mouse.move(from+amount/n,127,{steps:5});await p.mouse.up();
  }
  for(let i=0;i<55;i++){const d=await state();if(Math.abs(angle(d.yaw-target))<.09)return;await delay(250);}
  throw Error('Real pointer did not aim through Park doorway');
 }
 async function walkTo(z){
  const until=Date.now()+95_000;await p.keyboard.down('w');
  try{
   while(Date.now()<until){
    if(errors.length)throw Error(errors.join('\n'));const v=await state();if(v.z>=z)return v;await delay(240);
   }
   throw Error('Could not reach the next Park threshold with keyboard: '+JSON.stringify(await state()));
  }finally{await p.keyboard.up('w');}
 }
 async function photo(label){
  const x=await p.evaluate(()=>{const pose=window.parkNurseryPlayerFrame();return {pose,jpg:document.querySelector('canvas').toDataURL('image/jpeg',.91).split(',')[1]};});
  assert(x.jpg.length>14500);await writeFile(out+'/'+label+'.jpg',Buffer.from(x.jpg,'base64'));return x.pose.state;
 }
 await photo('forecourt');
 await play();await turnTo(-128.48,98.45);await walkTo(98.3);await stop();const entry=await photo('entry');
 await play();await turnTo(-128.53,105.82);await walkTo(105.65);await stop();const benches=await photo('benches');
 await play();await turnTo(-128.61,110.27);await walkTo(110.1);await stop();const yard=await photo('irrigation');
 assert(yard.z-start.z>14&&Math.abs(yard.x+128.61)<.48&&entry.z<benches.z&&benches.z<yard.z);
 assert.deepEqual(errors,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({proof,start,entry,benches,yard,consoleErrors:errors,
  measuredMovement:yard.z-start.z,authenticKeyboardAndMouse:true,wholeParkWalkPlayerDrivenInProof:false},null,2)+'\n');
}finally{await b.close();}
