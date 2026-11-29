import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';

const [root='http://127.0.0.1:5355/demos/forge-yard/',out='/tmp/walker-work-armor']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const results=[];
 for(const [view,w,h,touch] of [['desktop',1024,650,false],['portrait',402,874,true]].filter(x=>!process.env.WALKER_VIEW||x[0]===process.env.WALKER_VIEW))
 for(const hero of (process.env.WALKER_KITS??'base,work-armor').split(',')){
  const p=await b.newPage({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(90000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const u=new URL(root);u.search=new URLSearchParams({study:'executioner',hero});
  if(process.env.WALKER_ATTEMPT)u.searchParams.set('attempt',process.env.WALKER_ATTEMPT);
  const stage=p.locator('#yard');
  const read=()=>stage.evaluate(o=>({...o.dataset}));
  await p.goto(u.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  const selected=await read();
  assert.equal(selected.state,'ready',errors.join('; '));assert.equal(selected.weaponSocket,'grip_R');
  assert.equal(selected.heroArmor,hero==='base'?undefined:hero);
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.63);
  const pose=await read();
  await p.screenshot({path:out+'/'+view+'-'+hero+'.png'});
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.contact==='hit');
  assert.equal(+await p.locator('#hero-hp').textContent(),102);
  if(touch)await p.locator('#attack').tap();else await p.keyboard.press('Space');
  await p.waitForFunction(()=>+document.querySelector('#enemy-hp').textContent===38);
  assert.deepEqual(errors,[]);
  results.push({view,viewport:[w,h],hero,touch,socket:selected.weaponSocket,approachMeters:+pose.gaitMeters,standingHit:102,walkerStrikeDamage:19});
  await p.close();
 }
 console.log(JSON.stringify({local:true,results},null,2));
}finally{await b.close();}
