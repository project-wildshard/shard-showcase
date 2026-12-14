import {height,land,groundAtWalk,WATER} from './world.mjs';
const raw = [
 [-17312,15245,0],[-19734,-10102,1],[26284,-14930,2],[22651,6796,3]
];
const headings=Array.from({length:18},(_,i)=>i*Math.PI/9);
for(const [X,Z,k] of raw){
 const out=[];
 for(let z=Z-1600;z<=Z+1600;z+=90)for(let x=X-1600;x<=X+1600;x+=90){
  const local=land(x,z);if(local.y<WATER+2||local.macro?.kind!==k)continue;
  const g=groundAtWalk(x,z);if(g<=WATER+1||Math.abs(groundAtWalk(x+2,z)-g)>1.15||Math.abs(groundAtWalk(x,z+2)-g)>1.15)continue;
  for(const yaw of headings) {
   let obstruction=-3,center=0,near=[],mid=[],far=[];
   for(const a of [yaw-.36,yaw-.18,yaw,yaw+.18,yaw+.36]){
    const [u,v]=[Math.sin(a),Math.cos(a)];
    for(const d of [30,67,134]){
     const y=height(x+u*d,z+v*d);
     obstruction=Math.max(obstruction,(y-g)/d);
     if(a===yaw)center=Math.max(center,(y-g)/d);
     near.push(y);
    }
    for(const d of [235,365,570,820,1100,1480]) {
     const h=height(x+u*d,z+v*d);
     if(d<=570)mid.push(h);else far.push(h);
    }
   }
   if(obstruction>.13||center>.034)continue;
   const spread=Math.max(...far)-Math.min(...far),wet=mid.filter(y=>y<WATER).length;
   const mLow=Math.min(...mid),hFar=Math.max(...far),up=hFar-g,front=g-Math.min(...near);
   const hDraw=up+(g-mLow)*.51;
   const score=k===0?Math.min(168,up)*.9+spread*.59+(g-mLow)*.95: k===1?spread*.48+front*.91+hDraw*.58: k===2?(wet>=3&&wet<=10?36:0)+spread*.67+(g-mLow)*.54: spread*.97+(g-mLow)*.80+front*.37;
   if(out.length<6||score>out.at(-1).s){out.push({x,z,yaw,y:g,score,s:score,obstruction,wet,up,mLow,spread,front});out.sort((a,b)=>b.s-a.s);if(out.length>6)out.pop();}
  }
 }
 console.log(JSON.stringify(out));
}
