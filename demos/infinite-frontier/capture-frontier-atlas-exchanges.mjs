import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:1040,height:668}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const get=()=>p.evaluate(()=>window.frontierState());
 const rum=p.locator('button[data-landmark="market:11:7"][data-rumor="exchange"]');
 await p.goto(url+'?entry=frontier-exchange&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 await p.keyboard.press('m');
 await rum.waitFor({timeout:125000});
 let a=await get();assert(a.atlas.exchangeRumors>=4&&a.atlas.rumorsReady&&!a.marketExchange.recorded);
 await p.screenshot({path:out+'/Unvisited-Russet-Exchange-On-Atlas.jpg',type:'jpeg',quality:93});
 await rum.click();
 a=await get();assert(a.atlas.target.id==='market:11:7'&&a.atlas.target.rumor===true);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('w');
 try{await p.waitForFunction(()=>window.frontierState().marketExchange?.recorded,{}, {timeout:110000});}
 finally{await p.keyboard.up('w');}
 await p.keyboard.press('m');
 await p.waitForFunction(()=>window.frontierState().atlas.rumorsReady,{}, {timeout:125000});
 assert(await rum.count()===0);
 const known=p.locator('button[data-landmark="market:11:7"]');
 assert(await known.count()===1 && !(await known.textContent()).includes('(unvisited)'));
 await p.screenshot({path:out+'/Visited-Russet-Exchange-On-Atlas.jpg',type:'jpeg',quality:93});
 assert(errors.length===0,JSON.stringify(errors).slice(0,2300));
 await writeFile(out+'/receipt.json',JSON.stringify({visibleRumors:a.atlas.exchangeRumors,chosenWaypointId:a.atlas.target.id,becomesVisitedOnFoot:true,neverDuplicated:true,errors},null,2)+'\n');
}finally{await b.close();}
