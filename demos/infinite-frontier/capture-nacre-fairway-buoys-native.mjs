import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {NACRE_FAIRWAY_MARKS} from './nacre-fairway-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:860,height:505}}),errors=[];
 const steer=nativeSteering(p,{x:418,y:255});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 // A previous player left the boat at the east port. Seed only the stored
 // home-port choice before game startup; the entire review stays on keyboard.
 await p.addInitScript(()=>{localStorage.setItem('wildshard-nacre-skiff-port','east');});
 await p.goto(url+'?entry=nacre-boat-east&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:270000});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,r:f.region,m:f.travelMode,boat:f.nacreCoastSkiff,buoys:f.nacreFairwayBuoys,cells:f.liveChunks};});
 const initial=await get();assert(initial.r==='Nacre Sound'&&initial.boat.port===1&&initial.boat.canBoard&&initial.buoys.markers===3);
 const point=await p.locator('#walk').evaluate(e=>{const r=e.getBoundingClientRect();return[r.x+r.width*.5,r.y+r.height*.5];});
 await p.mouse.click(...point);await p.waitForFunction(()=>window.frontierState().active,{},{timeout:85000});
 await p.keyboard.press('f');await p.waitForFunction(()=>window.frontierState().nacreCoastSkiff.aboard,{},{timeout:110000});
 const reel=process.env.WILDSHARD_FRAME_REEL==='1';
 const frames=reel?out+'/native-frames':null;
 if(frames)await mkdir(frames,{recursive:true});
 let count=0;
 await p.setViewportSize({width:464,height:272});
 await p.waitForFunction(()=>document.querySelector('canvas').width<270,{},{timeout:85000});
 await p.keyboard.down('ArrowUp');
 let travel;
 try{
  travel=await p.evaluate(({record,wanted,limit})=>new Promise(resolve=>{
   const ring=[],deadline=Date.now()+limit,canvas=document.querySelector('canvas');let last=-2;
   function sample(){
    const f=window.frontierState(),boat=f.nacreCoastSkiff,metres=boat.passage?.distance??0;
    if(record&&metres-last>1.7&&ring.length<50){
     last=metres;ring.push(canvas.toDataURL('image/jpeg',.9).split(',')[1]);
    }
    if(metres>wanted||Date.now()>deadline||!boat.aboard){
     resolve({metres,ring,mode:f.travelMode});return;
    }
    requestAnimationFrame(sample);
   }
   requestAnimationFrame(sample);
  }),{record:reel,wanted:reel?43:26,limit:230000});
 }finally{await p.keyboard.up('ArrowUp');}
 for(const jpg of travel.ring){
  const data=Buffer.from(jpg,'base64');
  if(data.length>6500)await writeFile(frames+'/native-'+String(++count).padStart(3,'0')+'.jpg',data);
 }
 const q=await get();
 assert(travel.metres>23&&q.m==='skiff'&&q.cells===121&&q.buoys.clock>initial.buoys.clock,JSON.stringify({q,metres:travel.metres,mode:travel.mode,frames:count,errors}));
 await p.setViewportSize({width:860,height:505});
 await p.waitForFunction(()=>document.querySelector('canvas').width>470,{},{timeout:85000});
 await steer.look(q.p,NACRE_FAIRWAY_MARKS[2],-12);await steer.stop();
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const shot=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(shot.length>15500&&!errors.length);
 await writeFile(out+'/Glass-Beach-Fairway-Marker-Native.jpg',shot);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeSkiffMetres:q.boat.passage.distance,nativeReelFrames:count,markers:q.buoys.markers,visible:q.buoys.shown,designs:q.buoys.designs,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
