import * as T from 'three';
import {groundAtWalk,hash,WATER} from './world.mjs';
import {EMBERBRAID,emberSeat,emberAxis,emberQuarryAt,emberLocal,emberQuarryAtDistance,EMBER_QUARRY_LENGTH} from './emberbraid-fan-field.mjs';
const H=(i,j)=>hash(i,j,945751),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const shade=[new T.Color('#915c4a'),new T.Color('#a37b65'),new T.Color('#be9a7e'),new T.Color('#725849')];
const PI=Math.PI,C=(a,b,u)=>a.clone().lerp(b,u);
const foot=(s,v)=>{const a=emberSeat(s,v);return groundAtWalk(a.x,a.z);};
const mark=emberSeat(-385,emberAxis(-385)-650);
export const emberTalusNear=(x,z)=>Math.hypot(x-mark.x,z-mark.z)<2490;
export function seedEmberTalus(){
 const rocks=[];
 for(let row=0;row<13;row++)for(let col=0;col<93;col++){
  const j=col+row*93,s=-1580+(col+.18+.64*H(j,6))*34.6,o=-437-(row+.10+.78*H(j,15))*37.2,v=emberAxis(s)+o;
  const ridge=1-Math.abs(Math.sin(s*.011+o*.048));
  if(H(j,77)>.30+.45*ridge)continue;
  const distance=(emberQuarryAt(s,v)?.dist??999);
  const x=foot(s,v),c=foot(s+2.6,v),d=foot(s,v+2.6),slope=Math.hypot(c-x,d-x)/2.6;
  if(x<WATER+20||x>263||slope>1.29)continue;
  const amount=.46+(.334+2.84*H(j,89)**2)*(1.15+.52*ridge),length=amount*(.93+.95*H(j,79));
  if(distance<Math.max(9.5,length+7.0))continue;
  rocks.push({s,v,y:x,amount,length,roll:H(j,80),seed:j,form:j%4});
 }
 // Scree fans on the exposed summit bench provide a readable foreground
 // without pushing the rockfall into the player lane.
 for(let i=0;i<23;i++){
  const p=emberQuarryAtDistance(EMBER_QUARRY_LENGTH-8-i*5.1),q=emberLocal(p.x,p.z),sign=i%2===0?1:-1;
  const s=q.s+(H(i,7)-.5)*3.0,v=q.v+sign*(10.7+3.7*H(i,8)),y=foot(s,v);
  if((emberQuarryAt(s,v)?.dist??100)<9.7)continue;
  const amount=.49+1.81*H(i,209)**1.44;
  rocks.push({s,v,y,amount,length:amount*(1.09+.55*H(i,213)),roll:H(i,221),seed:1700+i,form:i%4});
 }
 const grounded=[];
 for(const q of rocks){
  const f=q.roll*2*PI,c=Math.cos(f),s=Math.sin(f),scale=.71;
  const y=[q.y];
  for(const [u,v] of [[.8,0],[-.8,0],[0,.8],[0,-.8],[.53,.53],[-.53,-.53],[.53,-.53],[-.53,.53]]){
   y.push(foot(q.s+scale*(u*q.amount*c+v*q.length*s),q.v+scale*(v*q.length*c-u*q.amount*s)));
  }
  const lo=Math.min(...y),hi=Math.max(...y),relief=hi-lo;
  if(relief>q.amount*.53+.11)continue;
  grounded.push({...q,rootY:lo-.11*q.amount});
 }
 return grounded;

}
export function buildEmberTalus(){
 const r=new T.Group();r.name='Emberbraid · copper quarry rockfall';
 r.position.set(EMBERBRAID.x,0,EMBERBRAID.z);r.rotation.y=EMBERBRAID.yaw;
 const basic=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}),o=new T.Object3D(),stones=seedEmberTalus();
 function blade(k){
  const p=[],col=[],f=[],ribs=13,stacks=6;
  for(let i=0;i<=stacks;i++)for(let j=0;j<ribs;j++){
   const a=j*2*PI/ribs,y=i/stacks,r=.94-(y**1.52)*.62+(.075*Math.sin(61*y+k)* Math.sin(a*3+k));
   const shape=.79+.12*Math.sin(a*3+.21*k)+.12*Math.cos(a*7+.81*i);
   const x=Math.sin(a)*r*shape+.19*(y*y-.1)*Math.cos(k+1),z=Math.cos(a)*r*shape;
   const h=y*.81+(.041+.044*Math.sin(a*k))*Math.sin(a*4+i*.21);
   p.push(x,h,z);
   const n=.52+.48*Math.sin(h*25+x*3.61+z*2.12+k);
   col.push(...C(shade[k],shade[(k+2)%4],n*.58).multiplyScalar(.83+.25*H(i*11+j,k)).toArray());
   if(i){const id=i*ribs+j,w=i*ribs+(j+1)%ribs;f.push(id-ribs,w-ribs,id,w-ribs,w,id);}
  }
  const mid=p.length/3;
  p.push(.15*Math.cos(k+1),.87,0);col.push(...shade[k].toArray());
  for(let j=0;j<ribs;j++)f.push(mid,stacks*ribs+j,stacks*ribs+(j+1)%ribs);
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setIndex(f);
  g.computeVertexNormals();return g;
 }
 const batches=Array.from({length:4},(_,k)=>{
  const g=blade(k),q=stones.filter(p=>p.form===k),n=new T.InstancedMesh(g,basic,q.length);
  for(const [j,v] of q.entries()){
   o.position.set(v.s,v.rootY,v.v);o.scale.set(v.amount,v.amount*(.57+H(v.seed,23)*.54),v.length);
   o.rotation.set(.09*(H(v.seed,39)-.5),v.roll*2*PI,.11*(H(v.seed,41)-.5));o.updateMatrix();
   n.setMatrixAt(j,o.matrix);
  }
  n.receiveShadow=true;n.computeBoundingSphere();r.add(n);return n;
 });
 return {root:r,receipt:{rocks:stones.length,formVariants:4,draws:batches.length},clear(p,x,z){
  const u=emberLocal(x,z);
  if(u.s< -1605||u.s>1770||u.v>emberAxis(u.s)-424||u.v<emberAxis(u.s)-958)return true;
  return stones.every(q=>Math.abs(q.s-u.s)>q.amount*.50||Math.abs(q.v-u.v)>q.length*.43||
   p.y>=q.y+q.amount*.63||Math.hypot((q.s-u.s)/q.amount,(q.v-u.v)/q.length)>.51);
 },dispose(){for(const q of batches){q.geometry.dispose();q.dispose();}basic.dispose();}};
}
