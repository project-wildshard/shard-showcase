import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const from=p=>new URL(p,import.meta.url),read=p=>readFile(from(p)),json=async p=>JSON.parse(await read(p)),sha=async p=>createHash('sha256').update(await read(p)).digest('hex');
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const p={scope:'W9b Foundry Horizon browser art. Pinned gate parts and roof pose, original band center coordinates; proposed industrial scenes and terrain only.',pins:{},frames:{}};
const layout='../../project/layouts/';
const donors=await json(layout+'w0a-east-gate-boundary-donors.json');
const prefix='../../public/assets/wildshard-art/';
for(const [file,sum] of [
 ...['span','tower','bay'].map(k=>[donors[k].file,donors[k].sha256]),
 ['wsc-prop-044-lookout-bench.glb','9109111c13a27c81981839237b9f1880c9e964930f5888e24c1054ac819bfeb1'],
 ['wsc-prop-054-yard-shed.glb','fd3f5e9c0964375df9e54cf342fa9707ce2fba4e8d7df763ab258c33c195d291'],
 ['wsc-prop-041-industrial-tank.glb','d23b541afae7415a170f00782047fd1761558df7148fd396e2495d7544e5feed'],
 ['wsc-prop-058-shipping-container.glb','8bd1c2bca075256315a8bf5a76b5da489b3e42fca0def63d06088031695232af'],
 ['wsc-prop-046-conifer-tree-far.glb',null],
]){
 const f=prefix+file; p.pins[f]=await sha(f);if(sum)assert.equal(p.pins[f],sum);
}
for(const f of [layout+'w0a-east-gate-boundary-donors.json',layout+'w9b-east-gate-vista.json',layout+'w9b-east-gate-vista-proof.json','../../scripts/blender/showcase-studies/east_gate_vista.py','asset-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of (await json('asset-proof.json')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'["--no-sandbox","--enable-unsafe-swiftshader"]')});
try{
 for(const view of ['east','north','works'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
  const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))err.push(m.text());});
  const u=new URL(url);u.searchParams.set('view',view);await pg.goto(u.href);
  await pg.waitForSelector('html[data-ready="true"]',{timeout:35000}).catch(e=>{throw Error(err.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.horizonProof());console.log(view,n,JSON.stringify(r));
  assert.deepEqual(err,[]);assert.equal(r.view,view);assert.equal(r.padSamples,20);
  assert.ok(r.seatMax-r.seatMin<.002 && Math.abs(r.seatMin-r.seat[1])<.002);
  assert.ok(Math.abs(r.spanLower-6.245)<.005);assert.ok(Object.values(r.centerRays).every(Boolean));
  assert.ok(Object.values(r.landmarkMeshRays).every(x=>x>0));
  const expected={B1:7,B2:11,B3:12,B4:9};
  for(const [key,h] of Object.entries(expected))assert.ok(r.tops[key]<=h+.03&&r.tops[key]>=h-.8,key);
  if(view!=='works')for(const key of view==='north'?['B2','B3']:['B1','B4'])assert.ok(r.imageUV[key].every(q=>q>.08&&q<.92),key);
  const key=view+'-'+n;p.frames[key]={viewport:[w,h],...r};await pg.screenshot({path:out+'/'+key+'.png'});await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
}finally{await b.close()}
