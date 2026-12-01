import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Round 5 Band 6 art fit. Original cover poses and model bytes; approximate yard edges and dressing. No native steering, encounters, or device performance.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./archive-e6.json','./asset-proof.json','../../project/layouts/e6-duel-cover.json','../../public/assets/wildshard-art/e6-sight-screen.glb','../../public/assets/wildshard-art/e6-low-cover-return.glb'])p.pins[f]=await sha(f);
const load=async x=>JSON.parse(await readFile(new URL(x,import.meta.url),'utf8'));
const donor=await load('../../project/layouts/e6-duel-cover.json');
assert.equal(p.pins['../../public/assets/wildshard-art/e6-sight-screen.glb'],donor.sightwall.sha256);
assert.equal(p.pins['../../public/assets/wildshard-art/e6-low-cover-return.glb'],donor.half.sha256);
for(const {file,sha256} of (await load('./asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['approach','parapet','ceramic'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-porcelain="ready"]',{timeout:40000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.porcelainProof());const key=view+'-'+name;
  console.log(key,JSON.stringify(m));assert.equal(m.view,view);assert.equal(m.coverInstances,45);
  assert.ok(m.margins.every(el=>el.min>=2));assert.equal(m.fit.clear,m.fit.total);assert.ok(m.fit.total>=400);
  assert.equal(m.support,6);assert.deepEqual(m.donorTest,donor.cast_eyes_m);assert.ok(m.height>8&&m.triangles<650000);assert.deepEqual(errors,[]);
  await page.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
