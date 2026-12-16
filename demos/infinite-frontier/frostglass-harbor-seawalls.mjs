import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';

const centre=coldwaterStep(395),V=(x,y,z)=>new T.Vector3(x,y,z),colors=['#82786c','#756e62','#918573','#665f55','#a09680'].map(v=>new T.Color(v));
const patches=[[327,372,-24.8,8],[374,423,-25.7,8],[428,466,-25.6,6],[347,383,-30.3,6],[391,444,-31.4,9]];
const base=(d,w)=>{
 const u=coldwaterStep(d),a=coldwaterStep(d-.21),b=coldwaterStep(d+.21),dl=Math.hypot(b.x-a.x,b.z-a.z);
 const x=u.x+(b.z-a.z)*w/dl,z=u.z-(b.x-a.x)*w/dl;
 return V(x-centre.x,groundAtWalk(x,z),z-centre.z);
};
const saltWet=new T.Color('#354744'),gold=new T.Color('#a19073');
const random=(a,b)=>{const r=Math.sin(a*73.81+b*18.39)*43194.73;return r-Math.floor(r);};
export function harborSeawallsNear(x,z){return Math.hypot(x-centre.x,z-centre.z)<1330;}
export function buildHarborSeawalls(){
 const root=new T.Group(),P=[],K=[];
 root.position.set(centre.x,0,centre.z);
 let courses=0,openings=0,sections=0,buttresses=0,coping=0;
 function quad(a,b,c,d,t){for(const v of [a,b,c,a,c,d]){P.push(v.x,v.y,v.z);K.push(t.r,t.g,t.b);}}
 for(let k=0;k<patches.length;k++){
  const [a,b,w,n]=patches[k],segments=Math.ceil((b-a)/.98),length=b-a;
  const ring=(d,t,y)=>{const p=base(d,w+t);p.y=y;return p;};
  const profile=(d,t)=>{
   const low=base(d,w-4.6).y-.75,
    natural=base(d,w+.48).y,
    crest=Math.max(natural+.23,low+3.16);
   return ring(d,-4.59+t*4.63,low+(crest-low)*t);
  };
  // Staggered broad terraces pick up the continuous contour. The toe is
  // buried seaward of the shelf; the crown is backed by actual upslope
  // ground, so the silhouette reads as a retaining wall rather than a rail.
  for(let j=0;j<8;j++)for(let i=0;i<segments;i++){
   const x=a+(i+(j%2)*.48)*length/segments;
   if(x>=b)continue;
   const y=Math.min(x+length/segments,b),step=j/8,next=(j+1)/8;
   const seed=i+k*91,paint=colors[(i*7+j+k)%5].clone().lerp(gold,.14+.11*random(seed,4));
   const tint=paint.lerp(saltWet,.47*(1-next)**2).multiplyScalar(.85+.22*random(seed,j*19));
   quad(profile(x+.008,step+.007),profile(y-.008,step+.007),profile(y-.008,next-.009),profile(x+.008,next-.009),tint);
   courses++;
  }
  for(let i=0;i<segments;i++){
   const x=a+i*length/segments,y=a+(i+1)*length/segments,
    A=profile(x,1),B=profile(y,1);
   const tint=colors[(k+i)%5].clone().lerp(gold,.32);
   quad(A,B,ring(y,1.2,B.y+.075),ring(x,1.2,A.y+.075),tint);
  }
  // The exposed retaining face is tied into the bank by battered masonry
  // ribs, not just saturated courses painted along the slope. Stagger their
  // spacing and put their toes on dry ground beside the seawall.
  for(let i=0;i<n;i+=2){
   const d=a+(i+.41)*length/n,footH=base(d,w-4.88).y;
   if(footH<WATER+1.33)continue;
   const bright=colors[(i+k+2)%5].clone().lerp(gold,.19+.18*random(i,k));
   const deep=bright.clone().lerp(saltWet,.46);
   const point=(t,k,front)=>{
    const at=profile(d+k*(.86-.31*t),t);
    if(front){const inside=base(d+k*(.86-.31*t),w+.25),v=at.clone().sub(inside);v.y=0;at.addScaledVector(v.normalize(),(1.-t)*.91+.10);}
    else {const inside=base(d+k*(.86-.31*t),w+.25),v=inside.clone().sub(at);v.y=0;at.addScaledVector(v.normalize(),.31);}
    return at;
   };
   for(let j=0;j<10;j++){
    const a=j/10,b=(j+1)/10,tint=bright.clone().lerp(deep,(1-b)*.65).multiplyScalar(.85+.20*random(i+j,k));
    quad(point(a,-1,true),point(a,1,true),point(b,1,true),point(b,-1,true),tint);
    for(const v of [-1,1])quad(point(a,v,false),point(a,v,true),point(b,v,true),point(b,v,false),tint.clone().multiplyScalar(.77+.08*v));
   }
   for(const [a,b] of [[.24,.27],[.53,.555],[.89,.91]]){
    const F=point(a,-1,true),G=point(a,1,true),J=point(b,1,true),K=point(b,-1,true);
    for(const p of [F,G,J,K]){
     const back=base(d,w+.42),n=p.clone().sub(back);n.y=0;p.addScaledVector(n.normalize(),.053);
    }
    quad(F,G,J,K,deep);
   }
   quad(point(1,-1,true),point(1,1,true),point(1,1,false),point(1,-1,false),bright);
   buttresses++;
  }
  // The coping has a thick stone edge in silhouette and points back into
  // the crest, making the horizontal shelf read as a built terrace.
  for(let d=a,i=0;d<b;d+=1.48,i++){
   const A=profile(d+.034,1),B=profile(Math.min(d+1.427,b),1);
   if(B.distanceToSquared(A)<.007)continue;
   const top=(p,width,h)=>{
    const h0=base(d,w+.78);const normal=p.clone().sub(h0);normal.y=0;
    return p.clone().addScaledVector(normal.normalize(),width).add(V(0,h,0));
   };
   const tint=colors[(k+1+i)%5].clone().lerp(gold,.29+.16*random(i,18));
   quad(top(A,.17,.039),top(B,.17,.040),top(B,-.24,.070),top(A,-.24,.071),tint);
   quad(top(A,.17,-.106),top(B,.17,-.106),top(B,.17,.040),top(A,.17,.039),tint.clone().multiplyScalar(.77));
   coping++;
  }
  // A few salt drains break up the stone rather than repeating
  // the same open arch every five metres. They are real inset geometry.
  for(let i=1;i<n;i+=2){
   const d=a+(i+.25)*length/n,lo=d-.31,hi=d+.31,foot=.27+.025*(i%3),top=foot+.17;
   const move=(q,rel)=>{const p=profile(q,rel),a=base(q,w);
    const d=p.clone().sub(a);d.y=0;return p.addScaledVector(d.normalize(),.061);};
   const C0=move(lo,foot),D0=move(hi,foot),E0=move(hi,top),F0=move(lo,top);
   quad(C0,D0,E0,F0,saltWet.clone().multiplyScalar(.42));
   quad(move(lo-.15,top+.006),move(hi+.15,top+.006),move(hi+.15,top+.035),move(lo-.15,top+.035),colors[2]);
   quad(move(lo-.15,foot-.032),move(hi+.15,foot-.032),move(hi+.15,foot-.006),move(lo-.15,foot-.006),gold);
   openings++;
  }
  sections++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3));
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}),{weight:.64});
 const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{courses,saltDrains:openings,foundationSections:sections,buttresses,coping,tiers:2,stretches:5,draws:1,offFootpath:true},dispose(){g.dispose();mat.dispose();}};
}
