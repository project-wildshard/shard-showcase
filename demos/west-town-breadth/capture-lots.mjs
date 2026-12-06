import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {poses} from './poses.mjs';
const [url,out,view='desktop',keys='all']=process.argv.slice(2),dims=view==='portrait'?[390,760]:[1280,740];
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:[...JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]'),'--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:dims[0],height:dims[1]},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text());}});
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',{},{timeout:140000});
 const check=await page.evaluate(()=>window.reviewReceipt());
 const candidates=await page.evaluate(()=>window.lotAudit());
 const survey=keys==='survey'?await page.evaluate(()=>window.lotSurvey()):null;
 const sightlines=keys==='sightlines'?await page.evaluate(()=>window.streetSightlines()):null;
 const cornerSightlines=keys==='corner-sightlines'?await page.evaluate(()=>window.cornerSightlines()):null;
 const narrow=keys==='narrow-sightlines'?await page.evaluate(()=>window.narrowSightlines()):null;
 const exteriorSkyline=keys==='outer-skyline'?await page.evaluate(()=>window.exteriorSkyline()):null;
 const weakLanes=keys==='weak-lanes'?await page.evaluate(()=>window.weakLaneViews()):null;
 const result={weakLanes,view,check,candidates,survey,sightlines,cornerSightlines,narrow,exteriorSkyline,shots:[]};
 const selection=keys==='weak-lanes'?weakLanes.filter(x=>x.pose).map(x=>x.key):keys==='outer-skyline'?exteriorSkyline.filter(x=>x.pose).map(x=>x.key):keys==='narrow-sightlines'?narrow.filter(x=>x.pose).map(x=>x.key):keys==='corner-sightlines'?cornerSightlines.filter(v=>v.pose).map(v=>v.key):keys==='sightlines'?sightlines.filter(v=>v.pose).map(v=>v.key):keys==='survey'?survey.flatMap(v=>v.choice?[v.choice.key]:[]):keys==='corners'?candidates.filter(c=>c.chosen&&((c.lot>=10&&c.lot<=16)||(c.lot>=28&&c.lot<=32)||[1,5,8,9].includes(c.lot))).map(c=>c.key):keys==='sample'?candidates.filter(c=>c.chosen&&c.lot<=14&&(c.lot<10||c.lot%2===0)).map(c=>c.key):keys.split(',');
 for(const key of selection){
  const metrics=await page.evaluate(k=>window.reviewAt(k),key);
  await page.screenshot({path:out+'/'+view+'-'+key+'.png',timeout:90000});result.shots.push(metrics);
 }
 if(errors.length)throw Error(errors.join('\n'));
 await writeFile(out+'/'+view+'-receipt.json',JSON.stringify(result,null,2)+'\n');
}finally{
 let timer;await Promise.race([browser.close().catch(()=>{}),new Promise(r=>timer=setTimeout(r,6000))]);clearTimeout(timer);
}
