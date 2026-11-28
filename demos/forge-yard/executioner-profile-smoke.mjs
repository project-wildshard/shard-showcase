import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5355/demos/forge-yard/',out='/tmp/executioner-full-loop']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const reports=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(95000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const url=new URL(origin);url.search='?study=executioner';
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
  await p.goto(url.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  const selected=await read();
  assert.equal(selected.state,'ready',errors.join('; '));
  assert.equal(selected.gazeStudy,'lead');
  assert.equal(selected.clothStudy,'tailored');
  assert.equal(selected.guardStudy,'closed');
  assert.equal(selected.hoodStudy,'seamed');
  assert.equal(selected.legStudy,'forged');
  assert.equal(selected.apronStudy,'settled');
  assert.equal(selected.finishStudy,'tempered');
  assert(+selected.finishPlates===12);
  assert.equal(+selected.authoredRims,2);
  assert.equal(selected.enamelStudy,'fired');
  assert.equal(selected.mailStudy,'links');
  assert.equal(selected.lens,'detail');
  assert.equal(selected.shoulderStudy,'draped');
  assert.equal(await health('hero'),120);assert.equal(await health('enemy'),57);
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.55);
  const stalk=await read();
  assert.equal(stalk.pose,'move');
  await p.screenshot({path:out+'/'+name+'-stalk.png'});
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.guardWeight>.70);
  const guard=await read();
  assert.equal(guard.pose,'windup');
  await p.screenshot({path:out+'/'+name+'-guard.png'});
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
  await phase('');
  // Subsequent attacks cause ordinary hit reactions and then a full defeat.
  for(const remaining of [19,0]){
   await attack();await waitHp(remaining);
   if(remaining){
    await p.waitForFunction(()=>document.querySelector('#yard').dataset.reactionMode==='hit');
    await p.waitForFunction(()=>!document.querySelector('#yard').dataset.heroStrikePhase);
   }
  }
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.reactionHeadY<1.23);
  await p.screenshot({path:out+'/'+name+'-defeat.png'});
  await p.waitForFunction(()=>!document.querySelector('#win').hidden);
  const end=await read();assert.equal(+end.guardWeight,0);assert.equal(end.reactionMode,'defeat');assert.equal(end.bellowsCount,'1');
  const survived=await health('hero');assert(survived>0);
  await tap('reset');
  await waitHp(57);assert.equal(await health('hero'),120);
  const reset=await read();assert.equal(reset.bellowsCount,'0');
  assert(await p.locator('#win').evaluate(o=>o.hidden));assert.deepEqual(errors,[]);
  reports.push({name,viewport:[width,height],trustedChromiumTouch:touch,forgedLegsChosen:true,finishedPlates:+selected.finishPlates,authoredRims:+selected.authoredRims,firedEnamel:true,fullMail:true,stalkShotMeters:+stalk.gaitMeters,normalGuardWeight:+guard.guardWeight,guardReleasedAtSpecial:true,approachMeters:+start.gaitMeters,standingNormalStrikeHp:102,timedSpecialDodgeHp:102,defeatHeroHp:survived,defeatHeadM:+end.reactionHeadY,resetEnemyHp:57,resetHeroHp:120});
  await p.close();
 }
 console.log(JSON.stringify({localOnly:true,noCheats:true,results:reports},null,2));
}finally{await browser.close();}
