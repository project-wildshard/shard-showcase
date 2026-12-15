import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {glassCoilSeat,glassCoilLocal} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:615,height:346}}),errors=[],route=[];
 const get=()=>p.evaluate(()=>window.frontierState());
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const wait=async(f,ms=220000)=>{
  let q;
  for(let end=Date.now()+ms;Date.now()<end;){
   q=await get();assert(q.liveChunks===121&&errors.length===0,JSON.stringify(errors));
   const h=glassCoilLocal(q.player.x,q.player.z);
   if(f(q,h))return q;
   await new Promise(r=>setTimeout(r,140));
  }
  throw Error(JSON.stringify({player:q?.player,mode:q?.travelMode,crosswind:q?.crosswind,progress:q?.expeditions.completed,errors}));
 };
 const phase=async(id,q)=>{
  route.push({id,player:q.player,travel:q.travelMode});
  if(q.active){
   const img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]);
   if(img.length>12000)await writeFile(out+'/'+id.replaceAll(' ','-')+'.jpg',Buffer.from(img,'base64'));
  }
  console.log(id,Math.round(q.player.y),q.travelMode);

  await writeFile(out+'/progress.json',JSON.stringify({route,errors},null,2)+'\n');
 };
 const key=async(s,fn,ms)=>{await p.keyboard.down(s);try{return await wait(fn,ms);}finally{await p.keyboard.up(s);}};
 await p.goto(url+'?entry=glasscoil-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();await phase('rim',a);
 assert(a.player.y>345);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const rim=await key('ArrowUp',(q,h)=>h.u>-1029&&q.expeditions.completed.includes('glasscoil-rim-footreach'),210000);
 await phase('rim on foot',rim);
 await p.keyboard.press('j');await p.locator('button[data-route="glasscoil-lake-and-rim"]').click();
 const pin=(await get()).atlas.target;assert(pin.id==='glasscoil-lake-shelf-chart');
 await p.keyboard.press('g');await p.keyboard.press('b');
 const f=await wait((q)=>{assert(q.crosswind.mode!=='blocked');return q.crosswind.mode==='arrival'&&q.travelMode==='survey sail';},420000);
 assert(Math.hypot(f.player.x-rim.player.x,f.player.z-rim.player.z)>1700);
 await phase('crater descent by sail',f);
 await key('c',(q)=>q.player.y-groundAtWalk(q.player.x,q.player.z)<3.1,340000);await p.keyboard.press('g');
 const bank=await wait((q,h)=>q.travelMode==='walking'&&Math.abs(q.player.y-groundAtWalk(q.player.x,q.player.z))<1.8&&h.v>153&&Math.abs(h.u+550)<17);
 assert(bank.glassCoilShore.shoreBeacons===16);await phase('grounded shelf',bank);
 const level=glassCoilSeat(-550,85);
 const delta=Math.atan2(level.x-bank.player.x,level.z-bank.player.z)-bank.player.yaw,turn=Math.atan2(Math.sin(delta),Math.cos(delta));
 for(let i=0;i<2;i++){await p.mouse.move(307,173);await p.mouse.down();await p.mouse.move(307-turn/.01,173);await p.mouse.up();}
 const swim=await key('ArrowUp',(q,h)=>h.v<87&&q.travelMode==='swimming',295000);await phase('lake swimming',swim);
 const last=await key('ArrowDown',(q,h)=>h.v>=159&&q.travelMode==='walking'&&q.expeditions.completed.includes('glasscoil-lake-shore-swim'),295000);
 await phase('shore return',last);
 assert(p.url().includes('entry=glasscoil-rim')&&errors.length===0);
 let img='';for(let j=0;j<25&&img.length<13000;j++){
  img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]);
  if(img.length<13000)await new Promise(r=>setTimeout(r,240));
 }
 assert(img.length>13000&&errors.length===0);
 await writeFile(out+'/Glasscoil-Continuous-Rim-to-Shore-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({samePage:true,actualDescentMetres:Math.hypot(f.player.x-rim.player.x,f.player.z-rim.player.z),returnToFooting:true,route,errors},null,2)+'\n');
}finally{await b.close();}
