import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:5250/demos/executioner-look/',out='/tmp/executioner-cowl']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[
 '--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const rows=[];
try{
 const p=await b.newPage({viewport:{width:1000,height:670},deviceScaleFactor:1});
 p.setDefaultTimeout(75000);
 const stage=p.locator('#stage'),read=()=>stage.evaluate(o=>({...o.dataset}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const [id,file,skin] of [['original','visor-finish',11],['candidate','cowl-finish',12]]){
  const u=new URL(origin);
  for(const [k,v] of [['mesh','./'+file+'.glb'],['motion','return'],['inspect','visor-cloth'],['tone','localized']])u.searchParams.set(k,v);
  await p.goto(u.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
  const initial=await read();
  assert.equal(initial.state,'ready',await p.locator('#status').textContent());
  assert.equal(initial.inspection,'visor-cloth');assert.equal(+initial.skinnedMeshes,skin);
  const frame=async(v,n)=>{
   await p.locator('#guard-frame').evaluate((o,x)=>{o.value=String(x);o.dispatchEvent(new Event('input'));},v);
   const d=await read();
   await p.screenshot({path:`${out}/${id}-${n}.png`});
   return d.closeAnchor;
  };
  const css=await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
  const anchors=[await frame(0,'rest'),await frame(44,'strike')];
  await css.evaluate(o=>o.remove());
  u.searchParams.delete('inspect');
  u.searchParams.set('stage','forge');u.searchParams.set('axis','spar');
  await p.goto(u.href);await p.waitForFunction(()=>document.querySelector('#stage').dataset.state==='ready');
  const fit=(await read()).cameraDistance;
  const clean=await p.addStyleTag({content:'main>header,#guard-panel,nav{visibility:hidden}'});
  await frame(44,'game');
  await clean.evaluate(o=>o.remove());
  rows.push({id,anchors,triangles:+initial.triangles,skinnedMeshes:skin,clipSeconds:+initial.motionSeconds,fit});
 }
 assert.deepEqual(rows[0].anchors,rows[1].anchors);
 assert.equal(rows[0].clipSeconds,rows[1].clipSeconds);
 assert.equal(rows[0].fit,rows[1].fit);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({detailComparison:true,samples:['rest','strike'],linkedToActualHead:true,viewport:[1000,670],rows},null,2));
}finally{await b.close();}
