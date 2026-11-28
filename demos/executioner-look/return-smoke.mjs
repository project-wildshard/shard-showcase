import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const [url='http://127.0.0.1:5250/demos/executioner-look/',out='/tmp/executioner-return']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,
 args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const diff=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const base=new URL(url);
for(const [k,v] of [['tone','localized'],['stage','forge']])base.searchParams.set(k,v);
try{
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
 p.setDefaultTimeout(75000);
 const stage=p.locator('#stage'),read=()=>stage.evaluate(o=>({...o.dataset}));
 const failed=[];p.on('pageerror',e=>failed.push(e.message));p.on('console',e=>{if(e.type()==='error')failed.push(e.text());});
 const open=async kind=>{
  const u=new URL(base);
  u.searchParams.set('mesh',kind==='return'?'./return-study.glb':'./strike-study.glb');
  u.searchParams.set('motion',kind);
  await p.goto(u.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#stage').dataset.state));
  const s=await read();assert.equal(s.state,'ready',await p.locator('#status').textContent());
  assert.equal(s.camera,'forge-fixed');
  return s;
 };
 const seek=async(value,label)=>{
  await p.locator('#guard-frame').evaluate((o,v)=>{o.value=String(v);o.dispatchEvent(new Event('input'));},value);
  const d=await read();
  if(label)await p.screenshot({path:`${out}/${label}.png`});
  return d.motionMark.split(';').map(row=>row.split(',').map(Number));
 };
 const before=await open('strike');
 const previousEnd=await seek(100,'old-end');
 const after=await open('return');
 assert.equal(before.cameraDistance,after.cameraDistance);
 assert.equal(before.triangles,after.triangles);
 assert.equal(+after.skinnedMeshes,7);
 assert(+after.motionSeconds>=3&&+after.motionSeconds<3.04);
 const rest=await seek(0),split=await seek(67,'return-first'),lift=await seek(88,'return-lift'),reset=await seek(100,'return-end');
 const bootBack=diff(previousEnd[1],reset[1]),rearDrift=Math.max(...[split,lift,reset].map(t=>diff(t[0],rest[0])));
 assert(bootBack>.35&&bootBack<.37);
 assert(rearDrift<.0001);
 assert(lift[1][1]-rest[1][1]>.11);
 assert(diff(split[1],previousEnd[1])<.0001);
 assert(diff(reset[1],rest[1])<.0001);
 assert(diff(reset[2],rest[2])<.0001);
 // Capture the same authored sequence at a fixed three-quarter inspection
 // angle so the small ground clearance is visible independently of the arena.
 await p.getByRole('button',{name:'Cloth side',exact:true}).click();
 const clean=await p.addStyleTag({content:'main > header, #guard-panel, nav { visibility:hidden }'});
 await seek(67,'cloth-settle');await seek(88,'cloth-lift');await seek(100,'cloth-return');
 await clean.evaluate(o=>o.remove());
 await p.getByRole('button',{name:'Play strike and return'}).click();
 await p.waitForFunction(()=>+document.querySelector('#stage').dataset.motionProgress===1);
 assert.deepEqual(failed,[]);
 console.log(JSON.stringify({source:'Editable weighted Blender action',desktop:[1280,720],sameFixedCamera:true,
  oldClipSeconds:+before.motionSeconds,returnClipSeconds:+after.motionSeconds,returnBootTravelM:bootBack,
  liftM:lift[1][1]-rest[1][1],rearDriftM:rearDrift,returnsToStart:true,gameplay:false},null,2));
}finally{await b.close();}
