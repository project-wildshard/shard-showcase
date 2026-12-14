const Modes=new Set(['auto','high','fast']);
export function readGraphicsChoice(query,saved){
 return Modes.has(query)?query:Modes.has(saved)?saved:'auto';
}
export function makeRenderBudget({mode='auto',base=1,coarse=false}={}){
 let setting=readGraphicsChoice(mode,null),ratio=coarse?.85:1,slow=0,fast=0,elapsed=1100;
 const max=Math.min(1.5,Math.max(.74,base));
 const scale=()=>{
  if(setting==='high')return max;
  if(setting==='fast')return Math.max(.56,Math.min(.70,max*.53));
  return Math.max(.61,Math.min(max*ratio,coarse?1.08:1.5));
 };
 const state=()=>({mode:setting,pixelRatio:Math.round(scale()*1000)/1000,shadowSide:setting==='fast'||setting==='auto'&&ratio<.76?512:1024,
  automaticScale:ratio});
 return {
  state,
  select(choice){if(Modes.has(choice)){setting=choice;slow=0;fast=0;elapsed=1100;}return state();},
  sample(ms,playing=true){
   if(!playing||!Number.isFinite(ms)||ms<=0||setting!=='auto')return false;
   elapsed+=Math.min(ms,320);
   if(ms>46){slow++;fast=Math.max(0,fast-3);}
   else if(ms<23){fast++;slow=Math.max(0,slow-2);}
   else {fast=Math.max(0,fast-1);slow=Math.max(0,slow-1);}
   if(elapsed>1550&&slow>=6&&ratio>.57){
    ratio=Math.max(.56,ratio-.10);slow=0;fast=0;elapsed=0;return true;
   }
   if(elapsed>3800&&fast>=108&&ratio<(coarse?.85:1)){
    ratio=Math.min(coarse?.85:1,ratio+.07);slow=0;fast=0;elapsed=0;return true;
   }
   return false;
  }
 };
}
