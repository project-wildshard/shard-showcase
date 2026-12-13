import {fitWheelwrightSouth} from './wheelwright-works.mjs';
import * as T from 'three';

const C=x=>new T.Color(x);
const R=n=>{const v=Math.sin(n*58.191+.37)*47818.323;return v-Math.floor(v);};
const vecs=path=>path.map(x=>new T.Vector2(...x));
const rectangle=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
export const workyardSplit=id=>id===13?3.49:id===14?4.31:0;
export function buildWorkyardBase({d,t,w,h,id,cuts,prism,surf=null,wheelwrightWorks=false}){
 const yTop=workyardSplit(id),weaver=id===13,oak=C(weaver?'#675442':'#544e3f');
 if(yTop<=0||yTop>=h||Math.abs(w-(weaver?14.26:12.20))>.012)throw Error('Workyard faces do not match the surveyed lots.');
 const stone=C(weaver?'#9c8e75':'#8e8d7c'),lime=C(weaver?'#aa987e':'#a6a28f');
 const lower=cuts.filter(poly=>poly.every(([,y])=>y<yTop));
 if(lower.length!==(weaver?3:1)||cuts.some(poly=>poly.some(([,y])=>y<yTop)&&poly.some(([,y])=>y>=yTop)))throw Error('Workyard cut intersects the bearing line.');
 const profile=new T.Shape(vecs(rectangle(-w/2,w/2,0,yTop)));
 for(const q of lower)profile.holes.push(new T.Path(vecs(q)));
 const actual=lower.map(q=>({x0:Math.min(...q.map(a=>a[0])),x1:Math.max(...q.map(a=>a[0])),
  b:Math.min(...q.map(a=>a[1])),top:Math.max(...q.map(a=>a[1]))}));
 const emit=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.020);
 d.add('plaster',new T.ExtrudeGeometry(profile,{depth:.30,bevelEnabled:false}).translate(0,0,-.313),
  stone.clone().lerp(lime,weaver?.24:.64),t,.018);
 const clear=(a,b,lo,hi,margin=.13)=>{
  let spans=[[a,b]];
  for(const q of actual)if(hi>q.b-.042&&lo<q.top+.054){
   const l=q.x0-margin,r=q.x1+margin;
   spans=spans.flatMap(([x,y])=>r<x||l>y?[[x,y]]:[[x,Math.min(y,l)],[Math.max(x,r),y]].filter(([x,y])=>y-x>.10));
  }
  return spans;
 };
 const stock=weaver?.78:2.97,heights=weaver?[.014,.258,.51,.78]:[.014,.224,.434,.68,.94,1.19,1.42,1.69,1.94,2.22,2.48,2.72,2.97];
 let ashlar=0,timber=0;
 for(let j=0;j<heights.length-1;j++){
  const y=heights[j],top=heights[j+1];
  for(let u=-w*.5+.012,i=0;u<w*.5-.067;i++){
   const key=id*374+j*53+i*991,r=Math.min(w*.5-.023,u+.39+.50*R(key)+(i===0&&j%2?.14:0));
   if(r-u>.109)for(const [a,b] of clear(u,r,y,top)){
    const k=.022+.019*R(key+31),outside=j===0?.105:.075,reveal=outside+.019*(R(key+131)-.5);
    const col=stone.clone().lerp(lime,j===0?.11:.19+R(key+73)*.29).multiplyScalar(.85+.24*R(key+1));
    emit('limestone',[[a+k,y+.017],[b-k,y+.011],[b,y+.048],[b-.011,top-.035],[b-k,top-.012],[a+k,top-.019],[a,top-.048],[a+.003,y+.056]],-.035,reveal,col);
    ashlar++;
   }
   u=r+.011;
  }
 }
 const ledge=stock+(weaver?.026:.115);
 for(const [a,b] of clear(-w/2+.013,w/2-.013,ledge-.15,ledge+.13)){
  const poly=[[a,ledge-.039],[b,ledge-.054],[b-.043,ledge+.079],[a+.045,ledge+.092]];
  emit(weaver?'oak':'limestone',poly,-.041,weaver?.137:.161,stone.clone().lerp(weaver?oak:lime,weaver?.76:.41));
 }
 if(weaver){
  // Broad vertical panelling, physically interrupted at the original door
  // and windows. No decorative boards continue through the reveals.
  const ys=[[.855,1.23],[1.231,2.72],[2.721,3.14]];
  const splits=[...new Set([...ys.flat(),...actual.flatMap(q=>[q.b-.043,q.top+.055]).filter(y=>y>.855&&y<3.14)])].sort((a,b)=>a-b);
  for(let i=0,x=-w/2+.034;x<w/2-.095;i++){
   const u=Math.min(w/2-.038,x+.158+.115*R(id+i*133));
   for(let j=0;j<splits.length-1;j++){
    const a=splits[j],b=splits[j+1];
    if(b-a<.035||!clear(x,u,a,b,.107).some(([l,r])=>l<=x+1e-5&&r>=u-1e-5))continue;
    const c=oak.clone().lerp(lime,.28+.16*R(i*337+id)).multiplyScalar(.85+.25*R(i*199+53));
    emit('oak',[[x,a+.009],[u-.011,a+.006],[u-.013,b-.005],[x+.005,b-.004]],-.045,.030+.016*R(i*31),c);timber++;
   }
   x=u+.007;
  }
 }
 // Low cantilevered cap drains the taller walls, seated entirely on the
 // authored lot. The original window/door inserts and roof stay put.
 if(!weaver&&wheelwrightWorks){
  return {id,lowerOpenings:actual,ashlar,timber,bearingHeight:4.19,visualProjection:.823,originalDoorAxesRetained:true,works:fitWheelwrightSouth({d,t,w,surf,prism})};
 }
 const gutter=weaver?3.26:3.98,deep=weaver?.311:.323;
 for(let j=0,x=-w/2;j<Math.ceil(w/.50);j++){
  const u=(j+1)*w/Math.ceil(w/.50)-w/2,v=x+.009,b=u-.009;
  const k=.021*(R(j*11+id)-.5);
  const V=[v,gutter+.13,-.036,b,gutter+.13,-.036,b,gutter+k,deep,v,gutter+k,deep];
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...V,...V],3)).setIndex([0,2,1,0,3,2,4,5,6,4,6,7]);g.computeVertexNormals();
  d.add(weaver?'tile':'limestone',g,(weaver?C('#6c5c4b'):lime.clone().lerp(stone,.13)).multiplyScalar(.91+.17*R(j*17)),t,.018);
  x=u;
 }
 const cap=weaver?oak:stone;
 d.box(weaver?'oak':'limestone',w,.127,.192,0,gutter-.064,deep-.097,cap,t);
 return {id,lowerOpenings:actual,ashlar,timber,bearingHeight:gutter,visualProjection:deep,originalDoorAxesRetained:true};
}
