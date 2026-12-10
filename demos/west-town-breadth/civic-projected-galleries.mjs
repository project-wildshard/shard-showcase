import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
import {cutLaneLoggia,laneLoggiaCut} from './civic-lane-loggias.mjs';

const C=(x,i=0)=>new T.Color(x).multiplyScalar(.95+.105*Math.sin(i*16.611+.39));
export const galleryDepth={8:.43,9:.64};

// Move each real gallery forward. Return its full perimeter into the existing
// cut shell; no second panel behind the windows. Two different town trades
// use the same masonry shell: a stone watch oriel and a timber tally gallery.
export function projectLaneGallery(d,frame,q,id){
 const depth=galleryDepth[id],stone=id===8,skin=stone?'limestone':'oak';
 if(!depth||Math.abs(q.w-(stone?3.72:3.94))>1e-6)throw Error('Unexpected civic gallery aperture');
 const ring=laneLoggiaCut(q);
 const plate=frame.clone().multiply(new T.Matrix4().makeTranslation(0,0,depth));
 // Old window, sill and reveal geometry form the actual front of the new room.
 const front=cutLaneLoggia(d,plate,q,id);
 const tone=stone?'#a49d86':'#67523c', returned=stone?'#858370':'#5b4c37', roof=stone?'#666f62':'#525c4f';
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,frame);
 const solid=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,frame,.018);
 const quad=(m,a,b,c,e,col)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6]),col,frame,.017);
 const at=(p,z)=>[...p,z];
 const start=-.052;
 let perimeter=0,ribs=0;
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length];
  quad(i<=1||i===ring.length-1?skin:'tile',at(a,start),at(b,start),at(b,depth+.025),at(a,depth+.025),
   C(i<=1||i===ring.length-1?returned:roof,id+i));perimeter++;
 }
 // Full cheeks hide the old plain shell from oblique street views.
 const left=q.x-q.w/2,right=q.x+q.w/2;
 for(const hand of [-1,1]){
  const x=hand<0?left:right,a=x+hand*(stone?.247:.225),n=stone?9:11;
  for(let j=0;j<n;j++){
   const y=q.b+(q.shoulder-q.b)*j/n,Y=q.b+(q.shoulder-q.b)*(j+1)/n;
   const z=stone?depth+.061:depth+.088;
   quad(skin,[a,y+.012,start],[a,Y-.009,start],[x+hand*.107,Y-.009,z],[x+hand*.107,y+.012,z],C(tone,id*3+j+hand));
   ribs++;
  }
 }
 // Canted structural bed returning to the wall. It remains above the
 // original receiving door and keeps the clear footway below.
 const low=q.b-(stone?.505:.530),outer=depth+(stone?.167:.235),half=q.w/2+.18;
 const L=q.x-half,R=q.x+half;
 quad(skin,[L,low,-.042],[R,low,-.042],[R,q.b-.168,outer],[L,q.b-.168,outer],C(returned,34+id));
 quad(skin,[L,low,-.042],[L,q.b-.168,outer],[L,q.b+.012,outer],[L,q.b+.05,-.042],C(tone,47+id));
 quad(skin,[R,low,-.042],[R,q.b-.168,outer],[R,q.b+.012,outer],[R,q.b+.05,-.042],C(tone,63+id));
 const n=stone?9:12;
 for(let i=0;i<n;i++){
  const w=2*half/n,x=L+(i+.5)*w;
  box(skin,x,q.b-.20,outer-.046,w-.011,.179,.114,C(tone,i*99+id));
  if(i%3===1){
   d.bar(skin,[x,low+.065,.003],[x,q.b-.168,outer-.06],stone?.157:.112,.151,C(tone,74+i),frame);
   ribs++;
  }
 }
 // Lead-dressed roof edge follows the actual opening profile in segments,
 // so a view from the road reads the projection rather than a pasted arch.
 for(let i=2;i<ring.length-1;i++){
  const a=ring[i],b=ring[i+1], z=depth+(stone?.212:.284);
  const curl=p=>[q.x+(p[0]-q.x)*1.078,p[1]+(stone?.248:.19),z];
  const inboard=p=>[q.x+(p[0]-q.x)*1.074,p[1]+(stone?.466:.367),-.046];
  quad('tile',inboard(a),inboard(b),curl(b),curl(a),C(roof,id*610+i));
  d.bar('oak',curl(a),curl(b),stone?.062:.071,.099,C(returned,i+id),frame);
  ribs++;
 }
 if(stone){
  for(let i=0;i<6;i++){
   const z=depth+.19-.066*i,b=q.b-.249-i*.034,a=half-.077*i;
   solid('limestone',[[q.x-a,b],[q.x+a,b],[q.x+a,b+.091],[q.x-a,b+.091]],z-.091,z+.05,C(tone,71*i+id));
  }
 }
 return {...front,profile:stone?'stone watch oriel':'weathered timber tally gallery',shift:depth,
  perimeter,ribs,lowestNewY:low,originalFootprintAndRoofRetained:true};
}
