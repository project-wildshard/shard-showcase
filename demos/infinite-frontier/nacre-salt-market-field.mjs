import {nacreSeat,nacreLocal,nacreWalk} from './nacre-sound-field.mjs';
export const marketRows=[
 [-1572,-13.8,4.35,3.5],[-1558,-13.1,4.2,3.2],[-1534,13.5,4.7,3.65],
 [-1509,-15.7,5.15,3.8],[-1487,15.3,4.1,3.8],[-1471,-13.4,4.8,3.4],
 [-1453,-18.7,5.3,3.95],
];
export const NACRE_SALT_MARKET={id:'nacre-salt-market',name:'Nacre · Salt Market',...nacreSeat(-1510,nacreWalk(-1510)+.2)};
export const NACRE_MARKET_LEDGER={id:'nacre-salt-market-ledger',name:'Nacre · Tide Ledger',...nacreSeat(-1508,nacreWalk(-1508)-11.4)};
export const nacreSaltMarketNear=(x,z)=>Math.hypot(x-NACRE_SALT_MARKET.x,z-NACRE_SALT_MARKET.z)<440;
export function marketDeckSeat(s,u){return nacreSeat(s,nacreWalk(s)+u);}
export function nacreSaltMarketEntry(){
 const a=marketDeckSeat(-1595,0),b=marketDeckSeat(-1578,0);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.024};
}
const obstacles=marketRows.flatMap(([s,side,a,b])=>[-1,1].flatMap(i=>[-1,1].map(j=>({s:s+i*(a/2-.12),v:nacreWalk(s)+side+j*(b/2-.13),r:.24}))));
obstacles.push({...nacreLocal(NACRE_MARKET_LEDGER.x,NACRE_MARKET_LEDGER.z),r:.53});
export function nacreMarketAllows(_state,x,z){
 const q=nacreLocal(x,z);
 return obstacles.every(p=>Math.abs(q.s-p.s)>.64||Math.abs(q.v-p.v)>.64||Math.hypot(q.s-p.s,q.v-p.v)>p.r);
}
export const nacreMarketCanRead=(p,y)=>Math.hypot(p.x-NACRE_MARKET_LEDGER.x,p.z-NACRE_MARKET_LEDGER.z)<2.05&&Math.abs(p.y-y)<2.2;
