import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../stormglass-yard/scene.mjs':'bc3d68ac4a4ddc4f010482c797f358492085d0988269f9fec8d63433fea1338f',
 '../../project/layouts/e9-beacon-ground-control-proof.json':'707a103f149d3201332163b012195ec2e0061f05c37d6c44f9bd34199c6605e6',
 './wsc-prop-122-copper-rain-chain.glb':'789cf63926a6e7ac499c9e3bb3887308ffa37eb23ffbb8a3a5f18b734cd8f5a0'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Animated editorial roof runoff and unchanged original Stormglass Yard route; no native weather or quest, physics or phone performance.',pins,frames:{}};
try{
 for(const view of ['approach','eave','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?still&view='+view);await page.waitForSelector('html[data-leeward="ready"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.leewardProof(.73));const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.origin,[179,66]);assert.deepEqual(m.controls,[[127,1.32,16],[231,1.32,16],[231,1.32,116],[127,1.32,116]]);
  assert.equal(m.wallSegments.length,6);assert.equal(m.floor,m.ground);assert.equal(m.routeHits,0);assert.equal(m.pathSamples,m.baseClear);assert.equal(m.chainHits,0);
  assert.equal(m.chainCount,2);assert.equal(m.effect.segments,192);assert.equal(m.effect.waveSegments,640);
  assert.ok(m.effect.visible>140&&m.effect.low>=.02899&&m.effect.peak<4.349);
  const [other,replay]=await page.evaluate(()=>[window.leewardProof(1.29).effect,window.leewardProof(.73).effect]);
  assert.notDeepEqual(other.checksum,m.effect.checksum);assert.deepEqual(replay,m.effect);
  assert.equal(m.animate,false);assert.ok(m.draws<900&&m.triangles<2e6);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 const motion=await b.newPage({reducedMotion:'reduce'});
 await motion.goto(url+'?view=detail');await motion.waitForSelector('html[data-leeward="ready"]');
 assert.equal(await motion.evaluate(()=>window.leewardProof().animate),false);await motion.close();
 const live=await b.newPage({reducedMotion:'no-preference'});
 await live.goto(url+'?view=detail');await live.waitForSelector('html[data-leeward="ready"]');
 const first=await live.evaluate(()=>window.leewardProof().effect.seconds);
 await live.waitForFunction(t=>window.leewardProof().effect.seconds>t+.05,first);
 proof.motion={reducedMotionFreezes:true,defaultClockAdvanced:true};await live.close();
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
