import {inkpetalLag} from './nari-cloth-motion.mjs';
import * as T from 'three';
import {ringAt} from './garment-cuff.mjs';
import {anchorWeave} from './garment-finish.mjs';

export function panelFollow(y,L,carry=.63){
 const end=T.MathUtils.smoothstep(-y,.04*L,.52*L);
 return .055+carry*end;
}

// A light trailing fabric relaxes down from the hip and leaves the
// foot behind a step. The phase model is deterministic when scrubbing.
function driftCoefficients(side,rear,phase,walk,L,profile){
 if(!walk)return {release:0,delay:0,lift:0,sweep:0,flare:0};
 const stride=phase-side*Math.PI*.5+(rear?.57:.31);
 const drag=Math.sin(stride-.42),lag=Math.sin(stride-.83);
 if(profile==='vent'){
  const opening=rear?Math.max(0,Math.sin(stride-.20)):0;
  return {release:rear?.32:.11,delay:.025*lag-.010*drag,
   lift:(.003+.010*opening)*L,sweep:side*.018*L*opening,flare:.008*L*opening};
 }
 if(profile==='silk'){
  const flutter=Math.sin(2*stride-.47);
  return {release:rear?.35:.22,delay:.064*lag-.023*drag+.018*flutter,
   lift:(.004+.006*drag**2)*L,sweep:.0096*L*(lag+.24*flutter),flare:.0082*L*flutter};
 }
 return {release:rear?.28:.16,delay:.051*lag-.026*drag,lift:(.005+.005*drag**2)*L,sweep:0,flare:0};
}
function hemWeight(y,L){
 const weight=T.MathUtils.smoothstep(-y,.137*L,.483*L);
 return weight*weight;
}
export function weightedHem(y,L,side,rear,phase,walk,profile){
 const {release,delay,lift,sweep,flare}=driftCoefficients(side,rear,phase,walk,L,profile);
 const h=hemWeight(y,L);
 const moved=h>0?{release:h*release,delay:h*delay,lift:h*Math.sqrt(h)*lift}:{release:0,delay:0,lift:0};
 return profile==='silk'||profile==='vent'?{...moved,sweep:h>0?h*sweep:0,flare:h>0?h*flare:0}:moved;
}

// Depth correction against the fitted trousers, in the thigh's pose
// space. Smoothly go to zero at the sewn edge and the envelope's side.
export function layerClearance(x,y,z,rings,sign,L){
 const weight=T.MathUtils.smoothstep(-y,.046*L,.090*L)*
   (1-T.MathUtils.smoothstep(-y,-rings[0][0]-.012*L,-rings[0][0]+.019*L));
 if(weight<=0)return 0;
 const [rx,rz,cz,cx]=ringAt(rings,y);
 const t=Math.abs(x-cx)/(rx+.006);
 if(t>=1)return 0;
 const limit=(rz+.006)*Math.sqrt(Math.max(0,1-t*t));
 const taper=1-T.MathUtils.smoothstep(t,.83,1);
 return sign*Math.min(.069,Math.max(0,limit-sign*(z-cz)))*weight*taper;
}

