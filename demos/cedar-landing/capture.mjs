import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'W7b Cedar Landing staged art only; original reconstructed W08 donor mesh unchanged.',pins:{},frames:{}};
const base='../../project/layouts/';
const refs=[base+'w7b-zipline-driver-fit.json',base+'w7b-zipline-handoff-proof.json','../../scripts/blender/west-zip/expected.json','w08-landing-pinned.glb','w08-parity.json','asset-proof.json'];
const sig=(await json('w08-parity.json')).matched_signature;
assert.deepEqual(sig,(await json('../../scripts/blender/west-zip/expected.json')).normalized_semantic_signature);
assert.equal(await sha('w08-landing-pinned.glb'),'b2a80d99914838634080c7c5d52a436c0362be98512356ed698bc9c188059d78');
for(const f of refs)p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'["--no-sandbox","--enable-unsafe-swiftshader"]')});
try{
 for(const view of ['arrival','route','fins'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForSelector('html[data-ready="true"]',{timeout:30000}).catch(e=>{throw Error(err.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.cedarProof());console.log(view,n,JSON.stringify(r));
  assert.deepEqual(err,[]);assert.equal(r.view,view);
  assert.deepEqual([r.padSamples,r.padChanged,r.padPathRays,r.padPathIntersections],[441,0,51,0]);
  assert.equal(r.rampSamples,288);assert.equal(r.rampMisses,0);assert.ok(r.maxDeckError<.015);
  assert.ok(r.roofAtExit.every(h=>h!==null&&Math.abs(h-12)<.001));
  assert.equal(r.closedRays,11);assert.equal(r.clearRays,35);assert.equal(r.apertureSamples,35);
  assert.ok(r.junction.every(h=>h!==null&&h>=.035&&h<.060));assert.equal(r.railTrianglesOmittedInStudy,1456);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});await pg.close();
 }
 const pg=await b.newPage({viewport:{width:1320,height:800}});
 const original=new URL(url);original.searchParams.set('rail','archive');original.searchParams.set('view','route');
 await pg.goto(original.href);await pg.waitForSelector('html[data-ready="true"]');
 assert.equal(await pg.evaluate(()=>window.cedarProof().archiveRail),true);
 await pg.screenshot({path:out+'/archive-rail.png'});await pg.close();
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
