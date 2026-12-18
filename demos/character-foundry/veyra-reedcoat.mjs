// Veyra wears a bias-cut coat rather than the Choir's rigid gorget.
import {finish} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {Vector3} from 'three';
export function veyraReedcoat({spine,b,L,arms,legs,kit,clothFrames,at:fitAt,base},{surface,strip,ball,fit,follow}){
 const wool=finish(0x294849,'wool'),silk=finish(0x587173,'silk'),ink=finish(0x232b33,'velvet'),edge=finish(0xb09b7b,'bronze');
 const at=(u,v,d=0)=>{
  const a=(u-.5)*2*Math.PI,r=Math.max(0,-Math.cos(a)),s=Math.abs(Math.sin(a));
  return fitAt(u,v,d+.029*(.88*r+.64*s**3)*Math.exp(-((v-.024)**2)/.029));
 };
 const pts=(f,n=56)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 surface(spine,wool,at,92,42).name='Veyra / petrol brushed twill';
 // The fitted sleeve is owned by the single skinned anatomical surface.
 // A soft standing collar: flares only at the back neck, never out onto the shoulder.
 const collar=(u,v)=>{
  const a=(u-.5)*2*Math.PI,s=Math.sin(a),c=Math.cos(a),t=at(u,.966);
  const q=[.054*s,(.392-.026*c)*L,.007+(.052-.009*Math.max(0,-c))*c];
  return t.map((x,i)=>x*(1-v)+q[i]*v);};
 surface(spine,wool,collar,88,20);
 strip(spine,silk,pts(u=>collar(u,.994),94),.0015);
 // Diagonal silk overlap is cut on the garment surface; bias tape and small toggles, not plates.
 const pl=(u,v,d=0)=>at(.473+.163*(1-v)**1.5+(u-.5)*(.018+.037*v),.02+.959*v,.0026+d);
 surface(spine,silk,pl,22,62);
 strip(spine,edge,pts(v=>pl(.03,v,.0009)),.0008);
 for(const v of [.39,.54,.69]){const q=pl(.39,v,.0015);ball(spine,edge,...q,.0046,.0019,.002);}
 // Inverted pleats open below the high hip; the curved front rises over the leading thigh.
 const skirt=(u,v,d=0)=>{
  const a=(u-.5)*2*Math.PI,s=Math.sin(a),c=Math.cos(a),rear=Math.max(-c,0),front=Math.max(c,0),p=at(u,.022),w=v*(.34+v*(2.32-1.66*v));
  const fold=.006*v**1.7*Math.cos(12*a+.4*v),lift=.018*Math.sin(Math.PI*v)**.65+d;
  const rx=b.hip+.026+.027*v+fold,rz=.160+.025*v+fold;
  const rise=Math.sin(Math.PI*v)**.74, sideSeat=rise*(.40+.60*s*s);
  const rearEase=.022*rear**2*Math.exp(-((v-.224)**2)/.014)*Math.sin(Math.min(1,v/.12)*Math.PI*.5);
  return [p[0]*(1-w)+(rx*s)*w+s*(lift+.021*sideSeat),(1-v)*p[1]+v*L*(-.190+.078*front**2-.028*s+.014*Math.sin(2*a)),p[2]*(1-w)+(.012+rz*c)*w+c*(lift+.033*rear*rise+.008*sideSeat+rearEase)];};
 surface(spine,wool,skirt,120,40);
 // Continue the diagonal front overlap into the skirt instead of
 // severing it at the waist. An off-grain inset follows the right thigh.
 const bias=(u,v,d=0)=>skirt(.634+.075*v+.021*Math.sin(Math.PI*v)+(u-.5)*(.023+.066*v),v,.0024+d);
 surface(spine,silk,bias,21,42).name='Nacre / bias-cut silk continuation';
 strip(spine,edge,pts(v=>bias(.04,v,.0006)),.0007);

 surface(spine,silk,(u,v)=>skirt(u,.958+.040*v,.0015),120,6);
 for(const side of [-1,1]){
  const g=(u,v)=>skirt(.5+side*(.16+.035*v+(u-.5)*.074*v**1.45),v,.0016);
  surface(spine,ink,g,17,49);strip(spine,silk,pts(v=>g(.03,v)),.0009);
 }
 for(const [i,l] of legs.entries()){
  const th=fit(l.thigh,.005,.006),sh=fit(l.shin,.002,.003);clothFrames.push(fitTrouserLeg(ink,l,L,th,sh));
  const side=i?1:-1;
  // The outside panel is sewn to the hip, not parented to the thigh.
  // The split widens below the two seam anchors; a delayed wave and
  // the rear envelope of the swinging thigh shape the hanging cloth.
  const wp=new Vector3(),knee=new Vector3();
  let clearance=0,phase=0,walk=false;
  const panel=(u,v,d=0)=>{
   const a=side>0?.995-.193*u:.005+.193*u;
   const [x,y,z]=skirt(a,.65,.002);
   // Asymmetric swallowtail: long right-hand train and shorter left vent.
   // Anchor both to the hip; the long free end trails each direction change.
   const drop=v*v*(3-2*v),g=Math.min(1,v*1.7);
   const train=side>0?1:.57, tip=(1-u)**.77;
   const lag=walk?Math.sin(phase-1.65*v+side*.51):0;
   const fan=drop*train*(.018+.014*lag)*Math.sin(Math.PI*u);
   const fold=(Math.cosh((u-.48)*2.25)-1)*.023;
   const scallop=.013*Math.cos(Math.PI*(u-.24));
   const sway=walk?.013*Math.sin(phase-1.3*v+side*.4):.002*Math.sin(phase*.45+side);
   const gather=Math.sin(Math.PI*u)*(.004+.006*v)*Math.sin(6*Math.PI*u+.9*v+.35*lag*v);
   return [x+side*(drop*(.038*(1-u)**2-.023*u)+fan)+sway*drop,
    y-v*L*(.130+train*(.153*tip+.035)+scallop),
    z-(.010+fold+gather+d)*g-drop*(.023+clearance+.016*train*v*tip)];
  };
  const layers=[[surface(spine,wool,panel,44,28),44,28,panel],
   [surface(spine,silk,(u,v)=>panel(u,.961+.037*v,.0015),44,6),44,6,(u,v)=>panel(u,.961+.037*v,.0015)],
   [surface(spine,silk,(u,v)=>panel(.021*u,.43+.57*v,.0017),5,28),5,28,(u,v)=>panel(.021*u,.43+.57*v,.0017)]];
  clothFrames.push((t,moving)=>{
   phase=t;walk=moving;spine.updateWorldMatrix(true,false);l.upper.updateWorldMatrix(true,false);
   wp.set(0,-.35*L,0);l.upper.localToWorld(wp);spine.worldToLocal(knee.copy(wp));
   clearance=Math.max(0,Math.min(.093,-knee.z-.018));
   for(const [mesh,C,R,shape] of layers){
    const a=mesh.geometry.attributes.position;
    for(let j=0;j<=R;j++)for(let k=0;k<=C;k++)a.setXYZ(j*(C+1)+k,...shape(k/C,j/R));
    a.needsUpdate=true;mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere();
   }
  });
 }
}
