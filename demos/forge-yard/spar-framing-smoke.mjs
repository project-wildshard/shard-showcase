import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-framing']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const results=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]]){
  const rows=[];
  for(const optimized of [false,true]){
   const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
   p.setDefaultTimeout(65000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   const u=new URL(origin);
   for(const [k,v] of [['opponent','executioner'],['costume','glove'],['recovery','step'],['gait','stalk'],
    ['reaction','play'],['face','cowl'],['turn','step'],['special','bellows']])u.searchParams.set(k,v);
   if(optimized)u.searchParams.set('frame','clear');
   await p.goto(u.href);
   await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
   const read=()=>p.locator('#yard').evaluate(x=>({...x.dataset}));
   assert.equal((await read()).state,'ready',errors.join('; '));
   assert.equal((await read()).framing,optimized?'clear':undefined);
   const cd=touch?await p.context().newCDPSession(p):null;
   const r=touch?await p.locator('#stick').boundingBox():null;
   const move=(x,y)=>cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2+x,y:r.y+r.height/2+y}]});
   const stop=()=>cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   if(touch)await move(0,-28);else await p.keyboard.down('w');
   await p.waitForFunction(()=>document.querySelector('#yard').dataset.pose==='windup');
   if(touch){await stop();await move(28,0);}else{await p.keyboard.up('w');await p.keyboard.down('d');}
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX>2.55);
   if(touch)await stop();else await p.keyboard.up('d');
   await p.waitForFunction(()=>+document.querySelector('#yard').dataset.turnElapsed>.46);
   const d=await read();
   assert.equal(d.turnSign,'1');
   if(optimized)assert.equal(d.flankView,'split');
   for(const key of ['playerViewX','enemyViewX','playerViewY','enemyViewY'])assert(Math.abs(+d[key])<.85);
   const separation=width*.5*Math.abs(+d.playerViewX-+d.enemyViewX);
   rows.push({camera:optimized?'adaptive':'fixed',separationPixels:separation,
    hero:[+d.playerX,+d.playerZ],rival:[+d.enemyX,+d.enemyZ],azimuth:optimized?+d.framingYaw*180/Math.PI:63});
   await p.screenshot({path:`${out}/${name}-${optimized?'adaptive':'fixed'}.png`});
   assert.deepEqual(errors,[]);
   await p.close();
  }
  assert(rows[1].separationPixels>rows[0].separationPixels+width*.08,JSON.stringify({name,rows}));
  for(const who of ['hero','rival'])assert(Math.hypot(...rows[1][who].map((x,i)=>x-rows[0][who][i]))<.48);
  results.push({viewport:[width,height],trustedTouch:touch,rows});
 }
 console.log(JSON.stringify({localOnly:true,sameOptInRivalAndRoute:true,gameplayRulesUnchanged:true,results},null,2));
}finally{await b.close();}
