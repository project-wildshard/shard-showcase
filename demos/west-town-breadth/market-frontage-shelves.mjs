import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const L=T.MathUtils.lerp;
const rand=x=>{const v=Math.sin(x*73.193+.563)*43273.418;return v-Math.floor(v);};
const tone=(v,i,s=.23)=>new T.Color(v).multiplyScalar(.95+s*(rand(i)-.5));
const bins=[
 {lot:1,name:'Rook west working gallery',yaw:-Math.PI/2,x:-71.706,z:-13,
  a:1.21,b:6.59,h:8.87,front:.70,fall:.38,ridge:.086,wood:'#584533',clay:'#7c604d',iron:'#626456',seed:117},
 {lot:3,name:'Mercer south arcade eave',yaw:0,x:-82,z:-6.36,
  a:-6.62,b:6.62,h:7.057,front:.88,fall:.431,ridge:.095,wood:'#685139',clay:'#705747',iron:'#5d6155',seed:233},
 {lot:3,name:'Mercer east lane eave',yaw:Math.PI/2,x:-75.36,z:-12,
  a:-5.54,b:5.60,h:7.033,front:.54,fall:.36,ridge:.064,wood:'#5e4c38',clay:'#6d5748',iron:'#5f6258',seed:354},
];
const top=(r,u,v)=>{
 const k=(u-r.a)/(r.b-r.a),e=Math.abs(2*k-1);
 return [u,r.h-r.fall*v+r.ridge*Math.sin(k*Math.PI)-.049*Math.sin(v*Math.PI),L(-.181,r.front*(1-.25*e**5),v)];
};
function roof(d,r){
 const t=new T.Matrix4().makeRotationY(r.yaw).setPosition(r.x,0,r.z);
 const panel=(m,verts,color)=>d.add(m,surf([...verts,...verts].flat(),[0,1,2,0,2,3,4,6,5,4,7,6]),color,t,.019);
 const move=(u,v,h)=>{const a=top(r,u,v);a[1]+=h;return a;};
 const bar=(m,u,v,h,j,w,k,c)=>d.bar(m,move(u,h,j),move(v,h,j),w,k,c,t);
 const rows=4,cols=Math.ceil((r.b-r.a)/.319);
 let shingle=0,seat=0;
 for(let i=0;i<cols;i++){
  const a=L(r.a,r.b,i/cols),b=L(r.a,r.b,(i+1)/cols);
  panel('oak',[move(a,0,-.09),move(b-.003,0,-.09),move(b,1,-.11),move(a,1,-.11)],tone(r.wood,r.seed+i*97,.30));
  for(let j=0;j<rows;j++){
   const x=a+.010+(j%2?.007:0),y=b-.008,beg=j/rows,end=(j+.991)/rows,seed=r.seed+i*202+j*971;
   const hi=.018+.009*rand(seed)+j*.006;
   panel('tile',[move(x,beg,hi),move(y,beg,hi),move(y,end,hi-.009),move(x,end,hi-.009)],tone(r.clay,seed,.33));
   shingle++;
  }
  bar('iron',a,b,1,-.052,.095,.09,tone(r.iron,i*11+r.seed));
  if(i%4===1){
   const x=(a+b)*.5;d.bar('oak',move(x,0,-.152),move(x,.967,-.177),.108,.116,tone(r.wood,r.seed+i*71),t);
   const hi=move(x,.85,-.153);
   d.bar('oak',[x,r.h-.78,-.112],hi,.133,.151,tone(r.wood,r.seed+i*113),t);
   seat++;
  }
 }
 bar('oak',r.a,r.b,.009,-.074,.163,.188,tone(r.wood,r.seed+71));
 return {lot:r.lot,name:r.name,base:[r.x,r.h,r.z],width:r.b-r.a,rafters:seat,shingle,projection:r.front,lowestY:r.h-r.fall-.22};
}
const aprons=[
 {label:'Mercer footway',x0:-88.62,x1:-75.4,z0:-6.25,z1:-4.29,seed:184,color:'#aaa18d'},
 {label:'Rook footway',x0:-71.54,x1:-57.45,z0:-6.26,z1:-4.30,seed:351,color:'#a59275'},
 // The ground at the two standing doors stays at the old height.
 {label:'Market passage lip',x0:-75.31,x1:-71.89,z0:-7.10,z1:-4.32,seed:618,color:'#929084'},
];

export function fitMarketFrontageShelves({scene,lots,floorY}){
 if(lots[0].x0!==-72||lots[0].x1!==-57||lots[0].z1!==-6||lots[2].x0!==-89||lots[2].x1!==-75||lots[2].z1!==-6)
  throw Error('Market apron donor shifted');
 const d=drafter(),g=new T.Group();g.name='Paired Market eaves with supported stone aprons';
 const profiles=bins.map(r=>roof(d,r));
 const paving=[];
 for(const r of aprons){
  const floor=(x,z)=>{
   if(x<r.x0||x>r.x1||z<r.z0||z>r.z1)return null;
   const y=floorY(x,z);return y==null||y<-.065||y>.20?null:y;
  };
  let stones=0,edge=0;
  const ground=[];
  // Three slightly staggered strips rise at most 23 mm from existing
  // footway, with a dark inset along the roadward edge rather than a curb.
  const bands=[...(r.seed===618?[[-7.05,-6.69],[-6.67,-6.29]]:[]),[-5.76,-5.461],[-5.438,-5.245],[-4.94,-4.60],[-4.577,-4.355]];
  for(let row=0;row<bands.length;row++){
   const [A,B]=bands[row],last=row===bands.length-1;
   for(let x=r.x0+.035+(row%2===1?.15:0),j=0;x<r.x1-.13;j++){
    const k=r.seed+row*971+j*147,R=Math.min(r.x1-.027,x+.40+.61*rand(k));
    if(R-x>.12){
     const shift=.010*Math.sin(x*.71+row*.81),p=chippedCorners(x,R-.009,A+.013+shift,B-.013+shift,k);
     const lift=last?.018:.020+.003*rand(k+31);
     const center=floor((x+R)*.5,(A+B)*.5);
     const seated=(x,z)=>{const y=floor(x,z);return y===null||center===null||Math.abs(center-y)>.022?null:y;};
     if(fitStoneToGround(d,p,seated,lift,tone(last?'#777367':r.color,k,.27),k,'limestone')){
      if(last)edge++;else stones++;
      if(j%4===0)ground.push([(x+R)*.5,floor((x+R)*.5,(A+B)*.5),(A+B)*.5]);
     }
    }
    x=R+.012;
   }
  }
  if(stones<10||edge<3)throw Error('Unsupported Market moving lane: '+r.label);
  paving.push({label:r.label,region:[r.x0,r.x1,r.z0,r.z1],stones,edge,ground,maxNominalRaise:.023});
 }
 const triangles=d.attach(g);scene.add(g);
 return {profiles,paving,triangles,renderOnly:true};
}
