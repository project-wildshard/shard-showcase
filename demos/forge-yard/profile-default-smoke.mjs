import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const u=new URL(process.argv[2]??'http://127.0.0.1:5358/demos/forge-yard/');
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader',...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')]});
try{
 const p=await b.newPage({viewport:{width:960,height:650}});
 p.setDefaultTimeout(72000);
 const out=[];
 for(const suffix of ['','?study=executioner&opponent=sentry']){
  u.search=suffix;await p.goto(u.href);
  await p.waitForFunction(()=>['ready','error'].includes(document.querySelector('#yard').dataset.state));
  const d=await p.locator('#yard').evaluate(x=>({...x.dataset}));
  assert.equal(d.state,'ready');assert.equal(d.enemy,'WSC-ENM-001');
  assert(!d.spar&&!d.gazeStudy&&!d.lens);
  out.push({query:suffix,rival:d.enemy,state:d.state});
 }
 console.log(JSON.stringify(out,null,2));
}finally{await b.close();}
