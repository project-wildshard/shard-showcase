import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const [url,out,parityFile,arrivalFile]=process.argv.slice(2);
await mkdir(out,{recursive:true});
const p={scope:'Retained W08 art bench, rendered at its original authored transforms. No cable gameplay or collision installation.',pins:{},frames:{}};
if(parityFile&&arrivalFile){
 const proof=JSON.parse(await readFile(parityFile,'utf8'));
 const arr=await readFile(arrivalFile);
 const target=JSON.parse(await readFile(new URL('../../project/layouts/w7b-zipline-handoff-proof.json',import.meta.url),'utf8'));
 const corpus=JSON.parse(arr);
 const hash=createHash('sha256').update(arr).digest('hex'),triangles=corpus.reduce((n,x)=>n+x.triangles.length/3,0);
 assert.equal(hash,target.meshSha);assert.equal(triangles,target.meshTriangles);
 p.rebuiltContext={normalizedSemanticSignature:proof.matched_signature,arrivalSha256:hash,arrivalTriangles:triangles};
}
const sha=async f=>createHash('sha256').update(await readFile(new URL(f,import.meta.url))).digest('hex');
for(const f of ['./w08-context.glb','./asset-proof.json','../../scripts/blender/west-zip/assemble.py','../../scripts/blender/west-zip/components.py','../../project/layouts/w7b-zipline-handoff-proof.json'])p.pins[f]=await sha(f);
for(const {file,sha256} of JSON.parse(await readFile(new URL('./asset-proof.json',import.meta.url),'utf8')).models)assert.equal(await sha(file),sha256);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 for(const view of ['arrival','overlook','weather'])for(const [n,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const pg=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});
  const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon.ico'))errors.push(m.text());});
  await pg.goto(url+'?view='+view);await pg.waitForSelector('html[data-kestrel="ready"]',{timeout:25000}).catch(e=>{throw Error(errors.join('; ')+' '+e)});
  const r=await pg.evaluate(()=>window.kestrelProof());assert.equal(r.floorHits,858);assert.equal(r.newClearRays,255);assert.equal(r.pierSeats,4);
  assert.ok(r.minimumStockReleaseBBoxMargin>5);assert.ok(Math.abs(r.vaneRoofOffset)<.19);assert.equal(r.view,view);assert.deepEqual(errors,[]);
  const key=view+'-'+n;await pg.screenshot({path:out+'/'+key+'.png'});p.frames[key]={viewport:[w,h],...r};console.log(key,r);await pg.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(p,null,2)+'\n');
} finally{await b.close()}
