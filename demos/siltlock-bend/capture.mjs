import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Siltlock Bend browser study. Exact archived forecourt, G3 junction and Titan surface arch donors; no native gameplay claims.',pins:{},frames:{}};
const A='../../public/assets/wildshard-art/',L='../../project/layouts/';
const fore=A+'wsc-scene-007-forecourt.glb',c1=A+'g3-titan-lane-junction.glb',fit=L+'wsc-scene-007-forecourt.json';
assert.equal(await sha(fore),'496698e86f76e0bc5c9834eb0fc648bf1edeea4fc15d5eee85264c238edfa41a');
const gate=A+'wsc-arch-008-titan-surface-gate.glb';
assert.equal(await sha(gate),(await json(L+'titan-crown-gold.json')).unchanged_donors['wsc-arch-008-titan-surface-gate.glb']);
for(const f of [fit,fore,c1,gate,L+'g3-titan-junction-proof.json',L+'titan-crown-gold.json',L+'wsc-scene-009-round5-atlas.json','asset-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of (process.env.VIEWS??'approach,split,enamel').split(','))for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForFunction(()=>document.documentElement.dataset.ready||document.querySelector('#error').textContent,{timeout:30000});
  const r=await pg.evaluate(()=>window.siltProof?.());assert.ok(r,err.join(' | '));assert.equal(r.view,view);assert.equal(r.support,2288);assert.equal(r.cleared,468);assert.ok(r.seams.every(x=>x.pairs===11&&x.max_mm<4));assert.deepEqual(err,[]);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(r));await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
