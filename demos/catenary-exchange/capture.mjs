import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const spec=new URL('../../project/layouts/e6-duel-cover.json',import.meta.url);
const specHash='82721c7c93df73db4c2bd663616dbf59b4d860ff48e2ff103a13097cf71cc315';
assert.equal(createHash('sha256').update(await readFile(spec)).digest('hex'),specHash);
const pins={
 'e6-sight-screen.glb':'102faeea77538d07423be1a4104c4b9260d39e35a84236157104b11da546db4e',
 'e6-low-cover-return.glb':'93588fe078bae7b87546d439ef007c6645c04aada40ebc79f48ff324ce68cc99'
};
for(const [file,sha] of Object.entries(pins)){
 const uri=new URL('../../public/assets/wildshard-art/'+file,import.meta.url);
 assert.equal(createHash('sha256').update(await readFile(uri)).digest('hex'),sha);
}
pins['e6-duel-cover.json']=specHash;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Pinned Band 6 meshes and transforms. Editorial service lane. Geometric point checks, not native encounter, collision or device.',pins,frames:{}};
try{
 for(const view of ['gantry','screen','spool'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.exchangeProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.screenProof,[false,true]);assert.deepEqual(m.assembledProof,[false,true]);
  assert.equal(m.clearance,m.total);assert.equal(m.support,m.total);assert.equal(m.total,589);
  assert.equal(m.head,m.headTotal);assert.ok(m.minHead>3.55&&m.minHead<4.2);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<450000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
