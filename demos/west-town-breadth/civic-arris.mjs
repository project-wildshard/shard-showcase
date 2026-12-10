import * as T from 'three';
import {surf} from './rebuilt-block.mjs';

// Four continuous, folded masonry bearings. The batter turns at the actual
// junction of the two walls, not on separate decorative face plates.
const profiles={
 8:[[.01,1.22,.338],[.84,1.11,.30],[2.05,.98,.25],[3.46,.86,.186],[4.63,.67,.118],[5.53,.45,.064],[5.91,.29,.012]],
 9:[[.01,1.20,.337],[.96,1.09,.295],[1.89,1.01,.251],[3.38,.84,.179],[4.48,.67,.120],[5.28,.47,.063],[5.72,.31,.012]]
};
const levels=[.01,.25,.53,.84,1.19,1.57,1.96,2.36,2.77,3.19,3.63,4.08,4.52,4.94,5.35];
const lerp=(a,b,t)=>a+(b-a)*t;
const shade=(id,seed)=>new T.Color(id===8?'#a7a18b':'#a89b84').multiplyScalar(.93+.11*(.5+.5*Math.sin(seed*9.351)));
function shapeAt(table,y){
 const i=table.findIndex(([t])=>y<=t);
 if(i===0)return table[0].slice(1);
 if(i<0)return table.at(-1).slice(1);
 const [a,b]=[table[i-1],table[i]],u=(y-a[0])/(b[0]-a[0]);
 return [lerp(a[1],b[1],u),lerp(a[2],b[2],u)];
}
export function civicArrisGeometry(lot,id){
 const table=profiles[id];
 if(!table||lot.x1-lot.x0!==7||lot.z1-lot.z0!==11)throw Error('Civic bearing footprint mismatch');
 const hand=id===8?1:-1,side=(id===8?lot.z1:lot.z0)-hand*.375;
 return [-1,1].map((s,j)=>{
  const x=s<0?lot.x0+.385:lot.x1-.385,top=table.at(-1)[0]-(j===1?.26:0);
  const at=(y,inset=0)=>{
   const [run,out]=shapeAt(table,y+(j===1&&y>3?.18:0)),r=run*(j===0?1:.89),p=out-inset;
   const uv=[[-r,-r],[p,-r],[p,-.19],[p-.064,p-.011],[-.23,p],[-r,p]];
   return uv.map(([u,v])=>[x+s*u,y,side+hand*v]);
  };
  const mesh=(ys,recess)=>{
   const pos=[],ix=[];
   // Duplicate vertices across each facet so the shoulder stays crisp.
   const rings=ys.map((y,i)=>at(y,recess[i]));
   const quad=(a,b,c,d)=>{
    const k=pos.length/3;
    pos.push(...a,...b,...c,...d);
    if(s*hand<0)ix.push(k,k+1,k+2,k,k+2,k+3);
    else ix.push(k,k+2,k+1,k,k+3,k+2);
   };
   for(let i=0;i<rings.length-1;i++)for(let j=0;j<6;j++){
    const k=(j+1)%6;
    quad(rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j]);
   }
   for(let j=1;j<5;j++){
    const n=pos.length/3,r=rings.at(-1);pos.push(...r[0],...r[j],...r[j+1]);
    if(s*hand<0)ix.push(n,n+1,n+2);else ix.push(n,n+2,n+1);
   }
   return surf(pos,ix);
  };
  const foundation=[...new Set([.01,...table.map(v=>v[0]).filter(y=>y<top),top])];
  const courses=[...levels.filter(y=>y<top-.22),top];
  return {side:j?'east':'west',top,corner:[x,side],shell:mesh(foundation,foundation.map(()=>.047)),
   stones:courses.slice(1).map((y,i)=>mesh([courses[i]+.01,courses[i]+.036,y-.037,y-.008],[.011,-.004,-.004,.009]))};
 });
}
export function addCivicArris(d,lot,id,floorY){
 const groups=civicArrisGeometry(lot,id);let supports=0,high=-Infinity,low=Infinity;
 for(const b of groups){
  const [x,z]=b.corner;
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const y=floorY(x+i*.25,z+j*.20);if(y===null||y<-.12||y>.72)throw Error('No native floor at civic counterfort: '+[id,x,z,y]);
   supports++;high=Math.max(high,y);low=Math.min(low,y);
  }
  d.add('limestone',b.shell,shade(id,0).multiplyScalar(.76),null,.016);
  for(const [i,g] of b.stones.entries())d.add('limestone',g,shade(id,i+id*2),null,.019);
 }
 return {supports,nativeSupportRange:[low,high],laneDoorAndGalleryRetained:true,returns:groups.map(b=>({side:b.side,corner:b.corner,height:b.top,courses:b.stones.length}))};
}
