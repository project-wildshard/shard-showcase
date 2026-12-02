import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Aldersill First Light, browser atmosphere and bank dressing over the original Aldersill Crossing art scene; no native traversal, iPhone or gameplay claims.',pins:{},frames:{}};
const crossing='../aldersill-crossing/';
for(const f of [crossing+'w5a-launch-pinned.glb',crossing+'wsc-module-086-aldersill-footbridge.glb',crossing+'wsc-prop-141-hover-park-milepost.glb',crossing+'scene-proof.json',crossing+'hover-parity.json','../aldersill-way/wsc-module-085-aldersill-trail.glb','effects.mjs','asset-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
for(const {file,sha256} of (await json(crossing+'asset-proof.json')).models)assert.equal(await sha(crossing+file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const ready=pg=>pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
const fullCapture=!process.env.VIEWS;
const track=(pg)=>{const e=[];pg.on('pageerror',x=>e.push(x.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))e.push(m.text());});return e;};
try{
 for(const view of (process.env.VIEWS??'stream,deck,park').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=track(pg);
  const u=new URL(url);u.searchParams.set('view',view);u.searchParams.set('t','1.56');await pg.goto(u.href);
  await ready(pg);
  const r=await pg.evaluate(()=>window.firstLight?.proof());assert.ok(r,err.join(' | '));assert.equal(r.view,view);assert.equal(r.priorSupportHits,1890);assert.equal(r.priorSeamHits,63);assert.equal(r.priorMaxSeamLip_mm,(await json(crossing+'scene-proof.json')).frames['deck-desktop'].maxSeamLip_mm);
  assert.equal(r.irisClumps,32);assert.equal(r.plantClearanceRays,360);assert.equal(r.sampledTime_s,1.56);assert.ok(r.frozen);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));
  if(key==='stream-desktop'){
   p.motion=await pg.evaluate(()=>{
    const f=window.firstLight,c=document.querySelector('canvas');
    const draw=t=>{f.setTime(t);return c.toDataURL('image/png');};
    const a=draw(1.56),b=draw(5.2),a2=draw(1.56);
    return {firstTime_s:1.56,secondTime_s:5.2,framesDifferWithTime:a!==b,repeatedFrameIsExact:a===a2};
   });
   assert.ok(p.motion.framesDifferWithTime&&p.motion.repeatedFrameIsExact);
  }
  await pg.close();
 }
 if(fullCapture){
  const active=await b.newPage({viewport:{width:640,height:480}}),err=track(active);
  await active.goto(url);await ready(active);
  const time=()=>active.evaluate(()=>window.firstLight?.proof());
  const start=await time();assert.ok(start);
  await active.waitForFunction(t=>window.firstLight.proof().sampledTime_s>t,start.sampledTime_s);
  assert.deepEqual(err,[]);await active.close();
  const pg=await b.newPage({viewport:{width:640,height:480},reducedMotion:'reduce'}),err2=track(pg);
  await pg.goto(url);await ready(pg);
  const before=await pg.evaluate(()=>window.firstLight?.proof());
  await pg.waitForTimeout(140);
  const after=await pg.evaluate(()=>window.firstLight?.proof());
  assert.ok(before.frozen&&before.reducedMotion&&before.sampledTime_s===after.sampledTime_s);assert.deepEqual(err2,[]);
  p.motion.activeClockAdvances=true;p.motion.reducedMotionKeepsTimeFixed=true;await pg.close();
  const prior=await b.newPage({viewport:{width:760,height:505}}),e=track(prior);
  await prior.goto(new URL(crossing+'?view=stream',url).href);await ready(prior);
  const orig=await prior.evaluate(()=>window.crossingProof?.());
  assert.ok(orig&&!await prior.evaluate(()=>!!window.firstLight));assert.equal(orig.floorHits,1890);assert.equal(orig.seamHits,63);assert.deepEqual(e,[]);
  p.unchangedOriginalEntrypoint=true;await prior.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
