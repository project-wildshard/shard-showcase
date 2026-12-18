const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const bell=(x,c,r)=>Math.exp(-(((x-c)/r)**2));

// A continuous sleeve has no independent cap. Take up only a few mm
// of velvet on the upper and forearm components of the already shared
// skinning field, fading fully before neckline and hand ownership.
export function choirSleeveEase(p,w,owner,L,part,side){
 if(owner<=0||part>1)return [0,0,0];
 const arms=w[1]+w[2],dress=smooth(owner,0,.014)*smooth(arms,.11,.58)*(1-smooth(w[3],.15,.44));
 if(dress<=0)return [0,0,0];
 const [x,y,z]=p,t=y/L,theta=Math.atan2(x,z);
 const outward=Math.max(0,side*Math.sin(theta));
 let room;
 if(part===0){
  // The sleeve head slumps over the shoulder rather than forming a pad.
  const drop=bell(t,.041,.087);
  room=(.0017+.0026*bell(t,-.11,.093))*(1-.72*drop)
   -.0029*drop*outward**2
   +.00056*Math.sin(4*theta+.66+34*t)*bell(t,-.090,.13);
 }else{
  // A little fabric above the wrist and one shallow folded elbow zone.
  const fold=.00059*Math.sin(58*t-1.8*Math.sin(theta))*bell(t,-.022,.072)*Math.max(0,Math.cos(theta));
  room=.0020+.00131*bell(t,-.119,.078)+fold;
 }
 const f=room*L*dress;
 return [f*Math.sin(theta),0,f*Math.cos(theta)];
}

// The waistcoat and saddle start from the same 96 front-to-back cut
// samples. Keep identical position and a shared normal on both sides
// of the seam so studio light doesn't paint a dark angular plate.
export function choirSaddleWeld(waistcoat,yoke,columns=96,rings=3){
 if(!waistcoat?.geometry||!yoke?.geometry)return ()=>{};
 const shell=waistcoat.geometry,cloth=yoke.geometry,n=columns+1;
 const A=shell.attributes.normal,B=cloth.attributes.normal;
 if(!A||!B||A.count%n||B.count%n)return ()=>{};
 const initial=Float32Array.from(A.array);
 const base=A.count-n;
 const normalize=(x,y,z)=>{const d=Math.hypot(x,y,z)||1;return [x/d,y/d,z/d];};
 const ease=[1,.56,.23,.07];
 return ()=>{
  A.array.set(initial);
  const center=normalize(...[0,1,2].map(j=>initial[base*3+j]+initial[(base+n-1)*3+j]+B.array[j]+B.array[(n-1)*3+j]));
  for(let i=0;i<n;i++){
   const ai=(base+i)*3,o=i*3;
   // At the back-center wrap both duplicated vertices use identical
   // shading to avoid a separate longitudinal notch.
   const target=i===0||i===n-1?center:normalize(initial[ai]+B.array[o],initial[ai+1]+B.array[o+1],initial[ai+2]+B.array[o+2]);
   for(let k=0;k<=rings;k++){
    const step=ease[k]??0,a=base-k*n+i,b=k*n+i;
    const read=(attr,r,j)=>attr.array[r*3+j];
    const mix=(attr,r)=>normalize(...target.map((x,j)=>x*step+read(attr,r,j)*(1-step)));
    if(a>=0)A.setXYZ(a,...mix(A,a));
    if(b<B.count)B.setXYZ(b,...mix(B,b));
   }
  }
  A.needsUpdate=true;B.needsUpdate=true;
 };
}

// Relax cloth only on the high saddle. Nothing is changed on the skin,
// neck bind, elbow, or cuff where the original pose must remain exact.
export function bindChoirCrown(locals,owner,indices,L){
 const count=locals.length,mates=Array.from({length:count},()=>new Set());
 const takeup=locals.map(([[x,y]],i)=>.6*smooth(owner[i],.002,.014)*
  smooth(Math.abs(x)/L,.126,.167)*(1-smooth(Math.abs(x)/L,.238,.278))*
  smooth(y/L,.280,.324)*(1-smooth(y/L,.372,.404)));
 for(let j=0;j<indices.length;j+=3)for(let k=0;k<3;k++){
  const a=indices[j+k];
  if(takeup[a]<=0)continue;
  mates[a].add(indices[j+(k+1)%3]);mates[a].add(indices[j+(k+2)%3]);
 }
 const patch=takeup.flatMap((value,i)=>value>.001&&mates[i].size>2?[[i,value,[...mates[i]]]]:[]);
 const prior=new Float32Array(count*3),cap=[.0022*L,.0042*L,.0027*L];
 return out=>{
  prior.set(out);
  for(const [i,t,neighbors] of patch)for(let k=0;k<3;k++){
   const at=3*i+k;
   let target=0;
   for(const n of neighbors)target+=prior[3*n+k];
   const dx=t*(target/neighbors.length-prior[at]);
   out[at]+=Math.max(-cap[k],Math.min(cap[k],dx));
  }
 };
}

// Near the wrist the hand and forearm jointly carry the surface.
// Project those weighted rests into one neutral forearm frame before
// drafting the cut, rather than using the forearm-only coordinates.
export function choirWristAxis(up,fore,hand,w,L){
 const limb=w[1]+w[2]+w[3];
 if(limb<.62)return fore;
 return ((up+.237*L)*w[1]+fore*w[2]+(hand-.213*L)*w[3])/limb;
}
