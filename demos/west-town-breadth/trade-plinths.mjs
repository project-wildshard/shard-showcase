import * as T from 'three';
import {prism} from './rebuilt-block.mjs';
const R=k=>{const n=43183.63*Math.sin(k*73.218+1.7);return n-Math.floor(n);};

// The masonry is load-bearing in appearance: all stones are placed in
// staggered beds with a continuous mortar backing and shaped coping.
export function buildTradePlinth(d,t,w,openings,color,seed,h){
 const spans=[];let begin=-w*.5;
 for(const [u,v] of [...openings].sort((a,b)=>a[0]-b[0])){
  const a=Math.max(-w*.5,u),b=Math.min(w*.5,v);
  if(a>begin+.09)spans.push([begin,a]);
  begin=Math.max(begin,b);
 }
 if(begin<w*.5-.09)spans.push([begin,w*.5]);
 const clip=(x,b,z)=>[[x+.023,b+.014],[z-.020,b+.007],[z,b+.056],[z-.012,b+.207],[z-.037,b+.236],[x+.033,b+.23],[x,b+.181],[x,b+.052]];
 const rows=4,rise=(h-.105)/rows;
 const mortar=color.clone().multiplyScalar(.72),cap=color.clone().lerp(new T.Color('#b6ab93'),.37);
 let stones=0,coping=0;
 for(const [s,[u,v]] of spans.entries()){
  const L=v-u;
  d.box('limestone',L,.92*h,.088,(u+v)*.5,.46*h,-.022,mortar,t);
  for(let row=0;row<rows;row++){
   const b=.009+row*rise;
   for(let a=u+.009,j=0;a<v-.091;j++){
    const k=seed+s*197+row*913+j*37;
    const z=Math.min(v-.009,a+(j===0&&row%2?.29:.48)+.36*R(k));
    if(z-a<.075)break;
    const poly=clip(a,b,z).map(([x,y])=>[x,b+(y-b)*Math.min(1,rise/.246)]);
    d.add('limestone',prism(poly,-.025,.062+.026*R(k+11)),color.clone().multiplyScalar(.84+.25*R(k+2)),t,.023);stones++;
    a=z+.009;
   }
  }
  for(let a=u,j=0;a<v-.046;j++){
   const z=Math.min(v,a+.69+.42*R(j+seed+s*3)),b=h-.115;
   if(z-a<.047)break;
   d.add('limestone',prism([[a+.010,b],[z-.010,b],[z-.015,h-.038],[z-.048,h],[a+.049,h],[a+.014,h-.033]],-.048,.114),cap.clone().multiplyScalar(.87+.18*R(j+seed+s*11)),t,.020);coping++;
   a=z+.006;
  }
 }
 return {stones,coping,spans,partMinimum:0,maxProjection:.114,existingOpeningsKept:true};
}
