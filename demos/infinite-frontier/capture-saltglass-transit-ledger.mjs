import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {saltglassLocal} from './saltglass-archipelago-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:946,height:534}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const wait=async(f,t=108000)=>{for(let e=Date.now()+t;Date.now()<e;){
  if(errors.length)throw Error(errors.join('; '));const a=await get();if(f(a))return a;await new Promise(r=>setTimeout(r,71));
 }throw Error('Saltglass native input did not reach expected state');};
 const photo=async name=>{
  for(let i=0;i<24;i++){
   const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.957).split(',')[1]);
   if(j.length>12000){await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));return;}
   await new Promise(r=>setTimeout(r,215));
  }
  throw Error('No presented skiff frame');
 };
 await p.goto(url+'?entry=saltglass-ferry&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await wait(q=>q.saltglassDepthShading>.99,125000);
 await p.keyboard.press('j');await p.locator('button[data-route="saltglass-tidal-crossing"]').click();
 const first=await get();assert(first.expeditions.active==='saltglass-tidal-crossing'&&first.atlas.target?.id==='saltglass-west-departure');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 try{await wait(q=>q.saltglassFerry.canBoard);}finally{await p.keyboard.up('w');}
 await p.keyboard.press('f');const a=await wait(q=>q.travelMode==='skiff'&&q.saltglassFerry.underway);
 assert(a.expeditions.completed.includes('saltglass-boarded-west')&&a.atlas.target?.id==='saltglass-east-berth');
 await p.keyboard.down('Shift');await p.keyboard.down('w');
 let end,checks=0,midpoint=false;
 try{end=await wait(q=>{
  const s=saltglassLocal(q.player.x,q.player.z);checks++;
  assert(Math.abs(s.v+620)<.8&&q.travelMode==='skiff'&&q.liveChunks===121);
  if(s.u>-35&&s.u<35)midpoint=true;
  return s.u>332&&q.saltglassFerry.canMoor;
 },210000);}finally{await p.keyboard.up('w');await p.keyboard.up('Shift');}
 assert(midpoint&&Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z)>714);
 await p.keyboard.press('f');const foot=await wait(q=>q.travelMode==='walking'&&q.saltglassFerry.port===1);
 assert(foot.expeditions.completed.includes('saltglass-crossed-east')&&foot.atlas.target?.id==='saltglass-east-landfall');
 await p.keyboard.down('w');let land;
 try{land=await wait(q=>saltglassLocal(q.player.x,q.player.z).u>=419);}finally{await p.keyboard.up('w');}
 await p.getByLabel('Graphics detail').selectOption('high');await photo('Saltglass-Skiff-East-Spit-Reached');
 assert(land.expeditions.routes.find(r=>r.id==='saltglass-tidal-crossing').complete);
 await p.reload({waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const after=await get();
 assert(after.expeditions.routes.find(r=>r.id==='saltglass-tidal-crossing').complete);
 const remembered=await p.evaluate(()=>localStorage.getItem('wildshard-saltglass-ferry'));
 assert(remembered==='east'&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({skiffMetres:Math.hypot(end.player.x-a.player.x,end.player.z-a.player.z),landfallWalkMetres:Math.hypot(land.player.x-foot.player.x,land.player.z-foot.player.z),nativeChecks:checks,realKeys:['w','Shift','f'],mooredAtEast:true,berthPersisted:true,allThreeExpeditionGoalsPersistAfterReload:true,errors},null,2)+'\n');
}finally{await b.close();}
