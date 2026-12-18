// Nacre's silver side-swept bob. Guide combs generate tapered elliptical locks;
// root underlay closes the scalp, while individual curves break the perimeter.
import * as T from 'three';
const pi=Math.PI,tau=2*pi,S=T.MathUtils.smoothstep,B=(x,w)=>Math.exp(-((x/w)**2)),C=Math.cos,F=Math.sin;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const angular=a=>Math.atan2(F(a),C(a));
const rootDyes=[0x201c26,0x342b28,0x4d342f,0x695044,0x343037];
const bodyDyes=[0x3d343b,0x605043,0x7d5446,0x9c8264,0x8c898b];
const endDyes =[0x534b52,0x76675d,0xa47863,0xbbac8d,0xa9a29a];
export function nacreSweep(head,hue=4,envelope=p=>p,ashfall=false){
 let state=465805016;
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const r0=new T.Color(ashfall&&hue===4?0x393840:rootDyes[hue]??rootDyes[4]),
  r1=new T.Color(ashfall&&hue===4?0x777779:bodyDyes[hue]??bodyDyes[4]),r2=new T.Color(ashfall&&hue===4?0xa0988f:endDyes[hue]??endDyes[4]);
 function pos(a,v,h=0,tail=0){
  a=angular(a);
  const abs=Math.abs(a),side=S(abs,.52,1.44),rear=S(abs,1.6,2.83);
  // In front, the part opens above the right brow. Its diagonal tuck
  // crosses the forehead short of the opposite eye.
  if(ashfall){
   // Crown and tips share one continuous comb field; the short occipital
   // nape rolls inward, while the long side releases beside the jaw.
   const jaw=B(a-1.15,.59),temple=B(a+1.36,.44);
   const front=.056+.015*B(a+.43,.31)-.029*B(a-.65,.47);
   const sideTip=-.044-.059*jaw+.028*temple+.019*rear+.0036*F(5*a);
   const bottom=front*(1-side)+sideTip*side+tail;
   const maxT=Math.acos(T.MathUtils.clamp((bottom-.031)/.104,-1,1)),t=v*maxT;
   const lean=Math.max(0,1-v)**2.95,contact=S(v,.54,1);
   const f=a-(.49*Math.max(0,1-v)**1.36+.161*F(pi*v))*C(a-.16)+.12*jaw*contact*v;
   const w=F(Math.min(t,1.62)),roll=.004+.0062*rear+.0023*temple;
   const x=(.079+h+.0045*jaw*contact-roll*contact)*F(f)*w-.019*lean;
   const z=(.102+h-.0122*rear*contact+.0051*jaw*contact)*C(f)*w-.015;
   const y=.031+.104*C(t)-.0034*side*F(pi*v)-.023*jaw*S(v,.70,1);
   return envelope(V(x,y,z),h);
  }
  const fringe=.047+.017*B(a-.39,.32)-.029*B(a+.60,.53)+.008*B(a+.11,.22);
  // Overlap the free ends on the long side and taper the tucked side
  // above the ear, breaking the old evenly frayed helmet perimeter.
  const hem=-.062-.017*B(a+1.12,.48)+.025*B(a-1.43,.47)+.009*B(a-2.4,.65)+.0016*F(8*a-.68)+.0032*rear;
  const bottom=fringe*(1-side)+hem*side+tail;
  const t=v*Math.acos(T.MathUtils.clamp((bottom-.026)/.103,-1,1)),s=F(Math.min(t,1.63));
  const comb=.68*Math.max(0,1-v)**1.41*C(a+.10)+.207*F(pi*v)*C(a+.48);
  const spin=a+comb;
  const turn=1-S(v,.56,1);
  const lean=Math.max(0,1-v)**3.2;
  const tuck=.0048*B(a-1.49,.45)*S(v,.62,1);
  const x=(.078+h-.0048*side*(1-turn)-tuck)*F(spin)*s+.016*lean;
  const y=.026+.103*C(t)-.0022*side*F(pi*v);
  const z=(.100+h-.0074*rear*(1-turn))*C(spin)*s-.013-.003*lean;
  return envelope(V(x,y,z),h);
 }
 function mesh(name,mat,build){
  const p=[],cl=[],idx=[];const make=(x,c)=>{p.push(x.x,x.y,x.z);cl.push(c.r,c.g,c.b);};
  const strip=(i,j,n,a)=>{if(i&&j){const k=a+j*(n+1)+i;idx.push(k-1,k-n-2,k,k,k-n-2,k-n-1);}};
  build({make,strip,index:()=>p.length/3});
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(cl,3)).setIndex(idx);g.computeVertexNormals();
  const o=new T.Mesh(g,mat);o.name=ashfall?name.replace('Nacre sweep','Ashfall'):name;o.castShadow=false;head.add(o);return o;
 }
 const pigment=(v,dx,n,key)=>r0.clone().lerp(r1,.76*S(v,.05,.64)).lerp(r2,.43*S(v,.54,1)).multiplyScalar(Math.max(.24,1.03+dx+n*.16+(key-.5)*.09));
 const scalpMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.81,side:T.DoubleSide});
 mesh('Nacre sweep / scalloped root underlay',scalpMat,({make,strip})=>{
  const n=173,m=60;
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const a=tau*i/n,v=j/m,p=pos(a,v,-.0013,.0042+.0021*C(a*21));const f=.16*F(a*27+4.1*v)+.13*C(a*51-3.6*v);
   make(p,pigment(v,-.22,f,.2));strip(i,j,n,0);
  }
 });
 const guides=[];
 // Place roots at staggered depths in the comb instead of displaying a
 // row of same-length panels; boundary locks stay narrower at the fringe.
 for(let j=0;j<126;j++){
  const a=tau*(j+random()*.59)/126,q=angular(a),front=S(C(q),.12,.70);
  const drop=-.0018+(.0065+front*.0025)*(random()-.57),begin=.071+.28*random();
  const sway=(.018+(ashfall?.103:.17)*random())*(ashfall?(q<-.25?1:-1):(q<.23?-1:1)),ridge=.0011+.0019*random();
  const w=(.00245+.00198*random())*(1-.19*front),h=.00078+.00082*random();
  const vEnd=.917+random()*.119,key=random();
  guides.push({a,drop,begin,sway,ridge,w,h,vEnd,key});
 }
 function guide(g,t,l=0){
  const v=g.begin+(g.vEnd-g.begin)*t,shift=g.sway*(1-t)**1.38+.038*F(pi*t+.3)*C(g.a+.50);
  return pos(g.a+shift,v,g.ridge*(.42+.58*Math.sin(pi*(.080+.85*t)))+l,g.drop*t**2);
 }
 function frame(g,t){
  const p=guide(g,t),n=guide(g,t,.001).sub(p).normalize(),tangent=guide(g,Math.min(1,t+.016)).sub(guide(g,Math.max(0,t-.016))).normalize(),
   across=new T.Vector3().crossVectors(tangent,n).normalize();
  return {p,n,across};
 }
 const strandMat=new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.63,clearcoat:.022,specularIntensity:.35,sheen:.24,sheenColor:0x9e938d,sheenRoughness:.76,side:T.DoubleSide});
 mesh('Nacre sweep / 126 sculpted tapered guide locks',strandMat,({make,strip,index})=>{
  const n=9,m=27;
  for(const g of guides){
   const mark=index();
   for(let j=0;j<=m;j++){
    const t=j/m,v=g.begin+(g.vEnd-g.begin)*t,{p,n:normal,across}=frame(g,t);
    const tpr=.027+.973*F(pi*(.068+.931*t))**.73;
    for(let i=0;i<=n;i++){
     const a=tau*i/n,x=C(a),d=F(a);
     const flow=.11*F(g.key*38+x*9.7+t*6.1)+.14*C(g.key*14+t*5.1);
     make(p.clone().addScaledVector(across,x*g.w*tpr).addScaledVector(normal,d*g.h*tpr),pigment(v,.03+flow*.25,d*.35,g.key));strip(i,j,n,mark);
    }
   }
  }
 });
 // Each small bundle contributes independently sloped fibres, rather
 // than a texture with permanent white streaks parallel to a panel.
 mesh('Nacre sweep / irregular fibre tips and broken highlight',strandMat,({make,strip,index})=>{
  const n=1,m=18;
  for(const g of guides)for(let j=0;j<4;j++){
   const k=2*random()-1,float=.00038+random()*.00087,t0=.15+.50*random();
   const tend=.80+.24*random(),step=k<0?-1:1,thick=.000089+.00012*random(),key=random(),mark=index();
   for(let h=0;h<=m;h++){
    const v=h/m,t=t0+(tend-t0)*v,{p,n,across}=frame(g,Math.min(1,t));
    const swell=Math.max(0,F(pi*(.16+.82*t)))**.83,slot=k*g.w*swell+.00062*step*F(pi*v);
    p.addScaledVector(across,slot).addScaledVector(n,float*swell+.0007*v*v);
    p.y-= Math.max(0,t-1)*.113;
    for(let s=0;s<=1;s++){const tint=.13*F(2.9*v+key*7.8)-.11+.16*key;
     make(p.clone().addScaledVector(across,(2*s-1)*thick*(1-.72*v)),pigment(t,tint,0,key));strip(s,h,1,mark);}
   }
  }
 });
}
