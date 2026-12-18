import * as T from 'three';
import {finish} from './garment-finish.mjs';
export const MERLOT_POCKET='cinder-witch-pants-merlot-pocket';
const PI=Math.PI,TAU=2*PI,{sin,cos}=Math,{smoothstep:sm,lerp}=T.MathUtils;
export function merlotTwill(tucked=false){
 const m=finish(0x302e35,'wool');m.userData.quarryLoom=true;m.userData.quarryLoomTucked=tucked;return m;
}
// Four true gusset pleats provide the capacity under the curved flap.
export function merlotDraft(u,v,L){
 const t=u*2-1,r=Math.sqrt(Math.max(0,1-t*t));
 const width=.041*(.88+.12*sin(PI*v)-.19*v**4);
 const y=(.006-.116*v-.008*r*v**3)*L;
 const body=.017+.022*r*(.41+.59*sin(PI*v*.93))-.006*v**3;
 return {x:t*width-.003*v,y,body};
}
function measure(contact,pelvis,L){
 const P=33,Q=26,W=.239,lo=-.145*L,hi=.073*L,field=new Float32Array(P*Q),p=new T.Vector3(),m=new T.Matrix4(),inv=new T.Matrix4();
 const bands=7,steps=64,minY=-.009*L,maxY=.032*L,waistLines=Array.from({length:bands},()=>[]);
 let poses=[],waistTriangles=null;
 const gx=n=>Math.max(0,Math.min(P-1.00001,(n/W+1)*.5*(P-1))),gy=n=>Math.max(0,Math.min(Q-1.00001,(n-lo)/(hi-lo)*(Q-1)));
 const sample=(x,y)=>{
  const u=gx(x),v=gy(y),a=Math.floor(u),b=Math.floor(v),i=b*P+a;
  return lerp(lerp(field[i],field[i+1],u-a),lerp(field[i+P],field[i+P+1],u-a),v-b);
 };
 const update=()=>{
  const source=contact.geometry.attributes.position;
  pelvis.updateWorldMatrix(true,false);contact.updateWorldMatrix(true,false);
  m.copy(inv.copy(pelvis.matrixWorld).invert()).multiply(contact.matrixWorld);
  field.fill(0);
  if(!poses.length)poses=Array.from({length:source.count},()=>new T.Vector3());
  for(let i=0;i<source.count;i++)poses[i].fromBufferAttribute(source,i).applyMatrix4(m);
  for(const p of poses){
   if(p.y<lo||p.y>hi||Math.abs(p.x)>W||p.z<-.008)continue;
   const a=gx(p.x),b=gy(p.y);
   for(let j=Math.max(0,(b|0)-2);j<=Math.min(Q-1,b+2.9);j++)for(let k=Math.max(0,(a|0)-2);k<=Math.min(P-1,a+2.9);k++){
    const v=p.z-.0046*Math.abs(k-a)-.0048*Math.abs(j-b);
    if(v>field[j*P+k])field[j*P+k]=v;
   }
  }
  if(!waistTriangles){
   const ids=contact.geometry.index.array;waistTriangles=[];
   for(let i=0;i<ids.length;i+=3){
    const a=ids[i],b=ids[i+1],c=ids[i+2];
    if(Math.min(poses[a].y,poses[b].y,poses[c].y)>.081*L||Math.max(poses[a].y,poses[b].y,poses[c].y)<-.121*L)continue;
    waistTriangles.push(a,b,c);
   }
  }
  const ids=waistTriangles;
  for(let row=0;row<bands;row++){
   const y=lerp(minY,maxY,row/(bands-1)),segments=[];
   for(let i=0;i<ids.length;i+=3){
    const [a,b,c]=[poses[ids[i]],poses[ids[i+1]],poses[ids[i+2]]];
    if(Math.min(a.y,b.y,c.y)>y||Math.max(a.y,b.y,c.y)<=y)continue;
    const points=[];
    for(const [u,v] of [[a,b],[b,c],[c,a]])if((u.y<=y)!==(v.y<=y)){
     const t=(y-u.y)/(v.y-u.y);points.push([lerp(u.x,v.x,t),lerp(u.z,v.z,t)-.015]);
    }
    if(points.length===2)segments.push(points);
   }
   waistLines[row]=Array.from({length:steps},(_,j)=>{
    const angle=j*TAU/steps,x=sin(angle),z=cos(angle);let r=0;
    for(const [[ax,az],[bx,bz]] of segments){
     const ex=bx-ax,ez=bz-az,div=x*ez-z*ex;if(Math.abs(div)<1e-7)continue;
     const q=(ax*z-az*x)/div,d=(ax*ez-az*ex)/div;
     if(q>=-.0001&&q<=1.0001&&d>r)r=d;
    }
    return r;
   });
  }
  return sample;
 };
 const waist=(angle,y)=>{
  const x=((angle/TAU+1)%1)*steps,k=Math.floor(x),next=(k+1)%steps;
  const q=Math.max(0,Math.min(bands-1-.00001,(y-minY)/(maxY-minY)*(bands-1))),row=Math.floor(q);
  return lerp(lerp(waistLines[row][k]??0,waistLines[row][next]??0,x-k),lerp(waistLines[row+1][k]??0,waistLines[row+1][next]??0,x-k),q-row);
 };
 return {sample,update,waist};
}
export function fitMerlotPocket({pelvis,b,L,contact,clothFrames},{surface}){
 const matte=finish(0x4b292c,'hide'),fold=finish(0x332125,'waxed'),lining=finish(0x241d22,'hide'),flap=finish(0x66353b,'waxed'),thread=finish(0xa48667,'silk'),clasp=finish(0x947655,'bronze');
 matte.roughness=.78;flap.roughness=.71;clasp.roughness=.65;
 const layers=[],cx=-b.waist*.73,env=measure(contact,pelvis,L);let clock=0,walk=false,back=0,foot=0;
 function waist(u,v,d=0){
  const a=(u-.5)*TAU,s=sin(a),c=cos(a),y=(-.006+.033*v+.0029*cos(a-.12))*L;
  const fallback=1/Math.hypot(s/(b.waist+.012),c/((c<0?.081:.096)*b.depth));
  const r=Math.max(fallback*.83,env.waist(a,y)||fallback)+.0028+d;
  return [r*s,y,.015+r*c];
 };
 function pocket(u,v,d=0){const {x,y,body}=merlotDraft(u,v,L),sway=(walk?.003:.001)*v*v*sin(clock+v*.8);
  return [cx+x+sway,y+.003*v*sin(clock*.8),lerp(back,foot,v)+d+body];
 }
 function profile(u,v,d=0){const {body}=merlotDraft(u,v,L);return pocket(u,v,d-body);}
 function layer(name,mat,f,U,V){const o=surface(pelvis,mat,f,U,V);o.name='Merlot Pocket / '+name;o.frustumCulled=false;layers.push({o,f,U,V});}
 layer('tailored return waistband',lining,waist,69,13);
 layer('slim outer bound waist edge',matte,(u,v)=>waist(u,.18+.66*v,.0012),69,9);
 layer('rounded formal pocket face',matte,pocket,34,33);
 layer('closed inward leather backing',lining,(u,v)=>profile(1-u,v),28,28);
 for(const e of [0,1]){
  const gusset=(u,v)=>{
   const {body}=merlotDraft(e,v,L),f=pocket(e,v);
   const wave=.0020*sin(5*PI*u)*sin(PI*v);
   return [f[0]+(e?1:-1)*wave,f[1],f[2]-body*(1-u)];
  };
  layer('folded side gusset',fold,e?gusset:(u,v)=>gusset(1-u,v),16,36);
 }
 layer('closed bottom welt',fold,(u,v)=>{const a=profile(u,1),q=pocket(u,1);return [a[0],a[1]-.003*sin(PI*v),lerp(a[2],q[2],v)];},35,11);
 const lid=(u,v,d=0)=>pocket(.018+.964*u,v*(.34+.13*sin(PI*u)),.0034+.0013*sin(PI*v)+d);
 layer('rounded overlaid leather flap',flap,lid,38,22);
 layer('captured flap stitch',thread,(u,v)=>lid(.06+.88*u,.925+.023*v,.00055+.00040*(.5+.5*cos(u*143))**4),80,4);
 layer('concealed belt hanger',fold,(u,v)=>{const t=(u-.5)*.023,q=waist(.368+.023*u,.54,.003),p=pocket(.35+.30*u,.13,-.005);
  return [lerp(q[0]+t*.2,p[0],v),lerp(q[1],p[1],v),lerp(q[2],p[2],v)+.006*sin(PI*v)];},19,16);
 layer('single satin-brass flap clasp',clasp,(u,v)=>{
  const a=TAU*u,k=sin(PI*.5*v),r0=.075,r1=.14;
  return lid(.51+r0*cos(a)*k,.74+r1*sin(a)*k,.0017+.0031*(1-k*k));
 },31,15);
 clothFrames.push((phase,walking)=>{
  clock=phase;walk=walking;env.update();
  let upper=.0, lower=.0;
  for(let i=0;i<=8;i++){const x=cx+(.080*(i/8-.5));for(const y of [.006,-.015,-.040])upper=Math.max(upper,env.sample(x,y*L));for(const y of [-.052,-.075,-.10,-.127])lower=Math.max(lower,env.sample(x,y*L));}
  back=Math.max(upper+.008,.088*b.depth);foot=Math.max(back+.005,lower+.008);
  for(const {o,f,U,V} of layers){const a=o.geometry.attributes.position;
   for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)a.setXYZ(j*(U+1)+i,...f(i/U,j/V));
   a.needsUpdate=true;o.geometry.computeVertexNormals();
  }
 });
}
