import * as T from 'three';
import {drafter,prism,tag} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),V=(...xyz)=>new T.Vector3(...xyz);
const R=k=>{const t=Math.sin(k*67.217+.817)*17371.177;return t-Math.floor(t);};
const plane=-57.4,cz=-13,W=13.20,H=9.0;
const rect=(x,b,w,h)=>[[x-w*.5,b],[x+w*.5,b],[x+w*.5,b+h],[x-w*.5,b+h]];
function arch(u,b,w,h,r){
 const s=b+h-r,p=[[u-w*.5,b],[u+w*.5,b],[u+w*.5,s]];
 for(let i=1;i<=14;i++){
  const a=Math.PI*i/14;p.push([u+w*.5*Math.cos(a),s+r*Math.sin(a)]);
 }
 return p;
}
const openings=[
 {u:-3.04,b:1.14,w:1.52,h:.95,r:.19,service:true},
 {u:2.83,b:1.13,w:1.38,h:1.11,r:.22,service:true},
 {u:-3.87,b:4.13,w:1.12,h:1.43,r:.17},{u:.04,b:4.07,w:1.35,h:1.56,r:.17},{u:3.82,b:4.13,w:1.13,h:1.43,r:.17},
 {u:-3.53,b:6.40,w:1.05,h:1.37,r:.18},{u:3.46,b:6.38,w:1.05,h:1.39,r:.18}
];
export function renovateTinkerEast({scene,base,lots,floorY}){
 const lot=lots[0];if(lot.label!=='TINKER ROOK'||lot.x1!==-57||lot.z0!==-20)throw Error('East Tinker Rook lot identity changed');
 const meshes=[];base.traverse(o=>{if(o.isMesh&&tag(o,base)===1)meshes.push(o);});
 const shell=meshes.find(o=>o.geometry.attributes.position.count===24&&o.geometry.attributes.position.getY(0)<9.01&&/^w0b lime/i.test(o.material.name));
 if(!shell)throw Error('East wall source mesh unavailable');
 const floors=[],measured=[],ray=new T.Raycaster();
 for(const z of [-18.4,-15.8,-13,-10.6,-7.6]){
  for(const y of [.73,2.68,7.87]){
   ray.set(V(plane+1.8,y,z),V(-1,0,0));ray.far=2.01;
   const hit=ray.intersectObject(shell,false)[0];if(!hit||Math.abs(hit.point.x-plane)>.009)throw Error('East backing plane moved');measured.push([hit.point.x,y,z]);
  }
  for(const x of [plane+.42,plane+.92,plane+1.32]){
   const y=floorY(x,z);if(y===null||y<-.091||y>.235)throw Error('Unsupported east service walk');floors.push([x,y,z]);
  }
 }
 let wall=0,details=0;
 for(const o of meshes){
  const g=o.geometry,p=g.attributes.position,ix=g.index;
  if(o!==shell&&![408,720,600,504].includes(p.count))continue;
  const keep=[];let cut=0;
  for(let a=0;a<(ix?.count??p.count);a+=3){
   const ids=[0,1,2].map(m=>ix?ix.getX(a+m):a+m);
   const v=ids.map(q=>V(0,0,0).fromBufferAttribute(p,q).applyMatrix4(o.matrixWorld));
   const x=v.reduce((a,q)=>a+q.x/3,0),y=v.reduce((a,q)=>a+q.y/3,0),z=v.reduce((a,q)=>a+q.z/3,0);
   const face=o===shell&&v.every(q=>Math.abs(q.x-plane)<.013);
   if(face){wall++;cut++;}
   else if(o!==shell&&x>plane-.027&&Math.abs(z-cz)<6.02&&y<8.879){details++;cut++;}
   else keep.push(...ids);
  }
  if(cut){o.geometry=g.clone();o.geometry.setIndex(keep);}
 }
 if(wall!==2||details<45)throw Error('Unexpected East Tinker triangles: '+[wall,details]);
 const transform=new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(plane+.047,0,cz);
 const d=drafter(),g=new T.Group();
 g.name='Tinker Rook east service wall: recessed shutters and stone base';
 const ash=C('#aa9b81'),mud=C('#837565'),timber=C('#674d36'),closed=C('#535a49'),limestone=C('#9c8b74'),plaster=C('#b2a086');
 let projection=0,stones=0,heads=0;
 const add=(mode,poly,a,b,tone)=>{projection=Math.max(projection,.047+Math.max(a,b));d.add(mode,prism(poly,a,b),tone,transform,.023);};
 const box=(mode,w,h,k,x,y,z,tone)=>{projection=Math.max(projection,.047+z+k*.5);d.box(mode,w,h,k,x,y,z,tone,transform);};
 const outline=new T.Shape(rect(0,0,W,H).map(p=>new T.Vector2(...p)));
 for(const {u,b,w,h,r} of openings)outline.holes.push(new T.Path(arch(u,b,w,h,r).map(p=>new T.Vector2(...p))));
 d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.421,bevelEnabled:false}).translate(0,0,-.421),plaster,transform,.017);
 // Build a stone base around the closed workshop vents, with actual depth in
 // the reveals. No navigable entrance is fabricated.
 for(let row=0;row<11;row++){
  const y=row*.254+.018,dy=.239;
  for(let a=-6.587,j=0;a<6.51;j++){
   const key=17+row*173+j*389,b=Math.min(6.586,a+.42+.49*R(key)+(row%2&&j===0?.18:0));
   const gaps=openings.filter(o=>o.service&&y+dy>o.b-.15&&y<o.b+o.h+.16).map(o=>[o.u-o.w*.5-.147,o.u+o.w*.5+.147]);
   const breaks=[a,...gaps.flat().filter(x=>x>a&&x<b).sort((a,b)=>a-b),b];
   for(let t=1;t<breaks.length;t++){
    const x=breaks[t-1]+.009,z=breaks[t]-.008,m=(x+z)/2;
    if(z<x+.081||gaps.some(([a,b])=>m>a&&m<b))continue;
    const chip=Math.min((z-x)*.18,.027+.017*R(key+1));
    const p=[[x+chip,y],[z-chip,y+.005],[z,y+.056],[z-.011,y+dy-.027],[z-chip,y+dy],[x+chip,y+dy-.004],[x,y+dy-.059],[x,y+.052]];
    add('limestone',p,-.024,.053+.029*R(key+77),limestone.clone().lerp(ash,.15+.35*R(key+14)).lerp(mud,.15*R(key+17)).multiplyScalar(.82+.28*R(key+21)));stones++;
   }
   a=b+.009;
  }
 }
 for(const [i,o] of openings.entries()){
  const {u,b,w,h,r,service}=o,c=b+h-r;
  add('oak',arch(u,b,w,h,r),-.378,-.336,timber.clone().multiplyScalar(.50));
  for(const s of [-1,1])for(let j=0;j<4;j++){
   const y=b+(c-b)*(j+.50)/4;
   box('limestone',.155,(c-b)/4-.016,.292,u+s*(w*.5+.063),y,-.047,ash.clone().multiplyScalar(.85+.28*R(j*37+i*98+s)));
  }
  for(let j=0;j<11;j++){
   const a=j/11*Math.PI+.014,b=(j+1)/11*Math.PI-.014,t=.14+.028*(j===5);
   const point=(a,k)=>[u+(w*.5+k)*Math.cos(a),c+(r+k)*Math.sin(a)];
   add('limestone',[point(a,0),point(b,0),point(b,t),point(a,t)],-.168,.084,ash.clone().multiplyScalar(.91+.19*R(i*67+j*373)));heads++;
  }
  box('limestone',w+.34,.123,.327,u,b-.06,.031,ash);
  if(service){
   for(let j=0;j<9;j++)box('oak',w/9-.009,h*.79,.049,u+w*(j-4)/9,b+h*.42,-.238,closed.clone().multiplyScalar(.77+.30*R(i*183+j*51)));
   for(const p of [.24,.57])box('iron',w*.89,.042,.046,u,b+h*p,-.206,C('#494b41'));
  }else{
   for(const s of [-1,1]){
    box('glass',w*.425,h*.815,.05,u+s*w*.233,b+h*.46,-.275,C('#363b35'));
    box('oak',.049,h*.75,.045,u+s*w*.43,b+h*.435,-.216,timber);
   }
   box('oak',.057,h*.858,.051,u,b+h*.445,-.214,timber);
   box('oak',w*.88,.053,.044,u,b+h*.48,-.208,timber);
  }
 }
 for (const y of [2.84,8.83])box('oak',W-.056,.124,.138,0,y,.035,timber);
 if(projection>.255||stones<125)throw Error('East return envelope or masonry mismatch: '+[projection,stones]);
 const batches=d.attach(g);scene.add(g);
 return {lot:1,face:'east',closedVents:2,recessedWindows:5,wall,details,stones,heads,floors,measured,projection,batches,visualOnly:true,roofKept:true,nativeCollisionChanged:false};
}
