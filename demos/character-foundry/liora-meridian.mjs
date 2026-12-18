// Original Bell Courier. Millimetres in local neutral head space.
// The central face is a replacement manifold, not the old mouth squeezed shut.
// Endpoints of both eyelid apertures and the neck joint stay on the common rig.
import * as T from 'three';
import {plateXY,plateTriangles} from './liora-field.mjs';
import {traceLarkBorder} from './sera-lark-remesh.mjs';
const g=(x,w)=>Math.exp(-(x*x)/(w*w)),s=(x,l,h)=>{const t=Math.max(0,Math.min(1,(x-l)/(h-l)));return t*t*(3-2*t)};
const samples=[[-91,55],[-86,65],[-80,73],[-74,77.6],[-67,78.4],[-59,78.1],[-51,78.0],[-41,79.0],[-32,80.0],[-25,79.0],[-15,76.5],[-5,74.2],[8,73.4],[21,75.8],[33,79.7],[45,81.7],[59,78.7],[73,71.3],[98,49.2]];
const spline=y=>{
 let i=samples.findIndex(p=>p[0]>y)-1;if(y>=98)return 49.2;if(i<0)return 55;
 const [X,A]=samples[i],[Y,B]=samples[i+1],[W,P]=samples[Math.max(0,i-1)],[Z,Q]=samples[Math.min(samples.length-1,i+2)],d=Y-X,t=(y-X)/d;
 return A*(2*t*t*t-3*t*t+1)+B*(3*t*t-2*t*t*t)+d*t*(1-t)*((1-t)*(B-P)/(Y-W)-t*(Q-A)/(Z-X));
};
export function surfaceDepth(x,y){
 const a=Math.abs(x),gg=(xx,yy,w,h)=>g(a-xx,w)*g(y-yy,h),u=a/22.3;
 let z=spline(y)-.00333*x*x-.00000042*x**4;
 // Tear trough is a gradual valley, not a second edge under the eyes.
 z+=4.85*gg(39,-8,20,16)+4.3*gg(45,-22,23,20)+1.4*gg(51,-35,19,22)-1.3*gg(39,-44,19,18);
 z+=2.1*gg(30,29,23,8)-3.3*gg(32,13,19,10);
 // Defined but soft radix, continuous bridge, ball of the nose, two wings
 // and recessed comma-shaped nares. Profile shares no crease with the lip.
 z+=11.0*gg(0,2,8.3,24)+11.6*gg(0,-13.1,9.3,14)+4.4*gg(0,-18,6.6,6.4)+6.2*gg(10.0,-21.3,5.4,5.6)-2.15*gg(8.5,-24.2,3.0,1.9)+2.2*gg(0,-24,3.6,5);
 z+=1.08*gg(4.2,-33,3.2,6.7)-.48*gg(0,-34,3.1,5.8);
 const gate=1-s(u,.77,1.04),seam=-46.7+1.18*u*u-.82*g(a-6.7,3.6);
 const cupid=seam+2.49+1.42*g(a-6.2,4.4);
 z+=gate*(1.62*g(y-cupid,3.7)+2.07*g(y-seam+4.15,4.5)-.74*g(y-seam,1.52));
 z+=3.0*gg(0,-69.7,17,11)-1.6*gg(0,-58.9,16,5.3);
 return z;
}
export function lioraCage(x,y,z){
 const a=Math.abs(x),floor=s(y,-.099,-.077),fore=s(z,.012,.054),ss=(a,b,c,d)=>g(Math.abs(x)-a,c)*g(y-b,d);
 const common=fore*floor,jaw=ss(.055,-.062,.033,.026),temple=ss(.066,.020,.018,.030);
 const X=x*(1-.140*jaw*floor-.045*temple*common);
 const Y=y+common*(.0028*ss(.006,-.077,.030,.017)+.0011*ss(.051,-.040,.019,.018));
 const socket=ss(.0308,.01126,.023,.015),lower=s(y,-.099,-.073)*(1-s(y,.046,.078))*s(z,.025,.066);
 const d=surfaceDepth(1000*X,1000*Y)/1000;
 const radius=((x/.050)**2+((y+.041)/.041)**2)**.5;
 const support=1-s(radius,.48,1.28);
 const z2=z+(d-z)*lower*(1-.995*socket)*(.065+.915*support);
 // Open laterally rather than vertically, elevating the far canthus very
 // slightly. Continue cheek support to the rim but do not bury the globe.
 const ax=a-.0308,w=socket*s(z,.049,.066);
 return [X+Math.sign(x)*ax*.16*w,Y+(y-.01126)*.31*w+.088*ax*w+.0011*w*s(y,.010,.017),z2];
}
export function lioraPatch(points,src,idx){
 const {kept,loop,co}=traceLarkBorder(points,src,idx);
 const out=Array.from(points),remap=[...loop],res=co.map(([x,y,z])=>z-surfaceDepth(x,y));
 for(let i=0;i<plateXY.length;i+=2){
  const x=plateXY[i]/100,y=plateXY[i+1]/100;
  let sum=0,weighted=0,nearest=Infinity;
  for(let k=0;k<co.length;k++){const j=(k+1)%co.length,[ax,ay]=co[k],[bx,by]=co[j],dx=bx-ax,dy=by-ay;
   const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-9)));
   const d=Math.hypot(x-ax-t*dx,y-ay-t*dy),w=1/(.40+d*d)**1.6;weighted+=w*(res[k]*(1-t)+res[j]*t);sum+=w;nearest=Math.min(nearest,d);
  }
  remap.push(out.length/3);out.push(x/1000,y/1000,(surfaceDepth(x,y)+(1-s(nearest,0,9))*weighted/sum)/1000);
 }
 for(const i of plateTriangles)kept.push(remap[i]);
 return {positions:Float32Array.from(out),indices:Uint16Array.from(kept)};
}
export function courierSkin(color){
 const m=new T.MeshPhysicalMaterial({color,side:T.DoubleSide,roughness:.60,clearcoat:.026,ior:1.4,specularIntensity:.39});
 m.customProgramCacheKey=()=>'liora-rose-look02';
 m.onBeforeCompile=sh=>{
  sh.vertexShader='attribute vec4 courierPlane;varying vec3 CP;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(mix(objectNormal,courierPlane.xyz,courierPlane.w));').replace('#include <begin_vertex>','#include <begin_vertex>\nCP=position*1000.;');
  sh.fragmentShader='varying vec3 CP;float bell(float x,float w){return exp(-x*x/(w*w));}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float a=abs(CP.x),y=CP.y,f=smoothstep(38.,64.,CP.z),u=a/22.3;
  float seam=-46.7+1.18*u*u-.82*bell(a-6.7,3.6),t=sqrt(max(0.,1.-u*u));
  float top=seam+t*(3.75+1.8*bell(a-6.2,4.4)-.52*bell(a,3.2)),bot=seam-t*(5.45+.55*bell(a-4.,6.));
  float lip=(1.-smoothstep(21.3,22.9,a))*smoothstep(bot-.95,bot+.9,y)*(1.-smoothstep(top-.84,top+1.12,y))*f;
  diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.02,.50,.54),vec3(.87,.43,.44),smoothstep(seam-.7,seam+1.4,y)),.68*lip);
  diffuseColor.rgb*=1.-.30*bell(y-seam,1.04)*(1.-smoothstep(16.,22.7,a))*f;
  float cheek=bell(a-46.,21.)*bell(y+14.,16.),lid=bell(a-39.,18.)*bell(y-18.,6.);
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,.79,.78),(.40*cheek+.27*lid)*f);
  float br=clamp((a-15.4)/38.,0.,1.),by=30.0+4.25*sin(br*3.14159)-.78*br,bw=(1.20+1.07*pow(max(0.,sin(br*3.14159)),.64))*(1.08-.38*br);
  float brow=(1.-smoothstep(bw*.57,bw+1.,abs(y-by)))*smoothstep(15.4,20.8,a)*(1.-smoothstep(47.,54.,a))*f;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.16,.105,.093),brow*(.76+.045*cos(a*5.9-1.8*y+1.6*sin(.28*a))));
  // Local lid pigment tracks the raised orbital membrane, not an
  // extra mesh floating above the cornea. This bridges the lash roots.
  float ex=clamp((a-18.3)/27.6,0.,1.),arch=pow(max(0.,sin(ex*3.14159)),.57);
  float rimY=9.15+4.35*ex+4.95*arch,band=.26+.73*arch+.25*ex;
  float liner=bell(y-rimY,band)*smoothstep(18.,21.5,a)*(1.-smoothstep(44.,47.0,a))*f;
  float wingT=clamp((a-42.0)/6.4,0.,1.),wing=bell(y-(15.7+.33*(a-42.)),.38+.29*(1.-wingT))*smoothstep(42.,44.,a)*(1.-smoothstep(46.,49.,a))*f;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.025,.014,.016),.80*max(liner,wing));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.81,.61,.64),.24*bell(y-rimY-3.,2.9)*arch*f);
  float nostril=bell(a-8.5,3.0)*bell(y+24.4,1.4)*f;
  diffuseColor.rgb*=1.-.41*nostril;`);
 };return m;
}
// Exact closest hit against the neutral local mesh. Keeps fitting thousands of
// individual brow strands and scalp roots practical while the face is being built.
export function fitCourierRaycasts(object){
 const g=object.geometry,p=g.attributes.position,ids=g.index.array,vs=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i));
 const faces=[];for(let i=0;i<ids.length;i+=3){const a=vs[ids[i]],b=vs[ids[i+1]],c=vs[ids[i+2]],box=new T.Box3().expandByPoint(a).expandByPoint(b).expandByPoint(c);faces.push({a,b,c,box,m:box.getCenter(new T.Vector3())});}
 function build(ar){const box=new T.Box3();for(const el of ar)box.union(el.box);if(ar.length<=12)return {box,ar};
  const d=box.getSize(new T.Vector3()),axis=d.x>d.y&&d.x>d.z?'x':d.y>d.z?'y':'z';ar.sort((a,b)=>a.m[axis]-b.m[axis]);const n=ar.length>>1;return {box,l:build(ar.slice(0,n)),r:build(ar.slice(n))};
 }
 const root=build(faces),temp=new T.Vector3(),point=new T.Vector3();
 object.raycast=(caster,hits)=>{let nearest=Infinity,ray=caster.ray;
  function walk(n){if(!ray.intersectsBox(n.box))return;
   if(n.ar){for(const f of n.ar){
    if(!ray.intersectTriangle(f.a,f.b,f.c,false,temp))continue;const dist=temp.distanceToSquared(ray.origin);if(dist<nearest){nearest=dist;point.copy(temp);}
   }}else{walk(n.l);walk(n.r);}
  }walk(root);if(nearest<Infinity)hits.push({point:point.clone(),distance:Math.sqrt(nearest),object});};
}

export function bindCourierPlanes(geo,nSource){const p=geo.attributes.position,n=geo.attributes.normal,rest=new Float32Array(4*p.count);
 for(let i=0;i<p.count;i++){const x=p.getX(i)*1000,y=p.getY(i)*1000,z=p.getZ(i)*1000,a=Math.abs(x),f=s(z,33,63);
  const dx=(surfaceDepth(x+.65,y)-surfaceDepth(x-.65,y))/1.3,dy=(surfaceDepth(x,y+.65)-surfaceDepth(x,y-.65))/1.3;
  const len=Math.hypot(dx,dy,1),oval=Math.sqrt((x/50)**2+((y+41)/41)**2);
  // Use the SAME normal on both sides of the new perimeter. The old
  // shell has split vertices along its UV islands; indexed averaging
  // alone leaves a sawtooth at the jaw under raking profile light.
  const socket=(1-s(Math.abs(a-30.8),11.6,24.5))*(1-s(Math.abs(y-11.26),6.4,18));
  const w=(1-s(oval,1.17,1.71))*s(z,20,47)*s(y,-96,-84)*(1-s(y,3,27))*(1-socket)*.997;
  rest.set([-dx/len,-dy/len,1/len,w],4*i);
 }geo.setAttribute('courierPlane',new T.BufferAttribute(rest,4));}
