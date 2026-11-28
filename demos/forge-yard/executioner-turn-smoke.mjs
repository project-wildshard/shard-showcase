import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5254/demos/forge-yard/',out='/tmp/executioner-turn']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const results=[];
const yawDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
try{
 for(const [name,width,height,touch,side] of [['right',1024,650,false,1],['left',1024,650,false,-1],['portrait',402,874,true,1]]){
  const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,deviceScaleFactor:1});
  p.setDefaultTimeout(65000);
  await p.addInitScript(()=>{
   globalThis.turnRows=[];
   function read(){
    const o=document.querySelector('#yard');const d=o?.dataset;
    if(d?.turnStudy==='step'&&globalThis.turnRows.length<1200){
     const {pose,turnElapsed,turnSign,turnBlend,turnFeet,turnModelYaw,turnFaceYaw,turnCompleteYaw,enemyX,enemyZ}=d;
     globalThis.turnRows.push({pose,t:+turnElapsed,side:+turnSign,blend:+turnBlend,feet:turnFeet,yaw:+turnModelYaw,
      face:+turnFaceYaw,completed:turnCompleteYaw,x:+enemyX,z:+enemyZ});
    }
    requestAnimationFrame(read);
   }requestAnimationFrame(read);
  });
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const u=new URL(origin);
  for(const [k,v] of [['opponent','executioner'],['costume','glove'],['recovery','step'],['gait','stalk'],['reaction','play'],
   ['face','cowl'],['turn','step']])u.searchParams.set(k,v);
  await p.goto(u.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  assert.equal(await p.locator('#yard').getAttribute('data-state'),'ready');
  assert.equal(await p.locator('#yard').getAttribute('data-gaze-study'),u.searchParams.get('gaze'));
  const cd=touch?await p.context().newCDPSession(p):null;
  const rect=touch?await p.locator('#stick').boundingBox():null;
  const move=(x,y)=>cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+rect.width/2+x,y:rect.y+rect.height/2+y}]});
  const stop=()=>cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  if(touch)await move(0,-28);else await p.keyboard.down('w');
  await p.waitForFunction(()=>document.querySelector('#yard').dataset.pose==='windup');
  if(touch){await stop();await move(side*28,0);}
  else{await p.keyboard.up('w');await p.keyboard.down(side>0?'d':'a');}
  await p.waitForFunction(k=>+document.querySelector('#yard').dataset.playerX*k>2.55,side);
  if(touch)await stop();else await p.keyboard.up(side>0?'d':'a');
  await p.waitForFunction(()=>+document.querySelector('#yard').dataset.turnElapsed>.32);
  await p.screenshot({path:`${out}/${name}.png`});
  await p.waitForFunction(()=>globalThis.turnRows.some(x=>x.completed!==undefined));
  const rows=await p.evaluate(()=>globalThis.turnRows);
  const first=rows.findIndex(x=>x.pose==='turn'),after=rows.findIndex((x,i)=>i>first&&x.completed!==undefined);
  const turn=rows.slice(first,after).filter(x=>x.pose==='turn'&&x.blend>.999&&x.feet);
  assert(turn.length>9);
  assert(turn.every(x=>x.side===side));
  assert(new Set(turn.map(x=>x.x+','+x.z)).size===1);
  const measures=[];
  for(const [start,end,i] of [[.16,.43,side===1?0:1],[.56,.89,side===1?1:0]]){
   const points=turn.filter(x=>x.t/.8>=start&&x.t/.8<=end).map(x=>x.feet.split(';')[i].split(',').map(Number));
   assert(points.length>=2);
   const drift=Math.max(...points.map(x=>Math.hypot(...x.map((v,j)=>v-points[0][j]))));
   assert(drift<.02,JSON.stringify({name,i,drift}));
   measures.push({samples:points.length,driftM:drift});
  }
  const shiftAngle=yawDiff(+rows[after].completed,rows[first].face);
  assert(Math.abs(shiftAngle-side*Math.PI/2)<.002);
  const visualTravel=yawDiff(turn.at(-1).yaw,turn[0].yaw);
  assert(Math.abs(visualTravel)>1.28,JSON.stringify({name,visualTravel,turn}));
  assert.deepEqual(errors,[]);
  results.push({name,gaze:u.searchParams.get('gaze'),viewport:[width,height],trustedTouch:touch,authoredHeadingDeltaDeg:shiftAngle*180/Math.PI,plantedSpans:measures,
   actualRootTravelRadians:visualTravel,worldRootDidNotMove:true});
  await p.close();
 }
 console.log(JSON.stringify({production:false,localTest:true,results},null,2));
}finally{await b.close();}
