import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:952,height:536}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const state=()=>p.evaluate(()=>window.frontierState());
 const shot=async(name)=>{const j=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.958).split(',')[1]);
  assert(j.length>14000);await writeFile(out+'/'+name+'.jpg',Buffer.from(j,'base64'));
 };
 await p.goto(url+'?entry=russet-bluff-edge&graphics=high',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:120000});
 const a=await state();assert(a.russetScope.canUse&&!a.russetScope.zoomed&&a.russetScope.fov===62);
 await shot('Russet-Bluff-Court-Native');
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.press('e');
 await p.waitForFunction(()=>window.frontierState().russetScope?.fov===27,{}, {timeout:50000});
 const z=await state();assert(z.russetScope.zoomed&&z.player.x===a.player.x&&z.player.z===a.player.z);
 await shot('Russet-Market-Through-Working-Scope');
 await p.keyboard.press('e');
 await p.waitForFunction(()=>window.frontierState().russetScope?.fov===62,{}, {timeout:50000});
 assert(errors.length===0);
 await writeFile(out+'/receipt.json',JSON.stringify({actualE:true,zoomFrom:62,zoomTo:27,staysAtSameNativePoint:true,restoresNormalView:true,errors},null,2)+'\n');
}finally{await b.close();}
