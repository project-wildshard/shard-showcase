import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Static W7a/W7b art fit in semantically verified W08 rebuild. No native install, collision or phone performance. Straight-line sample envelopes are not a physical replay.',pins:{},frames:{}};
for(const f of ['./asset-proof.json','../../project/layouts/w7a-summit-hop-proof.json','../../public/assets/wildshard-art/w7a-summit-outboard-ring.glb'])p.pins[f]=createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['summit','cleft','pine'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-gale="ready"]',{timeout:40000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.galeProof());const key=view+'-'+name;
  assert.equal(m.view,view);assert.equal(m.originalHookCount,5);assert.deepEqual(m.launch,[-212,45,-34]);assert.deepEqual(m.ring,[-211.4,46.4,-38.9]);
  assert.ok(m.separationM>4);assert.equal(m.clear,m.tests);assert.ok(m.tests>90);assert.equal(m.pines,11);assert.ok(m.triangles<2.5e6);assert.deepEqual(errors,[]);
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));p.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
