import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {veilClimbLength,veilClimbSeat,veilClimbClosest} from './veilbreak-climb-field.mjs';
import {VEIL_STONE_WINDOW} from './veilbreak-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:676,height:386}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=async()=>{
  const q=await p.evaluate(()=>{const f=window.frontierState();return {p:f.player,mode:f.travelMode,region:f.region,active:f.active,cells:f.liveChunks,id:window.veilClimbAudit,route:f.veilClimb};});
  assert(q.mode==='walking'&&q.region==='Veilbreak Escarpment'&&q.cells===121&&!errors.length,JSON.stringify({q,errors}));
  return {...q,path:veilClimbClosest(q.p.x,q.p.z)};
 };
 const rotate=async(q,bearing,tilt=0)=>{
  let diff=Math.round(-Math.atan2(Math.sin(bearing-q.p.yaw),Math.cos(bearing-q.p.yaw))/.005);
  if(Math.abs(diff)<4&&!tilt)return;
  do {
   const delta=Math.max(-255,Math.min(255,diff));diff-=delta;
   await p.mouse.move(374,210);await p.mouse.down();await p.mouse.move(374+delta,210+tilt);await p.mouse.up();tilt=0;
  }while(Math.abs(diff)>2);
 };
 const record=()=>p.evaluate(()=>{
  const parts=[],rec=new MediaRecorder(document.querySelector('canvas').captureStream(12),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:1600000});
  rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
  window.endVeilClimbClip=()=>new Promise(resolve=>{rec.onstop=()=>{const f=new FileReader();f.onloadend=()=>resolve(String(f.result).split(',')[1]);f.readAsDataURL(new Blob(parts,{type:rec.mimeType}));};rec.stop();});
  rec.start(450);
 });
 await p.goto(url+'?entry=veilbreak-upper-bench&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const id=await p.evaluate(()=>window.veilClimbAudit=crypto.randomUUID()),first=await get();
 assert(first.route?.veilClimbCairns>25&&first.path?.d>1676&&first.path.d<1688,JSON.stringify(first));
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 let q=first,old=first.p,walk=0,high=first.p.y,cross=0,maxAt=first.path.d,noProgress=Date.now(),next=1710,recording=false,anchored=0;const cells=new Set();
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let stop=Date.now()+1100000;Date.now()<stop;){
   q=await get();assert(q.id===id&&q.path?.offset<11,JSON.stringify(q));
   const d=Math.hypot(q.p.x-old.x,q.p.z-old.z);assert(d<47);old=q.p;walk+=d;
   high=Math.max(high,q.p.y);cross=Math.max(cross,q.path.offset);
   cells.add(Math.floor(q.p.x/256)+':'+Math.floor(q.p.z/256));
   if(q.path.d>maxAt+.24){maxAt=q.path.d;noProgress=Date.now();}
   if(Date.now()-noProgress>4800&&Date.now()-anchored>4700){
    anchored=Date.now();await p.keyboard.up('ArrowUp');await p.keyboard.down('ArrowUp');await p.keyboard.down('ShiftLeft');
   }
   assert(Date.now()-noProgress<51000,JSON.stringify({q,walk,maxAt}));
   if(maxAt>next){next+=45;console.log(JSON.stringify({walk,trail:maxAt,y:q.p.y,cross}));}
   if(!recording&&maxAt>veilClimbLength-81){await record();recording=true;}
   if(maxAt>veilClimbLength-10)break;
   const w=veilClimbSeat(maxAt+19);
   await rotate(q,Math.atan2(w.x-q.p.x,w.z-q.p.z));
   await new Promise(r=>setTimeout(r,148));
  }
 }finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 assert(recording&&walk>215&&high-first.p.y>80&&cells.size>=2,JSON.stringify({q,walk,high,L:veilClimbLength,cells:cells.size}));
 await rotate(await get(),Math.atan2(VEIL_STONE_WINDOW.x-q.p.x,VEIL_STONE_WINDOW.z-q.p.z),14);
 await new Promise(r=>setTimeout(r,800));
 const [film,photo]=await p.evaluate(async()=>[await window.endVeilClimbClip(),document.querySelector('canvas').toDataURL('image/jpeg',.965).split(',')[1]]);
 await writeFile(out+'/Veilbreak-Upper-Bench-Climb-Native.webm',Buffer.from(film,'base64'));
 await writeFile(out+'/Veilbreak-Upper-Bench-Arrival-Native.jpg',Buffer.from(photo,'base64'));
 await writeFile(out+'/receipt.json',JSON.stringify({actualWalkMetres:walk,altitudeGainMetres:high-first.p.y,maximumCrossTrack:cross,differentTileCentres:cells.size,native:true,sameSession:true,errors},null,2)+'\n');
}finally{await b.close();}
