import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=v=>new T.Color(v);
const F=n=>{const q=Math.sin(n*88.0623+.339)*29959.1;return q-Math.floor(q);};
const toned=(tone,n,str=.23)=>tone.clone().multiplyScalar(1+str*(F(n)-.58));
const lower=[ [0, .31, .78, .97], [.31,.61,.795,.985] ];
const sides=[[-101,'Gate_pier002','Pier_crown002'],[-89,'Gate_pier003','Pier_crown003']];
const round=(e,f,q)=>[[-e+q,-f],[e-q,-f],[e,-f+q],[e,f-q],[e-q,f],[-e+q,f],[-e,f-q],[-e,-f+q]];
function seat(d,frame,profile,tone,seed){
 const p=[],idx=[];
 for(const [i,[y,x,z,bevel]] of profile.entries()){
  for(const [a,b] of round(x,z,bevel))p.push(a,y,b);
  if(i)for(let j=0;j<8;j++){
   const a=(i-1)*8+j,b=(i-1)*8+(j+1)%8;idx.push(a,a+8,b,b,a+8,b+8);
  }
 }
 const a=(profile.length-1)*8;
 for(let j=1;j<7;j++)idx.push(0,j,j+1);
 for(let j=1;j<7;j++)idx.push(a,a+j+1,a+j);
 d.add('limestone',surf(p,idx),toned(tone,seed),frame,.021);
}
export function reauthorMoversPiers({scene,base,floorY}){
 const d=drafter(),used=[];
 const target=base.getObjectByName('Gate_pier002');if(!target)throw Error('Movers exact native pier missing');
 const stone=C('#9a917c'),cream=C('#a39579'),dark=C('#7b7261');
 const u0=-101+.80,u1=-89-.80,span=u1-u0;
 for(const [i,[x,name,trim]] of sides.entries()){
  const o=base.getObjectByName(name),crown=base.getObjectByName(trim);
  if(!o?.isMesh||!crown?.isMesh)throw Error('Missing exact Movers pier render parts');
  const core=new T.Box3().setFromObject(o),cap=new T.Box3().setFromObject(crown);
  const v=[x-.8,0,-61,x+.8,6,-59],w=[x-1,6,-61.2,x+1,6.4,-58.8];
  if([...core.min.toArray(),...core.max.toArray()].some((p,i)=>Math.abs(p-v[i])>1e-5)||
     [...cap.min.toArray(),...cap.max.toArray()].some((p,i)=>Math.abs(p-w[i])>1e-5))throw Error('Movers source pier envelope changed');
  const t=new T.Matrix4().makeTranslation(x,0,-60);
  // Solid grouted core, same arch-less opening. An angled plinth links
  // columns back into the retained stone wall; no route is covered.
  d.box('limestone',1.493,6,1.873,0,3,0,dark,t);
  for(const [r,[y0,y1,a,b]] of lower.entries()){
   seat(d,t,[[y0,a-.031,b-.031,.05],[y0+.044,a,b,.053],[y1-.022,a-.017,b-.017,.057],[y1-.009,a-.026,b-.026,.059]],cream,i*43+r*125);
  }
  let stones=0;
  const faces=[
   ['north',Math.PI,0,-.948,1.507,.050],
   ['south',0,0,.948,1.507,.050],
   ['east',Math.PI*.5,.748,0,1.907,.050],
   ['west',-Math.PI*.5,-.748,0,1.907,.050]
  ];
  for(const [j,[face,rot,X,Z,width,out]] of faces.entries()){
   const f=new T.Matrix4().makeRotationY(rot).setPosition(x+X,0,Z-60);
   const layers=17,rise=(5.89-.619)/layers;
   for(let row=0;row<layers;row++){
    const y0=.619+row*rise,y1=y0+rise,ySeed=i*4171+j*318+row*11;
    for(let u=-width/2-.009,k=0;u<width/2-.035;k++){
     const end=Math.min(width/2+.008,u+(k===0&&row%2?.34:.49)+.24*F(k*593+ySeed));
     if(end-u>.081){
      const a=.022+.012*F(ySeed+k*163),p=[[u+a,y0+.017],[end-a,y0+.016],[end,y0+.067],[end-a*.52,y1-.024],[u+a,y1-.015],[u,y0+.126]];
      d.add('limestone',prism(p,-.017,out-.011*F(ySeed+k*13)),toned(stone,ySeed+k*31),f,.026);
      stones++;
     }
     u=end+.012;
    }
   }
  }
  // Shut underside and collar connect to the fitted four faces. The cap
  // never exceeds the native envelope at any height above the opening.
  seat(d,t,[[5.88,.728,.923,.047],[5.955,.791,.995,.060],[5.983,.788,.988,.057],[6.006,.778,.978,.051]],cream,181+i);
  seat(d,t,[[6,.863,1.065,.082],[6.058,.997,1.197,.10],[6.185,.979,1.172,.100],[6.295,.901,1.092,.106],[6.395,.813,1.009,.095]],cream,111+i*45);
  const supports=[[-60.9,0],[-59.1,0],[-58.15,1.36]].map(([z,dn])=>{
   const ax=x+(i===0?.94:-.94)+dn*(i===0?1:-1),y=floorY(ax,z);
   if(y===null||y<-.08||y>.26)throw Error('No native floor alongside Movers throat');
   return [ax,y,z];
  });
  used.push({nativePier:name,nativeCap:trim,renderBounds:v,capBounds:w,faces:faces.map(q=>q[0]),stones,supports});
 }
 const g=new T.Group();g.name='Movers Gate twin ashlar piers with battered feet and sloped caps';
 const triangles=d.attach(g);scene.add(g);
 for(const q of used){base.getObjectByName(q.nativePier).visible=false;base.getObjectByName(q.nativeCap).visible=false;}
 return {piers:used,triangles,originalPierShaftClearWidth:span,newMinimumShaftClearWidth:span,originalOpeningUnchanged:true,overheadCrossingAdded:false,nativeCollisionChanged:false};
}
