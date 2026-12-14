import {arrivalStart,arrivalSurface,arrivalProgress} from "./arrival-walk.mjs";
// Player-controlled Watercourt slice; does not attach to the live game.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const mid=z=>-40.04+.17*Math.sin((z-24)*.27)+.10*Math.sin(z*.71);
const span=z=>(1.095+.119*Math.sin(z*.29)+.072*Math.sin(z*.87))*Math.min(.84+.42*smooth(z,22.36,23.46),.84+.42*(1-smooth(z,57.15,58.35)),1.0);
export function watercourtSurface(x,z,floorY,workroom=false){
 if(workroom&&x<-41.81){
  const room=x>=-50.33&&x<=-42.61&&z>=23.0&&z<=29.82;
  const portal=x>=-42.76&&x<=-41.81&&Math.abs(z-25.92)<.77;
  if(room||portal){
   // A widened route allows the user to get around the pump; the
   // moving flywheel, workbenches and walls remain solid in this slice.
   if(room&&(x<-46.11&&x>-49.03&&z>25.32&&z<28.41||
             x<-44.26&&z<23.63||x<-46.28&&z>29.12))return null;
   return .231;
  }
  if(x< -42.05)return null;
 }

 if(x< -42.05||x> -33.15||z<21.70||z>58.84)return null;
 const ground=floorY(x,z);
 if(ground===null||!Number.isFinite(ground)||ground<-.08||ground>.37)return null;
 for(const [cz,w,lift] of [[34.02,3.24,.125],[51.85,2.06,.192]]){
  if(Math.abs(z-cz)<w*.50-.17&&x>=-41.64&&x<=-38.43)
   return .113+lift*Math.sin(clamp((x+41.64)/3.21,0,1)*Math.PI)**1.30;
 }
 if(z>=22.36&&z<=58.35&&Math.abs(x-mid(z))<=span(z)+.12)return null;
 if(x< -41.34&&z>24.84&&z<30.78)return .24;
 return ground;
}
const initial=()=>({x:-37.80,z:34.02,yaw:-Math.PI/2,pitch:0});
export function watercourtStep(s,input,seconds,floorY,workroom=false,arrival=false){
 const surface=(a,b)=>watercourtSurface(a,b,floorY,workroom)??(arrival?arrivalSurface(a,b,floorY):null);
 return stepNativeWalk(s,input,seconds,surface,()=>{const p=arrival?arrivalStart:initial();return {...p,y:floorY(p.x,p.z)??.07};});
}
// A delayed display frame can take several bounded stock collision steps.
// The art preview uses this on slow devices; default Watercourt stays unchanged.
export function stepWatercourtFrame(state,input,seconds,floorY,workroom=false,arrival=false,adaptive=false){
 if(!adaptive)return watercourtStep(state,input,seconds,floorY,workroom,arrival);
 const wait=clamp(Number(seconds)||0,0,.175),chunks=Math.max(1,Math.ceil(wait/.045));
 const per={...input,dx:(Number(input.dx)||0)/chunks,dy:(Number(input.dy)||0)/chunks};
 for(let i=0;i<chunks;i++)state=watercourtStep(state,per,wait/chunks,floorY,workroom,arrival);
 return state;
}
export function stepNativeWalk(s,input,seconds,surface,recover){
 const dt=clamp(Number(seconds)||0,0,.05),speed=input.fast?4.36:2.74;
 const f=(input.forward?1:0)-(input.back?1:0),a=(input.right?1:0)-(input.left?1:0);
 const yaw=s.yaw+Number(input.turn??0)*dt*1.75+Number(input.dx??0)*.0042;
 const pitch=clamp(s.pitch-Number(input.dy??0)*.0041,-1.24,1.19),n=Math.hypot(f,a)||1;
 const vx=(Math.sin(yaw)*f-Math.cos(yaw)*a)*speed/n,vz=(Math.cos(yaw)*f+Math.sin(yaw)*a)*speed/n;
 let {x,z}=s,y=surface(x,z);
 if(y===null)return recover();
 const nx=x+vx*dt,nz=z+vz*dt,side=surface(nx,z);
 if(side!==null&&Math.abs(side-y)<=.26){x=nx;y=side;}
 const advance=surface(x,nz);
 if(advance!==null&&Math.abs(advance-y)<=.26){z=nz;y=advance;}
 return {x,z,y,yaw,pitch};
}
export const canUseSluice=(s,workroom=false)=>Math.hypot(s.x+41.69,s.z-28.15)<1.40||workroom&&Math.hypot(s.x+45.16,s.z-28.64)<1.38;
export function mountWatercourtWalk({floorY,render,toggleWater,tickWater=()=>{},workroom=false,arrival=false,experience=null,adaptiveArrivalFrame=false}){
 const pane=document.createElement('section'),status=document.createElement('div'),row=document.createElement('div');
 pane.setAttribute('aria-label',experience?.controlsLabel??'Watercourt walk controls');
 pane.style.cssText='position:fixed;z-index:10;right:12px;bottom:12px;width:min(325px,calc(100vw - 24px));padding:12px;background:#1c2623e8;border:1px solid #c9b38b88;color:#fff8e7;border-radius:8px;box-sizing:border-box;font:14px system-ui';
 const add=(text,aria=text)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-label',aria);b.style.cssText='padding:8px;margin:2px;background:#e4d7bc;color:#302d24;border:0;border-radius:3px;touch-action:none;font:inherit';row.append(b);return b;};
 const startLabel=experience?.label??(arrival?'Walk from West Gate':'Walk the Watercourt');
 const play=add(startLabel),use=add('Use sluice');use.hidden=!!experience;play.setAttribute('aria-pressed','false');let active=false,opened=true,lastWay='';
 pane.append(row,status);document.body.append(pane);
 const held=new Set();let state=experience?{...experience.origin}:arrival?{...arrivalStart}:workroom?{...initial(),x:-41.62,z:25.92}:initial(),dx=0,dy=0,last=0,startTime=0,drag=null,windowFrame=0;
 const canvas=document.querySelector('canvas');
 for(const [title,key,desc] of [['↑','w','forward'],['←','a','left'],['↓','s','back'],['→','d','right']]){
  const button=add(title,'Walk '+desc);button.hidden=true;
  button.onpointerdown=e=>{held.add(key);button.setPointerCapture(e.pointerId);};
  button.onpointerup=button.onpointercancel=()=>held.delete(key);
 }
 function placement(){
  const e=[state.x,(state.y??.07)+1.7,state.z];
  return {eye:e,aim:[e[0]+Math.sin(state.yaw)*5*Math.cos(state.pitch),e[1]+Math.sin(state.pitch)*5,e[2]+Math.cos(state.yaw)*5*Math.cos(state.pitch)]};
 }
 function exchange(){
  if(!active||experience||!canUseSluice(state,workroom))return;
  opened=toggleWater();status.textContent=opened?'Sluice open. Water is flowing.':'Sluice throttled. Water slows.';
 }
 function next(now){
  if(!active)return;
  const dt=last?(now-last)/1000:0;last=now;
  const input={forward:held.has('w')||held.has('arrowup'),back:held.has('s')||held.has('arrowdown'),left:held.has('a'),right:held.has('d'),fast:held.has('shift'),
   turn:(held.has('arrowright')?-1:0)+(held.has('arrowleft')?1:0),dx,dy};
  const previous=state;
  if(experience?.adaptiveTime){
   const wait=clamp(dt,0,.175),chunks=Math.max(1,Math.ceil(wait/.045));
   const per={...input,dx:input.dx/chunks,dy:input.dy/chunks};
   const recover=()=>{const p=experience.origin;return {...p,y:experience.surface(p.x,p.z)};};
   for(let i=0;i<chunks;i++)state=stepNativeWalk(state,per,wait/chunks,experience.surface,recover);
  }else state=experience?stepNativeWalk(state,input,dt,experience.surface,()=>{
   const p=experience.origin;return {...p,y:experience.surface(p.x,p.z)};
  }):stepWatercourtFrame(state,input,dt,floorY,workroom,arrival,adaptiveArrivalFrame);
  dx=dy=0;
  tickWater((now-startTime)/1000);use.disabled=!!experience||!canUseSluice(state,workroom);
  if(experience||arrival){const n=(experience?.progress??arrivalProgress)(state);if(n!==lastWay){status.textContent=n;lastWay=n;}}
  if(!experience?.renderOnlyWhenMoved||dt===0||!['x','y','z','yaw','pitch'].every(k=>previous[k]===state[k])){
   const c=placement();render(c.eye,c.aim);
  }
  windowFrame=requestAnimationFrame(next);
 }
 play.onclick=()=>{
  active=!active;play.textContent=active?'Exit walk':startLabel;play.setAttribute('aria-label',play.textContent);play.setAttribute('aria-pressed',String(active));
  for(const b of Array.from(row.children).slice(2))b.hidden=!active;
  if(active){canvas.style.touchAction='none';last=0;startTime=performance.now();windowFrame=requestAnimationFrame(next);
   status.textContent=experience?'WASD or arrows. Drag to look.':'WASD or arrows. Drag to look. Use the sluice beside the wheel.';}
  else{held.clear();cancelAnimationFrame(windowFrame);canvas.style.touchAction='';status.textContent='';}
 };
 use.onclick=exchange;use.disabled=true;
 window.addEventListener('keydown',e=>{
  if(!active)return;const key=e.key.toLowerCase();
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','e','escape'].includes(key))e.preventDefault();
  if(key==='e'&&!e.repeat)exchange();else if(key==='escape'&&!e.repeat)play.click();else held.add(key);
 });
 window.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>held.clear());
 canvas.addEventListener('pointerdown',e=>{if(!active)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;dx+=drag.x-e.clientX;dy+=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;});
 canvas.addEventListener('pointerup',()=>{drag=null;});canvas.addEventListener('pointercancel',()=>{drag=null;});
 return {getState:()=>({...state,active,opened}),placement};
}
