import * as T from 'three';
import {height,groundAtWalk,TILE,NEAR} from './world.mjs';
import {climate} from './frontier-climate.mjs';
import {makeRegionFormations} from './region-formations.mjs';
const test=[
 ['rainwood',205,2930,'Rainwood watershed'],
 ['ochre',-1005,17770,'Ochre waste'],
 ['whitecrown',-400,-16680,'Whitecrown uplands'],
];
const output={};
for(const [key,px,pz,name] of test){
 const possible=[],tiles=new Map();
 const ray=new T.Raycaster(new T.Vector3(0,430,0),new T.Vector3(0,-1,0),0,440);
 function floorSeat(x,z,y){
  const cx=Math.floor(x/TILE),cz=Math.floor(z/TILE),k=cx+':'+cz;
  if(!tiles.has(k)){
   const a=makeRegionFormations(cx,cz,NEAR);
   if(a){a.mesh.position.set(cx*TILE,0,cz*TILE);a.mesh.updateMatrixWorld(true);}
   tiles.set(k,a);
  }
  const f=tiles.get(k)?.mesh;if(!f)return true;
  for(const [a,b] of [[0,0],[-2,-1],[2,-1],[-1,2],[1,2]]){
   ray.ray.origin.set(x+a,430,z+b);
   if(ray.intersectObject(f,false).some(q=>q.point.y>y+.1))return false;
  }
  return true;
 }
 for(let dz=-640;dz<=740;dz+=40)for(let dx=-660;dx<=660;dx+=40){
  const x=px+dx,z=pz+dz,p=climate(x,z),y=groundAtWalk(x,z);
  if(p.name!==name||y<10||y>299||Math.hypot(groundAtWalk(x+3,z)-y,groundAtWalk(x,z+3)-y)>1.42||!floorSeat(x,z,y))continue;
  for(let j=0;j<20;j++){
   const yaw=j*Math.PI/10,profiles=[],front=[];
   for(const d of [-.47,-.25,0,.25,.47]){
    const a=Math.sin(yaw+d),b=Math.cos(yaw+d);
    const h=s=>height(x+a*s,z+b*s);
    profiles.push(Math.max(...[180,340,530,780,1280].map(s=>Math.atan2(h(s)-y-1.7,s))));
    front.push(Math.max(...[8,16,30,63].map(s=>Math.atan2(h(s)-y-1.7,s))));
   }
   if(front[2]>.07||front.some(v=>v>.22))continue;
   const peaks=Math.max(...profiles),lows=Math.min(...profiles);
   const big=profiles.reduce((a,v)=>a+Math.max(0,v+.17),0)/5;
   const diversity=peaks-lows;
   const valley=-Math.min(0,front[2])*.76;
   const fit=profiles[2]>-.14?profiles[2]*.22:-.13;
   const value=diversity*1.65+big*.38+valley+fit-Math.abs(dx+dz)/10000;
   possible.push({x,z,yaw:+yaw.toFixed(5),pitch:-.01,y,score:value});
  }
 }
 output[key]=possible.sort((a,b)=>b.score-a.score).slice(0,4);
 for(const x of tiles.values())x?.mesh.geometry.dispose();
}
console.log(JSON.stringify(output,null,2));
