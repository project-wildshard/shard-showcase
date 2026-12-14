import assert from 'node:assert/strict';
import {height,noise,tileHeight,TILE,WATER,NEAR,FAR,groundAtWalk,move} from './world.mjs';
import {blackglassHeight,blackglassRegion,coastOrigin,coastEntry} from './blackglass-coast.mjs';
import {climate} from './frontier-climate.mjs';
import {encodeSounding,buildBlackglassSoundings} from './blackglass-soundings.mjs';

const [ox,oz]=coastOrigin;
for(const [x,z] of [[0,0],[-221,-315],[214,3270],[180,-16640],[-385,17850],[1e7,1e7]]){
 assert.equal(blackglassRegion(x,z),0);
 assert.equal(blackglassHeight(x,z,127.563,noise),127.563);
}
let high=0,wet=0,land=0,cliff=0;
const step=16,size=125,grid=new Uint8Array(size*size);
for(let j=0;j<size;j++)for(let i=0;i<size;i++){
 const x=ox-1000+i*step,z=oz-1000+j*step,y=height(x,z);
 assert(Number.isFinite(y));
 if(y>WATER){grid[j*size+i]=1;land++;}else wet++;
 if(y>85)high++;
 if(Math.abs(height(x+12,z)-y)>17)cliff++;
}
assert(land>2700&&wet>4500&&high>1000&&cliff>50,JSON.stringify({land,wet,high,cliff}));
const masses=[];
for(let i=0;i<grid.length;i++){
 if(grid[i]!==1)continue;
 const q=[i];grid[i]=2;
 for(let h=0;h<q.length;h++){
  const p=q[h],x=p%size,z=Math.floor(p/size);
  for(const [X,Z] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){
   if(X<0||X>=size||Z<0||Z>=size)continue;
   const k=Z*size+X;
   if(grid[k]===1){q.push(k);grid[k]=2;}
  }
 }
 if(q.length>20)masses.push(q.length);
}
assert(masses.length>=4, JSON.stringify(masses));
for(const [k,entry] of Object.entries(coastEntry)){
 const y=groundAtWalk(entry.x,entry.z);
 assert(y>WATER+3, k+' starts above water');
 assert.equal(climate(entry.x,entry.z).name,'Blackglass Coast');
}
let seams=0;
const tx=Math.floor(ox/TILE),tz=Math.floor(oz/TILE);
for(let x=tx-2;x<=tx+2;x++)for(let z=tz-2;z<=tz+2;z++){
 for(let i=0;i<=FAR;i++){
  assert.equal(tileHeight(x,z,NEAR,i*4,NEAR),tileHeight(x+1,z,0,i,FAR));
  assert.equal(tileHeight(x,z,i*4,NEAR,NEAR),tileHeight(x,z+1,i,0,FAR));
  seams+=2;
 }
}
const tex=buildBlackglassSoundings();assert.equal(tex.image.data.length,418*343*4);
assert(encodeSounding(ox-400,oz+130)<120);
assert(encodeSounding(ox-30,oz-530)>132);
console.log(JSON.stringify({surveyGridCells:grid.length,land,wet,high,cliff,isolatedLandMassesOver20Cells:masses.length,seams,depthTexels:418*343}));
