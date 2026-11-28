import {chromium} from '../forge-yard/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5355/demos/executioner-look/',output='/tmp/executioner-closed-guard']=process.argv.slice(2);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
mkdirSync(output,{recursive:true});
try{
 const p=await b.newPage({viewport:{width:1000,height:670},deviceScaleFactor:1});
 const s=p.locator('#stage'),get=()=>s.evaluate(o=>({...o.dataset}));
 const r={};
 for(const [study,mesh,clip] of [['previous','quilt-study','return'],['guard','closed-guard-study','closed-guard']]){
  const u=new URL(origin);
  u.search=new URLSearchParams({mesh:'./'+mesh+'.glb',motion:clip,tone:'localized',axis:'spar'});
  r[study]=[];
  await p.goto(u.href);await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
  assert.equal((await get()).state,'ready',await p.locator('#status').textContent());
  await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
  for(const v of ['close','desktop']){
   await p.locator('nav button[value="'+v+'"]').evaluate(o=>o.click());
   for(const frame of (study==='guard'?[0,25,50,75,100]:[0])){
    await p.locator('#guard-frame').evaluate((e,f)=>{e.value=String(f);e.dispatchEvent(new Event('input'))},frame);
    const d=await get();
    r[study].push({v,frame,pose:d.motionMark,cameraDistance:d.cameraDistance});
    if([0,50].includes(frame))await p.screenshot({path:output+'/'+study+'-'+v+'-'+frame+'.png'});
   }
  }
 }
 const sample=r.guard.filter(x=>x.v==='desktop');
 assert.equal(sample[0].cameraDistance,r.previous.find(x=>x.v==='desktop').cameraDistance);
 assert.deepEqual(sample[0].pose,sample.at(-1).pose);
 assert.notEqual(sample[0].pose,sample.find(x=>x.frame===50).pose);
 console.log(JSON.stringify({actualWebGL:true,...r},null,2));
}finally{await b.close()}
