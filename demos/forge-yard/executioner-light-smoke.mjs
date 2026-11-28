import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-light']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const results=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]]){
  const modes=[];
  for(const furnace of [false,true]){
   const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
   p.setDefaultTimeout(75000);
   const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text());});
   const u=new URL(origin);
   for(const [k,v] of [['opponent','executioner'],['costume','glove'],['recovery','step'],['gait','stalk'],
     ['reaction','play'],['face','cowl'],['turn','step'],['special','bellows'],['boots','forge']])u.searchParams.set(k,v);
   if(furnace)u.searchParams.set('light','furnace');
   await p.goto(u.href);
   await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
   const yard=p.locator('#yard'),read=()=>yard.evaluate(e=>({...e.dataset}));
   assert.equal((await read()).state,'ready',err.join('; '));
   assert.equal((await read()).lightStudy,furnace?'furnace':undefined);
   if(furnace)await p.waitForFunction(()=>document.querySelector('#yard').dataset.actorShadowMap==='ready');
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.46);
   const attack=p.locator('#attack');
   if(touch){
    const r=await attack.boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
   }else await p.keyboard.press('Space');
   await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsPhase==='windup');
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.bellowsTime>.62);
   const d=await read();
   assert.equal(+await p.locator('#hero-hp').textContent(),120);
   assert.equal(+await p.locator('#enemy-hp').textContent(),38);
   assert(+d.bellowsTime<1.2);
   await p.screenshot({path:`${out}/${name}-${furnace?'furnace':'flat'}.png`});
   await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsResult==='hit');
   assert.equal(+await p.locator('#hero-hp').textContent(),94);
   assert.deepEqual(err,[]);
   modes.push({light:furnace?'furnace':'default',shadowMap:d.actorShadowMap??null,hero:[+d.playerX,+d.playerZ],
    rival:[+d.enemyX,+d.enemyZ],windupSeconds:+d.bellowsTime,healthAfterPulse:94});
   await p.close();
  }
  assert(Math.abs(modes[1].rival[1]-modes[0].rival[1])<.08);
  results.push({viewport:[width,height],trustedTouch:touch,modes});
 }
 console.log(JSON.stringify({actualWebGL:true,sameArenaAndOutfit:true,production:false,results},null,2));
}finally{await b.close();}
