import * as T from 'three';
import {ringAt} from './garment-cuff.mjs';
import {anchorWeave,finish} from './garment-finish.mjs';

const TAU=2*Math.PI,S=Math.sin,C=Math.cos,mix=T.MathUtils.lerp;
const smooth=T.MathUtils.smoothstep;
const bell=(x,w)=>Math.exp(-((x/w)**2));
const line=(f,n=44)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export const PATROL_SOLE=-.072;

// Cross-sections of a genuine left/right last. Unlike the calf, the
// sole is not scaled by stature. Forefoot balls sit just behind the tip
// on the medial side; heel and waist are markedly narrower.
export function patrolLast(u,v,side,d=0){
 const a=(u-.5)*TAU,s=S(a),c=C(a),f=Math.max(c,0),b=Math.max(-c,0),toe=f**3;
 const taper=smooth(v,.03,.94),fore=bell(c-.47,.42);
 const w=mix(.037+.013*fore-.005*b,.034,taper);
 const medial=side*s,waist=-.008*bell(c+.14,.30)*(1+.25*medial)*(1-taper);
 const x=(w+waist+d)*s*(1-.088*toe)+(1-taper)*(.007*side*toe-.0016*side*b);
 const z=mix(.043,.004,taper)+(mix(.103+.004*b-.006*medial*toe,.041,taper)+d)*c;
 const y=mix(-.059,.022,v)-.024*toe*S(Math.PI*v)**2+.0072*b*v*(1-v)+.0026*fore*(1-taper)*S(Math.PI*v);
 return [x,y,z];
}

export function patrolShaft(u,v,L,rings,side,d=0,stirrup=false){
 const a=(u-.5)*TAU,s=S(a),c=C(a),f=Math.max(0,c),r=Math.max(0,-c);
 // Asymmetric higher forward shin, dipped outer calf. The collar
 // is a shaped leather turnback sewn into the same pattern ring.
 const y=(-.314+(stirrup?.089:.131)*v+v**7*(.015*f-.009*side*s-.007*r))*L;
 const [rx,rz,z,x]=ringAt(rings,y);
 const easeX=(stirrup?.0021:.0056)+(stirrup?.0016:.0025)*smooth(v,.35,1),easeZ=(stirrup?.0030:.0066)+(stirrup?.0020:.0033)*smooth(v,.35,1);
 const grain=.0015*bell(v-.22,.23)*S(5*a-15*v+side*.27);
 return [x+(rx+easeX+grain+d)*s,y,z+(rz+easeZ+grain+d)*c];
}

// A single indexed upper from sole to collar; the leather neither
// overlaps itself nor comes apart across the rotating ankle. Only the
// unarmored flexible zone is shared between the foot and shin bones.
export function patrolLeather(leg,L,side,mat,stirrup=false){
 const A=64,F=27,G=18,H=24,N=F+G+H,count=(N+1)*A;
 const xyz=new Float32Array(count*3),indices=[],upper=[],foot=[];
 const tmp=new T.Vector3();
 for(let k=0;k<A;k++){
  const u=k/A;
  foot.push(line(v=>new T.Vector3(...patrolLast(u,v,side)),F+1));
  upper.push(line(v=>new T.Vector3(...patrolShaft(u,v,L,leg.shin,side,0,stirrup)),H+1));
  for(let n=0;n<N;n++){
   const i=n*A+k,j=n*A+(k+1)%A;indices.push(i,j,i+A,j,j+A,i+A);
  }
 }
 const geom=new T.BufferGeometry().setIndex(indices).setAttribute('position',new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage));
 const shell=new T.Mesh(geom,mat);
 shell.name='Night Heron patrol / continuous last, ankle and shaft';shell.castShadow=true;shell.receiveShadow=true;shell.frustumCulled=false;leg.lower.add(shell);
 let stamp='';
 const update=()=>{
  const sig=leg.foot.rotation.toArray().slice(0,3).join(',');
  if(sig===stamp)return;
  stamp=sig;leg.foot.updateMatrix();
  const p=leg.foot.rotation.x;
  for(let k=0;k<A;k++){
   const a=(k/A-.5)*TAU,c=C(a),s=S(a);
   for(let n=0;n<=F;n++)tmp.copy(foot[k][n]).applyMatrix4(leg.foot.matrix).toArray(xyz,3*(n*A+k));
   const from=tmp.copy(foot[k][F]).applyMatrix4(leg.foot.matrix).clone(),to=upper[k][0];
   for(let n=1;n<G;n++){
    const t=n/G,q=S(Math.PI*t)**2;
    // Only the compressed side buckles and the ripple dies before
    // the sewn tangencies. Calf and vamp remain free of ankle folds.
    const active=smooth(-p*c,-.035,.27);
    const crease=.0021*active*q*S(5.7*Math.PI*t+.37*s)+.0030*q*smooth(Math.abs(p),.04,.35);
    const y=mix(from.y,to.y,t);
    tmp.set(mix(from.x,to.x,t)+crease*s,y,mix(from.z,to.z,t)+crease*c).toArray(xyz,3*((F+n)*A+k));
   }
   for(let n=0;n<=H;n++)upper[k][n].toArray(xyz,3*((F+G+n)*A+k));
  }
  geom.attributes.position.needsUpdate=true;geom.computeVertexNormals();geom.computeBoundingSphere();
 };
 update();anchorWeave(shell,xyz.slice());
 return {frame:update,geometry:geom,columns:A,footRows:F,flexRows:G,shaftRows:H,shell};
}

