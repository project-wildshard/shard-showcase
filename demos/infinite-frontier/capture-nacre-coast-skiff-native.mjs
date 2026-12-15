import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {NACRE_COAST_COURSE,nacreHelmWaypointReach} from './nacre-coast-skiff-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:810,height:486}, helmView={width:440,height:264};
 const p=await b.newPage({viewport:view}),errors=[];
 const viewport=async dims=>{
  await p.setViewportSize(dims);
  await p.waitForFunction(w=>Math.abs(document.querySelector('canvas').width-.56*w)<=2,dims.width,{timeout:85000});
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 };
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,r:f.region,m:f.travelMode,boat:f.nacreCoastSkiff,cells:f.liveChunks,j:{completed:f.expeditions.completed}};});
 const capture=async name=>{const j=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.972).split(',')[1]),'base64');assert(j.length>15500);await writeFile(out+'/'+name,j);};
 await p.goto(url+'?entry=nacre-boat-west&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const initial=await get();assert(initial.r==='Nacre Sound'&&initial.boat.canBoard&&!initial.boat.aboard&&initial.cells===121);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.press('m');
 await p.waitForFunction(()=>window.frontierState().atlas.open,{}, {timeout:90000});
 for(const span of [16000,4800]){
  const pt=await p.locator('#atlas-in').evaluate(e=>{const a=e.getBoundingClientRect();return !e.disabled&&a.width>0?[a.x+a.width*.5,a.y+a.height*.5]:null;});
  assert(pt);await p.mouse.click(...pt);
  await p.waitForFunction(s=>window.frontierState().atlas.span===s,span,{timeout:100000});
 }
 await p.waitForFunction(()=>{const a=window.frontierState().atlas;return a.ready&&a.span===4800&&a.gradedRoutes.includes('atlas-nacre-skiff');},{},{timeout:230000});
 await p.locator('#frontier-atlas').screenshot({path:out+'/Nacre-Inner-Narrows-Chart-Native.jpg',type:'jpeg',quality:94,timeout:95000});
 await p.keyboard.press('m');await p.waitForFunction(()=>!window.frontierState().atlas.open,{}, {timeout:85000});
 await p.keyboard.press('f');await p.waitForFunction(()=>window.frontierState().nacreCoastSkiff.aboard,{}, {timeout:110000});
 await capture('Nacre-Skiff-Boarded-at-Salt-Landing.jpg');
 // A smaller framebuffer during long steering segments reduces software
 // browser render cost. Neither simulation time nor player state is patched.
 await viewport(helmView);
 const keys=new Set();
 const set=async target=>{for(const key of [...keys])if(!target.includes(key)){await p.keyboard.up(key);keys.delete(key);}for(const key of target)if(!keys.has(key)){await p.keyboard.down(key);keys.add(key);}};
 let q,leg=1,looked=false,lastReport=0,reportClock=0;
 try{
  for(let t=Date.now()+1500000;Date.now()<t;){
   q=await get();
   assert(q.r==='Nacre Sound'&&q.m==='skiff'&&q.boat.aboard&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));
   if(leg===NACRE_COAST_COURSE.length-1&&q.boat.canMoor===1)break;
   if(q.boat.passage.distance>lastReport+(leg>=4?22:65)||Date.now()-reportClock>90000){
    reportClock=Date.now();lastReport=q.boat.passage.distance;
    console.log(JSON.stringify({leg,metres:lastReport,speed:q.p.vesselSpeed,through:q.boat.passage.through,moor:q.boat.canMoor,x:q.p.x,z:q.p.z}));
   }

   const next=NACRE_COAST_COURSE[leg],dx=next.x-q.p.x,dz=next.z-q.p.z,e=Math.hypot(dx,dz),y=Math.atan2(dx,dz);
   const angle=Math.atan2(Math.sin(y-q.p.bearing),Math.cos(y-q.p.bearing)),turn=Math.abs(angle)>.11,final=leg===NACRE_COAST_COURSE.length-1;
   if(!final&&e<nacreHelmWaypointReach(leg)){leg++;continue;}
   if(q.boat.passage?.through&&!looked){
    looked=true;await set([]);await viewport(view);
    await capture('Nacre-Skiff-in-Inner-Narrows-Native.jpg');await viewport(helmView);
   }
   const target=[];
   if(turn)target.push(angle>0?'ArrowRight':'ArrowLeft');
   if(Math.abs(angle)<(e<16?.47:.68)&&(!final||e>4.3||q.p.vesselSpeed<.1))target.push('ArrowUp');
   if(e>44&&Math.abs(angle)<.35)target.push('ShiftLeft');
   await set(target);await new Promise(r=>setTimeout(r,260));
  }
 }finally{await set([]);}
 assert(q.boat.canMoor===1&&q.boat.passage.through&&q.boat.passage.distance>1130,JSON.stringify(q));
 const total=q.boat.passage.distance;
 await p.keyboard.press('f');
 await p.waitForFunction(()=>{const f=window.frontierState();return f.travelMode==='walking'&&f.nacreCoastSkiff.port===1&&f.expeditions.completed.includes('nacre-narrows-crossed-by-skiff');},{},{timeout:110000});
 await viewport(view);
 await capture('Nacre-Skiff-Moored-at-Glass-Beach-Native.jpg');
 assert(!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeSkiffMetres:total,earnerMadeLandfall:true,cells:q.cells,throughInnerNarrows:true,helmViewport:helmView,captureViewport:view,errors},null,2)+'\n');
}finally{await b.close();}
