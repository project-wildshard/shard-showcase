import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const door=-42.04;
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:900,height:506},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:660000});
 const r=await page.evaluate(()=>window.reviewReceipt());
 assert(r.pumpWorkroom&&r.basinCatchment&&!r.joinedProof.missing&&r.joinedProof.totalSamples===1929);
 for(const k of ['threshold','inside','back-to-canal']){
  await page.evaluate(x=>window.pumpWorkroomCamera(x),k);
  await page.screenshot({path:out+'/'+k+'.png',timeout:90000});
 }
 if(errors.length)throw Error(errors.join('\n'));
 await writeFile(out+'/receipt.json',JSON.stringify(r));
 const before=await page.evaluate(()=>window.watercourtPlayer.getState());
 await page.getByRole('button',{name:'Walk the Watercourt',exact:true}).click({timeout:90000});
 await page.keyboard.down('w');
 try{await page.waitForFunction(()=>window.watercourtPlayer.getState().x< -42.92,{},{timeout:145000});}
 finally{await page.keyboard.up('w');}
 const player=await page.evaluate(()=>window.watercourtPlayer.getState());assert(before.x>door&&player.x<door);
 await page.keyboard.press('Escape');
 await page.waitForFunction(()=>!window.watercourtPlayer.getState().active,{},{timeout:90000});
 assert.deepEqual(errors,[]);
 await writeFile(out+'/input.json',JSON.stringify({before,player,operation:'keyboard crossed the Pump House threshold'}));
}finally{await browser.close();}
