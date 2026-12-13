import {smithDispatchCut,fitSmithDispatchHatch} from './zip-smith-corners.mjs';
import {buildLoadingHood} from './market-loading-fronts.mjs';
import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),D=([a,b])=>new T.Vector2(a,b);
const rand=n=>{const a=Math.sin(n*53.713+7.25)*83193.16;return a-Math.floor(a);};
const cx=-64.5,rear=19.6;
function niche(u,a,b,w,r){
 return [[u-w,a],[u+w,a],[u+w,b],...Array.from({length:18},(_,i)=>{
  const t=(i+1)*Math.PI/18;return [u+w*Math.cos(t),b+r*Math.sin(t)];
 })];
}
function prune(o,condition){
 const g=o.geometry,pos=g.getAttribute('position'),ix=g.getIndex(),idx=[];
 let changed=0;
 for(let j=0;j<(ix?.count??pos.count);j+=3){
  const slice=[0,1,2].map(k=>ix?ix.getX(j+k):j+k);
  const p=slice.map(k=>V(0,0,0).fromBufferAttribute(pos,k).applyMatrix4(o.matrixWorld));
  if(condition(p))changed++;else idx.push(...slice);
 }
 if(changed){o.geometry=g.clone();o.geometry.setIndex(idx);}
 return changed;
}
const saddles=[
 {id:'Armory rear receiving walk',axis:'x',length:[-72.02,-56.42],first:[19.936,21.96],last:[19.962,21.86],seed:952,step:.54,line:1,base:'#9b927c',grout:'#817867',edge:'#7d7767',low:.020,high:.029,min:49,edgeWiggle:.26},
 {id:'Armory court flared west join',axis:'z',length:[21.84,25.11],first:[-73.53,-68.32],last:[-73.10,-69.20],seed:1057,step:.41,line:null,base:'#a09886',grout:'#807968',edge:'#8b846f',low:.019,high:.026,min:35,edgeWiggle:.3,proofStride:2}
];

