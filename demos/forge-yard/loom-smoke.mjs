import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';

const [url='http://127.0.0.1:5356/demos/forge-yard/',out='/tmp/cinder-loom-proof']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const page=await browser.newPage({viewport:{width:402,height:874},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 page.setDefaultTimeout(25000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const yard=page.locator('#yard'),wait=(k,v)=>page.waitForFunction(([k,v])=>document.querySelector('#yard').dataset[k]===v,[k,v]);
 const hp=async who=>Number(await page.locator('#'+who+'-hp').textContent());
 const waitHp=n=>page.waitForFunction(n=>+document.querySelector('#enemy-hp').textContent===n,n);
 const gap=(from,to)=>page.waitForFunction(([a,b])=>{
  const k=document.querySelector('#yard').dataset,d=Math.hypot(k.enemyX-k.playerX,k.enemyZ-k.playerZ);
  return a<=d&&d<=b;
 },[from,to]);
 const shot=name=>page.screenshot({path:join(out,name+'.png')});
 await page.goto(url);await wait('state','ready');
 await page.locator('#rival').selectOption({label:'Cinder Loom'});await wait('enemy','WSC-ENM-022');
 await page.locator('#weapon').selectOption('017');await wait('equipped','017');
 const stick=await page.locator('#stick').boundingBox(),input=await page.context().newCDPSession(page);
 const steer=(dx,dz)=>input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:stick.x+stick.width*.5+dx*31,y:stick.y+stick.height*.5+dz*31}]});
 const stop=()=>input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const forward=async range=>{await steer(0,-1);await gap(0,range);await stop();};
 // First show the hazard is live, not just a decal. Then reset before the run.
 await forward(2.15);await wait('loomRelease','ring:hit');assert.equal(await hp('hero'),102);
 await page.locator('#reset').tap();await waitHp(74);assert.equal(await hp('hero'),120);
 await forward(2.20);await wait('loomTell','ring');
 await forward(1.08);await shot('loom-annulus');
 await wait('loomRelease','ring:clear');assert.equal(await hp('hero'),120);
 for(const remaining of [44,14]){
  await page.locator('#attack').tap();await waitHp(remaining);
  if(remaining===44)await page.waitForTimeout(1050);
 }
 // Usual tactic is now wrong: the first move below half health hits the center.
 await wait('loomTell','core');
 await steer(0,1);await gap(2.19,3.25);await stop();await shot('loom-core');
 await wait('pose','Special');await wait('loomRelease','core:clear');assert.equal(await hp('hero'),120);
 await forward(1.13);
 await page.locator('#attack').tap();await wait('outcome','win');await wait('pose','Defeat');
 assert.equal(await hp('enemy'),0);assert.equal(await hp('hero'),120);
 await page.waitForTimeout(400);await shot('loom-defeat');
 await page.locator('#reset').tap();await waitHp(74);
 assert.equal(await hp('hero'),120);assert.equal(await yard.getAttribute('data-loom-release'),null);
 assert.deepEqual(errors,[]);
 writeFileSync(join(out,'proof.json'),JSON.stringify({viewport:[402,874],trustedChromiumTouch:true,confirmedRingDamage:18,ringAvoidedFromInside:true,specialAvoidedFromOutside:true,fullHealthVictory:120,resetEnemyHp:74,errors},null,2)+'\n');
}finally{await browser.close();}
