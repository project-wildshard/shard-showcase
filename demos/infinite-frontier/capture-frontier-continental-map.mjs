import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1280,height:800}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url+'?graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const before=await p.evaluate(()=>window.frontierState());
 await p.getByRole('button',{name:'Survey map',exact:true}).click();
 await p.getByRole('button',{name:'Continental view',exact:true}).click();
 await p.waitForFunction(()=>window.frontierState().atlas.ready&&document.querySelector('#atlas-note').textContent.includes('720 km across · select'),{}, {timeout:180000});
 const a=p.locator('button[data-landmark="glasscoil-caldera"]');
 assert((await a.textContent()).includes('309.0 km'));
 await p.locator('#frontier-atlas').screenshot({path:out+'/Wildshard-720km-Continental-Atlas.jpg',type:'jpeg',quality:92,timeout:85000});
 await a.click();
 const after=await p.evaluate(()=>window.frontierState());
 assert(after.atlas.target.id==='glasscoil-caldera'&&after.atlas.span===720000&&!after.atlas.open&&errors.length===0);
 assert.deepEqual(before.player,after.player);
 await writeFile(out+'/receipt.json',JSON.stringify({span:after.atlas.span,clickSelected:after.atlas.target.id,distance:Math.hypot(after.player.x-after.atlas.target.x,after.player.z-after.atlas.target.z),movementUnchanged:true,errors},null,2)+'\n');
}finally{await b.close();}
