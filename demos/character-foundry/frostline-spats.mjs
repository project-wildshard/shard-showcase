import {Group,MathUtils} from 'three';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {finish} from './garment-finish.mjs';
import {anchorWeave} from './garment-finish.mjs';
export const FROSTLINE_SPATS='moon-cantor-boots-frostline';
const TAU=2*Math.PI,ss=MathUtils.smoothstep;
const line=(f,n=64)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function frostlineLast(u,v,s,d=0){
 const a=(u-.5)*TAU,c=Math.cos(a),x=Math.sin(a),toe=Math.max(c,0),heel=Math.max(-c,0),rise=ss(v,0,1);
 const width=.039-.009*rise-.004*heel*(1-rise)+d;
 return [width*x*(1-.10*toe*toe)+s*.003*toe*(1-rise),-.061+.084*v-.019*toe*Math.sin(Math.PI*v)+.002*heel*v,
  .043-.040*rise+(.101-.054*rise+d)*c];
}
// Bottom outline: heel block, recessed middle and pre-curved toe pad
// use separate stitched shells rather than three shading regions.
export function soleWidth(z){
 return .030+.008*ss(z,-.044,.072)-.006*ss(z,.092,.146)-.0055*Math.exp(-((z-.017)**2)/.00033);
}
export function frostlineRoll(shoe,foot){
 const parts=shoe.children.filter(o=>o.isMesh).map(o=>{
  const g=o.geometry,p=g.attributes.position,rest=Float32Array.from(p.array);
  anchorWeave(o,rest);
  return {g,p,rest};
 });
 let lastKey;
 return ()=>{
  const pitch=Math.min(.60,Math.abs(foot.rotation.x));
  const key=Math.round(pitch*1200);if(lastKey===key)return;lastKey=key;
  for(const {g,p,rest} of parts){
   for(let i=0;i<p.count;i++){
    const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2];
    const w=ss(z,.036,.091),a=pitch*.54*w,dy=y+.068,dz=z-.048;
    p.setXYZ(i,x,-.068+dy*Math.cos(a)+dz*Math.sin(a),.048+dz*Math.cos(a)-dy*Math.sin(a));
   }
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
 };
}
export function frostlineSpats({legs,L,clothFrames},{surface,strip,ball}){
 const linen=finish(0xc7beab,'linen'),rubber=finish(0x272432,'hide'),vamp=finish(0x3a303d,'hide'),binding=finish(0x694653,'waxed'),metal=finish(0xa58b69,'bronze');
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,shoe=new Group();shoe.name='Frostline / flexing split-sole last';l.foot.add(shoe);
  const last=(u,v,d=0)=>frostlineLast(u,v,s,d);
  surface(shoe,vamp,last,64,39).name='Frostline / low tapered leather last';
  surface(shoe,vamp,(u,v)=>{const [x,y,z]=last(u,.002,.0004);return [x,y-.0045*v,z];},64,6);
  const pad=(z0,z1,u,v,depth)=>{
   const q=(u-.5)*TAU,c=Math.cos(q),a=Math.sin(q),z=(z0+z1)/2+(z1-z0)*.5*c;
   const taper=.94+.06*Math.cos(Math.PI*v);
   return [a*soleWidth(z)*taper+s*.003*ss(z,.057,.13),-.0648-depth*v+Math.max(0,z-.12)*.17,z];
  };
  for(const [start,end,name,depth] of [[-.054,.007,'heel island',.0067],[.032,.145,'forefoot pad',.0064]]){
   surface(shoe,rubber,(u,v)=>pad(start,end,u,v,depth),64,8).name='Frostline / '+name;
   surface(shoe,rubber,(u,v)=>{const [x,y,z]=pad(start,end,1-u,1,depth);return [x*v,y,(start+end)*.5+(z-(start+end)*.5)*v];},64,6);
  }
  const collar=(u,v,d=0)=>{
   const t=(u-.5)*TAU,c=Math.cos(t),a=Math.sin(t);
   const y=(-.404+.104*v+(.011*c-.012*s*a)*v**4)*L;
   const [rx,rz,z,x]=ringAt(l.shin,y),ease=.0066+.0019*v+.0012*Math.cos(6*t+19*v)*Math.sin(Math.PI*v)**2+d;
   return [x+(rx+ease)*a,y,z+(rz+ease)*c];
  };
  clothFrames.push(frostlineRoll(shoe,l.foot));
  clothFrames.push(fitAnkleGusset(l,linen,u=>last(u,.986),u=>collar(u,.003)));
  surface(l.lower,linen,collar,58,35).name='Frostline / fitted gaiter with bias topline';
  const welt=(u,v)=>collar(u,.932+.060*v,.0011);
  surface(l.lower,binding,welt,56,6);
  strip(l.lower,linen,line(u=>welt(u,.49)),.00052);
  const closure=(u,v)=>collar(.5+s*(.158-.052*v)+(u-.5)*.039,.10+.81*v,.0019);
  surface(l.lower,binding,closure,18,27).name='Frostline / gaiter seam placket';
  for(const v of [.22,.52,.83]){
   const [x,y,z]=closure(.5,v);ball(l.lower,metal,x,y,z,.0019,.0027,.0018);
  }
 }
}
