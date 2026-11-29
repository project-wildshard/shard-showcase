import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const [url='http://127.0.0.1:5361/demos/forge-yard/',out='/tmp/dock-refits',original]=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const args=['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args});
const result=[];
try{
 for(const [rival,id,slug] of [['1','WSC-ENM-002','skitter'],['2','WSC-ENM-003','wasp']])
 for(const mode of original?['before','after']:['after']){
  const p=await browser.newPage({viewport:{width:402,height:874},hasTouch:true,isMobile:true,deviceScaleFactor:1});
  p.setDefaultTimeout(55000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  if(mode==='before')await p.route('**/dock-enemies/'+slug+'.glb',r=>r.fulfill({path:resolve(original,slug+'.glb'),contentType:'model/gltf-binary'}));
  const wait=(f,a)=>p.waitForFunction(f,a);
  await p.goto(url);
  await wait(()=>document.querySelector('#yard').dataset.state==='ready');
  await p.locator('#weapon').selectOption('017');
  await wait(()=>document.querySelector('#yard').dataset.equipped==='017');
  await p.locator('#rival').selectOption(rival);
  await wait(x=>document.querySelector('#yard').dataset.enemy===x,id);
  const state=()=>p.locator('#yard').evaluate(o=>o.dataset);
  const {x,y,width:w,height:h}=await p.locator('#stick').boundingBox();
  const dev=await p.context().newCDPSession(p);
  const steer=(dx,dz)=>dev.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+w/2+dx*31,y:y+h/2+dz*31}]});
  const release=()=>dev.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await steer(0,-1);
  await wait(()=>+document.querySelector('#yard').dataset.playerZ<3.15);
  await release();
  const poses=new Set();
  await p.locator('#yard').evaluate(o=>{
   window.poses=new Set();
   new MutationObserver(()=>window.poses.add(o.dataset.pose)).observe(o,{attributes:true,attributeFilter:['data-pose']});
  });
  for(let n=0;n<22;n++){
   const d=await state();poses.add(d.pose);
   if(d.outcome==='win')break;
   assert.notEqual(d.outcome,'loss',slug);
   const dx=d.enemyX-d.playerX,dz=d.enemyZ-d.playerZ,dist=Math.hypot(dx,dz);
   if(dist>2.05){
    await steer(dx/dist,dz/dist);
    await p.waitForTimeout(Math.min(550,Math.max(192,(dist-1.62)*210)));
    await release();
   }else{
    if(!poses.has('framed')){
     await p.screenshot({path:resolve(out,slug+'-'+mode+'.png')});
     poses.add('framed');
    }
    await p.locator('#attack').tap();
    await p.waitForTimeout(1140);
   }
  }
  const d=await state();
  assert.equal(d.outcome,'win',slug+' was not defeated');
  assert.equal(d.pose,'Defeat');
  assert.equal(+await p.locator('#enemy-hp').textContent(),0);
  const actual=await p.evaluate(()=>Array.from(window.poses));
  assert.deepEqual(errors,[]);
  const hp=+await p.locator('#hero-hp').textContent();
  await p.locator('#reset').tap();
  await wait(()=>+document.querySelector('#enemy-hp').textContent>0);
  result.push({id,slug,mode,heroHpAtVictory:hp,sampledPoses:actual,defeatAndReset:true});
  writeFileSync(resolve(out,'results.partial.json'),JSON.stringify(result,null,2)+'\n');
  await p.close();
 }
 console.log(JSON.stringify({localOnly:true,viewport:[402,874],trustedChromiumTouch:true,result},null,2));
}finally{await browser.close();}
