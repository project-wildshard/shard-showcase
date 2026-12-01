import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'E11c archived forecourt art and C1 join with off-route dressing; no installed gameplay.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./asset-proof.json','../../public/assets/wildshard-art/wsc-scene-007-forecourt.glb','../../public/assets/wildshard-art/wsc-scene-007-c1-loading-yard.glb','../../scripts/blender/showcase-studies/gauntlet_forecourt.py'])p.pins[f]=await sha(f);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['junction','routes','enamel'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  await pg.goto(url+'?view='+view);await pg.waitForSelector('html[data-loom="ready"]',{timeout:25000}).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.loomProof());assert.equal(r.retainedPortalLines,310);assert.equal(r.retainedFloorComparisons,550);assert.equal(r.c1SeamChecks,7);assert.equal(r.footingHits,4);
  assert.ok(r.boardGapEstimate>4);assert.equal(r.view,view);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,r);await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
} finally{await b.close()}
