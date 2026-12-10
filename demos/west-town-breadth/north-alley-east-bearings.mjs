import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';
const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p);
const rng=k=>{const x=Math.sin(k*53.831+2.76)*43171.14;return x-Math.floor(x);};
const plane=-8.600000381469727,center=-34.31;
const colors=['#9b9481','#a39c88','#8a8574','#aaa18a','#99927d'].map(C);
const shade=(i,wet=0)=>colors[Math.floor(rng(i+448)*colors.length)].clone().lerp(C('#686a52'),wet).multiplyScalar(.83+.24*rng(i+91));
const tMat=y=>new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(plane,y,center);

export function buildEastAlleyBearings(d,t){
 const P=(poly,a,b,i,wet)=>d.add('limestone',prism(poly,a,b),shade(i,wet),t,.024,i);
 const B=(m,x,y,z,w,h,l,c)=>d.box(m,w,h,l,x,y,z,c,t);
 const quad=(m,p,c,i)=>{
  for(const ord of [[0,1,2,0,2,3],[0,2,1,0,3,2]]){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p.flat(),3)).setIndex(ord);
   g.computeVertexNormals();d.add(m,g,c,t,.022,i);
  }
 };
 let fitted=0,capSlabs=0;
 for(const s of [-1,1]){
  const u=a=>s*a,lo=2.157;
  const edge=y=>3.565-.647*(y/4.63);
  const tip=y=>.424-.260*(y/4.63);
  // Battered wings never obscure the existing centre arch or its two bearings.
  P([[u(lo),.028],[u(edge(0)),.028],[u(edge(4.63)),4.63],[u(lo),4.63]],-.009,.139,100+s);
  for(let j=0;j<15;j++){
   const y=.047+j*.302,h=.285,a=edge(y),b=edge(y+h),z=tip(y),ww=j<4?.19-j*.035:0;
   const split=mixPt(lo,a,.48+.16*rng(j*91+s));
   const rr=split-.016,lll=split+.016;
   const f=[[[u(lo+.009),y+.009],[u(rr),y+.017],[u(rr-.02),y+h-.022],[u(lo+.013),y+h]],
       [[u(lll),y+.016],[u(a-.018),y+.009],[u(b-.012),y+h-.013],[u(lll-.025),y+h-.021]]];
   for(const [k,p] of f.entries()){
    P(s>0?p:p.slice().reverse(),.131,z+(.028*k-.024)*rng(j*7+s+k),j*141+s*319+k*83,ww);fitted++;
   }
  }
  // Dressed edge courses continue toward the older perimeter wall without touching the nearby roofs.
  for(const [i,y] of [1.11,2.72,4.61].entries()){
   const w=edge(y)-lo,mid=(edge(y)+lo)*.5;
   B('limestone',u(mid),y,.077,w+.052,i===2?.164:.128,tip(y)+.06,shade(i+s*44,.026));
  }
  // A shallow slate coping tapers down the outer cheek.
  const a=[u(2.141),4.724,.231],b=[u(2.975),4.587,.183],c=[u(2.975),4.73,.011],e=[u(2.141),4.832,.011];
  quad('tile',[a,b,c,e],C('#626c63').multiplyScalar(.87+.10*rng(s+417)),670+s);capSlabs++;
  // Closed masonry threshold seat, independent from the center's existing footway.
  const pad=[[u(2.20),.018],[u(3.62),.018],[u(3.565),.221],[u(2.20),.245]];
  P(s>0?pad:pad.slice().reverse(),.137,.447,714+s,.25);
 }
 return {pairedWings:2,ashlarBlocks:fitted,capSlabs,centerProtectedHalfWidth:2.141,
  originalCenterArchKept:true,maxProjection:.447,newDoorway:false};
}
const mixPt=(a,b,t)=>a+(b-a)*t;
export function finishEastAlleyBearings({scene,base,floorY}){
 const w=base.getObjectByName('east_south_walls_and_three_gates');
 if(!w?.isMesh)throw Error('Original east curtain not found');
 const checked=[];
 for(const z of [-37.83,-36.74,-34.31,-31.88,-30.91]){
  for(const y of [1.42,4.61]){
   const r=new T.Raycaster(V(-9.77,y,z),V(1,0,0),0,2.0),h=r.intersectObject(w,false)[0];
   if(!h||Math.abs(h.point.x-plane)>.001)throw Error('East curtain donor plane moved '+JSON.stringify([z,y,h?.point?.toArray()]));
  }
  const y=floorY(-9.40,z);
  if(y===null||y<-.09||y>.224)throw Error('East curtain base not on original ground');
  checked.push([-9.40,y,z]);
 }
 const t=tMat(checked[2][1]),d=drafter(),root=new T.Group();root.name='East curtain splayed service-arch wings';
 const shaped=buildEastAlleyBearings(d,t),batches=d.attach(root),b=new T.Box3().setFromObject(root,true);
 if(b.min.x<plane-.451||b.max.y>4.88||b.min.z<-38.0||b.max.z>-30.62||b.min.y<0)throw Error('East curtain wings exceeded surveyed wall bounds');
 scene.add(root);
 // Ground returns run only under the new flank walls. The old center route is not touched.
 const returns=fitThresholdSeams({scene,floorY},[
  {id:'Stable curtain north foot return',axis:'x',length:[-10.85,-9.058],first:[-37.80,-36.71],last:[-37.81,-36.63],seed:823,step:.153,line:null,
    base:'#948b75',grout:'#777461',edge:'#827862',low:.018,high:.028,min:12,proofStride:2,edgeWiggle:.21,permittedLift:.035},
  {id:'Stable curtain south foot return',axis:'x',length:[-10.84,-9.055],first:[-31.89,-31.14],last:[-31.94,-30.85],seed:198,step:.153,line:null,
    base:'#877f6f',grout:'#736d5d',edge:'#827862',low:.019,high:.028,min:12,proofStride:2,edgeWiggle:.21,permittedLift:.035},
 ]);
 return {...shaped,checked,batches,bounds:[b.min.toArray(),b.max.toArray()],returns,originalWallRetained:true,nativeCollisionChanged:false};
}
