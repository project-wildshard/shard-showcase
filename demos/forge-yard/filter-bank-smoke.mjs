import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
const [url='http://127.0.0.1:5356/demos/forge-yard/',out='/tmp/forge-filter-proof']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const results=[];
try {
 for(const mode of ['foundry','breakwater','missing']){
  const page=await browser.newPage({viewport:{width:402,height:874},hasTouch:true,isMobile:true,deviceScaleFactor:1});
  const errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.url().includes('/art/props/forge-filter-bank/'))requests.push({file:new URL(r.url()).pathname.split('/').pop(),status:r.status()});});
  if(mode==='missing')await page.route('**/duplex-strainer.glb',r=>r.abort());
  await page.goto(url+(mode==='breakwater'?'?arena=breakwater':''));
  const wait=(fn,arg)=>page.waitForFunction(fn,arg,{timeout:23000});
  await wait(()=>document.querySelector('#yard').dataset.state==='ready');
  const yard=page.locator('#yard');
  const d=await yard.evaluate(el=>el.dataset);
  assert.equal(d.sceneCover,'4');
  assert.equal(d.filterFixtures,mode==='foundry'?'2':mode==='missing'?'unavailable':undefined);
  let damage=null;
  if(mode==='foundry'){
   assert.deepEqual(requests.sort((a,b)=>a.file.localeCompare(b.file)),[
    {file:'duplex-strainer.glb',status:200},{file:'gauge-manifold.glb',status:200}]);
   const stick=await page.locator('#stick').boundingBox(),cdp=await page.context().newCDPSession(page);
   const steer=(x,y)=>cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{
    x:stick.x+stick.width/2+32*x,y:stick.y+stick.height/2+32*y}]});
   const stop=()=>cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const hp=async()=>+await page.locator('#enemy-hp').textContent();
   await steer(0,-1);
   await wait(()=>{const d=document.querySelector('#yard').dataset;return Math.hypot(d.enemyX-d.playerX,d.enemyZ-d.playerZ)<1.82;});
   await stop();
   const before=await hp();await page.locator('#attack').tap();
   await wait(h=>+document.querySelector('#enemy-hp').textContent<h,before);
   damage=before-await hp();assert.equal(damage,19);
   await page.screenshot({path:out+'/combat.png'});
   await steer(.32,-.96);await wait(()=>+document.querySelector('#yard').dataset.playerZ< -5.70);
   await stop();await page.waitForTimeout(400);await page.screenshot({path:out+'/maintenance-wall.png'});
  }
  if(mode==='breakwater')assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  results.push({mode,fixtures:d.filterFixtures??0,cover:+d.sceneCover,damage,errors});
  await page.close();
 }
 writeFileSync(out+'/browser.json',JSON.stringify({viewport:[402,874],trustedTouch:true,results},null,2)+'\n');
}finally{await browser.close();}
