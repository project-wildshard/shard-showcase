import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1030,height:660}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?entry=morrowpine-fallbank&graphics=fast',{waitUntil:'commit',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:270000});
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:85000});
 const before=await p.evaluate(()=>window.frontierState().player);
 await p.keyboard.press('m');
 await p.waitForFunction(()=>window.frontierState().atlas.open,{}, {timeout:85000});
 await p.locator('#atlas-in').click();await p.locator('#atlas-in').click();
 const expected=['atlas-morrow-rainsong','atlas-morrow-fallbank','atlas-morrow-watershed'];
 await p.waitForFunction(ids=>{const a=window.frontierState().atlas;return a.ready&&a.span===4800&&ids.every(id=>a.gradedRoutes.includes(id));},expected,{timeout:230000});
 await p.locator('#frontier-atlas').screenshot({path:out+'/Morrowpine-Watershed-Atlas-Native.jpg',type:'jpeg',quality:94,timeout:95000});
 const m=p.locator('button[data-landmark="morrowpine-headwater"]');await m.scrollIntoViewIfNeeded({timeout:85000});await m.click({force:true,timeout:85000});
 const end=await p.evaluate(()=>{const q=window.frontierState();return {region:q.region,p:q.player,atlas:q.atlas,liveChunks:q.liveChunks};});
 assert(end.region==='Morrowpine Basin'&&end.atlas.target.id==='morrowpine-headwater'&&!end.atlas.open&&end.liveChunks===121&&Math.hypot(end.p.x-before.x,end.p.z-before.z)<.001&&!errors.length,JSON.stringify({end,before,errors}));
 await writeFile(out+'/receipt.json',JSON.stringify({routes:expected,spanMetres:end.atlas.span,selected:end.atlas.target.id,playerMoved:false,cells:end.liveChunks,errors},null,2)+'\n');
}finally{await b.close();}
