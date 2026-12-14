import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {landmarks,bearingTo} from './frontier-atlas-model.mjs';
import {windowPlan,TILE} from './world.mjs';

// This deliberately goes through a rendered player session from the
// original spawn, rather than teleporting to the target region.
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:750,height:422},deviceScaleFactor:1}),errs=[],stills=[],periodic=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 const load=async(goal,ms=125000)=>{for(const t=Date.now()+ms;Date.now()<t;){
  if(errs.length)throw Error(errs.join('\n'));const r=await goal();if(r)return r;
  await new Promise(r=>setTimeout(r,180));
 }throw Error('Timed out in native player session.');};
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await load(()=>p.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const state=()=>p.evaluate(()=>window.frontierState());
 const start=await state();
 const goal=landmarks.find(a=>a.id==='blackglass'),coord=bearingTo(start.player,goal);
 assert(coord.walk>13000&&coord.walk<13700);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('m');await load(async()=>{const q=await state();return q.atlas.open&&q.atlas.ready;});
 await p.locator('[data-landmark="blackglass"]').click();
 await load(async()=>!(await state()).atlas.open);
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const before=await state();
 assert.equal(before.atlas.target.id,'blackglass');
 assert.equal(before.player.x,start.player.x);
 assert.equal(before.player.z,start.player.z);
 // Pointer drag follows the ordinary camera input path.
 const dx=coord.relative/-.005,dy=.035/.004;
 await p.mouse.move(349,235);await p.mouse.down();await p.mouse.move(349+dx,235+dy,{steps:4});await p.mouse.up();
 const aimed=await state();assert(Math.abs(bearingTo(aimed.player,goal).relative)<.007);
 await p.keyboard.press('g');await load(async()=>(await state()).travelMode==='survey sail');
 for(const k of ['Shift','Space','w'])await p.keyboard.down(k);
 let end=aimed,climb=true,descend=false,far=coord.walk;
 try{
  await load(async()=>{
   end=await state();far=bearingTo(end.player,goal).walk;
   const advanced=coord.walk-far;
   if(climb&&(end.player.y>=430||advanced>1100)){climb=false;await p.keyboard.up('Space');}
   if(!descend&&far<1120){descend=true;await p.keyboard.down('c');}
   if(descend&&end.player.y<161){await p.keyboard.up('c');}
   if(advanced>stills.length*720+12){
    const f=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]);
    await writeFile(out+'/travel-'+String(stills.length).padStart(3,'0')+'.jpg',Buffer.from(f,'base64'));
    stills.push({advanced,far,player:end.player,region:end.region,liveChunks:end.liveChunks});
    console.log('Native progress',Math.round(advanced)+' m',end.region,end.liveChunks+' chunks');
   }
   periodic.push({x:end.player.x,z:end.player.z,y:end.player.y,live:end.liveChunks,branch:end.region});
   return far<150;
  },840000);
 }finally{for(const k of ['w','Shift','Space','c'])await p.keyboard.up(k);}
 const arrival=await state();
 assert(far<150&&arrival.region==='Blackglass Coast'&&arrival.liveChunks===121&&arrival.visitedChunks.length>61);
 assert(periodic.every(q=>q.live===121));
 const streamed=new Set();
 for(const c of arrival.visitedChunks){
  const [x,z]=c.split(':').map(Number);
  for(const t of windowPlan(x*TILE,z*TILE).tiles)streamed.add(t.key);
 }
 const raw=(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]));
 await writeFile(out+'/Wildshard-Blackglass-Arrival.jpg',Buffer.from(raw,'base64'));
 assert.deepEqual(errs,[]);
 await writeFile(out+'/receipt.json',JSON.stringify({
  start,aimed,arrival,span:coord.walk,arrivalDistance:far,advanced:coord.walk-far,sampleCount:periodic.length,
  residentCells:121,distinctStreamedCells:streamed.size,generatedCoverageSquareKm:streamed.size*TILE*TILE/1e6,
  stills,periodic,realInputs:['m','select Blackglass Signal','pointer drag','g','Shift','Space','w','c'],
  noTeleport:true,errs
 },null,2)+'\n');
}finally{await b.close();}
