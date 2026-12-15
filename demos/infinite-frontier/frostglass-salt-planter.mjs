import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),Y=V(0,1,0);
const hash=(a,b)=>{const z=Math.sin(a*53.71+b*107.39)*54321.77;return z-Math.floor(z);};
const leaf=C('#37583d'),newLeaf=C('#77935a'),tip=C('#bcab67'),stem=C('#635a3f');

// Leaflets curl around the curve of a live stem; each is a thin directional
// surface with a ridge and a quiet backlight rather than a flat green spike.
export function seedSaltPlanter(base,seed,triangle){
 let leaves=0;
 const barkLine=(a,b,r0,r1,c)=>{
  const u=b.clone().sub(a).normalize(),c0=u.clone().cross(Math.abs(u.y)>.94?V(1,0,0):Y).normalize(),r=u.clone().cross(c0);
  const perp=t=>c0.clone().multiplyScalar(Math.cos(t)).addScaledVector(r,Math.sin(t));
  for(let j=0;j<5;j++){
   const x=j*Math.PI*2/5,y=(j+1)*Math.PI*2/5,v=perp(x),w=perp(y),A=a.clone().addScaledVector(v,r0),B=b.clone().addScaledVector(v,r1),C=a.clone().addScaledVector(w,r0),D=b.clone().addScaledVector(w,r1);
   triangle(A,B,C,c);triangle(C,B,D,c);
  }
 };
 function blade(o,u,w,len,breadth,shade,seed){
  const dx=u.clone().normalize(),dy=w.clone().normalize(),n=dx.clone().cross(dy).normalize();
  function point(t,s){
   const shape=Math.sin(Math.PI*t)**.87*(1.19-.45*t);
   return o.clone().addScaledVector(dx,len*t).addScaledVector(dy,shape*s*breadth)
    .addScaledVector(n,.13*len*t*t-.052*len*s*s*shape+.017*len*Math.sin(t*7.4+seed)*shape);
  }
  for(let j=0;j<6;j++){
   const a=j/6,b=(j+1)/6,x=point(a,0),y=point(b,0);
   const edge=shade.clone().lerp(tip,j*.014+hash(seed,j)*.037);
   for(const side of [-1,1]){
    const p=point(a,side),q=point(b,side),color=edge.clone().multiplyScalar(side>0?1.06:.91);
    triangle(x,p,y,color);triangle(p,q,y,color);
   }
  }
  leaves++;
 }
 for(let i=0;i<8;i++){
  const angle=i*2.399963+hash(seed,2)*2,dir=V(Math.cos(angle),0,Math.sin(angle));
  const side=V(-dir.z,0,dir.x),h=.67+.53*hash(i+seed,4),bend=.45+.39*hash(i+seed,3);
  const c=t=>base.clone().addScaledVector(dir,bend*t**1.43).add(V(.15*t, h*t-.26*t*t,.094*t*t));
  for(let j=0;j<5;j++)barkLine(c(j/5),c((j+1)/5),.021*(1-j*.15),.018*(1-j*.14),stem);
  for(let j=0;j<6;j++){
   const t=.22+j*.133,o=c(t),tangent=c(Math.min(1,t+.11)).sub(o).normalize();
   for(const a of [-1,1]){
    const vibe=side.clone().multiplyScalar(a).addScaledVector(tangent,.52).addScaledVector(Y,.32);
    const span=tangent.clone().cross(vibe).normalize();
    const g=leaf.clone().lerp(newLeaf,.11+.58*hash(j+seed,i)+j*.040);
    blade(o,vibe,span,(.38+.30*hash(i,j+seed))*(1-.42*t),.104+.036*hash(i+seed,j),g,i*13+j);
   }
  }
 }
 return leaves;
}
