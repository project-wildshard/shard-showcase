import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {chromium} from 'playwright';

const [url='http://127.0.0.1:5356/demos/forge-yard/',out='/tmp/forged-pair-proof',original]=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const report=[];
try{
 const pairs=process.env.FORGE_CENSER_CHISEL_PAIR
   ?[['032','Ember Censer',27,'chop','Chop'],['033','Reef Chisel',22,'thrust','Thrust']]
   :process.env.FORGE_SILT_GULL_PAIR
   ?[['030','Silt Sickle',18,'sweep','Sweep'],['031','Gull Trident',23,'thrust','Thrust']]
   :process.env.FORGE_BELL_HARPOON_PAIR
   ?[['028','Breakwater Harpoon',21,'thrust','Thrust'],['029','Bell Foundry Hammer',29,'chop','Chop']]
   :process.env.FORGE_OPEN_FRAME_PAIR
   ?[['021','Beacon Lance',20,'thrust','Thrust'],['024','Glassbreaker Fan',17,'sweep','Sweep']]
   :process.env.FORGE_FRESH_PAIR
   ?[['026','Flux Lantern',16,'sweep','Sweep'],['027','Tide Key',28,'chop','Chop']]
   :[['015','Dock Cleaver',22,'chop','Chop'],['017','Rivet Maul',30,'chop','MaulDrop']];
 for(const [id,label,damage,style,expectedClip] of pairs)
 for(const mode of original?['before','after']:['after']){
  const p=await browser.newPage({viewport:{width:402,height:874},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  p.setDefaultTimeout(55000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  if(mode==='before')await p.route('**/forge-roster/'+id+'.glb',route=>route.fulfill({path:resolve(original,id+'.glb'),contentType:'model/gltf-binary'}));
  // Intercept the exact rendered hit frame without changing game time or input.
  await p.addInitScript(()=>{
   const raf=requestAnimationFrame.bind(window);
   window.requestAnimationFrame=fn=>raf(now=>{
    fn(now);
    const y=document.querySelector('#yard'),d=y?.dataset;
    const hp=+document.querySelector('#enemy-hp')?.textContent;
    if(!window.hit&&window.startHp>hp&&d?.fxKind===window.wantStyle&&+d?.fxParticles>0&&+d?.fxAgeMs>=45){
     window.hit={hp,clip:d.heroClip,image:y.querySelector('canvas').toDataURL('image/png')};
    }
   });
  });
  const wait=(f,a)=>p.waitForFunction(f,a),yard=p.locator('#yard');
  await p.goto(url);
  await wait(()=>document.querySelector('#yard').dataset.state==='ready');
  await p.locator('#weapon').selectOption(id);
  await wait(id=>document.querySelector('#yard').dataset.equipped===id,id);
  assert.equal(await yard.getAttribute('data-fx-sockets'),'grip_socket,tip_socket');
  const stick=await p.locator('#stick').boundingBox(),cdp=await p.context().newCDPSession(p);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:stick.x+stick.width*.5,y:stick.y+stick.height*.5-31}]});
  await wait(()=>{const d=document.querySelector('#yard').dataset;return Math.hypot(d.playerX-d.enemyX,d.playerZ-d.enemyZ)<1.76;});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const before=+await p.locator('#enemy-hp').textContent();
  await p.evaluate(({n,k})=>{window.startHp=n;window.wantStyle=k},{n:before,k:style});
  await p.locator('#attack').tap();
  await wait(()=>window.hit);
  const {image,hp,clip}=await p.evaluate(()=>window.hit);
  assert.equal(before-hp,damage);
  assert.equal(clip,expectedClip);
  assert.deepEqual(errors,[]);
  const png=Buffer.from(image.split(',')[1],'base64');
  assert.ok(png.length>10000);
  writeFileSync(resolve(out,id+'-'+mode+'.png'),png);
  report.push({id,label,mode,damage:before-hp,clip,hp,gripAndTipSockets:true});
  writeFileSync(resolve(out,'results.partial.json'),JSON.stringify(report,null,2)+'\n');
  await p.close();
 }
 console.log(JSON.stringify({localOnly:true,viewport:[402,874],trustedChromiumTouch:true,report},null,2));
}finally{await browser.close();}
