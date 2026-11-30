import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 'c3-office-sector.glb':'631f39353d7eed6d4bba196f71a30342f7a5aac1fb1d3579560807c8db971f31',
 'w9b-gold-find-cube.glb':'3dfd3a95e261b340911f5b93ffce91a8840a91a0464b915336567aa2f3b6bce0',
 'e13-foreman-roof-dressing.glb':'b73367b786890b97ae7d95ce940b8d6992fd1a8427824b93f2532f5e45e98c38'
};
for(const [file,sha] of Object.entries(pins)){
 const uri=new URL('../../public/assets/wildshard-art/'+file,import.meta.url);
 assert.equal(createHash('sha256').update(await readFile(uri)).digest('hex'),sha);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Pinned office sector, roof trim and Gold. Editorial skyline and new fixtures only; no native engine systems or physical device.',pins,frames:{}};
try{
 for(const view of ['court','summit','bench'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.copperCapProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.court,Array(5).fill(false));assert.deepEqual(m.roof,Array(5).fill(true));
  assert.equal(m.roofSamples,m.roofTotal);assert.equal(m.roofTotal,162);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<450000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
