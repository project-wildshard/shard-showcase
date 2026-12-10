import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const rng=i=>{const n=Math.sin(i*42.91+.37)*38143.3;return n-Math.floor(n);};
const col=(hex,i,a=.17)=>new T.Color(hex).multiplyScalar(1+(rng(i)-.5)*a);
export const laneLoggias={
  8:{kind:'carved pointed stone loggia',x:-.34,w:3.72,b:3.81,shoulder:6.42,bend:1.52},
  9:{kind:'canted timber watch gallery',x:.18,w:3.94,b:4.06,shoulder:6.61,bend:.84},
};
function cap(q,u,add=0){
  const half=q.w*.5+add,x=q.x+u*half;
  const rise=q.kind.startsWith('carved')
    ? (Math.sqrt(1-((Math.abs(u)+.45)/1.45)**2)/Math.sqrt(1-(.45/1.45)**2))
    : Math.min(1,(1-Math.abs(u))/.48);
  return [x,q.shoulder+(q.bend+add)*rise];
}
export function laneLoggiaCut(q){
  return [[q.x-q.w*.5,q.b],[q.x+q.w*.5,q.b],
    ...Array.from({length:25},(_,i)=>cap(q,1-i/12))];
}
export function cutLaneLoggia(d,t,q,id){
  const north=id===8, stone=north?'#999782':'#9c907b',oak='#5b4530',
    rim=north?stone:oak, skin=north?'limestone':'oak';
  const brick=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.021);
  const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
  const quad=(m,a,b,c,e,h)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
    [0,1,2,0,2,3,4,6,5,4,7,6]),h,t,.015);
  const pick=(u,add=0)=>cap(q,u,add);
  const loop=laneLoggiaCut(q);
  brick('oak',loop,-.794,-.735,col('#4b5147',id,.14));
  // Slant the structural cheeks inward. The deeper inner frame is spatially
  // separate from the aperture, not a dark panel applied on top of stone.
  const cut=p=>[q.x+(p[0]-q.x)*.85,q.b+.10+(p[1]-q.b)*.92,-.70];
  for(let i=0;i<loop.length;i++){
    const p=loop[i],r=loop[(i+1)%loop.length];
    quad(i===0?'limestone':skin,[...p,.02],[...r,.02],cut(r),cut(p),
      col(i===0?'#857e65':north?'#797e67':'#72604a',id+i*3,.26));
  }
  const slices=north?20:12;
  for(let i=0;i<slices;i++){
    const a=-1+2*(i+.017)/slices,b=-1+2*(i+.983)/slices,
      depth=north?.205+.083*(1-Math.abs((a+b)/2)):.165;
    brick(skin,[pick(a),pick(b),pick(b,depth),pick(a,depth)],-.156,north?.159:.264,
      col(rim,id+i*71,.31));
  }
  for(const dir of [-1,1])for(let i=0,n=north?7:1;i<n;i++){
    const x=q.x+dir*(q.w/2+.11),h=(q.shoulder-q.b)/n,y=q.b+i*h;
    brick(skin,[[x-.102,y+.012],[x+.115,y+.012],[x+.085,y+h-.012],[x-.107,y+h-.012]],-.123,north?.17:.27,col(rim,i*47+id+dir,.27));
  }
  const n=north?3:4;
  for(let i=0;i<n;i++){
    const w=q.w*.82/n,x=q.x+(i-(n-1)*.5)*w,top=pick((x-q.x)/(q.w*.5))[1]-.36;
    const b=q.b+.64;
    brick('glass',[[x-w*.43,b],[x+w*.43,b],[x+w*.43,top-.19],[x,top],[x-w*.43,top-.19]],-.719,-.665,col(north?'#62706a':'#526d66',i*37+id,.32));
    const split=north?3:4;
    for(let k=1;k<split;k++)box('iron',x+w*(k/split-.5),b+(.5*(top-b)-.04),-.598,.045,top-b-.08,.066,col('#4f5348',k+id));
    box('oak',x,b+.47,-.579,w*.85,.068,.119,col(oak,i+id));
    if(i!==0){
      const xx=x-w*.5,y=pick((xx-q.x)/(q.w*.5))[1]-.22;
      box(skin,xx,(q.b+y)*.5,-.24,north?.152:.115,y-q.b,.49,col(rim,i*13+id));
    }
  }
  // A sloped drip sill and integrated knee braces break the old flat band.
  const r=q.w*.5+.19;
  const ledge=north?.334:.478;
  quad('limestone',[q.x-r,q.b+.005,-.055],[q.x+r,q.b+.005,-.055],
    [q.x+r,q.b-.049,ledge],[q.x-r,q.b-.049,ledge],col(stone,id));
  box('limestone',q.x,q.b-.124,ledge*.43,r*2,.167,ledge*1.14,col(stone,6+id));
  for(const s of [-1,1]){
    const x=q.x+s*q.w*.34;
    quad(skin,[x-.132,q.b-.17,ledge*.94],[x+.132,q.b-.17,ledge*.94],
      [x+.053,q.b-.62,.045],[x-.082,q.b-.64,.045],col(rim,id+s));
  }
  return {kind:q.kind,windows:n,openingWidth:q.w,openingHeight:q.shoulder+q.bend-q.b,
    setback:.665,projection:ledge,existingLowerDoorAndRoofRetained:true};
}
