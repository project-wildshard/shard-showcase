import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {landingJetties,nacreJettySeat} from './nacre-landing-jetty-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:916,height:516}}),errors=[],steer=nativeSteering(p,{x:448,y:242});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,region:f.region,mode:f.travelMode,cells:f.liveChunks,landing:f.nacreLanding};});
 const image=()=>p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]);
 await p.goto(url+'?entry=nacre-landing-west&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const first=await get();assert(first.region==='Nacre Sound'&&first.landing.length===149&&!errors.length);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 let q=first,d=0;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{for(let until=Date.now()+450000;Date.now()<until&&d<94;){
  q=await get();d=Math.hypot(q.p.x-first.p.x,q.p.z-first.p.z);
  assert(q.region==='Nacre Sound'&&q.mode==='walking'&&q.cells===121&&!errors.length);
  await new Promise(r=>setTimeout(r,195));
 }}finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(d>=91);
 await steer.look(q.p,nacreJettySeat(landingJetties[0],-28,-47),37);await steer.stop();
 const a=Buffer.from(await image(),'base64');await new Promise(r=>setTimeout(r,1900));
 const c=Buffer.from(await image(),'base64');assert(a.length>17000&&c.length>17000&&!errors.length);
 const h=x=>createHash('sha256').update(x).digest('hex');assert.notEqual(h(a),h(c));
 await writeFile(out+'/Nacre-Surf-Bands-Native.jpg',c);
 await writeFile(out+'/receipt.json',JSON.stringify({walkMetres:d,changingWaveFrame:true,cells:q.cells,errors},null,2)+'\n');
}finally{await b.close();}
