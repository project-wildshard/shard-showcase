import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5312/demos/executioner-look/',out='/tmp/executioner-gill']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY??'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox','--disable-dev-shm-usage',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const p=await b.newPage({viewport:{width:1000,height:670},deviceScaleFactor:1});p.setDefaultTimeout(75000);
 const stage=p.locator('#stage'),read=()=>stage.evaluate(e=>({...e.dataset}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const rows=[];
 for(const [id,mesh] of [['base','fitted-mantle-study'],['lead','lead-turn-study']]){
  const views=[];
  for(const turn of ['turn-left','turn-right'])for(const name of ['close','rear','desktop']){
   const u=new URL(origin);u.search=new URLSearchParams({mesh:'./'+mesh+'.glb',motion:turn,tone:'localized',axis:'spar',...(name==='visor'?{inspect:name}:name==='desktop'?{stage:'forge'}:{})});
   await p.goto(u.href);await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
   assert.equal((await read()).state,'ready',await p.locator('#status').textContent());
   if(name!=='visor')await p.locator('nav button[value="'+name+'"]').click();
   await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
   for(const f of [0,25,46,68,100]){
    await p.locator('#guard-frame').evaluate((o,x)=>{o.value=String(x);o.dispatchEvent(new Event('input'));},f);
    const d=await read();assert.equal(+d.skinnedMeshes,12);
    views.push({name,turn,frame:f,anchor:d.closeAnchor??null,footMarks:d.motionMark.split(';').slice(0,2),cameraDistance:d.cameraDistance??null,motionSeconds:+d.motionSeconds,triangles:+d.triangles});
    await p.screenshot({path:out+'/'+id+'-'+turn+'-'+name+'-'+f+'.png'});
   }
  }
  rows.push({id,views});
 }
 assert.equal(rows[0].views.length,rows[1].views.length);
 for(let i=0;i<rows[0].views.length;i++){const a=rows[0].views[i],b=rows[1].views[i]; assert.equal(a.motionSeconds,b.motionSeconds);assert.equal(a.cameraDistance,b.cameraDistance);assert.equal(a.triangles,b.triangles);for(let j=0;j<2;j++){const va=a.footMarks[j].split(',').map(Number),vb=b.footMarks[j].split(',').map(Number);assert(Math.hypot(...va.map((v,k)=>v-vb[k]))<.001,JSON.stringify({a,b}));}}
 assert.deepEqual(errors,[]);console.log(JSON.stringify({matchedRigCamerasAndPose:true,actualWebGL:true,rows},null,2));
}finally{await b.close();}
