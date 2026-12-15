import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {morrowSpanSeat} from './morrowpine-ropebridge-field.mjs';
import {nativeSteering} from './frontier-native-pointer.mjs';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:960,height:540}}),errors=[],steer=nativeSteering(p,{x:470,y:248,low:76,high:887});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>{const f=window.frontierState();return {p:f.player,region:f.region,mode:f.travelMode,bridge:f.morrowBridge,cells:f.liveChunks,mirror:f.waterMirror};});
 await p.goto(url+'?entry=morrowpine-rainsong-bridge&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const initial=await get();assert(initial.region==='Morrowpine Basin'&&!initial.mirror.active&&initial.cells===121);
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 let q=initial;
 await p.keyboard.down('ShiftLeft');await p.keyboard.down('ArrowUp');
 try{for(let max=Date.now()+320000;Date.now()<max;){
  q=await get();assert(q.mode==='walking'&&q.region==='Morrowpine Basin'&&q.cells===121&&!q.mirror.active&&!errors.length);
  if(q.bridge.s>78)break;await new Promise(r=>setTimeout(r,210));
 }}finally{await p.keyboard.up('ArrowUp');await p.keyboard.up('ShiftLeft');}
 assert(q.bridge.s>76);
 await steer.look(q.p,morrowSpanSeat(q.bridge.s+34,-110),29);await steer.stop();
 await p.evaluate(()=>{const s=document.querySelector('#graphics-quality');s.value='high';s.dispatchEvent(new Event('change',{bubbles:true}));});
 await p.waitForFunction(()=>{const q=window.frontierState();return q.graphics.mode==='high'&&q.waterMirror.active&&q.waterMirror.passes>=2;},{},{timeout:200000});
 const final=await get();
 assert(final.mirror.active&&final.mirror.passes>=2&&!errors.length);
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const pixels=Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]),'base64');
 assert(pixels.length>20000);await writeFile(out+'/Longwater-Rainsong-True-Reflection-Native.jpg',pixels);
 await writeFile(out+'/receipt.json',JSON.stringify({nativeWalkMetres:q.bridge.s-initial.bridge.s,realMirrorPasses:final.mirror.passes,reflectionBuffer:final.mirror.resolution,fastModeDisabled:true,cells:final.cells,errors},null,2)+'\n');
}finally{await b.close();}
