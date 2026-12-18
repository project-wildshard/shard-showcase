import * as T from 'three';
import {ringAt} from './garment-cuff.mjs';
import {anchorWeave} from './garment-finish.mjs';
const lerp=(a,b,t)=>a+(b-a)*t;
const sstep=T.MathUtils.smoothstep;
const gauss=(t,c,r)=>Math.exp(-(((t-c)/r)**2));
const profile=[
 [0,.87,.045],[.15,.99,.051],[.33,.89,.045],[.48,.68,.036],
 [.59,.66,.035],[.72,.70,.038],[.87,.59,.034],[1,.46,.028],
];
function room(t,arm){
 const i=Math.max(0,profile.findIndex((row,j)=>j>0&&row[0]>=t)-1),a=profile[i],b=profile[i+1],f=(t-a[0])/(b[0]-a[0]);
 return [lerp(a[1],b[1],f)*arm+.0065,lerp(a[2],b[2],f)+.0062];
}
// Fit the two sewn panels to their respective arm sections. Keep a
// little excess cloth at the elbow and the saddle where the two seams
// meet rather than making the whole sleeve the size of the widest ring.
export function sleevePanels(t,b,L,arm,closeCut=false){
 const nominal=room(t,b.arm);
 const weight=sstep(t,.426,.616);
 const yu=(.024-.487*t)*L,yd=(.261-.487*t)*L;
 const [ux,uz,uc,ux0]=ringAt(arm.bicep,yu);
 const [lx,lz,lc,lx0]=ringAt(arm.forearm,yd);
 const shoulder=1-sstep(t,.015,.23),allow=.0054+.0028*gauss(t,.53,.134);
 const trim=Boolean(closeCut)*(.0075*shoulder+.0042*gauss(t,.158,.123));
 const fitted=closeCut==='fitted-linen',working=fitted||closeCut==='workwear';
 // A thin work shirt takes up less space at the elbow and wrist
 // than a lined coat; keep it outside the measured arm profile.
 const extra=working?(.0027+.0041*gauss(t,.45,.28)):0;
 const uX=lerp(ux+.0084+shoulder*.005,nominal[0],.23)-trim-extra;
 const uZ=lerp(uz+.006+shoulder*.004,nominal[1],.28)-.67*trim-extra*.80;
 const lX=lerp(lx+allow,nominal[0],.21)-extra;
 const lZ=lerp(lz+allow,nominal[1],.21)-extra*.80;
 const upper=min=>Math.max(min+.00185,Math.min(min+.0031,min+.0037-shoulder*.0009));
 const lower=min=>min+.0023+.0009*gauss(t,.53,.21);
 return {yu,yd,weight,ux:fitted?upper(ux):working?Math.max(ux+.0022,uX):uX,
  uz:fitted?upper(uz):working?Math.max(uz+.0025,uZ):uZ,uc,ux0,
  lx:fitted?lower(lx):working?Math.max(lx+.0022,lX):lX,
  lz:fitted?lower(lz):working?Math.max(lz+.0025,lZ):lZ,lc,lx0};
}
export function crownSlope(t,signedWidth,L,closeCut){
 if(!closeCut)return 0;
 const outer=Math.max(0,signedWidth);
 return L*gauss(t,0,.118)*(.010*(1-signedWidth)*.5-.028*outer**1.5);
}
// A fully cut arm has unequal lengths on the front and rear. The
// inner elbow takes short diagonal compression folds; the back stays taut.
export function articulatedSleeveFold(t,theta,flex,side){
 const caught=Math.max(0,Math.cos(theta-.16*side))**2.5;
 const crowd=.56-.040*Math.sin(theta)*side;
 const f=Math.max(0,Math.min(.38,flex));
 const pull=T.MathUtils.smoothstep(f,.060,.38);
 const offset=(t-crowd)*77.+2.35*Math.sin(theta)*side;
 const fold=.74*Math.sin(offset)+.26*Math.sin(offset*1.79-.68);
 const forward=gauss(t,crowd,.117)*caught;
 const hang=gauss(t,.33,.111)*Math.sin(59*t-4.6*theta+.21*side)*.00051;
 return T.MathUtils.clamp((.00109+.00331*pull)*fold*forward+hang,-.00142,.00355);
}

export function elbowFold(t,theta,flex){
 const tension=Math.max(0,Math.cos(theta));
 const w=gauss(t,.53+.025*Math.sin(theta),.105);
 return w*(.0022+.019*flex)*(tension**2)*(.63*Math.sin(57*t-4.2*theta)+.34*Math.sin(93*t+2.6*theta));
}

