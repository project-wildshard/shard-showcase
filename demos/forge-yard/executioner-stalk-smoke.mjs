import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-stalk']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const readings=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(75000);
  await p.addInitScript(()=>{
   globalThis.motionSamples=[];
   function read(){
    const d=document.querySelector('#yard')?.dataset;
    if(d?.gait==='stalk'&&globalThis.motionSamples.length<900){
     const {pose,gaitPhase,gaitBlend,gaitFeet,gaitMeters,enemyZ,playerZ,strikeTime,attackClipTime,contact}=d;
     globalThis.motionSamples.push({pose,gaitPhase,gaitBlend,gaitFeet,gaitMeters,enemyZ,playerZ,strikeTime,attackClipTime,contact});
    }
    requestAnimationFrame(read);
   }
   requestAnimationFrame(read);
  });
  const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text());});
  const dest=new URL(origin);
  for(const [k,v] of [['opponent','executioner'],['recovery','step'],['costume','glove'],['gait','stalk']])dest.searchParams.set(k,v);
  await p.goto(dest.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  assert.equal(await p.locator('#yard').getAttribute('data-state'),'ready');
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.40);
  await p.screenshot({path:`${out}/${name}-approach.png`});
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.contact==='hit');
  assert.equal(+await p.locator('#hero-hp').textContent(),102);
  await p.waitForFunction(()=>globalThis.motionSamples.some(x=>x.contact==='hit'));
  const rows=await p.evaluate(()=>globalThis.motionSamples);
  const moving=rows.filter(r=>r.pose==='move'&&+r.gaitBlend>=.9999&&r.gaitFeet);
  const d=Math.max(...moving.map(r=>+r.gaitMeters));
  assert(d>1.65&&d<2.1);
  const feet={};
  for(const [i,offset] of [[0,.5],[1,0]]){
   const groups=new Map();
   for(const row of moving){
    const phase=+row.gaitMeters/1.152+offset,cycle=Math.floor(phase),u=phase%1;
    if(u<.09||u>.50)continue;
    if(!groups.has(cycle))groups.set(cycle,[]);
    const xyz=row.gaitFeet.split(';')[i].split(',').map(Number);
    groups.get(cycle).push(xyz[2]);
   }
   const measured=[...groups.values()].filter(g=>g.length>2)
     .map(g=>({samples:g.length,driftM:Math.max(...g)-Math.min(...g)}));
   assert(measured.length>0);
   feet[i?'R':'L']=measured;
   for(const m of measured)assert(m.driftM<.012,JSON.stringify({name,feet}));
  }
  const hit=rows.find(r=>r.contact==='hit');
  assert(hit&&+hit.attackClipTime>=41/30-.001,JSON.stringify(hit));
  const pointer=t=>p.locator('#'+t).boundingBox();
  const cd=touch?await p.context().newCDPSession(p):null;
  const tap=async({x,y,width,height})=>{
   const touchPoints=[{x:x+width/2,y:y+height/2}];
   await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});
   await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const dodge=touch?await pointer('dodge'):null;
  if(touch)await tap(await pointer('reset'));else await p.locator('#reset').click();
  await p.evaluate(()=>document.activeElement.blur());
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.strikeTime>=1.12);
  if(touch)await tap(dodge);else await p.keyboard.press('ShiftLeft');
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.contactCount==='1');
  assert.equal(await p.locator('#yard').getAttribute('data-contact'),'dodged');
  assert.equal(+await p.locator('#hero-hp').textContent(),120);
  await p.screenshot({path:`${out}/${name}-dodge.png`});
  assert.deepEqual(err,[]);
  readings.push({name,viewport:[width,height],stoodStill:true,distanceAtFullBlendM:d,stanceWorldFootZ:feet,
    hitClipSeconds:+hit.attackClipTime,standingHealth:102,dodgeHealth:120});
  await p.close();
 }
 const page=await b.newPage();
 await page.goto(origin);
 await page.waitForFunction(()=>document.querySelector('#yard').dataset.state==='ready');
 assert.equal(await page.locator('#yard').getAttribute('data-enemy'),'WSC-ENM-001');
 console.log(JSON.stringify({optionalChase:true,defaultUnchanged:true,readings,production:false},null,2));
}finally{await b.close();}
