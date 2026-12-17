// A preview stride in character-local space. The support foot moves at a
// constant speed relative to the pelvis, as it would on a treadmill.
const TAU=2*Math.PI,STANCE=.61,REACH=.124;
// Feet are not scaled with leg length, so support height is in
// world meters. Derived from the same fitted mesh/template as the rig.
export const soleHeight=(boots)=>boots?.072:.071;
export const standHeight=(L,boots)=>soleHeight(boots)+(.047+.393+.394)*L;
// Weight peaks over the support foot shortly before mid-stance.
export const gaitTransfer=(phase)=>Math.cos(phase-TAU*.285);
export function strideTarget(phase,side,L,floor){
 const t=((phase/TAU+(side?0:.5))%1+1)%1;
 if(t<STANCE)return {z:(1-2*t/STANCE)*REACH*L,y:floor,lateral:0,pitch:0,stance:true};
 const u=(t-STANCE)/(1-STANCE),u2=u*u,h=u2*(3-2*u);
 const tangent=-2*REACH*(1-STANCE)/STANCE;
 return {z:(-REACH+2*REACH*h+tangent*(2*u*u2-3*u2+u))*L,
  y:floor+.084*L*Math.sin(Math.PI*u)**2,lateral:(side?1:-1)*.014*L*Math.sin(Math.PI*u)**2,pitch:.22*Math.sin(TAU*u)*Math.sin(Math.PI*u),stance:false};
}
export function solveLeg(y,z,L){
 const ay=.393*L,az=.009,by=.394*L,bz=.004,a=Math.hypot(ay,az),b=Math.hypot(by,bz);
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
export function solvePlantedLeg(x,y,z,L){
 const roll=Math.atan2(x,-y),vertical=-Math.hypot(x,y);
 return {...solveLeg(vertical,z,L),roll};
}
