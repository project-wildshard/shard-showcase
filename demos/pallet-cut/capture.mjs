import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={'e8b-big-pallet-pit.glb': '37816bad3b38f8b8d72b8fe87af478488ee1243c9f6cfed9b92f5d7336ce799f', 'e8b-pit-shoulder-lantern.glb': '687d40bf813a923400695aec3a0ed7af68fb6090ce69063abd81d9fbe5476f76', 'e8b-pit-threshold-proof.json': '3e0d0eec5cd05ce00ea2b044ffcd18a77fe6a6c38d0ab9af7a76aa301eb2d07d', 'e8b-big-pallet-pit-proof.json': '4b752e7771bde626baea4aee8da50aa2e3da15bbeba43593459e169b1428579a'};

for (const [file,expected] of Object.entries(pins)) {
 const dir=file.endsWith('.glb')?'../../public/assets/wildshard-art/':'../../project/layouts/';
 const b=await readFile(new URL(dir+file,import.meta.url));
 assert.equal(createHash('sha256').update(b).digest('hex'),expected);
}
const spec=JSON.parse(await readFile(new URL('../../project/layouts/e8b-pit-threshold-proof.json',import.meta.url)));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Pinned E8b pit and lanterns. Static approach art and sampled geometry only, no native traversal, collision, encounter or device test.',pins,frames:{}};
try{
 for(const view of ['approach','loading','guide'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.cutProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.worldCenter,[96,0,-206]);
  assert.deepEqual(m.lanterns,spec.placements.map(a=>a.local));
  assert.deepEqual(m.pitSize,[28,2.9,27.1295]);
  assert.equal(m.laneSamples,1185);assert.equal(m.floorCount,m.laneSamples);assert.equal(m.laneClear,m.laneSamples);
  assert.equal(m.shoulderTotal,102);assert.equal(m.shoulderClear,m.shoulderTotal);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<450000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
