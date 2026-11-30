import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const cfg=JSON.parse(await readFile(new URL('../../project/layouts/w6a-station5-ride.json',import.meta.url)));
const pins={'public/assets/wildshard-art/wsc-kit-002-station4-spinner.glb':cfg.sha,'public/assets/wildshard-art/w6a-spinner-lift-lip.glb':cfg.lipSha,'scripts/blender/west-movers-roof/movers.py':cfg.sourceSha};
for(const [n,sha] of Object.entries(pins))assert.equal(createHash('sha256').update(await readFile(new URL('../../'+n,import.meta.url))).digest('hex'),sha,n);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Static W6a art study at lower and upper pose. Deck surfaces and added fixture clearance only; no motion, motor, or physical device.',pins,frames:{}};
try{
 for(const view of ['approach','summit','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.gorseProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.equal(m.samples,390);assert.equal(m.hits,m.samples);assert.ok(m.worst<.0041);
  assert.equal(m.clear,m.clearCount);assert.ok(Math.abs(m.headroom-2.2)<1e-5);
  assert.equal(m.cageY,view==='approach'?6:18);assert.deepEqual(errors,[]);
  assert.ok(m.draws<700&&m.triangles<800000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
