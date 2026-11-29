import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [url='http://127.0.0.1:5356/demos/forge-yard/',out='/tmp/lockkeeper']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try {
 const p=await browser.newPage({viewport:{width:402,height:874},hasTouch:true,isMobile:true,deviceScaleFactor:1});
 p.setDefaultTimeout(18000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const yard=p.locator('#yard'),hp=async a=>Number(await p.locator('#'+a+'-hp').textContent());
 const wait=(key,val)=>p.waitForFunction(([k,v])=>document.querySelector('#yard').dataset[k]===v,[key,val],{timeout:25000});
 const distance=(min,max)=>p.waitForFunction(([min,max])=>{
  const d=document.querySelector('#yard').dataset,r=Math.hypot(d.enemyX-d.playerX,d.enemyZ-d.playerZ);
  return r>=min&&r<=max;
 },[min,max],{timeout:20000});
 await p.goto(url);await wait('state','ready');
 const hero=new URL(url).searchParams.get('hero');
 assert.equal(await yard.getAttribute('data-hero-armor'),hero);
 assert.equal(await yard.getAttribute('data-weapon-socket'),'grip_R');
 await p.locator('#rival').selectOption({label:'Bronze Lockkeeper'});
 await wait('enemy','WSC-ENM-021');
 await p.locator('#weapon').selectOption('017');await wait('equipped','017');
 const stick=await p.locator('#stick').boundingBox(),touch=await p.context().newCDPSession(p);
 const steer=(dx,dz)=>touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:stick.x+stick.width/2+dx*32,y:stick.y+stick.height/2+dz*32}]});
 const release=()=>touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const approach=async()=>{await steer(0,-1);await distance(0,1.91);await release();};
 const shoot=name=>p.screenshot({path:join(out,name+'.png')});
 // Let the locked lane initiate, then cross the edge with the phone stick.
 await approach();await wait('lockTell','gate');
 await steer(-1,0);await p.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX<=-.9,null,{timeout:12000});await release();
 await shoot('lockkeeper-gate');
 await wait('lockRelease','gate:clear');assert.equal(await hp('hero'),120);
 await wait('counterOpen','1');console.log('gate avoided');
 await p.locator('#attack').tap();
 await shoot('lockkeeper-open');
 await p.waitForFunction(()=>+document.querySelector('#enemy-hp').textContent===36);
 // This first 41-damage counter puts the rival below half. Back out of the
 // pressure ring before the discharge and let it spend its one special.
 await wait('lockTell','vent');console.log('first counter');
 const d=await yard.evaluate(el=>el.dataset);
 const ax=d.playerX-d.enemyX,az=d.playerZ-d.enemyZ,dist=Math.hypot(ax,az);
 await steer(ax/dist,az/dist);await distance(2.50,8);await release();await shoot('lockkeeper-vent');
 await wait('pose','Special');await wait('lockRelease','vent:clear');assert.equal(await hp('hero'),120);console.log('vent avoided');
 // Return during recovery and finish it. Other than picker/reset, all actions
 // are normal on-screen input; no combat-state hooks.
 const a=await yard.evaluate(el=>el.dataset),dx=a.enemyX-a.playerX,dz=a.enemyZ-a.playerZ,n=Math.hypot(dx,dz);
 await steer(dx/n,dz/n);await distance(0,1.9);await release();
 await wait('counterOpen','1');await p.locator('#attack').tap();
 await wait('outcome','win');assert.equal(await hp('enemy'),0);await wait('pose','Defeat');
 const victory=await hp('hero');
 await p.waitForTimeout(550);await shoot('lockkeeper-win');
 await p.locator('#reset').tap();
 await p.waitForFunction(()=>+document.querySelector('#enemy-hp').textContent===77);
 assert.equal(await hp('hero'),120);assert.equal(await yard.getAttribute('data-lock-release'),null);
 assert.deepEqual(errors,[]);
 writeFileSync(join(out,'proof.json'),JSON.stringify({viewport:[402,874],trustedChromiumTouch:true,...(hero?{hero,weaponSocket:'grip_R'}:{}),gateAvoided:true,ventAvoided:true,firstCounterDamage:41,victory,defeatAndReset:true,errors},null,2)+'\n');
} finally {await browser.close();}
