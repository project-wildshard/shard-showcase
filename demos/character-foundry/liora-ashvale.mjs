import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
export const ASHVALE='thornrunner-pants-ashvale';
const {sin,cos,PI}=Math,TAU=PI*2,ss=T.MathUtils.smoothstep;
const mix=T.MathUtils.lerp,origin=.016;
export function ashvalePanel(b,L,side,u,v,state={},out=0){
 const front=side===1?.12:-.08,back=side===1?2.96:3.26;
 const start=front+(.12+.18*u)*ss(v,.15,1),end=back-(side===1?.10:.16)*ss(v,.20,1);
 const a=side*mix(start,end,u);
 const tail=.240+.025*sin(PI*u)+.045*(side===-1?u:1-u)-.042*ss(u,.82,1);
 const y=(.054-tail*v+.009*sin(a)*v**4)*L;
 const hip=ss(v,0,.50),spring=ss(v,.29,.94);
 const fold=.0058*sin(4.6*PI*u+.73*v)*ss(v,.15,.65)+.0029*sin(8.8*PI*u+1.07*v)*spring;
 const flex=state.walk?.0035*sin(state.phase*.94-.70*v+side*.45)*spring:0;
 const rX=mix(b.waist*.989+.003,b.hip+.009,hip)+.016*spring+fold+flex;
 const rZ=mix(.091*b.depth,.125*b.depth,hip)+.018*spring+fold*.68+flex;
 const r=Math.hypot(sin(a)*rX,cos(a)*rZ);
 const q=Math.max(r,(state.envelope?.(a,y)??0)+.0058)*ss(v,.09,.35)+r*(1-ss(v,.09,.35));
 return [sin(a)*(q+out),y,origin+cos(a)*(q+out)];
}
// Intersect actual skinned leg tubes with horizontal planes in the skirt
// frame, then find the farthest segment intersection per angular sector.
export function ridingContact(tubes,spine,L,H=24,N=74){
 const start=-.279*L, step=.345*L/H, rows=Array.from({length:H+1},()=>[]);
 const vertex=new T.Vector3(),mat=new T.Matrix4(),inv=new T.Matrix4(),table=new Float32Array((H+1)*N);
 const angles=Array.from({length:N},(_,i)=>[sin(TAU*i/N),cos(TAU*i/N)]);
 function update(){
  for(const row of rows)row.length=0;
  spine.updateWorldMatrix(true,false);inv.copy(spine.matrixWorld).invert();
  for(const tube of tubes){
   tube.updateWorldMatrix(true,false);mat.multiplyMatrices(inv,tube.matrixWorld);
   const p=tube.geometry.attributes.position,ix=tube.geometry.index?.array;if(!ix)continue;
   const world=new Float32Array(p.array.length);
   for(let i=0;i<p.count;i++)vertex.fromBufferAttribute(p,i).applyMatrix4(mat).toArray(world,3*i);
   for(let j=0;j<ix.length;j+=3){
    const a=3*ix[j],b=3*ix[j+1],c=3*ix[j+2],tri=[a,b,c];
    const low=Math.min(world[a+1],world[b+1],world[c+1]),high=Math.max(world[a+1],world[b+1],world[c+1]);
    for(let k=Math.max(0,Math.ceil((low-start)/step));k<=Math.min(H,Math.floor((high-start)/step));k++){
     const y=start+k*step,hit=[];
     for(let n=0;n<3;n++){
      const l=tri[n],m=tri[(n+1)%3],g=world[l+1],h=world[m+1];if((g>y)===(h>y))continue;
      const f=(y-g)/(h-g);hit.push([mix(world[l],world[m],f),mix(world[l+2],world[m+2],f)-origin]);
     }
     if(hit.length===2)rows[k].push([hit[0][0],hit[0][1],hit[1][0]-hit[0][0],hit[1][1]-hit[0][1]]);
    }
   }
  }
  for(let i=0;i<=H;i++)for(let j=0;j<N;j++){
   const [s,c]=angles[j];let best=0;
   for(const [x,z,dx,dz] of rows[i]){
    const d=s*dz-c*dx;if(Math.abs(d)<1e-8)continue;
    const f=(x*c-z*s)/d,r=(x*dz-z*dx)/d;if(f>=-1e-6&&f<=1.000001)best=Math.max(best,r);
   }
   table[i*N+j]=best;
  }
 }
 return {update,at(a,y){
  const h=T.MathUtils.clamp((y-start)/step,0,H-.00001),i=Math.floor(h),g=h-i;
  const q=(a/TAU%1+1)%1*N,j=Math.floor(q),k=(j+1)%N,s=q-j;
  return mix(mix(table[i*N+j],table[i*N+k],s),mix(table[(i+1)*N+j],table[(i+1)*N+k],s),g);
 }};
}
export function fitAshvale({spine,b,L,legs,clothFrames},{fit,surface}){
 const wool=finish(0x39453f,'wool'),twill=finish(0x504c43,'linen'),binding=finish(0x343432,'hide');
 const braid=finish(0x7c745a,'linen'),tight=finish(0x3b3741,'wool');
 const tubes=[];
 for(const l of legs){
  const thigh=fit(l.thigh,.0027,.0027).map(([y,x,z,d,c])=>{const w=ss(y/L,-.155,.018);return [y,x*(1-.33*w),z*(1-.38*w),d,c];});
  clothFrames.push(fitTrouserLeg(tight,l,L,thigh,fit(l.shin,.0011,.0015)));tubes.push(l.upper.children.at(-1));
 }
 const contact=ridingContact(tubes,spine,L),state={walk:false,phase:0,envelope:contact.at},parts=[];
 const band=(u,v)=>{
  const a=TAU*u,s=sin(a),c=cos(a),pitch=.0025*v*sin(a+.53);
  return [s*(b.waist+.0028+(v*.008)),(.055-.033*v)*L+pitch,origin+c*(.091*b.depth+.009*v)];
 };
 surface(spine,binding,band,100,9).name='Ashvale / sewn close riding waist';
 for(const side of [-1,1]){
  const fn=(u,v,delta=0)=>ashvalePanel(b,L,side,u,v,state,delta);
  const stitch=(u,v)=>{
   const j=Math.min(16,Math.floor(u*17)),f=u===1?1:u*17-j;
   const top=.82+.012*sin(1.7*j),low=ss(f,.12,.32)*(1-ss(f,.68,.88));
   return fn((j+f)/17,top+(v-.5)*.014*low+.017*sin(f*PI),.00165);
  };
  const designs=[
   [fn,side===1?wool:twill,54,34,'bias-cut lap'],
   [(u,v)=>fn(1-u,v,-.0021),twill,54,34,'inner facing'],
   [(u,v)=>fn(u,.967+.033*v,.0012),binding,54,5,'turned hem'],
   [(u,v)=>fn(u,.91+.011*v+.013*sin(9*PI*u),.0015),braid,74,4,'woven chevron trim'],
   [stitch,braid,136,3,'seventeen flat weft petals']
  ];
  for(const [pattern,mat,cols,rows,name] of designs){
   const o=surface(spine,mat,pattern,cols,rows);
   o.name='Ashvale / '+name;o.frustumCulled=false;
   const pos=o.geometry.attributes.position;anchorWeave(o,Float32Array.from(pos.array));parts.push({o,pos,pattern,cols,rows});
  }
 }
 clothFrames.push((phase,walk)=>{
  Object.assign(state,{phase,walk});contact.update();
  for(const {o,pos,pattern,cols,rows} of parts){
   for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++)pos.setXYZ(y*(cols+1)+x,...pattern(x/cols,y/rows));
   pos.needsUpdate=true;o.geometry.computeVertexNormals();
  }
 });
}
