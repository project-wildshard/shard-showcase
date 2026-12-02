import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Aldersill Way browser art staging. Archived West Gate plus illustrative trail, no native zone or gameplay changes.',pins:{},frames:{}};
const fit='../../project/layouts/w0b-north-west-gate-fit.json';
const sign='../../public/assets/wildshard-art/w0b-town-gate-nameplates.glb';
assert.equal(await sha(sign),(await json(fit)).sign_kit_sha256);
for(const f of [fit,sign,'zip-west-gate.glb','w08-parity.json','../../scripts/blender/west-zip/assemble.py','../../project/layouts/wsc-scene-009-round5-atlas.json','asset-proof.json'])p.pins[f]=await sha(f);
assert.equal((await json('w08-parity.json')).matched_signature[0],'6e6b1692565a314162d3861223ab3454e9475e23bb1a2e01a88a14e76be6722f');
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'gateway,bend,rest').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.alderProof?.());assert.ok(r,err.join(' | '));assert.equal(r.view,view);assert.equal(r.landHits,896);assert.equal(r.opening,63);assert.equal(r.walkClear,384);assert.ok(r.maxSeamLip_mm<2);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
