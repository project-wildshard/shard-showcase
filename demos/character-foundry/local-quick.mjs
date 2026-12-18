import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {resolve} from 'node:path';
import {mkdirSync} from 'node:fs';
const [origin='http://127.0.0.1:8000/demos/character-foundry/',out='/tmp/wildshard-character-foundry']=process.argv.slice(2);
if(!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(origin))throw new Error('Point this smoke test at a local HTTP server.');
mkdirSync(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
const p=await b.newPage({viewport:{width:1150,height:760}});
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack);});p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('404'))errors.push(m.text());});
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
 await sel('body','Bram');
 await sel('slot-pants','ironward-pants-0');await sel('slot-gloves','ironward-gloves-0');await sel('slot-boots','ironward-boots-0');
 await p.locator('aside').evaluate(e=>{e.scrollTop=0;});
 await p.screenshot({path:resolve(out,'character-foundry-plate.png')});
 await sel('body','Mira');await sel('face','Heart');await sel('hair','Braids');await p.click('#move');
 await sel('slot-robe','thornrunner-robe-0');assert.deepEqual(Object.keys(await kit()).sort(),['boots','gloves','robe','shoulders']);
 await p.screenshot({path:resolve(out,'character-foundry-robe.png')});
 assert.equal(await p.evaluate(()=>document.body.dataset.body),'Mira');
 await p.click('#reset');assert.deepEqual(await kit(),{});
 assert.deepEqual(errors,[]);
 console.log('Native base/plate/robe including procedural shaders passed');
}finally{await b.close();}
