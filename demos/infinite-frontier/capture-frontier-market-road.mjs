import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {marketWorld,fieldMarket} from './frontier-market-field.mjs';
import {marketRoad,roadSeat} from './frontier-market-road.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:924,height:520}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=95000)=>{for(let end=Date.now()+t;Date.now()<end;){
  if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;await new Promise(r=>setTimeout(r,75));
 }throw Error('Native road input stalled before the next turn.');};
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.952).split(',')[1]);
  assert(j.length>12000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 const m=fieldMarket(11,7),r=marketRoad(m);
 await p.goto(url+'?entry=frontier-exchange-road&graphics=high',{waitUntil:'domcontentloaded',timeout:126000});
 await wait(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const q=await state();assert(q.marketRoad?.pathMetres>310&&q.marketRoad.waymarks>8&&q.liveChunks===121);
 await shot('Russet-Cairn-Road-Approach');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.getByLabel('Graphics detail').selectOption('fast');
 const walked=[q.player],samples=[];
 for(const [i,a] of [66,54,42,30,18,8,0,-17,-34].entries()){
  const wanted=a>=0?roadSeat(r,a):marketWorld(m,0,-20.5-a);
  const s=(await state()).player,angle=Math.atan2(wanted.x-s.x,wanted.z-s.z);
  const turn=Math.atan2(Math.sin(s.yaw-angle),Math.cos(s.yaw-angle));
  if(Math.abs(turn)>.001){await p.mouse.move(463,247);await p.mouse.down();await p.mouse.move(463+turn/.005,247);await p.mouse.up();}
  const dx=wanted.x-s.x,dz=wanted.z-s.z,L=Math.hypot(dx,dz);
  await p.keyboard.down('w');let n;
  try{n=await wait(async()=>{
   const q=await state(),y=q.player;
   const side=(dx*(y.z-s.z)-dz*(y.x-s.x))/L;
   if(q.travelMode!=='walking'||Math.abs(side)>1.25)throw Error('Left the native road: '+JSON.stringify({i,side,y}));
   if(samples.length<960)samples.push({i,x:y.x,z:y.z});
   if(((y.x-s.x)*dx+(y.z-s.z)*dz)/L>L-.82){await p.keyboard.up('w');return q;}
  },42000);}
  finally{await p.keyboard.up('w');}
  walked.push(n.player);
  if(i===3)await shot('Russet-Cairn-Road-With-Exchange-Ahead');
 }
 const end=await state();assert(end.marketExchange.recorded&&end.marketExchange.relative.v>12);
 const metres=walked.slice(1).reduce((a,v,i)=>a+Math.hypot(v.x-walked[i].x,v.z-walked[i].z),0);
 assert(metres>102&&errors.length===0);
 await p.getByLabel('Graphics detail').selectOption('high');await shot('Russet-Cairn-Road-Walked-Into-Court');
 await writeFile(out+'/receipt.json',JSON.stringify({road:q.marketRoad,metres,nativeTurns:walked.length-1,
  directionReads:samples.length,enteredExchangeOnFoot:true,stillInThirdPerson:false,errors},null,2)+'\n');
}finally{await b.close();}
