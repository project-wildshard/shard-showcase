import {groundAtWalk,land,WATER,hash,clip} from './world.mjs';
export const MIGRATION_CELL=2048;
const CACHE=new Map();
const point=(p,angle,r)=>({x:p.x+Math.sin(angle)*r,z:p.z+Math.cos(angle)*r});
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const protectedAreas=[[0,0,8900],[9800,8200,3300],[-19200,-9650,2800],[-17100,15880,2200],[24750,-16800,1600],[-1200,19380,1880]];
const clearGround=(x,z)=>{
 const h=groundAtWalk(x,z);return h>WATER+3.1&&h<245&&Math.abs(groundAtWalk(x+3.5,z)-h)<1.63&&Math.abs(groundAtWalk(x,z+3.5)-h)<1.63;
};
export function migrationCell(i,j){
 const id='migration:'+i+':'+j;
 if(CACHE.has(id))return CACHE.get(id);
 const scale=MIGRATION_CELL;let value=null,score=-Infinity;
 for(let k=0;k<25;k++){
  const u=k%5,v=Math.floor(k/5),jx=hash(i*31+k,j*29,773171),jz=hash(j*29+k,i*31,773183);
  const x=Math.round((i+(u+.20+.61*jx)/5)*scale),z=Math.round((j+(v+.20+.61*jz)/5)*scale);
  if(!protectedAreas.every(([a,b,r])=>Math.hypot(x-a,z-b)>r))continue;
  const env=land(x,z);
  if(!clearGround(x,z)||env.macro?.weight<.66||!env.macro)continue;
  const y=groundAtWalk(x,z),around=[[-8,-7],[-7,8],[5,-6],[8,8],[2,-12],[12,-3]];
  if(around.some(([a,b])=>!clearGround(x+a,z+b)))continue;
  const flats=around.reduce((n,[a,b])=>n+Math.abs(groundAtWalk(x+a,z+b)-y),0);
  const rank=1.5-.086*flats+.45*hash(i*21+k,j*23,773191);
  if(rank<=score)continue;score=rank;
  const kind=env.macro.kind;
  const members=around.map(([a,b],k)=>({x:x+a,z:z+b,key:k,phase:k*1.9+jx*.88,heading:jz*Math.PI*2,type:(kind+k)%3,
    scale:.83+.36*hash(k+i,19+j,773199),homeX:x+a,homeZ:z+b,tone:kind}));
  value={id,x,z,y,kind,heading:jz*Math.PI*2,members};
 }
 if(CACHE.size>90)CACHE.delete(CACHE.keys().next().value);CACHE.set(id,value);return value;
}
export function nearestMigration(x,z,limit=520){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.hypot(x,z)<8400)return null;
 const c=MIGRATION_CELL,X=Math.floor(x/c),Z=Math.floor(z/c);
 let d=limit,out=null;
 for(let j=Z-1;j<=Z+1;j++)for(let i=X-1;i<=X+1;i++){
  if(x<i*c-limit||x>(i+1)*c+limit||z<j*c-limit||z>(j+1)*c+limit)continue;
  const q=migrationCell(i,j);
  if(q&&Math.hypot(q.x-x,q.z-z)<d){d=Math.hypot(q.x-x,q.z-z);out=q;}
 }
 return out;
}
export function createMigrationStates(site){
 return site.members.map(q=>({...q,y:groundAtWalk(q.x,q.z),pace:0,browse:.5,alert:false,displacement:0}));
}
export function tickMigrant(s,player,t,dt,active){
 dt=clip(dt,0,.18);
 const d=distance(s,player),near=active&&d<40&&Math.abs(player.y-s.y)<7.0;
 const after=s.alert?d<69&&Math.abs(player.y-s.y)<14:near;
 const roamX=s.homeX+9.8*Math.sin(t*.061+s.key*.077),roamZ=s.homeZ+6.8*Math.sin(t*.049+s.key*.109);
 const toward=after?Math.atan2(s.x-player.x,s.z-player.z):Math.atan2(roamX-s.x,roamZ-s.z);
 const desired=after?6.3:Math.min(1.54,Math.hypot(roamX-s.x,roamZ-s.z)*.17);
 const base=(after?toward:desired>.13?toward:s.heading)+Math.sin(t*.83+s.key)*.22;
 const v=s.pace+(desired-s.pace)*Math.min(1,dt*3.25);
 let hit=null;
 for(const off of [0,.42,-.42,.87,-.87,1.42,-1.42]){
  const angle=base+off,p=point(s,angle,v*dt),height=groundAtWalk(p.x,p.z);
  if(height>WATER+1.15&&Math.abs(height-s.y)<.8){hit={...p,y:height,heading:angle};break;}
 }
 const d0=hit?distance(s,hit):0;
 return {...s,...hit,pace:hit?v:0,alert:after,browse:.48+.45*Math.sin(t*.48+s.key),phase:s.phase+d0*1.27+.04*dt,
  displacement:Math.hypot((hit?.x??s.x)-s.homeX,(hit?.z??s.z)-s.homeZ)};
}
export function migrationFixture(){
 // Pick a native dry ring, then stand outside the animals' trigger radius.
 const site=migrationCell(28,37)??migrationCell(27,37);
 if(!site)return null;
 for(let k=0;k<16;k++){
  const a=k*Math.PI/8,from=point(site,a,80);
  if(!clearGround(from.x,from.z))continue;
  let good=true,p=from,old=groundAtWalk(p.x,p.z);
  for(let d=2;d<=70;d+=2){
   p=point(site,a,80-d);const h=groundAtWalk(p.x,p.z);
   if(h<WATER+2.3||Math.abs(h-old)>1.03){good=false;break;}old=h;
  }
  if(good)return {...from,yaw:Math.atan2(site.x-from.x,site.z-from.z),pitch:-.022,siteId:site.id};
 }
 return null;
}
export function migrationPortrait(){
 const start=migrationFixture();if(!start)return null;
 const site=nearestMigration(start.x,start.z);if(!site)return null;
 const radius=16.45,a=Math.atan2(start.x-site.x,start.z-site.z),from=point(site,a,radius);
 return {...from,yaw:Math.atan2(site.x-from.x,site.z-from.z),pitch:-.041,siteId:site.id};
}
