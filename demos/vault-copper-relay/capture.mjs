import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const cfg=JSON.parse(await readFile(new URL('../../project/layouts/vault-r2-room.json',import.meta.url)));
const r3=JSON.parse(await readFile(new URL('../../project/layouts/e10c-vault-room-03-study.json',import.meta.url)));
const pins=Object.fromEntries([[r3.donors.ladder.file,r3.donors.ladder.sha256],...Object.values(cfg.donors),['vault-r2-threshold.glb',cfg.threshold_asset.sha256]]);
for(const [n,sha] of Object.entries(pins)){
 const f=await readFile(new URL('../../public/assets/wildshard-art/'+n,import.meta.url));
 assert.equal(createHash('sha256').update(f).digest('hex'),sha,n);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Static E10c Room 2 geometry check, 8.7 m sample band at 0.9 m total width. No Room 1 join, native gameplay, physical device or full climb.',pins,frames:{}};
try{
 for(const view of ['open','sealed','relay'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.copperProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.equal(m.floorHits,m.floor);assert.ok(m.worst<.056&&m.thresholdWorst<.002);
  assert.equal(m.openBlocks,0);assert.equal(m.sealedBlocks,45);assert.equal(m.fixtureBlocks,0);
  assert.equal(m.door,view==='sealed'?'closed':'open');assert.deepEqual(errors,[]);
  assert.ok(m.draws<700&&m.triangles<1e6);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
