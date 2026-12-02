import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);
const hash=b=>createHash('sha256').update(b).digest('hex');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const result={scope:'Local W9b Rock Lookout art only; test rays do not cover native physics or physical devices.',frames:{},pins:{}};
for(const p of ['rock.mjs','lookout.mjs','windward.mjs','windward-asset-proof.json','../../project/layouts/w9b-rock-vista-camera.json','../../public/assets/wildshard-art/wsc-prop-044-lookout-bench.glb'])result.pins[p]=hash(await readFile(new URL(p,import.meta.url)));
try {
 for(const v of (process.env.VIEWS??'path,vista,sprays').split(','))for(const [n,w,h] of [['desktop',1320,800],['portrait',402,874]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:n==='portrait',hasTouch:n==='portrait',deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url())});
  const a=new URL(url);a.searchParams.set('view',v);a.searchParams.set('windward','1');
  const ready=async()=>{await page.goto(a.href);await page.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent);
    return await page.evaluate(()=>({proof:window.rockLookoutProof?.(),error:document.querySelector('#error').textContent}));};
  const {proof,error}=await ready();assert.ok(proof,error);assert.deepEqual(errors,[]);
  const {placements,treadSupports,clearanceChecks,clearanceHits}=proof.windward;
  const key=v+'-'+n,resultImage=await page.screenshot({path:out+'/'+key+'.png'});
  const minGap_m=Math.min(...placements.map(a=>a.gap));
  console.log(key,proof.calls,proof.triangles,minGap_m,clearanceHits);
  assert.equal(placements.length,15);
  assert.ok(minGap_m>.25);
  assert.equal(treadSupports.filter(Number.isFinite).length,405);
  assert.equal(clearanceChecks,243);assert.equal(clearanceHits,0);
  assert.ok(proof.calls<480&&proof.triangles<1650000,JSON.stringify({calls:proof.calls,triangles:proof.triangles}));
  result.frames[key]={width:w,height:h,...proof,windward:{placements,minGap_m,clearanceChecks,clearanceHits,treadSupports:405,treadsSha256:hash(JSON.stringify(treadSupports))}};
  if(n==='desktop'&&v==='path'){
   a.searchParams.delete('windward');a.searchParams.set('measure','1');
   const {proof:old,error}=await ready();assert.ok(old,error);assert.equal(old.windward.placements.length,0);
   assert.deepEqual(treadSupports,old.windward.treadSupports);assert.deepEqual(old.benchBounds,proof.benchBounds);
   const oldImage=await page.screenshot({path:out+'/old-desktop.png'});
   assert.notEqual(hash(oldImage),hash(resultImage));
   result.beforeAfter={treadsIdentical:true,benchIdentical:true,pixelsDiffer:true};
  }
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(result,null,2)+'\n');
}finally{await browser.close()}
