import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const u=new URL(process.argv[2]??'http://127.0.0.1:5254/demos/forge-yard/');
Object.entries({opponent:'executioner',costume:'glove',recovery:'step',gait:'stalk',reaction:'play',face:'cowl',turn:'step',special:'bellows',boots:'forge'}).forEach(([k,v])=>u.searchParams.set(k,v));
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const results=[];
try{
 for(const [name,width,height,touch] of [['desktop',1024,650,false],['portrait',402,874,true]])for(const camera of ['clear','steady']){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});p.setDefaultTimeout(65000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  u.searchParams.set('frame',camera);await p.goto(u.href);
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.state==='ready');
  const cd=touch?await p.context().newCDPSession(p):null,r=touch?await p.locator('#stick').boundingBox():null;
  const move=(x,y)=>cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2+x,y:r.y+r.height/2+y}]});
  const stop=()=>cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  if(touch)await move(0,-28);else await p.keyboard.down('w');
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.pose==='windup');
  await p.evaluate(()=>{
   const d=document.querySelector('#yard').dataset;
   window.orbitRows=[];window.orbitRecording=true;
   const frame=()=>{const vals=[d.playerX,d.framingYaw,d.worldRightProjection,d.enemyViewX,d.playerViewX].map(Number);if(vals.every(Number.isFinite))window.orbitRows.push(vals);if(window.orbitRecording)requestAnimationFrame(frame);};
   requestAnimationFrame(frame);
  });
  if(touch){await stop();await move(28,0);}else{await p.keyboard.up('w');await p.keyboard.down('d');}
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.playerX>4.05);
  if(touch)await stop();else await p.keyboard.up('d');
  const rows=await p.evaluate(()=>{window.orbitRecording=false;return window.orbitRows;});
  const moved=rows.filter(([x])=>x>1.25);
  assert(moved.length>5,JSON.stringify(rows));
  const projection=Math.min(...moved.map(v=>v[2])),turn=moved.filter(v=>v[0]>2.7&&v[0]<4.05);
  const separationPixels=Math.max(...turn.map(v=>width*.5*Math.abs(v[3]-v[4])));
  assert(camera==='clear'?projection<-.0005:projection>.0005,JSON.stringify({camera,projection,moved}));
  if(camera==='steady')assert(separationPixels>width*.10,JSON.stringify({camera,separationPixels,turn}));
  assert.deepEqual(errors,[]);
  results.push({name,viewport:[width,height],trustedTouch:touch,camera,samples:moved.length,minimumWorldRightProjection:projection,peakCenterSeparationPixels:separationPixels,maximumDeviationDeg:Math.max(...moved.map(v=>Math.abs(v[1]*180/Math.PI-63)))});
  await p.close();
 }
 console.log(JSON.stringify({checks:'continuous right input only; projection is fixed-camera local derivative, not subjective controller feel',results},null,2));
}finally{await b.close();}
