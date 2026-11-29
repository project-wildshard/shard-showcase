import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';

const [url='http://127.0.0.1:5356/demos/forge-yard/',out='/tmp/slipwake-ray-proof']=process.argv.slice(2);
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
 await page.locator('#rival').selectOption({label:'Slipwake Ray'});await wait('enemy','WSC-ENM-023');
 await page.locator('#weapon').selectOption('017');await wait('equipped','017');
 const stick=await page.locator('#stick').boundingBox(),input=await page.context().newCDPSession(page);
 const steer=(dx,dz)=>input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:stick.x+stick.width*.5+dx*31,y:stick.y+stick.height*.5+dz*31}]});
 const stop=()=>input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const forward=async range=>{await steer(0,-1);await gap(0,range);await stop();};
 // At stock health, the center is safe; deliberately cross a wing lane once.
 await steer(0,-1);await wait('rayTell','wings');await gap(0,2.72);await stop();
 await steer(.61,0);await page.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX>=.70);
 await stop();
 await page.waitForFunction(()=>Boolean(document.querySelector('#yard').dataset.rayRelease));
 assert.equal(await yard.getAttribute('data-ray-release'),'wings:hit',JSON.stringify(await yard.evaluate(o=>({...o.dataset}))));
 assert.equal(await hp('hero'),103);
 await page.locator('#reset').tap();await waitHp(78);assert.equal(await hp('hero'),120);
 await forward(1.99);await wait('rayTell','wings');await shot('ray-wings');
 await wait('rayRelease','wings:clear');assert.equal(await hp('hero'),120);
 for(const remaining of [48,18]){
  await page.locator('#attack').tap();await waitHp(remaining);
  if(remaining===48)await page.waitForTimeout(1050);
 }
 // The bright center stripe reverses the safe response once at low health.
 await wait('rayTell','keel');
 await steer(1,0);await page.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX>=.93);
 await stop();await shot('ray-keel');
 await wait('pose','Special');await wait('rayRelease','keel:clear');assert.equal(await hp('hero'),120);
 await steer(-.62,0);await page.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX<=.32);await stop();
 await forward(1.45);await page.locator('#attack').tap();
 await wait('outcome','win');await wait('pose','Defeat');
 assert.equal(await hp('enemy'),0);assert.equal(await hp('hero'),120);
 await page.waitForTimeout(400);await shot('ray-defeat');
 await page.locator('#reset').tap();await waitHp(78);
 assert.equal(await hp('hero'),120);assert.equal(await yard.getAttribute('data-ray-release'),null);
 assert.deepEqual(errors,[]);
 writeFileSync(join(out,'proof.json'),JSON.stringify({viewport:[402,874],trustedChromiumTouch:true,confirmedWingDamage:17,wingWakeAvoidedThroughCenter:true,keelWakeAvoidedBySidestep:true,fullHealthVictory:120,resetEnemyHp:78,errors},null,2)+'\n');
}finally{await browser.close();}
