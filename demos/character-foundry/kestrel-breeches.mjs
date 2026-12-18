import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';

export const GLENMARK='salt-marshal-pants-glenmark';
const {smoothstep:sm,lerp}=T.MathUtils;
const gauss=x=>Math.exp(-x*x);
const corners=[[1,0,0],[0,1,0],[0,0,1]];
const splits=[
 [corners[0],[.5,.5,0],[.5,0,.5]],[[.5,.5,0],corners[1],[0,.5,.5]],
 [[.5,0,.5],[0,.5,.5],corners[2]],[[.5,.5,0],[0,.5,.5],[.5,0,.5]]
];

export function glenmarkTwill(cairnline=false){
 const mat=finish(0x53554b,'wool');mat.userData.glenmark=true;mat.userData.glenmarkUnderCairnline=cairnline;
 return mat;
}
export function seatGlenmarkWaist([x,y,z],sourceY,L,underCoat){
 const crown=sm(sourceY,-.650,-.501),back=1-sm(z,-.064,.031);
 // Beneath the jacket, only the crown of the curved waist is recessed;
 // seat and fly remain continuous when the thighs swing.
 const move=underCoat?crown:0;
 return [x*(1-.161*move),y+L*crown*.005-L*move*(.017+.012*back),
  .012+(z-.012)*(1-move*(.125+.091*back))];
}
export function glenmarkLegFit([x,y,z],sourceY,L,lower){
 if(lower){
  const knee=gauss((sourceY+.923)/.084),ankle=sm(-sourceY,1.041,1.211);
  return [x*(1.02+.014*knee-.045*ankle),y,z*(1.025+.017*knee-.042*ankle)];
 }
 const hip=gauss((sourceY+.696)/.125),knee=gauss((sourceY+.914)/.073);
 const front=sm(z,-.005,.043),kneeTension=.0031*knee*front*Math.cos((sourceY+.924)*157+Math.abs(x)*36);
 return [x*(1.027+.088*hip-.008*knee),y,z*(1.030+.040*hip)+kneeTension*L];
}
export function glenmarkPattern(x,y,z){
 const side=Math.abs(x),lower=(-y-.868)/.170;
 const bias=((side-.165)*.34)+(z>0?.005:-.003)*Math.sin(lower*5);
 const kneeV=y+.947+bias;
 const kneeX=side-(.162+.031*sm(-y,.848,1.041));
 const seatV=y+.631-.217*(side-.074)-.006*Math.sin(side*33);
 const pocketV=y+.585+.46*(side-.105);
 const crown=(y+.482)-.026*z;
 // Subtle loft is not uniform across the worn knee and casement.
 const kneeArc=.0008+.00135*gauss(kneeV/.041)*gauss(kneeX/.033);
 return {side,z,y,kneeV,kneeX,seatV,pocketV,crown,kneeArc};
}
function clip(poly,f){
 const out=[];
 for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],ad=f(a),bd=f(b);
  if(ad>=0)out.push(a);
  if((ad>=0)!==(bd>=0)){const t=ad/(ad-bd);out.push(a.map((v,k)=>lerp(v,b[k],t)));}
 }
 return out;
}

export function bindGlenmarkPanels(host,rest){
 const source=host.geometry,indices=source.index.array,under=host.material.userData.glenmarkUnderCairnline;
 anchorWeave(host,rest);
 const patch=[
  ['narrow saddle rise binding',0x333534,'hide',.0018,[o=>.014-o.crown,o=>o.crown+.026]],
  ['crossgrain knee inset',0x474a43,'linen',.00135,[o=>o.kneeV+.058,o=>.052-o.kneeV,o=>o.kneeX+.046,o=>.052-o.kneeX,o=>o.z+.040]],
  ['rolled upper knee seam',0x565950,'linen',.00196,[o=>o.kneeV-.031,o=>.0335-o.kneeV,o=>o.kneeX+.043,o=>.049-o.kneeX,o=>o.z+.035]],
  ['rolled lower knee seam',0x575a50,'linen',.00197,[o=>o.kneeV+.0435,o=>-.041-o.kneeV,o=>o.kneeX+.042,o=>.049-o.kneeX,o=>o.z+.035]],
  ['rear seating panel',0x4c4a40,'linen',.00145,[o=>o.seatV+.021,o=>.070-o.seatV,o=>-o.z-.040,o=>o.side-.028,o=>.161-o.side]],
  ['seat seam under back pockets',0x6c6855,'linen',.0021,[o=>o.seatV+.004,o=>-.001-o.seatV,o=>-o.z-.052,o=>o.side-.023,o=>.153-o.side]],
  ['slant thigh pocket binding',0x333633,'hide',.0022,[o=>o.pocketV+.007,o=>.005-o.pocketV,o=>o.side-.077,o=>.162-o.side,o=>o.z-.019]]
 ].filter(([n])=>!under||n!=='narrow saddle rise binding');
 const panels=patch.map(([name,color,material,h,planes])=>{
  const params=[],bind=[];
  for(let i=0;i<indices.length;i+=3){
   const ids=[indices[i],indices[i+1],indices[i+2]],a=rest.subarray(ids[0]*3,ids[0]*3+3),
    b=rest.subarray(ids[1]*3,ids[1]*3+3),c=rest.subarray(ids[2]*3,ids[2]*3+3);
   const get=w=>[0,1,2].map(i=>w[0]*a[i]+w[1]*b[i]+w[2]*c[i]),cache=new Map();
   const spec=w=>{
    if(!cache.has(w)){const xyz=get(w);cache.set(w,{xyz,d:glenmarkPattern(...xyz)});}
    return cache.get(w);
   };
   if(planes.some(f=>[a,b,c].every(v=>f(glenmarkPattern(...v))<-.034)))continue;
   for(let polygon of splits){
    for(const f of planes){if(!polygon.length)break;polygon=clip(polygon,w=>f(spec(w).d));}
    for(let j=1;j<polygon.length-1;j++)for(const w of [polygon[0],polygon[j],polygon[j+1]]){
     const {xyz,d}=spec(w);params.push(...xyz);bind.push([ids,w,h+(name.includes('knee')?d.kneeArc:0)]);
    }
   }
  }
  const g=new T.BufferGeometry(),m=new T.Mesh(g,finish(color,material));
  for(const k of ['position','normal'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(params.length),3));
  anchorWeave(m,Float32Array.from(params));m.name='Glenmark / '+name;m.frustumCulled=false;m.receiveShadow=true;
  host.add(m);return {g,bind};
 });
 const p=new T.Vector3(),n=new T.Vector3(),tmp=new T.Vector3();
 return ()=>{
  for(const {g,bind} of panels){
   const coords=g.attributes.position,norm=g.attributes.normal;
   for(let i=0;i<bind.length;i++){
    const [ids,w,h]=bind[i];p.set(0,0,0);n.set(0,0,0);
    for(let j=0;j<3;j++){
     p.addScaledVector(tmp.fromBufferAttribute(source.attributes.position,ids[j]),w[j]);
     n.addScaledVector(tmp.fromBufferAttribute(source.attributes.normal,ids[j]),w[j]);
    }
    n.normalize();p.addScaledVector(n,h);
    coords.setXYZ(i,p.x,p.y,p.z);norm.setXYZ(i,n.x,n.y,n.z);
   }
   coords.needsUpdate=true;norm.needsUpdate=true;
  }
 };
}