export function fitPatrolBoots({legs,L,clothFrames},{surface,strip,ball}){
 const seal=finish(0x253942,'waxed'),toeHide=finish(0x252e35,'hide'),outsole=finish(0x1b2226,'hide');
 const creaseHide=finish(0x27363b,'hide'),bound=finish(0x395054,'hide'),storm=finish(0x4e666b,'forged');
 const touch=finish(0x9b815d,'bronze');
 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,last=(u,v,d)=>patrolLast(u,v,side,d),shaft=(u,v,d)=>patrolShaft(u,v,L,leg.shin,side,d);
  clothFrames.push(patrolLeather(leg,L,side,seal).frame);
  // A closely fitted feather welt follows the asymmetric last,
  // with ground contacts at heel and forepart and a shallow lifted waist.
  const rim=(u,v)=>{
   const [x,y,z]=last(u,0,.0011+.0016*S(Math.PI*v));
   const arch=.0058*bell(z-.045,.032),toe=.0064*smooth(z,.125,.145);
   return [x,mix(y,PATROL_SOLE+arch+toe,v),z];
  };
  surface(leg.foot,outsole,rim,64,8).name='Night Heron patrol / shaped heel and waist welt';
  surface(leg.foot,outsole,(u,v)=>{
   const [x,y,z]=rim(1-u,1);return [x*v,mix(-.0652,y,v),mix(.041,z,v)];
  },64,10).name='Night Heron patrol / closed soles';
  strip(leg.foot,bound,line(u=>rim(u,.33),65),.00084);
  // Rounded cap dips over the medial ball and ends well below the
  // moving ankle, rather than stacking large bands across the instep.
  const cap=(u,v)=>last(.5+(u-.5)*(.46-.040*v),.024+(.475-.301*(2*u-1)**2)*v,.00182);
  surface(leg.foot,toeHide,cap,36,19).name='Night Heron patrol / stitched toe facing';
  strip(leg.foot,creaseHide,line(u=>cap(u,.985),41),.00122);
  // One tapered greave and a soft hem turnback, with room left to
  // flex below it. Both follow the cloth-shaped shaft cross-section.
  const guard=(u,v)=>{
   const q=2*u-1,w=.278+.082*S(Math.PI*v)-.064*v;
   const y=.286+.566*v+.11*q*q-.043*side*q*v;
   const lift=.0014+.0049*(1-q*q)*S(Math.PI*v)**.61;
   return shaft(.5+q*w*.5-.020*side*v,y,lift);
  };
  surface(leg.lower,storm,guard,30,27).name='Night Heron patrol / thin forged shin guard';
  for(const u of [.007,.993])strip(leg.lower,creaseHide,line(v=>guard(u,v),28),.00105);
  for(const v of [.12,.84]){
   const [x,y,z]=guard(side>0?.87:.13,v);
   ball(leg.lower,touch,x,y,z+.0017,.0028,.0028,.00175);
  }
  surface(leg.lower,creaseHide,(u,v)=>shaft(u,.922+.077*v,.0016+.0006*S(Math.PI*v)),61,8).name='Night Heron patrol / sewn collar turnback';
  strip(leg.lower,bound,line(u=>shaft(u,.992,.0020),64),.00094);
 }
}

export function fitStirrupBoots({legs,L,clothFrames},{surface,strip}){
 const wax=finish(0x433b34,'waxed'),shoe=finish(0x372e27,'hide'),sole=finish(0x211c18,'hide'),band=finish(0x66503a,'hide');
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1,shaft=(u,v,d=0)=>patrolShaft(u,v,L,leg.shin,s,d,true),last=(u,v,d=0)=>patrolLast(u,v,s,d);
  clothFrames.push(patrolLeather(leg,L,s,wax,true).frame);
  const make=(parent,name,mat,p,U=44,V=22)=>{const o=surface(parent,mat,p,U,V);o.name='Graystep stirrup / '+name;return o;};
  const bottom=(u,v)=>{
   const [x,y,z]=last(u,0,.0012+.00085*S(Math.PI*v));
   return [x,mix(y,PATROL_SOLE+.0048*bell(z-.045,.031)+.0059*smooth(z,.122,.142),v),z];
  };
  make(leg.foot,'low sealed sole',sole,bottom,64,11);
  make(leg.foot,'closed heel and toe',sole,(u,v)=>{const [x,y,z]=bottom(1-u,1);return [x*v,mix(-.068,y,v),mix(.041,z,v)];},64,11);
  const facing=(u,v)=>last(.5+(u-.5)*(.47-.038*v),.04+.45*v-.18*(2*u-1)**2*v,.0011);
  make(leg.foot,'thin stitched toe',shoe,facing,36,20);
  strip(leg.foot,band,line(u=>facing(u,.987),42),.00081);
  make(leg.lower,'short narrow rolled collar',band,(u,v)=>shaft(u,.89+.105*v,.0014),64,10);
  // A close instep band, with no rigid ankle block. The curved
  // heel and entire lower loop ride the foot pivot with the sole.
  const ride=(u,v)=>{
   const a=(u-.5)*TAU,r=Math.cos(a),z=.031+.019*v-.007*S(a)*s;
   return [(.044+.006*v)*S(a),-.027+.045*r+.006*(1-r*r),z];
  };
  make(leg.foot,'shaped instep stirrup loop',band,ride,56,12);
  strip(leg.foot,shoe,line(u=>ride(u,.968),50),.00076);
 }
}
