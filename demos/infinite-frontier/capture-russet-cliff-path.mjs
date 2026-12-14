import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {solveRussetCliff} from './russet-cliff-path.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const r=solveRussetCliff(),p=await b.newPage({viewport:{width:916,height:516}}),errors=[],legs=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=110000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(x=>setTimeout(x,43));
 }throw Error('Did not reach the next native climb point.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>13500);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 await p.goto(url+'?entry=russet-bluff-path&graphics=fast',{waitUntil:'domcontentloaded',timeout:124000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const base=await state();assert(base.russetCliffTrail.length>550&&!base.russetCliffTrail.recorded&&base.weather==='russet');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 for(let k=1;k<r.points.length;k++){
  const q=r.points[k],s=(await state()).player,a=Math.atan2(q.x-s.x,q.z-s.z),turn=Math.atan2(Math.sin(s.yaw-a),Math.cos(s.yaw-a));
  if(Math.abs(turn)>.002){await p.mouse.move(458,250);await p.mouse.down();await p.mouse.move(458+turn/.005,250);await p.mouse.up();}
  const dx=q.x-s.x,dz=q.z-s.z,d=Math.hypot(dx,dz);
  await p.keyboard.down('Shift');await p.keyboard.down('w');
  try{await wait(async()=>{
   const x=await state(),v=x.player;
   assert(x.travelMode==='walking'&&x.liveChunks===121);
   const advance=((v.x-s.x)*dx+(v.z-s.z)*dz)/d,lateral=Math.abs(((v.x-s.x)*dz-(v.z-s.z)*dx)/d);
   assert(lateral<1.7);
   if(advance>d-.74){await p.keyboard.up('w');legs.push(v);return x;}
  },55000);}finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
  if(k===8)await shot('Russet-Bluff-Climb-Mid-Slope');
 }
 const end=await state(),distance=legs.reduce((sum,q,i)=>{const a=legs[i-1]??base.player;return sum+Math.hypot(a.x-q.x,a.z-q.z);},0);
 assert(end.russetCliffTrail.recorded&&distance>550&&end.player.y-base.player.y>65);
 const m=end.marketExchange.site,desired=Math.atan2(m.x-end.player.x,m.z-end.player.z),turn=Math.atan2(Math.sin(end.player.yaw-desired),Math.cos(end.player.yaw-desired));
 await p.mouse.move(458,250);await p.mouse.down();await p.mouse.move(458+turn/.005,275);await p.mouse.up();
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Russet-Bluff-Lookout-On-Foot');
 await p.keyboard.press('m');
 await wait(()=>p.locator('button[data-landmark="market:11:7:bluff"]').count());
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({actualTurns:legs.length,walkingDistance:distance,
  verticalGain:end.player.y-base.player.y,recordedAtlasPin:true,arrivedOnGround:true,actualKeys:['Shift+w','m','mouse drag'],errors},null,2)+'\n');
}finally{await b.close();}
