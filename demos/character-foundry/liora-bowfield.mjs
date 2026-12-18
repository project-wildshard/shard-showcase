import {finish,anchorWeave} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {ringAt} from './garment-cuff.mjs';
import {raglanCut} from './vesper-bias-raglan.mjs';
import {sew} from './sewn-stitch.mjs';

export const BOWFIELD='thornrunner-body-bowfield';
export const BOWFIELD_CLOTH=0x33534f;
const TAU=2*Math.PI,{sin,cos,PI}=Math;
const sm=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const points=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function bowfieldSleeveCut(x,y,z,arm,wrist,L){
 // Forearm bracer remains under the loose end rather than on a second
 // artificial shirt sleeve; shoulder and native cut share rig vertices.
 return Math.min(raglanCut(x,y,z,arm,wrist,L),(wrist+.154*L)*11);
}
function petalAnchor(top,u,side){
 const a=side*(.18+1.05*u),p=top(.5+a/TAU,.068,.00203);
 return [p[0],p[1],p[2],a];
}
export function bowfieldPetal(root,u,v,side,L,phase,walking,load){
 const [x,y,z,a]=root,outer=sm(u,.03,.44),round=sin(PI*u)**.75,free=v*v;
 const length=(.056+.076*round)*L*(side>0?1.0:.91);
 // Both leaves live on the front arc only. Thigh motion moves the
 // unsupported tip, never the waist stitches or the cropped back.
 const leash=1-Math.max(0,Math.min(.59,load*.80))*v*.35;
 const wave=(walking?.0064:.0022)*sin(phase*1.2-3.2*v+side*.8)*free;
 const cameraClearance=free*(.026+.012*round+.104*Math.max(0,-load));
 const fold=free*(.0024*sin(20*u+3*v)+.0035*cos(8*u-5*v));
 return [x+side*free*(.010+.008*outer)+fold*sin(a),
  y-length*v*leash+.0032*free*sin(TAU*u),z+cameraClearance+wave+fold*cos(a)];
}
export function fitBowfield({spine,b,L,arms,legs,pattern,clothFrames},{surface,strip,ball}){
 const teal=finish(BOWFIELD_CLOTH,'linen'),shadow=finish(0x2b4242,'wool'),lighter=finish(0x4f6760,'linen');
 const facing=finish(0x42443b,'linen'),lined=finish(0x806a52,'linen'),stitch=finish(0xb09773,'linen');
 const brass=finish(0x8c7960,'bronze'),binding=finish(0x42382d,'hide');
 const shell=fittedFieldShell(L,b,pattern,.016,{chestBridge:true});
 const top=(u,v,d=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=Math.max(0,c),back=Math.max(0,-c);
  const bottom=.346+.023*back+.010*cos(2*a);
  const neck=.949-.106*front**3-.056*back**2-.077*Math.abs(s)**3;
  const [x,y,z]=shell(u,bottom+(neck-bottom)*v);
  const fit= -.0080*(1-v)**4+.0011*sin(17*a+5*v)*sin(PI*v)**2;
  return [x+(fit+d)*s,y,z+(fit+d)*c];
 };
 for(const [a,b,m] of [[0,.179,teal],[.179,.276,shadow],[.276,.349,teal],[.349,.651,lighter],[.651,.724,teal],[.724,.821,shadow],[.821,1,teal]])
  surface(spine,m,(u,v)=>top(a+(b-a)*u,v),32,50).name='Bowfield / rubbed archery linen';
 for(const u of [.179,.276,.349,.651,.724,.821])sew(spine,stitch,points(65,v=>top(u,v,.00176)),{pitch:.0062,length:.0021,width:.00049,lift:.00037});
 const collar=(u,v)=>top(u,.950+.048*v,.00140+.00115*sin(PI*v));
 surface(spine,facing,collar,104,8).name='Bowfield / narrow rolled collar';
 strip(spine,lined,points(102,u=>collar(u,.77)),.00104);
 const hem=(u,v)=>top(u,.008+.042*v,.00127+.0012*sin(PI*v));
 surface(spine,facing,hem,97,8).name='Bowfield / cropped back turned hem';
 sew(spine,stitch,points(102,u=>hem(u,.72)),{pitch:.0073,length:.0023,width:.00045,lift:.00027});
 for(const side of [-1,1]){
  const dart=(u,v,d=0)=>top(.5+side*(.038+.050*v+.028*sin(PI*v*.78))+(u-.5)*(.018+.016*sin(PI*v)),.08+.85*v,.002+.00175*sin(PI*u)+d);
  surface(spine,shadow,dart,19,39).name='Bowfield / curved front dart';
  sew(spine,stitch,points(59,v=>dart(.84,v,.00075)),{pitch:.0065,length:.0021,width:.00042,lift:.00045});
  for(const v of [.35,.515,.68]){
   const [x,y,z]=dart(.51,v,.0017);ball(spine,brass,x,y,z,.0032,.0036,.0014);
  }

  const limb=legs[side>0?1:0],cols=43;
  const layers=[];
  for(const [name,mat,lo,hi,rows,edge] of [['front drop petal',side>0?teal:lighter,0,1,29,0],['returned front edge',lined,.944,1,8,.0013]]){
   const val=(u,v,phase,walking,load,root)=>{
    const p=bowfieldPetal(root,u,lo+(hi-lo)*v,side,L,phase,walking,load);
    p[2]+=edge;return p;
   };
   const root=points(cols+1,u=>petalAnchor(top,u,side));
   const mesh=surface(spine,mat,(u,v)=>val(u,v,0,false,0,petalAnchor(top,u,side)),cols,rows);
   mesh.name='Bowfield / '+name+' '+side;mesh.frustumCulled=false;
   const pos=mesh.geometry?.attributes.position;
   if(!pos)continue;
   anchorWeave(mesh,Float32Array.from(pos.array));layers.push({val,root,mesh,pos,rows});
  }
  clothFrames.push((phase,walk)=>{
   const swing=limb?.upper.rotation.x??0;
   for(const {val,root,mesh,pos,rows} of layers){
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++)pos.setXYZ(j*(cols+1)+i,...val(i/cols,j/rows,phase,walk,swing,root[i]));
    pos.needsUpdate=true;mesh.geometry.computeVertexNormals();
   }
  });
 }
 for(const arm of arms){
  const wrap=(u,v,d=0)=>{
   const a=TAU*u,y=(-.181+.058*v+.0030*cos(a)*arm.s)*L;
   const [rx,rz,z,x]=ringAt(arm.forearm,y),g=.0022+.0036*sin(PI*v)**.93+.0011*sin(6*a+2*v)**2;
   return [x+(rx+g+d)*sin(a),y,z+(rz+g+d)*cos(a)];
  };
  surface(arm.fore,teal,wrap,62,22).name='Bowfield / loose forearm sleeve turn';
  for(const [a,e] of [[.037,.17],[.82,.95]])surface(arm.fore,facing,(u,v)=>wrap(u,a+(e-a)*v,.0012),61,8);
  sew(arm.fore,stitch,points(67,u=>wrap(u,.12,.00152)),{pitch:.0058,length:.0020,width:.00055,lift:.00029});
  const [x,y,z]=wrap(.21,.54,.002);ball(arm.fore,brass,x,y,z,.0034,.0032,.00138);
 }
}
