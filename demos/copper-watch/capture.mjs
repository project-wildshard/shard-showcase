import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'Copper Watch art staging beside E5b North Gate. Exact gate clips sampled, not native alarm, collision, or access changes.',pins:{},frames:{}};
const motion='../../project/layouts/e5b-alarm-gate-motion-proof.json',data=await json(motion);
const model='../../public/assets/wildshard-art/'+data.asset.file;
assert.equal(await sha(model),data.asset.sha256);
const refs=['../../project/layouts/e5b-alarm-gate-fit.json',motion,model,'asset-proof.json'];
const shadow=await json('../../project/layouts/e5b-shadow-study.json');
for(const k of ['container','fence','floodlight']){
 const a=shadow.source_assets[k],f='../../public/assets/wildshard-art/'+a.file;assert.equal(await sha(f),a.sha256);refs.push(f);
}
refs.push('../../public/assets/wildshard-art/wsc-prop-046-conifer-tree-far.glb');
for(const f of refs)p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'["--no-sandbox","--enable-unsafe-swiftshader"]')});
try{
 for(const view of ['approach','pocket','glass'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForSelector('html[data-ready="true"]',{timeout:30000}).catch(e=>{throw Error(err.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.copperWatchProof());console.log(view,n,JSON.stringify(r));
  assert.deepEqual(err,[]);assert.equal(r.view,view);assert.equal(r.poses,289);assert.equal(r.poseChecks,1156);
  assert.ok(r.minBoxGap>=.7);assert.equal(r.floorHits,403);assert.equal(r.openRayHits,0);
  assert.ok(Math.abs(r.openGap-16.24)<.09 && Math.abs(r.halfGap-8.12)<.09 && Math.abs(r.closedGap)<.09);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
