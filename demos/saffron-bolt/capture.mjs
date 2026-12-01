import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'Opt-in dry-goods art on the archived Brasswick Plaza market counter. The route sampling addresses the new dressing only. No NPC, gameplay, native collision or field device.',pins:{},frames:{}};
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./asset-proof.json','../../public/assets/wildshard-art/market-awning-stall.glb','../../public/assets/wildshard-art/town-gate-plaza-shell.glb','../../project/layouts/w0b-plaza-stall-stock-proof.json','../brasswick-plaza/fountain.mjs'])p.pins[f]=await sha(f);
assert.equal(p.pins['../../public/assets/wildshard-art/market-awning-stall.glb'],'b240fd8056db68d9b1caeaefc61459de4171f1345782726b0da40d0a1c614f04');
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['court','counter','weave'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  const u=new URL(url);u.searchParams.set('textile',view);u.searchParams.set('t','1.85');
  await pg.goto(u.href);await pg.waitForSelector('html[data-ready="true"], #error:not(:empty)',{timeout:23000}).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  assert.deepEqual(errors,[]);
  const r=await pg.evaluate(()=>window.capturePlaza(1.85));assert.equal(r.removed,1);assert.equal(r.textiles.view,view);assert.equal(r.textiles.routeSamples,190);
  assert.ok(r.textiles.feet.every(o=>o.matches>=89));assert.equal(r.textiles.feet.length,4);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,r.textiles);
  await pg.close();
 }
 // The default URL remains timber-only; no blanket stock replacement.
 const pg=await b.newPage();const u=new URL(url);u.searchParams.set('t','1.85');await pg.goto(u.href);await pg.waitForSelector('html[data-ready="true"]');
 assert.equal(await pg.evaluate(()=>window.capturePlaza(1.85).textiles),null);
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
