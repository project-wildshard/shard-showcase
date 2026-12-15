import {CONTINENTAL_ATLAS_SPAN} from './frontier-atlas-model.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1040,height:640}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const before=await p.evaluate(()=>window.frontierState());
 const cdp=await p.context().newCDPSession(p);
 const opened=await p.evaluate(()=>{
  const open=document.querySelector('#open-atlas'),continental=document.querySelector('#atlas-continental');
  if(!open||!continental)return false;
  open.click();
  if(!document.querySelector('#frontier-atlas').open)return false;
  continental.click();return true;
 });
 assert(opened,'The real Continental Atlas control opened');
 await p.waitForFunction(span=>{const a=window.frontierState().atlas;return a.open&&a.ready&&a.span===span&&document.querySelector('#atlas-note').textContent.includes((span/1000)+' km across · select');},CONTINENTAL_ATLAS_SPAN,{timeout:180000});
  const markers=await p.locator('#atlas-landmarks button[data-landmark]').count();
 assert(markers>=9);
 const map=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:91,fromSurface:true});
 await writeFile(out+'/Wildshard-1440km-Atlas-Native.jpg',Buffer.from(map.data,'base64'));
 const picked=await p.evaluate(()=>{
  const a=document.querySelector('button[data-landmark="nacre-sound"]');
  if(!a||!a.textContent.includes('km'))return false;
  a.click();return true;
 });
 assert(picked,'Nacre is in the Atlas and can be selected');
 const after=await p.evaluate(()=>window.frontierState());
 assert(after.atlas.target.id==='nacre-sound'&&after.atlas.span===CONTINENTAL_ATLAS_SPAN&&!after.atlas.open&&errors.length===0);
 assert.deepEqual(before.player,after.player);
 await writeFile(out+'/receipt.json',JSON.stringify({span:after.atlas.span,clickSelected:after.atlas.target.id,distance:Math.hypot(after.player.x-after.atlas.target.x,after.player.z-after.atlas.target.z),movementUnchanged:true,regions:markers,errors},null,2)+'\n');
}finally{await b.close();}
