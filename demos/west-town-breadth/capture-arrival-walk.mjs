import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:720,height:405},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:660000});
 const r=await p.evaluate(()=>window.reviewReceipt());assert(r.guildMarketStreet&&r.pumpWorkroom&&!r.joinedProof.missing);
 const before=await p.evaluate(()=>window.watercourtPlayer.getState());assert(before.x<-129&&before.active===false);
 await p.getByRole('button',{name:'Walk from West Gate',exact:true}).click({timeout:90000});
 await p.keyboard.down('w');
 try{await p.waitForFunction(x=>window.watercourtPlayer.getState().x>x+.44,before.x,{timeout:160000});}
 finally{await p.keyboard.up('w');}
 const moved=await p.evaluate(()=>window.watercourtPlayer.getState());assert(moved.x>before.x+.44&&moved.z===before.z);
 await p.keyboard.down('ArrowRight');
 try{await p.waitForFunction(y=>window.watercourtPlayer.getState().yaw<y-.12,moved.yaw,{timeout:110000});}
 finally{await p.keyboard.up('ArrowRight');}
 const turned=await p.evaluate(()=>window.watercourtPlayer.getState());assert(turned.yaw<moved.yaw-.12);
 await p.keyboard.press('Escape');
 await p.waitForFunction(()=>!window.watercourtPlayer.getState().active,{},{timeout:90000});
 assert.deepEqual(errors,[]);
 await writeFile(out+'/keyboard.json',JSON.stringify({before,moved,turned,routeSamples:r.joinedProof.totalSamples,note:'Desktop keyboard smoke test at West Gate, not a browser test of full traversal.'},null,2)+'\n');
}finally{await b.close();}
