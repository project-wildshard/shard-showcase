import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Aldersill Crossing browser art staging. No native traversal, collision, iPhone or gameplay claims.',pins:{},frames:{}};
const before='../aldersill-way/wsc-module-085-aldersill-trail.glb';
const atlas='../../project/layouts/wsc-scene-009-round5-atlas.json';
for(const f of [before,atlas,'w5a-launch-pinned.glb','hover-parity.json','../../scripts/blender/west-hover/assemble.py','asset-proof.json'])p.pins[f]=await sha(f);
assert.equal(await sha(before),(await json('../aldersill-way/asset-proof.json')).models[0].sha256);
const parity=await json('hover-parity.json');
assert.equal(parity.raw_signature[1],parity.matched_signature[1]);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'stream,deck,park').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.crossingProof?.());assert.ok(r,err.join(' | '));assert.equal(r.view,view);assert.equal(r.floorHits,1890);assert.equal(r.seamHits,63);assert.ok(r.maxSeamLip_mm<18);assert.equal(r.threshold,112);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
