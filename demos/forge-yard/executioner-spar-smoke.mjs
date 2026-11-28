import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [url='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-spar']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const reports=[];
try{
 for(const [label,width,height,touch] of [['desktop',1280,720,false],['portrait',402,874,true]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(75000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const dest=new URL(url);dest.searchParams.set('opponent','executioner');
  const returning=dest.searchParams.get('recovery')==='step';
  await p.goto(dest.href);console.error(label,'loaded');
  const yard=p.locator('#yard'),state=()=>yard.evaluate(o=>({...o.dataset}));
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  assert.equal((await state()).state,'ready');
  assert.equal((await state()).spar,'executioner');
  assert.equal((await state()).recovery,returning?'step':'planted');
  const variant=dest.searchParams.get('costume');
  const costume=returning&&['split','glove'].includes(variant)?variant:undefined;
  assert.equal((await state()).costume,costume);console.error(label,'ready');
  const tap=async id=>{
   const r=await p.locator(id).boundingBox();
   assert(r,`Expected visible ${id}`);
   await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
  };
  const reset=async()=>touch?tap('#reset'):p.locator('#reset').click();
  const cdp=touch?await p.context().newCDPSession(p):null;
  const approach=async()=>{
   await p.evaluate(()=>document.activeElement.blur());
   if(touch){
    const r=await p.locator('#stick').boundingBox();
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2-30}]});
   }else await p.keyboard.down('w');
   await p.waitForFunction(()=>document.querySelector('#yard').dataset.pose==='windup',null,{polling:'raf'});
   if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   else await p.keyboard.up('w');
  };
  const waitPose=async(t)=>p.waitForFunction(v=>+document.querySelector('#yard').dataset.strikeTime>=v,t,{polling:'raf'});
  const hp=async id=>Number(await p.locator(id).textContent());
  await approach();console.error(label,'in range');assert.equal(await hp('#hero-hp'),120);
  await waitPose(.70);await p.screenshot({path:`${out}/${label}-tell.png`});
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.contact==='hit');
  assert.equal(await hp('#hero-hp'),102);console.error(label,'hit');
  assert.equal((await state()).contactCount,'1');
  await p.screenshot({path:`${out}/${label}-land.png`});
  if(returning){
   await waitPose(2.57);
   assert.equal((await state()).pose,'recover');
   await p.screenshot({path:`${out}/${label}-return.png`});
  }
  await reset();
  await approach();
  const dodgeButton=touch?await p.locator('#dodge').boundingBox():null;
  await waitPose(touch?1.12:1.23);
  if(touch){
   assert(dodgeButton);
   const {x,y,width,height}=dodgeButton;
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+width/2,y:y+height/2}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else await p.keyboard.press('ShiftLeft');
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.contactCount==='1');
  assert.equal((await state()).contact,'dodged');console.error(label,'dodged');
  assert.equal(await hp('#hero-hp'),120);
  assert.equal((await state()).contactCount,'1');
  await p.screenshot({path:`${out}/${label}-dodge.png`});
  await reset();await approach();
  for(let i=0;i<3;i++){
   const before=await hp('#enemy-hp');
   if(touch)await tap('#attack');else await p.locator('#attack').click();
   await p.waitForFunction(n=>+document.querySelector('#enemy-hp').textContent<n,before);
   if(i<2)await p.waitForFunction(()=>!document.querySelector('#yard').dataset.heroStrikePhase);
  }
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.outcome==='win');
  const done=await state();console.error(label,'win');
  assert.equal(done.enemy,'foundry-executioner-study');
  assert.deepEqual(errors,[]);
  reports.push({viewport:[width,height],trustedTouch:touch,plantedOpponent:true,
   standingDamage:18,dodgeHealth:120,victory:true,costume:costume??'original',sourcePose:returning?'Executioner Planted Strike and Return':'Executioner Planted Strike',camera:'Forge Duel fit, 63-degree local spar axis'});
  await p.close();
 }
 const p=await b.newPage();await p.goto(url);
 await p.waitForFunction(()=>document.querySelector('#yard').dataset.state==='ready');
 assert.equal(await p.locator('#yard').getAttribute('data-enemy'),'WSC-ENM-001');
 assert.equal(await p.locator('#yard').getAttribute('data-spar'),null);
 console.log(JSON.stringify({opponentOptInOnly:true,publishedGame:false,runs:reports},null,2));
}finally{await b.close();}
