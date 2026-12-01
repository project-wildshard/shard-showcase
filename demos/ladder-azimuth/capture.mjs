import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 './donor-proof.json':'58cf5339c87f3345e089f7378a9e6152d8d419d461716b1fa0319f4abb9a4206',
 './e10c-room3-lower-donor.glb':'764d608466ed5d5c83e86bbfd3973b2536e9bfd2a50df6717fafe43e53c3297e',
 '../../project/layouts/e10c-vault-room-03-study.json':'eb482ae5312566e2261db9ce7eebc5a1869e427f465e9067215402143da058ea'
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Original Room 3 lower climb crop, sampled bounds and marker sightlines. Not ladder mechanics, collision, lift or phone acceptance.',pins,frames:{}};
try{
 for(const view of ['entry','climb','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);await page.waitForSelector('html[data-ready="true"]',{timeout:20000}).catch(e=>{throw Error(errors.join('; '),{cause:e})});
  const m=await page.evaluate(()=>window.azimuthProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.ok(m.meshes>85&&m.ladder===6&&Math.abs(m.ladderBounds[4]-4.63)<1e-4);
  assert.equal(m.gaitTotal,645);assert.equal(m.gaitClear,m.gaitTotal);
  assert.equal(m.ladderTotal,646);assert.equal(m.ladderClear,m.ladderTotal);
  assert.equal(m.markerTotal,6);assert.equal(m.markerVisible,m.markerTotal);
  assert.equal(m.stockLights,4);assert.equal(m.intersections,0);
  assert.ok(m.drawings<320&&m.triangles<290000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
