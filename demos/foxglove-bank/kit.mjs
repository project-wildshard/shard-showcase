import * as T from 'three';
import { seed } from '../bracken-deck/kit.mjs';

const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,t)=>{const x=T.MathUtils.clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)};
export const origin=[-169,0,-139];
export const size=[58,27];
export function grade(x,z){
 const fade=smooth(0,5,x)*smooth(0,6,58-x)*smooth(0,2.1,z)*smooth(0,5,27-z);
 const terrace=(1.98*Math.exp(-(((x-24)/23)**2+((z-14)/7.7)**2))+.68*Math.exp(-(((x-46)/9)**2+((z-10)/4.9)**2)));
 const swale=.29*Math.exp(-((z-(5+.8*Math.sin(x*.19)) )**2)/2.8);
 return fade*(terrace-swale+.078*Math.sin(x*.67+z*.23)+.054*Math.cos(z*1.46-x*.21));
}
function geometry(p,c,i,u){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(i);g.computeVertexNormals();return g;
}
const meadow=new T.MeshStandardMaterial({name:'Fine fescue, scrub and exposed red earth',vertexColors:true,roughness:1});
export function bank(){
 const p=[],c=[],ix=[],u=[],C=new T.Color();
 const low=new T.Color('#6c794b'),high=new T.Color('#b7a869'), damp=new T.Color('#536648'),soil=new T.Color('#9e7853');
 const nx=116,nz=54;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=i*.5,z=j*.5,y=grade(x,z);
  const tone=.47+.20*Math.sin(x*.46+z*.24)+.12*Math.sin(z*1.06-x*.42)+.07*Math.sin(x*.93+z*1.32);
  const slope=Math.abs(grade(x,z+.35)-grade(x,z-.35))/.7;
  C.copy(low).lerp(high,T.MathUtils.clamp(tone,0,1)).lerp(damp,smooth(.01,.20,-y)*.65).lerp(soil,smooth(.17,.39,slope)*.58);
  C.multiplyScalar(.88+.21*seed(i*117+j*719+12));p.push(x,y,z);c.push(C.r,C.g,C.b);u.push(x/58,z/27);
  const n=j*(nx+1)+i;if(i<nx&&j<nz)ix.push(n,n+nx+1,n+1,n+1,n+nx+1,n+nx+2);
 }
 const result=new T.Mesh(geometry(p,c,ix,u),meadow);result.name='WSC-MODULE-080 | Foxglove Bank terrain';result.receiveShadow=true;return result;
}
const mat=new T.MeshStandardMaterial({name:'Foxglove leaf veins and bell gradients',vertexColors:true,roughness:.86,side:T.DoubleSide});
const V=(...v)=>new T.Vector3(...v);
export function foxglove(){
 const p=[],c=[],ix=[],u=[];
 const vert=(v,C,a,b)=>{p.push(...v);c.push(C.r,C.g,C.b);u.push(a,b)};
 for(let s=0;s<5;s++){
  const q=s*179+73,t=s*2.39996,x=Math.cos(t)*.18,z=Math.sin(t)*.12,H=.58+seed(q)*.53,dx=Math.cos(t)*.14,dz=Math.sin(t)*.14;
  const center=y=>V(x+dx*y*y/H/H,y,z+dz*y*y/H/H);
  let b=p.length/3;
  for(let j=0;j<=12;j++)for(let k=0;k<=6;k++){
   const f=j/12,a=k*Math.PI/3,r=.009*(1-.59*f),o=center(H*f).add(V(Math.cos(a)*r,0,Math.sin(a)*r));
   vert(o,new T.Color(k%2?'#687448':'#435634'),k/6,f);
   if(j<12&&k<6){const n=b+j*7+k;ix.push(n,n+1,n+7,n+1,n+8,n+7)}
  }
  for(let k=0;k<10;k++){
   const a=k*2.39996+t,l=mix(.13,.42,seed(k*11+q))*(1-k*.04),D=V(Math.cos(a),0,Math.sin(a)),S=V(-D.z,0,D.x);
   b=p.length/3;const y=.045+.034*k,o=center(y);
   for(let j=0;j<=8;j++)for(let i=-1;i<=1;i++){
    const f=j/8,w=.078*Math.sin(f*Math.PI)**.86*(1-.22*f)*(i===0?0:1+.072*Math.sin(j*2.0+k));
    const v=o.clone().addScaledVector(D,l*f).addScaledVector(S,i*w).add(V(0,l*(.66*f-.29*f*f)+.019*(1-Math.abs(i))*Math.sin(f*Math.PI),0));
    vert(v,new T.Color(i===0?'#9eaa69':k%2?'#556b3b':'#6c7d43').multiplyScalar(.84+f*.17),i*.5+.5,f);
    if(j<8&&i<1){const n=b+j*3+i+1;ix.push(n,n+3,n+1,n+1,n+3,n+4)}
   }
  }
  for(let k=0;k<14;k++){
   const f=k/13,a=t+k*2.39996,D=V(Math.cos(a),-.39,Math.sin(a)).normalize(),S=V(-Math.sin(a),0,Math.cos(a)),N=S.clone().cross(D).normalize(),L=mix(.092,.034,f),o=center(H*(.54+f*.44));
   const rim=new T.Color(s%2?'#d3859d':'#b15e89'),stem=new T.Color('#9d7664');b=p.length/3;
   for(let j=0;j<=6;j++)for(let h=0;h<=10;h++){
    const r=j/6,w=L*(j===0?.035:j===1?.139:j===6?.337:.17+.11*r),A=h/10*2*Math.PI, scallop=j===6?1+.14*Math.cos(A*5):1;
    const v=o.clone().addScaledVector(D,L*r).addScaledVector(S,Math.cos(A)*scallop*w).addScaledVector(N,Math.sin(A)*scallop*w);
    const C=stem.clone().lerp(rim,smooth(0,.68,r)).multiplyScalar(.73+.28*r+.16*Math.sin(A)**2);vert(v,C,h/10,r);
    if(j<6&&h<10){const n=b+j*11+h;ix.push(n,n+1,n+11,n+1,n+12,n+11)}
   }
  }
 }
 const m=new T.Mesh(geometry(p,c,ix,u),mat);m.name='WSC-PROP-137 | Ridgeline Foxglove';return m;
}
