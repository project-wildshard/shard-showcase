import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const C=s=>new T.Color(s);
const R=k=>{const q=Math.sin(k*99.71+.39)*43758.565;return q-Math.floor(q);};
const areas=[
 {id:'north cooper wall',normal:-1,z:-60,x0:-85.8,x1:-66.1,seed:47,tones:['#9a9985','#777e70','#a7a48d'],rows:[.28,.29,.24]},
 {id:'south linen wall',normal:1,z:60,x0:-125.0,x1:-104.6,seed:171,tones:['#a29478','#86816d','#b1a38b'],rows:[.32,.24,.23]}
];
const named=o=>/^Town north wall/i.test(o.name.replaceAll('_',' '))||/^w0b lime/i.test(o.material?.name??'');
function block(w,h,db,dt,back,k){
 const n=.053+.054*R(k+5),a=w*.5,outline=(z,d)=>[
  [-a+n,.012+z,z+d],[a-n,.019+z,z+d],[a,.064+z,z+d],
  [a-.016,h-.051+z,z+d*.83],[a-n*.66,h+z,z+d*.82],
  [-a+n,h-.009+z,z+d*.82],[-a+.009,h-.061+z,z+d*.83],[-a,.076+z,z+d]
 ];
 const verts=[],ix=[],front=outline(0,db),rear=outline(0,0);
 for(const [x,y] of rear)verts.push(x,y,back);
 for(const [x,y] of front)verts.push(x,y,T.MathUtils.lerp(db,dt,T.MathUtils.clamp(y/h,0,1)));
 for(let i=1;i<7;i++){
  ix.push(0,i+1,i,8,8+i,9+i);
 }
 for(let i=0;i<8;i++){const j=(i+1)%8;ix.push(i,j,8+i,j,8+j,8+i);}
 return surf(verts,ix);
}
export function buildCurtainBatteredToes({scene,base,floorY}){
 const d=drafter(),samples=[],batches=[];
 const check=[];
 base.traverse(o=>{
  if(!o.isMesh||!named(o))return;
  if(/^Town north wall/i.test(o.name.replaceAll('_',' '))){check.push(o);return;}
  for(let p=o;p&&p!==base;p=p.parent)if(/east south walls and three gates/i.test(p.name.replaceAll('_',' '))){check.push(o);break;}
 });
 if(check.length!==4)throw Error('Missing confirmed N/S curtain donors');
 const ray=new T.Raycaster(),records=[];
 for(const a of areas){
  let count=0,full=0,omits=0;
  const [body,damp,cap]=a.tones.map(C),angle=a.normal===1?0:Math.PI;
  const sample=(x,y)=>{
   ray.set(new T.Vector3(x,y,a.z+a.normal*1.85),new T.Vector3(0,0,-a.normal));ray.far=2.05;
   return ray.intersectObjects(check,false)[0];
  };
  const support=(x,out)=>{
   const z=a.z+a.normal*out,gy=floorY(x,z);
   return gy!==null&&gy>-.21&&gy<.17?gy:null;
  };
  const base0=.54;
  for(let row=0;row<3;row++){
   const height=a.rows[row],offset=a.rows.slice(0,row).reduce((l,v)=>l+v,0);
   let valid=0;
   for(let i=0,x=a.x0+(row===1?.39:.012);x<a.x1-.16;i++){
    const k=a.seed+i*199+row*4123,y=Math.min(a.x1,x+.54+.59*R(k));
    const xc=(x+y)*.5,w=y-x-.013;
    if(Math.min(Math.abs(xc+95),Math.abs(xc+36))-w/2<8.7)throw Error('Original gate threshold too near plinth');
    const f=xp=>sample(xp,.83),h=[f(x+.02),f(xc),f(y-.02),sample(xc,1.28)];
    if(h.some(q=>!q)){omits++;x=y+.006;continue;}
    const wall=h.map(q=>a.normal*(q.point.z-a.z)),front=Math.max(...wall);
    if(front-Math.min(...wall)>.079){omits++;x=y+.006;continue;}
    const fade=T.MathUtils.smoothstep(Math.min(xc-a.x0,a.x1-xc),0,1.39);
    const reach=(base0-.141*row)*(.61+.39*fade);
    const grounds=[support(x+.018,front+.13),support(y-.018,front+.13),
     support(xc,front+reach),support(xc,front+.20)];
    if(grounds.some(q=>q===null)||Math.max(...grounds)-Math.min(...grounds)>.083){omits++;x=y+.006;continue;}
    const floor=Math.min(...grounds)-.016;
    const matrix=new T.Matrix4().makeRotationY(angle).setPosition(xc,floor+offset,a.z+front*a.normal);
    const g=block(w,height-.012,reach,reach-.051,-.049,k);
    const tint=body.clone().lerp(row===2?cap:damp,.15+.45*R(k+93)).multiplyScalar(.88+.24*R(k+87));
    d.add('limestone',g,tint,matrix,.038,k);
    if(i%5===0) samples.push({id:a.id,course:row,point:[xc,floor,a.z+a.normal*(front+reach)],foundationHeight:floor,substrate:h[1].object.name});
    count++;valid++;x=y+.006;
   }
   if(valid>=17)full++;
  }
  if(full!==3||count<51)throw Error('Insufficient continuous wall-tier bearings: '+JSON.stringify({area:a.id,count,full,omits}));
  records.push({id:a.id,run:[a.x0,a.x1],courses:full,blocks:count,withheld:omits});
 }
 const root=new T.Group();root.name='North and south curtain walls · battered foundations';
 const stats=d.attach(root);scene.add(root);
 return {records,samples,stats,exactNativeFloor:true,navigationAndGateWidthsChanged:false,originalWallsRetained:true};
}
