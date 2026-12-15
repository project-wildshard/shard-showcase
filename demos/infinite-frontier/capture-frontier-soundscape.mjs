import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const [url,out]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BINARY,args:JSON.parse(process.env.CHROMIUM_EXTRA_ARGS??'[]')});
try{
 const p=await b.newPage({viewport:{width:790,height:445}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await p.addInitScript(()=>{
  const connect=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(to,...args){
   if(to===this.context.destination&&!window.nativeSfxProbe){
    const a=this.context.createAnalyser();a.fftSize=1024;
    const zero=this.context.createGain();zero.gain.value=0;
    connect.call(this,a);connect.call(a,zero);connect.call(zero,to);
    const buf=new Float32Array(a.fftSize);
    window.nativeSfxProbe=()=>{a.getFloatTimeDomainData(buf);return Math.sqrt(buf.reduce((acc,x)=>acc+x*x,0)/buf.length);};
   }
   return connect.call(this,to,...args);
  };
 });
 const get=()=>p.evaluate(()=>({a:window.frontierState().soundscape,mode:window.frontierState().travelMode,rms:window.nativeSfxProbe?.()??0}));
 const wait=async(fn,ms=180000)=>{let q;for(let end=Date.now()+ms;Date.now()<end;){
  q=await get();assert(errors.length===0,JSON.stringify(errors));if(fn(q))return q;
  await new Promise(r=>setTimeout(r,160));
 }throw Error(JSON.stringify({q,errors}));};
 await p.goto(url+'?entry=glasscoil-amber-shore&graphics=fast',{waitUntil:'domcontentloaded',timeout:125000});
 await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',{}, {timeout:125000});
 const idle=await get();assert(!idle.a.enabled&&!idle.a.running&&idle.rms===0);
 await p.getByRole('button',{name:'Game sound'}).click();
 await wait(q=>q.a.enabled&&q.a.running&&q.rms>.00012);
 await p.getByRole('button',{name:'Walk the frontier',exact:true}).click();
 await p.keyboard.down('ArrowUp');let steps,water;
 try{steps=await wait(q=>q.a.steps>2&&q.mode==='walking'&&q.rms>.0002);water=await wait(q=>q.a.strokes>2&&q.mode==='swimming'&&q.a.profile?.strike==='water'&&q.rms>.001);}
 finally{await p.keyboard.up('ArrowUp');}
 await p.getByRole('button',{name:'Game sound'}).click();
 const off=await wait(q=>!q.a.enabled&&q.rms<.000015);
 await writeFile(out+'/receipt.json',JSON.stringify({steps:steps.a.steps,strokes:water.a.strokes,idleRms:idle.rms,walkingRms:steps.rms,swimRms:water.rms,mutedRms:off.rms,errors},null,2)+'\n');
}finally{await b.close();}
