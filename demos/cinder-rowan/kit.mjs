import * as T from 'three';
import {batch,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const bark=mat('#684735',.94),grain=mat('#815847',.97),scar=mat('#ae8866',.92);
const petals=['#947d37','#aa833a','#b5a14f','#60724a','#736f3b','#9d6940'].map(c=>{const m=mat(c,.91);m.side=T.DoubleSide;return m});
const fruit=['#b54d28','#9e3320','#d16236'].map(c=>mat(c,.58));
const V=(...p)=>new T.Vector3(...p);
function taper(g,points,r0,r1,n){
 const path=new T.CatmullRomCurve3(points.map(p=>V(...p)));
 const steps=(points.length-1)*3, frames=path.computeFrenetFrames(steps,false),pos=[],idx=[];
 for(let j=0;j<=steps;j++){
  const u=j/steps,p=path.getPointAt(u),r=T.MathUtils.lerp(r0,r1,Math.pow(u,.73));
  for(let k=0;k<n;k++){
   const a=2*Math.PI*k/n,f=r*(.96+.12*seed(k*83+j*17)),v=p.clone().addScaledVector(frames.normals[j],f*Math.cos(a)).addScaledVector(frames.binormals[j],f*Math.sin(a));
   pos.push(...v);
   if(j){const b=(j-1)*n+k,e=(j-1)*n+(k+1)%n;idx.push(b,e,b+n,b+n,e,e+n);}
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setIndex(idx);geo.computeVertexNormals();mesh(g,geo,bark);
 return path;
}
function leaf(g,p,dir,len,w,m,roll){
 const d=dir.clone().normalize(),s=d.clone().cross(V(0,1,0)).normalize().applyAxisAngle(d,roll);
 const up=s.clone().cross(d).normalize(), pts=[];
 for(const [a,b,c] of [[0,0,0],[.20,-.30,.07],[.39,-.48,.05],[.62,-.40,-.07],[.81,-.22,-.15],[1,0,-.15],[.81,.23,-.12],[.61,.42,-.06],[.37,.49,.04],[.17,.29,.05],[.46,0,.25]]){
  pts.push(...p.clone().addScaledVector(d,a*len).addScaledVector(s,b*w).addScaledVector(up,c*w));
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(Array.from({length:10},(_,i)=>[i,(i+1)%10,10]).flat());geo.computeVertexNormals();mesh(g,geo,m);
}
const twigs=[
 [[.08,1.03,-.03],[-.23,1.43,-.27],[-.45,1.69,-.69],[-.15,2.12,-.91]],
 [[.20,1.61,-.08],[.56,1.98,.43],[1.13,2.45,.59],[1.52,2.70,.49]],
 [[.38,2.04,-.16],[.65,2.47,-.68],[1.19,2.73,-.94],[1.71,3.11,-.87]],
 [[.62,2.49,-.18],[.89,2.91,.25],[1.35,3.19,.30],[1.89,3.37,.22]],
 [[.89,2.95,-.20],[1.22,3.36,-.53],[1.63,3.63,-.45],[2.12,3.69,-.31]],
 [[.26,1.87,-.15],[.16,2.11,.28],[.19,2.52,.91],[.62,2.80,1.09]]
];
export function rowan(far=false){
 const g=new T.Group();g.name='WSC-PROP-117 Cinder Rowan '+(far?'far':'near');
 taper(g,[[0,-.12,0],[-.028,.58,.02],[.17,1.5,-.066],[.40,2.14,-.17],[.82,2.81,-.25],[1.22,3.25,-.28],[1.67,3.51,-.21]],.187,.012,far?6:11);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,len=.39+.17*seed(i*71);
  taper(g,[[Math.cos(a)*len,-.11,Math.sin(a)*len],[Math.cos(a)*.27,.05,Math.sin(a)*.27],[Math.cos(a)*.08,.24,Math.sin(a)*.08]],.021,.084,far?4:7);
 }
 for(let i=0;i<twigs.length;i++){
  const main=taper(g,twigs[i],.068-i*.004,.006,far?4:7);
  for(let j=0;j<(far?3:6);j++){
   const id=i*194+j*22,u=.53+j*(far?.20:.086),p=main.getPointAt(u);
   const a=(j%2===0?1:-1)*(1.08+.19*seed(id));
   const d=main.getTangentAt(u).applyAxisAngle(V(0,1,0),a); d.y=.26+.30*seed(id+142);d.normalize();
   const e=p.clone().addScaledVector(d,.52+.26*seed(id+83));
   if(!far)rod(g,grain,p.toArray(),e.toArray(),.013,.002,5);
   const axis=e.clone().sub(p).normalize(),ort=axis.clone().cross(V(0,1,0)).normalize();
   for(let k=1;k<=(far?3:6);k++)for(const side of [-1,1]){
    const frac=k/(far?4:7),q=p.clone().lerp(e,frac);
    const n=axis.clone().multiplyScalar(.51).addScaledVector(ort,side).addScaledVector(V(0,1,0),.28*(seed(id+k*11)-.6));
    leaf(g,q,n,(far?.34:.23)+(1-frac)*(far?.31:.20),(far?.23:.145)+seed(id+k)*.092,petals[(i+2*j+k)%6],(seed(id+9*k)-.5)*.94);
   }
   leaf(g,e,axis,far?.45:.31,far?.25:.14,petals[(i+j+2)%6],.21);
   if(j%2===0){
    const q=e.clone().lerp(p,.14);q.y-=.09;
    if(!far)rod(g,scar,e.toArray(),q.toArray(),.008,.004,5);
    for(let k=0;k<(far?3:10);k++){
     const t=k*2.39996,r=(far?.094:.086)*Math.sqrt(k/(far?2:9));
     mesh(g,new T.IcosahedronGeometry(far?.043:.025+seed(id+k*5)*.011,far?0:1),fruit[(k+j)%3],q.x+Math.cos(t)*r,q.y-.015*k,q.z+Math.sin(t)*r);
    }
   }
  }
 }
 return batch(g);
}
