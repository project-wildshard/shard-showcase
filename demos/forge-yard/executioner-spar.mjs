// The diagnostic strikes once at Blender frame 41 (clip time 41/30, elapsed 40/30).
// Use a forgiving glove-centered gameplay disc, not rendered mesh collision.
export const EXECUTIONER=Object.freeze({
 id:'foundry-executioner-study',name:'Foundry Executioner',model:'strike-study.glb',
 attack:'executioner',hp:57,radius:.47,height:1.98,pace:0,
 windup:34/30,active:12/30,recover:14/30,contact:6/30,damage:18,reach:1.24,
 rule:'Local spar · close the gap, then read the planted strike.',
});
export const EXECUTIONER_RETURN=Object.freeze({
 ...EXECUTIONER,model:'return-study.glb',recover:44/30,
});
export const STALK_STEP=Object.freeze({stride:1.152,seconds:36/30,firstKey:1/30});
export const EXECUTIONER_STALK=Object.freeze({
 ...EXECUTIONER_RETURN,model:'stalk-finish.glb',pace:.96,
 rule:'Local spar · watch the approach and read the planted strike.',
});
export const TURN_STEP=Object.freeze({seconds:24/30,trigger:Math.PI/3,angle:Math.PI/2});
export const EXECUTIONER_TURN=Object.freeze({
 ...EXECUTIONER_STALK,model:'turn-finish.glb',turnStep:true,
});
export function turnHeading(b){
 const p=Math.min(1,Math.max(0,b.t/TURN_STEP.seconds));
 const angle=TURN_STEP.angle*b.turnSign*p*p*(3-2*p);
 const [x,z]=b.turnFrom,co=Math.cos(angle),si=Math.sin(angle);
 return [x*co+z*si,z*co-x*si];
}
export const BELLOWS_BREAK=Object.freeze({hitPoints:38,wind:32/30,active:9/30,contact:4/30,recover:16/30,
 radius:1.36,offset:.65,damage:26});
export const EXECUTIONER_BELLOWS=Object.freeze({
 ...EXECUTIONER_TURN,bellowsEnabled:true,model:'bellows-finish.glb',
});
export function bellowsPhase(b){
 const {wind,active,recover}=BELLOWS_BREAK;
 return b.state==='windup'?Math.min(wind,b.t):b.state==='active'?wind+Math.min(active,b.t):
  b.state==='recover'?wind+active+Math.min(recover,b.t):0;
}
const interval=[
 ['windup',0,34/30],['active',34/30,46/30],['recover',46/30,null]
];
export function executionerPhase(b){
 const span=interval.find(([state])=>state===b.state);
 if(!span)return 0;
 const [,first,last]=span;
 return Math.min(last??first+b.recover,first+Math.max(0,b.t));
}
export function executionerTouches(b,p){
 const [u,v]=b.lock;
 const x=b.x+v*.30+u*.90,z=b.z-u*.30+v*.90;
 return Math.hypot(p.x-x,p.z-z)<=p.r+.24;
}
