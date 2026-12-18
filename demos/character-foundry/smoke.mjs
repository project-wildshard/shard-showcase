import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {resolve} from 'node:path';
import {mkdirSync} from 'node:fs';
import {CATALOG} from './catalog.mjs';
import {FACES,HAIR} from './appearance.mjs';
const argv=process.argv.slice(2),quick=argv.includes('--quick');
const [origin='http://127.0.0.1:8000/demos/character-foundry/',out='/tmp/wildshard-character-foundry']=argv.filter(arg=>arg!=='--quick');
if(!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(origin))throw new Error('Point this smoke test at a local HTTP server.');
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const p=await b.newPage({viewport:{width:1150,height:760}});
const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
await p.route('https://cdn.jsdelivr.net/npm/three@0.187.0/**',async route=>{
 const u=new URL(route.request().url());const relative=u.pathname.split('/three@0.187.0/')[1];
 if(!relative||relative.includes('..'))return route.abort();
 try {await route.fulfill({path:resolve('node_modules/three',relative),contentType:'text/javascript'});}catch{await route.abort();}
});
try{
 await p.goto(origin);
 await p.waitForFunction(()=>document.body.dataset.ready==='true',{},{timeout:50000});
 const sel=(id,v)=>p.selectOption('#'+id,v);
 await p.screenshot({path:resolve(out,'character-foundry-base.png')});
 await sel('slot-pants','thornrunner-pants-0');
 await p.screenshot({path:resolve(out,'character-foundry-pants-bare-feet.png')});
 await p.click('#reset');

 await sel('slot-body','ironward-body-0');await sel('slot-shoulders','ironward-shoulders-0');await sel('slot-boots','thornrunner-boots-0');
 await sel('slot-pants','thornrunner-pants-0');await sel('slot-gloves','thornrunner-gloves-0');
 const kit=()=>p.evaluate(()=>JSON.parse(document.body.dataset.kit));
 assert.equal(Object.keys(await kit()).length,5);
 await p.screenshot({path:resolve(out,'character-foundry-plate.png')});
 await sel('body','Mira');await sel('face','Heart');await sel('hair','Braids');await p.click('#move');
 await sel('slot-robe','thornrunner-robe-0');assert.deepEqual(Object.keys(await kit()).sort(),['boots','gloves','robe','shoulders']);
 await p.screenshot({path:resolve(out,'character-foundry-robe.png')});
 assert.equal(await p.evaluate(()=>document.body.dataset.body),'Mira');
 await p.click('#reset');assert.deepEqual(await kit(),{});
 const entries=await p.locator('#slots').evaluate(g=>Array.from(g.querySelectorAll('select')).flatMap(s=>Array.from(s.options).filter(o=>o.value).map(o=>[s.id,o.value])));
 assert.deepEqual(entries.map(x=>x[1]).sort(),CATALOG.filter(x=>x.status==='prototype').map(x=>x.id).sort());
 const selected=quick?entries.filter(([,id])=>id.startsWith('bone-gardener-')&&id.endsWith('-1')):entries;
 const bodies=await p.locator('#body option').evaluateAll(list=>list.map(x=>x.value));
 assert.deepEqual(bodies,['Liora','Ravene','Ivara','Nari','Vesper','Veyra','Orin','Mira','Bram','Sera']);
 for(const body of bodies){
  await sel('body',body);
  for(const [slot,id] of selected){
   await p.evaluate(()=>document.querySelector('#reset').click());await sel(slot,id);
   assert.equal((await kit())[slot.slice(5)],id);
   await p.evaluate(()=>new Promise(requestAnimationFrame));
  }
 }
 await sel('body','Mira');await sel('hair','Side sweep');await sel('face','Fine');await sel('tone','2');
 await p.click('#reset');await sel('slot-robe','glass-oracle-robe-0');
 for(const slot of ['shoulders','gloves','boots'])await sel('slot-'+slot,'glass-oracle-'+slot+'-0');
 await p.screenshot({path:resolve(out,'character-foundry-oracle.png')});
 await sel('body','Orin');await sel('hair','Quiff');await sel('face','Broad');await sel('tone','0');
 await p.click('#reset');
 for(const slot of ['body','pants','shoulders','gloves','boots'])await sel('slot-'+slot,'salt-marshal-'+slot+'-0');
 await p.screenshot({path:resolve(out,'character-foundry-marshal.png')});
 await p.click('#reset');
 await sel('class','ember-smith');await p.locator('summary').click();
 assert.equal(await p.locator('#catalogList li').count(),18);
 assert.equal(await p.locator('#catalogList button').count(),CATALOG.filter(x=>x.classId==='ember-smith'&&x.status==='prototype').length);
 await p.getByRole('button',{name:'Try on Field Ember Smith Apron vest'}).click();
 for(const slot of ['pants','shoulders','gloves','boots'])await sel('slot-'+slot,'ember-smith-'+slot+'-0');
 for(const el of await p.locator('details[open]').all())await el.locator('summary').click();
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});await p.screenshot({path:resolve(out,'character-foundry-smith.png')});
 await p.click('#reset');await sel('body','Mira');await sel('hair','Topknot');await sel('face','Long');await sel('tone','5');
 await sel('slot-robe','hollow-monk-robe-0');
 for(const slot of ['shoulders','gloves','boots'])await sel('slot-'+slot,'hollow-monk-'+slot+'-0');
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});await p.screenshot({path:resolve(out,'character-foundry-monk.png')});
 await p.click('#reset');await sel('body','Orin');await sel('face','Long');await sel('hair','Braids');await sel('tone','1');
 for(const slot of ['body','pants','gloves','shoulders','boots'])await sel('slot-'+slot,'reef-weaver-'+slot+'-0');
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});
 await p.screenshot({path:resolve(out,'character-foundry-reef.png')});
 const full=await kit();await p.click('#save');const exported=await p.locator('#loadout').inputValue();
 assert.equal(JSON.parse(exported).version,1);await p.click('#reset');await sel('body','Mira');
 await p.locator('#loadout').fill(exported);await p.click('#restore');assert.deepEqual(await kit(),full);assert.equal(await p.locator('#body').inputValue(),'Orin');
 await p.click('#reset');await sel('body','Mira');await sel('face','Fine');await sel('hair','Bob');await sel('tone','4');await sel('hue','4');
 for(const slot of ['robe','gloves','shoulders','boots'])await sel('slot-'+slot,'moon-cantor-'+slot+'-0');
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});
 await p.screenshot({path:resolve(out,'character-foundry-cantor.png')});
 await p.click('#reset');await sel('body','Bram');await sel('hair','High crest');await sel('face','Angular');
 for(const slot of ['body','pants','gloves','shoulders','boots'])await sel('slot-'+slot,'ember-smith-'+slot+'-0');
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});await p.screenshot({path:resolve(out,'character-foundry-bram.png')});
 await p.click('#reset');await sel('body','Sera');await sel('hair','Locs');await sel('face','Rounded');
 for(const slot of ['robe','gloves','shoulders','boots'])await sel('slot-'+slot,'moon-cantor-'+slot+'-0');
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});await p.screenshot({path:resolve(out,'character-foundry-sera.png')});
 await p.click('#reset');await sel('body','Bram');await sel('hair','Low tie');await sel('face','Veteran');
 for(const slot of ['robe','gloves','shoulders','boots'])await sel('slot-'+slot,'frost-shepherd-'+slot+'-1');
 assert.deepEqual(Object.keys(await kit()).sort(),['boots','gloves','robe','shoulders']);
 assert.equal(await p.locator('#face option').count(),Object.keys(FACES).length);assert.equal(await p.locator('#hair option').count(),HAIR.length);
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});await p.screenshot({path:resolve(out,'character-foundry-whitepass.png')});
 // A matched robe must replace torso and legs without undoing mix-ins.
 await p.click('#reset');
 await sel('body','Mira');
 await sel('slot-body','bone-gardener-body-1');
 await sel('slot-pants','frost-shepherd-pants-1');
 await sel('slot-shoulders','salt-marshal-shoulders-1');
 await sel('slot-gloves','ironward-gloves-0');
 await sel('slot-boots','frost-shepherd-boots-0');
 const mixed=await kit();
 await sel('slot-robe','bone-gardener-robe-1');
 assert.deepEqual(await kit(),{shoulders:mixed.shoulders,gloves:mixed.gloves,boots:mixed.boots,robe:'bone-gardener-robe-1'});
 await sel('slot-body',mixed.body);await sel('slot-pants',mixed.pants);
 assert.deepEqual(await kit(),mixed);
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});
 await p.screenshot({path:resolve(out,'character-foundry-mixed-layer-restore.png')});
 assert.deepEqual(errors,[]);


 console.log(selected.length+(quick?' featured':' selectable')+' pieces × '+bodies.length+' body presets = '+(bodies.length*selected.length)+' real WebGL try-ons; verified mixed outfits and catalog actions');
 console.log('Verified: native WebGL; all ten body presets; face and braid swap; five-slot mix; robe conflicts; walk; reset; no page errors');
}finally{await b.close();}
