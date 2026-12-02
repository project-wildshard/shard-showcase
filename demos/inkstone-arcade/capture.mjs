import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Inkstone Arcade browser art over a Blender-regenerated West Town shell. No native or phone playtest claims.',pins:{},frames:{}};
for(const f of ['town-source.glb','town-parity.json','../../scripts/blender/west-town/expected.json','../../scripts/blender/west-town/layout.mjs','../../scripts/blender/west-town/assemble.py','asset-proof.json'])p.pins[f]=await sha(f);
const parity=await json('town-parity.json'),expected=await json('../../scripts/blender/west-town/expected.json');
assert.equal(p.pins['town-source.glb'],parity.rebuilt_sha256);
assert.deepEqual(parity.matched_signature,expected.normalized_semantic_signature);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'approach,split,enamel').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.inkstoneProof?.());assert.ok(r,err.join(' | '));assert.equal(r.view,view);assert.equal(r.plazaSamples,1600);assert.equal(r.arcadeOpeningRays,132);assert.equal(r.civicLaneRays,42);assert.equal(r.trophyFaceProbes,57);assert.ok(r.nearestArcadeEdgeToSouthLane_m>4);assert.ok(Math.abs(r.overlayStep_mm)<8);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
