import {buildNorthCisternEnd} from './ward-civic-masses.mjs';
import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';

const C=x=>new T.Color(x),R=n=>{const q=Math.sin(61.114+n*83.171)*36772.181;return q-Math.floor(q);};
const center=-54,z0=-59.5;
const lips=[
 {id:'north passage wall-foot band',axis:'x',length:[-67.6,-42.38],first:[-35.98,-35.27],last:[-35.98,-35.30],seed:188,step:.46,line:null,base:'#958c75',grout:'#756c5d',edge:'#87806e',low:.019,high:.029,min:45,edgeWiggle:.21},
 {id:'south passage wall-foot band',axis:'x',length:[-67.6,-42.38],first:[-32.73,-32.015],last:[-32.70,-32.015],seed:213,step:.51,line:null,base:'#9b917a',grout:'#776e60',edge:'#82785e',low:.019,high:.030,min:45,edgeWiggle:.21}
];
const rect=(l,r,a,b)=>[[l,a],[r,a],[r,b],[l,b]];
const arc=(x,a,b,w,r)=>{
 const p=[[x-w,a],[x+w,a],[x+w,b]];
 for(let j=1;j<=22;j++){
  const u=j*Math.PI/22;p.push([x+w*Math.cos(u),b+r*Math.sin(u)]);
 }
 return p;
};

export function joinNorthDrainCourt({scene,base,floorY,wardCivicMasses=false}){
 const wall=base.getObjectByName('Town_north_wall001');
 if(!wall?.isMesh)throw Error('No original North Yard terminal wall');
 const read=new T.Raycaster(),reach=[];
 for(const x of [-56.23,-54,-51.78])for(const y of [.32,1.8,3.61]){
  read.set(new T.Vector3(x,y,-58.91),new T.Vector3(0,0,-1));read.far=.96;
  const hit=read.intersectObject(wall,false)[0];
  if(!hit||Math.abs(hit.point.z-z0)>.004)throw Error('North terminal wall did not match its original plane');
  reach.push([x,y,hit.point.z]);
 }
 const d=drafter(),m=new T.Matrix4().makeTranslation(center,0,z0),bounds=[-2.19,2.25];
 const rock=C('#9c947d'),ash=C('#b1a285'),wet=C('#707565'),iron=C('#525b50'),dark=C('#484b40');
 const p=(t,c,a,b,color,spread=.028)=>d.add(t,prism(c,a,b),color,m,spread);
 const b=(t,x,y,z,a,c,h,color)=>d.box(t,a,c,h,x,y,z,color,m);
 // A blind stone relief, not a door: the source enclosure stays watertight
 // visually and physically. Load is shown by the two tapered piers above
 // the shallow ditch, while the grate lines up with the existing runnel.
 let blocks=0, cistern=null;
 if(wardCivicMasses){cistern=buildNorthCisternEnd({d,t:m});blocks=cistern.courseStones;}
 else {
 const half=.67,foot=.113,spring=.67,rise=.42,x0=-.022;
 const face=rect(bounds[0],bounds[1],.040,2.19).map(q=>new T.Vector2(...q));
 const shell=new T.Shape(face);
 const frame=arc(x0,foot,spring,half,rise);
 shell.holes.push(new T.Path(frame.map(q=>new T.Vector2(...q))));
 d.add('limestone',new T.ExtrudeGeometry(shell,{depth:.20,bevelEnabled:false}).translate(0,0,.020),rock,m,.009);
 b('iron',x0,.57,.049,1.44,1.19,.052,dark);
 p('limestone',frame,.044,.094,wet.clone().multiplyScalar(.69));
 for(let j=0;j<12;j++){
  const x=x0+(j-5.5)*.103,top=spring+rise*Math.sqrt(Math.max(0,1-(x/half)**2))-.029;
  b('iron',x,(top+foot)*.5,.146,.029,top-foot,.043,iron.clone().multiplyScalar(.83+.20*R(j+16)));
 }
 for(const y of [.217,.562])b('iron',x0,y,.169,1.28,.028,.037,iron);
 for(let j=0;j<15;j++){
  const a=(j+.038)*Math.PI/15,c=(j+.965)*Math.PI/15,outer=.154+(j===7?.043:0);
  const pt=(v,e)=>[x0+(half+e)*Math.cos(v),spring+(rise+e)*Math.sin(v)];
  p('limestone',[pt(a,0),pt(a,outer),pt(c,outer),pt(c,0)],.14,.273,ash.clone().lerp(rock,.19+.43*R(j*78)));
 }
 for(let j=0;j<7;j++){
  const a=.056+j*.294,b0=a+.275;
  const spans=j<5?[[bounds[0]+.008,-.91],[.87,bounds[1]-.007]]:[[bounds[0]+.008,bounds[1]-.007]];
  for(let k=0;k<spans.length;k++){
   const [lo,hi]=spans[k];
   for(let x=lo,i=0;x<hi-.082;i++){
    const s=k*741+j*131+i*307,n=Math.min(hi,x+.37+.36*R(s)),a0=.023+.016*R(s+44);
    p('limestone',[[x+a0,a],[n-a0,a+.004],[n,a+.054],[n-.015,b0-.015],[x+a0,b0],[x,a+.073]],.202,.237+.017*R(s+71),
       rock.clone().lerp(j<2?wet:ash,.18+.35*R(s+83)).multiplyScalar(.91+.17*R(s+9)));
    blocks++;x=n+.019;
   }
  }
 }
 for(const s of [-1,1]){
  const x=s*1.94;
  p('limestone',[[x-.195,.052],[x+.197,.052],[x+.153,1.91],[x+.106,2.43],[x-.106,2.43],[x-.158,1.89]],
    .161,.288,ash.clone().lerp(rock,.32));
 }
 b('limestone',.031,2.191,.134,4.43,.149,.286,ash.clone().lerp(rock,.51));
 b('limestone',x0,.096,.137,1.72,.168,.286,wet.clone().lerp(ash,.34));
 }
 const ys=[];
 for(const x of [-55.65,-54.02,-52.41])for(const z of [-59.21,-58.76,-58.27]){
  const y=floorY(x,z);if(y===null||y<-.04||y>.19)throw Error('North Court foot is not supported');
  ys.push([x,y,z]);
 }
 const root=new T.Group();root.name='North Yard stone terminal and blind iron drain';
 const batches=d.attach(root);scene.add(root);
 const box=new T.Box3().setFromObject(root,true);
 if(box.max.z>z0+(cistern?.311:.300)||box.min.z<z0-(cistern?.060:.011)||box.max.y>(cistern?5.27:2.45))throw Error('North drain art extends into lane');
 return {terminal:{originalWall:wall.name,blocks,ironBars:cistern?20:12,...(cistern?{cistern}:{}),inputFaceChecks:reach,originalFloor:ys,
   geometryInFrontOfWall:box.max.z-z0,noDoor:true,nativeCollisionChanged:false,batches},
   bands:fitThresholdSeams({scene,floorY},lips)};
}
