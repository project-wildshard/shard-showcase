import {headwaterTrailAt} from './morrowpine-headwater-trail-field.mjs';
const at=1040,trail=headwaterTrailAt(at),roof=headwaterTrailAt(at,13.5);
const yaw=Math.atan2(roof.x-trail.x,roof.z-trail.z),C=Math.cos(yaw),S=Math.sin(yaw);
const deck=212.74;
export const MORROW_RIDGE_REST={id:'morrowpine-ridge-rest',name:'Morrowpine · Crown Rest',x:roof.x,z:roof.z,yaw,deck};
export const ridgeRestSeat=(x,z)=>({x:roof.x+C*x+S*z,z:roof.z-S*x+C*z});
export function ridgeRestLocal(x,z){const u=x-roof.x,v=z-roof.z;return {u:C*u-S*v,v:S*u+C*v};}
export const ridgeRestNear=(x,z)=>Math.hypot(x-roof.x,z-roof.z)<1460;
export const ridgeRestEntry=()=>({...ridgeRestSeat(0,-13.6),yaw,pitch:-.022});
export const ridgeRestRamp=v=>212.18+(deck-212.18)*Math.max(0,Math.min(1,(v+10)/6));
const walkSurface=(u,v)=>{
 if(Math.abs(u)<4.56&&v>=-4.01&&v<=5.21)return deck;
 if(Math.abs(u)<1.78&&v>=-10.02&&v<=-3.99)return ridgeRestRamp(v);
 return null;
};
export function ridgeRestFloor(x,z,ground,feet){
 if(Math.abs(x-roof.x)>16||Math.abs(z-roof.z)>16)return ground;
 const {u,v}=ridgeRestLocal(x,z),floor=walkSurface(u,v);
 return floor===null||feet<floor-.66?ground:Math.max(ground,floor);
}
export function ridgeRestClear(s,x,z){
 if(Math.abs(x-roof.x)>16||Math.abs(z-roof.z)>16)return true;
 const p=ridgeRestLocal(s.x,s.z),q=ridgeRestLocal(x,z);
 if(p.v>-3.93&&p.v<5.18&&Math.abs(p.u)<4.52&&s.y>=deck-.45&&s.y<deck+1.18){
  const through=Math.abs(q.u)<1.58&&q.v< -3.80&&q.v> -10.1;
  if(!through&&(Math.abs(q.u)>4.37||q.v>5.0||q.v< -3.91))return false;
 }
 for(const a of [-1,1])for(const b of [-2.86,4.02]){
  if((q.u-a*3.95)**2+(q.v-b)**2<.31**2&&s.y<deck+3.6)return false;
 }
 return true;
}
export const ridgeRestOn=(p)=>{const q=ridgeRestLocal(p.x,p.z);return q.v>-.2&&q.v<4.9&&Math.abs(q.u)<4.4&&Math.abs(p.y-deck)<.37;};
