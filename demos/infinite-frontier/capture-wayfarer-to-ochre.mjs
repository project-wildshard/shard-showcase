import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {bearingTo} from './frontier-atlas-model.mjs';
import {groundAtWalk,windowPlan,TILE} from './world.mjs';
import {siltWalkIn,siltTurn} from './ochre-siltworks-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const page=await browser.newPage({viewport:{width:728,height:410}}),errors=[],path=[],frames=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>page.evaluate(()=>{const q=window.frontierState();return {player:q.player,live:q.liveChunks,seen:q.visitedChunks,region:q.region,siltworks:q.siltworks,expeditions:q.expeditions.completed,travel:q.travelMode,target:q.atlas.target,atlasOpen:q.atlas.open,atlasReady:q.atlas.ready,sky:q.horizon.visible};});
 const accept=async(f,t=122000)=>{
  for(let until=Date.now()+t;Date.now()<until;){
   if(errors.length)throw Error(errors.join('\n'));const q=await f();if(q)return q;
   await new Promise(r=>setTimeout(r,140));
  }throw Error('Ordinary-input Ochre survey checkpoint timed out.');
 };
 async function shot(name){
  const s=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]);
  assert(s.length>5500);await writeFile(out+'/'+name+'.jpg',Buffer.from(s,'base64'));
 }
 async function aim(target,pitch){
  const q=await state(), delta=bearingTo(q.player,target);
  let dx=-delta.relative/.005,dy=-(pitch-q.player.pitch)/.004;
  const count=Math.max(1,Math.ceil(Math.max(Math.abs(dx)/239,Math.abs(dy)/122)));
  for(let i=0;i<count;i++){
   await page.mouse.move(352,205);await page.mouse.down();
   await page.mouse.move(352+dx/count,205+dy/count,{steps:4});await page.mouse.up();
  }
  const v=await state();assert(Math.abs(bearingTo(v.player,target).relative)<.012);
 }
 await page.goto(url+'?graphics=fast',{waitUntil:'domcontentloaded',timeout:126000});
 await accept(()=>page.evaluate(()=>document.documentElement.dataset.ready==='true'));
 const start=await state(),distance=bearingTo(start.player,siltWalkIn).walk;
 assert(distance>17700&&distance<22100);
 await shot('Ochre-Long-Survey-Departure');
 await page.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await page.keyboard.press('m');await accept(async()=>{const q=await state();return q.atlasOpen&&q.atlasReady;});
 await page.locator('[data-landmark="ochre-siltworks"]').click();
 assert((await state()).target?.id==='ochre-siltworks');
 await aim(siltWalkIn,-.18);await page.keyboard.press('g');
 assert((await state()).travel==='survey sail');
 for(const k of ['Shift','Space','w'])await page.keyboard.down(k);
 let up=true,fast=true,correct=false;
 let skyhold;
 try{skyhold=await accept(async()=>{
  const q=await state(),g=bearingTo(q.player,siltWalkIn),m=distance-g.walk;
  if(up&&q.player.y>495){await page.keyboard.up('Space');up=false;}
  if(g.walk<520&&fast){await page.keyboard.up('Shift');fast=false;}
  if(g.walk<270&&!correct){
   await page.keyboard.up('w');await aim(siltWalkIn,-.27);await page.keyboard.down('w');correct=true;
  }
  if(g.walk<37){await page.keyboard.up('w');return q;}
  if(m>frames.length*1630+25){
   const file='travel-'+String(frames.length).padStart(3,'0');
   await shot(file);frames.push({file,metres:m,region:q.region,y:q.player.y});
   await writeFile(out+'/milestones.json',JSON.stringify({frames,latest:q.player},null,2)+'\n');
   console.log('Native expedition progress:',Math.round(m)+' m',q.region);
  }
  if(path.length>4&&g.walk>path.at(-1).remainder+95&&m>distance-270)throw Error('Overshot the landing');
  path.push({x:q.player.x,y:q.player.y,z:q.player.z,live:q.live,remainder:g.walk});return null;
 },640000);}finally{for(const k of ['Shift','Space','w'])await page.keyboard.up(k);}
 assert(skyhold.live===121&&skyhold.seen.length>65&&skyhold.sky&&skyhold.travel==='survey sail');
 const nativeGround=groundAtWalk(skyhold.player.x,skyhold.player.z);
 await page.keyboard.down('c');let low;
 try{low=await accept(async()=>{const q=await state();if(q.player.y-nativeGround<2.55){await page.keyboard.up('c');return q;}return null;},112000);}
 finally{await page.keyboard.up('c');}
 await page.keyboard.press('g');await accept(async()=>{const q=await state();return q.travel==='walking'&&Math.abs(q.player.y-nativeGround)<.48?q:null;});
 await shot('Ochre-Long-Survey-Landing');
 async function hike(place,stop){
  if(stop(await state()))return;
  await aim(place,-.02);await page.keyboard.down('w');
  try{await accept(async()=>{const q=await state();if(stop(q)){await page.keyboard.up('w');return q;}return null;},117000);}
  finally{await page.keyboard.up('w');}
 }
 if(bearingTo((await state()).player,siltWalkIn).walk>8)
  await hike(siltWalkIn,q=>bearingTo(q.player,siltWalkIn).walk<6);
 const walkStart=await state();await hike(siltTurn,q=>q.siltworks?.canTurn);
 const reach=await state();assert(reach.siltworks?.canTurn);
 await page.keyboard.press('e');const finish=await accept(async()=>{const q=await state();return q.siltworks?.working&&q.siltworks.wheelAngle>.25?q:null;});
 assert(finish.expeditions.includes('ochre-siltworks-running')&&finish.region==='Ochre Fold');
 await page.getByLabel('Graphics detail').selectOption('high');
 await shot('Ochre-Long-Survey-Working-Intake');
 const walked=Math.hypot(reach.player.x-walkStart.player.x,reach.player.z-walkStart.player.z);
 const footprint=new Set();for(const v of finish.seen){const [x,z]=v.split(':').map(Number);for(const q of windowPlan(x*TILE,z*TILE).tiles)footprint.add(q.key);}
 assert(walked>122&&path.every(q=>q.live===121)&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({start:start.player,skyhold:skyhold.player,low:low.player,finish:finish.player,flightDisplacement:distance-bearingTo(skyhold.player,siltWalkIn).walk,walkedMetres:walked,uniqueStreamedCells:footprint.size,squareKmStreamed:footprint.size*TILE*TILE/1e6,frames,errors,noTeleport:true,realInputs:['m','click Ochre Siltworks','pointer drag','g','Shift+Space+w','c','g','w','e']},null,2)+'\n');
}finally{await browser.close();}
