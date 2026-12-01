import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../rock-lookout/rock.mjs':'c73b78220225201dd853ee4629807baad7a5bf4db9afa1ac4cef66c383eae238',
 '../../public/assets/wildshard-art/wsc-prop-044-lookout-bench.glb':'9109111c13a27c81981839237b9f1880c9e964930f5888e24c1054ac819bfeb1',
 '../../public/assets/wildshard-art/wsc-prop-045-lookout-timber-guardrail.glb':'5d3b70e33595a470e07595546dc6320369e0d125544e138e9941d4c2c6cbedb1'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Static rowan planting fit on the existing Heather Shelf study; not native placement, collision, animation or iPhone acceptance.',pins,frames:{}};
try{
 for(const view of ['trail','rim','leaves'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-ready="true"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.rowanProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.origin,[-210,0,40]);assert.equal(m.width,2.28);assert.equal(m.bench[1],16);
  assert.equal(m.probes,1935);assert.equal(m.floor,m.probes);
  assert.ok(m.verts>13000&&m.margin>.15&&m.far>=36&&m.placements.length===3);
  assert.ok(m.draws<170&&m.triangles<510000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
