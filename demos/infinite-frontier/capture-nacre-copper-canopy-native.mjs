import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {landingJetties,nacreJettySeat} from './nacre-landing-jetty-field.mjs';
import {nacreLocal} from './nacre-sound-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:920,height:520}}),errors=[],steer=nativeSteering(p,{x:440,y:250});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,region:f.region,mode:f.travelMode,landing:f.nacreLanding,cells:f.liveChunks};});
 const a=landingJetties[0];
 await p.goto(url+'?entry=nacre-landing-west&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const first=await get();assert(first.region==='Nacre Sound'&&first.landing.id===a.id&&first.landing.length===149&&first.landing.copperBays===28&&first.landing.roofClearSpan>7&&!errors.length);
 const h=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...h);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 let q=first;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let deadline=Date.now()+450000;Date.now()<deadline;){
   q=await get();
   assert(q.region==='Nacre Sound'&&q.mode==='walking'&&q.cells===121&&!errors.length);
   const u=nacreLocal(q.p.x,q.p.z),d=u.v-a.shore;if(d<a.end+6)break;
   assert(Math.abs(u.s-a.s)<2.7);
   await new Promise(r=>setTimeout(r,185));
  }
 }finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 const distance=Math.hypot(q.p.x-first.p.x,q.p.z-first.p.z),bed=groundAtWalk(q.p.x,q.p.z);
 assert(distance>143&&q.p.y>WATER+1.4&&bed<WATER-4,JSON.stringify({q,distance,bed}));
 const photo=async name=>{
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const j=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(j.length>13000);
  await writeFile(out+'/'+name,j);
 };
 await steer.look(q.p,nacreJettySeat(a,a.end+14,0),-34);await steer.stop();
 await photo('Nacre-Under-the-Copper-Shell-Native.jpg');
 const lookFrom=(await get()).p;
 await steer.look(lookFrom,nacreJettySeat(a,a.end-45,-35),79);await steer.stop();
 await photo('Nacre-Coastal-Swell-from-Salt-Landing-Native.jpg');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:distance,deckHeight:q.p.y,oceanFloorBelow:bed,boards:q.landing.boards,copperBays:q.landing.copperBays,roofClearSpan:q.landing.roofClearSpan,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
