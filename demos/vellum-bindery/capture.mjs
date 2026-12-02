import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Vellum Bindery browser art over a Blender-regenerated West Town shell. No native or phone playtest claims.',pins:{},frames:{}};
for(const f of ['town-source.glb','town-parity.json','../../scripts/blender/west-town/expected.json','../../scripts/blender/west-town/layout.mjs','../../scripts/blender/west-town/assemble.py','asset-proof.json','scene.mjs','kit.mjs'])p.pins[f]=await sha(f);
const parity=await json('town-parity.json'),expected=await json('../../scripts/blender/west-town/expected.json');
assert.equal(p.pins['town-source.glb'],parity.rebuilt_sha256);
assert.deepEqual(parity.matched_signature,expected.normalized_semantic_signature);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'street,front,press').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const read=()=>pg.evaluate(()=>({p:window.binderyProof?.(),error:document.querySelector('#error').textContent}));
  const {p:r,error}=await read();assert.ok(r,error||err.join(' | '));assert.equal(r.view,view);assert.equal(r.street.heights.length,648);assert.equal(r.street.clear,180);assert.equal(r.doorClear,20);
  assert.deepEqual(r.baselineMasked.map(a=>a[1]),[true,true]);assert.deepEqual(err,[]);assert.ok(r.draws<4200&&r.triangles<2.8e6);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r,street:{...r.street,heights:undefined,heightsHash:createHash('sha256').update(JSON.stringify(r.street.heights)).digest('hex')}};
  const frame=await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify({building:r.building,draws:r.draws,triangles:r.triangles,mask:r.baselineMasked}));
  if(key==='front-desktop'){
   u.searchParams.set('baseline','1');await pg.goto(u.href);
   await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent);
   const old=await read();assert.ok(old.p,old.error);assert.deepEqual(old.p.street,r.street);assert.deepEqual(old.p.controls,r.controls);assert.deepEqual(old.p.baselineMasked.map(a=>a[1]),[false,false]);assert.deepEqual(err,[]);
   const before=await pg.screenshot({path:out+'/baseline.png'});assert.notDeepEqual(before,frame);
   p.sameCamera={streetSupportUnchanged:true,controlsUnchanged:true,differentBytes:true};
  }
  await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
