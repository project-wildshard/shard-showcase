import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:500,height:300},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:660000});
 const before=await page.evaluate(()=>window.watercourtPlayer.getState());
 assert.equal(before.active,false);
 const walk=page.getByRole('button',{name:'Walk the Watercourt',exact:true});
 await walk.click({timeout:90000});
 await page.waitForFunction(()=>window.watercourtPlayer.getState().active,{},{timeout:100000});
 await page.keyboard.down('w');
 try{await page.waitForFunction(x=>window.watercourtPlayer.getState().x<x-.33,before.x,{timeout:170000});}
 finally{await page.keyboard.up('w');}
 const moved=await page.evaluate(()=>window.watercourtPlayer.getState());
 assert(moved.x<before.x-.33&&moved.z===before.z);
 await page.keyboard.down('ArrowRight');
 try{await page.waitForFunction(y=>window.watercourtPlayer.getState().yaw<y-.12,moved.yaw,{timeout:120000});}
 finally{await page.keyboard.up('ArrowRight');}
 const turned=await page.evaluate(()=>window.watercourtPlayer.getState());assert(turned.yaw<moved.yaw-.12);
 await page.keyboard.press('Escape');
 await page.waitForFunction(()=>!window.watercourtPlayer.getState().active,{},{timeout:100000});
 assert.deepEqual(errors,[]);
 await writeFile(out+'/input-receipt.json',JSON.stringify({before,moved,turned,mode:'desktop keyboard input, native preview'},null,2)+'\n');
 await page.screenshot({path:out+'/player-controlled-desktop.png',timeout:90000});
}finally{await browser.close();}