// Explicit layer ownership at the forearm seam. Bastion's complete
// suede liner is the outer visible layer below this seam. A lighter
// glove does not own that region, so it keeps the full sleeve.
export function sewnSleeveOwnsVertex(weights,foreY,L){
 // Preserve the shoulder blend and leave the skin at the wrist/palm.
 // Triangles all the way inside the tailored sleeve use its surface
 // instead of drawing a second sleeve into the same elbow fold.
 return weights[1]+weights[2]>.885&&weights[3]<.17&&foreY>-.176*L;
}
export function sleeveCuffPlan(gloves){
 return gloves==='ironward-gloves-1'
  ? {rings:25,ownsWrist:true}
  : {rings:34,ownsWrist:false};
}

// The sleeve is one continuous sewn surface. The upper and forearm
// each have their own fitted ring profile. Blend near the elbow and
// fold only on the compressed side; the shoulder/cuff anchors stay.
export function fitTailoredSleeve(parent,material,b,L,arm,cuff=sleeveCuffPlan(),closeCut=false,{armholeReturn=false,compression=false,armholeBinding=null,liftCrown=false}={}){
 // The optional inward return closes the moving armhole above the
 // first ring. Leave the regular shoulder-to-wrist construction intact.
 const TURN=armholeReturn?3:0,M=compression?29:22,FULL=compression?46:34,N=Math.round(cuff.rings*FULL/34)+TURN,P=new Float32Array((N+1)*(M+1)*3),UV=new Float32Array((N+1)*(M+1)*2),indices=[];
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
  const k=i*(M+1)+j;UV[k*2]=j/M;UV[k*2+1]=Math.max(0,i-TURN)/FULL;
  if(i<N&&j<M){const l=k+M+1;indices.push(k,k+1,l,l,k+1,l+1);}
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(P,3)).setAttribute('uv',new T.BufferAttribute(UV,2)).setIndex(indices);
 const mesh=new T.Mesh(geom,material);mesh.castShadow=true;mesh.receiveShadow=true;mesh.name='continuous sewn sleeve';mesh.userData.wristOwner=cuff.ownsWrist?'gauntlet':'sleeve';parent.add(mesh);
 const grain=new Float32Array(P.length);
 // Lift the cloth crown around the shoulder's outside curve; the join
 // uses the same rest and animated profile to preserve material grain.
 const raise=(t,side)=>liftCrown?L*gauss(t,0,.090)*(.008+.032*Math.max(0,side)**.57):0;
 for(let i=0;i<=N;i++){
  const t=Math.max(0,i-TURN)/FULL,turn=TURN?Math.max(0,(TURN-i)/TURN):0;
  const {ux,uz,lx,lz,weight}=sleevePanels(t,b,L,arm,closeCut);
  const rx=lerp(ux,lx,weight),rz=lerp(uz,lz,weight);
  for(let j=0;j<=M;j++){
   const theta=j/M*Math.PI*2,k=(i*(M+1)+j)*3;
   grain[k]=rx*(1-.48*turn)*Math.sin(theta)-.016*L*arm.s*turn;
   grain[k+1]=(.024-.487*t+.031*turn)*L+crownSlope(t,Math.sin(theta)*arm.s,L,closeCut)*(1-.49*turn)+raise(t,Math.sin(theta)*arm.s)*(1-.32*turn);
   grain[k+2]=rz*(1-.44*turn)*Math.cos(theta)+.004;
  }
 }
 anchorWeave(mesh,grain);
 // Narrow raised piping lies along a sewn outside seam and deforms with
 // the two actual sleeve rings. It is not a static cuff or a decal.
 const braid=compression?new Float32Array((N-TURN-5)*2*3):null, seamIndex=[];
 let seamMesh;
 if(braid){
  for(let i=0;i<braid.length/6-1;i++){const a=2*i;seamIndex.push(a,a+1,a+2,a+1,a+3,a+2);}
  const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(braid,3)).setIndex(seamIndex);
  const dye=material.color.clone().multiplyScalar(.68);
  seamMesh=new T.Mesh(g,new T.MeshStandardMaterial({color:dye,roughness:.86,side:T.DoubleSide}));
  seamMesh.name='moving sewn sleeve binding';seamMesh.castShadow=true;seamMesh.receiveShadow=true;parent.add(seamMesh);
 }

 // Keep the binding on the garment, not on the skeleton. Its points
 // follow the same live ring vertices as the sleeve as the arm swings.
 let openingMesh;
 if(armholeBinding&&TURN){
  const position=new Float32Array((M+1)*2*3),index=[];
  for(let j=0;j<M;j++){
   const k=2*j;index.push(k,k+2,k+1,k+1,k+2,k+3);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(position,3)).setIndex(index);
  openingMesh=new T.Mesh(g,armholeBinding);
  openingMesh.name='bound edge of sleeve opening';
  openingMesh.receiveShadow=true;
  parent.add(openingMesh);
 }
 const top=new T.Vector3(),bottom=new T.Vector3(),lowerMatrix=new T.Matrix4();
 let prior='';
 return ()=>{
  const stamp=[arm.arm.rotation.x,arm.arm.rotation.y,arm.arm.rotation.z,arm.fore.rotation.x,arm.fore.rotation.y].map(v=>Math.round(v*2000)).join('/');
  if(prior===stamp)return;prior=stamp;
  arm.arm.updateMatrix();arm.fore.updateMatrix();lowerMatrix.multiplyMatrices(arm.arm.matrix,arm.fore.matrix);
  const flex=Math.min(.38,Math.abs(arm.fore.rotation.x));
  for(let i=0;i<=N;i++){
   const t=Math.max(0,i-TURN)/FULL,turn=TURN?Math.max(0,(TURN-i)/TURN):0;
   const {yu,yd,weight,ux,uz,uc,ux0,lx,lz,lc,lx0}=sleevePanels(t,b,L,arm,closeCut);
   for(let j=0;j<=M;j++){
    const theta=j/M*Math.PI*2,c=Math.cos(theta),s=Math.sin(theta);
    const rawCrease=compression?articulatedSleeveFold(t,theta,flex,arm.s):elbowFold(t,theta,flex);
    const crease=closeCut==='fitted-linen'?T.MathUtils.clamp(rawCrease,-.0013,compression?.00350:.0025):rawCrease;
    const seam=.0019*Math.exp(-((s+.92*arm.s)**2)/.021)*(1-gauss(t,.53,.072));
    const wristGather=(.0032*Math.sin(5.1*theta+14*t)+.0015*Math.sin(9*theta-.72*arm.s))*
      gauss(t,.868,.109)*Math.max(0,c)*(closeCut==='fitted-linen'?.31:1);
    const upperEase=crease+seam;
    const lowerEase=crease+seam+wristGather;
    top.set(ux0+(ux+upperEase)*(1-.48*turn)*s-.016*L*arm.s*turn,
     yu+.031*L*turn+crownSlope(t,s*arm.s,L,closeCut)*(1-.49*turn)+raise(t,s*arm.s)*(1-.32*turn),uc+(uz+upperEase)*(1-.44*turn)*c).applyMatrix4(arm.arm.matrix);
    bottom.set(lx0+(lx+lowerEase)*s,yd,lc+(lz+lowerEase)*c).applyMatrix4(lowerMatrix);
    top.lerp(bottom,weight).toArray(P,(i*(M+1)+j)*3);
   }
  }
  geom.attributes.position.needsUpdate=true;geom.computeVertexNormals();geom.computeBoundingSphere();
  if(openingMesh){
   const normals=geom.attributes.normal.array;
   const dest=openingMesh.geometry.attributes.position;
   for(let j=0;j<=M;j++)for(let rail=0;rail<2;rail++){
    const row=TURN+(rail?.46:-.26),r=Math.floor(row),q=row-r;
    const a=(r*(M+1)+j)*3,b=a+3*(M+1);
    const point=P.subarray(a,a+3).map((value,k)=>lerp(value,P[b+k],q)-.00085*lerp(normals[a+k],normals[b+k],q));
    dest.setXYZ(2*j+rail,...point);
   }
   dest.needsUpdate=true;
   openingMesh.geometry.computeVertexNormals();openingMesh.geometry.computeBoundingSphere();
  }
  if(braid){
   const normals=geom.attributes.normal.array;
   for(let i=0;i<braid.length/6;i++){
    const row=i+TURN+4,t=i/(braid.length/6-1),fade=Math.max(.11,Math.sin(Math.PI*t)**.44);
    const center=M*(arm.s<0?.666+.043*t:.328-.044*t);
    for(const s of [0,1]){
     const col=center+(s?.36:-.36)*fade,l=Math.floor(col),w=col-l,k=(row*(M+1)+l)*3;
     // Sleeve faces wind inward; subtract the raw normal to sit outside.
     for(let c=0;c<3;c++)braid[(2*i+s)*3+c]=lerp(P[k+c],P[k+3+c],w)-lerp(normals[k+c],normals[k+3+c],w)*.00103;
    }
   }
   seamMesh.geometry.attributes.position.needsUpdate=true;seamMesh.geometry.computeVertexNormals();seamMesh.geometry.computeBoundingSphere();
  }

 };
}
