import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 "../../public/assets/wildshard-art/e1d-band1-scrip-opening.glb": "33ffea4a64ab2caf50f6b89b37f6996d152f313c6b7247f69f9768db70add144",
 "../../public/assets/wildshard-art/haul-crate.glb": "d7a5f8fcb2b835d0c0c77c3051ebd950ed449dc2c563e10779fdc5f01cc6bb44",
 "../../public/assets/wildshard-art/e3-suspended-pillar-screen.glb": "b97aac0a7b80e50f2c2d066e51e89cbf32c1ccbed65b83cfd776c9b03c65f69e",
 "../../project/layouts/e13-band3-scrip-anchors.json": "5f4769b5c8c2ace3c338fc9113db3a9db05c697b52f023042e440d504e880d7b",
 "../../project/layouts/e13-band3-scrip-fit-proof.json": "8d0b168fcae3080c6329554192c02e6441b491b2bda698b9981f7f1b5d006eee"
};

for (const [file,expected] of Object.entries(pins)) {
 const b=await readFile(new URL(file,import.meta.url));
 assert.equal(createHash('sha256').update(b).digest('hex'),expected);
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Band 3 anchor 1, pinned donor and geometric checks against the new dressing. No payout, level placement, native movement or physical phone.',pins,frames:{}};
try{
 for(const view of ['turnout','culvert','cache'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await browser.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.url()+' '+r.status())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.spurProof());const k=view+'-'+name;await page.screenshot({path:out+'/'+k+'.png'});
  console.log(k,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.anchor,[174.25,-180.0723547906108]);assert.equal(m.yaw,0);
  assert.equal(m.lidSamples,109);assert.equal(m.lidPass,109);
  assert.equal(m.approachSamples,176);assert.equal(m.approachPass,176);
  assert.equal(m.turnoutSamples,435);assert.equal(m.turnoutPass,435);assert.equal(m.foot,435);assert.deepEqual(errors,[]);
  assert.ok(m.draws<350&&m.triangles<520000);
  proof.frames[k]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await browser.close()}