// The coat is sewn at the hip. The thigh carries the loose panel
// farther down, but cannot kick the entire skirt as a rigid plate.
export function hangPanel(cloth,leg,L,side,rear,carry=.63,rings=null,weighted=false){
 const rest=new WeakMap(),point=new T.Vector3(),euler=new T.Euler(0,0,0,'ZXY');
 const local=new T.Vector3(),pose=new T.Quaternion(),intoLeg=new T.Quaternion();
 let last='';
 return (phase,walk)=>{
  const a=leg.rotation.x,b=leg.rotation.z,stamp=[a,b,phase,walk].map(v=>Math.round(Number(v)*900)).join('/');
  if(last===stamp)return;last=stamp;
  const sign=rear?-1:1;
  if(rings){pose.copy(leg.quaternion);intoLeg.copy(pose).invert();}
  const lag=Math.sin(phase-side*1.42+(rear?.41:-.31)),bias=walk?.024:.010;
  const drift=weighted&&walk?driftCoefficients(side,rear,phase,walk,L,weighted):null;
  cloth.traverse(mesh=>{
   if(!mesh.isMesh)return;
   const g=mesh.geometry,p=g.attributes.position,n=g.attributes.normal;
   let saved=rest.get(g);
   if(!saved){saved={positions:Float32Array.from(p.array),normals:Float32Array.from(n.array)};rest.set(g,saved);anchorWeave(mesh,saved.positions);}
   for(let j=0;j<p.count;j++){
    const i=j*3,y=saved.positions[i+1],w=panelFollow(y,L,carry),hang=(w-.055)/carry;
    const h=drift?hemWeight(y,L):0;
    const tailored=weighted==='inkpetal'?inkpetalLag(phase,side,rear,-y,L,walk):null;
    euler.set(tailored?tailored.carry*a+tailored.lag:w*a*(1-h*(drift?.release??0))+lag*bias*hang+h*(drift?.delay??0),
     0,tailored?tailored.carry*b:w*b+side*.009*lag*hang,'ZXY');
    point.fromArray(saved.positions,i).applyEuler(euler);
    if(tailored){point.x+=tailored.sway;point.y+=tailored.lift;point.z+=sign*tailored.flare;}
    else point.z+=sign*.0042*hang*Math.abs(lag);
    if(h>0&&!tailored){
     point.y+=h*Math.sqrt(h)*drift.lift;
     if(weighted==='silk'||weighted==='vent'){
      const free=weighted==='vent'?T.MathUtils.smoothstep(-side*saved.positions[i],-.071*L,.129*L):T.MathUtils.smoothstep(Math.abs(saved.positions[i]),.032*L,.142*L);
      point.x+=h*drift.sweep*free;
      point.z+=sign*h*drift.flare*free;
     }
    }
    if(rings){
     local.copy(point).applyQuaternion(intoLeg);
     local.z+=layerClearance(local.x,local.y,local.z,rings,sign,L);
     point.copy(local.applyQuaternion(pose));
    }
    point.toArray(p.array,i);
    point.fromArray(saved.normals,i).applyEuler(euler).toArray(n.array,i);
   }
   p.needsUpdate=true;n.needsUpdate=true;if(rings)g.computeVertexNormals();g.computeBoundingSphere();
  });
 };
}

