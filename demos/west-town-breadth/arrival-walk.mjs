// Continuous player-controlled review corridor. These limits contain
// native roads already present in the shard, not an invisible camera rail.
const inside=(x,z,a,b,c,d)=>x>=a&&x<=b&&z>=c&&z<=d;
export const arrivalStart=Object.freeze({x:-130.27,z:.21,yaw:Math.PI/2,pitch:0});
export const arrivalStops=[
 {label:'West Gate',x:-128,z:0},
 {label:'Guild Street',x:-84,z:0},
 {label:'Civic approach',x:-48.2,z:0},
 {label:'Watercourt turning',x:-36.60,z:6.28},
 {label:'Watercourt bridge',x:-36.27,z:34.02},
 {label:'Pump House',x:-41.70,z:25.92},
];
const first=[-131.75,-48,-2.95,2.95];
const turn=[-50,-36.48,-2.95,3.47];
const shaft=[-38.05,-36.48,1.76,7.75];
const join=[-38.05,-34.75,7.0,22.30];
export function arrivalSurface(x,z,floor){
 if(!(inside(x,z,...first)||inside(x,z,...turn)||inside(x,z,...shaft)||inside(x,z,...join)))return null;
 // Keep clear of the signed obelisk plinth on the civic turning.
 if(inside(x,z,-36.68,-31.1,-3.50,3.47))return null;
 const y=floor(x,z);
 return y!==null&&Number.isFinite(y)&&y>=-.08&&y<=.30?y:null;
}

export function arrivalProgress(s){
 const x=s.x,z=s.z;
 if(x<-100&&z<3.5)return 'West Gate · follow Main Street toward the Beacon Dial.';
 if(x<-51&&z<3.5)return 'Guild Street · follow the colored guild spans into Civic Square.';
 if(z<8)return 'Civic Square · turn right just before the Beacon Dial.';
 if(z<24)return 'Range approach · follow the sound of water into Watercourt.';
 if(x<-42.1&&z<30)return 'Pump House · approach the bronze throttle and press E.';
 if(x<-39&&z<32)return 'West bank · the Pump House arch is ahead.';
 if(z<32)return 'Watercourt · cross the first timber bridge to the Pump House.';
 return 'Watercourt · either timber bridge reaches the west bank.';
}
