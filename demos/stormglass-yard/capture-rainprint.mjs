import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const fit=JSON.parse(await readFile(new URL('../../project/layouts/e9-beacon-ground-control-proof.json',import.meta.url)));
const pins={...fit.pins,'wsc-kit-007-storm-beacon-control.glb':fit.sha256};
for(const [name,sha] of Object.entries(pins)){
  const bytes=await readFile(new URL('../../public/assets/wildshard-art/'+name,import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const hash=b=>createHash('sha256').update(b).digest('hex');
for(const f of ['scene.mjs','rainprint.mjs'])pins[f]=hash(await readFile(new URL(f,import.meta.url)));
const proof={scope:'Stormglass Rainprint: deterministic browser shader study on the existing reflective patch. No weather, quest, game physics or physical phone test.',pins,frames:{}};
try{
 for(const view of ['court','waterline','lip'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text())});page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?rainprint&t=.9&view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:18000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.stormProof());const k=view+'-'+name;
  const frame=await page.screenshot({path:out+'/'+k+'.png'});
  assert.equal(m.view,view);assert.equal(m.hit,m.checked);assert.equal(m.blocked,0,JSON.stringify(m.blockedAt));
  assert.deepEqual(m.entries.map(x=>x.control),[[127,1.32,16],[231,1.32,16],[231,1.32,116],[127,1.32,116]]);
  assert.deepEqual(m.entries.map(x=>x.pedestal),[[126,14],[232,14],[232,118],[126,118]]);
  assert.deepEqual(m.entries.map(x=>x.lit),[true,false,true,false]);
  assert.deepEqual(errors,[]);assert.ok(m.draws<900&&m.triangles<2e6);
  proof.frames[k]={viewport:[w,h],...m};
  assert.deepEqual(m.effect.footprint,{center:[139,.008,26.3],halfAxes:[4.65,8.5],target:[384,384]});
  assert.equal(m.effect.actualTime,.9);assert.equal(m.effect.animated,false);
  if(view==='waterline'&&name==='desktop'){
   const open=async q=>{
    await page.goto(url+'?view=waterline&'+q);await page.waitForSelector('html[data-ready=true]');
    assert.deepEqual(errors,[]);return await page.evaluate(()=>window.stormProof());
   };
   const old=await open('');assert.equal(old.effect,null);
   for(const p of ['entries','route','checked','hit','clearance','blocked','maxStep','activeLenses','camera'])assert.deepEqual(old[p],m[p]);
   const baseline=await page.screenshot({path:out+'/baseline.png'});assert.notEqual(hash(baseline),hash(frame));
   await open('rainprint&t=1.24');
   const alternate=await page.screenshot();assert.notEqual(hash(alternate),hash(frame));
   await open('rainprint&t=.90');
   const repeat=await page.screenshot();assert.equal(hash(repeat),hash(frame));
   await page.emulateMedia({reducedMotion:'reduce'});
   const still=await open('rainprint&motion');assert.equal(still.effect.animated,false);assert.equal(still.effect.reduced,true);
   assert.equal(hash(await page.screenshot()),hash(frame));
   proof.comparison={sameRouteAndBeacons:true,oldFinishDifferent:true,alternateTimeChangedPixels:true,sameTimePixelIdentical:true,reducedMotionFrozen:true};
  }
  await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close();}
