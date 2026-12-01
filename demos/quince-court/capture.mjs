import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Orchard art extension to retained Park Gate crossing; no native traversal or phone performance.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./asset-proof.json','../park-gate-verge/scene.mjs','../park-gate-verge/gate-walk.mjs','../park-gate-verge/gate-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['approach','court','quince'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?crossing&view='+view);await page.waitForSelector('html[data-quince="ready"]',{timeout:40000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.quinceProof());const key=view+'-'+name;
  console.log(key,JSON.stringify(m));assert.equal(m.view,view);
  assert.deepEqual(m.basis.mapGate,[-95,60]);assert.equal(m.base.surfaceHits,1267);assert.equal(m.base.blocked,0);
  assert.equal(m.base.trees,70);assert.equal(m.base.benches,2);assert.equal(m.near.length,5);
  assert.equal(m.metrics.route,603);assert.equal(m.metrics.route,m.metrics.clear);assert.equal(m.metrics.floor,603);assert.equal(m.metrics.floor,m.metrics.hits);
  assert.ok(m.near.every(e=>e.centerFromRoute>=5.25&&e.retainedTreeMargin>=1.57));assert.deepEqual(errors,[]);
  await page.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
