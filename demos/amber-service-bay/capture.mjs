import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const pins={
 '../../public/assets/wildshard-art/e5b-keycard-shed-open.glb':'d45a05124a2ee29d575b884bb76fa37d645580252868ffb6d9ba2974240beb05',
 '../../public/assets/wildshard-art/wsc-kit-006-foreman-desk.glb':'bcaa8a98a7c2522f7d8553fcd60d70d14582d440ad79855cfedd63ce50ff7ff7',
 '../../public/assets/wildshard-art/wsc-kit-006-vault-keycard.glb':'53258729cc9e8ec16ea0d7bb08a14c80d9696be1f91374c4fa51e6e9062382cc',
 '../../public/assets/wildshard-art/wsc-prop-058-shipping-container.glb':'8bd1c2bca075256315a8bf5a76b5da489b3e42fca0def63d06088031695232af',
 '../../public/assets/wildshard-art/wsc-module-023-corrugated-yard-fence.glb':'7adef24ac76e756865ec8ddc7ab8c054375759334d0861ce93036791f098d020',
 '../../project/layouts/e5b-keycard-shed-walk.json':'2b9d81d0f643e67cea3faf78a1e8f69439c47af64b20e39ac6c0753d7e309cd3',
};
for(const [file,hash] of Object.entries(pins))
 assert.equal(createHash('sha256').update(await readFile(new URL(file,import.meta.url))).digest('hex'),hash);
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
const proof={scope:'Exact open-shed/desk/card GLBs with decorative, off-axis weather cover. Height and sight-ray checks only; no controller, stealth, item, progression, native staging or device QA.',pins,frames:{}};
try{
 for(const view of ['arrival','rain','desk'])for(const [name,w,h,mobile] of [['desktop',1320,800,false],['portrait',402,874,true]]){
  const page=await b.newPage({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())});
  await page.goto(url+'?view='+view);
  try{await page.waitForSelector('html[data-ready="true"]',{timeout:25000});}catch(e){throw Error(errors.join('; '),{cause:e});}
  const m=await page.evaluate(()=>window.bayProof());const key=view+'-'+name;
  await page.screenshot({path:out+'/'+key+'.png'});console.log(key,JSON.stringify(m));
  assert.equal(m.view,view);assert.deepEqual(m.desk,[-.7,.2145,-.46]);assert.deepEqual(m.card,[-.38,1.128,-.36]);
  assert.equal(m.lane,759);assert.equal(m.clear,m.lane);assert.equal(m.grounded,m.lane);
  assert.equal(m.sight,6);assert.equal(m.seen,6);
  assert.ok(m.draws<330&&m.triangles<210000);assert.deepEqual(errors,[]);
  proof.frames[key]={viewport:[w,h],...m};await page.close();
 }
 await writeFile(out+'/proof.json',JSON.stringify(proof,null,2)+'\n');
}finally{await b.close()}
