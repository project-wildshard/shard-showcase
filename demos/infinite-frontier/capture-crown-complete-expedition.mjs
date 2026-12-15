import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {crownLandmark as sillMapPin,crownSeat} from './arc-crown-cirque.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:620,height:349}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const distance=(x,z)=>Math.hypot(x-sillMapPin.x,z-sillMapPin.z);
 const wait=async(f,ms=220000)=>{
  let q;
  for(let e=Date.now()+ms;Date.now()<e;){
   q=await get();assert(q.liveChunks===121&&errors.length===0,JSON.stringify(errors));
   if(f(q))return q;
   await new Promise(r=>setTimeout(r,170));
  }
  throw Error(JSON.stringify({where:q?.player,mode:q?.travelMode,course:q?.crosswind,errors}));
 };
 await p.goto(url+'?entry=arc-survey-sill&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const pageMark=await p.evaluate(()=>{window.crownRunToken=crypto.randomUUID();return window.crownRunToken;});
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('j');await p.locator('button[data-route="across-the-eastern-arc"]').click();
 assert((await get()).atlas.target.id==='arc-first-sill');
 await p.keyboard.down('ArrowUp');
 try {await wait(q=>q.travelMode==='walking'&&q.arcSurveySill?.canAlign,210000);}
 finally{await p.keyboard.up('ArrowUp');}
 await p.keyboard.press('e');
 await wait(q=>q.expeditions.completed.includes('arc-sill-calibrated')&&q.atlas.target?.id==='arc-crown-cirque',90000);
 const origin=await get(),d0=distance(origin.player.x,origin.player.z);
 assert(d0>14100&&d0<15200);
 await p.keyboard.press('g');await p.keyboard.press('b');
 assert(['engaged','climbing','cruising'].includes((await get()).crosswind.mode));
 const seen=new Set();let last=origin.player,peak=0,dt=0,count=0,check=0,lastLog=0;
 const arrived=await wait(q=>{
  assert(q.travelMode==='survey sail'&&q.crosswind.mode!=='blocked',JSON.stringify(q.crosswind));
  const w=q.player,n=distance(w.x,w.z);
  assert(Math.hypot(w.x-last.x,w.z-last.z)<975,'Discontinuous flight sample');
  last=w;peak=Math.max(peak,w.y);seen.add(Math.floor(w.x/256)+':'+Math.floor(w.z/256));count++;dt=d0-n;
  if(dt-lastLog>1600){lastLog=dt;console.log(JSON.stringify({progress:dt,altitude:w.y,centres:seen.size}));}
  return q.crosswind.mode==='arrival';
 },1100000);
 const approach=distance(arrived.player.x,arrived.player.z);
 assert(approach<44&&dt>14100&&seen.size>45&&peak>=704&&count>50);
 await writeFile(out+'/flight-only.json',JSON.stringify({travelled:dt,peak,centres:seen.size,approach,nativeSamples:count,errors},null,2)+'\n');
 await p.keyboard.down('c');
 try{await wait(q=>q.player.y-groundAtWalk(q.player.x,q.player.z)<3.1,220000);}finally{await p.keyboard.up('c');}
 await p.keyboard.press('g');
 const land=await wait(q=>q.travelMode==='walking'&&Math.abs(q.player.y-groundAtWalk(q.player.x,q.player.z))<1.8&&q.region==='Crown Cirque');
 await p.keyboard.down('ArrowUp');
 let surveyReturn;
 try{surveyReturn=await wait(q=>q.travelMode==='walking'&&q.expeditions.completed.includes('arc-crown-foot-arrival')&&Math.hypot(q.player.x-land.player.x,q.player.z-land.player.z)>4.5,105000);}
 finally{await p.keyboard.up('ArrowUp');}
 const journal=await p.evaluate(()=>JSON.parse(localStorage.getItem('wildshard-frontier-expeditions-v1')));
 assert(journal.active==='across-the-eastern-arc'&&journal.completed.includes('arc-sill-calibrated')&&journal.completed.includes('arc-crown-foot-arrival'));
 const spot=surveyReturn.player,aim=crownSeat(-.64,-.64),turn=Math.atan2(aim.x-spot.x,aim.z-spot.z)-spot.yaw;
 const delta=Math.atan2(Math.sin(turn),Math.cos(turn));
 for(let i=0;i<2;i++){await p.mouse.move(310,173);await p.mouse.down();await p.mouse.move(310-delta/.01,175);await p.mouse.up();}
 await p.getByLabel('Graphics detail').selectOption('high');let img='';
 for(let i=0;i<24&&img.length<16000;i++){img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.961).split(',')[1]);if(img.length<16000)await new Promise(r=>setTimeout(r,280));}
 assert(img.length>16000&&errors.length===0&&pageMark===await p.evaluate(()=>window.crownRunToken));
 await writeFile(out+'/Crown-Full-Eastern-Arc-Expedition-Landing.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({flightMetres:dt,peak,centres:seen.size,approach,nativeSamples:count,landedOnNativeGround:true,landHeight:land.player.y,trackedInJournal:true,unseededCalibration:true,persistedArrival:true,errors},null,2)+'\n');
}finally{await b.close();}
