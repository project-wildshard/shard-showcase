import {buildRangeTallyGallery} from "./range-tally-gallery.mjs";
import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z),Y=60,X=-36;
const R=k=>{const u=Math.sin(k*95.37+.192)*37331.33;return u-Math.floor(u);};
const chiselled=(x,y,w,h,k)=>{
 const l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5,e=.021+.024*R(k);
 return [[l+e,b+.008],[r-e,b+.002],[r,b+e],[r-.011,t-e],[r-e,t-.004],[l+e,t],[l,t-e],[l+.002,b+e]];
};
export function fitRangeGateThroat({scene,base,floorY,tallyGallery=false}){
 const d=drafter(),ray=new T.Raycaster(),solids=[],translation=new T.Matrix4().makeTranslation(X,0,Y);
 base.traverse(o=>{if(o.isMesh)solids.push(o);});
 const support=[],caps=[],flanks=[];
 const ash=C('#a0927a'),dark=C('#807663'),light=C('#a89a81'),wood=C('#645345'),slate=C('#575953');
 let stone=0,tile=0,headerStones=0;
 const append=(m,g,c,outboard=true)=>{
  if(!g.getAttribute("position").array.every(Number.isFinite))throw Error("Invalid Range stone or slate vertex");
  g.computeBoundingBox();const a=g.boundingBox;
  if(outboard===false&&a.min.y<6.994-1e-5)throw Error('Range cap enters clear overhead envelope');
  if(outboard==='header'&&(a.min.y<6.252||Math.min(Math.abs(a.min.z),Math.abs(a.max.z))<.879))throw Error('Range curved collar enters original beam envelope');
  if(outboard===true&&a.min.x<6.105&&a.max.x> -6.105)throw Error('Range jamb enters protected mouth');
  d.add(m,g,c,translation,.026);
 };
 const box=(m,x,y,z,w,h,k,tint,side=true)=>append(m,new T.BoxGeometry(w,h,k).translate(x,y,z),tint,side);
 const faceAdd=(p,a,b,c,side=true)=>append('limestone',prism(p,a,b),c,side);
 for(const x of [-4.87,0,4.87]){
  ray.set(V(X+x,8.01,Y),V(0,-1,0));ray.far=1.39;
  const hit=ray.intersectObjects(solids,false)[0];
  if(!hit||Math.abs(hit.point.y-6.995)>.193)throw Error('Original Range beam missing beneath hood');
  caps.push({x:X+x,originalBeamTop:hit.point.y,source:hit.object.name});
 }
 for(const sign of [-1,1]){
  for(const face of [-1,1]){
   let measured=[];
   for(const y of [.75,2.41,4.25]){
    const x=X+sign*6.78;ray.set(V(x,y,Y+face*2.4),V(0,0,-face));ray.far=2.29;
    const h=ray.intersectObjects(solids,false).find(q=>Math.abs(q.point.z-Y)<1.35&&face*(q.point.z-Y)>.18);
    if(!h)throw Error('No original Range stonework beneath new side facing');
    measured.push(face*(h.point.z-Y));
   }
   const f=Math.max(...measured),front=face*(f+.166),back=face*(f-.023);
   flanks.push({side:sign,view:face,measured});
   const left=sign>0?6.135:-7.663,right=sign>0?7.663:-6.135, center=(left+right)*.5;
   for(let row=0;row<14;row++){
    const y=.045+row*.437,color=baseTone(row,face,sign);
    const widths=row%3===1?[.57,.91]:[.91,.57];let x=left+.012;
    for(let i=0;i<widths.length;i++){
     const w=widths[i]-.023,h=.417;
     faceAdd(chiselled(x+w*.5,y+h*.5,w,h,sign*197+face*71+row*311+i*77),
      Math.min(front,back),Math.max(front,back),color.clone().lerp(i?ash:dark,.11+.17*R(row*83+i*52)));stone++;
     x+=widths[i]+.011;
    }
   }
   for(const [y,h,w] of [[.124,.231,1.556],[3.7,.159,1.557],[6.212,.202,1.547]]){
    faceAdd(chiselled(center,y,w,h,y*93),Math.min(back,front+face*.074),Math.max(back,front+face*.074),light);
   }
   for(let j=0;j<5;j++){
    const ys=.87+j*.91,u=sign*(6.28+.019*(j%2));
    box('limestone',u,ys,face*(f+.096),.245,.378,.23,ash.clone().multiplyScalar(.86+.16*R(j*87+face)));
   }
  }
  for(const x of [.26,2.42,4.83,5.74])for(const z of [-2.26,0,2.26]){
   const wx=X+sign*x,y=floorY(wx,Y+z);
   if(y===null||y<-.12||y>.27)throw Error('Range gate original threshold no longer supported');
   support.push([wx,y,Y+z]);
  }
 }
 function baseTone(row,f,s){return ash.clone().lerp(light,.18+.43*R(row*613+f*138+s*317)).multiplyScalar(.85+.24*R(row*81+s*131+f));}
 // Raised weather sill and eased pitch carried on the source timber top.
 // Keep the ivory sign and its entire original beam visible from both sides.
 // Cut-stone shoulder collar on the existing beam's front faces. The
 // collar's lowest point is HIGHER than the original underside; no stone
 // enters the opening or covers the centered ivory lettering.
 for(const face of [-1,1])for(const side of [-1,1]){
  const z0=face*.889,z1=face*1.069;
  const lowEdge=x=>6.266+.692*(1-(x/6.095)**2)**.60;
  for(let i=0;i<12;i++){
   const left=2.17+i*(6.08-2.17)/12+.008,right=2.17+(i+1)*(6.08-2.17)/12-.008;
   const p=[[side*left,lowEdge(left)],[side*right,lowEdge(right)],
    [side*right,lowEdge(right)+.402+.055*R(i*17+face)],[side*left,lowEdge(left)+.415+.05*R(i*59+side)]];
   faceAdd(p,Math.min(z0,z1),Math.max(z0,z1),light.clone().multiplyScalar(.83+.22*R(i*71+side*17+face)), 'header');
   headerStones++;
  }
 }
 if(!tallyGallery){
 const low=7.01,span=7.36,n=21;
 for(let i=0;i<n;i++){
  const x=((i+.5)/n-.5)*span*2,k=91+i*171;
  box('limestone',x,low+.115,0,span*2/n-.014,.22,1.95,baseTone(i,1,1),false);
  box('oak',x,low+.272,0,span*2/n-.024,.16,2.08,wood,false);
  for(const sign of [-1,1])for(let j=0;j<5;j++){
   const a=j*.23,b=(j+1)*.23,y=z=>low+.401+.95*Math.max(0,1-z/1.15)**.77;
   const t=span/n-.009,u=x-t,v=x+t;
   const ps=[u,y(a)+.021,a*sign,v,y(a)+.013,a*sign,u,y(b)+.017,b*sign,v,y(b)+.007,b*sign];
   append('tile',surf(ps,sign>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]),slate.clone().multiplyScalar(.83+.29*R(k+j*53+sign)),false);
   tile++;
  }
  box('tile',x,8.402,0,span*2/n-.024,.115,.257,slate.clone().multiplyScalar(.87+.22*R(k+71)),false);
 }
 for(const s of [-1,1]){
  box('oak',0,low+.377,s*1.132,span*2+.015,.139,.134,wood.clone().multiplyScalar(.78),false);
  for(const z of [-.85,.85]){
   box('iron',s*7.14,low+.39,z,.182,.36,.215,C('#5e5b50'),false);
  }
 }
 }
 const gallery=tallyGallery?buildRangeTallyGallery({scene,header:caps}):null;
 const root=new T.Group();root.name='Range Gate reconstructed stone flanks and slate weather hood';
 const batches=d.attach(root);scene.add(root);
 return {protectedWidth:12,protectedBeamUnderside:true,originalBeamAndLabelsRetained:true,stone,tile,headerStones,
  ...(gallery?{gallery}:{}),originalHeader:caps,flanks,originalFloor:support,batches,visualOnly:true,collidersChanged:false};
}
