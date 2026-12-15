import * as T from 'three';
import {fernLocal,fernSeat,fernValleyCentre,fernWaterHalfWidth,fernWaterElevation} from './fernreach-fall-line.mjs';
import {groundAtWalk,hash} from './world.mjs';
const seed=710304,origin=fernSeat(0,0),TAU=Math.PI*2,pal=['#465b37','#566f42','#6a7e3f','#375e47','#7d813e'].map(x=>new T.Color(x));let field;
export function fernSedgeSites(){
 if(field)return field;
 const out=[];
 for(let vi=-323;vi<=305;vi++)for(const side of [-1,1])for(let r=0;r<3;r++){
  const v=vi*6.16+(hash(vi,side*6+r,seed)-.5)*5.1;
  if(Math.abs(v+420)<15)continue;
  const width=fernWaterHalfWidth(v),h=hash(vi,r+side,seed+1),b=hash(vi*2+r,side,seed+2);
  if(h<.19+.16*Math.sin(v/48+side))continue;
  const d=width+2.02+r*2.48+b*1.75,u=fernValleyCentre(v)+side*d;
  if(d>19.25)continue;
  const xz=fernSeat(u,v),base=groundAtWalk(xz.x,xz.z),water=fernWaterElevation(v);
  if(base<water+.10||base>water+3.3)continue;
  out.push({...xz,y:base,v,u,count:6+Math.floor(10*h),turn:b*TAU,h});
 }
 return field=out;
}
export function buildFernreachSedgeFringe(){
 const groups=new Map(),root=new T.Group();root.name='Fernreach · continuously seated wet-bank sedge fringe';root.position.set(origin.x,0,origin.z);
 const clock={value:0};
 const mat=new T.MeshStandardMaterial({roughness:.88,side:T.DoubleSide,vertexColors:true});
 mat.onBeforeCompile=s=>{
  s.uniforms.sedgeClock=clock;s.vertexShader='uniform float sedgeClock; attribute float sail;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    float sway=sin(sedgeClock*1.62+position.x*.19+position.z*.15)*.085;
    transformed.x+=sail*sway;transformed.z+=sail*.54*sway;`);
 };
 mat.customProgramCacheKey=()=> 'fernreach-sedge-seated-bending-v1';
 for(const q of fernSedgeSites()){
  const band=Math.floor(q.v/253);
  if(!groups.has(band))groups.set(band,{g:[],c:[],f:[],i:[],band});
  const m=groups.get(band);
  const n=[Math.round(q.u*91),Math.round(q.v*83)];
  for(let j=0;j<q.count;j++){
   const a=q.turn+j*2.39,l=.22+.67*hash(n[0]+j,n[1],seed+7),cx=Math.cos(a),cz=Math.sin(a);
   const r=.10+.23*hash(n[0],n[1]+j,seed+8),h=.33+.82*l,x=q.x+cx*r,z=q.z+cz*r,y=groundAtWalk(x,z);
   const k=m.g.length/3,fold=.018+.023*l,green=pal[j%pal.length].clone().multiplyScalar(.80+.2*l);
   for(let i=0;i<=4;i++){
    const t=i/4,x0=x+cx*t*t*(.25+.31*l),z0=z+cz*t*t*(.25+.31*l),yy=y+h*t-.21*t*t*t;
    const w=fold*(1.-.96*t*t),tip=green.clone().lerp(pal[2],.24*t).multiplyScalar(.70+.45*t);
    m.g.push(x0-origin.x+cz*w,yy,z0-origin.z-cx*w,x0-origin.x-cz*w,yy,z0-origin.z+cx*w);
    m.c.push(...tip.toArray(),...tip.clone().multiplyScalar(.83).toArray());m.f.push(t*t,t*t);
    if(i){const e=k+i*2;m.i.push(e-2,e-1,e,e,e-1,e+1);}
   }
  }
 }
 let active=0;const parts=[...groups.values()].map(p=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p.g,3)).setAttribute('color',new T.Float32BufferAttribute(p.c,3)).setAttribute('sail',new T.Float32BufferAttribute(p.f,1)).setIndex(p.i);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,mat);m.receiveShadow=true;root.add(m);return {m,v:p.band*253+126.5};
 });
 return {root,receipt:{patches:fernSedgeSites().length,segments:parts.length},
  update(x,z,t,air){
   const q=fernLocal(x,z);clock.value=t;active=0;
   for(const p of parts){p.m.visible=!air&&Math.abs(q.v-p.v)<470&&Math.abs(q.u-fernValleyCentre(q.v))<395;active+=+p.m.visible;}
  },
  get visibleSegments(){return active;},
  dispose(){parts.forEach(x=>x.m.geometry.dispose());mat.dispose();}
 };
}
