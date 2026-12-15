import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:900,height:530}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?entry=kestrel-east-road&graphics=fast',{waitUntil:'commit',timeout:115000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:260000});
 const spot=await p.locator('#walk').evaluate(e=>{const a=e.getBoundingClientRect();return[a.x+a.width*.5,a.y+a.height*.5];});
 await p.mouse.click(...spot);await p.waitForFunction(()=>window.frontierState().active,{}, {timeout:90000});
 await p.keyboard.press('m');
 await p.waitForFunction(()=>{const a=window.frontierState().atlas;return a.open&&a.ready;}, {}, {timeout:170000});
 const m=p.locator('button[data-landmark="opal-terraces"]');await m.scrollIntoViewIfNeeded({timeout:85000});
 await m.click({force:true,timeout:90000});
 const result=await p.evaluate(()=>{const q=window.frontierState();return {region:q.region,atlas:q.atlas,liveChunks:q.liveChunks};});
 assert(result.region==='Kestrel Gates'&&result.atlas.target.id==='opal-terraces'&&!result.atlas.open&&result.liveChunks===121&&!errors.length);
 await writeFile(out+'/receipt.json',JSON.stringify({mapWorkerRendered:true,selected:result.atlas.target.id,cells:result.liveChunks,errors},null,2)+'\n');
}finally{await b.close();}
