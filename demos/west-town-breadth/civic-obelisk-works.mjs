import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const C=h=>new T.Color(h),mid=-34;
const r=n=>{const u=Math.sin(n*91.35+26.138)*62351.81;return u-Math.floor(u);};
const rings=[
 [1.192,1.577],[1.475,1.576],[1.625,1.432],[2.21,1.417],[2.37,1.308],
 [2.74,1.292],[3.19,1.209],[3.32,1.168],[4.90,1.119],[5.07,1.062],[5.28,1.108],
 [5.44,1.100],[9.44,.851],[9.62,.827],[9.81,.868],[10.02,.854],[13.73,.650],
 [13.91,.628],[14.08,.671],[14.24,.641],[18.57,.427],[18.78,.452],[19.15,.511],
 [19.33,.497],[19.76,.415],[20.53,.363],[20.71,.456],[20.93,.467],[21.11,.395],[21.297,.377],
];
const angles=Array.from({length:8},(_,i)=>Math.PI/8+i*Math.PI/4);
const coord=(angle,rad,y)=>[mid+Math.cos(angle)*rad,y,Math.sin(angle)*rad];
const L=(a,b,k)=>a.map((v,i)=>T.MathUtils.lerp(v,b[i],k));
const color=['#978971','#9e947d','#a79c83','#a49b84','#8f8c78','#999484'].map(C);

export function sculptCivicObelisk({scene,base}){
 const shaft=base.getObjectByName('22m_obelisk_source_landmark_2'),
   bands=base.getObjectByName('22m_obelisk_source_landmark_1'),
   jewel=base.getObjectByName('22m_obelisk_source_landmark_3');
 if(!shaft?.isMesh||!bands?.isMesh||!jewel?.isMesh)throw Error('Missing original three obelisk primitives');
 const source=[shaft,bands,jewel].map(o=>{
  const b=new T.Box3().setFromObject(o,true);return {name:o.name,min:b.min.toArray(),max:b.max.toArray()};
 });
 if(Math.abs(source[2].max[1]-22)>.006||Math.abs(source[1].min[0]+35.6)>.006)
  throw Error('Measured civic landmark datum moved');
 const d=drafter(),green=C('#78826f'),bronze=C('#86704f'),patina=C('#56736a'),gold=C('#a99061'),sand=C('#959180');
 const quad=(kind,A,B,D,E,c)=>d.add(kind,surf([...A,...B,...D,...E],[0,2,1,1,2,3]),c,null,.022);
 const rr=y=>{
  for(let i=0;i<rings.length-1;i++){
   const [y0,a]=rings[i],[y1,b]=rings[i+1];
   if(y>=y0&&y<=y1)return T.MathUtils.lerp(a,b,(y-y0)/(y1-y0));
  }
  throw Error('Obelisk detail beyond source heights');
 };
 const onFace=(j,v,y,lift=0)=>{
  const a=angles[j],b=angles[(j+1)%8],z=rr(y),n=(j+.5)*Math.PI/4+Math.PI/8;
  const p=L(coord(a,z,y),coord(b,z,y),v);
  return [p[0]+Math.cos(n)*lift,y,p[2]+Math.sin(n)*lift];
 };
 let cutStones=0,bandsNew=0,marks=0;
 for(let j=0;j<rings.length-1;j++){
  const [a0,a1]=rings[j],[b0,b1]=rings[j+1],len=b0-a0;
  const stoneRows=Math.max(1,Math.ceil(len/1.10));
  const bronzeCourse=[4,5,9,10,13,14,17,18,21,22,26,27].includes(j);
  for(let face=0;face<8;face++)for(let row=0;row<stoneRows;row++){
   const y=a0+len*row/stoneRows,y1=a0+len*(row+1)/stoneRows;
   const r0=r(j*781+face*619+row*19),tone=bronzeCourse?bronze.clone().lerp(patina,.21+.27*r0).lerp(gold,.13).multiplyScalar(.87+.22*r0):
    color[Math.floor(r0*color.length)].clone().lerp(sand,.12).lerp(green,.06+.14*r(j*7+face*47+row)).multiplyScalar(.94+.16*r0);
   // A curved stone corner occupies 7% of each broad carved face. The
   // whole tower is a continuous ring; darker shoulder strips read as
   // rounded arrises instead of bands painted onto a flat cuboid.
   for(const [i,v0,v1] of [[0,0,.075],[1,.075,.925],[2,.925,1]]){
    const a=angles[face],b=angles[(face+1)%8],p=coord(a,a1,y),q=coord(b,a1,y),l=coord(a,b1,y1),e=coord(b,b1,y1);
    const P=onFace(face,v0,y),Q=onFace(face,v1,y),S=onFace(face,v0,y1),T0=onFace(face,v1,y1);
    quad(bronzeCourse?'iron':'limestone',P,Q,S,T0,tone.clone().multiplyScalar(i===1?1:.85+.09*r0));
   }
   if(bronzeCourse)bandsNew++;else cutStones++;
  }
 }
 // Four raised long bronze arcs mark the quarter points. Shrinking
 // inlays trace the taper and stop well below the original cyan tip.
 for(const face of [0,2,4,6]){
  const rails=[[3.71,4.78],[5.64,9.27],[10.15,13.57],[14.33,18.42],[19.38,20.48]];
  for(const [i,[a,b]] of rails.entries()){
   const len=b-a,k=Math.ceil(len/.48);
   for(let n=0;n<k;n++){
    const y=a+len*n/k,y1=a+len*(n+1)/k,wide=s=>.092+.027*Math.sin(Math.PI*s);
    const w0=wide(n/k),w1=wide((n+1)/k);
    for(const j of [-1,1]){
     const x0=.5+j*.132,w=w0*.395,l=w1*.395;
     quad('iron',onFace(face,x0-w,y,.025),onFace(face,x0+w,y,.021),onFace(face,x0-l,y1,.021),onFace(face,x0+l,y1,.027),
      bronze.clone().lerp(patina,.22+.36*r(i*83+n*77+j+face)));
     marks++;
    }
   }
  }
  // A single small carved triangular plaque anchors the vertical
  // marks close to the viewer, rather than gold repeating everywhere.
  const A=onFace(face,.32,2.88,.039),B=onFace(face,.68,2.88,.039),O=onFace(face,.50,3.19,.044);
  d.add('iron',surf([...A,...O,...B],[0,1,2]),gold.clone().lerp(patina,.19),null,.019);
 }
 const root=new T.Group();root.name='Civic obelisk rebuilt in tapered stone, bronze and patina';
 const batches=d.attach(root);scene.add(root);
 const bound=new T.Box3().setFromObject(root,true);
 if(bound.min.x<-35.602||bound.max.x>-32.398||bound.min.z<-1.602||bound.max.z>1.602||bound.max.y>21.31||bound.min.y<1.15)
  throw Error('Sculpted obelisk exceeds measured original vertical render envelope');
 shaft.visible=false;bands.visible=false;
 return {source,markerVisible:jewel.visible,markerSourceKept:true,plinthKept:true,cutStones,bandsNew,marks,batches,
   visualOnly:true,nativeCollisionChanged:false,maxRoofHeight:source[2].max[1]};
}
