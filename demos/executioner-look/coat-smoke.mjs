import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5299/demos/executioner-look/',out='/tmp/executioner-coat']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const p=await b.newPage({viewport:{width:1100,height:740},deviceScaleFactor:1});p.setDefaultTimeout(75000);
 const stage=p.locator('#stage'),read=()=>stage.evaluate(e=>({...e.dataset}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const rows=[];
 for(const [id,mesh] of [['base','boots-finish'],['oxide','oxidecoat-study']]){
  const views=[];
  for(const name of ['close','rear','desktop']){
   const u=new URL(origin);
   const q=new URLSearchParams({mesh:'./'+mesh+'.glb',motion:'return',tone:'localized',axis:'spar',...(name==='desktop'?{stage:'forge'}:{})});u.search=q;
   await p.goto(u.href);await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
   assert.equal((await read()).state,'ready',await p.locator('#status').textContent());
   await p.locator('nav button[value="'+name+'"]').click();
   await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
   for(const f of name==='close'?[0,44]:[44]){
    await p.locator('#guard-frame').evaluate((o,x)=>{o.value=String(x);o.dispatchEvent(new Event('input'));},f);
    const d=await read();
    assert.equal(+d.skinnedMeshes,12);
    views.push({name,frame:f,heightPixels:+d.heightPixels,cameraDistance:d.cameraDistance??null,motionSeconds:+d.motionSeconds,triangles:+d.triangles});
    await p.screenshot({path:out+'/'+id+'-'+name+'-'+f+'.png'});
   }
  }
  rows.push({id,views});
 }
 assert.deepEqual(rows[0].views,rows[1].views);assert.deepEqual(errors,[]);
 console.log(JSON.stringify({matchedRigCamerasAndPose:true,actualWebGL:true,rows},null,2));
}finally{await b.close();}
