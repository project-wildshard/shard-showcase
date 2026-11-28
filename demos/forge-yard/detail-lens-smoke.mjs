import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5331/demos/forge-yard/',out='/tmp/executioner-embers']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const rows=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]])for(const mode of ['base','detail']){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(65000);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  const u=new URL(origin);
  u.search=new URLSearchParams({opponent:'executioner',costume:'glove',recovery:'step',gait:'stalk',reaction:'play',face:'cowl',turn:'step',special:'bellows',boots:'forge',coat:'oxide',visor:'gill',motion:'weighted',shoulder:'draped',...(mode==='detail'?{lens:mode}:{})});
  await p.goto(u.href);await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  const yard=p.locator('#yard'),read=()=>yard.evaluate(x=>({...x.dataset}));
  assert.equal((await read()).state,'ready',errs.join('; '));
  assert.equal((await read()).lens,mode==='detail'?mode:undefined);
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.gaitMeters>.46);

  if(touch){const r=await p.locator('#attack').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);}
  else await p.keyboard.press('Space');
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsPhase==='windup');
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.bellowsTime>=.963);
  const d=await read();
  assert(+d.bellowsTime<1.19);
  assert.equal(+await p.locator('#hero-hp').textContent(),120);
  const framing=d.ringFraming?.split(',').map(Number)??null;
  if(mode==='detail')assert(framing&&framing[0]<.91&&framing[1]<.79);
  assert(+d.enemyModelHeightPx>120);
  await p.screenshot({path:out+'/'+name+'-'+mode+'.png'});
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsResult==='hit');
  assert.equal(+await p.locator('#hero-hp').textContent(),94);
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.bellowsPhase==='');

  assert.deepEqual(errs,[]);
  rows.push({name,mode,viewport:[width,height],heightEstimatePixels:+d.enemyModelHeightPx,cameraDistance:+d.cameraDistance,ringNdcExtents:framing,windupSeconds:+d.bellowsTime,hero:[+d.playerX,+d.playerZ],opponent:[+d.enemyX,+d.enemyZ],hpAfterPulse:94});
  await p.close();
 }
 for(const name of ['desktop','portrait']){
  const [base,detail]=rows.filter(r=>r.name===name);
  assert.deepEqual(base.hero,detail.hero);assert.deepEqual(base.opponent,detail.opponent);
  assert(detail.heightEstimatePixels>base.heightEstimatePixels*(name==='desktop'?1.14:1.06),JSON.stringify({base,detail}));
 }
 console.log(JSON.stringify({actualWebGL:true,production:false,rows},null,2));
}finally{await b.close();}
