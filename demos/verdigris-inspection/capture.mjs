import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../../public/assets/wildshard-art/wsc-scene-007-c1-loading-yard.glb':'77cdcd7033f3c03a8fcf1c8e38b024adfca2470f53cd4af76b5b901a90431394',
 '../../project/layouts/wsc-scene-007-c1-loading.json':'3dd193ed068d08191460efbcfb8705b16e7ce0a2844edd07c739c2057b853ca0'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Static C1 GLB overlay and exact ramp/terrace clearance; not native play, collision, working tally, or iPhone acceptance.',pins,frames:{}};
try{
 for(const view of ['ramp','terrace','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-ready="true"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.inspectionProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.origin,[55,0,163]);assert.deepEqual(m.rampCenters,[30,80]);assert.equal(m.donorMeshes,88);
  assert.equal(m.samples,1359);assert.equal(m.floor,m.samples);assert.equal(m.clear,m.samples);
  assert.equal(m.head,189);assert.equal(m.foot,247);assert.equal(m.approachClear,247);
  assert.ok(m.draws<230&&m.triangles<160000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