// A short mantle is sewn at the neckline, with its unsupported edge
// trailing the torso. Keep its weave coordinates and sewn border aligned.
export function mantleFall(y,neck,drop){
 const t=T.MathUtils.smoothstep((neck-y)/drop,.29,1);
 return t*t;
}
export function mantleDrift(phase,walk,profile='silk'){
 if(profile==='hood')return {
  pulse:walk?.69*Math.sin(phase-1.16):.16*Math.sin(phase*.35),
  shake:walk?.32*Math.sin(2*phase-1.06):0,
  spread:.58, pitch:walk?.58+.31*Math.cos(phase-1.09):.51
 };
 return {pulse:walk?Math.sin(phase-.62):.23*Math.sin(phase*.41),
  shake:walk?Math.sin(2*phase-.31):0,spread:1,pitch:0};
}
export function hangMantle(group,neck,drop,L,profile){
 const mounts=[];
 for(const mesh of group.children){
  const g=mesh.geometry,p=g?.attributes.position;
  if(!mesh.isMesh||!p?.count)continue;
  const xyz=Float32Array.from(p.array),weights=new Float32Array(p.count);
  for(let i=0;i<p.count;i++)weights[i]=mantleFall(xyz[i*3+1],neck,drop);
  anchorWeave(mesh,xyz);
  mounts.push({g,p,xyz,weights});
 }
 let prior='';
 return (phase,walk)=>{
  const stamp=Math.round(phase*800)+':'+walk;
  if(prior===stamp)return;prior=stamp;
  const {pulse,shake,spread,pitch}=mantleDrift(phase,walk,profile);
  for(const {g,p,xyz,weights} of mounts){
   for(let i=0;i<p.count;i++){
    const j=i*3,w=weights[i],x=xyz[j],y=xyz[j+1],z=xyz[j+2];
    const sign=Math.sign(x),rear=Math.max(0,Math.min(1,(.038-z)/(.13*L)));
    const bias=.0028*L*(1+.57*pulse*sign+.22*shake)*w;
    p.array[j]=x+w*.0048*L*pulse*spread+sign*bias*(1-.58*rear)*spread;
    p.array[j+1]=y+w*L*(.0054*pulse*sign+.0027*shake-.0055*pitch*rear*w);
    p.array[j+2]=z-bias*rear*(.99+.34*rear)-.0047*L*pitch*w*w*rear;
   }
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
 };
}

// Linen sash tails share a fixed knot but differ in length and response.
// Rotate near the free end around the knot rather than stretching the strip.
export function ribbonSway(phase,walk,side){
 if(!walk)return {roll:.014*Math.sin(phase*.47+side),pitch:.017+.012*Math.cos(phase*.39-side)};
 const f=phase-side*.53;
 return {roll:.17*Math.sin(f-.82)+.046*Math.sin(2*f),
  pitch:.12+.078*Math.cos(f-.58)+.034*Math.sin(2*f-.49)};
}
export function hangRibbon(group,knot,len,side,readMotion=ribbonSway){
 const mounts=[];
 for(const mesh of group.children){
  const g=mesh.geometry,p=g?.attributes.position;
  if(!mesh.isMesh||!p?.count)continue;
  const xyz=Float32Array.from(p.array),weights=new Float32Array(p.count);
  for(let i=0;i<p.count;i++)weights[i]=T.MathUtils.smoothstep((knot[1]-xyz[i*3+1])/len,.13,1);
  anchorWeave(mesh,xyz);mounts.push({g,p,xyz,weights});
 }
 const point=new T.Vector3(),euler=new T.Euler(0,0,0,'ZXY'),pin=new T.Vector3(...knot);
 let prior='';
 return (phase,walk)=>{
  const stamp=Math.round(phase*800)+':'+walk;
  if(prior===stamp)return;prior=stamp;
  const motion=readMotion(phase,walk,side);
  for(const {g,p,xyz,weights} of mounts){
   for(let i=0;i<p.count;i++){
    const j=i*3,w=weights[i];
    point.fromArray(xyz,j).sub(pin);
    euler.set(-motion.pitch*w,0,motion.roll*w,'ZXY');
    point.applyEuler(euler).add(pin).toArray(p.array,j);
   }
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
 };
}


// Broad cloth released below a fixed belt attachment. The forward
// thigh provides clearance while a smaller delayed swing adds weight.
export function tabardMotion(phase,walk,leftPitch=0,rightPitch=0){
 const reach=Math.max(0,-leftPitch,-rightPitch);
 return {roll:walk?.073*Math.sin(phase-.72):.011*Math.sin(phase*.42),
  pitch:.015+Math.min(.23,.64*reach)+(walk?.020*(1+Math.cos(2*phase-.72)):.007*Math.cos(phase*.36))};
}
export function hangTabard(group,pin,length,legs){
 return hangRibbon(group,pin,length,0,(p,w)=>tabardMotion(p,w,legs[0].upper.rotation.x,legs[1].upper.rotation.x));
}


// Lames hang from a rivet near their top. Only the lower lip moves;
// the carrier and the attachment point stay on the riding jacket.
export function lamellaSettle(phase,walk,index){
 const depth=(3-index)/3;
 const inhale=Math.sin(phase*.34+.28*index);
 return walk?depth*(.021+.018*Math.sin(phase-.58*index)+.010*Math.sin(2*phase-.29*index)):
  depth*(.004+.003*inhale);
}

// Upper leather wrinkles at the ball of the foot. The sole, stitched
// welt and lower contact line are outside of the deformation field.
export function vampFlex(y,z,pitch){
 const top=T.MathUtils.smoothstep(y,-.049,-.020);
 const ball=Math.exp(-(((z-.103)/.039)**2));
 const bend=T.MathUtils.clamp(Math.abs(pitch),0,.52);
 return !top||!bend?0:top*ball*bend*(.010*Math.sin(107*(z-.064))+.0048*Math.sin(181*(z-.053)));
}
export function flexVamp(group,foot){
 const mounts=[];
 for(const mesh of group.children){
  const g=mesh.geometry,p=g?.attributes.position;
  if(!mesh.isMesh||!p?.count)continue;
  const xyz=Float32Array.from(p.array),shape=new Float32Array(p.count);
  for(let i=0;i<p.count;i++)shape[i]=vampFlex(xyz[i*3+1],xyz[i*3+2],.5)*2;
  anchorWeave(mesh,xyz);
  mounts.push({g,p,xyz,shape});
 }
 let prior;
 return ()=>{
  const bend=Math.min(.52,Math.abs(foot.rotation.x));
  const key=Math.round(bend*900);
  if(key===prior)return;prior=key;
  for(const {g,p,xyz,shape} of mounts){
   for(let i=0;i<p.count;i++)p.array[i*3+1]=xyz[i*3+1]+shape[i]*bend;
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
 };
}

// A sewn pocket keeps its perimeter still; only the loaded belly
// compresses and drops as the wearer transfers weight.
export function pocketWeight(u,v){
 const x=T.MathUtils.smoothstep(Math.min(u,1-u),.07,.34);
 const y=T.MathUtils.smoothstep(Math.min(v,1-v),.06,.31);
 return x*y;
}
export function flexPocket(group,left,right,bottom,top,L){
 const units=[];
 for(const mesh of group.children){
  const g=mesh.geometry,p=g?.attributes.position;
  if(!mesh.isMesh||!p?.count)continue;
  const coords=Float32Array.from(p.array),w=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){
   const u=(coords[i*3]+mesh.position.x-left)/(right-left);
   const v=(coords[i*3+1]+mesh.position.y-bottom)/(top-bottom);
   w[i]=pocketWeight(u,v);
  }
  anchorWeave(mesh,coords);units.push({p,g,coords,w});
 }
 let previous='';
 return (phase,walk)=>{
  const stamp=Math.round(phase*800)+':'+walk;
  if(stamp===previous)return;previous=stamp;
  const slump=walk?.0046+.0033*Math.cos(2*phase-.43):.0026+.0011*Math.sin(phase*.37);
  const strain=walk?.0029+.0023*Math.cos(2*phase-.98):.00195;
  for(const {g,p,coords,w} of units){
   for(let i=0;i<p.count;i++){
    const j=i*3;p.array[j+1]=coords[j+1]-L*w[i]*slump;p.array[j+2]=coords[j+2]+L*w[i]*strain;
   }
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
 };
}

// A court sash is held at both ends. Only its middle can ripple;
// the clasp, waist, binding and stitched insignia stay integrated.
export function stoleWeight(y,bottom,top){
 const u=T.MathUtils.clamp((y-bottom)/(top-bottom),0,1);
 return T.MathUtils.smoothstep(u,.09,.42)*(1-T.MathUtils.smoothstep(u,.64,.93));
}
export function hangStole(group,bottom,top,L){
 const meshes=[];
 for(const mesh of group.children){
  const g=mesh.geometry,p=g?.attributes.position;
  if(!mesh.isMesh||!p?.count)continue;
  const xyz=Float32Array.from(p.array),weights=new Float32Array(p.count);
  for(let i=0;i<p.count;i++)weights[i]=stoleWeight(xyz[i*3+1],bottom,top);
  anchorWeave(mesh,xyz);meshes.push({g,p,xyz,weights});
 }
 let prior='';
 return (phase,walk)=>{
  const stamp=Math.round(phase*800)+':'+walk;
  if(stamp===prior)return;prior=stamp;
  const turn=walk?Math.sin(phase-.69):.22*Math.sin(phase*.34),ripple=walk?.29*Math.sin(2*phase-.63):0;
  for(const {g,p,xyz,weights} of meshes){
   for(let i=0;i<p.count;i++){
    const j=i*3,w=weights[i],y=xyz[j+1];
    const wave=Math.cos(27*y/L+2.2*turn);
    p.array[j]=xyz[j]+.0058*L*turn*w;
    p.array[j+1]=y+.0034*L*ripple*w;
    p.array[j+2]=xyz[j+2]+.0028*L*w*(.57+.35*wave+.35*ripple);
   }
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
 };
}


// Oilcloth is pinned to the back neck and the riveted shoulders.
// Motion is confined to the released hem and follows its rest grain.
export function hangRainYoke(group,neck,span,weight=1){
 const release=[];
 for(const mesh of group.children){
  const geom=mesh.geometry,pos=geom?.attributes.position;
  if(!mesh.isMesh||!pos?.count)continue;
  const rest=Float32Array.from(pos.array);
  anchorWeave(mesh,rest);release.push({geom,pos,rest});
 }
 let stamp='';
 return (phase,walk)=>{
  const key=Math.round(phase*800)+':'+walk;
  if(stamp===key)return;stamp=key;
  const ease=weight*(walk?1:.38);
  for(const {geom,pos,rest} of release){
   for(let i=0;i<pos.count;i++){
    const j=i*3,x=rest[j],y=rest[j+1],z=rest[j+2];
    const w=T.MathUtils.smoothstep((neck-y)/span,.27,1.10)**1.55;
    const swing=Math.sin(phase+.28+12*x);
    const lift=ease*w*(.0021+.0022*swing);
    pos.array[j]=x+.0028*ease*w*Math.sin(phase-.22);
    pos.array[j+1]=y-.0012*ease*w*Math.cos(2*phase+.35);
    pos.array[j+2]=z-lift;
   }
   pos.needsUpdate=true;geom.computeVertexNormals();geom.computeBoundingSphere();
  }
 };
}
