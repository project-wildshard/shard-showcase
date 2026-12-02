import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Cinderline Channel material-only browser art over the Blender W5a park. No native riding or physical phone test.',pins:{},frames:{}};
const launch='../aldersill-crossing/w5a-launch-pinned.glb',layout='../../project/layouts/w5a-launch-channel-inlay.json',inlay='../../public/assets/wildshard-art/w5a-channel-release-inlays.glb';
for(const f of ['park-source.glb','park-parity.json','../../scripts/blender/west-hover/expected.json',launch,layout,inlay,'../../public/assets/wildshard-art/wsc-prop-046-conifer-tree-far.glb','finish.mjs','scene.mjs','asset-proof.json'])p.pins[f]=await sha(f);
const parity=await json('park-parity.json'),expected=await json('../../scripts/blender/west-hover/expected.json');
assert.equal(p.pins['park-source.glb'],parity.rebuilt_sha256);
assert.deepEqual(parity.matched_signature,expected.normalized_semantic_signature);
assert.equal(p.pins[launch],'a6ae5c6966816273fc2cc6b6847c9d9389761a3fa18cf7b63e75beb2455fe2ad');
assert.equal(p.pins[inlay],(await json(layout)).sha256);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'approach,split,enamel').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.cinderlineProof?.());assert.ok(r,err.join(' | '));assert.equal(r.view,view);
  assert.equal(r.matchedSurfaceSamples,3741);assert.equal(r.maxSurfaceDelta_m,0);assert.equal(r.approachChecks,99);assert.ok(r.unchangedMeshBuffers>=3&&r.treatedPrimitives>=3);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 if(!process.env.VIEWS){
  const pg=await b.newPage({viewport:{width:1320,height:800},deviceScaleFactor:1});
  const u=new URL(url);u.searchParams.set('view','approach');u.searchParams.set('finish','old');await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.cinderlineProof?.());assert.ok(r?.finishEnabled===false);
  const {view,finishEnabled,...geometry}=r,{viewport,...after}=p.frames['approach-desktop'];
  delete after.view;delete after.finishEnabled;assert.deepEqual(geometry,after);
  const baseline=await pg.screenshot({path:out+'/old-desktop.png'});
  const fresh=await readFile(out+'/approach-desktop.png');assert.notEqual(createHash('sha256').update(baseline).digest('hex'),createHash('sha256').update(fresh).digest('hex'));
  p.abComparison={sameGeometry:true,differentImage:true,comparisonFrames:['old-desktop','approach-desktop']};await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
