import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
const [url,out,fast]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS||'[]'),'--enable-unsafe-swiftshader']});
try{
const shot={portrait:{width:390,height:760},desktop:{width:1280,height:740}}, proof={};
for(const [key,viewport] of Object.entries(shot)){
 const page=await browser.newPage({viewport,deviceScaleFactor:1}); const errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const mode of ['before','after']){
  await page.goto(url+'?mode='+mode,{waitUntil:'load'});
  await page.waitForFunction(()=>document.documentElement.dataset.ready==='true'||false,{},{timeout:25000}).catch(e=>{throw Error(errors.join('\n')||e.message)});
  proof[mode+'-'+key]=await page.evaluate(()=>window.galleryProof());
  const ps=proof[mode+'-'+key];assert.equal(ps.collision.tested,847);assert.equal(ps.collision.miss,0);assert.equal(ps.collision.objectOverlap,0);assert.ok(ps.pathM>17.9&&ps.pathM<18.2);
  if(mode==='after'){assert.equal(ps.visual.visualMiss,0);assert.ok(ps.visual.visualMax-ps.collision.max<.01);}
  for(const [name,t] of Object.entries(fast?{workshop:.46}:{approach:.11,workshop:.46,departure:.87})){
   await page.evaluate(q=>window.setRouteTime(q),t);
   await page.screenshot({path:path.join(out,mode+'-'+key+'-'+name+'.png')});
  }
  if(!fast&&mode==='after'&&key==='portrait')for(let j=0;j<24;j++){
   await page.evaluate(q=>window.setRouteTime(q),j/23);
   await page.screenshot({path:path.join(out,'move-'+String(j).padStart(2,'0')+'.png')});
  }
 }
 assert.deepEqual(proof['before-'+key].positions,proof['after-'+key].positions);
 assert.deepEqual(proof['before-'+key].collision,proof['after-'+key].collision);
 assert.deepEqual(errors,[]);
 await page.close();
}
await writeFile(path.join(out,'proof.json'),JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
