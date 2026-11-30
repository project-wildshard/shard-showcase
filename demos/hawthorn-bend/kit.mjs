import * as T from 'three';
import {batch,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const bark=mat('#58483b',.98),older=mat('#665440',.94);
const slate=['#6d7061','#818373','#555b53','#96907c','#746c5f','#807968'].map(c=>mat(c,.96));
const leaves=['#465c36','#607645','#76854c','#8c945a','#687447','#9e9b61'].map(c=>mat(c,.92));
for(const m of leaves)m.side=T.DoubleSide;
const berry=mat('#9f483a',.76),green=mat('#626e4a',.93);
function stone(g,m,x,y,z,w,h,d,i){
 const p=[[-w/2+.04,-h*.32],[-w*.35,-h*.49],[w*.39,-h*.5],[w*.5,h*.14],[w*.34,h*.46],[-w*.38,h*.49]];
 const a=extrude(g,m,p,d,.023);a.position.set(x,y,z-d/2);a.rotation.z=(seed(i)-.5)*.14;a.rotation.y=(seed(i+92)-.5)*.17;
}
export function boundary(){
 const g=new T.Group();g.name='WSC-MODULE-062 Hawthorn dry-stone field boundary';
 for(let row=0;row<4;row++){
  const right=2.04,left=-2.04;let x=left;
  for(let i=0;x<right-.015;i++){
   const j=row*37+i,wide=Math.min(right-x,.43+seed(j+26)*.49),h=.175+seed(j+169)*.045;
   stone(g,slate[(i+3*row)%6],x+wide*.5,.12+row*.166,Math.sin(x*.85)*.069,wide-.025,h, .71-row*.088,j);
   x+=wide;
  }
 }
 for(let i=0;i<8;i++)stone(g,slate[(i+1)%6],(i-3.5)*.512,.748,Math.sin(i*.58)*.052,.496,.158,.394,81+i);
 for(let i=0;i<16;i++){
  const x=-1.87+seed(i+463)*3.74,z=.28+seed(i+595)*.098;
  const o=mesh(g,new T.IcosahedronGeometry(.057+seed(i+48)*.053,0),green,x,.26+seed(i+45)*.35,z);o.scale.set(1.4,.55,.5);
 }
 return batch(g);
}
function taper(g,m,points,r0,r1,n=11,seg=12){
 const path=new T.CatmullRomCurve3(points),f=path.computeFrenetFrames(seg,false),p=[],uv=[],idx=[];
 for(let i=0;i<=seg;i++){
  const t=i/seg,c=path.getPointAt(t),r=r1+(r0-r1)*(1-t)**1.4;
  for(let j=0;j<=n;j++){
   const a=2*Math.PI*j/n,r2=r*(1+.095*Math.cos(3*a+i*.42));
   const v=c.clone().addScaledVector(f.normals[i],r2*Math.cos(a)).addScaledVector(f.binormals[i],r2*Math.sin(a));p.push(...v.toArray());uv.push(j/n,t);
   if(i<seg&&j<n){const k=i*(n+1)+j,l=k+n+1;idx.push(k,k+1,l,l,k+1,l+1)}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();return mesh(g,geo,m);
}
export function hawthorn(){
 const g=new T.Group();g.name='WSC-PROP-111 Windthorn';
 taper(g,bark,[[0,-.04,0],[-.09,.52,.018],[.09,1.34,.14],[.43,2.13,.04],[.75,2.78,-.09],[1.19,3.27,-.08]].map(p=>V(...p)),.192,.022,12,17);
 for(let i=0;i<7;i++){
  const q=i*2.399,r=.36+seed(2+i)*.29;
  taper(g,i%3===0?older:bark,[V(Math.cos(q)*r,-.012,Math.sin(q)*r),V(Math.cos(q)*.30,.051,Math.sin(q)*.30),V(0,.24,0)],.028,.10,6,6);
 }
 const forks=[
  [[.10,1.29,.12],[-.38,1.87,.40],[-.79,2.48,.76],[-.82,2.76,.92]],
  [[.30,1.94,.11],[.60,2.18,.67],[1.15,2.58,1.06],[1.83,2.84,1.18]],
  [[.32,1.85,.09],[.59,2.16,-.61],[1.06,2.72,-1.03],[1.85,3.02,-1.09]],
  [[.51,2.29,.03],[.29,2.75,-.40],[.18,3.20,-.64],[.57,3.49,-.73]],
  [[.66,2.63,.02],[1.21,2.89,.37],[1.73,3.24,.31],[2.37,3.43,.22]],
  [[.79,2.85,-.07],[1.16,3.44,-.23],[1.52,3.85,-.48],[2.03,4.03,-.47]],
  [[.79,2.86,-.04],[1.08,3.02,.68],[1.63,3.41,.91],[2.11,3.65,.94]],
  [[.50,2.36,.02],[-.19,2.72,.04],[-.34,3.06,-.14],[.03,3.41,-.19]]
 ];
 const bins=leaves.map(()=>({p:[],uv:[],idx:[]}));
 function leaf(c,a,w,h,bin){
  const right=V(Math.cos(a),0,Math.sin(a)).multiplyScalar(w),up=V(Math.sin(a)*.35,.88,-Math.cos(a)*.35).multiplyScalar(h),lift=V(Math.sin(a),.21,-Math.cos(a)).multiplyScalar(w*.28);
  const perimeter=[[0,-.53],[-.30,-.40],[-.50,-.16],[-.45,.19],[-.26,.43],[0,.55],[.27,.40],[.47,.16],[.48,-.19],[.25,-.42]];
  const j=bin.p.length/3;
  for(const [x,y] of perimeter){bin.p.push(...c.clone().addScaledVector(right,x).addScaledVector(up,y).toArray());bin.uv.push(.5+x,.5+y);}
  bin.p.push(...c.clone().add(lift).toArray());bin.uv.push(.5,.5);
  for(let k=0;k<perimeter.length;k++)bin.idx.push(j+k,j+(k+1)%perimeter.length,j+perimeter.length);
 }
 for(const [i,ps] of forks.entries()){
  const pts=ps.map(s=>V(...s)),curve=new T.CatmullRomCurve3(pts);
  taper(g,i%3?bark:older,pts,.105-i*.004,.009,9,11);
  for(let k=0;k<7;k++){
   const j=i*19+k,b=curve.getPoint(.38+.086*k),a=k*2.4+i;
   const c=b.clone().add(V(.19+Math.cos(a)*.40,.20+seed(j+180)*.26,Math.sin(a)*.58));
   const d=c.clone().add(V(.28+seed(j+27)*.16,.06,Math.sin(a)*.13));
   taper(g,bark,[b,b.clone().lerp(c,.6),c,d],.022,.004,5,5);
   for(let q=0;q<24;q++){
    const n=j*209+q,phi=q*2.399+rnd(n)*.1,s=Math.sqrt(rnd(n+51));
    const offset=V(.48*s*Math.cos(phi),.28*(rnd(n+319)-.48),.39*s*Math.sin(phi));
    const w=.113+rnd(n+94)*.145,h=.15+rnd(n+611)*.18;
    leaf(c.clone().lerp(d,rnd(n+87)).add(offset),phi,w,h,bins[(i+Math.floor(rnd(n+777)*6))%6]);
   }
   if(k%3===2)for(let q=0;q<3;q++)mesh(g,new T.IcosahedronGeometry(.033,0),berry,c.x+.059*q,c.y-.15,c.z+.024*(q%2));
  }
 }
 for(const [i,b] of bins.entries()){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));geo.setIndex(b.idx);geo.computeVertexNormals();mesh(g,geo,leaves[i])
 }
 const result=batch(g);result.traverse(o=>{if(o.isMesh)o.geometry.deleteAttribute('uv')});return result;
}
const rnd=seed;
