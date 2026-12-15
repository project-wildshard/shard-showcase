import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1250,height:765}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?entry=arc-ashwind&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const get=()=>p.evaluate(()=>window.frontierState()),a=await get();
 await p.getByRole('button',{name:'Survey map',exact:true}).click();
 await p.getByRole('button',{name:'Zoom in',exact:true}).click();
 await p.waitForFunction(()=>window.frontierState().atlas.ready&&document.querySelector('#atlas-note').textContent.startsWith('16 km across'),{}, {timeout:185000});
 const mark=p.locator('button[data-landmark="arc-windgate-road"]');
 assert(/2\.7 km/.test(await mark.textContent())||/2\.8 km/.test(await mark.textContent()));
 await p.locator('#frontier-atlas').screenshot({path:out+'/Glasscoil-Cinderway-Actual-Trail-Map.jpg',type:'jpeg',quality:94,timeout:95000});
 await mark.click();
 const q=await get();
 assert.deepEqual(a.player,q.player);assert(q.atlas.target.id==='arc-windgate-road'&&errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({scale:q.atlas.span,marker:q.atlas.target.id,poseUnchanged:true,errors},null,2)+'\n');
}finally{await b.close();}
