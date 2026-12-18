import * as T from 'three';
import {finish} from './garment-finish.mjs';
export const DUSK_SELVEDGE='star-archivist-dusk-selvedge';
const {sin,cos,PI}=Math;
const mix=(a,b,t)=>a+(b-a)*t, bell=(x,c,r)=>Math.exp(-(((x-c)/r)**2)), clamp=(t)=>Math.max(0,Math.min(1,t));
export function selvedgeDraft(u,v,L,phase=0,walk=false){
 const band=(2*u-1),rear=clamp((v-.51)/.49);
 const width=.030+.014*sin(PI*v)**2+.012*rear;
 const x=-(.100-.009*rear+.006*sin(PI*v))+band*width*.5;
 const a=mix(.053,3.86,v)+.073*band*(v**2-(1-v)**2);
 const weight=rear*rear;
 const spread=.0048+.0094*weight+.0016*weight*cos(9.8*u-2.4*v)+(walk?.0018:.0005)*weight*sin(phase);
 return {a,x,spread,weight};
}
// Project a narrow path along the shoulder, not around the deltoid.
// Each sample traces the existing wrap/strap/native skin in the sagittal
// slice at the cloth's fixed lateral position. Limit radius inflation to
// local thickness/real raised garment seams.
function shoulderEnvelope(spine,L){
 const low=-.155,high=-.060,bins=Array.from({length:35},()=>[]),w=(high-low)/bins.length;
 for(const o of spine.children){
  if(!o.isMesh||!o.geometry.index)continue;
  const native=o.geometry.hasAttribute('nailBed'),body=/^(Stratos|Inkpetal) \/ /.test(o.name);
  if(!native&&!body)continue;
  const p=o.geometry.attributes.position,faces=o.geometry.index.array,verts=Array.from({length:p.count},(_,j)=>new T.Vector3().fromBufferAttribute(p,j).applyMatrix4(o.matrix));
  for(let i=0;i<faces.length;i+=3){
   const [a,d,c]=[verts[faces[i]],verts[faces[i+1]],verts[faces[i+2]]];const first=Math.min(a.x,d.x,c.x),last=Math.max(a.x,d.x,c.x);
   if(first>high||last<low||[a,d,c].some(p=>p.y<.137*L||p.y>.415*L||Math.abs(p.z)>.18))continue;
   const tri=new T.Triangle(a,d,c);
   for(let k=Math.max(0,Math.floor((first-low)/w));k<=Math.min(bins.length-1,Math.floor((last-low)/w));k++)bins[k].push(tri);
  }
 }
 const ray=new T.Ray(),hit=new T.Vector3(),center=.284*L;
 const trace=(x,t)=>{
  const s=sin(t),c=cos(t);
  ray.origin.set(x,center+s*.24,.015+c*.24);ray.direction.set(0,-s,-c);
  let found=0;
  for(const face of bins[Math.max(0,Math.min(bins.length-1,Math.floor((x-low)/w)))]){
   if(!ray.intersectTriangle(face.a,face.b,face.c,false,hit))continue;
   const r=(hit.y-center)*s+(hit.z-.015)*c;if(r>0)found=Math.max(found,r);
  }
  const fallback=1/Math.hypot(s/(.089*L),c/(.090*L));
  return found>.010?found:fallback;
 };
 const radii=Array.from({length:33},(_,i)=>Array.from({length:92},(_,j)=>{
  const x=mix(low,high,i/32),a=mix(-.54,4.15,j/91),r=trace(x,a);
  const neighbor=Math.max(trace(x-.0019,a),trace(x+.0019,a),trace(x,a-.027),trace(x,a+.027));
  return r+.60*Math.max(0,Math.min(neighbor-r,.011));
 }));
 return (x,a)=>{
  const t=clamp((a+.54)/4.69)*91,p=Math.min(90,Math.floor(t)),v=clamp((x-low)/(high-low))*32,q=Math.min(31,Math.floor(v));
  return mix(mix(radii[q][p],radii[q][p+1],t-p),mix(radii[q+1][p],radii[q+1][p+1],t-p),v-q);
 };
}
export function fitDuskSelvedge({spine,b,L,clothFrames},{surface,strip,ball}){
 spine.updateMatrixWorld(true);
 const envelope=shoulderEnvelope(spine,L);
 const cloth=finish(0x282e34,'wool'),tape=finish(0x554140,'waxed'),silk=finish(0xa4896a,'silk'),clasp=finish(0x98785a,'bronze'),dark=finish(0x3e3737,'hide');
 cloth.side=T.DoubleSide;cloth.roughness=.79;cloth.sheen=.11;clasp.roughness=.61;
 const mount=(u,v,d=0)=>{
  const {a,x,spread,weight}=selvedgeDraft(u,v,L);
  const r=envelope(x,a)+spread+d;
  return [x,.284*L+r*sin(a),.015+r*cos(a),weight];
 };
 function fabric(name,m,map,w,h){
  const obj=surface(spine,m,(u,v)=>map(u,v).slice(0,3),w,h);obj.name='Dusk Selvedge / '+name;
  const rest=Float32Array.from(obj.geometry.attributes.position.array),ease=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++)ease.push(map(i/w,j/h)[3]);
  clothFrames.push((phase,walk)=>{
   const p=obj.geometry.attributes.position;
   for(let k=0;k<p.count;k++){
    const x=rest[k*3],y=rest[k*3+1],z=rest[k*3+2],v=ease[k];
    const local=(walk?.0038:.0012)*v*sin(phase*1.04+x*14+z*7);
    p.setXYZ(k,x+local*.53,y+.66*local*sin(x*13),z-.84*local);
   }
   p.needsUpdate=true;obj.geometry.computeVertexNormals();
  });
  return obj;
 }
 fabric('one bias-cut shoulder-to-back panel',cloth,mount,66,38);
 for(const e of [0,1])fabric('rolled seam binding',tape,(u,v)=>mount(u,e?1-.048*v:.057*v,.00050+.0008*sin(PI*v)),66,6);
 for(const e of [0,1])fabric('diagonal side turn',tape,(u,v)=>mount(e?1-.027*u:.027*u,v,.00050+.0006*sin(PI*u)),8,40);
 fabric('back selvedge facing',dark,(u,v)=>mount(.15+.72*u,.90+.063*v,.0011+.00065*sin(PI*v)),48,8);
 fabric('muted saddle stitch',silk,(u,v)=>{
  const pulse=.0002+.00062*(.5+.5*cos(u*96*PI))**4;
  return mount(.17+.68*u,.941+(v-.5)*(.007+pulse*2),.00148+pulse);
 },150,2);
 const cover=(u,v,d=0)=>{
  const [x,y,z]=mount(.62+(u-.5)*.56,.083+(v-.5)*.145,.0016+d);
  return [x,y,z];
 };
 surface(spine,dark,(u,v)=>cover(u,v),18,19).name='Dusk Selvedge / sewn clasp tab';
 const loop=(t)=>{const a=2*PI*t;return cover(.5+.344*cos(a),.51+.425*sin(a),.0014);};
 strip(spine,clasp,Array.from({length:32},(_,i)=>loop(i/31)),.00113).name='Dusk Selvedge / oxidized side clasp';
 const [x,y,z]=cover(.50,.51,.0011);ball(spine,tape,x,y,z,.004,.006,.002).name='Dusk Selvedge / pinned fabric bite';
}
