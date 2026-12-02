import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Switchglass Court browser study. Exact archived forecourt and C1 donors; no native route or gameplay claims.',pins:{},frames:{}};
const A='../../public/assets/wildshard-art/',L='../../project/layouts/';
const fore=A+'wsc-scene-007-forecourt.glb',c1=A+'wsc-scene-007-c1-loading-yard.glb',fit=L+'wsc-scene-007-forecourt.json';
assert.equal(await sha(fore),'496698e86f76e0bc5c9834eb0fc648bf1edeea4fc15d5eee85264c238edfa41a');
assert.equal(await sha(c1),(await json(fit)).c1_donor_sha256);
for(const f of [fit,fore,c1,L+'wsc-scene-007-c1-loading.json',L+'wsc-scene-009-round5-atlas.json',A+'haul-crate.glb',A+'wsc-prop-058-shipping-container-far.glb',A+'wsc-prop-054-yard-shed.glb','asset-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'approach,split,enamel').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.switchProof?.());assert.ok(r,err.join(' | '));assert.equal(r.view,view);assert.deepEqual(r.gauntletOpeningRays.map(v=>v.samples),[155,155]);assert.equal(r.c1FloorSamples,14);assert.ok(r.c1SeamMax_mm<19);assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
