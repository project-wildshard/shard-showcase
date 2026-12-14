import {land,groundAtWalk,WATER} from './world.mjs';
import {outerNames} from './continental-field.mjs';
const groups=[[],[],[],[]];
for(let z=-27000;z<=27000;z+=1207)for(let x=-27000;x<=27000;x+=1211){
 const {macro:m,y}=land(x,z);
 if(!m||m.weight<.99||m.blend[m.kind]<.80||y<WATER+3||Math.max(Math.abs(x),Math.abs(z))<14400)continue;
 const k=m.kind,g=groundAtWalk(x,z);
 if(g<WATER+3||Math.abs(g-groundAtWalk(x+2,z))>1||Math.abs(g-groundAtWalk(x,z+2))>1)continue;
 const spot={x,z,y};
 for(let a=0;a<8;a++){
  const yaw=a*Math.PI*.25,dx=Math.sin(yaw),dz=Math.cos(yaw),mags=[],sights=[];
  for(const bearing of [-.31,0,.31]){
   const vx=Math.sin(yaw+bearing),vz=Math.cos(yaw+bearing);
   const hh=[23,51,95,180,345,677,1010,1230].map(d=>land(x+vx*d,z+vz*d).y);
   sights.push(hh);mags.push(hh[0]-g);
  }
  if(mags[1]>3||Math.min(...mags)>2)continue;
  const hh=sights.flat(),horiz=[sights[0][5],sights[1][6],sights[2][5]];
  const relief=Math.max(...hh)-Math.min(...hh),spread=Math.max(...horiz)-Math.min(...horiz),ledge=Math.max(0,g-10-hh[0]);
  const smooth=hh.filter(v=>v<WATER).length;
  const score=k===0?relief+spread*.63+ledge*.18+g*.13:k===1?relief*.73+spread+g*.28+(Math.max(...mags)-Math.min(...mags))*.3:k===2?smooth*21+relief*.30+spread*.67:relief+spread*.72+ledge*.72;
  const b=groups[k];if(b.length<5||score>b.at(-1).score){b.push({...spot,yaw,pitch:k===0?-.040:k===1?-.067:k===2?-.103:-.073,score,relief,spread,wetSamples:smooth});b.sort((a,b)=>b.score-a.score);if(b.length>5)b.pop();}
 }
}
console.log(JSON.stringify(outerNames.map((name,i)=>({name,best:groups[i]})),null,2));
