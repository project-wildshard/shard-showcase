import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {glassReedBankReviewSeat} from './glasscoil-reed-banks.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1060,height:596}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState()),a=glassReedBankReviewSeat();
 await p.goto(url+'?entry=glasscoil-amber-shore&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const start=await get();assert(Math.hypot(start.player.x-a.x,start.player.z-a.z)<.2&&start.glassCoilReeds.reedLakes===2);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const snap=async(name)=>{
  let img='';for(let j=0;j<32&&img.length<24000;j++){
   img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]);
   if(img.length<24000)await new Promise(r=>setTimeout(r,175));
  }
  assert(img.length>24000&&errors.length===0);
  await writeFile(out+'/'+name,Buffer.from(img,'base64'));
 };
 await p.getByLabel('Graphics detail').selectOption('high');
 await snap('Glasscoil-Amber-Banks-Native.jpg');
 await p.getByLabel('Graphics detail').selectOption('fast');
 const walk=async(key,condition)=>{
  await p.keyboard.down(key);
  try{
   let q;for(let until=Date.now()+235000;Date.now()<until;){
    q=await get();assert(q.liveChunks===121&&q.glassCoilReeds.visibleBatches>4&&errors.length===0,JSON.stringify(errors));
    if(condition(q))return q;
    await new Promise(r=>setTimeout(r,150));
   }
   throw Error(JSON.stringify({at:q.player,mode:q.travelMode,errors}));
  }finally{await p.keyboard.up(key);}
 };
 const swim=await walk('ArrowUp',q=>q.travelMode==='swimming'&&Math.hypot(q.player.x-a.x,q.player.z-a.z)>30);
 const end=await walk('ArrowDown',q=>q.travelMode==='walking'&&groundAtWalk(q.player.x,q.player.z)>WATER+.7);
 await writeFile(out+'/receipt.json',JSON.stringify({reeds:end.glassCoilReeds.reeds,reedBeds:end.glassCoilReeds.reedBeds,lakes:end.glassCoilReeds.reedLakes,liveBatches:end.glassCoilReeds.visibleBatches,walkSwimWalk:true,outbound:Math.hypot(swim.player.x-a.x,swim.player.z-a.z),errors},null,2)+'\n');
}finally{await b.close();}