export function replaceArmoryLoadingCourt({scene,base,floorY,sealTrade=false,marketLoadingFronts=false,zipSmithCorners=false}){
 const old=['LOT_02_shop','LOT_02_shop_1','LOT_02_shop_2','LOT_02_shop_4','LOT_02_shop_5'].map(n=>base.getObjectByName(n));
 if(old.some(x=>!x?.isMesh))throw Error('Expected full original Armory shell');
 const cuts=old.map((o,j)=>prune(o,pts=>j===0?
  pts.every(q=>Math.abs(q.z-rear)<.008):
  ((pts.every(q=>q.z>rear-.036)&&pts.reduce((a,p)=>a+p.z,0)/3>rear+.034&&
   Math.abs(pts.reduce((a,p)=>a+p.x,0)/3-cx)<6.96&&pts.reduce((a,p)=>a+p.y,0)/3>.52)||
   (sealTrade&&[1,2].includes(j)&&pts.every(q=>q.z>rear-.055&&q.z<rear+.015)&&
    Math.abs(pts.reduce((a,p)=>a+p.x,0)/3-cx)<6.96&&pts.reduce((a,p)=>a+p.y,0)/3>2.73))));
 if(cuts[0]!==2||cuts.slice(1).reduce((a,b)=>a+b,0)<45)throw Error('Armory rear geometry missing '+cuts);
 const insets=[
  {x:-4.80,l:3.56,h:5.38,w:.83,r:.27},
  {x:-1.83,l:3.69,h:6.05,w:1.56,r:.42,hoist:true},
  {x:1.83,l:3.87,h:5.42,w:.91,r:.26},
  {x:4.81,l:3.64,h:5.44,w:.94,r:.27},
  {x:-4.82,l:6.99,h:7.75,w:.62,r:.19},
  {x:-.09,l:7.28,h:8.08,w:.83,r:.19},
  {x:4.76,l:6.99,h:7.78,w:.59,r:.20},
 ];
 const d=drafter(),M=new T.Matrix4().makeTranslation(cx,0,rear);
 const plaster=C('#a99b80'),lime=C('#ada28a'),stone=C('#938873'),wood=C('#5b5542'),metal=C('#62675c'),marsh=C('#4b5149');
 const b=(k,u,y,z,w,h,l,c)=>d.box(k,w,h,l,u,y,z,c,M);
 const p=(k,a,f,g,c)=>d.add(k,prism(a,f,g),c,M,.021);
 const rect=(x,y,x2,Y)=>[[x,y],[x2,y],[x2,Y],[x,Y]];
 const opening=q=>niche(q.x,q.l,q.h,q.w,q.r);
 const sh=new T.Shape(rect(-7.10,0,7.10,9.003).map(D));
 // The old receiving shutter (the west-of-center native service access)
 // remains. Leave actual space around its jambs and keep the original lintel.
 const oldDoor=rect(-3.24,.13,-.43,2.53);
 sh.holes.push(new T.Path(oldDoor.map(D)));
 if(zipSmithCorners)sh.holes.push(new T.Path(smithDispatchCut.map(D)));
 for(const q of insets)sh.holes.push(new T.Path(opening(q).map(D)));
 d.add('plaster',new T.ExtrudeGeometry(sh,{depth:.475,bevelEnabled:false}).translate(0,0,-.413),plaster,M,.017);
 b('oak',-1.83,1.318,-.423,2.924,2.44,.089,wood.clone().multiplyScalar(.68));
 for(const [i,q] of insets.entries()){
  const {x,l,h,w,r,hoist}=q;
  b('oak',x,(l+h+r)*.5,-.434,w*2+.26,h+r-l+.14,.146,marsh);
  p(hoist?'oak':'glass',opening(q),-.405,-.352,hoist?wood.clone().multiplyScalar(.56):marsh.clone().lerp(metal,.37));
  for(const sign of [-1,1]){
   for(let j=0;j<6;j++){
    const m=(h-l)/6;
    b('limestone',x+sign*(w+.092),l+(j+.5)*m,.079,.180+(j%2)*.031,m-.012,.223,
       lime.clone().lerp(stone,.12+.43*rand(i*441+j*23+sign)));
   }
  }
  for(let j=0;j<15;j++){
   const a=(j+.035)*Math.PI/15,b=(j+.954)*Math.PI/15,e=.173+(j===7?.044:0);
   const q1=(t,o)=>[x+(w+o)*Math.cos(t),h+(r+o)*Math.sin(t)];
   p('limestone',[q1(a,0),q1(a,e),q1(b,e),q1(b,0)],-.027,.173,lime.clone().lerp(stone,.17+.53*rand(i*31+j*79)));
  }
  b('limestone',x,l-.066,.119,w*2+.40,.154,.305,lime.clone().lerp(stone,.32));
  if(hoist){
   // Recessed loading shutter and triangular lintel enclosure keep it
   // reading as a working loft volume, not decorative windows.
   for(let j=0;j<13;j++){
    const u=x+(j-6)*.227,H=h-l+.32*Math.sqrt(1-((j-6)/6.9)**2);
    b('oak',u,l+H*.5,-.214,.215,H-.044,.102,wood.clone().multiplyScalar(.71+.31*rand(i*11+j)));
   }
   for(const y of [l+.47,l+1.29,l+1.82])b('iron',x,y,-.139,w*1.86,.071,.109,metal);
   for(const c of [-1,1])d.bar('oak',[x+c*1.12,l+.34,-.133],[x+c*.34,h-.177,-.133],.091,.122,wood,M);
  }else if(i<4){
   for(const k of [-.51,0,.51])b('oak',x+w*k,(l+h+r*.54)*.5,-.22,.060,h+r*.54-l,.068,wood);
   for(const y of [l+(h-l)*.42,l+(h-l)*.78])b('oak',x,y,-.208,w*1.91,.047,.078,wood);
  }else{
   for(let j=0;j<7;j++)d.add('oak',new T.BoxGeometry(w*1.87,.039,.113).rotateX(-.41).translate(x,l+.083+j*(h-l-.13)/7,-.193),wood.clone().multiplyScalar(.78+.23*rand(i*j+411)),M);
  }
 }
 for(let j=0;j<9;j++)for(let x=-7.084,i=0;x<7.02;i++){
  const k=j*131+i*433,n=Math.min(7.08,x+.32+.49*rand(k)),a=.065+j*.265,c=.306+j*.265,e=.023+.023*rand(k+8);
  if(n-x>.092&&(n<-3.57||x>-.125)){
   if(zipSmithCorners&&c>1.09&&x<6.775&&n>3.023)d.reserveShadingSeeds(1);
   else p('limestone',[[x+e,a],[n-e,a+.009],[n,a+.062],[n-.018,c-.004],[x+e,c],[x,a+.084]],.039,.078+.061*rand(k+9),stone.clone().lerp(lime,.16+.48*rand(k+23)));
  }
  x=n+.021;
 }
 for(const y of [2.768,6.773,8.834])b('limestone',0,y,.129,14.23,.157,.280,lime.clone().lerp(stone,.26));
 const loadingHood=marketLoadingFronts?d.preserveShading(()=>{},()=>buildLoadingHood({d,t:M,prism,surf,site:'armory'})):null;
 const dispatchHatch=zipSmithCorners?d.preserveShading(()=>{},()=>fitSmithDispatchHatch({d,t:M,prism,surf})):null;
 const root=new T.Group();root.name='Armory rear loading chambers and set-down court';
 const batches=d.attach(root);scene.add(root);
 const a=new T.Box3().setFromObject(root,true);
 if(a.min.x<-71.67||a.max.x>-57.32||a.max.z>(loadingHood?20.76:19.91)||a.max.y>9.01)throw Error('Armory rear leaves original envelope');
 return {rear:{lot:2,face:'south',removedRenderTriangles:cuts,loadingLoft:1,apertures:zipSmithCorners?8:7,...(dispatchHatch?{dispatchHatch}:{}),...(sealTrade?{concealedDonorFacesRemoved:true}:{}),
    reservedDoor:[-66.33,19.6],maxProjection:a.max.z-rear,...(loadingHood?{loadingHood}:{}),originalInteractionsKept:true,collisionChanged:false,batches},
   apron:fitThresholdSeams({scene,floorY},saddles)};
}
