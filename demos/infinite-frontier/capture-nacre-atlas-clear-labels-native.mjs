import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:810,height:486}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?entry=nacre-boat-west&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const start=await p.evaluate(()=>window.frontierState().player);
 const hit=async selector=>{
  const pt=await p.locator(selector).evaluate(e=>{
   e.scrollIntoView({block:'nearest',behavior:'instant'});const r=e.getBoundingClientRect();return !e.disabled&&r.width?[r.x+r.width*.5,r.y+r.height*.5]:null;
  });assert(pt);await p.mouse.click(...pt);
 };
 await hit('#walk');await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 await p.keyboard.press('m');await p.waitForFunction(()=>window.frontierState().atlas.open,{}, {timeout:85000});
 for(const span of [16000,4800]){
  await hit('#atlas-in');await p.waitForFunction(s=>window.frontierState().atlas.span===s,span,{timeout:100000});
 }
 await p.waitForFunction(()=>{const a=window.frontierState().atlas;return a.ready&&a.span===4800&&a.gradedRoutes.includes('atlas-nacre-skiff');},{},{timeout:230000});
 assert(await p.locator('#atlas-route-key').isVisible());
 for(const id of ['nacre-salt-market','nacre-landing-west','nacre-landing-east','nacre-ferry-narrows-channel'])assert(await p.locator('button[data-landmark="'+id+'"]').count()===1);
 const readability=await p.locator('#atlas-landmarks').evaluate(e=>({
  client:e.clientHeight,total:e.scrollHeight,
  rowHeights:[...e.querySelectorAll('button')].map(q=>({h:q.offsetHeight,contents:q.scrollHeight}))
 }));
 assert(readability.total>readability.client&&readability.rowHeights.every(x=>x.h>=34&&x.h>=x.contents));
 const zoomButtonsVisible=await p.locator('#frontier-atlas').evaluate(panel=>{
  const bounds=panel.getBoundingClientRect();
  return [...panel.querySelectorAll('#atlas-zoom button')].every(b=>{
   const r=b.getBoundingClientRect();return r.top>=bounds.top&&r.bottom<bounds.bottom-2;
  });
 });
 assert(zoomButtonsVisible);
 await p.locator('#frontier-atlas').screenshot({path:out+'/Nacre-Clear-Coast-Atlas-Native.jpg',type:'jpeg',quality:94,timeout:105000});
 await hit('button[data-landmark="nacre-salt-market"]');
 await p.waitForFunction(()=>{const f=window.frontierState();return !f.atlas.open&&f.atlas.target?.id==='nacre-salt-market';},{},{timeout:90000});
 const end=await p.evaluate(()=>window.frontierState().player);
 assert(Math.hypot(end.x-start.x,end.z-start.z)<.001&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({spanMetres:4800,legendVisible:true,zoomButtonsVisible,navWays:['boat'],selected:'nacre-salt-market',visiblePanelHeight:readability.client,scrollableLandmarks:readability.rowHeights.length,actualPlayerDisplacement:0,errors},null,2)+'\n');
}finally{await b.close();}
