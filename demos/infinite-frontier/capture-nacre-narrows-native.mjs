import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {nacreBarLocal,nacreBarSeat,NACRE_BAR} from './nacre-sound-field.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await browser.newPage({viewport:{width:570,height:322}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const current=async()=>{
  const q=await p.evaluate(()=>{const z=window.frontierState();return {p:z.player,mode:z.travelMode,region:z.region,cells:z.liveChunks,id:window.nacreNarrowsAudit,arrived:z.expeditions.completed.includes('nacre-shell-islet-landing')};});
  assert(q.cells===121&&q.region==='Nacre Sound'&&!errors.length,JSON.stringify({q,errors}));return {...q,bar:nacreBarLocal(q.p.x,q.p.z)};
 };
 const photo=async name=>{
  const d=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.974).split(',')[1]),'base64');
  if(d.length>13000)await writeFile(out+'/'+name,d);
 };
 const steer=async(q,w,tilt=0)=>{
  const dir=Math.atan2(w.x-q.p.x,w.z-q.p.z),a=Math.atan2(Math.sin(dir-q.p.yaw),Math.cos(dir-q.p.yaw));
  let dx=Math.round(-a/.005);
  if(Math.abs(dx)<4&&!tilt)return;
  do{
   const step=Math.max(-250,Math.min(250,dx));dx-=step;
   await p.mouse.move(275,151);await p.mouse.down();await p.mouse.move(275+step,151+tilt);await p.mouse.up();tilt=0;
  }while(Math.abs(dx)>3);
 };
 await p.goto(url+'?entry=nacre-pearl-narrows&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const id=await p.evaluate(()=>window.nacreNarrowsAudit=crypto.randomUUID()),S=await current();
 assert(S.mode==='walking'&&S.bar.t>.003&&S.bar.t<.025&&!S.arrived);
 const hit=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5]});
 await p.mouse.click(...hit);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:95000});
 await photo('Nacre-Pearl-Narrows-Native.jpg');
 const dt=19/Math.abs(NACRE_BAR.mainland-NACRE_BAR.islet);
 let q=S,last=S.p,walk=0,swum=0,maxT=S.bar.t,next=.2,maxOffset=0,wetShot=false,previousMode=S.mode,stages=[S.mode],progressAt=Date.now();
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{
  for(let end=Date.now()+1250000;Date.now()<end;){
   q=await current();assert(q.id===id&&Math.abs(q.bar.offset)<17.7,JSON.stringify(q));
   const d=Math.hypot(q.p.x-last.x,q.p.z-last.z);assert(d<50);
   if(q.mode==='walking')walk+=d;else if(q.mode==='swimming')swum+=d;else throw Error(q.mode);
   last=q.p;maxOffset=Math.max(maxOffset,Math.abs(q.bar.offset));
   if(q.mode!==previousMode){stages.push(q.mode);previousMode=q.mode;}
   if(q.bar.t>maxT+.00015){maxT=q.bar.t;progressAt=Date.now();}
   assert(Date.now()-progressAt<46000,JSON.stringify({q,walk,swum,maxT}));
   if(maxT>next){console.log(JSON.stringify({walk,swum,progress:maxT,y:q.p.y,mode:q.mode}));next+=.2;}
   if(!wetShot&&q.mode==='swimming'&&q.bar.t>.55){await photo('Nacre-Narrows-Active-Swim-Native.jpg');wetShot=true;}
   if(q.arrived&&q.bar.t>.932&&q.mode==='walking')break;
   if(Date.now()-progressAt>5500){
    await p.keyboard.up('ArrowUp');await p.keyboard.down('ArrowUp');await p.keyboard.down('ShiftLeft');
   }
   await steer(q,nacreBarSeat(Math.min(.976,maxT+dt)));await new Promise(r=>setTimeout(r,157));
  }
 }finally{await p.keyboard.up('ShiftLeft');await p.keyboard.up('ArrowUp');}
 assert(q.arrived&&q.bar.t>.932&&q.p.y>22&&swum>100&&walk>755&&stages.includes('swimming')&&stages.at(-1)==='walking',
  JSON.stringify({q,walk,swum,stages}));
 await steer(q,nacreBarSeat(.12),13);await new Promise(r=>setTimeout(r,600));
 await photo('Nacre-Shell-Islet-Landfall-Native.jpg');
 await writeFile(out+'/receipt.json',JSON.stringify({actualWalkMetres:walk,actualSwimMetres:swum,routeMarkers:stages,maxOffset,landedAtElevation:q.p.y,journalSaved:q.arrived,sameSession:true,errors},null,2)+'\n');
}finally{await browser.close();}
