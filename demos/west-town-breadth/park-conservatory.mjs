import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(...args)=>new T.Vector3(...args);
const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp;
const rn=i=>{const x=Math.sin(i*91.52+1.9)*41583.719;return x-Math.floor(x);};
const f=x=>+x.toFixed(3);

// A low-glare working glasshouse for the outskirts of Park Gate, opposite
// the open route, retaining both native meadow and the existing orchards.
export function buildParkConservatory({scene,floorY,pathRay,isOccupied}){
 const w=4.76,depth=13.82;
 const lots=[[-114.10,94.25],[-121.60,93.04],[-123.70,102.19],[-119.12,107.5],[-125.75,111.4],[-128.60,94.2],[-128.89,107.5],[-120.2,119.0]];
 let selected=null;
 for(const [c,z0] of lots){
  const samples=[];let blocked=false;
  for(let i=0;i<=6&&!blocked;i++)for(let j=0;j<=8&&!blocked;j++){
   const x=c+L(-w-.55,w+.55,i/6),z=z0+L(-.35,depth+.35,j/8);
   const y=floorY(x,z);
   if(!Number.isFinite(y)||y<-.17||y>.38||pathRay?.(x,z)||isOccupied?.(x,z,y)){blocked=true;continue;}
   samples.push(f(y));
  }
  if(!blocked){selected={c,z0,samples};break;}
 }
 if(!selected)throw Error('No clear, supported Park conservatory site in the surveyed meadow');
 const {c,z0,samples}=selected,z1=z0+depth;
 function soil(x,z){
  const g=floorY(x,z);
  if(!Number.isFinite(g)||g<-.17||g>.38)throw Error('Unsupported Park glasshouse '+[x,z]);
  return g;
 }
 const mid=soil(c,(z0+z1)/2),sill=Math.max(...samples)+.33;
 const spring=sill+2.18,lift=3.48;
 const d=drafter(),root=new T.Group();root.name='Park orchard · vaulted propagation house';
 const stem=C('#52645d'),copper=C('#63817a'),limestone=C('#b3aa88'),wood=C('#745140'),dark=C('#4e664d');
 const stoneClip=(x,z)=>Math.max(soil(x,z)-.08,mid-.22),zPitch=6;
 for(let k=0;k<=zPitch;k++){
  const z=L(z0,z1,k/zPitch),p=[];
  for(const sign of [-1,1]){
   const x=c+sign*w,g=soil(x,z);
   d.box('limestone',.58,sill+.11-g,.60,x,(sill+.11+g)/2,z,limestone.clone().multiplyScalar(.88+.18*rn(k+sign*11)));
   d.bar('iron',[x,sill-.036,z],[x,spring,z],.108,.124,stem);
   d.bar('iron',[x,spring-.53,z],[x-sign*.91,spring+.91,z],.068,.070,copper);
  }
  for(let j=0;j<=42;j++){
   const t=j/42;
   p.push([c+L(-w,w,t),spring+lift*Math.sin(Math.PI*t)**.78,z]);
   if(j){d.bar('iron',p[j-1],p[j],k%2?.086:.12,k%2?.095:.13,stem);}
  }
 }
 const way=[.08,.19,.36,.5,.64,.81,.92];
 for(const t of way){
  const x=c+L(-w,w,t),y=spring+lift*Math.sin(Math.PI*t)**.78;
  d.bar('iron',[x,y,z0-.10],[x,y,z1+.10],.046,.079,copper);
 }
 // Clear roof glass with slight value variation; visibly curved ribs
 // and transparent walls reveal the shop benches instead of a solid box.
 const mat=new T.MeshPhysicalMaterial({color:'#9abab1',roughness:.19,metalness:.11,clearcoat:.84,clearcoatRoughness:.19,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide});
 function glass(P,indices){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setIndex(indices);g.computeVertexNormals();
  const m=new T.Mesh(g,mat);m.renderOrder=4;root.add(m);
 }
 const p=[],id=[];
 for(let k=0;k<=12;k++)for(let j=0;j<=48;j++){
  const u=j/48;
  p.push(c+L(-w,w,u),spring+.026+lift*Math.sin(Math.PI*u)**.78,L(z0,z1,k/12));
  if(j&&k){const a=k*49+j,b=a-49;id.push(a-1,b-1,a,a,b-1,b);}
 }
 glass(p,id);
 for(const side of [-1,1]){
  const x=c+side*w;
  for(let k=0;k<zPitch;k++){
   const z=L(z0,z1,k/zPitch),q=L(z0,z1,(k+1)/zPitch);
   glass([x,sill+.26,z,x,spring-.06,z,x,spring-.06,q,x,sill+.26,q],[0,1,2,0,2,3]);
   d.bar('iron',[x,sill+1.03,z],[x,sill+1.03,q],.055,.075,stem);
   const gg=Math.min(stoneClip(x,z),stoneClip(x,q));
   d.box('limestone',.37,sill-gg,z1/zPitch-z0/zPitch+.012,x,(sill+gg)/2,(z+q)/2,limestone);
  }
 }
 // Both ends have a head rail and real tall entry gaps.
 for(const z of [z0,z1]){
  for(const direction of [-1,1]){
   for(let j=0;j<4;j++){
    const a=j/4,b=(j+1)/4;
    const x=c+direction*L(1.30,w,a),xx=c+direction*L(1.30,w,b);
    glass([x,sill+.25,z,x,spring-.04,z,xx,spring-.04,z,xx,sill+.25,z],[0,1,2,0,2,3]);
    d.bar('iron',[x,sill,z],[x,spring,z],.07,.078,stem);
   }
  }
  d.bar('oak',[c-1.33,sill+2.16,z],[c+1.33,sill+2.16,z],.146,.179,wood);
 }
 const planters=[];
 const trays=[];
 for(const side of [-1,1])for(let k=0;k<5;k++){
  const x=c+side*2.68,z=L(z0+1.65,z1-1.65,k/4);
  const ground=soil(x,z),y=Math.max(sill,ground+.30)+.58;
  d.box('oak',1.30,.19,1.64,x,y,z,wood.clone().multiplyScalar(.83+.24*rn(k+side*11)));
  for(const sx of [-1,1])for(const sz of [-1,1]){
   const tx=x+.52*sx,tz=z+.65*sz,g=soil(tx,tz);
   d.bar('oak',[tx,g-.034,tz],[tx,y-.038,tz],.10,.12,wood);
  }
  trays.push([x,y,z]);
  for(let j=0;j<9;j++){
   const dx=(j%3-1)*.35,dz=(Math.floor(j/3)-1)*.40;
   const px=x+dx,pz=z+dz,seed=j*13+k+side*51;
   d.add('limestone',new T.CylinderGeometry(.135,.093,.162,9).translate(px,y+.142,pz),C('#966754'),null,.07,seed);
   const h=.104+.21*rn(seed);
   for(let l=0;l<5;l++){
    const a=l*Math.PI*2/5+rn(seed+l*7);
    const g=new T.SphereGeometry(1,7,5).scale(.077,.031,.151).rotateX(-.24).rotateY(a).translate(px+.070*Math.sin(a),y+.234+h*.6,pz+.070*Math.cos(a));
    d.add('plaster',g,dark.clone().lerp(C('#91a06d'),rn(seed+l)*.56),null,.048,seed+l);
   }
   planters.push([px,pz]);
  }
 }
 const ledger=d.attach(root);scene.add(root);
 return {site:[c,z0,z1],supports:samples.length,openingWidth:2.60,roofRise:f(spring+lift),benches:trays.length,seedPots:planters.length,minRoadSetback:f(Math.abs(c+95)-w),staticGlassPatches:root.children.filter(o=>o.material===mat).length,triangles:Object.values(ledger).reduce((a,b)=>a+b,0),sceneryOnly:true};
}
