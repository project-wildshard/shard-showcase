import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:518}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=glasscoil-amber-shore&graphics=fast',{waitUntil:'domcontentloaded',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:115000});
 const start=await get();assert(start.travelMode==='walking');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const wait=async(fn)=>{
  let q;for(let stop=Date.now()+170000;Date.now()<stop;){
   q=await get();assert(!errors.length,JSON.stringify(errors));if(fn(q))return q;
   await new Promise(r=>setTimeout(r,140));
  }
  throw Error(JSON.stringify({q,errors}));
 };
 await p.keyboard.down('ArrowUp');
 let swim;
 try {swim=await wait(q=>q.travelMode==='swimming'&&Math.hypot(start.player.x-q.player.x,start.player.z-q.player.z)>28.5);}
 finally {await p.keyboard.up('ArrowUp');}
 const eyeDifference=swim.firstPersonCamera.y-swim.firstPersonCamera.waterY;
 assert(eyeDifference>=.88,JSON.stringify(swim.firstPersonCamera));
 assert(swim.glassCoilReeds.visibleBatches>0);
 await p.getByLabel('Graphics detail').selectOption('high');
 const snap=async(name)=>{
  let img='';for(let i=0;i<32&&img.length<20000;i++){
   img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);
   if(img.length<20000)await new Promise(r=>setTimeout(r,190));
  }
  assert(img.length>=20000&&!errors.length);
  await writeFile(out+'/'+name,Buffer.from(img,'base64'));
 };
 await snap('Glasscoil-Swim-First-Person-Native.jpg');
 await p.getByRole('button',{name:'Third person',exact:true}).click();
 const external=await wait(q=>q.travelMode==='swimming'&&q.firstPersonCamera.y>swim.firstPersonCamera.y+.65);
 await p.keyboard.down('ArrowUp');
 try{await wait(q=>Math.hypot(external.player.x-q.player.x,external.player.z-q.player.z)>2);}finally{await p.keyboard.up('ArrowUp');}
 await snap('Glasscoil-Swim-Third-Person-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({eyeAboveWater:eyeDifference,rigAndCameraVerified:true,nativeWalkToSwim:Math.hypot(start.player.x-swim.player.x,start.player.z-swim.player.z),activeReedGroups:swim.glassCoilReeds.visibleBatches,errors},null,2)+'\n');
}finally{await b.close();}
