import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-bellows']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const runs=[];
try{
 for(const [mode,width,height,touch] of [['hit',1024,650,false],['miss',1024,650,false],['dodged',402,874,true]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(65000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const u=new URL(origin);
  for(const [k,v] of [['opponent','executioner'],['costume','glove'],['recovery','step'],['gait','stalk'],['reaction','play'],
   ['face','cowl'],['turn','step'],['special','bellows']])u.searchParams.set(k,v);
  await p.goto(u.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  const yard=p.locator('#yard');
  assert.equal(await yard.getAttribute('data-state'),'ready');
  assert.equal(await yard.getAttribute('data-special-study'),'bellows');
  const boots=u.searchParams.get('boots')==='forge'?'forge':null;
  assert.equal(await yard.getAttribute('data-boots'),boots);
  const coat=boots&&u.searchParams.get('coat')==='oxide'?'oxide':null;
  assert.equal(await yard.getAttribute('data-coat-study'),coat);
  const visor=coat&&u.searchParams.get('visor')==='gill'?'gill':null;
  assert.equal(await yard.getAttribute('data-visor-study'),visor);
  const motion=visor&&u.searchParams.get('motion')==='weighted'?'weighted':null;
  assert.equal(await yard.getAttribute('data-bellows-motion'),motion);
  const shoulder=motion&&u.searchParams.get('shoulder')==='draped'?'draped':null;
  assert.equal(await yard.getAttribute('data-shoulder-study'),shoulder);
  const cdp=touch?await p.context().newCDPSession(p):null;
  const tap=async({x,y,width,height})=>{
   const touchPoints=[{x:x+width/2,y:y+height/2}];
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const attack=touch?await p.locator('#attack').boundingBox():null;
  const dodge=touch?await p.locator('#dodge').boundingBox():null;
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.46);
  if(touch)await tap(attack);else await p.keyboard.press('Space');
  await p.waitForFunction(()=>+document.querySelector('#enemy-hp').textContent===38);
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsPhase==='windup');
  assert.equal(+await p.locator('#hero-hp').textContent(),120);
  if(mode==='hit'){
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.bellowsTime>.62);
   await p.screenshot({path:`${out}/windup.png`});
  }
  if(mode==='miss'){
   await p.keyboard.down('a');
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX<-1.57);
   await p.keyboard.up('a');
  }
  if(mode==='dodged'){
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.bellowsTime>=1.015);
   await tap(dodge);
  }
  await p.waitForFunction(()=>!!document.querySelector('#yard').dataset.bellowsResult);
  const result=await yard.getAttribute('data-bellows-result');
  const hp=+await p.locator('#hero-hp').textContent();
  assert.equal(result,mode);
  assert.equal(hp,mode==='hit'?94:120);
  assert.equal(await yard.getAttribute('data-bellows-count'),'1');
  assert.deepEqual(errors,[]);
  if(mode!=='miss')await p.screenshot({path:`${out}/${mode}.png`});
  runs.push({boots:boots??'previous',coat,visor,motion,shoulder,viewport:[width,height],trustedTouch:touch,result,health:hp});
  await p.close();
 }
 const q=await b.newPage();await q.goto(origin);
 await q.waitForFunction(()=>document.querySelector('#yard').dataset.state==='ready');
 assert.equal(await q.locator('#yard').getAttribute('data-enemy'),'WSC-ENM-001');
 assert.equal(await q.locator('#yard').getAttribute('data-special-study'),null);
 console.log(JSON.stringify({production:false,optional:true,defaultUnchanged:true,runs},null,2));
}finally{await b.close();}
