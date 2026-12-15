import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nativeSteering} from './frontier-native-pointer.mjs';
import {gaugeSeat,EMBER_GAUGE_RECORDED} from './emberbraid-gauge-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:950,height:550}}),steer=nativeSteering(p,{x:468,y:250,low:82,high:850}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const s=window.frontierState();return {p:s.player,r:s.region,m:s.travelMode,n:s.liveChunks,g:s.emberGauge,j:s.expeditions.completed};});
 const snap=async title=>{
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const b=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(b.length>16000);await writeFile(out+'/'+title+'.jpg',b);
 };
 await p.goto(url+'?entry=emberbraid-sluice&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const x=await p.locator('#walk').evaluate(e=>{const b=e.getBoundingClientRect();return[b.x+b.width*.5,b.y+b.height*.5];});
 await p.mouse.click(...x);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const first=await get();assert(first.r==='Emberbraid Fan'&&first.m==='walking'&&!first.g.canRead&&first.g.dialTicks===52&&first.g.brushedFace&&first.g.needleAngle>.60&&!errors.length);
 let q=first,walk=0,leg=0;
 const course=[gaugeSeat(1.1,4.3),gaugeSeat(.06,1.43)];
 await p.keyboard.down('ArrowUp');
 try{
  for(let t=Date.now()+310000;Date.now()<t;){
   const a=await get();
   assert(a.r===first.r&&a.m==='walking'&&a.n===121&&!errors.length);
   walk+=Math.hypot(a.p.x-q.p.x,a.p.z-q.p.z);q=a;
   if(q.g.canRead&&leg>0)break;
   if(leg===0&&Math.hypot(q.p.x-course[0].x,q.p.z-course[0].z)<1.45)leg++;
   await steer.look(q.p,course[leg]);await new Promise(r=>setTimeout(r,176));
  }
 }finally{await p.keyboard.up('ArrowUp');await steer.stop();}
 assert(q.g.canRead&&walk>22&&!q.j.includes(EMBER_GAUGE_RECORDED),JSON.stringify({q,walk}));
 await p.keyboard.press('e');
 await p.waitForFunction(id=>window.frontierState().expeditions.completed.includes(id),EMBER_GAUGE_RECORDED,{timeout:125000});
 await p.waitForFunction(()=>window.frontierState().emberGauge.needleAngle< -1.009,{}, {timeout:125000});
 await steer.look(q.p,gaugeSeat(0,-.87),Math.round((q.p.pitch+.04)/.004));await steer.stop();
 await p.evaluate(()=>{const x=document.querySelector('#graphics-quality');x.value='high';x.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>window.frontierState().graphics.mode==='high',{}, {timeout:110000});
 await snap('Emberbraid-Brushed-Waterline-Native');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeFootMetres:walk,cells:q.n,physicalGauge:(await get()).g,dialRecorded:true,visibleNeedleMovement:true,errors},null,2)+'\n');
}finally{await b.close();}
