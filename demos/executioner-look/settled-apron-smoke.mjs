import {chromium} from '../forge-yard/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5355/demos/executioner-look/',output='/tmp/executioner-settled-apron']=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
mkdirSync(output,{recursive:true});
try{
 const p=await b.newPage({viewport:{width:1000,height:670},deviceScaleFactor:1});
 const s=p.locator('#stage'),get=()=>s.evaluate(o=>({...o.dataset}));
 const r={};
 for(const [study,mesh,clip] of [['previous','forged-hip-study','closed-guard'],['settled','settled-apron-study','closed-guard']]){
  const u=new URL(origin);
  u.search=new URLSearchParams({mesh:'./'+mesh+'.glb',motion:clip,tone:'localized',axis:'spar'});
  r[study]=[];
  await p.goto(u.href);await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
  assert.equal((await get()).state,'ready',await p.locator('#status').textContent());
  await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
  for(const v of ['close','profile','rear','desktop']){
   await p.locator('nav button[value="'+v+'"]').evaluate(o=>o.click());
   for(const frame of [0,50]){
    await p.locator('#guard-frame').evaluate((e,f)=>{e.value=String(f);e.dispatchEvent(new Event('input'))},frame);
    const d=await get();
    r[study].push({v,frame,pose:d.motionMark,cameraDistance:d.cameraDistance});
    if([0,50].includes(frame))await p.screenshot({path:output+'/'+study+'-'+v+'-'+frame+'.png'});
   }
  }
 }
 assert.deepEqual(r.previous.map(({pose,...x})=>({...x,feet:pose.split(';').slice(0,2)})),r.settled.map(({pose,...x})=>({...x,feet:pose.split(';').slice(0,2)})));
 console.log(JSON.stringify({actualWebGL:true,...r},null,2));
}finally{await b.close()}
