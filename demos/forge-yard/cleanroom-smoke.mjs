import {CLEANROOMS} from './cleanroom-entry.mjs';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const [origin='http://127.0.0.1:5355/demos/forge-yard/',out='/tmp/executioner-cleanrooms',...selectedAttempts]=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const reports=[];
try{
 const models=selectedAttempts.length?selectedAttempts:Object.keys(CLEANROOMS);
 assert(models.every(x=>Object.hasOwn(CLEANROOMS,x)));
 const devices=[['desktop',1024,650,false],['portrait',402,874,true]];
 for(const attempt of models)
 for(const [name,width,height,touch] of devices.filter(x=>!process.env.CLEANROOM_DEVICE||x[0]===process.env.CLEANROOM_DEVICE)){
  const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(95000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const requestedHero=process.env.CLEANROOM_HERO;
  const url=new URL(origin);url.search=new URLSearchParams({study:'executioner',attempt});
  if(requestedHero!=='default')url.searchParams.set('hero',requestedHero??'work-armor');
  const expectedHero=requestedHero==='default'&&process.env.CLEANROOM_SKIN==='furnace'?'base':
   requestedHero==='default'?'work-armor':requestedHero??'work-armor';
  if(process.env.CLEANROOM_SKIN)url.searchParams.set('skin',process.env.CLEANROOM_SKIN);
  if(process.env.CLEANROOM_BATCH)url.searchParams.set('batch',process.env.CLEANROOM_BATCH);
  if(process.env.CLEANROOM_PORTRAIT)url.searchParams.set('portrait',process.env.CLEANROOM_PORTRAIT);
  if(process.env.CLEANROOM_ANGLE)url.searchParams.set('angle',process.env.CLEANROOM_ANGLE);
  if(process.env.CLEANROOM_LIGHT)url.searchParams.set('light',process.env.CLEANROOM_LIGHT);
  const root=p.locator('#yard'),read=()=>root.evaluate(e=>({...e.dataset}));
  const health=async(id)=>+await p.locator('#'+id+'-hp').textContent();
  const waitHp=n=>p.waitForFunction(x=>+document.querySelector('#enemy-hp').textContent===x,n);
  const phase=async(mode)=>p.waitForFunction(s=>document.querySelector('#yard').dataset.bellowsPhase===s,mode);
  const dev=touch?await p.context().newCDPSession(p):null;
  const tap=async(id)=>{
   const r=await p.locator('#'+id).boundingBox();assert(r);
   if(!touch){await p.locator('#'+id).click();return;}
   const touchPoints=[{x:r.x+r.width/2,y:r.y+r.height/2}];
   await dev.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});await dev.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const attack=()=>touch?tap('attack'):p.keyboard.press('Space');
  const baseline=process.env.CLEANROOM_BASELINE;
  if(baseline){
   await p.route('**/executioner-cleanrooms/'+attempt+'/attempt.glb',route=>
    route.fulfill({path:resolve(baseline,attempt+'.glb'),contentType:'model/gltf-binary'}));
  }
  if(process.env.CLEANROOM_TUCK)await p.addInitScript(()=>{
   window.cleanroomTuck={ordinaryMax:0,bellowsMax:0,bellowsFrames:0};
   new MutationObserver(()=>{
    const state=document.querySelector('#yard')?.dataset;
    if(!state||state.mantleForearmTuck===undefined)return;
    const value=+state.mantleForearmTuck;
    if(state.bellowsPhase){
     window.cleanroomTuck.bellowsFrames++;
     window.cleanroomTuck.bellowsMax=Math.max(window.cleanroomTuck.bellowsMax,value);
    }else window.cleanroomTuck.ordinaryMax=Math.max(window.cleanroomTuck.ordinaryMax,value);
   }).observe(document,{subtree:true,attributes:true,attributeFilter:['data-mantle-forearm-tuck']});
  });
  if(process.env.CLEANROOM_BELLOWS_RECOVERY)await p.addInitScript(()=>{
   window.cleanroomBellowsRecovery=null;
   new MutationObserver(()=>{
    const state=document.querySelector('#yard')?.dataset;
    if(state?.bellowsPhase!=='recover')return;
    const time=+state.bellowsTime;
    if(!Number.isFinite(time)||time<(window.cleanroomBellowsRecovery?.time??0))return;
    window.cleanroomBellowsRecovery={time,phase:state.bellowsPhase,
     heroHp:+document.querySelector('#hero-hp')?.textContent};
   }).observe(document,{subtree:true,attributes:true,attributeFilter:['data-bellows-time']});
  });
  if(process.env.CLEANROOM_SKIN==='furnace')await p.addInitScript(()=>{
   window.executionerFurnacePeak=0;
   new MutationObserver(()=>{
    const state=document.querySelector('#yard')?.dataset;
    if(!state?.bellowsPhase)return;
    const seen=+state.furnaceOpen;
    if(Number.isFinite(seen))window.executionerFurnacePeak=Math.max(window.executionerFurnacePeak,seen);
   }).observe(document,{subtree:true,attributes:true,attributeFilter:['data-furnace-open']});
  });
  await p.goto(url.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  const selected=await read();
  assert.equal(selected.state,'ready',errors.join('; '));
  assert.equal(selected.cleanroom,attempt);
  if(process.env.CLEANROOM_SKIN==='furnace')assert.equal(selected.executionerSkin,'furnace');
  assert.equal(selected.heroArmor,expectedHero==='base'?undefined:expectedHero);
  const draw=JSON.parse(selected.executionerDrawGroups??'{}');
  if(process.env.CLEANROOM_BATCH==='forge')assert(draw.removed>=40&&draw.batches>10,JSON.stringify(draw));
  assert.equal(selected.weaponSocket,'grip_R');
  assert.equal(selected.lens,'detail');
  if(process.env.CLEANROOM_ANGLE)assert.equal(new URL(p.url()).searchParams.get('angle'),process.env.CLEANROOM_ANGLE);
  assert.equal(await health('hero'),120);assert.equal(await health('enemy'),57);
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.55);
  const stalk=await read();
  assert.equal(stalk.pose,'move');
  if(process.env.CLEANROOM_MANTLE)assert(+stalk.mantleDrag>.16,'The moving hem must trail its shoulder');
  await p.screenshot({path:out+'/'+attempt+'-'+name+'-stalk.png'});
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.guardWeight>.70);
  const guard=await read();
  if(process.env.CLEANROOM_ANGLE){console.log('camera',guard.framingYaw,stalk.framingYaw);assert(Math.abs(+stalk.framingYaw-1.0996)>.12,'camera must actually differ');}
  assert.equal(guard.pose,'windup');
  await p.screenshot({path:out+'/'+attempt+'-'+name+'-guard.png'});
  // No player movement is required; the rival closes the gap naturally.
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.contact==='hit');
  const start=await read();
  assert(+start.gaitMeters>1.65);assert.equal(await health('hero'),102);
  await attack();await waitHp(38);
  await phase('windup');
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.bellowsTime>=1.012);
  if(touch)await tap('dodge');else await p.keyboard.press('ShiftLeft');
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsResult==='dodged');
  assert.equal(await health('hero'),102);
  assert.equal(+(await read()).guardWeight,0);
  const dodge=await read();assert.equal(dodge.bellowsCount,'1');
  const furnace=process.env.CLEANROOM_SKIN==='furnace';
  if(furnace){
   // The dodge flag can be first observed late in recovery on a slow GPU.
   // Read the largest *rendered* aperture instead of its post-dodge position.
   assert(await p.evaluate(()=>window.executionerFurnacePeak)>.85,'The actual rendered louver must open before the dodge');
   const [radiusX,radiusY]=dodge.ringFraming.split(',').map(Number);
   assert(radiusX>0&&radiusX<.99&&radiusY>0&&radiusY<.99,'Heat ring fits in the rendered viewport');
   for(const d of [stalk,guard,dodge]){
    assert(Math.abs(+d.enemyViewX)<.87&&Math.abs(+d.playerViewX)<.87,'Both fighters stay in the playable view');
   }
  }
  if(process.env.CLEANROOM_MANTLE)assert(+dodge.mantleDrag>.24,'The Bellows release must visibly pull the wool');
  if(attempt==='featured')await p.screenshot({path:out+'/'+attempt+'-'+name+'-bellows.png'});
  await phase('');
  const recovery=process.env.CLEANROOM_BELLOWS_RECOVERY
   ?await p.evaluate(()=>window.cleanroomBellowsRecovery):null;
  if(process.env.CLEANROOM_BELLOWS_RECOVERY){
   assert(recovery?.time>=1.57&&recovery.phase==='recover','Native render skipped the Bellows return');
   assert.equal(recovery.heroHp,102,'The playable dodge must stay clean through recovery');
  }
  const furnacePeak=furnace?await p.evaluate(()=>window.executionerFurnacePeak):0;
  // Subsequent attacks cause ordinary hit reactions and then a full defeat.
  for(const remaining of [19,0]){
   await attack();await waitHp(remaining);
   if(remaining){
    await p.waitForFunction(()=>document.querySelector('#yard').dataset.reactionMode==='hit');
    await p.waitForFunction(()=>!document.querySelector('#yard').dataset.heroStrikePhase);
   }
  }
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.reactionHeadY<1.23);
  await p.screenshot({path:out+'/'+attempt+'-'+name+'-defeat.png'});
  await p.waitForFunction(()=>!document.querySelector('#win').hidden);
  const end=await read();assert.equal(+end.guardWeight,0);assert.equal(end.reactionMode,'defeat');assert.equal(end.bellowsCount,'1');
  if(process.env.CLEANROOM_MANTLE)assert.equal(+end.mantleDrag,0,'The grounded fall keeps the fitted cloth pose');
  const survived=await health('hero');assert(survived>0);
  await tap('reset');
  await waitHp(57);assert.equal(await health('hero'),120);
  const reset=await read();assert.equal(reset.bellowsCount,'0');
  assert(await p.locator('#win').evaluate(o=>o.hidden));assert.deepEqual(errors,[]);
  const tuck=process.env.CLEANROOM_TUCK?await p.evaluate(()=>window.cleanroomTuck):null;
  if(tuck){
   assert(tuck.ordinaryMax>.85,'Actual ordinary strike must use the fold relief');
   assert(tuck.bellowsFrames>0&&tuck.bellowsMax===0,'Bellows uses no ordinary strike collar lift');
   assert.equal(+end.mantleForearmTuck,0,'The resting fall keeps the original shoulder contact');
  }
  reports.push({attempt,name,drawGroups:draw,...(furnace?{silhouetteSeparation:+Math.abs(+dodge.enemyViewX-+dodge.playerViewX).toFixed(3),castingShutters:+furnacePeak.toFixed(4),guardEnemyPixels:+guard.enemyModelHeightPx,heatRingFraming:dodge.ringFraming}:{}),...(tuck?{forearmTuck:tuck}:{}),...(recovery?{bellowsRecovery:recovery}:{}),viewport:[width,height],trustedChromiumTouch:touch,stalkShotMeters:+stalk.gaitMeters,normalGuardWeight:+guard.guardWeight,guardReleasedAtSpecial:true,approachMeters:+start.gaitMeters,standingNormalStrikeHp:102,timedSpecialDodgeHp:102,defeatHeroHp:survived,defeatHeadM:+end.reactionHeadY,resetEnemyHp:57,resetHeroHp:120,...(process.env.CLEANROOM_MANTLE?{mantleAtStalk:+stalk.mantleDrag,mantleAtBellows:+dodge.mantleDrag,mantleOnFloor:+end.mantleDrag}:{})});
  writeFileSync(out+'/results.partial.json',JSON.stringify(reports,null,2)+'\n');
  await p.close();
 }
 console.log(JSON.stringify({localOnly:true,noCheats:true,results:reports},null,2));
}finally{await browser.close();}
