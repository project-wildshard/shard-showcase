// Far-country shadow maps must be anchored near actual play, not a light
// aimed tens of kilometres away at the original crossing.
export const canFollowShadow=(x,z)=>Math.hypot(x,z)>8700;
export function shadowSeat(x,y,z){
 const wn=Math.round(x/48)*48,yn=Math.round(y/28)*28,zn=Math.round(z/48)*48;
 return {x:wn,y:yn,z:zn,key:wn+':'+yn+':'+zn};
}
export const russetLightStrength=(x,z)=>{
 const d=Math.hypot((x-73044),z-47366),t=Math.max(0,Math.min(1,(d-538)/990));return 1-t*t*(3-2*t);
};
