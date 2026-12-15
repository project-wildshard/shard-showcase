import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {glassCoilLocal,glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1130,height:636}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 await p.goto(url+'?entry=glasscoil-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const a=await get();assert(a.player.y>330&&a.region==='Glasscoil Caldera');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('ArrowUp');
 let z,checked=0;
 try{
  for(let until=Date.now()+220000;Date.now()<until;){
   const q=await get(),s=q.player,local=glassCoilLocal(s.x,s.z);
   assert(q.travelMode==='walking'&&q.liveChunks===121&&q.region==='Glasscoil Caldera'&&Math.abs(s.y-groundAtWalk(s.x,s.z))<1.8&&errors.length===0);
   checked++;if(local.u>-984){z=s;break;}
   await new Promise(r=>setTimeout(r,155));
  }
 }finally{await p.keyboard.up('ArrowUp');}
 assert(z,JSON.stringify(await get()).slice(0,1400));
 const target=glassCoilSeat(-405,-210),angle=Math.atan2(target.x-z.x,target.z-z.z)-z.yaw;
 const turn=Math.atan2(Math.sin(angle),Math.cos(angle));
 for(let i=0;i<2;i++){await p.mouse.move(550,310);await p.mouse.down();await p.mouse.move(550-turn/.010,323);await p.mouse.up();}
 await p.getByLabel('Graphics detail').selectOption('high');let img='';
 for(let i=0;i<25&&img.length<28000;i++){
  img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.961).split(',')[1]);
  if(img.length<28000)await new Promise(r=>setTimeout(r,240));
 }
 assert(img.length>28000&&errors.length===0);
 await writeFile(out+'/Glasscoil-Caldera-Rim-Native.jpg',Buffer.from(img,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:Math.hypot(z.x-a.player.x,z.z-a.player.z),elevation:z.y,checked,errors},null,2)+'\n');
}finally{await b.close();}
