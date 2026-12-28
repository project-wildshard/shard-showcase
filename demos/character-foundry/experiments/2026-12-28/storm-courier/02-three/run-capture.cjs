const {chromium}=require('playwright');const fs=require('fs');(async()=>{
 let sp=null;try{sp=require(process.env.SPARTICUZ || 'capture-runtime/deps/node_modules/@sparticuz/chromium')}catch{} let b=await chromium.launch({executablePath:process.env.CHROME_EXECUTABLE||(sp?await sp.executablePath():undefined),headless:true,args:[...(sp?.args||[]),'--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 let p=await b.newPage({viewport:{width:1200,height:1400},deviceScaleFactor:1});let errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 fs.mkdirSync('evidence',{recursive:true});
 for(const [name,url] of Object.entries({front:'front',quarter:'quarter',profile:'side',full:'full',smooth:'quarter&shade=smooth',wind:'quarter&pose=wind'})){
 await p.goto('http://localhost:8765/?view='+url);await p.waitForSelector('body[data-ready=true]',{timeout:12000});await p.waitForTimeout(500);
 if(name==='quarter')console.log(await p.evaluate(()=>window.__courier.stats()));
 await p.screenshot({path:'evidence/'+name+'.png'});
 }console.log(errors);await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
