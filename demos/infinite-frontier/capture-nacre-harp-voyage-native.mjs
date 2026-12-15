import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {NACRE_HARP_COURSE,NACRE_HARP_STRAIT} from './nacre-coast-skiff-route.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const view={width:918,height:524},helm={width:426,height:256};
 const p=await b.newPage({viewport:view}),errors=[],keyed=new Set();
 const set=async wanted=>{for(const k of [...keyed])if(!wanted.includes(k)){await p.keyboard.up(k);keyed.delete(k);}
  for(const k of wanted)if(!keyed.has(k)){await p.keyboard.down(k);keyed.add(k);}};
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,r:f.region,m:f.travelMode,b:f.nacreCoastSkiff,cells:f.liveChunks,j:f.expeditions.completed,arch:f.nacreOuterHarp};});
 async function screen(){
  await p.setViewportSize(view);
  await p.waitForFunction(w=>Math.abs(document.querySelector('canvas').width-.56*w)<4,view.width,{timeout:85000});
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const j=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
  assert(j.length>15500);await writeFile(out+'/Nacre-Outer-Harp-Approach-by-Skiff-Native.jpg',j);
  await p.setViewportSize(helm);
 }
 await p.goto(url+'?entry=nacre-boat-west&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const first=await get();assert(first.r==='Nacre Sound'&&first.b.canBoard&&!first.b.aboard&&first.cells===121);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.press('f');await p.waitForFunction(()=>window.frontierState().nacreCoastSkiff.aboard,{}, {timeout:110000});
 await p.setViewportSize(helm);
 let leg=1,lastDistance=-100,looked=false,q;
 try{
  for(let t=Date.now()+1500000;Date.now()<t;){
   q=await get();
   assert(q.r==='Nacre Sound'&&q.m==='skiff'&&q.b.aboard&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));
   const d=q.b.passage.distance;
   if(d-lastDistance>105){lastDistance=d;console.log(JSON.stringify({leg,metres:d,under:q.b.passage.harpLeg,speed:q.p.vesselSpeed}));}
   if(q.j.includes(NACRE_HARP_STRAIT))break;
   if(!looked&&q.b.passage.harpLeg===1&&q.arch?.arches===1){
    looked=true;await set([]);await screen();continue;
   }
   const next=NACRE_HARP_COURSE[leg],dx=next.x-q.p.x,dz=next.z-q.p.z,e=Math.hypot(dx,dz),y=Math.atan2(dx,dz);
   const angle=Math.atan2(Math.sin(y-q.p.bearing),Math.cos(y-q.p.bearing)),target=[];
   if(leg<NACRE_HARP_COURSE.length-1&&e<(leg===1?9:leg>=5?12:17)){leg++;continue;}
   if(Math.abs(angle)>.12)target.push(angle>0?'ArrowRight':'ArrowLeft');
   if(Math.abs(angle)<(leg>=5?.48:.69))target.push('ArrowUp');
   if(leg<5&&e>45&&Math.abs(angle)<.32)target.push('ShiftLeft');
   await set(target);await new Promise(r=>setTimeout(r,220));
  }
 }finally{await set([]);}
 assert(looked&&q.b.passage.harpLeg===3&&q.b.passage.distance>1230&&q.j.includes(NACRE_HARP_STRAIT)&&!errors.length,JSON.stringify({q,errors,looked}));
 await writeFile(out+'/receipt.json',JSON.stringify({nativeSkiffMetres:q.b.passage.distance,boardedAtSaltLanding:true,harpLeg:q.b.passage.harpLeg,sailedUnderArch:true,journalRecorded:true,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
