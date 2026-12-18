import {choirSaddleWeld} from './choir-saddle.mjs';
import {choirNeckline,collarClearance} from './choir-neck.mjs';
import * as T from 'three';
import {anchorWeave} from './garment-finish.mjs';

const TAU=2*Math.PI,{sin,cos,max,abs}=Math;
const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
const mix=T.MathUtils.lerp;
const blend=(a,b,v)=>a.map((x,i)=>mix(x,b[i],v));
const bell=(x,w)=>Math.exp(-((x/w)**2));
export function choirYokeSeam(u){
 const t=(u-.5)*TAU,c=cos(t);return .903+.071*max(0,-c)-.031*max(0,c)**3;
}
export function choirShoulderFrame(L,shell,neckPattern){
 // Outer ring is stitched to the fitted velvet.  The U concavity in the
 // facing is intentional: the back rises, while the front opens at the sternum.
 const yoke=(u,v,lift=0,pull=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=max(0,c),back=max(0,-c);
  const seam=shell(u,choirYokeSeam(u),0);
  const neckRadius=.0589+.0185*back**1.35+.024*front**4;
  const {foot}=choirNeckline(u,L);
  const top=[neckRadius*s,foot,.015+(neckRadius+.0065*front)*c];
  const fall=v*v*(3-2*v),rib=sin(Math.PI*v),tension=pull*s*max(0,1-abs(c))*rib;
  const allowance=rib*(.0044+.0020*front-.0023*back-.0017*abs(s))+lift*smooth(v,0,.09);
  const x=mix(seam[0],top[0],fall)+allowance*s;
  const y=mix(seam[1],top[1],v)+.0036*abs(s)**1.3*rib+tension*.0051;
  const z=mix(seam[2],top[2],fall)+allowance*c+tension*.008;
  const r=x*s+(z-.015)*c;
  const shoulderBreak=.84*bell(abs(a)-1.63,.43);
  const gate=smooth(v,0,.36)*(1-(shoulderBreak+.44*smooth(front,.54,.98))*(1-smooth(v,.76,.978)));
  const measured=collarClearance(u,y,r,neckPattern,gate,.0027)-r;
  // The neck bind moves a few millimetres at the back of the shoulder.
  // Add a local turn of ease around that dip, blended to zero at both
  // seams, rather than widening the collar, shoulder or torso wholesale.
  const turn=neckPattern?.0039*bell(abs(a)-2.29,.28)*bell(y/L-.378,.012)*smooth(v,.04,.35)*(1-smooth(v,.90,1)):0;
  const pad=measured+turn;
  return [x+s*pad,y,z+c*pad];
 };
 const standing=(u,v,lift=0,pull=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=max(0,c),back=max(0,-c);
  const p=yoke(u,1,0,pull);
  const {rise}=choirNeckline(u,L),y=p[1]+v*rise;
  const r0=p[0]*s+(p[2]-.015)*c;
  const tangentX=p[0]-s*r0,tangentZ=p[2]-.015-c*r0;
  const turn=.00135*sin(Math.PI*v)-.0037*v*v;
  const againstSkin=neckPattern?.(u,y)??0;
  const supported=neckPattern?r0+v*(againstSkin-(neckPattern(u,p[1])))*smooth(back,.08,.64):r0;
  const radius=collarClearance(u,y,supported+turn,neckPattern,1,.0027)+lift*smooth(v,0,.53);
  return [s*radius+(1-v)*tangentX,y,.015+c*radius+(1-v)*tangentZ];
 };
 const facing=(side,u,v,lift=0,pull=0)=>{
  // Lower placket tapers into a load-bearing roll rather than terminating
  // in a clipped point. The final tenth locks into the collar seam.
  const spline=.014+.068*v*v+.034*v**7;
  const span=.015+.044*sin(Math.PI*v*.87)**1.17+.008*v;
  const a=.5+side*(spline+(u-.5)*span);
  const p=shell(a,.225+.735*v,.0012+lift);
  const top=yoke(a,.26+.43*u+.23*(1-u)*v,lift+.00075,pull);
  const merge=smooth(v,.74,.996),g=blend(p,top,merge);
  const edge=sin(Math.PI*u)**1.12,fall=sin(Math.PI*v)**.64;
  const roll=fall*edge*(.0042+.0055*v**2)*(.84+.16*bell(v-.55,.21));
  g[2]+=roll+.0009*fall;
  g[0]+=side*.0024*edge*fall;
  return g;
 };
 return {yoke,standing,facing};
}
function ensureFabric(mesh,nu,nv,fn,motion,refresh){
 // Fitted cut points are stored in bind space. The existing fabric shader
 // stays on the garment when the yoke pulls at the shoulder in the stride.
 const pos=mesh.geometry?.getAttribute('position');
 if(!pos)return;
 const rest=Float32Array.from(pos.array);anchorWeave(mesh,rest);mesh.frustumCulled=false;
 refresh.push(()=>{
  let i=0;for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){const [x,y,z]=fn(k/nu,j/nv,motion());pos.setXYZ(i++,x,y,z);}
  pos.needsUpdate=true;mesh.geometry.computeVertexNormals();
 });
}
export function fitChoirShoulders({spine,L,arms,clothFrames,materials,at,neckPattern,shell},{surface,ball}){
 const {black,lapel,pewter,binding}=materials,{yoke,standing,facing}=choirShoulderFrame(L,at,neckPattern);
 const measure=()=>T.MathUtils.clamp(((arms[0]?.arm?.rotation.x??0)-(arms[1]?.arm?.rotation.x??0))*.89,-.42,.42);
 const refresh=[];
 const piece=(name,mat,fn,w,h)=>{
  const mesh=surface(spine,mat,(u,v)=>fn(u,v,0),w,h);mesh.name='Glass Choir / '+name;
  ensureFabric(mesh,w,h,fn,()=>pull,refresh);return mesh;
 };
 let pull=0;
 const saddle=piece('tailored pewter facing',black,(u,v,q)=>yoke(u,v,0,q),96,32);
 const weld=choirSaddleWeld(shell,saddle);
 // Narrow turn-under layer with its trim following the same motion, instead
 // of pieces that independently cross the shoulder on different trajectories.
 piece('bent stand and turned collar',pewter,(u,v,q)=>standing(u,v,.0009,q),96,16);
 piece('rolled cloth neck edge',lapel,(u,v,q)=>standing(u,.915+.084*v,.0014,q),101,6);
 for(const s of [-1,1]){
  piece('blind placket with live rolled lapel '+s,lapel,(u,v,q)=>facing(s,u,v,0,q),25,40);
  piece('coded bias-bound roll '+s,binding,(u,v,q)=>facing(s,.073+.026*u,.13+.61*v,.00135,q),8,30);
 }
 const [x,y,z]=at(.5,.33,.003);ball(spine,binding,x,y,z+.001,.0036,.0041,.0018);
 if(refresh.length){
  let previous=Infinity;clothFrames.push(()=>{
   pull=measure();if(Math.abs(pull-previous)<.010)return;previous=pull;
   for(const fit of refresh)fit();
   weld();
  });
 }
}
