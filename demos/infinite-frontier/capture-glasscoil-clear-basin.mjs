import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const aim=async(point,pitch)=>{
  const {player:s}=await get();
  const theta=Math.atan2(point.x-s.x,point.z-s.z)-s.yaw,turn=Math.atan2(Math.sin(theta),Math.cos(theta));
  for(let i=0;i<2;i++){await p.mouse.move(610,350);await p.mouse.down();await p.mouse.move(610-turn/.010,350-(pitch-s.pitch)/.008);await p.mouse.up();}
 };
 const photo=async name=>{
  for(let i=0;i<25;i++){
   const img=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]);
   if(img.length>32000){await writeFile(out+'/'+name+'.jpg',Buffer.from(img,'base64'));return;}
   await new Promise(r=>setTimeout(r,240));
  }throw Error('No physically present aerial frame');
 };
 const wait=async(f,t=240000)=>{
  for(let end=Date.now()+t;Date.now()<end;){
   const s=await get();assert(errors.length===0&&s.liveChunks>0&&s.liveChunks<=121,JSON.stringify({errors,liveChunks:s.liveChunks,mode:s.travelMode,player:s.player}));
   if(f(s))return s;
   await new Promise(r=>setTimeout(r,145));
  }throw Error(JSON.stringify(await get()).slice(0,1000));};
 await p.goto(url+'?entry=glasscoil-rim&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 const a=await get();assert(a.glassCoilOrganCliffs.columns>400&&a.weather==="glassrise");
 await p.keyboard.press('g');await p.keyboard.down('Space');
 let z;try{z=await wait(q=>q.travelMode==='survey sail'&&q.player.y>970&&q.horizon.calderaDetail);}finally{await p.keyboard.up('Space');}
 await aim(glassCoilSeat(230,-694),-.48);
 await p.getByLabel('Graphics detail').selectOption('high');
 await photo('Glasscoil-Clear-Caldera-Aerial');
 await aim(glassCoilSeat(-600,-160),-.62);
 await photo('Glasscoil-Clear-First-Basin');
 await writeFile(out+'/receipt.json',JSON.stringify({nativeColumns:a.glassCoilOrganCliffs.columns,calderaBackdrop:z.horizon.calderaDetail,nativeSky:z.weather,nativeAscent:z.player.y-a.player.y,altitude:z.player.y,nativeMode:z.travelMode,landfall:a.player,airView:z.player,errors},null,2)+'\n');
}finally{await b.close();}
