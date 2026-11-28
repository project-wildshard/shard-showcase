import {chromium} from '../forge-yard/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5312/demos/executioner-look/',out='/tmp/executioner-tailored']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY??'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox','--disable-dev-shm-usage',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const p=await b.newPage({viewport:{width:1000,height:670},deviceScaleFactor:1});p.setDefaultTimeout(75000);
 const stage=p.locator('#stage'),read=()=>stage.evaluate(e=>({...e.dataset}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const rows=[];
 for(const [id,mesh] of [['base','lead-turn-study'],['tailored','quilt-study']]){
  const views=[];
  for(const name of ['close','rear','desktop']){
   const u=new URL(origin);u.search=new URLSearchParams({mesh:'./'+mesh+'.glb',motion:'bellows',tone:'localized',axis:'spar',...(name==='visor'?{inspect:name}:name==='desktop'?{stage:'forge'}:{})});
   await p.goto(u.href);await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
   assert.equal((await read()).state,'ready',await p.locator('#status').textContent());
   if(name!=='visor')await p.locator('nav button[value="'+name+'"]').click();
   await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
   for(const f of [0,46]){
    await p.locator('#guard-frame').evaluate((o,x)=>{o.value=String(x);o.dispatchEvent(new Event('input'));},f);
    const d=await read();assert.equal(+d.skinnedMeshes,12);
    views.push({name,frame:f,anchor:d.closeAnchor??null,cameraDistance:d.cameraDistance??null,motionSeconds:+d.motionSeconds,triangles:+d.triangles});
    await p.screenshot({path:out+'/'+id+'-'+name+'-'+f+'.png'});
   }
  }
  rows.push({id,views});
 }
 assert.deepEqual(rows[0].views.map(({triangles,...x})=>x),rows[1].views.map(({triangles,...x})=>x));
 assert.deepEqual(errors,[]);console.log(JSON.stringify({matchedRigCamerasAndPose:true,actualWebGL:true,rows},null,2));
}finally{await b.close();}
