import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
export const LUNE_RAGLAN='star-archivist-bias-raglan';
export const LUNE_WRAP='star-archivist-lune-wrap';
export const CINDER_LEDGER='star-archivist-cinder-ledger';
export const LEDGER_WOOL=0x25232c;
const {sin,cos,PI}=Math,TAU=2*PI,mix=T.MathUtils.lerp;
export function fitCinderLedger({spine,b,L,arms,legs,pattern,clothFrames},{surface,strip,ball,fit},wrap=false){
 const bias=wrap==='raglan';
 const wool=finish(bias?0x302d39:LEDGER_WOOL,bias?'linen':'wool'),twill=finish(0x38313c,'linen'),ember=finish(0x894e35,'silk'),selvedge=finish(0xa8795e,'silk');
 const wrapShell=finish(0x4e4e61,'linen'),wrapInside=finish(0x6f514c,'silk'),wrapBorder=finish(0x837365,'linen');
 const bronze=finish(0xa89068,'bronze'),hose=finish(0x34353c,'wool'),edge=finish(0x584052,'velvet');
 const shell=fittedFieldShell(L,b,pattern,.078,{chestBridge:true});
 const panel=(p,m,label,fn,a,v)=>{const mesh=surface(p,m,fn,a,v);mesh.name='Cinder Ledger / '+label;return mesh;};
 const path=(fn,n=59)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const stitch=(p,m,fn)=>sew(p,m,path(fn),{pitch:.0068,length:.0025,width:.00056,lift:.00105});
 const round=(u,v,e=0)=>{
  const t=(u-.5)*TAU,c=cos(t),s=sin(t),f=Math.max(0,c);
  const [x,y,z]=shell(u,.112+.888*v-((bias?.071:.108)*f**6+(bias?.128:.061)*s**6)*v**6);
  const d=(bias?.0029:.0041)+e+.0011*cos(4.8*t+4*v)*sin(PI*v)**2;
  return[x+d*s,y,z+d*c];
 };
 panel(spine,wool,'set-in fitted upper coat',round,96,54);
 const inner=(u,v,d=0)=>{
  const width=.037+.103*v**1.77,center=.487+.041*v+.012*sin(PI*v);
  return round(center+(u-.5)*2*width,.18+.798*v,d+.0032+(1-(2*u-1)**2)*.0011*sin(PI*v));
 };
 panel(spine,ember,'slanted burnt sienna facing',inner,41,52);
 for(const side of [-1,1]){
  const roll=(u,v,d=0)=>inner(.5+side*(.43+(.040+.047*sin(PI*v))*(2*u-1)),.07+.93*v,d+.0014+.0041*sin(PI*u)*sin(PI*v));
  panel(spine,twill,'bound and rolled lapel',roll,25,52);
  stitch(spine,selvedge,v=>roll(.23,v,.0011));
  const dart=v=>round(.5+side*(.148-.019*sin(PI*v)+.027*v),.13+.68*v,.0014);
  stitch(spine,edge,dart);
 }
 for(const v of [.09,.190,.290,.39]){
  const [x,y,z]=inner(.55,v,.0057);
  ball(spine,bronze,x,y,z,.0036,.0035,.0017);
  strip(spine,edge,path(u=>inner(.19+.38*u,v-.013*u,.0042),16),.00112);
 }
 for(const arm of arms){
  const cuff=(u,v,d=0)=>{const a=(u-.5)*TAU,y=(-.217+.039*v+.005*cos(a)*v)*L,[rx,rz,z,x]=ringAt(arm.forearm,y);
   const e=.0026+d+.0011*sin(PI*v);return[x+(rx+e)*sin(a),y,z+(rz+e)*cos(a)];};
  panel(arm.fore,ember,'warm folded cuff',cuff,46,18);stitch(arm.fore,selvedge,u=>cuff(u,.23,.0011));
 }
 const wa=(u,v,d=0)=>round(u,.109+.105*v+.019*cos((u-.5)*TAU),d+.0037+.0009*sin(PI*v));
 panel(spine,twill,'shaped waist cinch and tail seam',wa,88,18);
 for(const v of [.13,.79])stitch(spine,edge,u=>wa(u,v,.0010));
 const seat=(u,v)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=Math.max(0,c);
  const rx=b.hip-.011,rz=.114*b.depth+.010;
  const thigh=1/Math.hypot(s/rx,c/rz),top=round(u,.142,.0038);
  const frontClear=1.-.59*T.MathUtils.smoothstep(front,.37,.98);
  const tooth=.0020*sin(10*a+2*v)*sin(PI*v);
  const q=.5+.5*sin((v-.5)*PI);const d=(.0012+.002*sin(PI*v))*frontClear;
  return[T.MathUtils.lerp((thigh+tooth)*s,top[0],q)+d*s,
   T.MathUtils.lerp(-(.098+.014*front)*L,top[1]+.0005,v),
   T.MathUtils.lerp(.015+(thigh+tooth)*c,top[2],q)+d*c];
 };
 panel(spine,hose,'continuous trouser waist and seat',seat,88,34);
 const overlap=(u,v,d=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=Math.max(0,c),reverse=Math.max(0,-c);
  const turnout=.0097*front*(.41+.59*cos(a-.58)**2)*(1-v)**2;
  const [x,y,z]=wa(u,.045+.857*v,.00146+d);
  const r=.00088*sin(PI*v);
  return[x+s*r,y-(turnout+.006*reverse)*L,z+c*r];
 };
 panel(spine,twill,'turned fitted belt edge',overlap,92,20);
 stitch(spine,selvedge,u=>overlap(u,.155,.0013));
 for(const l of legs)clothFrames.push(fitTrouserLeg(hose,l,L,fit(l.thigh,.008,.010),fit(l.shin,.008,.009)));
 const N=96,H=48,clearance=new Float32Array(N*H),inv=new T.Matrix4(),mx=new T.Matrix4(),pt=new T.Vector3();
 const angle=a=>((a/TAU%1+1)%1)*N;
 const cellY=y=>T.MathUtils.clamp((.084-y/L)/.49*(H-1),0,H-1);
 const support=(a,y)=>{
  const q=angle(a),x=Math.floor(q),h=cellY(y),j=Math.floor(h),j2=Math.min(H-1,j+1),x2=(x+1)%N;
  return T.MathUtils.lerp(T.MathUtils.lerp(clearance[j*N+x],clearance[j*N+x2],q-x),T.MathUtils.lerp(clearance[j2*N+x],clearance[j2*N+x2],q-x),h-j);
 };
 clothFrames.push(()=>{
  clearance.fill(0);spine.updateWorldMatrix(true,false);inv.copy(spine.matrixWorld).invert();
  for(const leg of legs){
   const mesh=leg.upper.getObjectByName('sewn trouser leg');mesh.updateWorldMatrix(true,false);mx.multiplyMatrices(inv,mesh.matrixWorld);
   const points=mesh.geometry.attributes.position;
   for(let i=0;i<points.count;i++){
    pt.fromBufferAttribute(points,i).applyMatrix4(mx);if(pt.y>.084*L||pt.y<-.405*L)continue;
    const a=Math.round(angle(Math.atan2(pt.x,pt.z-.015))),j=Math.round(cellY(pt.y)),r=Math.hypot(pt.x,pt.z-.015)+.0057;
    for(let dy=-2;dy<=2;dy++)if(j+dy>=0&&j+dy<H)for(let dx=-2;dx<=2;dx++){
     const id=(j+dy)*N+(a+dx+N)%N;clearance[id]=Math.max(clearance[id],r);
    }
   }
  }
 });
 for(const side of [-1,1]){
  const point=(u,v,layer=0)=>{
   const q=2*u-1;
   if(wrap){
    // A true open centre and back split. The overlap is in vertical
    // cloth layers at the side seam, never a solid torus across the legs.
    const tuck=side>0?-.13:.08;
    const topAngle=side*mix(.135+tuck,PI-.12,u),a=topAngle+side*(.16*(1-u)**2-.06*u)*v;
    const [x,y,z]=wa((.5+topAngle/TAU+1)%1,.105);
    const bend=T.MathUtils.smoothstep(v,0,.67);
    const fold=(.0037*cos(TAU*2.5*u+v*.75)+.0025*sin(12*u-3*v))*sin(PI*v*.78);
    const r=.156+.022*v+.006*v*v+fold+layer;
    const centre=sin(PI*u)**1.62,drop=L*((side>0?.265:.212)+.073*centre-.060*q*(side>0?1:-1));
    return [mix(x,r*sin(a),bend),y-drop*v-.0032*(1-v)**4,mix(z,.015+r*cos(a),bend)];
   }
   // Anchor at a rear yoke, outside the normal forward/back hand corridor.
   // The lap stays on the rear. Front is trousers and a short tailored hem.
   const edge=.041+.092*v,spread=.653+.202*v;
   const a=side*(PI-(edge+spread*(.5+.5*q)));
   const neck=side*(PI-(.032+.668*u));
   const [x,y,z]=wa((.5+neck/TAU+1)%1,.160);
   const f=v*v*(3-2*v),fold=(.0081*cos(q*7.3+v)+.0022*sin(q*10.8+v*2))*sin(PI*v*.86);
   const radius=.152+.028*v+.013*v*v+fold+layer;
   const drop=L*(.386+.087*(1-q*q)+(.040+.011*side)*q);
   return [T.MathUtils.lerp(x,radius*sin(a),f),y-.0045*(1-v)**3-drop*v,
    T.MathUtils.lerp(z,.015+radius*cos(a),f)];
  };
  const simParts=[];
  function part(m,n,f,r,min=0,max=1){const g=panel(spine,m,n,(u,v)=>point(u,min+(max-min)*v,f),39,r).geometry,P=g.attributes.position;simParts.push([g,Float32Array.from(P.array),r,min,max,f]);}
  part(wrap?wrapShell:wool,wrap?'tailored open wrap leaf':'independent split coat leaf',.0,34);
  part(wrap?wrapInside:ember,wrap?'dark turned lining':'turned sienna underside',-.0018,34);
  part(wrap?wrapBorder:edge,'bound hem',.0018,7,.942,1);
  clothFrames.push((phase,walk)=>{
   const rhythm=sin(6.1*phase+side*.83),breathe=sin(phase*1.39+side);
   for(const [g,p,last,min,max,layer] of simParts){
    const dst=g.attributes.position;
    for(let j=0;j<dst.count;j++){
     const i=j*3,t=min+(max-min)*Math.floor(j/40)/last,pinned=t*t;
     const swing=(walk?.023*rhythm:.007*breathe)*pinned;
     const x=p[i]+side*swing*.31,y=p[i+1]+Math.abs(swing)*.32,z=p[i+2]-(wrap?0:walk?.017:.006)*pinned+swing*.64;
     const actual=Math.hypot(x,z-.015),a=Math.atan2(x,z-.015),bump=Math.max(0,support(a,y)+(wrap?layer*1.1:0)-actual)*T.MathUtils.smoothstep(t,.015,.16);
     dst.setXYZ(j,x+bump*sin(a),y,z+bump*cos(a));
    }
    dst.needsUpdate=true;g.computeVertexNormals();
   }
  });
 }
}
