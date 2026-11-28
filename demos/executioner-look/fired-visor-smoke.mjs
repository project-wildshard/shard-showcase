import {chromium} from '../forge-yard/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';

const [root='http://127.0.0.1:5355/demos/executioner-look/',out='/tmp/executioner-fired-visor']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const results={};
 for(const [finish,mesh] of [['base','authored-rim-study'],['fired','enamel-study']]){
  const p=await b.newPage({viewport:{width:1000,height:670},deviceScaleFactor:1});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const stage=p.locator('#stage'),samples=[];
  for(const view of ['visor','desktop']){
   const u=new URL(root);
   u.search=new URLSearchParams({mesh:'./'+mesh+'.glb',motion:'closed-guard',tone:'localized',axis:'spar',finish:'tempered',rim:'authored',stage:'forge',...(view==='visor'?{inspect:'visor'}:{})});
   await p.goto(u.href);
   await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
   assert.equal(await stage.getAttribute('data-state'),'ready',await p.locator('#status').textContent());
   assert.equal(+await stage.getAttribute('data-authored-rims'),2);
   await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
   for(const frame of [0,50]){
    await p.locator('#guard-frame').evaluate((e,f)=>{e.value=String(f);e.dispatchEvent(new Event('input'));},frame);
    const d=await stage.evaluate(o=>({...o.dataset}));
    samples.push({view,frame,camera:d.cameraDistance??null,anchor:d.closeAnchor??null,pose:d.motionMark,triangles:+d.triangles});
    await p.screenshot({path:out+'/'+finish+'-'+view+'-'+frame+'.png'});
   }
  }
  assert(!errors.length,errors.join('; '));
  results[finish]=samples;
  await p.close();
 }
 assert.deepEqual(results.fired,results.base);
 console.log(JSON.stringify({matchedPoseCameraAndTriangles:true,results},null,2));
}finally{await b.close();}
