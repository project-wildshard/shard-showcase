import {gradedRoutes} from './frontier-graded-routes.mjs';
import {chartedSurveySites} from './frontier-survey-cells.mjs';
import {atlasToPixel,atlasToWorld,atlasSpans,continentalLandmarks,CONTINENTAL_ATLAS_SPAN,landmarks,bearingTo} from './frontier-atlas-model.mjs';
const format=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km';
export function attachFrontierAtlas(player,showCompass,fieldSurvey=()=>[]){
 const pop=document.querySelector('#frontier-atlas'),plot=document.querySelector('#atlas-canvas'),ctx=plot.getContext('2d'),markers=document.querySelector('#atlas-landmarks');
 const note=document.querySelector('#atlas-note'),left=document.querySelector('#atlas-out'),right=document.querySelector('#atlas-in'),open=document.querySelector('#open-atlas');
 let zoom=3,generation=0,origin=null,target=null,worker,lastImage=null,lastLayout=null,traces=[],localKnown=[],rumors=[],rumorsReady=false,visibleGraded=[];
 const pin=(a,s,label)=>{
  const p=atlasToPixel(origin,a.x,a.z),scale=plot.width/origin.width;
  if(p.u<4||p.v<4||p.u>origin.width-4||p.v>origin.height-4)return;
  const [x,y]=[p.u*scale,p.v*scale];
  ctx.fillStyle=s;ctx.beginPath();
  if(a.unrecorded){ctx.moveTo(x,y-4.5);ctx.lineTo(x+4.5,y);ctx.lineTo(x,y+4.5);ctx.lineTo(x-4.5,y);ctx.closePath();}
  else if(a.rumor){ctx.moveTo(x-4.8,y+3.6);ctx.lineTo(x,y-5.1);ctx.lineTo(x+4.8,y+3.6);ctx.closePath();}
  else ctx.arc(x,y,label?4.2:3,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle='#ece4ce';ctx.lineWidth=1.13;ctx.stroke();
  if(label){
   ctx.lineWidth=2.75;ctx.lineJoin='round';ctx.strokeStyle='#ebddbd';
   ctx.font=(a.major?'bold 14px Georgia':'600 13px system-ui');
   const labelWidth=ctx.measureText(label).width,textX=x+8+labelWidth+4<plot.width?x+8:x-8-labelWidth;
   ctx.strokeText(label,textX,y-3);ctx.fillStyle='#20251d';ctx.fillText(label,textX,y-3);
  }
 };
 function finishCanvas(){
  if(!lastImage||!origin||!lastLayout||lastLayout.span!==origin.span)return;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(lastImage,0,0,plot.width,plot.height);
  const continental=origin.span>160000;
  if(continental&&target){
   const a=atlasToPixel(origin,player().x,player().z),b=atlasToPixel(origin,target.x,target.z),k=plot.width/origin.width;
   ctx.save();ctx.strokeStyle='#af5f3a';ctx.lineWidth=1.9;ctx.setLineDash([5,5]);ctx.beginPath();
   ctx.moveTo(a.u*k,a.v*k);ctx.lineTo(b.u*k,b.v*k);ctx.stroke();ctx.restore();
  }
  visibleGraded=[];
  if(origin.span<=16000){
   const scale=plot.width/origin.width;
   ctx.save();
   for(const route of gradedRoutes){
    const p=route.points.map(a=>atlasToPixel(origin,a.x,a.z));
    if(!p.some(q=>q.u>=0&&q.u<=origin.width&&q.v>=0&&q.v<=origin.height))continue;
    visibleGraded.push(route.id);
    ctx.beginPath();
    for(const [i,q] of p.entries())i?ctx.lineTo(q.u*scale,q.v*scale):ctx.moveTo(q.u*scale,q.v*scale);
    ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#eae0c3';ctx.lineWidth=4.9;ctx.stroke();
    if(route.water)ctx.setLineDash([3.5,4]);
    ctx.strokeStyle=route.colour;ctx.lineWidth=route.water?2.25:2.17;ctx.stroke();
    if(route.water)ctx.setLineDash([]);
   }
   ctx.restore();
  }
  for(const a of continental?continentalLandmarks:landmarks)pin(a,a.tint??'#a07843',a.major||zoom<=1?a.name:null);
  for(const a of localKnown)pin(a,'#4f7668',zoom<=1?a.name:null);
  for(const a of traces)pin(a,'#6d859e',null);
  for(const a of rumors)pin(a,'#795749',zoom<=1?a.name:null);
  pin(player(),'#eac763','You');
  if(target)pin(target,'#a33a36','Marker');
  if(continental){
   const scale=plot.width*100000/origin.span;
   const x=19,y=plot.height-19;
   ctx.fillStyle='#f1e7cb';ctx.fillRect(x-5,y-17,Math.max(scale,48)+10,24);
   ctx.strokeStyle='#414d45';ctx.lineWidth=1.3;ctx.beginPath();
   ctx.moveTo(x,y-3);ctx.lineTo(x,y+3);ctx.moveTo(x,y);ctx.lineTo(x+scale,y);
   ctx.moveTo(x+scale,y-3);ctx.lineTo(x+scale,y+3);ctx.stroke();
   ctx.fillStyle='#252f28';ctx.font='600 10px system-ui';ctx.fillText('100 km',x,y-6);
   ctx.fillStyle='#f1e7cb';ctx.fillRect(plot.width-30,11,18,30);
   ctx.fillStyle='#29362e';ctx.font='bold 11px Georgia';ctx.fillText('N',plot.width-25,23);
   ctx.beginPath();ctx.moveTo(plot.width-21,26);ctx.lineTo(plot.width-25,35);ctx.lineTo(plot.width-17,35);ctx.closePath();ctx.fill();
  }
 }
 function listMarkers(){
  const p=player();
  markers.replaceChildren();
  const continent=atlasSpans[zoom]>160000;
  const visible=continent?[...continentalLandmarks,...landmarks.filter(a=>!a.major)]:[...landmarks,...localKnown,...traces,...rumors];
  for(const a of visible.map(a=>({...a,m:bearingTo(p,a).walk})).sort((a,b)=>(continent?Number(!!b.major)-Number(!!a.major):0)||a.m-b.m)){
   const b=document.createElement('button');b.type='button';b.dataset.landmark=a.id;
   if(a.unrecorded)b.dataset.trace='untouched';
   if(a.rumor)b.dataset.rumor='exchange';
   b.textContent=a.name+(a.rumor?' (unvisited)':'')+' · '+format(a.m);
   b.onclick=()=>{setTarget(a);pop.close();};markers.append(b);
  }
 }
 function view(){
  if(!worker){
   worker=new Worker(new URL('./frontier-atlas-worker.mjs',import.meta.url),{type:'module'});
   worker.onmessage=({data})=>{
    if(data.generation!==generation)return;
    if(data.error){note.textContent=data.error;return;}
    if(data.rumors){
     rumors=data.rumors;rumorsReady=true;finishCanvas();listMarkers();
     note.textContent=origin.span>160000?(origin.span/1000)+' km across · select a named province to plot a heading':(origin.span/1000)+' km across · diamonds are field traces · triangles are unvisited exchanges';
     return;
    }
    lastLayout=data.layout;
    const c=document.createElement('canvas');c.width=origin.width;c.height=origin.height;
    const tx=c.getContext('2d'),colour=new Uint8ClampedArray(data.result);
    tx.putImageData(new ImageData(colour,c.width,c.height),0,0);
    lastImage=c;finishCanvas();
    note.textContent=(origin.span/1000)+' km across · diamonds are field traces · charting exchanges…';
   };
   worker.onerror=()=>{note.textContent='Terrain map could not be drawn.';};
  }
  const p=player(),width=298,height=180,span=atlasSpans[zoom];
  origin={x:p.x,z:p.z,width,height,span};
  localKnown=fieldSurvey();traces=chartedSurveySites(origin,localKnown);rumors=[];rumorsReady=false;
  note.textContent='Drawing a local terrain survey…';
  visibleGraded=[];
  generation++;worker.postMessage({generation,layout:origin,known:localKnown.map(o=>o.id)});
  left.disabled=zoom===atlasSpans.length-1;right.disabled=zoom===0;
  listMarkers();
 }
 function setTarget(a){target=a;update();finishCanvas();}
 function update(){
  if(!target){showCompass(null);return;}
  const b=bearingTo(player(),target),heading=((b.bearing*180/Math.PI)%360+360)%360;
  showCompass({name:target.name,heading:Math.round(heading)%360,relative:b.relative,distance:b.walk,text:format(b.walk),x:target.x,z:target.z});
 }
 const show=()=>{
  if(pop.open)pop.close();else{document.querySelector('#expeditions')?.close();pop.showModal();view();}
 };
 open.onclick=show;
 document.querySelector('#atlas-continental').onclick=()=>{zoom=atlasSpans.indexOf(CONTINENTAL_ATLAS_SPAN);view();};
 left.onclick=()=>{if(zoom<atlasSpans.length-1){zoom++;view();}};
 right.onclick=()=>{if(zoom>0){zoom--;view();}};
 document.querySelector('#close-atlas').onclick=()=>pop.close();
 document.querySelector('#clear-atlas').onclick=()=>{target=null;update();finishCanvas();};
 plot.onclick=e=>{
  if(!origin||!lastLayout||lastLayout.span!==origin.span)return;
  const b=plot.getBoundingClientRect(),q=atlasToWorld(origin,(e.clientX-b.left)/b.width*origin.width,(e.clientY-b.top)/b.height*origin.height);
  let nearest=null,dist=12*origin.span/b.width;
  for(const a of [...traces,...localKnown,...landmarks,...rumors]){
   const r=Math.hypot(a.x-q.x,a.z-q.z);
   if(r<dist){nearest=a;dist=r;}
  }
  setTarget(nearest??{name:'Survey pin',...q});pop.close();
 };
 window.addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat){e.preventDefault();show();}});
 return {update,visibleGraded:()=>visibleGraded.slice(),isOpen:()=>pop.open,target:()=>target,mapReady:()=>lastImage!==null,rumorCount:()=>rumors.length,rumorsReady:()=>rumorsReady,span:()=>atlasSpans[zoom],closeMap:()=>pop.close(),selectWaypoint:setTarget,clearTarget:()=>setTarget(null)};
}
