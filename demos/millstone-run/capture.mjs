import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const at=n=>new URL('../../project/layouts/'+n,import.meta.url);
const bench=JSON.parse(await readFile(at('w4b-skittle-bench.json')));
const lever=JSON.parse(await readFile(at('w4b-player-lever-proof.json')));
const pins={...lever.donors, 'w4b-skittle-scoreboard.glb':bench.assets[1].sha256};
for(const [name,sha] of Object.entries(pins)){
 const bytes=await readFile(new URL('../../public/assets/wildshard-art/'+name,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),sha);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'W4b static art on archived dimensions, with editorial spectator verge. Not ball, lever, player physics, scoring or device qualification.',pins,frames:{}};
try{
 for(const view of ['vista','catch','release'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.millProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  assert.equal(m.mode,view);assert.equal(m.laneHits,m.laneSamples);assert.ok(m.maxLaneError<=.041);
  assert.equal(m.walkHits,m.walkSamples);assert.equal(m.blocked,0,JSON.stringify(m.blockedAt));
  assert.deepEqual(m.ramp,{toe:-42,crest:-18,rise:6,width:4,laneZ:196});
  assert.deepEqual(m.bodies.filter(x=>x.type==='ball').map(x=>x.world[0]),[-19.5,-21.3,-23.1,-24.9]);
  assert.equal(m.bodies.filter(x=>x.type==='pin').length,10);
  assert.deepEqual(errors,[]);assert.ok(m.draws<900&&m.triangles<2e6);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
