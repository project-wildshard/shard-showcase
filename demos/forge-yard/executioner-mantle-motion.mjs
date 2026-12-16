const clamp01=n=>Math.min(1,Math.max(0,n));

export function mantleTarget(state,{bellows=false,stride=0,phase=0}={}){
 switch(state){
  case 'move': return .17+clamp01(stride)*(.24+.14*Math.sin(phase*2*Math.PI)**2);
  case 'turn': return .68;
  case 'windup': return bellows?.28:.16;
  case 'active': return bellows?1:.62;
  case 'recover': return bellows?.16:.08;
  case 'hit': return .33;
  default:return 0;
 }
}

// No gate or damage code reads the cloth. Reset the morph when defeated so
// the authored knockout still rests on its fitted floor contact.
export function advanceMantle(weight,dt,state,options){
 if(state==='defeat')return 0;
 const target=mantleTarget(state,options);
 const rate=target>weight?15:6.4;
 const t=Math.max(0,Math.min(.08,dt));
 const next=weight+(target-weight)*(1-Math.exp(-rate*t));
 return Math.abs(next)<.0001?0:clamp01(next);
}

const smooth = v => {const t=clamp01(v);return t*t*(3-2*t);};

// The forearm folds the short shoulder tuck during its crossing only.
// This cut is cosmetic: combat timing and hit resolution never read it.
export function forearmTuckWeight(state,{bellows=false,strikeTime=0,strikeWeight=1}={}){
 if(bellows||!['windup','active','recover'].includes(state))return 0;
 const lift=smooth((strikeTime-.54)/.17)*smooth((1.36-strikeTime)/.22);
 return lift*clamp01(strikeWeight);
}

export function bindExecutionerMantle(root){
 const bindings=[],tucks=[];
 root.traverse(node=>{
  const slot=node.morphTargetDictionary?.MantleDrag;
  if(Number.isInteger(slot)&&node.morphTargetInfluences)bindings.push([node.morphTargetInfluences,slot]);
  const tuck=node.morphTargetDictionary?.ForearmTuck;
  if(Number.isInteger(tuck)&&node.morphTargetInfluences)tucks.push([node.morphTargetInfluences,tuck]);
 });
 if(!bindings.length)return null;
 let weight=0,forearmTuck=0;
 for(const [influences,index] of [...bindings,...tucks])influences[index]=0;
 return {
  pieces:bindings.length,
  get forearmTuck() {return forearmTuck;},
  step(dt,state,options){
   weight=advanceMantle(weight,dt,state,options);
   for(const [influences,index] of bindings)influences[index]=weight;
   forearmTuck=tucks.length?forearmTuckWeight(state,options):0;
   for(const [influences,index] of tucks)influences[index]=forearmTuck;
   return weight;
  },
 };
}
