import * as T from 'three';
import {prism} from './rebuilt-block.mjs';
const C=v=>new T.Color(v),V=(...v)=>new T.Vector3(...v);
const r=k=>{const s=Math.sin(k*63.31+.89)*43913.81;return s-Math.floor(s);};
const tones=['#948b73','#a69b84','#817b6e','#a09781'].map(C);
const rock=i=>tones[Math.floor(r(i)*tones.length)].clone().multiplyScalar(.88+.22*r(i+31));
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
export function finishStableTerminalBearing({d,t,floorY}){
 const bases=[],limits=[-2.12,2.12];
 const record=(u,z)=>{
  const p=V(u,0,z).applyMatrix4(t),y=floorY(p.x,p.z);
  if(y===null||y<-.08||y>.27)throw Error('Stable terminal does not have its original floor');
  bases.push([p.x,y,p.z]);
 };
 for(const u of [-2,-1.65,0,1.65,2])for(const z of [.32,.47,.6])record(u,z);
 const p=(poly,a,b,k,mode='limestone')=>d.add(mode,prism(poly,a,b),rock(k),t,.024,k);
 let jambs=0,archBlocks=0;
 // Stock blind doors remain behind a wall-scale framing with visible load
 // paths. Nothing is brought farther into the lane than the fixed end pier.
 for(const side of [-1,1]){
  const poly=[[side*1.145,.11],[side*1.95,.11],[side*1.70,3.24],[side*1.27,3.24]];
  p(poly,-.034,.216,side+61);
  for(let j=0;j<11;j++){
   const y=.13+j*.282,outer=1.95-.26*(j/10),inner=1.145+.123*(j/10),a=side*inner,b=side*outer;
   const l=Math.min(a,b),h=Math.max(a,b),c=.025+.018*r(side*111+j);
   p([[l+c,y],[h-c,y],[h,y+.048],[h-c,y+.259],[l+c,y+.259],[l,y+.212]],.20,.277+.135*(1-j/10),j*31+side*29);jambs++;
  }
 }
 const top=(a,w,h)=>[w*Math.cos(a),2.11+h*Math.sin(a)];
 const n=18;
 for(let i=0;i<n;i++){
  const a=Math.PI*(i+.031)/n,b=Math.PI*(i+.975)/n,c=i===8||i===9?.09:0;
  p([top(a,1.04,.72),top(a,1.56,1.17+c),top(b,1.56,1.17+c),top(b,1.04,.72)],.082,.292+.034*r(i),i*79);archBlocks++;
 }
 // Upper dressed stringcourse exaggerates the rounded mass, instead of
 // another unconnected false window. Segments turn at the two pilasters.
 p([[-2.05,3.34],[-1.84,3.28],[1.84,3.28],[2.05,3.34],[2.04,3.46],[-2.04,3.46]],-.021,.248,415);
 p(rect(-1.64,1.64,3.49,3.58),-.022,.15,752);
 p(rect(-.218,.218,3.45,3.81),-.018,.128,714);
 return {limits,jambs,archBlocks,maxProjection:.412,height:3.81,originalClosedBayKept:true,sourceSamples:bases};
}
