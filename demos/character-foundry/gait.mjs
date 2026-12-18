// A preview stride in character-local space. The support foot moves at a
// constant speed relative to the pelvis, as it would on a treadmill.
const TAU=2*Math.PI,STANCE=.61,REACH=.124;
// Feet are not scaled with leg length, so support height is in
// world meters. Derived from the same fitted mesh/template as the rig.
export const soleHeight=(boots)=>boots?.072:.071;
export const standHeight=(L,boots)=>soleHeight(boots)+(.047+.393+.394)*L;
// Weight peaks over the support foot shortly before mid-stance.
export const gaitTransfer=(phase)=>Math.cos(phase-TAU*.285);
export const workStride=Object.freeze({reach:.127,duty:.661,lift:.050});
export const terraceStride=Object.freeze({reach:.139,duty:.654,lift:.057});
export const concertStride=Object.freeze({reach:.131,duty:.645,lift:.063});
// A courier's light, compact steps clear the trailing folds without a lunge.
export const meridianStride=Object.freeze({reach:.116,duty:.655,lift:.047});
export const stratosStride=Object.freeze({reach:.142,duty:.586,lift:.071});
export const duskCourierStride=Object.freeze({reach:.128,duty:.585,lift:.057});
export const heronPatrolStride=Object.freeze({reach:.153,duty:.667,lift:.050});
export const inkpetalStride=Object.freeze({reach:.138,duty:.595,lift:.069});
export function strideTarget(phase,side,L,floor,style){
 const span=style?.reach??REACH,duty=style?.duty??STANCE,lift=style?.lift??.084;
 const t=((phase/TAU+(side?0:.5))%1+1)%1;
 if(t<duty)return {z:(1-2*t/duty)*span*L,y:floor,lateral:0,pitch:0,stance:true};
 const u=(t-duty)/(1-duty),u2=u*u,h=u2*(3-2*u);
 const tangent=-2*span*(1-duty)/duty;
 return {z:(-span+2*span*h+tangent*(2*u*u2-3*u2+u))*L,
  y:floor+lift*L*Math.sin(Math.PI*u)**2,lateral:(side?1:-1)*.014*L*Math.sin(Math.PI*u)**2,pitch:.22*Math.sin(TAU*u)*Math.sin(Math.PI*u),stance:false};
}
export function solveLeg(y,z,L,lengths){
 const ay=(lengths?.[0]??.393)*L,az=.009,by=(lengths?.[1]??.394)*L,bz=.004,a=Math.hypot(ay,az),b=Math.hypot(by,bz);
 const d=Math.min(Math.hypot(y,z),a+b-.00001);
 // Negative lower rotation makes the shin trail behind a forward knee.
 const bend=-Math.acos(Math.min(1,Math.max(-1,(d*d-a*a-b*b)/(2*a*b))));
 const alpha=Math.atan2(az,ay),beta=Math.atan2(bz,by);
 const upper=Math.atan2(z,-y)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
 // A rotation about +X moves a downward-directed vector toward -Z.
 return {thigh:alpha-upper,shin:beta-alpha-bend};
}

// Roll the frontal knee plane about the hip only after solving the
// sagittal leg. This permits a lateral weight shift without dragging
// either foot or rolling a planted sole onto its edge.
export function solvePlantedLeg(x,y,z,L,lengths){
 const roll=Math.atan2(x,-y),vertical=-Math.hypot(x,y);
 return {...solveLeg(vertical,z,L,lengths),roll};
}

// A tall stride constrained by both actual foot targets, not a fixed
// lowering of the pelvis. The active support distance drives height
// continuously: lower at contact, higher when a planted foot is under load.
export function uprightSupportHeight(phase,L,floor,reach,weight,style,shaped){
 const length=Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004)-.0080*L;
 const limits=[0,1].map(i=>{
  const k=shaped?shaped(i):strideTarget(phase,i,L*reach,floor,style);
  const x=(k.lateral-weight)/reach,z=k.z/reach,y=(k.y-floor)/reach;
  return y+Math.sqrt(Math.max(.28*L*L,length*length-x*x-z*z));
 });
 // A smooth minimum prevents a hard height kink when support changes sides.
 const ease=.009*L,d=limits[0]-limits[1];
 return floor+.047*L+reach*((limits[0]+limits[1]-Math.sqrt(d*d+ease*ease))*.5);
}
