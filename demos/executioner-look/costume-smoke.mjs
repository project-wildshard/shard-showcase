import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';

const [origin='http://127.0.0.1:5250/demos/executioner-look/',out='/tmp/executioner-costume',mode='costume']=process.argv.slice(2);
assert(['costume','finish'].includes(mode));
const pair=mode==='finish'?[['original','costume-study'],['candidate','forge-finish']]:
 [['original','return-study'],['candidate','costume-study']];
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const samples=[];
try {
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
 p.setDefaultTimeout(75000);
 const failed=[];p.on('pageerror',e=>failed.push(e.message));p.on('console',e=>{if(e.type()==='error')failed.push(e.text());});
 const stage=p.locator('#stage'),read=()=>stage.evaluate(e=>({...e.dataset}));
 for(const [id,mesh] of pair){
  const url=new URL(origin);
  for(const [name,value] of [['mesh','./'+mesh+'.glb'],['motion','return'],['tone','localized'],['stage','forge'],['axis','spar']])url.searchParams.set(name,value);
  await p.goto(url.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
  const setup=await read();
  assert.equal(setup.state,'ready',await p.locator('#status').textContent());
  assert.equal(setup.camera,'forge-fixed');assert.equal(setup.cameraAxis,'spar');assert.equal(+setup.skinnedMeshes,mode==='costume'&&id==='original'?7:9);
  const hide=()=>p.addStyleTag({content:'main > header, #guard-panel, nav {visibility:hidden}'});
  const seek=(slider,value)=>slider.evaluate((o,v)=>{o.value=String(v);o.dispatchEvent(new Event('input'));},value);
  const slider=p.locator('#guard-frame');
  let clean=await hide();
  await p.screenshot({path:`${out}/${id}-game-rest.png`});
  await seek(slider,44);
  await p.screenshot({path:`${out}/${id}-game-strike.png`});
  const at=await read();
  await clean.evaluate(o=>o.remove());
  await p.getByRole('button',{name:'Cloth side',exact:true}).click();
  clean=await hide();await seek(slider,0);
  await p.screenshot({path:`${out}/${id}-cloth-rest.png`});
  await seek(slider,88);
  await p.screenshot({path:`${out}/${id}-cloth-lift.png`});
  await clean.evaluate(o=>o.remove());
  if(mode==='finish'){
   await p.getByRole('button',{name:'Close',exact:true}).click();
   clean=await hide();await seek(slider,34);
   await p.screenshot({path:`${out}/${id}-front-windup.png`});
   await clean.evaluate(o=>o.remove());
  }
  samples.push({camera:setup.cameraDistance,triangles:setup.triangles,seconds:setup.motionSeconds,
   strike:at.motionMark,rest:setup.motionMark,pixels:setup.heightPixels});
 }
 assert.equal(samples[0].rest,samples[1].rest);
 assert.equal(samples[0].strike,samples[1].strike);
 assert.equal(samples[0].camera,samples[1].camera);
 assert.equal(samples[0].seconds,samples[1].seconds);
 assert.deepEqual(failed,[]);
 console.log(JSON.stringify({rigAndTimingPreserved:true,desktop:[1280,720],fixedDistance:true,samples},null,2));
}finally{await b.close();}
