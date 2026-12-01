import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 './w0b-west-gate-donor.glb':'1be86ecffee55b50098f1d8fd75890fb3621ac4d200d2be7c7773eb3e42c5aca',
 './donor-nodes.json':'407c0f6031bb17a2b867249f8041230701129a3b547960e6f0310bebac4703b0',
 '../../public/assets/wildshard-art/w0b-town-gate-nameplates.glb':'2daf80f5fa5f5bcdf22aeec26d2113a72d36250c864064fdb403d9a50718e480',
 '../../project/layouts/w0b-north-west-gate-fit.json':'575b01f18a47e5e06de1d9cdff53d2173769ac00d25cda7eae5cfc88619a4e06',
 '../../project/layouts/w0b-native-town-gates-proof.json':'761180ca50fd87a437079a9618e4057f1b96ce2877b7ee5ac8874fa784491ae7',
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Selected unchanged W0b art geometry, original West Gate sign fit and off-route verge kit. No physics retest, map install or physical phone.',sourceSemantic:'e6bbb20e18adbc863c18fd637211e6c8a35ae4a01deed667d071f4850dce7b4f',sourcePrimitives:2692,pins,frames:{}};
try{
 for(const view of ['arrival','town','detail'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:20000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.mosslineProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.anchor,[-128,0]);assert.deepEqual(m.sign,[.83,5.83,0]);assert.equal(m.yaw,90);assert.equal(m.bareWidth,12);
  assert.equal(m.corridor,1691);assert.equal(m.ground,m.corridor);assert.equal(m.clear,m.corridor);
  assert.equal(m.span,164);assert.equal(m.span,m.spanPass);
  assert.ok(m.draws<330&&m.triangles<190000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
